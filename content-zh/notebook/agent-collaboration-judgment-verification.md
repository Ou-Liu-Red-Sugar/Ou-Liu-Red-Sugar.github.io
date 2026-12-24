{
  "title": "Agent 协作分工：机制判断与事实核对",
  "description": "客户付了首款，供应商说设备预计 9 月交付。到了 10 月，怎样核实设备究竟有没有交？把原件摘录、程序验算与经营判断分别留下来。",
  "layout": "entry",
  "notebookid": "zh-agent-collaboration-judgment-verification",
  "math": true,
  "body_format": "markdown",
  "translationKey": "zh-agent-collaboration-judgment-verification"
}

<link rel="stylesheet" href="/notebook/flow-figures.css?v=20261203p1">
<link rel="stylesheet" href="/notebook/conditions.css?v=20261224a">
<script src="/notebook/flow-figures.js?v=20261012-6" defer></script>

假如 Agent 找到一段电话会记录，说供应商“预计明年交货”，又从客户季报里找出一笔预付款，能把它们合在一起，写成供应商已经交了货吗？

在[《事实、推算与经营判断》](/zh/notebook/facts-judgments-price-firewall/)里，我们已经碰到过这类区别。要让另一个人能复查这句话，除了贴出原文，还得交代两份材料说的是不是同一批设备，款项属于哪一期，哪些地方仍需要判断。

## 研究者、Agent 与确定性程序的三方分工 {#nb-i01-triad-boundary}

查几十份文件时，Agent 可以先定位相关段落，把公司、日期和原句带回来。数字一多，交给程序复算更方便。至于一笔预付款能说明什么，得有人回到合同核对付款条件。

如果程序把两个数加得分毫不差，其中一笔却属于另一批设备，最后仍会算错。下面把三方要交给下一位核查的东西列出来。

<figure class="flow-figure" id="nb-i01-triad-fig">
<div class="ff-head"><p class="ff-title">广谱一手研究的三方协作契约：机制判断、广谱检索与确定性验算</p><span class="ff-sub">每类工作交给最不容易出错的执行者，不把商业推理交给公式，也不把算账交给语言模型</span></div>
<div class="nb-fig-stage">
<div class="nb-cols-3">
  <div class="nb-step is-core">
    <p class="nb-step-title">研究者 · 机制与决策</p>
    <ul class="nb-step-list">
      <li>界定要查的项目、合同与报告期间</li>
      <li>判断材料能支持什么，记下还有哪些解释</li>
    </ul>
    <p class="nb-step-foot" style="color:#145343;font-weight:700">不允许外包给因子打分表</p>
  </div>
  <div class="nb-step is-warn">
    <p class="nb-step-title">Agent · 广谱一手检索</p>
    <ul class="nb-step-list">
      <li>批量扫描多公司 SEC 原件，抽取表外租约、担保与口径差</li>
      <li>找出电话会原话、发言人、日期和上下文</li>
    </ul>
    <p class="nb-step-foot" style="color:#b5483a;font-weight:700">不允许凭记忆裸算财务比率</p>
  </div>
  <div class="nb-step">
    <p class="nb-step-title">确定性程序 · 算术与时间门</p>
    <ul class="nb-step-list">
      <li>按提交日硬过滤防后见穿越，解析 Inline XBRL 科目与单位</li>
      <li>复算三表恒等式、Minsky 覆盖，核对 ∑w_i + r = 1 与瀑布闭合</li>
    </ul>
    <p class="nb-step-foot">同输入必得完全相同复算值</p>
  </div>
</div>
</div>
<figcaption>把“找原件”“做算术”“下判断”拆给三类执行者后，研究扩展到数十家上下游公司时依然能逐笔回溯。</figcaption>
</figure>

按这张契约运转，Agent 承担的是把十份 10-K 与电话会摊平到研究者案头的“广谱调研员”，确定性脚本充当冷酷无情的“复算会计”，而关于一门生意护城河深浅、产能消化节奏和该不该扣动交易扳机的最终主权，始终掌握在研究者手里。

## 结构化三层底稿与裸写研报实证对照 {#nb-i01-layered-dossier}

