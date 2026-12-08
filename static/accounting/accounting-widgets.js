(() => {
  'use strict';

  const numberFmt = new Intl.NumberFormat('en-US');
  function fmtAmount(n) {
    return numberFmt.format(Number(n));
  }

  /* ---------- 1. Accessible Tabbed Interfaces + Sliding Ink Indicator ---------- */
  function initTabs(root) {
    const tablist = root.querySelector('[role="tablist"]');
    if (!tablist) return;
    const tabs = [...tablist.querySelectorAll('[role="tab"]')];
    const panels = [...root.querySelectorAll(':scope > .ac-panels > [role="tabpanel"]')];
    if (!tabs.length || tabs.length !== panels.length) return;

    // Create GPU-composited sliding underline indicator
    const ink = document.createElement('span');
    ink.className = 'ac-tab-ink';
    ink.setAttribute('aria-hidden', 'true');
    tablist.append(ink);
    tablist.classList.add('has-ink');

    let currentIdx = Math.max(0, tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true'));

    function syncInk(tab) {
      if (!tab) return;
      const x = tab.offsetLeft;
      const w = tab.offsetWidth;
      tablist.style.setProperty('--ac-ink-x', `${x}px`);
      tablist.style.setProperty('--ac-ink-w', String(w));
    }

    function selectIndex(idx, { moveFocus = false, scroll = true } = {}) {
      const targetIdx = (idx + tabs.length) % tabs.length;
      currentIdx = targetIdx;
      tabs.forEach((tab, i) => {
        const active = i === targetIdx;
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
        tab.toggleAttribute('focusgroupstart', active);
      });
      panels.forEach((panel, i) => {
        const active = i === targetIdx;
        if (active) {
          panel.hidden = false;
          panel.tabIndex = 0;
        } else {
          panel.hidden = 'until-found';
          panel.removeAttribute('tabindex');
        }
      });
      const chosen = tabs[targetIdx];
      syncInk(chosen);
      if (scroll) {
        chosen.scrollIntoView({ block: 'nearest', inline: 'nearest', container: 'nearest' });
      }
      if (moveFocus) chosen.focus();
    }

    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => selectIndex(i));
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          selectIndex(i + 1, { moveFocus: true });
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          selectIndex(i - 1, { moveFocus: true });
        } else if (e.key === 'Home') {
          e.preventDefault();
          selectIndex(0, { moveFocus: true });
        } else if (e.key === 'End') {
          e.preventDefault();
          selectIndex(tabs.length - 1, { moveFocus: true });
        }
      });
    });

    // Sync selection state when browser Find-in-Page matches text inside a hidden="until-found" panel.
    root.addEventListener('beforematch', (e) => {
      const matchedPanel = e.target.closest?.('[role="tabpanel"]');
      if (!matchedPanel) return;
      const idx = panels.indexOf(matchedPanel);
      if (idx !== -1) selectIndex(idx);
    });

    if (window.ResizeObserver) {
      new ResizeObserver(() => syncInk(tabs[currentIdx])).observe(tablist);
    }

    selectIndex(currentIdx, { scroll: false });
    requestAnimationFrame(() => tablist.classList.add('is-ink-ready'));
  }

  /* ---------- 2. Imprint-Flip T-Account Ledger Booklet (拓印翻页 T-字账本小册子) ---------- */
  function initBooklet(root) {
    const dataNode = root.querySelector('script[type="application/json"]');
    if (!dataNode) return;
    let spec;
    try {
      spec = JSON.parse(dataNode.textContent);
    } catch {
      return;
    }

    const accountsById = new Map(spec.accounts.map((a) => [a.id, a]));
    const steps = spec.steps || [];
    if (!steps.length) return;

    let currentStep = 0;
    let mode = 'spread';
    let flipDir = '';
    let activeGroup = null;

    const groups = [];
    for (const acct of spec.accounts) {
      const g = acct.group || acct.category || '全部';
      if (!groups.includes(g)) groups.push(g);
    }
    if (groups.length) activeGroup = groups[0];

    const barSteps = root.querySelector('[data-bk-steps]');
    const prevBtn = root.querySelector('[data-bk-prev]');
    const nextBtn = root.querySelector('[data-bk-next]');
    const modeSpreadBtn = root.querySelector('[data-bk-mode="spread"]');
    const modeIndexBtn = root.querySelector('[data-bk-mode="index"]');
    const eventBox = root.querySelector('[data-bk-event]');
    const stage = root.querySelector('[data-bk-stage]');
    const strip = root.querySelector('[data-bk-strip]');
    const fallback = root.querySelector('[data-bk-fallback]');

    if (fallback) fallback.hidden = true;
    const interactiveShell = root.querySelector('[data-bk-shell]');
    if (interactiveShell) interactiveShell.hidden = false;

    function buildAccountHistory(acctId, upToStep) {
      const dr = [];
      const cr = [];
      let drSum = 0;
      let crSum = 0;
      for (let i = 0; i <= upToStep; i++) {
        const st = steps[i];
        const fresh = i === upToStep;
        for (const line of st.entries) {
          if (line.account !== acctId) continue;
          const rec = { step: i + 1, label: line.tag || `#${i + 1}`, amount: line.amount, fresh };
          if (line.side === 'dr') {
            dr.push(rec);
            drSum += line.amount;
          } else {
            cr.push(rec);
            crSum += line.amount;
          }
        }
      }
      const acct = accountsById.get(acctId);
      const normal = acct?.normal || 'dr';
      const net = normal === 'dr' ? drSum - crSum : crSum - drSum;
      const sideLabel =
        net === 0
          ? '结平'
          : normal === 'dr'
          ? net >= 0
            ? 'Debit 余额'
            : 'Credit 余额'
          : net >= 0
          ? 'Credit 余额'
          : 'Debit 余额';
      return { acct, dr, cr, drSum, crSum, net: Math.abs(net), sideLabel };
    }

    function renderTCard(acctId, upToStep) {
      const h = buildAccountHistory(acctId, upToStep);
      const card = document.createElement('div');
      card.className = 'ac-tcard';

      const head = document.createElement('div');
      head.className = 'ac-thead';
      head.innerHTML = `${h.acct.name}<span>${h.acct.category}</span>`;

      const body = document.createElement('div');
      body.className = 'ac-tbody';

      const mkCol = (side, title, items) => {
        const col = document.createElement('div');
        col.className = `ac-tcol is-${side}`;
        const lbl = document.createElement('div');
        lbl.className = 'ac-tcol-label';
        lbl.textContent = title;
        const ul = document.createElement('ul');
        ul.className = 'ac-tlist';
        for (const it of items) {
          const li = document.createElement('li');
          li.className = 'ac-titem ' + (it.fresh ? (side === 'dr' ? 'is-fresh-dr' : 'is-fresh-cr') : 'is-past');
          li.innerHTML = `<span>${it.label}</span><strong>${fmtAmount(it.amount)}</strong>`;
          ul.append(li);
        }
        col.append(lbl, ul);
        return col;
      };

      body.append(mkCol('dr', 'Debit (Dr)', h.dr), mkCol('cr', 'Credit (Cr)', h.cr));

      const foot = document.createElement('div');
      foot.className = 'ac-tfoot';
      foot.innerHTML = `<span>${h.sideLabel}</span><strong>${fmtAmount(h.net)} ${spec.unit || ''}</strong>`;

      card.append(head, body, foot);
      return card;
    }

    function goToStep(nextIdx) {
      if (nextIdx === currentStep || nextIdx < 0 || nextIdx >= steps.length) return;
      flipDir = nextIdx > currentStep ? 'next' : 'prev';
      currentStep = nextIdx;
      render();
    }

    function render() {
      const st = steps[currentStep];
      barSteps.innerHTML = '';
      steps.forEach((s, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ac-booklet-step-btn';
        btn.textContent = s.short;
        btn.setAttribute('aria-pressed', String(i === currentStep));
        btn.addEventListener('click', () => goToStep(i));
        barSteps.append(btn);
      });

      if (prevBtn) prevBtn.disabled = currentStep === 0;
      if (nextBtn) nextBtn.disabled = currentStep === steps.length - 1;
      if (modeSpreadBtn) modeSpreadBtn.setAttribute('aria-pressed', String(mode === 'spread'));
      if (modeIndexBtn) modeIndexBtn.setAttribute('aria-pressed', String(mode === 'index'));

      if (eventBox) {
        const journalHtml = st.journal
          ? `<div class="ac-bk-journal">${st.journal}</div>`
          : '';
        eventBox.innerHTML = `<div class="ac-bk-event-line"><small>${st.date}</small>${st.narrative}</div>${journalHtml}`;
      }

      let stepDr = 0;
      let stepCr = 0;
      const drAccts = [];
      const crAccts = [];
      for (const line of st.entries) {
        if (line.side === 'dr') {
          stepDr += line.amount;
          if (!drAccts.includes(line.account)) drAccts.push(line.account);
        } else {
          stepCr += line.amount;
          if (!crAccts.includes(line.account)) crAccts.push(line.account);
        }
      }

      let leftTotal = 0;
      let rightTotal = 0;
      let hasEqSides = false;
      for (const acct of spec.accounts) {
        if (!acct.eqSide) continue;
        hasEqSides = true;
        const h = buildAccountHistory(acct.id, currentStep);
        if (acct.eqSide === 'left') leftTotal += h.drSum - h.crSum;
        else if (acct.eqSide === 'right') rightTotal += h.crSum - h.drSum;
      }

      stage.innerHTML = '';
      if (mode === 'spread') {
        const spread = document.createElement('div');
        spread.className = 'ac-booklet-spread' + (flipDir ? ` is-flip-${flipDir}` : '');

        const left = document.createElement('div');
        left.className = 'ac-page is-debit-page';
        left.innerHTML = `<div class="ac-page-tag"><span>左页 · Debit (Dr)（去向 / 落点）</span><span>#${currentStep + 1}</span></div>`;
        drAccts.forEach((id) => left.append(renderTCard(id, currentStep)));

        const spine = document.createElement('div');
        spine.className = 'ac-spine';
        spine.innerHTML = `<div class="ac-seal">Dr ＝ Cr<br>${fmtAmount(stepDr)}</div><span class="ac-spine-eq">第 ${currentStep + 1}/${steps.length} 页<br>前页淡墨保留</span>`;

        const right = document.createElement('div');
        right.className = 'ac-page is-credit-page';
        right.innerHTML = `<div class="ac-page-tag"><span>右页 · Credit (Cr)（来源 / 放出）</span><span>#${currentStep + 1}</span></div>`;
        crAccts.forEach((id) => right.append(renderTCard(id, currentStep)));

        spread.append(left, spine, right);
        stage.append(spread);
      } else {
        if (spec.accounts.length > 6 && groups.length > 1) {
          const bmBar = document.createElement('div');
          bmBar.className = 'ac-bk-bookmarks';
          bmBar.setAttribute('role', 'group');
          bmBar.setAttribute('aria-label', '按科目类别切换活页');
          groups.forEach((g) => {
            const count = spec.accounts.filter((a) => (a.group || a.category || '全部') === g).length;
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'ac-bk-bm-btn';
            btn.textContent = `${g}（${count}）`;
            btn.setAttribute('aria-pressed', String(activeGroup === g));
            btn.addEventListener('click', () => {
              activeGroup = g;
              render();
            });
            bmBar.append(btn);
          });
          stage.append(bmBar);
        }
        const grid = document.createElement('div');
        grid.className = 'ac-booklet-index';
        const visibleAccounts =
          spec.accounts.length > 6 && activeGroup
            ? spec.accounts.filter((a) => (a.group || a.category || '全部') === activeGroup)
            : spec.accounts;
        visibleAccounts.forEach((acct) => grid.append(renderTCard(acct.id, currentStep)));
        stage.append(grid);
      }

      if (strip) {
        const eqHtml = hasEqSides
          ? `<div class="ac-booklet-eqbar"><span>扩展恒等式守恒：左端（资产＋费用）<strong>${fmtAmount(leftTotal)}</strong> ＝ 右端（负债＋股本＋收入）<strong>${fmtAmount(rightTotal)}</strong> ${spec.unit || ''}</span></div>`
          : '';
        strip.innerHTML = `${eqHtml}<div class="ac-booklet-strip-row"><span>本步复核：Debit <strong>${fmtAmount(stepDr)}</strong> ＝ Credit <strong>${fmtAmount(stepCr)}</strong> ${spec.unit || ''}</span><span>${st.boundaryNote || ''}</span></div>`;
      }
      flipDir = '';
    }

    prevBtn?.addEventListener('click', () => goToStep(currentStep - 1));
    nextBtn?.addEventListener('click', () => goToStep(currentStep + 1));
    modeSpreadBtn?.addEventListener('click', () => {
      mode = 'spread';
      render();
    });
    modeIndexBtn?.addEventListener('click', () => {
      mode = 'index';
      render();
    });

    render();
  }

  /* ---------- 3. Interactive Self-Check Exercises ---------- */
  function initQuiz(root) {
    const buttons = [...root.querySelectorAll('[data-quiz-choice]')];
    const feedback = root.querySelector('[data-quiz-feedback]');
    if (!buttons.length || !feedback) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const isCorrect = btn.dataset.correct === 'true';
        buttons.forEach((b) => {
          b.removeAttribute('data-state');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.setAttribute('aria-pressed', 'true');
        btn.setAttribute('data-state', isCorrect ? 'correct' : 'wrong');
        feedback.hidden = false;
        feedback.classList.toggle('is-wrong', !isCorrect);
        feedback.textContent = btn.dataset.reason || (isCorrect ? '判断准确。' : '再核对一下制度边界。');
      });
    });
  }

  /* ---------- 4. Continuous Flow Lens Switcher ---------- */
  function initFlowLens(root) {
    const buttons = [...root.querySelectorAll('[data-lens-btn]')];
    const items = [...root.querySelectorAll('[data-lens-text]')];
    if (!buttons.length) return;

    function applyLens(lens) {
      root.setAttribute('data-ac-lens', lens);
      buttons.forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.dataset.lensBtn === lens));
      });
      items.forEach((el) => {
        const key = 'lens' + lens.charAt(0).toUpperCase() + lens.slice(1);
        if (el.dataset[key]) el.textContent = el.dataset[key];
      });
    }

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => applyLens(btn.dataset.lensBtn));
    });

    const initial = buttons.find((b) => b.getAttribute('aria-pressed') === 'true')?.dataset.lensBtn || buttons[0].dataset.lensBtn;
    applyLens(initial);
  }

  /* ---------- 5. Interactive Stamp-Entry Journal Drill (互动落印写分录) ---------- */
  function initStampDrill(root) {
    const dataNode = root.querySelector('script[type="application/json"]');
    const shell = root.querySelector('[data-stamp-shell]');
    if (!dataNode || !shell) return;
    let spec;
    try {
      spec = JSON.parse(dataNode.textContent);
    } catch {
      return;
    }
    const tasks = spec.tasks || [];
    const accounts = spec.accounts || [];
    if (!tasks.length || !accounts.length) return;

    shell.hidden = false;
    const unit = spec.unit || '港元';
    const acctMap = new Map(accounts.map((a) => [a.id, a]));
    const solvedData = new Map();
    let activeIdx = 0;
    let crManuallyEdited = false;

    const tasksBar = shell.querySelector('[data-stamp-tasks]');
    const progressEl = shell.querySelector('[data-stamp-progress]');
    const glossaryToggle = shell.querySelector('[data-stamp-glossary-toggle]');
    const glossaryPanel = shell.querySelector('[data-stamp-glossary]');
    const promptEl = shell.querySelector('[data-stamp-prompt]');
    const form = shell.querySelector('[data-stamp-form]');
    const drSelect = form.querySelector('[name="dr_account"]');
    const drAmtInput = form.querySelector('[name="dr_amount"]');
    const crSelect = form.querySelector('[name="cr_account"]');
    const crAmtInput = form.querySelector('[name="cr_amount"]');
    const drInfoEl = form.querySelector('[data-stamp-dr-info]');
    const crInfoEl = form.querySelector('[data-stamp-cr-info]');
    const fillAmtBtn = form.querySelector('[data-stamp-fill-amount]');
    const swapBtn = form.querySelector('[data-stamp-swap]');
    const resetBtn = form.querySelector('[data-stamp-reset]');
    const feedback = shell.querySelector('[data-stamp-feedback]');
    const nextWrap = shell.querySelector('[data-stamp-next-wrap]');
    const nextBtn = shell.querySelector('[data-stamp-next]');
    const preview = shell.querySelector('[data-stamp-preview]');

    const controls = [drSelect, drAmtInput, crSelect, crAmtInput];
    const dirtyState = new WeakMap();

    function populateSelect(sel) {
      sel.innerHTML = '<option value="">请选择科目…</option>';
      const grouped = new Map();
      accounts.forEach((a) => {
        const g = a.group || '全部科目';
        if (!grouped.has(g)) grouped.set(g, []);
        grouped.get(g).push(a);
      });
      if (grouped.size > 1) {
        grouped.forEach((list, groupName) => {
          const og = document.createElement('optgroup');
          og.label = groupName;
          list.forEach((a) => {
            const opt = document.createElement('option');
            opt.value = a.id;
            opt.textContent = a.label;
            og.append(opt);
          });
          sel.append(og);
        });
      } else {
        accounts.forEach((a) => {
          const opt = document.createElement('option');
          opt.value = a.id;
          opt.textContent = a.label;
          sel.append(opt);
        });
      }
    }
    populateSelect(drSelect);
    populateSelect(crSelect);

    function renderGlossary() {
      if (!glossaryPanel) return;
      const rows = accounts
        .map((a) => {
          const normalChip =
            a.normal === 'cr'
              ? '<span class="ac-dir-chip is-cr">Cr 增 / Dr 减</span>'
              : '<span class="ac-dir-chip is-dr">Dr 增 / Cr 减</span>';
          return `<tr><td class="is-code">${a.label}</td><td>${normalChip}</td><td>${a.desc || ''}</td></tr>`;
        })
        .join('');
      glossaryPanel.innerHTML = `<div class="ac-stamp-glossary-inner"><table class="ac-coa-table"><thead><tr><th>备选科目</th><th>本位方向</th><th>科目含义与用法</th></tr></thead><tbody>${rows}</tbody></table></div>`;
    }
    renderGlossary();

    glossaryToggle?.addEventListener('click', () => {
      if (!glossaryPanel) return;
      const open = glossaryPanel.hidden;
      glossaryPanel.hidden = !open;
      glossaryToggle.setAttribute('aria-expanded', String(open));
    });

    function renderAccountHint(side, selectEl, targetEl) {
      if (!targetEl) return;
      const acct = acctMap.get(selectEl.value);
      if (!acct) {
        targetEl.className = 'ac-stamp-acct-info is-empty';
        targetEl.textContent = '选择科目后，此处即时显示科目含义与放入本栏的增减效果。';
        return;
      }
      const isIncrease = (side === 'dr' && acct.normal === 'dr') || (side === 'cr' && acct.normal === 'cr');
      const effectWord = isIncrease ? '增加' : '减少';
      const sideName = side === 'dr' ? 'Debit 栏' : 'Credit 栏';
      const normalRule = acct.normal === 'cr' ? '本位 Cr 增 / Dr 减' : '本位 Dr 增 / Cr 减';
      const badgeCls = isIncrease ? (side === 'dr' ? 'is-dr' : 'is-cr') : 'is-flip';
      targetEl.className = 'ac-stamp-acct-info';
      targetEl.innerHTML = `<span class="ac-stamp-effect ${badgeCls}">放入 ${sideName} ＝ ${acct.shortKind || acct.group || '该科目'}${effectWord}</span><span class="ac-stamp-acct-desc">${acct.desc || ''}（${normalRule}）</span>`;
    }

    function parseAmount(raw) {
      const cleaned = String(raw || '').replace(/[\s,，]/g, '');
      if (!/^\d+(\.\d{1,2})?$/.test(cleaned)) return NaN;
      const val = Number(cleaned);
      return val > 0 ? val : NaN;
    }

    function linkError(el, shown) {
      const errId = el.dataset.error;
      if (!errId) return;
      const errNode = document.getElementById(errId);
      if (errNode) errNode.hidden = !shown;
      const ids = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errId);
      if (shown) ids.push(errId);
      if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
      else el.removeAttribute('aria-describedby');
    }

    function checkControl(el) {
      if (el.tagName === 'SELECT') return el.value !== '';
      return !Number.isNaN(parseAmount(el.value));
    }

    function setControlValidity(el, valid) {
      el.classList.toggle('user-invalid-fallback', !valid);
      el.setAttribute('aria-invalid', valid ? 'false' : 'true');
      linkError(el, !valid);
    }

    function clearControlState(el) {
      dirtyState.delete(el);
      el.classList.remove('user-invalid-fallback');
      el.setAttribute('aria-invalid', 'false');
      linkError(el, false);
    }

    controls.forEach((el) => {
      el.setAttribute('aria-invalid', 'false');
      el.addEventListener('input', () => {
        const st = dirtyState.get(el) || { interacted: false, blurred: false };
        st.interacted = true;
        dirtyState.set(el, st);
        if (el === crAmtInput) {
          crManuallyEdited = crAmtInput.value.trim() !== '';
        }
        if (el === drAmtInput && !crManuallyEdited) {
          crAmtInput.value = drAmtInput.value;
          if (crAmtInput.getAttribute('aria-invalid') === 'true' && checkControl(crAmtInput)) {
            setControlValidity(crAmtInput, true);
          }
        }
        if (el.getAttribute('aria-invalid') === 'true' && checkControl(el)) {
          setControlValidity(el, true);
        }
      });
      el.addEventListener('change', () => {
        const st = dirtyState.get(el) || { interacted: false, blurred: false };
        st.interacted = true;
        dirtyState.set(el, st);
        if (el === drSelect) renderAccountHint('dr', drSelect, drInfoEl);
        if (el === crSelect) renderAccountHint('cr', crSelect, crInfoEl);
        if (checkControl(el)) setControlValidity(el, true);
      });
      el.addEventListener('blur', () => {
        const st = dirtyState.get(el) || { interacted: false, blurred: false };
        st.blurred = true;
        dirtyState.set(el, st);
        if ((el === drAmtInput || el === crAmtInput) && el.value.trim() !== '') {
          const parsed = parseAmount(el.value);
          if (!Number.isNaN(parsed)) {
            el.value = fmtAmount(parsed);
            if (el === drAmtInput && !crManuallyEdited) {
              crAmtInput.value = fmtAmount(parsed);
            }
          }
        }
        if (st.interacted) setControlValidity(el, checkControl(el));
      });
    });

    function updateProgress() {
      if (progressEl) {
        progressEl.textContent = `已完成 ${solvedData.size} / ${tasks.length}`;
      }
    }

    function renderTaskButtons() {
      tasksBar.innerHTML = '';
      tasks.forEach((t, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ac-stamp-task-btn';
        btn.setAttribute('aria-pressed', String(i === activeIdx));
        btn.title = `${t.num} · ${t.short}`;
        btn.setAttribute('aria-label', `第 ${t.num} 题：${t.short}`);
        if (solvedData.has(i)) btn.setAttribute('data-done', 'true');
        btn.textContent = t.num || String(i + 1).padStart(2, '0');
        btn.addEventListener('click', () => loadTask(i));
        tasksBar.append(btn);
      });
      updateProgress();
    }

    function renderStampPreview(task, drAmt, crAmt) {
      const drAcct = acctMap.get(task.dr);
      const crAcct = acctMap.get(task.cr);
      preview.hidden = false;
      preview.innerHTML = `
        <div class="ac-stamp-card">
          <div class="ac-thead">${drAcct.label}<span>Debit 落印</span></div>
          <div class="ac-tbody">
            <div class="ac-tcol is-dr"><div class="ac-tcol-label">Debit (Dr)</div><ul class="ac-tlist"><li class="ac-titem is-fresh-dr"><span>${task.short}</span><strong>${fmtAmount(drAmt)}</strong></li></ul></div>
            <div class="ac-tcol is-cr"><div class="ac-tcol-label">Credit (Cr)</div><ul class="ac-tlist"></ul></div>
          </div>
        </div>
        <div class="ac-stamp-card">
          <div class="ac-thead">${crAcct.label}<span>Credit 落印</span></div>
          <div class="ac-tbody">
            <div class="ac-tcol is-dr"><div class="ac-tcol-label">Debit (Dr)</div><ul class="ac-tlist"></ul></div>
            <div class="ac-tcol is-cr"><div class="ac-tcol-label">Credit (Cr)</div><ul class="ac-tlist"><li class="ac-titem is-fresh-cr"><span>${task.short}</span><strong>${fmtAmount(crAmt)}</strong></li></ul></div>
          </div>
        </div>
      `;
    }

    function updateNextPrompt(show) {
      if (!nextWrap || !nextBtn) return;
      if (!show) {
        nextWrap.hidden = true;
        return;
      }
      const nextUnsolved = tasks.findIndex((_, i) => i > activeIdx && !solvedData.has(i));
      const fallbackIdx = nextUnsolved !== -1 ? nextUnsolved : tasks.findIndex((_, i) => !solvedData.has(i));
      if (fallbackIdx !== -1 && fallbackIdx !== activeIdx) {
        const nt = tasks[fallbackIdx];
        nextBtn.textContent = `继续第 ${nt.num || String(fallbackIdx + 1).padStart(2, '0')} 题 · ${nt.short} →`;
        nextBtn.dataset.targetIdx = String(fallbackIdx);
        nextWrap.hidden = false;
      } else {
        nextWrap.hidden = true;
      }
    }

    function loadTask(idx, { forceClear = false } = {}) {
      activeIdx = idx;
      const t = tasks[idx];
      const tagText = `${t.num || String(idx + 1).padStart(2, '0')} · ${t.short}`;
      const groupBadge = t.group ? `<span class="ac-stamp-group">${t.group}</span>` : '';
      promptEl.innerHTML = `<div class="ac-stamp-prompt-meta"><span class="ac-stamp-num">${tagText}</span>${groupBadge}</div><div class="ac-stamp-prompt-body">${t.prompt}</div>`;
      if (fillAmtBtn) {
        fillAmtBtn.textContent = `填入 ${fmtAmount(t.amount)}`;
      }
      form.reset();
      crManuallyEdited = false;
      controls.forEach(clearControlState);

      const saved = !forceClear ? solvedData.get(idx) : null;
      if (saved) {
        drSelect.value = saved.dr;
        crSelect.value = saved.cr;
        drAmtInput.value = fmtAmount(saved.amount);
        crAmtInput.value = fmtAmount(saved.amount);
        renderAccountHint('dr', drSelect, drInfoEl);
        renderAccountHint('cr', crSelect, crInfoEl);
        feedback.hidden = false;
        feedback.classList.remove('is-wrong');
        feedback.textContent = saved.message;
        renderStampPreview(t, saved.amount, saved.amount);
        updateNextPrompt(true);
      } else {
        if (forceClear) solvedData.delete(idx);
        renderAccountHint('dr', drSelect, drInfoEl);
        renderAccountHint('cr', crSelect, crInfoEl);
        feedback.hidden = true;
        feedback.classList.remove('is-wrong');
        feedback.textContent = '';
        preview.hidden = true;
        preview.innerHTML = '';
        updateNextPrompt(false);
      }
      renderTaskButtons();
    }

    fillAmtBtn?.addEventListener('click', () => {
      const t = tasks[activeIdx];
      const formatted = fmtAmount(t.amount);
      drAmtInput.value = formatted;
      crAmtInput.value = formatted;
      crManuallyEdited = false;
      setControlValidity(drAmtInput, true);
      setControlValidity(crAmtInput, true);
    });

    swapBtn?.addEventListener('click', () => {
      const prevDr = drSelect.value;
      const prevCr = crSelect.value;
      const prevDrAmt = drAmtInput.value;
      const prevCrAmt = crAmtInput.value;
      drSelect.value = prevCr;
      crSelect.value = prevDr;
      drAmtInput.value = prevCrAmt;
      crAmtInput.value = prevDrAmt;
      renderAccountHint('dr', drSelect, drInfoEl);
      renderAccountHint('cr', crSelect, crInfoEl);
      controls.forEach((el) => {
        if (el.getAttribute('aria-invalid') === 'true' && checkControl(el)) {
          setControlValidity(el, true);
        }
      });
      if (!feedback.hidden && feedback.classList.contains('is-wrong')) {
        feedback.hidden = true;
      }
    });

    nextBtn?.addEventListener('click', () => {
      const target = Number(nextBtn.dataset.targetIdx);
      if (!Number.isNaN(target) && target >= 0 && target < tasks.length) {
        loadTask(target);
        drSelect.focus();
      }
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let firstInvalid = null;
      controls.forEach((el) => {
        const ok = checkControl(el);
        setControlValidity(el, ok);
        if (!ok && !firstInvalid) firstInvalid = el;
      });
      if (firstInvalid) {
        feedback.hidden = false;
        feedback.classList.add('is-wrong');
        feedback.textContent = `请先补全 Debit 与 Credit 双方的科目选择与正数金额后再落印（可点「填入 ${fmtAmount(tasks[activeIdx].amount)}」快捷填入）。`;
        preview.hidden = true;
        updateNextPrompt(false);
        firstInvalid.focus();
        return;
      }

      const task = tasks[activeIdx];
      const drVal = drSelect.value;
      const crVal = crSelect.value;
      const drAmt = parseAmount(drAmtInput.value);
      const crAmt = parseAmount(crAmtInput.value);
      drAmtInput.value = fmtAmount(drAmt);
      crAmtInput.value = fmtAmount(crAmt);

      if (drVal === crVal) {
        feedback.hidden = false;
        feedback.classList.add('is-wrong');
        feedback.textContent = 'Debit 与 Credit 选了同一科目，无法体现资源从“来源”流向“去向”的变化。';
        preview.hidden = true;
        updateNextPrompt(false);
        crSelect.focus();
        return;
      }

      if (drAmt !== crAmt) {
        feedback.hidden = false;
        feedback.classList.add('is-wrong');
        feedback.textContent = `两侧未配平：Debit ${fmtAmount(drAmt)} ${unit} ≠ Credit ${fmtAmount(crAmt)} ${unit}。每笔复式分录必须严格满足 Debit 总额等于 Credit 总额。`;
        preview.hidden = true;
        updateNextPrompt(false);
        crAmtInput.focus();
        return;
      }

      if (drAmt !== task.amount) {
        feedback.hidden = false;
        feedback.classList.add('is-wrong');
        feedback.textContent = `Debit 与 Credit 已配平，但金额与题干交易额（${fmtAmount(task.amount)} ${unit}）不符，请核对数字。`;
        preview.hidden = true;
        updateNextPrompt(false);
        drAmtInput.focus();
        return;
      }

      if (drVal === task.cr && crVal === task.dr) {
        feedback.hidden = false;
        feedback.classList.add('is-wrong');
        feedback.textContent = `方向恰好颠倒：Debit（左栏）应为“${acctMap.get(task.dr)?.label}”，Credit（右栏）应为“${acctMap.get(task.cr)?.label}”。点一下「⇄ 互换 Dr / Cr」即可直接对调。`;
        preview.hidden = true;
        updateNextPrompt(false);
        swapBtn?.focus();
        return;
      }

      if (task.traps) {
        const key = `${drVal}|${crVal}`;
        const trapMsg = task.traps[key] || task.traps[`dr:${drVal}`] || task.traps[`cr:${crVal}`];
        if (trapMsg) {
          feedback.hidden = false;
          feedback.classList.add('is-wrong');
          feedback.textContent = trapMsg;
          preview.hidden = true;
          updateNextPrompt(false);
          return;
        }
      }

      if (drVal === task.dr && crVal === task.cr) {
        const msg = `落印配平：Dr ${acctMap.get(drVal)?.label} ${fmtAmount(drAmt)} ／ Cr ${acctMap.get(crVal)?.label} ${fmtAmount(crAmt)} ${unit}。${task.note}`;
        solvedData.set(activeIdx, { dr: drVal, cr: crVal, amount: drAmt, message: msg });
        renderTaskButtons();
        feedback.hidden = false;
        feedback.classList.remove('is-wrong');
        feedback.textContent = msg;
        renderStampPreview(task, drAmt, crAmt);
        updateNextPrompt(true);
      } else {
        const drHint = acctMap.get(drVal);
        const crHint = acctMap.get(crVal);
        const drVerb = drHint?.normal === 'dr' ? '增加' : '减少';
        const crVerb = crHint?.normal === 'cr' ? '增加' : '减少';
        feedback.hidden = false;
        feedback.classList.add('is-wrong');
        feedback.textContent = `当前组合表示“${drHint?.label} ${drVerb}，同时 ${crHint?.label} ${crVerb}”，与题干经济变化尚未对应；可核对两栏下方的增减提示或点「科目说明」确认科目含义。`;
        preview.hidden = true;
        updateNextPrompt(false);
      }
    });

    resetBtn?.addEventListener('click', () => loadTask(activeIdx, { forceClear: true }));
    loadTask(0);
  }

  /* ---------- 6. CoA Scenario Account-Setup Simulator (模拟情形科目设账互动) ---------- */
  let simUid = 0;
  function initCoaSimulator(root) {
    const dataNode = root.querySelector('script[type="application/json"]');
    if (!dataNode) return;
    let spec;
    try {
      spec = JSON.parse(dataNode.textContent);
    } catch {
      return;
    }

    const scenarios = spec.scenarios || [];
    if (!scenarios.length) return;

    const shell = root.querySelector('[data-sim-shell]');
    const fallback = root.querySelector('[data-sim-fallback]');
    const jurisEl = root.querySelector('[data-sim-juris]');
    const navEl = root.querySelector('[data-sim-nav]');
    const progressEl = root.querySelector('[data-sim-progress]');
    const promptEl = root.querySelector('[data-sim-prompt]');
    const choicesEl = root.querySelector('[data-sim-choices]');
    const resultEl = root.querySelector('[data-sim-result]');
    if (!shell || !navEl || !promptEl || !choicesEl || !resultEl) return;

    if (fallback) fallback.hidden = true;
    shell.hidden = false;

    const instanceId = ++simUid;
    const letters = ['A', 'B', 'C', 'D', 'E'];
    const jurisdictions = Array.isArray(spec.jurisdictions) && spec.jurisdictions.length ? spec.jurisdictions : null;
    let activeJuris = jurisdictions ? spec.defaultJurisdiction || jurisdictions[0].id : 'default';
    let activeIdx = 0;

    const solvedByJuris = new Map();
    const pickedByJuris = new Map();

    function getSolvedSet(jId = activeJuris) {
      if (!solvedByJuris.has(jId)) solvedByJuris.set(jId, new Set());
      return solvedByJuris.get(jId);
    }

    function getPickedMap(jId = activeJuris) {
      if (!pickedByJuris.has(jId)) pickedByJuris.set(jId, new Map());
      return pickedByJuris.get(jId);
    }

    function getJurisObj(jId = activeJuris) {
      if (!jurisdictions) return null;
      return jurisdictions.find((j) => j.id === jId) || jurisdictions[0];
    }

    function interpCurrency(str, cur) {
      if (typeof str !== 'string' || !cur) return str;
      return str.replace(/\{cur\}/g, cur);
    }

    function resolveScenario(sc, jId = activeJuris) {
      const jObj = getJurisObj(jId);
      const cur = jObj ? jObj.currency : '';
      const variant = sc.variants && sc.variants[jId] ? sc.variants[jId] : null;
      const rawPrompt =
        (variant && variant.prompt) ||
        (sc.prompt && typeof sc.prompt === 'object' ? sc.prompt[jId] || sc.prompt.hk || '' : sc.prompt || '');
      const rawTag = (variant && variant.tag) || sc.tag || '';
      const rawCorrect = (variant && variant.correct) || sc.correct;
      const rawOptions = (variant && variant.options) || sc.options || [];
      return {
        num: sc.num,
        short: sc.short,
        tag: interpCurrency(rawTag, cur),
        prompt: interpCurrency(rawPrompt, cur),
        correct: rawCorrect,
        options: rawOptions.map((o) => ({
          id: o.id,
          title: interpCurrency(o.title, cur),
          desc: interpCurrency(o.desc, cur),
          why: interpCurrency(o.why, cur),
        })),
        jurisBadge: (variant && variant.jurisBadge) || sc.jurisBadge || (jObj ? jObj.badge : spec.defaultBadge || ''),
        cards: sc.cards || null,
        prc: sc.prc || null,
        hkus: sc.hkus || null,
        card1Title: sc.card1Title,
        card2Title: sc.card2Title,
      };
    }

    function renderJurisBar() {
      if (!jurisEl || !jurisdictions) return;
      jurisEl.hidden = false;
      const btns = jurisdictions
        .map(
          (j) =>
            `<button type="button" class="ac-sim-juris-btn" data-juris-id="${j.id}" aria-pressed="${String(
              j.id === activeJuris
            )}">${j.label}</button>`
        )
        .join('');
      jurisEl.innerHTML = `<span class="ac-sim-juris-label">题设公司法域</span><div class="ac-sim-juris-group" role="group" aria-label="切换题设公司所在法域">${btns}</div>`;
      jurisEl.querySelectorAll('[data-juris-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const nextJ = btn.dataset.jurisId;
          if (!nextJ || nextJ === activeJuris) return;
          activeJuris = nextJ;
          renderJurisBar();
          loadScenario(activeIdx);
        });
      });
    }

    function renderNav() {
      const solvedSet = getSolvedSet();
      navEl.innerHTML = '';
      scenarios.forEach((sc, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ac-sim-nav-btn';
        btn.textContent = `${sc.num} ${sc.short}`;
        btn.setAttribute('aria-pressed', String(idx === activeIdx));
        if (solvedSet.has(idx)) {
          btn.dataset.done = 'true';
        }
        btn.addEventListener('click', () => loadScenario(idx));
        navEl.append(btn);
      });
      if (progressEl) {
        progressEl.textContent = `已完成 ${solvedSet.size} / ${scenarios.length}`;
      }
    }

    function nextUnsolvedIndex() {
      const solvedSet = getSolvedSet();
      const after = scenarios.findIndex((_, i) => i > activeIdx && !solvedSet.has(i));
      if (after !== -1) return after;
      const before = scenarios.findIndex((_, i) => i !== activeIdx && !solvedSet.has(i));
      if (before !== -1) return before;
      return activeIdx + 1 < scenarios.length ? activeIdx + 1 : -1;
    }

    const card1Title = spec.card1Title || '中国大陆 · PRC CAS';
    const card2Title = spec.card2Title || '香港与美国 · 自建 CoA';
    const placeholderText =
      spec.placeholder ||
      '选定上方一种设账方案，即刻查看当前法域的机制判析、常见陷阱，以及三地科目表的对照落位。';

    function renderCardsHtml(sc) {
      if (jurisdictions && sc.cards && sc.cards[activeJuris]) {
        const cardsHtml = jurisdictions
          .filter((j) => sc.cards[j.id])
          .map((j) => {
            const c = sc.cards[j.id];
            const isCur = j.id === activeJuris;
            const headLabel = isCur ? `${j.short || j.label} · 当前` : j.short || j.label;
            return `
              <article class="ac-sim-coa-card${isCur ? ' is-active-juris' : ''}">
                <header class="ac-sim-coa-head">
                  <h4>${headLabel}</h4>
                  <span class="ac-dir-chip is-${c.tone || 'dr'}">${c.role}</span>
                </header>
                <div class="ac-sim-coa-code"><code>${c.codes}</code></div>
                <p>${c.note}</p>
              </article>
            `;
          })
          .join('');
        return `<div class="ac-sim-cards is-three">${cardsHtml}</div>`;
      }
      return `
        <div class="ac-sim-cards">
          <article class="ac-sim-coa-card">
            <header class="ac-sim-coa-head">
              <h4>${sc.card1Title || card1Title}</h4>
              <span class="ac-dir-chip is-${sc.prc.tone || 'dr'}">${sc.prc.role}</span>
            </header>
            <div class="ac-sim-coa-code"><code>${sc.prc.codes}</code></div>
            <p>${sc.prc.note}</p>
          </article>
          <article class="ac-sim-coa-card">
            <header class="ac-sim-coa-head">
              <h4>${sc.card2Title || card2Title}</h4>
              <span class="ac-dir-chip is-${sc.hkus.tone || 'dr'}">${sc.hkus.role}</span>
            </header>
            <div class="ac-sim-coa-code"><code>${sc.hkus.codes}</code></div>
            <p>${sc.hkus.note}</p>
          </article>
        </div>
      `;
    }

    function renderResult(sc, pickedId, { revealed = false } = {}) {
      if (!pickedId) {
        resultEl.innerHTML = `<p class="ac-sim-placeholder">${placeholderText}</p>`;
        return;
      }
      const chosen = sc.options.find((o) => o.id === pickedId);
      if (!chosen) return;
      const isRight = pickedId === sc.correct;

      if (!isRight) {
        resultEl.innerHTML = `
          <div class="ac-sim-verdict is-wrong">
            <div class="ac-sim-verdict-copy"><strong>易错陷阱：</strong>${chosen.why}</div>
            <button type="button" class="ac-sim-reveal-btn" data-sim-reveal>直接看标准落位</button>
          </div>
        `;
        const revealBtn = resultEl.querySelector('[data-sim-reveal]');
        revealBtn?.addEventListener('click', () => {
          applyChoice(sc.correct, { revealed: true });
        });
        return;
      }

      const nextIdx = nextUnsolvedIndex();
      const nextBtnHtml =
        nextIdx !== -1
          ? `<button type="button" class="ac-sim-next-btn" data-sim-next="${nextIdx}">下一情形 · ${scenarios[nextIdx].num} ${scenarios[nextIdx].short} →</button>`
          : `<span class="ac-sim-all-done">全部 ${scenarios.length} 组情形已完成</span>`;
      const verdictLead = revealed ? '标准落位：' : '判断准确：';

      resultEl.innerHTML = `
        <div class="ac-sim-verdict is-correct">
          <div class="ac-sim-verdict-copy"><strong>${verdictLead}</strong>${chosen.why}</div>
          ${nextBtnHtml}
        </div>
        ${renderCardsHtml(sc)}
      `;

      const nextBtn = resultEl.querySelector('[data-sim-next]');
      nextBtn?.addEventListener('click', () => {
        const target = Number(nextBtn.dataset.simNext);
        if (!Number.isNaN(target)) loadScenario(target);
      });
    }

    function applyChoice(optId, { revealed = false } = {}) {
      const sc = resolveScenario(scenarios[activeIdx]);
      const pickedMap = getPickedMap();
      const solvedSet = getSolvedSet();
      pickedMap.set(activeIdx, optId);
      if (optId === sc.correct) {
        solvedSet.add(activeIdx);
      }

      const labels = choicesEl.querySelectorAll('.ac-sim-choice');
      labels.forEach((lbl) => {
        const input = lbl.querySelector('input[type="radio"]');
        const id = input?.value;
        if (input) input.checked = id === optId;
        lbl.removeAttribute('data-state');
        if (id === optId) {
          lbl.dataset.state = id === sc.correct ? 'correct' : 'wrong';
        }
      });

      renderNav();
      renderResult(sc, optId, { revealed });
    }

    function loadScenario(idx) {
      activeIdx = idx;
      const sc = resolveScenario(scenarios[idx]);
      const savedPick = getPickedMap().get(idx) || '';
      const jurisPillHtml = sc.jurisBadge ? `<span class="ac-sim-juris-pill">${sc.jurisBadge}</span>` : '';

      promptEl.innerHTML = `
        <div class="ac-sim-prompt-meta">
          <span class="ac-sim-num">情形 ${sc.num} · ${sc.short}</span>
          ${jurisPillHtml}
          <span class="ac-sim-tag">${sc.tag}</span>
        </div>
        <div class="ac-sim-prompt-body">${sc.prompt}</div>
      `;

      const legend = choicesEl.querySelector('legend');
      choicesEl.innerHTML = '';
      if (legend) {
        choicesEl.append(legend);
      } else {
        const lg = document.createElement('legend');
        lg.className = 'ac-sr-only';
        lg.textContent = '选择该经营情形对应的科目表处理方案';
        choicesEl.append(lg);
      }

      const radioName = `ac-sim-group-${instanceId}-${activeJuris}-${idx}`;
      sc.options.forEach((opt, optIdx) => {
        const inputId = `ac-sim-opt-${instanceId}-${activeJuris}-${idx}-${opt.id}`;
        const label = document.createElement('label');
        label.className = 'ac-sim-choice';
        label.htmlFor = inputId;
        if (savedPick === opt.id) {
          label.dataset.state = opt.id === sc.correct ? 'correct' : 'wrong';
        }

        const radio = document.createElement('input');
        radio.type = 'radio';
        radio.className = 'ac-sim-radio';
        radio.id = inputId;
        radio.name = radioName;
        radio.value = opt.id;
        radio.checked = savedPick === opt.id;
        radio.addEventListener('change', () => {
          if (radio.checked) applyChoice(opt.id);
        });

        const copy = document.createElement('span');
        copy.className = 'ac-sim-choice-copy';
        copy.innerHTML = `<span class="ac-sim-choice-title"><span class="ac-sim-letter">${letters[optIdx] || opt.id.toUpperCase()}</span><span>${opt.title}</span></span><span class="ac-sim-choice-desc">${opt.desc}</span>`;

        label.append(radio, copy);
        choicesEl.append(label);
      });

      renderNav();
      renderResult(sc, savedPick);
    }

    renderJurisBar();
    loadScenario(0);
  }

  document.querySelectorAll('[data-ac-tabs]').forEach(initTabs);
  document.querySelectorAll('[data-ac-booklet]').forEach(initBooklet);
  document.querySelectorAll('[data-ac-quiz]').forEach(initQuiz);
  document.querySelectorAll('[data-ac-flow]').forEach(initFlowLens);
  document.querySelectorAll('[data-ac-stamp]').forEach(initStampDrill);
  document.querySelectorAll('[data-ac-coa-sim]').forEach(initCoaSimulator);
})();
