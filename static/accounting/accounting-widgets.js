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
            ? '借方余额'
            : '贷方余额'
          : net >= 0
          ? '贷方余额'
          : '借方余额';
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

      body.append(mkCol('dr', '借方 Debit', h.dr), mkCol('cr', '贷方 Credit', h.cr));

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
        eventBox.innerHTML = `<small>${st.date}</small>${st.narrative}`;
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

      stage.innerHTML = '';
      if (mode === 'spread') {
        const spread = document.createElement('div');
        spread.className = 'ac-booklet-spread' + (flipDir ? ` is-flip-${flipDir}` : '');

        const left = document.createElement('div');
        left.className = 'ac-page is-debit-page';
        left.innerHTML = `<div class="ac-page-tag"><span>左页 · 借方 Debit（去向 / 落点）</span><span>#${currentStep + 1}</span></div>`;
        drAccts.forEach((id) => left.append(renderTCard(id, currentStep)));

        const spine = document.createElement('div');
        spine.className = 'ac-spine';
        spine.innerHTML = `<div class="ac-seal">借 ＝ 贷<br>${fmtAmount(stepDr)}</div><span class="ac-spine-eq">第 ${currentStep + 1}/${steps.length} 页<br>前页淡墨保留</span>`;

        const right = document.createElement('div');
        right.className = 'ac-page is-credit-page';
        right.innerHTML = `<div class="ac-page-tag"><span>右页 · 贷方 Credit（来源 / 放出）</span><span>#${currentStep + 1}</span></div>`;
        crAccts.forEach((id) => right.append(renderTCard(id, currentStep)));

        spread.append(left, spine, right);
        stage.append(spread);
      } else {
        const grid = document.createElement('div');
        grid.className = 'ac-booklet-index';
        spec.accounts.forEach((acct) => grid.append(renderTCard(acct.id, currentStep)));
        stage.append(grid);
      }

      if (strip) {
        strip.innerHTML = `<span>本步复核：借方 <strong>${fmtAmount(stepDr)}</strong> ＝ 贷方 <strong>${fmtAmount(stepCr)}</strong> ${spec.unit || ''}</span><span>${st.boundaryNote || ''}</span>`;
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

  document.querySelectorAll('[data-ac-tabs]').forEach(initTabs);
  document.querySelectorAll('[data-ac-booklet]').forEach(initBooklet);
  document.querySelectorAll('[data-ac-quiz]').forEach(initQuiz);
  document.querySelectorAll('[data-ac-flow]').forEach(initFlowLens);
})();