传统单文件研究报告把原始数据、计算过程和投资观点揉在同一段散文里。一旦让 Agent 照这种格式“一键生成”复杂公司分析，哪怕文中混进了一个错误的附注数字或一处过时的会计口径，流畅的修辞也会把它严密包住，肉眼通读极难察觉。

<span data-text-versions id="nb-i01-text-dossier">底稿里可以把原件摘录、计算和判断分开保存。发现一项差错时，先找到最早出错的那一步，再检查哪些结论用到了它<span data-text-detail>。原件摘录写清表名、日期、行名和单位。计算保留输入和公式，例如按现金流量表复算自由现金流。判断则写清哪条材料支持哪一句话，还有什么情况也能解释同一组数字</span>。[^sec-ixbrl]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure" id="nb-i01-workflow-fig" data-ff-views>
<div class="ff-head"><p class="ff-title">复杂财报协作实证：直接让 Agent 写综合研报 vs. 三层结构化底稿</p><div class="ff-switch" role="group" aria-label="切换协作模式" hidden><button type="button" data-ff-view-choice="monolith" aria-pressed="true">高风险做法：一键裸写综合研报</button><button type="button" data-ff-view-choice="layered" aria-pressed="false">稳健做法：原件定位＋程序验算＋机制留档</button></div></div>
<div class="nb-fig-stage" data-ff-only="monolith">
<div class="nb-fork is-2stage">
  <div class="nb-step is-warn">
    <p class="nb-step-title">单一指令裸写研报</p>
    <p class="nb-step-text">事实、心算比率、观点混在同一篇流畅散文里</p>
    <p class="nb-step-foot" style="color:#b5483a;font-weight:700">读着顺畅 · 极难验错</p>
  </div>
  <span class="nb-arrow is-risk" aria-hidden="true"></span>
  <div class="nb-branches">
    <div class="nb-step is-risk">
      <p class="nb-step-title">UNH 复杂附注失真</p>
      <p class="nb-step-text">二手摘要拼凑，易张冠李戴乃至编造无法定位的附注出处；缺行号与申报表项绑定。</p>
    </div>
    <div class="nb-step is-risk">
      <p class="nb-step-title">CAT 分部与时态误读</p>
      <p class="nb-step-text">铁路业务从一个分部调到另一个分部，摘要却把它写成了出售资产。</p>
    </div>
    <div class="nb-step is-risk">
      <p class="nb-step-title">NVDA 科目漏算</p>
      <p class="nb-step-text">漏读 341.43 亿流动有价债，将净现金龙头误判为净负债；缺少资产负债表前四行交叉恒等式校核。</p>
    </div>
  </div>
</div>
</div>
<div class="nb-fig-stage" data-ff-only="layered" hidden>
<div class="nb-flow">
  <div class="nb-step">
    <p class="nb-step-title">第一层：一手原件底稿</p>
    <ul class="nb-step-list">
      <li>绑定 10-K / 10-Q / 8-K，注明表名、附注与期间</li>
      <li class="is-em">查无原件定位一律退回</li>
    </ul>
    <p class="nb-step-foot" style="color:#145343;font-weight:700">拦下 UNH 幻觉与 CAT 误读</p>
  </div>
  <span class="nb-arrow" aria-hidden="true"></span>
  <div class="nb-step is-core">
    <p class="nb-step-title">第二层：程序验算底稿</p>
    <ul class="nb-step-list">
      <li>自动复算三表恒等式，校验广义现金与全口径债</li>
      <li class="is-em">验算 ∑w_i + r = 1 闭合</li>
    </ul>
    <p class="nb-step-foot" style="color:#145343;font-weight:700">补回 NVDA 341.4 亿短投</p>
  </div>
  <span class="nb-arrow" aria-hidden="true"></span>
  <div class="nb-step is-solid-core">
    <p class="nb-step-title">第三层：机制判断底稿</p>
    <ul class="nb-step-list">
      <li>哪些判断还有别的解释？下一份材料能核对哪一项？</li>
      <li>事前冻结供 1–3 年复盘</li>
    </ul>
    <p class="nb-step-foot">错因可精确落到具体哪一层</p>
  </div>
