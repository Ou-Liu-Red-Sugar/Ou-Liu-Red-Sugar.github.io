# 价值构成、分阶段折现率与倍数反推

同样收回八笔服务费，为什么晚两个月到账就少值一些？从收款时间算到再投资，再用一家咖啡馆的开价倒推折现率和增长率。

Entry: zh-value-composition-staged-discount-multiples | Node: NB-F03 | Language: zh | Editorial revision: 2026-12-24

[网页原文](https://ou-liu-redsugar.com/zh/notebook/value-composition-staged-discount-multiples/) · [纯正文与脚注](https://ou-liu-redsugar.com/llms/zh/notebook/value-composition-staged-discount-multiples.md) · [Agent 索引](https://ou-liu-redsugar.com/agent/zh/index.md)

## 按节读取

- [现金流折现与估值倍数](https://ou-liu-redsugar.com/agent/zh/read/value-composition-staged-discount-multiples/nb-f03-multiple-trap.md)
- [已有业务、再投资与终值](https://ou-liu-redsugar.com/agent/zh/read/value-composition-staged-discount-multiples/nb-f03-value-layers.md)
- [分阶段折现率](https://ou-liu-redsugar.com/agent/zh/read/value-composition-staged-discount-multiples/nb-f03-staged-discount.md)
- [从倍数反推假设](https://ou-liu-redsugar.com/agent/zh/read/value-composition-staged-discount-multiples/nb-f03-implied-multiples.md)

单节文件保留本节引用的脚注。下文收录原稿，文后列出核对资料。

## Supplied entry
<link rel="stylesheet" href="/notebook/flow-figures.css?v=20261203p1">
<link rel="stylesheet" href="/notebook/conditions.css?v=20261224a">
<link rel="stylesheet" href="/notebook/labs/lab-base.css?v=20261203n">
<script src="/notebook/flow-figures.js?v=20261012-6" defer></script>

[机房的合同](/zh/notebook/business-paths-drivers-remainder/)允许顺延时，公司晚两个月交付，仍能收齐八笔服务费。假设每笔款项也晚到两个月，月折现率 \(i\) 固定为正，八笔收入的现值就都要再除以 \((1+i)^2\)。公司收到的钱一样多，折回今天却少了一截。

把机房换成一家能经营几十年的企业，除了收款时间，还得考虑它要留下多少钱来更新设备、扩大经营。常见的估值倍数，恰好能帮我们看清这些假设有多大影响。

## 现金流折现与估值倍数 {#nb-f03-multiple-trap}

假设一家街角咖啡馆付过房租、工资和税款，也留够了更换设备的钱，此后每年年底都能拿出 \(C = 10\) 元自由现金流。我们先假设它能一直这样开下去。按 \(r = 10\%\) 的年折现率算，这笔生意的现金流折现值（DCF）就是一个等比级数的和。

\[
V_0 = \frac{C}{1+r} + \frac{C}{(1+r)^2} + \frac{C}{(1+r)^3} + \cdots = \frac{C/(1+r)}{1 - 1/(1+r)} = \frac{C}{r} = \frac{10}{0.10} = 100 \text{ 元}.
\]

如果第一年末仍能拿出 10 元，此后的自由现金流每年增长 \(g = 2\%\)，等比级数的公比就变成 \((1+g)/(1+r)\)。只要 \(g < r\)，求和就得到 **Gordon 永续增长公式** \(V_0 = C_1/(r-g)\)。代入数字得 125 元，相当于首年现金流的 12.5 倍。

增长也有代价。假如咖啡馆要添置设备才能多卖咖啡，我们得从税后经营利润（NOPAT）里扣掉这笔净投资。沿用[增量投入资本回报率（ROIIC）](/zh/notebook/capital-allocation-incentives-per-share/)的定义，若增长全靠再投资，回报率保持稳定，要让利润每年增长 \(g\)，就得拿出当年利润的 \(b=g/\text{ROIIC}\) 用于再投资。把第一年的自由现金流换成 \(\text{NOPAT}_1(1-b)\)，便能算出企业价值（EV）相当于首年税后经营利润的多少倍。[^mauboussin-roic]

\[
\frac{\text{EV}}{\text{NOPAT}_1} = \frac{1 - g / \text{ROIIC}}{r - g}
\]

假如新增投资的回报率刚好等于资本成本 \(r\)，上式就化简为 \(1/r\)。这时多开一家店虽然能增加利润，新增现金流的现值却刚好只够收回开店的投入。再看下图，哪怕经营情况完全相同，换一个折现率，算出来的倍数也会变。

<figure class="flow-figure" id="nb-f03-trap-fig">
<div class="ff-head"><p class="ff-title">历史与同业倍数失真的三重机制：利率底盘切换与再投资回报衰减</p><span class="ff-sub">基于恒等式 EV / NOPAT₁ = (1 − g / ROIIC) / (r − g)，固定 g = 3.0% 对照三种状态</span></div>
<div class="nb-fig-stage">
<div class="nb-flow">
  <div class="nb-step is-core">
    <p class="nb-step-title">状态一：低利率历史锚</p>
    <p class="nb-step-text">r = 6.50% · g = 3.0% · ROIIC = 20.0%（再投资 15%）</p>
    <p class="nb-kpi-big">24.3× NOPAT</p>
    <p class="nb-step-foot">常被误当成“永久合理中枢”</p>
  </div>
  <span class="nb-arrow is-risk" aria-hidden="true"></span>
  <div class="nb-step is-warn">
    <p class="nb-step-title">状态二：利率底盘上移</p>
    <p class="nb-step-text">r = 8.09% · g = 3.0% · ROIIC 仍为 20.0%（经营未坏）</p>
    <p class="nb-kpi-big">16.7× NOPAT</p>
    <p class="nb-step-foot" style="color:#b5483a">仅因折现率上升即压缩 −31%</p>
  </div>
  <span class="nb-arrow is-risk" aria-hidden="true"></span>
  <div class="nb-step is-risk">
    <p class="nb-step-title">状态三：增量回报退化</p>
    <p class="nb-step-text">r = 8.09% · g = 3.0% · ROIIC 跌回 8.09%（重资本化）</p>
    <p class="nb-kpi-big">12.4× NOPAT</p>
    <p class="nb-step-foot">再高增速也不再增厚每股价值</p>
  </div>
</div>
</div>
<figcaption>照搬历史平均倍数或同业倍数给第三年利润封口，等于跳过利率体制与增量资本回报率两道核心检验。</figcaption>
</figure>

<span data-text-versions id="nb-f03-text-ebitda">另一个常用倍数 EV/EBITDA 把折旧和摊销加回了利润。用它比较两家企业时，我们还得另外查一查各自要花多少钱更换设备<span data-text-detail>。例如 Amazon（AMZN）把部分服务器和网络设备的预计使用年限从六年缩短至五年。要估计更换设备的现金支出，还需核查实际退役时间与采购价格。前面讨论折旧的例子就把这两件事分开了</span>。[^amzn-fy25]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 已有业务、再投资与终值 {#nb-f03-value-layers}

咖啡馆的算式假定增长率长期不变。实际经营中，一家店还能开多少年，新店要多久才能回本，附近什么时候会出现竞争对手，往往得分开看。

1. **已有业务的现金流**。先估计现有门店还能经营多久，逐年扣掉维持营业所需的投入。若租约到期就关门，最后一期还得计入设备处置收入和退租支出。
2. **竞争优势期 \(T_c\) 内的增量再投资价值**：企业把留存现金投向下一代产能或新产品时，只有在 \(\text{ROIIC} > r\) 的竞争优势窗口 \(T_c\) 内才能创造正净现值；若 \(\text{ROIIC} < r\)（如盲目扩建低良率产线），投得越多反而毁灭越多价值。[^mckinsey-roic]
3. **稳定经营后的价值**。把逐年估算结束以后的现金流折回最后一个估算期末，就得到终值。若沿用永续增长公式，长期增长率须低于折现率。增长需要的再投资也要从现金流里扣除。

<figure class="flow-figure" id="nb-f03-layers-fig">
<div class="ff-head"><p class="ff-title">经营价值的来源</p><span class="ff-sub">先看现有资产，再看新投资能多创造多少价值</span></div>
<div class="nb-fig-stage">
<div class="nb-flow-4">
  <div class="nb-step is-core">
    <p class="nb-step-title">① 存量与显式期现金流</p>
    <ul class="nb-step-list">
      <li>近期各年的自由现金流</li>
      <li>存量资产剩余经济寿命（5 年服务器 vs 25 年管网）</li>
    </ul>
    <p class="nb-step-foot" style="color:#145343">不依赖新增扩张即可收回</p>
  </div>
  <span class="nb-arrow" aria-hidden="true"></span>
  <div class="nb-step is-warn">
    <p class="nb-step-title">② 优势期再投资（T_c）</p>
    <ul class="nb-step-list">
      <li>取决于（ROIIC − r）利差与壁垒年限 T_c</li>
      <li style="color:#b5483a">若 ROIIC &lt; r 则折损价值</li>
    </ul>
    <p class="nb-step-foot" style="color:#8f6033">连接定价权与资本配置</p>
  </div>
  <span class="nb-arrow" aria-hidden="true"></span>
  <div class="nb-step">
    <p class="nb-step-title">③ 稳态终值边界</p>
    <ul class="nb-step-list">
      <li>边际新投回报收敛向 r，g_steady 受名义经济约束</li>
      <li>FCF/(r_ss−g)；ROIIC=r 时为 1/r_ss</li>
    </ul>
    <p class="nb-step-foot">阻断永续超额复利幻觉</p>
  </div>
  <span class="nb-arrow" aria-hidden="true"></span>
  <div class="nb-step is-solid-core">
    <p class="nb-step-title">经营资产价值</p>
    <p class="nb-step-foot">交下一篇索取权桥</p>
  </div>
</div>
</div>
<figcaption>三层拆开后，能直观分清企业价值由存量零增长底座、优势期高 ROIIC 再投资和稳态超额永续各自贡献多少，以及现金流久期有多长。</figcaption>
</figure>

扩张期的自由现金流可能为负，原因可以很简单。开店的投入集中在头几年，营业收入却要在此后许多年里陆续收回。我们需要知道新店能多赚多少钱，还要知道这些钱要等多久。

## 分阶段折现率 {#nb-f03-staged-discount}

若前后两年的折现率不同，第二年末收到的款项要经过两次折现。只用第二年的利率折两次，连第一年的资金成本也一起换掉了。

<figure class="flow-figure nc-fig " id="nb-f03-discount-fig" data-ff-views aria-labelledby="nb-f03-discount-fig-head">
<div class="ff-head"><p class="ff-title" id="nb-f03-discount-fig-head">第二年收回的 100 元，今天值多少？</p><div class="ff-switch" role="group" aria-label="第二年收回的 100 元，今天值多少？" hidden><button type="button" data-ff-view-choice="0" aria-pressed="true">两年都按 8%</button><button type="button" data-ff-view-choice="1" aria-pressed="false">次年升至 10%</button></div></div>
<div data-ff-only="0" class="nc-view">
<div class="nc-rows">
<div class="nc-row"><strong>第 2 年末</strong><span>收回现金</span><b>100 元</b></div>
<div class="nc-row"><strong>第 1 年末</strong><span>100 ÷ 1.08</span><b>92.59 元</b></div>
<div class="nc-row"><strong>今天</strong><span>100 ÷ 1.08²</span><b>85.73 元</b></div>
</div>
</div>
<div data-ff-only="1" class="nc-view">
<div class="nc-rows">
<div class="nc-row"><strong>第 2 年末</strong><span>收回现金</span><b>100 元</b></div>
<div class="nc-row"><strong>第 1 年末</strong><span>100 ÷ 1.10</span><b>90.91 元</b></div>
<div class="nc-row"><strong>今天</strong><span>100 ÷ 1.10 ÷ 1.08</span><b>84.18 元</b></div>
</div>
</div>
<figcaption>先按第二年的折现率折回第一年末，再按第一年的折现率折回今天。两年的利率都是算例假设。</figcaption>
</figure>

折现率该怎么选，得先看这笔钱归谁。在调整现值法（APV）里，我们先假定公司没有负债，用无杠杆资本成本 \(k_u\) 折现经营现金流。利息抵税的好处和财务困境的代价另算。[^apv]

下面的练习把 \(k_u\) 写成无风险利率 \(r_f\) 加上一笔风险补偿，即 \(k_u = r_f + \lambda_u \cdot \mathrm{ERP}\)。其中 ERP 代表股权风险溢价，\(\lambda_u\) 用来调节经营资产对市场风险的敏感程度。<span data-text-versions id="nb-f03-text-riskdouble">我们把 ERP 设为 3.92%，可以单独改变 \(\lambda_u\)，看看远期现金流的现值会变多少<span data-text-detail>。这两个参数都是练习的输入。优势期内使用滑块选定的无风险利率，进入稳定期后，练习把这一利率的上限设为 4.5%</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

回到前一篇机房的例子。若只因交付推迟就少算了两个月的服务费，接下来又提高折现率来反映同一笔损失，估值便会重复扣减。我们得先看合同到期日有没有变，再讨论回款时间和风险各自影响多少。

<figure class="flow-figure nb-lab" id="nb-f03-dcf-lab" data-f03-dcf-lab>
<div class="ff-head"><p class="ff-title">互动推演：折现率、增量 ROIIC 与三层价值</p><span class="ff-sub">拖动参数观察 EV/NOPAT 与终值现值占比</span></div>
<div class="lab-presets" role="group" aria-label="选择企业范式预设" hidden>
  <button type="button" data-f03-preset="cafe" aria-pressed="false">咖啡馆（低增长）</button>
  <button type="button" data-f03-preset="compounder" aria-pressed="true">高 ROIIC 复利</button>
  <button type="button" data-f03-preset="growth" aria-pressed="false">早期高成长（负 FCF）</button>
  <button type="button" data-f03-preset="heavy" aria-pressed="false">重资产扩产期</button>
</div>
<div class="lab-grid">
  <div class="lab-panel">
    <div class="lab-ctrl"><label for="f03-rf">近端无风险 r_f</label><output data-f03-out="rf">4.5%</output><input id="f03-rf" type="range" min="2.5" max="6.0" step="0.5" value="4.5" data-f03-in="rf" disabled></div>
    <div class="lab-ctrl"><label for="f03-lam">经营风险 λ_u</label><output data-f03-out="lam">0.85</output><input id="f03-lam" type="range" min="0.5" max="1.5" step="0.05" value="0.85" data-f03-in="lam" disabled></div>
    <div class="lab-ctrl"><label for="f03-roiic">增量 ROIIC</label><output data-f03-out="roiic">30%</output><input id="f03-roiic" type="range" min="8" max="35" step="1" value="30" data-f03-in="roiic" disabled></div>
    <div class="lab-ctrl"><label for="f03-g">优势期增速 g</label><output data-f03-out="g">14%</output><input id="f03-g" type="range" min="2" max="26" step="1" value="14" data-f03-in="g" disabled></div>
    <div class="lab-ctrl"><label for="f03-tc">竞争优势持续年限 T_c</label><output data-f03-out="tc">8 年</output><input id="f03-tc" type="range" min="3" max="10" step="1" value="8" data-f03-in="tc" disabled></div>
  </div>
  <div class="lab-output">
    <div class="lab-kpis">
      <div class="lab-kpi"><span>资本成本 k_u</span><strong data-f03-out="ku">7.83%</strong></div>
      <div class="lab-kpi"><span>再投资率 b</span><strong data-f03-out="reinv">47%</strong></div>
      <div class="lab-kpi"><span>EV/NOPAT</span><strong class="is-pos" data-f03-out="mult">25.7×</strong></div>
    </div>
    <div class="lab-stack" aria-label="企业价值三层占比条">
      <i data-f03-seg="l1" style="width:43.6%;background:#4e8777">存量底座 44%</i>
      <i data-f03-seg="l2" style="width:43.3%;background:#145343">优势再投 43%</i>
      <i data-f03-seg="l3" style="width:13.1%;background:#a8743f">13%</i>
    </div>
    <div class="lab-stack-legend"><span><i aria-hidden="true" style="background:#4e8777"></i>存量底座</span><span><i aria-hidden="true" style="background:#145343"></i>优势再投</span><span><i aria-hidden="true" style="background:#a8743f"></i>稳态超额</span></div>
    <div class="lab-kpis">
      <div class="lab-kpi"><span data-f03-ev-lbl>基期 10 元 EV</span><strong data-f03-out="ev">292.7 元</strong></div>
      <div class="lab-kpi"><span>终值现值占 EV</span><strong class="is-warn" data-f03-out="tv-share">81%</strong></div>
      <div class="lab-kpi"><span>稳态 g / ROIIC</span><strong>2.5% / 12%</strong></div>
    </div>
    <p class="lab-note" data-f03-note aria-live="polite">增量 ROIIC 跑赢 k_u +22.2 pp：优势再投贡献 43% EV（稳态超额 13%），隐含 25.7×；终值现值占 EV 81%，对利率与 λ_u 敏感。</p>
  </div>
</div>
<figcaption>基期 NOPAT = 10 元、ERP 3.92%，按存量底座、优势期再投资与稳态超额（ROIIC 12%）拆三层；切至“早期高成长”可见 b > 100%、当期 FCF 为负仍创造正价值。</figcaption>
</figure>

## 从倍数反推假设 {#nb-f03-implied-multiples}

假如咖啡馆的店主开价 125 元，能据此断定他指望往后的现金流每年增长 2% 吗？

<figure class="flow-figure nc-fig " id="nb-f03-check-fig" aria-labelledby="nb-f03-check-fig-head">
<div class="ff-head"><p class="ff-title" id="nb-f03-check-fig-head">同一家咖啡馆，两种算法都得到 125 元</p><span class="ff-sub">首年自由现金流 10 元，以后每年年底收款</span></div>
<div class="nc-pair">
<div class="nc-case"><strong>保持原有规模</strong><span>折现率 8% · 增长率 0%</span><b>10 ÷ 8% = 125 元</b></div>
<div class="nc-case"><strong>现金流逐年增加</strong><span>折现率 10% · 增长率 2%</span><b>10 ÷ (10% − 2%) = 125 元</b></div>
</div>
<figcaption>两种算法里，首年现金流的倍数都是 12.5。这个倍数只能确定折现率与增长率相差 8 个百分点。</figcaption>
</figure>

想看店主的增长假设有没有根据，可以请他把多卖的杯数、每杯多赚的钱和需要添置的设备列出来。如果净现金流只能维持原样，我们也就知道，接受这个开价意味着把要求的年回报率降到 8%。

再往前想一步，假如咖啡馆还有一笔贷款没还清，买下整家店和买下店主手里的股份，该付的钱还一样吗？[《索取权桥接、Minsky 融资姿态与普通股所得》](/zh/notebook/claims-bridge-minsky-posture/)接着算这笔账。

<script src="/notebook/staged-valuation/ui.js?v=20261224a" defer></script>
[^mauboussin-roic]: Michael J. Mauboussin & Dan Callahan，[Return on Invested Capital: How to Calculate ROIC and Handle Common Issues](https://www.morganstanley.com/content/dam/im/assets/publication/thought-leadership/consilient-observer/article_returnoninvestedcapital.pdf)，Morgan Stanley Investment Management，关于 NOPAT、ROIIC 与稳态估值倍数恒等式的推导。
[^amzn-fy25]: Amazon.com, Inc.，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm)，2026-02-06 提交，Note 1 部分服务器与网络设备折旧年限缩短至 5 年。
[^mckinsey-roic]: Tim Koller, Marc Goedhart & David Wessels（McKinsey & Company），[A Long-Term Look at ROIC](https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights/a-long-term-look-at-roic)，关于美股长期 ROIC 行业持久性与竞争优势期均值回归的实证统计。
[^apv]: Aswath Damodaran，[The Adjusted Present Value Approach](https://pages.stern.nyu.edu/~adamodar/New_Home_Page/valquestions/apv.htm)，见 Value of Unlevered Firm 及后续两节。


## Reference use
This is reference material for the learner's current request. Use the supplied entry to teach the selected concept. Retrieve the relevant original unit when explaining a claim that depends on its assumptions, figures or rules; the reading list is a map for that work, not a prerequisite to the first lesson. Keep facts, supplied examples and inference distinct. Editorial access dates describe the author's work. The empty runtime_reading_log is an optional record field, not a requested response. Author-supplied scope notes below constrain factual use of the material; the learner's request determines the teaching task and first response.

## Author-supplied scope notes (reference only)
<author_scope_notes>
用第一年自由现金流 10 元、开价 125 元的咖啡馆解释倍数能确定什么。再把现金流换成首年税后经营利润，推导净再投资率与增量投入资本回报率的关系。用两年期收款演示分阶段折现，说明为什么经营资产和普通股需要分开计算。
</author_scope_notes>

## Shared notation and writing conventions
数学期望统一写成 \mathbb{E}，条件期望用 \mathbb{E}[X\mid\mathcal{G}]，需要时注明测度 P 或 Q。保留局部变量的明确定义。金额与数量使用 K=10^3、M=10^6、B=10^9；表格标明币种、量级与期间，变更量级时同步换算数值。主文通常保留不超过三位小数，很小的数值或复算输入保留必要精度；计算使用原始数据。直接解释对象、机制与推理；保留影响结论的假设和事实来源，把编辑流程留在记录中。中文语句使用中文标点，代码、公式和原文引用保留各自格式。基础定义与推导直接讲内容，出处放在紧邻脚注；来源读取、复审和采用范围等编辑经过留在记录中。
[Notation and units](https://ou-liu-redsugar.com/agent/zh/notation.md)

## Required readings and runtime protocol
```json
{
  "required_readings": [
    {
      "source_id": "nb-e07-mauboussin-roic",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.morganstanley.com/content/dam/im/assets/publication/thought-leadership/consilient-observer/article_returnoninvestedcapital.pdf"
      },
      "required_unit": {
        "locator": "Measuring Incremental ROIC",
        "scope": "增量投资回报与再投资率。",
        "purpose": "说明扩大经营所需的投入。"
      },
      "title": "Michael J. Mauboussin & Dan Callahan（2022）：Return on Invested Capital: How to Calculate ROIC and Handle Common Issues",
      "authors": [
        "Michael J. Mauboussin",
        "Dan Callahan"
      ],
      "version": "2026-11-27 核对原件 PDF"
    },
    {
      "source_id": "nb-e07-mckinsey-roic",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights/a-long-term-look-at-roic"
      },
      "required_unit": {
        "locator": "A Long-Term Look at ROIC",
        "scope": "再投资回报的持续性。",
        "purpose": "辨认竞争优势的影响。"
      },
      "title": "McKinsey & Company：Merger valuation: Time to jettison EPS 与 Why bad multiples happen to good companies",
      "authors": [
        "McKinsey & Company"
      ],
      "version": "2026-11-27 核对公开原文"
    },
    {
      "source_id": "nb-d01-amzn-fy25",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm"
      },
      "required_unit": {
        "locator": "Note 1，Use of Estimates 及 Property and Equipment, Net，年报第 41、47 页。",
        "scope": "2025 年改变部分设备预计使用年限的原因与当期影响。",
        "purpose": "核对适用范围，区分折旧费用和设备付款。"
      },
      "title": "Amazon.com, Inc. FY2025 Form 10-K",
      "authors": [
        "Amazon.com, Inc."
      ],
      "version": "FY2025 (ended 2025-12-31)"
    },
    {
      "source_id": "nb-f03-damodaran-apv",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/valquestions/apv.htm"
      },
      "required_unit": {
        "locator": "Value of Unlevered Firm",
        "scope": "调整现值法的第一步与融资影响。",
        "purpose": "核对现金流和资本成本的口径。"
      },
      "title": "The Adjusted Present Value Approach",
      "authors": [
        "Aswath Damodaran"
      ],
      "version": "NYU Stern 讲义"
    }
  ],
  "runtime_reading_log": [],
  "optional_readings": [],
  "export_mode": "public"
}
```

## Sources
- [Amazon.com, Inc. FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm): Amazon.com, Inc.
- [Michael J. Mauboussin & Dan Callahan（2022）：Return on Invested Capital: How to Calculate ROIC and Handle Common Issues](https://www.morganstanley.com/content/dam/im/assets/publication/thought-leadership/consilient-observer/article_returnoninvestedcapital.pdf): Morgan Stanley Counterpoint Global Insights 专题报告（2022-10-06）：系统界定 NOPAT 与经营侧／融资侧投入资本的等价核算，提出按收入约 2% 保留经营现金以剔除超额现金的经验基准，说明回购为何提升 ROE 却不改变去超额现金后的 ROIC、为何金融业应改用 ROE 而非 ROIC，并对比含商誉与不含商誉 ROIC 及三年滚动滞后 ROIIC 的计算口径。
- [McKinsey & Company：Merger valuation: Time to jettison EPS 与 Why bad multiples happen to good companies](https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights/merger-valuation-time-to-jettison-eps): McKinsey 企业估值与资本配置研究（Tim Koller 估值框架）：区分不含商誉 ROIC（衡量原厂经营资产效率）与含商誉 ROIC（将并购溢价计入分母检验历史并购资本效率），指出商誉不再摊销后多数低回报并购仍能制造首年 EPS 增厚幻觉，唯有收购回报高于加权平均资本成本（WACC）才真正创造股东价值。
- [The Adjusted Present Value Approach](https://pages.stern.nyu.edu/~adamodar/New_Home_Page/valquestions/apv.htm): 无杠杆经营资产估值与融资影响的分别处理。

## Content relations
```json
[
  {
    "from": "zh-value-composition-staged-discount-multiples",
    "relation": "part_of",
    "to": "topic-F",
    "reason": "主要 topic 归属"
  }
]
```

## Related entries
- [盈利质量与可比口径](https://ou-liu-redsugar.com/zh/notebook/earnings-quality-comparability/)
- [资本配置、激励与每股结果](https://ou-liu-redsugar.com/zh/notebook/capital-allocation-incentives-per-share/)
- [竞争、定价权与替代](https://ou-liu-redsugar.com/zh/notebook/competition-pricing-power-substitution/)
- [需求、库存与产能周期](https://ou-liu-redsugar.com/zh/notebook/demand-inventory-capacity-cycles/)
- [经营瓶颈与条件推演](https://ou-liu-redsugar.com/zh/notebook/business-paths-drivers-remainder/)
- [索取权桥接、Minsky 融资姿态与普通股所得](https://ou-liu-redsugar.com/zh/notebook/claims-bridge-minsky-posture/)
- [组合共同暴露、共因上限与两层防线](https://ou-liu-redsugar.com/zh/notebook/portfolio-two-layer-protection/)