</div>
</div>
<figcaption>核对 UnitedHealth Group（UNH）、Caterpillar（CAT）和 NVIDIA（NVDA）的材料时，可以先从摘要回到原表，再复算引用的数字。</figcaption>
</figure>

比如，发现 CAT 某个分部少了一项业务，得接着查其他分部有没有多出同一项。收入是否仍在合并报表里，跟这笔收入划到哪个分部，是两个问题。[^cat-q3] 查 UNH 的出处和 NVDA 的现金流量表时，同样可以先核对表名、报告期间和原始行名，再看程序取的是哪个数。[^unh-q3]<sup>，</sup>[^nvda-q2]

## 截止日冻结与五档披露质量标记 {#nb-i01-cutoff-quality}

在跨公司或多时点研究里，两类技术隐患最容易在无声中破坏可信度：**后见信息穿越**与**口径颗粒度混为一谈**。

<span data-text-versions id="nb-i01-text-regfd">先说时间边界。每一份 SEC 申报都有两个不同日期——**会计期末**（`period_end`）与**公开提交日**（`filing_date`）；确定性程序一律按 `filing_date <= 研究截止日` 设立硬过滤门，绝不提前读入尚未公开的报表<span data-text-detail>（例如同样截至 `2026-09-30` 的三季报，Amazon（AMZN）提交日为 `2026-10-30`，CAT 为 `2026-11-04`；依据美国 SEC Regulation FD 公平信息披露规则，上市公司不得向少数机构提前泄露重大未公开信息，因此在 10 月中旬做截面研究时，即便三季度已结束，系统也须拦截 11 月初才披露的季报）</span>。[^sec-regfd]<sup>，</sup>[^finra-earnings]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

再说披露质量。现实财报从来不是整齐划一的数据库，各家公司在客户集中度、债务到期拆分或细分毛利上的披露深度千差万别。让 Agent 和脚本在入库时给每一条数值显式贴上**五档质量标记**，就能防止模糊代理伪装成精确事实：

<figure class="flow-figure" id="nb-i01-quality-fig">
<div class="ff-head"><p class="ff-title">披露读数五档质量标记谱系：从直接申报到“未知不补零”</p><span class="ff-sub">程序与 Agent 入库时必须显式标注数据成色，禁止静默用零或粗糙代理冒充一手直出</span></div>
<div class="nb-fig-stage">
<div class="nb-matrix">
  <div class="nb-m-row" style="--row-c:#145343"><strong style="color:#145343">① 直接申报（Reported）</strong><span>主表或附注原文直出，绑定提交日与表项名称 → 直接进入恒等式复算</span></div>
  <div class="nb-m-row" style="--row-c:#6b9f8c"><strong>② 口径代理（Proxy）</strong><span>显式写明替代公式与偏差方向（例：CRWV 主表短债 61.8 亿 vs 附注全口径 75.13 亿）</span></div>
  <div class="nb-m-row" style="--row-c:#c2925e"><strong style="color:#8f6033">③ 年度／滚动折算（TTM）</strong><span>跨季报年报拼接必标频率，防旧年报口径覆盖新季报（例：CRWV 67% vs 36%）</span></div>
  <div class="nb-m-row" style="--row-c:#a8743f"><strong style="color:#8f6033">④ 重分类断点（Break）</strong><span>分部或口径变更处强制切断前后同比（例：CAT 铁路业务从 P&amp;E 调入 RI）</span></div>
  <div class="nb-m-row" style="--row-c:#b5483a;background:#fdf2f0"><strong style="color:#b5483a">⑤ 未单列披露（Unknown）</strong><span style="color:#b5483a">严守“未知绝不按 0 填补”，如实记录披露盲区并输出行业覆盖率</span></div>
</div>
</div>
<figcaption>把五档质量标签固化在数据表字段里，后续做跨公司汇总与异常预警时，就能一眼看清缺口究竟来自真风险还是统计盲区。</figcaption>
</figure>

<span data-text-versions id="nb-i01-text-quality">其中最容易被忽视的是第二档与第五档的交叉隐患<span data-text-detail>（以 CoreWeave（CRWV）为例：若自动化脚本只读取主表 XBRL 简项标签，会抓到 61.8 亿美元的一年内到期债务代理值，漏掉债务附注 Note 10 中追索与非追索合并后的 75.13 亿美元全口径；而一旦在程序里强制标注“主表代理，待附注核实”，研究者在触碰偿债红线前就会立刻翻开附注补齐 13.33 亿美元差额。同样地，某家供应商未披露客户预付款时保留“未单列”标记，才能避免跨公司汇总把缺数当成零预收）</span>。[^crwv-q2]<sup>，</sup>[^crwv-10k]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 电话会里的计划与实际交付 {#nb-i01-transcript-firewall}

除正式财务报表外，业绩电话会问答是捕捉产能交期、涨价阻力与客户心态变化的重要窗口。可管理层在口头表达里常常夹杂修饰与远期愿景，Agent 摘要一不小心就会把“我们正在筹划 2027 年爬坡的新产线”浓缩成“新增产能已开始贡献营收”。

假设管理层在 5 月的电话会上说，客户已预付首款，设备预计 9 月交付。到了 10 月，我们再翻出这句话，能确定的仍是管理层在 5 月作过什么说明。要回答设备到底交了没有，得找后来的记录。

<figure class="flow-figure nc-fig " id="nb-i01-gate-fig" aria-labelledby="nb-i01-gate-fig-head">
<div class="ff-head"><p class="ff-title" id="nb-i01-gate-fig-head">九月已经过去，设备交了吗？</p><span class="ff-sub">以下为虚构的项目记录</span></div>
<div class="nc-rows">
<div class="nc-row"><strong>5 月电话会</strong><span>管理层预计 9 月发货</span><b>当时的计划</b></div>
<div class="nc-row"><strong>9 月出库单</strong><span>同一批设备已运出</span><b>厂商已发货</b></div>
<div class="nc-row"><strong>10 月客户公告</strong><span>设备仍在调试</span><b>尚待验收</b></div>
</div>
<figcaption>若约定验收后才付尾款，出库单可以证明发货，不能替客户确认验收。</figcaption>
</figure>

接下来，我们把客户和供应商的账放在一起读。客户列出的预付款，能不能在供应商的账上找到对应的合同负债？[《跨公司三表印证与产业链对账》](/zh/notebook/cross-company-three-statements/)从这类问题展开。

[^sec-ixbrl]: U.S. Securities and Exchange Commission，[Inline XBRL Structured Data Overview](https://www.sec.gov/structureddata/inline-xbrl)，2026-12-02 查阅，关于机读 XBRL 标签与人读财务报表统一披露及 EDGAR 数据核对的官方规范。
[^unh-q3]: UnitedHealth Group Incorporated，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/731766/000073176626000266/unh-20260930.htm)，2026-11-03 提交，复杂医疗保险分部消抵与准备金附注结构。
[^cat-q3]: Caterpillar Inc.，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm)（2026-11-04，Note 16 分部重分类与 1.5 GW 产能计划）及 [Q2 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/18230/000001823026000046/cat-20260630.htm)。
[^nvda-q2]: NVIDIA Corporation，[Q2 FY2027 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda-20260726.htm)，2026-08-26 提交，资产负债表现金及等价物（224.43 亿美元）与流动有价债务证券（341.43 亿美元）。
[^sec-regfd]: U.S. Securities and Exchange Commission，[Final Rule Release No. 33-7881：Selective Disclosure and Insider Trading（Regulation FD）](https://www.sec.gov/rules/final/33-7881.htm)，2000-08-15 发布。
[^finra-earnings]: FINRA，[What Is Earnings Season?](https://syndication.finra.org/content/what-earnings-season)，2026-09-23 查阅，关于季度财报公布日与市场重估时序的说明。
[^crwv-q2]: CoreWeave, Inc.，[Q2 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000366/crwv-20260630.htm)，2026-08-12 提交，Note 2（Q2 单季客户集中度 36%）与 Note 10（合并追索与非追索一年内到期债务 75.13 亿美元）。
[^crwv-10k]: CoreWeave, Inc.，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000104/crwv-20251231.htm)，2026-03-02 提交，2025 年度客户集中度 67.0%，与季报口径对照。
