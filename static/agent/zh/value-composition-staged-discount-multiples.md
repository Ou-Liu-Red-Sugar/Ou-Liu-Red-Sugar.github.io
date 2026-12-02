# 价值构成、分阶段折现率与倍数反推

拆穿直接套用历史或同业估值倍数的利率与资本密集度幻觉；将路径企业价值分解为存量资产寿命期现金流、竞争优势期再投资超额价值与稳态终值边界，用近期国债曲线衔接稳态利率、S&P 500 隐含风险溢价与非价格相对风险系数 λ 构建分阶段折现率，并把隐含 P/E 与 EV/NOPAT 严格留作输出核验。

Entry: zh-value-composition-staged-discount-multiples | Node: NB-F03 | Language: zh | Editorial revision: 2026-11-29

## Reference use
This is reference material for the learner's current request. Use the supplied entry to teach the selected concept. Retrieve the relevant original unit when explaining a claim that depends on its assumptions, figures or rules; the reading list is a map for that work, not a prerequisite to the first lesson. Keep facts, supplied examples and inference distinct. Editorial access dates describe the author's work. The empty runtime_reading_log is an optional record field, not a requested response. Author-supplied scope notes below constrain factual use of the material; the learner's request determines the teaching task and first response.

## Author-supplied scope notes (reference only)
<author_scope_notes>
本篇为主线卷五核心篇 NB-F03《价值构成、分阶段折现率与倍数反推》，承接 NB-E06 盈利质量、NB-E07 资本配置与 ROIIC、NB-D04 定价权、NB-D06 周期及 NB-F02 经营路径，建立从路径现金流到企业价值（EV）的折现与倍数校验体系。全篇分四节：一、倍数陷阱（#nb-f03-multiple-trap）：基于恒等式 EV/NOPAT₁ = (1 − g/ROIIC)/(r − g)，量化演示当资本成本由低利率时代 6.50% 升至 8.09% 时合理倍数如何压缩 31%（24.3× 至 16.7×），以及 ROIIC 跌回资本成本时降至 12.4×，并指出 EV/EBITDA 忽略服务器短折旧（如 AMZN 5 年折旧）的失真。二、三层价值拆解（#nb-f03-value-layers）：将路径企业价值分解为存量资产寿命期现金流、竞争优势期 T_c 内超额再投资价值（取决于 ROIIC − r）与受名义经济增速约束的稳态终值边界。三、分阶段折现率与不用价格 β 的风险系数 λ（#nb-f03-staged-discount）：近端锚定 FRED 国债曲线（DTB3 票息等价 4.097%、DGS2 4.61%、DGS10 4.98%），过渡至统一稳态无风险率 4.1725%，叠加同口径 S&P 500 隐含 ERP（3.92%）；摒弃历史股价回归 β，改由信用利差（对照 DAAA 5.98%、DBAA 6.47% 及公司债利差）、同业资本成本与商业杠杆三方印证 λ（如 AMZN λ=0.96、CAT λ=1.00），严防分子分母双重惩罚。四、倍数只作输出校验（#nb-f03-implied-multiples）：将折现价值换算回隐含 EV/NOPAT 与 P/E，对比 CAT 周期顶部估值透支与 AMZN 密集折旧期静态倍数假象，交接至 NB-F04 索取权桥接。
</author_scope_notes>

## Shared notation and writing conventions
数学期望统一写成 \mathbb{E}，条件期望用 \mathbb{E}[X\mid\mathcal{G}]，需要时注明测度 P 或 Q。保留局部变量的明确定义。金额与数量使用 K=10^3、M=10^6、B=10^9；表格标明币种、量级与期间，变更量级时同步换算数值。主文通常保留不超过三位小数，很小的数值或复算输入保留必要精度；计算使用原始数据。直接解释对象、机制与推理；保留影响结论的假设和事实来源，把编辑流程留在记录中。中文语句使用中文标点，代码、公式和原文引用保留各自格式。基础定义与推导直接讲内容，出处放在紧邻脚注；来源读取、复审和采用范围等编辑经过留在记录中。
[Notation and units](https://ou-liu-red-sugar.github.io/agent/zh/notation.md)

## Required readings and runtime protocol
```json
{
  "required_readings": [
    {
      "source_id": "nb-m03-fred-dgs10",
      "access": {
        "kind": "html_full_text",
        "uri": "https://fred.stlouisfed.org/graph/fredgraph.csv?id=DGS10&cosd=2007-01-01&coed=2026-10-31"
      },
      "required_unit": {
        "locator": "2026-10-29 观测值（DGS10 4.98%），配合 DTB3（贴现率 4.00%／票息等价 4.097%）、DGS2（4.61%）、DAAA（5.98%）与 DBAA（6.47%）。",
        "scope": "核对分阶段折现率近端无风险收益率曲线输入，以及高等级与投资级企业债收益率的机会成本与信用利差参照。",
        "purpose": "锚定分阶段无风险折现率与相对风险系数 λ 的债市校核标尺。"
      },
      "title": "FRED：Market Yield on U.S. Treasury Securities at 10-Year Constant Maturity（DGS10）",
      "authors": [
        "Board of Governors of the Federal Reserve System",
        "Federal Reserve Bank of St. Louis"
      ],
      "version": "2026-11-28 核对 FRED"
    },
    {
      "source_id": "nb-m03-damodaran-erp",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://pages.stern.nyu.edu/~adamodar/pc/implprem/ERPNov26.xlsx"
      },
      "required_unit": {
        "locator": "S&P 500 指数前瞻现金流倒推隐含股权风险溢价（ERP 约 3.92%，2026 年 11 月口径）。",
        "scope": "核对在同一无风险利率路径下从宽基指数现价与预期回购分红倒推隐含 ERP 的计算口径。",
        "purpose": "确保个股折现率与宽基市场基准共用一致的风险溢价锚点。"
      },
      "title": "Aswath Damodaran：Implied Equity Risk Premium（November 2026）",
      "authors": [
        "Aswath Damodaran"
      ],
      "version": "2026-11-28 核对公开数据"
    },
    {
      "source_id": "nb-e07-mauboussin-roic",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.morganstanley.com/content/dam/im/assets/publication/thought-leadership/consilient-observer/article_returnoninvestedcapital.pdf"
      },
      "required_unit": {
        "locator": "Measuring Incremental ROIC 与 Valuation Multiples（EV/NOPAT 与 ROIIC、增速 g 及资本成本 r 的恒等关系）。",
        "scope": "核对稳态价值乘数公式 (1 − g/ROIIC)/(r − g) 及当 ROIIC = r 时增长不创造超额价值的原理。",
        "purpose": "证明为何历史或同业倍数随利率与再投资回报切换而剧烈漂移。"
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
        "locator": "美股长期 ROIC 分布、行业分层持久性与均值回归特征。",
        "scope": "核对竞争优势期 T_c 结束后增量资本回报向行业中枢与资本成本收敛的经验边界。",
        "purpose": "约束三层价值分解中的竞争优势期长度与稳态终值边界。"
      },
      "title": "McKinsey & Company：Merger valuation: Time to jettison EPS 与 Why bad multiples happen to good companies",
      "authors": [
        "McKinsey & Company"
      ],
      "version": "2026-11-27 核对公开原文"
    },
    {
      "source_id": "nb-m3-amzn-10q-26q3",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm"
      },
      "required_unit": {
        "locator": "Debt 附注（二级市场票据公允价值约面值 89.5%，对应 5.5%–6.5% 收益率）与 Segment Information。",
        "scope": "配合 FY2025 10-K（5 年服务器折旧）核对 AMZN 相对风险系数 λ（0.96）的债市参照及前置折旧期当期 P/E 失真原因。",
        "purpose": "演示高资本开支与短折旧资产企业的价值分解及隐含倍数反推校验。"
      },
      "title": "Amazon.com, Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）",
      "authors": [
        "Amazon.com, Inc."
      ],
      "version": "2026-10-30 提交（截至 2026-09-30）；2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-m3-cat-10q-26q3",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm"
      },
      "required_unit": {
        "locator": "Segment Information、Debt 利差参考（长债约 T + 47 bp）与 FY2025 10-K 历史周期利润率。",
        "scope": "核对 CAT 相对风险系数 λ = 1.00、稳态增长率 2.5% 下对应的中枢倍数与 623.94 美元市价隐含参数（λ = 0.86、g = 3.1%）的差距。",
        "purpose": "演示如何用隐含倍数反推识别周期景气顶部的估值透支。"
      },
      "title": "Caterpillar Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）",
      "authors": [
        "Caterpillar Inc."
      ],
      "version": "2026-11-04 提交（截至 2026-09-30）；2026-11-28 核对 SEC EDGAR"
    }
  ],
  "runtime_reading_log": [],
  "optional_readings": [],
  "export_mode": "public"
}
```

## Supplied entry
<link rel="stylesheet" href="/notebook/flow-figures.css?v=20261127d">
<link rel="stylesheet" href="/notebook/labs/lab-base.css?v=20261202a">
<script src="/notebook/flow-figures.js?v=20261012-6" defer></script>

日常股票讨论里最省事的估值办法，是算出明年每股收益，再乘上一个“过去十年平均 25 倍 P/E”或“同业平均 15 倍 EV/EBITDA”得出目标价。这套捷径把估值倍数当成了脱离宏观利率与资产寿命独立存在的常数：一旦无风险利率从零利率时代抬升三百多个基点，或者企业为了保住市场份额不得不加大重资产投入、缩短设备折旧年限，照搬旧倍数就会把原本亏钱的买卖算成便宜货。

承接[《盈利质量与可比口径》](/zh/notebook/earnings-quality-comparability/)的税后经营利润清洗、[《资本配置、激励与每股结果》](/zh/notebook/capital-allocation-incentives-per-share/)的增量投入资本回报率（ROIIC）、[《竞争、定价权与替代》](/zh/notebook/competition-pricing-power-substitution/)的竞争优势期，以及上一篇[《业务路径、关键驱动与余量》](/zh/notebook/business-paths-drivers-remainder/)锁定的 1–3 年经营路径，本篇回答怎样把每一条路径上的经营现金流折算成企业价值（EV）：拆清三层价值来源、搭起不依赖股价历史波动回归的分阶段折现率，最后把估值倍数放回它真正该待的位置——输出结果的反推体检表。

## 为什么历史与同业倍数不能直接当估值输入 {#nb-f03-multiple-trap}

在展开复杂估值模型之前，先拿一家 **年赚 10 元的街角咖啡馆**手算一遍现金流折现（DCF），就能把高中等比数列和股票估值连起来。假设咖啡馆每年年底稳定净赚自由现金流 \(C = 10\) 元、永续经营且不增长，要求的年化回报率（折现率）为 \(r = 10\%\)。把未来每一年的 10 元折算回今天相加，恰好是一个公比为 \(\frac{1}{1+r}\) 的无穷等比数列求和：

\[
V_0 = \frac{C}{1+r} + \frac{C}{(1+r)^2} + \frac{C}{(1+r)^3} + \cdots = \frac{C/(1+r)}{1 - 1/(1+r)} = \frac{C}{r} = \frac{10}{0.10} = 100 \text{ 元}.
\]

如果咖啡馆每年还能稳定提价增长 \(g = 2\%\)（次年现金流 \(C_1 = 10\) 元，且满足 \(g < r\)），数列公比变为 \(\frac{1+g}{1+r}\)，同样两行化简即得 **Gordon 永续增长公式** \(V_0 = \frac{C_1}{r - g} = \frac{10}{0.10 - 0.02} = 125\) 元（对应 12.5 倍现金流倍数）。换句话说，**估值倍数不过是贴现率 \(r\)、增长率 \(g\) 与再投资效率压缩后的简写**——只要这几个底层变量稍微变动，合理倍数就会剧烈改写。

回到上市公司财报口径，任何市盈率或企业价值倍数，背后同样是这三个变量压缩后的简写。设企业下一期税后净营业利润为 \(\text{NOPAT}_1\)、长期稳态增长率为 \(g\)、增量投入资本回报率为 \(\text{ROIIC}\)（为实现增长 \(g\) 所需的净再投资率为 \(b = g / \text{ROIIC}\)）、资本成本为 \(r\)，自由现金流永续折现恒等式直接给出合理倍数中枢：[^mauboussin-roic]

\[
\frac{\text{EV}}{\text{NOPAT}_1} = \frac{1 - g / \text{ROIIC}}{r - g}
\]

这道分式直接挑明了跨周期照搬历史均值倍数的两处盲区：其一，分母 \(r - g\) 对无风险利率底盘高度敏感——即便企业的商业护城河、增量回报率与永续增速分毫未损，单是国债收益率中枢上移百余个基点，合理倍数就会大幅收缩；其二，倘若行业扩产内卷令下一代项目的 \(\text{ROIIC}\) 跌回资本成本 \(r\)，分式分子与分母直接约分退化为 \(1 / r\)，此后再高的营收增速也不再增厚每股价值。

<figure class="flow-figure" id="nb-f03-trap-fig">
<div class="ff-head"><p class="ff-title">历史与同业倍数失真的三重机制：利率底盘切换与再投资回报衰减</p><span class="ff-sub">基于恒等式 EV / NOPAT₁ = (1 − g / ROIIC) / (r − g)，固定 g = 3.0% 对照三种状态</span></div>
<div class="rel-svg-wrap business-exchange">
<svg viewBox="0 0 720 195" role="img" aria-label="估值倍数随利率与 ROIIC 漂移对照图：状态一低利率年代（资本成本 r = 6.5%，ROIIC = 20%，g = 3.0%）合理 EV/NOPAT 为 24.3 倍；状态二切换至 2026 年利率环境（r = 8.09%，业务质量不变 ROIIC = 20%）合理倍数压缩 31% 至 16.7 倍；状态三若重资产扩产令增量回报 ROIIC 降至资本成本 8.09%，合理倍数进一步跌至 12.4 倍，增长不再创造超额价值。" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="f03-tp-r" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#b5483a"/></marker></defs>
  <rect x="16" y="22" width="208" height="150" rx="9" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.4"/>
  <text x="120" y="48" text-anchor="middle" font-size="12.5" font-weight="700" fill="#23695a">状态一：低利率历史锚</text>
  <text x="120" y="72" text-anchor="middle" font-size="11" fill="#3c4c44">r = 6.50% · g = 3.0%</text>
  <text x="120" y="92" text-anchor="middle" font-size="11" fill="#3c4c44">ROIIC = 20.0%（再投资 15%）</text>
  <text x="120" y="126" text-anchor="middle" font-size="18" font-weight="700" fill="#23695a">24.3× NOPAT</text>
  <text x="120" y="152" text-anchor="middle" font-size="10.5" fill="#5e6d65">常被误当成“永久合理中枢”</text>
  <line x1="224" y1="97" x2="250" y2="97" stroke="#b5483a" stroke-width="2" marker-end="url(#f03-tp-r)"/>
  <rect x="256" y="22" width="208" height="150" rx="9" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="360" y="48" text-anchor="middle" font-size="12.5" font-weight="700" fill="#8f6033">状态二：利率底盘上移</text>
  <text x="360" y="72" text-anchor="middle" font-size="11" fill="#3c4c44">r = 8.09% · g = 3.0%</text>
  <text x="360" y="92" text-anchor="middle" font-size="11" fill="#3c4c44">ROIIC 仍为 20.0%（经营未坏）</text>
  <text x="360" y="126" text-anchor="middle" font-size="18" font-weight="700" fill="#8f6033">16.7× NOPAT</text>
  <text x="360" y="152" text-anchor="middle" font-size="10.5" fill="#b5483a">仅因折现率上升即压缩 −31%</text>
  <line x1="464" y1="97" x2="490" y2="97" stroke="#b5483a" stroke-width="2" marker-end="url(#f03-tp-r)"/>
  <rect x="496" y="22" width="208" height="150" rx="9" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.4"/>
  <text x="600" y="48" text-anchor="middle" font-size="12.5" font-weight="700" fill="#b5483a">状态三：增量回报退化</text>
  <text x="600" y="72" text-anchor="middle" font-size="11" fill="#3c4c44">r = 8.09% · g = 3.0%</text>
  <text x="600" y="92" text-anchor="middle" font-size="11" fill="#3c4c44">ROIIC 跌回 8.09%（重资本化）</text>
  <text x="600" y="126" text-anchor="middle" font-size="18" font-weight="700" fill="#b5483a">12.4× NOPAT</text>
  <text x="600" y="152" text-anchor="middle" font-size="10.5" fill="#5e6d65">再高增速也不再增厚每股价值</text>
</svg>
</div>
<figcaption>照搬历史平均倍数或同业倍数给第三年利润封口，等于跳过利率体制与增量资本回报率两道核心检验。</figcaption>
</figure>

<span data-text-versions id="nb-f03-text-ebitda">至于跨公司横比常用的 EV/EBITDA 倍数，更容易在重资产更新周期里制造“表面便宜”的假象<span data-text-detail>（EBITDA 把折旧与摊销整块加回，默认机器厂房永远无需花钱更换：拿 5 年就得整机淘汰换代的 AI 服务器集群［如 Amazon（AMZN）将服务器折旧期由 6 年缩至 5 年］去跟轻资产浓缩液网络［如 Coca-Cola（KO）］或企业软件［如 Microsoft（MSFT）］比同一档 EV/EBITDA，相当于把每年必须吞噬大笔维持性资本开支的设备损耗白送成了股东自由现金流）</span>。[^amzn-fy25]<sup>，</sup>[^ko-fy25]<sup>，</sup>[^msft-fy26]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 企业价值三层拆解：存量寿命、再投资与稳态终值 {#nb-f03-value-layers}

既然不能靠拍一个退出倍数给远期现金流草率封顶，每条经营路径上的企业价值（EV）就需要顺着资产寿命与竞争壁垒拆成三个经济层次分别核算：

1. **存量资产寿命期现金流**：现有厂房、机队、软件订阅客群与在手合同在剩余物理或商业寿命期内产生的经营现金流（仅扣维持性投入），其中前 1–3 年直接取自上一篇推演出的显式路径现金流。
2. **竞争优势期 \(T_c\) 内的增量再投资价值**：企业把留存现金投向下一代产能或新产品时，只有在 \(\text{ROIIC} > r\) 的竞争优势窗口 \(T_c\) 内才能创造正净现值；若 \(\text{ROIIC} < r\)（如盲目扩建低良率产线），投得越多反而毁灭越多价值。[^mckinsey-roic]
3. **稳态终值边界**：竞争优势期结束后，行业模仿与替代使**新增投资**的边际回报率向资本成本收敛，永续稳态增长率 \(g_{\text{steady}}\) 亦受长期名义经济增速约束（长期名义 GDP 约 4%–5%，对成熟单家企业通常采取更保守的 \(2.5\%\text{–}3.0\%\) 上限），防止把阶段性高景气当成永动机折现。

<figure class="flow-figure" id="nb-f03-layers-fig">
<div class="ff-head"><p class="ff-title">单条路径企业价值（EV）的三层经济构成</p><span class="ff-sub">拆开存量回本、优势期超额再投资与稳态收敛，终值不再依赖外生拍定的退出倍数</span></div>
<div class="rel-svg-wrap business-exchange">
<svg viewBox="0 0 720 195" role="img" aria-label="企业价值三层构成瀑布图：第一层为 1 至 3 年显式路径及存量资产在剩余寿命期内的自由现金流折现；第二层为竞争优势期 T_c 内增量投资（ROIIC 减去资本成本 r）创造或毁灭的净现值；第三层为优势期满后增量回报回归资本成本、增速受名义 GDP 约束的稳态终值现值；三层相加得出路径经营企业价值 EV。" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="f03-ly-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker></defs>
  <rect x="14" y="24" width="166" height="146" rx="9" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.4"/>
  <text x="97" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="#23695a">① 存量与显式期现金流</text>
  <text x="97" y="74" text-anchor="middle" font-size="10.5" fill="#3c4c44">• 1–3 年路径自由现金流</text>
  <text x="97" y="96" text-anchor="middle" font-size="10.5" fill="#3c4c44">• 存量资产剩余经济寿命</text>
  <text x="97" y="118" text-anchor="middle" font-size="10.5" fill="#5e6d65">  （5 年服务器 vs 25 年管网）</text>
  <text x="97" y="148" text-anchor="middle" font-size="10.5" font-weight="600" fill="#23695a">不依赖新增扩张即可收回</text>
  <line x1="180" y1="97" x2="204" y2="97" stroke="#23695a" stroke-width="1.8" marker-end="url(#f03-ly-g)"/>
  <rect x="210" y="24" width="176" height="146" rx="9" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="298" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="#8f6033">② 优势期再投资（T_c）</text>
  <text x="298" y="74" text-anchor="middle" font-size="10.5" fill="#3c4c44">• 取决于（ROIIC − r）利差</text>
  <text x="298" y="96" text-anchor="middle" font-size="10.5" fill="#3c4c44">• 壁垒宽度决定 T_c 年限</text>
  <text x="298" y="118" text-anchor="middle" font-size="10.5" fill="#b5483a">• 若 ROIIC &lt; r 则折损价值</text>
  <text x="298" y="148" text-anchor="middle" font-size="10.5" font-weight="600" fill="#8f6033">连接定价权与资本配置</text>
  <line x1="386" y1="97" x2="410" y2="97" stroke="#23695a" stroke-width="1.8" marker-end="url(#f03-ly-g)"/>
  <rect x="416" y="24" width="156" height="146" rx="9" fill="#fbfbf6" stroke="#cfd6ce" stroke-width="1.4"/>
  <text x="494" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="#22392f">③ 稳态终值边界</text>
  <text x="494" y="74" text-anchor="middle" font-size="10.5" fill="#3c4c44">• 边际新投回报收敛向 r</text>
  <text x="494" y="96" text-anchor="middle" font-size="10.5" fill="#3c4c44">• g_steady 受名义经济约束</text>
  <text x="494" y="118" text-anchor="middle" font-size="10.5" fill="#5e6d65">• FCF/(r_ss−g)；ROIIC=r 为 1/r_ss</text>
  <text x="494" y="148" text-anchor="middle" font-size="10.5" font-weight="600" fill="#22392f">阻断永续超额复利幻觉</text>
  <line x1="572" y1="97" x2="594" y2="97" stroke="#23695a" stroke-width="2" marker-end="url(#f03-ly-g)"/>
  <rect x="600" y="42" width="108" height="110" rx="9" fill="#23695a"/>
  <text x="654" y="78" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">路径经营</text>
  <text x="654" y="100" text-anchor="middle" font-size="13.5" font-weight="700" fill="#ffffff">企业价值 EV</text>
  <text x="654" y="128" text-anchor="middle" font-size="10" fill="#d7e8df">交下一篇索取权桥</text>
</svg>
</div>
<figcaption>三层拆开后，能直观分清企业价值由存量零增长底座、优势期高 ROIIC 再投资和稳态超额永续各自贡献多少，以及现金流久期有多长。</figcaption>
</figure>

把价值拆成三层，也能把**合理的长久期成长**同**拍脑袋的终值投机**区分开：优质高成长或前置研发企业在扩张期自由现金流偏薄甚至为负（再投资率 \(b > 100\%\)），其现值天然大头落在优势期后的远期现金流里（现金流久期偏长，对折现率与 \(\lambda_u\) 敏感），但这只要由第二层优势期 `ROIIC > k_u` 实打实创造，就不同于靠抬高稳态永续增速硬撑出来的终值幻觉。

## 分阶段折现率与不用价格 β 的风险系数 λ {#nb-f03-staged-discount}

教科书里的资本资产定价模型（CAPM）习惯拿过去两到五年的股价周收益率对大盘做回归，用算出来的历史 \(\beta\) 决定折现率。这套做法直接撞上两条硬伤：第一，一只股票刚经历非理性暴跌后价格波动率飙升，回归 \(\beta\) 会自动跳高并压低估值，而在泡沫顶峰缓步阴涨的拥挤标的反而算出极低 \(\beta\)，等于让**过去的价格波动篡改了基本面标尺**；第二，用单一固定折现率一刀切，忽略了近期短端利率与远期稳态利率的期限结构差异。

更严谨的贴现底座采用**分阶段折现率**，并用基本面三方印证的**相对风险系数 \(\lambda\)** 替代价格回归 \(\beta\)：

- **近端至稳态无风险曲线**：显式期锚定截止日美国国债曲线（`DTB3`、`DGS2`、`DGS10`），随后过渡至跨公司统一的稳态无风险率 \(r_{f,\text{ss}}\)，消除短端利率摆动造成的终值漂移。[^fred-dtb3]<sup>，</sup>[^fred-dgs10]
- **同路径指数隐含 ERP**：沿同一条无风险曲线，从 S&P 500 指数点位与前瞻分红回购现金流倒推市场隐含股权风险溢价 \(\text{ERP}\)（参考 Aswath Damodaran 求解口径），使个股与宽基指数共用同一把风险标尺。[^damodaran-erp]
- **分子分母口径对齐（APV 无杠杆资产成本 \(k_u\)）**：本篇三层模型折现的是**全企业无杠杆经营现金流（EV）**，随后再在下一篇扣除净债务；因此折现率必须与分子同属无杠杆口径——采用 **调整现值法（APV）**，以无杠杆经营风险系数 \(\lambda_u\) 得出全资产资本成本 \(k_{u,t} = r_{f,t} + \lambda_u \cdot \text{ERP}\) 折现三层经营 EV，而将利息税盾现值与财务困境成本单列核算（若企业未来杠杆率剧烈变化，则改用分阶段加权平均资本成本 WACC 或直接折现股权自由现金流 FCFE，避免拿含杠杆普通股成本 \(k_e\) 折现无杠杆 EV 导致错杀债务对应的经营资产；按 Hamada 关系，股权风险系数随杠杆放大为 \(\lambda_e \approx \lambda_u [1 + (1-\tau)D/E]\)）。
- **四维经营标定与债市利差下限校核（\(\lambda_u\)）**：公司债相对同期限美债收益率（Treasury）的利差降级为**下限校验器**（防止个体信用违约噪音在分子与分母里双重惩罚），不再直接主导 \(\lambda_u\)；实际标定由四项纯经营变量共同完成：① 收入周期弹性、② 含表外长期租约在内的真实经营杠杆、③ 现金流久期长度、④ 同业无杠杆风险锚。原附注提及的**债市信用利差**（`DAAA`、`DBAA` 及公司债收益率）、**同业隐含成本**与**经营杠杆及壁垒**三方校核。

<figure class="flow-figure" id="nb-f03-discount-fig" data-ff-views>
<div class="ff-head"><p class="ff-title">分阶段折现率结构与相对风险系数 λ 三方印证（2026-11 截面）</p><div class="ff-switch" role="group" aria-label="切换折现率模块" hidden><button type="button" data-ff-view-choice="curve" aria-pressed="true">分阶段无风险曲线＋隐含 ERP</button><button type="button" data-ff-view-choice="lambda" aria-pressed="false">不用价格 β：λ 的三方校核</button></div></div>
<div class="rel-svg-wrap business-exchange" data-ff-only="curve">
<svg viewBox="0 0 720 195" role="img" aria-label="分阶段折现率结构图（2026-10-29 FRED 与 11 月初基准）：近端锚定 DTB3 票息等价 4.097%、DGS2 4.61% 与 DGS10 4.98%，过渡至统一稳态无风险率 4.1725%，叠加 λ 乘以 S&amp;P 500 隐含 ERP 3.92%（指数稳态基准 8.0925%），并对照 Moody's DAAA 5.98% 与 DBAA 6.47% 企业债下限。" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="f03-dc-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker></defs>
  <rect x="14" y="20" width="214" height="154" rx="9" fill="#fbfbf6" stroke="#cfd6ce" stroke-width="1.4"/>
  <text x="121" y="44" text-anchor="middle" font-size="12.5" font-weight="700" fill="#22392f">1. 近端国债曲线（FRED）</text>
  <text x="28" y="72" font-size="11" fill="#3c4c44">• DTB3（3M 等价）：4.097%</text>
  <text x="28" y="94" font-size="11" fill="#3c4c44">• DGS2（2 年国债）：4.61%</text>
  <text x="28" y="116" font-size="11" fill="#3c4c44">• DGS10（10 年国债）：4.98%</text>
  <text x="28" y="146" font-size="10.5" fill="#5e6d65">匹配 1–3 年显式路径现金流期限</text>
  <line x1="228" y1="97" x2="256" y2="97" stroke="#23695a" stroke-width="2" marker-end="url(#f03-dc-g)"/>
  <rect x="262" y="20" width="214" height="154" rx="9" fill="#f3f8f4" stroke="#23695a" stroke-width="1.5"/>
  <text x="369" y="44" text-anchor="middle" font-size="12.5" font-weight="700" fill="#23695a">2. 稳态过渡＋同口径 ERP</text>
  <text x="276" y="72" font-size="11" fill="#22392f">• 统一稳态无风险率：4.1725%</text>
  <text x="276" y="94" font-size="11" fill="#22392f">• S&amp;P 500 隐含 ERP：3.92%</text>
  <text x="276" y="118" font-size="11.5" font-weight="700" fill="#23695a">• 指数稳态基准：8.0925%</text>
  <text x="276" y="146" font-size="10.5" fill="#5e6d65">个股稳态折现率 = 4.1725% + λ·3.92%</text>
  <line x1="476" y1="97" x2="504" y2="97" stroke="#23695a" stroke-width="2" marker-end="url(#f03-dc-g)"/>
  <rect x="510" y="20" width="196" height="154" rx="9" fill="#fcf8f3" stroke="#a8743f" stroke-width="1.4"/>
  <text x="608" y="44" text-anchor="middle" font-size="12.5" font-weight="700" fill="#8f6033">3. 企业债收益底线校核</text>
  <text x="524" y="72" font-size="11" fill="#3c4c44">• Moody's Aaa（DAAA）：5.98%</text>
  <text x="524" y="94" font-size="11" fill="#3c4c44">• Moody's Baa（DBAA）：6.47%</text>
  <text x="524" y="120" font-size="11" font-weight="700" fill="#8f6033">普通股折现率须显著高于</text>
  <text x="524" y="138" font-size="11" font-weight="700" fill="#8f6033">同主体高级无担保债收益率</text>
  <text x="524" y="158" font-size="10" fill="#5e6d65">防劣后股权回报低于债权人</text>
</svg>
</div>
<div class="rel-svg-wrap business-exchange" data-ff-only="lambda" hidden>
<svg viewBox="0 0 720 195" role="img" aria-label="相对风险系数 λ 三方印证图：摒弃随暴涨暴跌漂移的价格回归 β，改由公司债券利差、同业基本面隐含成本与经营杠杆／壁垒持久性三方校核；右侧对照 AMZN（云长协与高频零售对冲，存续债息 5.5%–6.5%，取 λ = 0.96）与 CAT（制造端稳健但具重型周期性，长债 同期限美债收益率 + 47 bp，取 λ = 1.00）。" xmlns="http://www.w3.org/2000/svg">
  <rect x="16" y="20" width="328" height="154" rx="9" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="180" y="46" text-anchor="middle" font-size="12.5" font-weight="700" fill="#23695a">相对风险系数 λ 的三方非回归印证</text>
  <text x="32" y="74" font-size="11" fill="#3c4c44">① 信用利差锚：对照 DAAA / DBAA 与公司长债利差</text>
  <text x="32" y="98" font-size="11" fill="#3c4c44">② 商业风险体检：固定成本杠杆、客户集中度与周期性</text>
  <text x="32" y="122" font-size="11" fill="#3c4c44">③ 同业基本面对照：剥离资本结构差异后的资产端风险</text>
  <text x="32" y="150" font-size="11" font-weight="700" fill="#b5483a">✕ 禁用历史股价对指数回归的波动率 β</text>
  <rect x="368" y="20" width="336" height="154" rx="9" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="536" y="46" text-anchor="middle" font-size="12.5" font-weight="700" fill="#8f6033">2026 Q3 财报实证标定对照</text>
  <text x="384" y="74" font-size="11.5" font-weight="700" fill="#22392f">AMZN：λ = 0.96（稳态折现率约 7.94%）</text>
  <text x="384" y="94" font-size="10.5" fill="#5e6d65">依据：5,780 亿云积压＋零售必需消费韧性；存续票据 5.5%–6.5%</text>
  <line x1="384" y1="108" x2="688" y2="108" stroke="#e4d6c3" stroke-width="1"/>
  <text x="384" y="128" font-size="11.5" font-weight="700" fill="#22392f">CAT（制造端）：λ = 1.00（稳态折现率约 8.09%）</text>
  <text x="384" y="148" font-size="10.5" fill="#5e6d65">依据：长债利差 同期限美债收益率 + 47 bp 极稳，但资本品需求具宏观周期弹性</text>
</svg>
</div>
<figcaption>点击切换折现率结构与 λ 校核。债权人排在普通股之前受偿，故任何企业普通股的稳态折现率都须高于其自身长期直债收益率；对无发债的净现金成长股或发行 0%–1% 低息可转债（内嵌转股期权压低票息）的公司，应改按同业直债曲线（DAAA／DBAA 或高收益债）叠加四维经营特征标定。</figcaption>
</figure>

<span data-text-versions id="nb-f03-text-riskdouble">设置 \(\lambda\) 时还需守住**风险不重复惩罚**的边界：既然公司特有的合同流失、扩产超支或地缘管制已经在前一篇的多条承压路径与显式余量里扣减了分子现金流，分母上的 \(\lambda\) 就只度量无法靠组合分散消除的宏观周期与经营杠杆敏感度，不能把同一件坏事在分子和分母里各砍一刀<span data-text-detail>（至于 `DTB3` 短债报价的口径转换，沿用 \(365 \cdot d_r / (360 - 91 \cdot d_r)\) 将 4.00% 银行贴现率折算为 4.097% 票息等价收益率，与 365 天计息的 `DGS2`、`DGS10` 及 `DAAA`、`DBAA` 保持严密同口径）</span>。[^fred-dtb3]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure nb-lab" id="nb-f03-dcf-lab" data-f03-dcf-lab>
<div class="ff-head"><p class="ff-title">互动推演：分阶段折现率、增量 ROIIC 与三层企业价值敏感度</p><span class="ff-sub">拖动无风险利率、无杠杆风险系数 λ 与再投资效率，实时观察隐含 EV/NOPAT 倍数与终值占比</span></div>
<div class="lab-presets" role="group" aria-label="选择企业范式预设" hidden>
  <button type="button" data-f03-preset="cafe" aria-pressed="false">街角咖啡馆（低增长）</button>
  <button type="button" data-f03-preset="compounder" aria-pressed="true">高 ROIIC 轻资产复利</button>
  <button type="button" data-f03-preset="growth" aria-pressed="false">早期高成长（负 FCF 扩产）</button>
  <button type="button" data-f03-preset="heavy" aria-pressed="false">重资产扩产期</button>
</div>
<div class="lab-grid">
  <div class="lab-panel">
    <div class="lab-ctrl"><label for="f03-rf">近端无风险利率 r_f</label><output data-f03-out="rf">4.5%</output><input id="f03-rf" type="range" min="2.5" max="6.0" step="0.5" value="4.5" data-f03-in="rf" disabled></div>
    <div class="lab-ctrl"><label for="f03-lam">无杠杆经营风险 λ_u（ERP 3.92%）</label><output data-f03-out="lam">0.85</output><input id="f03-lam" type="range" min="0.5" max="1.5" step="0.05" value="0.85" data-f03-in="lam" disabled></div>
    <div class="lab-ctrl"><label for="f03-roiic">竞争优势期增量 ROIIC</label><output data-f03-out="roiic">30%</output><input id="f03-roiic" type="range" min="8" max="35" step="1" value="30" data-f03-in="roiic" disabled></div>
    <div class="lab-ctrl"><label for="f03-g">优势期年化增速 g</label><output data-f03-out="g">14%</output><input id="f03-g" type="range" min="2" max="26" step="1" value="14" data-f03-in="g" disabled></div>
    <div class="lab-ctrl"><label for="f03-tc">竞争优势持续年限 T_c</label><output data-f03-out="tc">8 年</output><input id="f03-tc" type="range" min="3" max="10" step="1" value="8" data-f03-in="tc" disabled></div>
  </div>
  <div class="lab-output">
    <div class="lab-kpis">
      <div class="lab-kpi"><span>无杠杆资本成本 k_u</span><strong data-f03-out="ku">7.83%</strong></div>
      <div class="lab-kpi"><span>所需再投资率 b</span><strong data-f03-out="reinv">47%</strong></div>
      <div class="lab-kpi"><span>隐含 EV/NOPAT</span><strong class="is-pos" data-f03-out="mult">25.7×</strong></div>
    </div>
    <div class="lab-stack" aria-label="企业价值三层占比条">
      <i data-f03-seg="l1" style="width:43.6%;background:#4e8777">存量底座 44%</i>
      <i data-f03-seg="l2" style="width:43.3%;background:#145343">优势再投 43%</i>
      <i data-f03-seg="l3" style="width:13.1%;background:#a8743f">稳态超额</i>
    </div>
    <div class="lab-kpis">
      <div class="lab-kpi"><span>基期 10 元对应 EV</span><strong data-f03-out="ev">292.7 元</strong></div>
      <div class="lab-kpi"><span>T_c 后现金流久期</span><strong class="is-warn" data-f03-out="tv-share">81%</strong></div>
      <div class="lab-kpi"><span>稳态永续假设</span><strong>g 2.5% / ROIIC 12%</strong></div>
    </div>
    <p class="lab-note" data-f03-note aria-live="polite">增量 ROIIC 跑赢资本成本 +22.2 pp：优势期再投资实打实贡献 43% 企业价值（稳态超额永续仅占 13%），合理 EV/NOPAT 为 25.7×；因 81% 现金流落在 T_c 之后，仍对利率与 λ_u 变动敏感。</p>
  </div>
</div>
<figcaption>以基期 NOPAT = 10 元按经济构成拆分三层（存量零增长底座 NOPAT₀/k_u、优势期再投资净增与稳态超额永续），并单列 T_c 后现金流久期占比；切至“早期高成长”可体验再投资率 b > 100%、当期 FCF 为负仍创造正价值的机制。</figcaption>
</figure>

## 倍数只作输出校验：反推隐含倍数排查盲区 {#nb-f03-implied-multiples}

把倍数请出输入端，并不妨碍它在估值收尾时充当直观的**结果校验仪**。当各条路径的经营现金流经分阶段折现得出企业价值（并经下一篇索取权桥接折算为每股价值）后，立即把折现结果除以正常化 NOPAT 或每股收益，反算出**内在价值隐含倍数**，再与**现价隐含倍数**及行业周期中枢并列排雷：

- **查己方模型是否暗藏激进终值**：若一家重资产周期股算出的折现价值折合正常化利润高达 30 倍以上，往往暴露出终值阶段误把景气高点利润率当成了永续稳态，或者填入了超越名义经济增速的 \(g_{\text{steady}}\)。
- **查现价倍数究竟贵在透支还是错在折旧**：对比 Caterpillar（CAT）与 AMZN 即可看清两种相反表象——CAT 现价对应的跨周期中枢倍数远超重型工业常态，反推可知买方同时押注了发电利润率永久上台阶与更低的稳态折现率；而 AMZN 在投建高峰期受短折旧年限压制当期会计利润，静态 P/E 看似偏高，折算为机房利用率爬满后的隐含 EV/NOPAT 则回落至常态区间。[^cat-10q-26q3]<sup>，</sup>[^amzn-10q-26q3] 对尚在研发与获客爬坡、当期自由现金流为负的早期成长股更是如此——当期静态 P/E 或 FCF 收益率完全失灵，反推隐含倍数须锚定**稳态规模下按单位经济正常化的远期 EV/NOPAT**，检验市场是否要求了脱离现实的远期市占率与稳态利润率。

<figure class="flow-figure" id="nb-f03-check-fig">
<div class="ff-head"><p class="ff-title">隐含倍数反推校验台：区分“周期峰值透支”与“前置折旧压制”</p><span class="ff-sub">现金流折现决定价值，隐含 P/E 与 EV/NOPAT 反向检验预期落差来源</span></div>
<div class="rel-svg-wrap business-exchange">
<svg viewBox="0 0 720 190" role="img" aria-label="隐含倍数输出校验对照图：左侧 CAT 模型推算的价值 340.20 美元对应正常化中枢约 16 倍利润（λ=1.00, g=2.5%），而现价 623.94 美元隐含近 29 倍中枢利润，反推暴露出市场同时押注景气峰值永续与折现参数下移；右侧 AMZN 当期会计利润受 5 年服务器前置折旧压制令静态 P/E 表观偏高，而按路径现金流折现推出的 277.82 美元（含余量基准）对应产能消化后约 19 至 21 倍隐含 EV/NOPAT，澄清静态倍数假象。" xmlns="http://www.w3.org/2000/svg">
  <rect x="16" y="18" width="332" height="154" rx="9" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="182" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#8f6033">CAT：现价倍数暴露周期与折现双重透支</text>
  <text x="32" y="72" font-size="11.5" fill="#3c4c44">• 折现价值 340.20 美元 → 隐含中枢 ~16× NOPAT</text>
  <text x="32" y="96" font-size="11.5" fill="#b5483a">• 现价 623.94 美元 → 隐含中枢拉升至 ~29× NOPAT</text>
  <text x="32" y="122" font-size="11" fill="#3c4c44">• 反推校验：即使按周期高点盈利看当期 P/E 不显极端，</text>
  <text x="32" y="142" font-size="11" fill="#8f6033">  换算回跨周期中枢即暴露 λ 压至 0.86 与高稳态增速假设</text>
  <rect x="372" y="18" width="332" height="154" rx="9" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="538" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">AMZN：反推倍数穿透前置折旧的静态假象</text>
  <text x="388" y="72" font-size="11.5" fill="#3c4c44">• 静态表象：密集投建期＋5 年服务器折旧压低当期利润</text>
  <text x="388" y="96" font-size="11.5" fill="#23695a">• 折现基准 277.82 美元 → 爬坡后隐含 ~19–21× NOPAT</text>
  <text x="388" y="122" font-size="11" fill="#3c4c44">• 反推校验：区分“扩产折旧错期导致静态 P/E 虚高”与</text>
  <text x="388" y="142" font-size="11" fill="#23695a">  真正的商业回报恶化，避免被单年倍数筛选器误导</text>
</svg>
</div>
<figcaption>把折现结果翻译成隐含倍数，既能拦住自身终值假设失控，也能一眼读懂现价倍数背后的真实赌注。</figcaption>
</figure>

拿到各条路径的企业级内在价值（EV）之后，距离普通股股东真正能装进口袋的每股价值还隔着整张资产负债表与融资契约——债务本金、金融子公司负债、表外未起租租约、扩产期外部发债或增发稀释，将在下一篇[《索取权桥接、Minsky 融资姿态与普通股所得》](/zh/notebook/claims-bridge-minsky-posture/)逐一完成桥接。


<script src="/notebook/staged-valuation/ui.js?v=20261202b" defer></script>
[^mauboussin-roic]: Michael J. Mauboussin & Dan Callahan，[Return on Invested Capital: How to Calculate ROIC and Handle Common Issues](https://www.morganstanley.com/content/dam/im/assets/publication/thought-leadership/consilient-observer/article_returnoninvestedcapital.pdf)，Morgan Stanley Investment Management，关于 NOPAT、ROIIC 与稳态估值倍数恒等式的推导。
[^amzn-fy25]: Amazon.com, Inc.，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm)，2026-02-06 提交，Note 1 服务器与网络设备折旧年限缩短至 5 年。
[^ko-fy25]: The Coca-Cola Company，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/21344/000002134426000016/ko-20251231.htm)，浓缩液轻资产模式与资本开支强度对照。
[^msft-fy26]: Microsoft Corporation，[FY2026 业绩与财务报表（Form 8-K EX-99.1）](https://www.sec.gov/Archives/edgar/data/789019/000119312526323632/msft-ex99_1.htm)，截至 2026-06-30。
[^mckinsey-roic]: Tim Koller, Marc Goedhart & David Wessels（McKinsey & Company），[A Long-Term Look at ROIC](https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights/a-long-term-look-at-roic)，关于美股长期 ROIC 行业持久性与竞争优势期均值回归的实证统计。
[^fred-dtb3]: Federal Reserve Bank of St. Louis FRED，[3-Month Treasury Bill Secondary Market Rate（DTB3）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DTB3&cosd=2007-01-01&coed=2026-10-31)（2026-10-29 贴现率 4.00%，票息等价折算 4.097%）及 [2-Year Treasury Yield（DGS2，4.61%）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DGS2&cosd=2007-01-01&coed=2026-10-31)。
[^fred-dgs10]: Federal Reserve Bank of St. Louis FRED，[10-Year Treasury Yield（DGS10，4.98%）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DGS10&cosd=2007-01-01&coed=2026-10-31)，及同期 Moody's [Aaa 企业债（DAAA，5.98%）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DAAA&cosd=2007-01-01&coed=2026-10-31)与 [Baa 企业债（DBAA，6.47%）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DBAA&cosd=2007-01-01&coed=2026-10-31)收益率。
[^damodaran-erp]: Aswath Damodaran，[Implied Equity Risk Premium（November 2026）](https://pages.stern.nyu.edu/~adamodar/pc/implprem/ERPNov26.xlsx)，NYU Stern，S&P 500 指数隐含股权风险溢价（约 3.92%）求解表。
[^cat-10q-26q3]: Caterpillar Inc.，[2026 年第三季度 Form 10-Q](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm)（2026-11-04 提交）及 [FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/18230/000001823026000008/cat-20251231.htm)，历史周期利润率与二级市场长债利差参考。
[^amzn-10q-26q3]: Amazon.com, Inc.，[2026 年第三季度 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm)，2026-10-30 提交，债务公允价值附注（约面值 89.5%，对应 5.5%–6.5% 收益率）与分部营业利润。


## Sources
- [Amazon.com, Inc. FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm): Amazon.com, Inc.
- [The Coca-Cola Company：FY2025 全年业绩与 Form 10-K（截至 2025-12-31）](https://www.sec.gov/Archives/edgar/data/21344/000162828026006642/a2025q4earningsreleaseex-9.htm): Coca-Cola 2025 财年（截至 2025 年 12 月 31 日，Form 10-K 于 2026 年 2 月 20 日提交）三张主表：净营业收入 47,941 M 美元、营业利润 13,762 M 美元、合并净利润 13,137 M 美元（归属股东 13,107）；因支付 6,069 M 美元 fairlife 或有对价尾款，GAAP 经营现金流为 7,408 M 美元，资本开支 −2,112 M 美元，现金股息 −8,779 M 美元；期末总资产 104,816、总负债 70,541、总权益 34,275。
- [Microsoft Corporation：FY2026 Q4 及全财年业绩公告与 Form 10-K（截至 2026-06-30）](https://www.sec.gov/Archives/edgar/data/789019/000119312526323632/msft-ex99_1.htm): Microsoft 2026 年 7 月 29 日披露之 2026 财年（截至 2026 年 6 月 30 日）三张主表：总收入 331,839 M 美元、营业利润 155,237 M 美元、净利润 133,749 M 美元；经营现金流 182,935 M 美元、固定资产资本开支 −115,948 M 美元、投资现金流 −139,500 M 美元、融资现金流 −52,546 M 美元；期末总资产 758,376 M 美元（固定资产净值 313,076、现金及等价物 20,935）、总负债 315,989、股东权益 442,387。
- [Michael J. Mauboussin & Dan Callahan（2022）：Return on Invested Capital: How to Calculate ROIC and Handle Common Issues](https://www.morganstanley.com/content/dam/im/assets/publication/thought-leadership/consilient-observer/article_returnoninvestedcapital.pdf): Morgan Stanley Counterpoint Global Insights 专题报告（2022-10-06）：系统界定 NOPAT 与经营侧／融资侧投入资本的等价核算，提出按收入约 2% 保留经营现金以剔除超额现金的经验基准，说明回购为何提升 ROE 却不改变去超额现金后的 ROIC、为何金融业应改用 ROE 而非 ROIC，并对比含商誉与不含商誉 ROIC 及三年滚动滞后 ROIIC 的计算口径。
- [McKinsey & Company：Merger valuation: Time to jettison EPS 与 Why bad multiples happen to good companies](https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights/merger-valuation-time-to-jettison-eps): McKinsey 企业估值与资本配置研究（Tim Koller 估值框架）：区分不含商誉 ROIC（衡量原厂经营资产效率）与含商誉 ROIC（将并购溢价计入分母检验历史并购资本效率），指出商誉不再摊销后多数低回报并购仍能制造首年 EPS 增厚幻觉，唯有收购回报高于加权平均资本成本（WACC）才真正创造股东价值。
- [Caterpillar Inc.：FY2025 Form 10-K（截至 2025-12-31）](https://www.sec.gov/Archives/edgar/data/18230/000001823026000008/cat-20251231.htm): Caterpillar 2025 财年年报（2026-02-13 提交）：披露退休金与 OPEB 资金状况净额 −1,844 M（税后净索取权 1,420 M）、其他离职后福利 861 M（税后 663 M）、经营租赁负债 728 M 美元，以及 MP&E 与 Cat Financial 历史分部重述基础。
- [Aswath Damodaran：Implied Equity Risk Premium（November 2026）](https://pages.stern.nyu.edu/~adamodar/pc/implprem/ERPNov26.xlsx): NYU Stern Aswath Damodaran 2026 年 11 月隐含股权风险溢价（ERP）数据表与求解框架，对应 S&P 500 指数隐含 ERP（约 3.92%）与稳态增长率参数。
- [FRED：Moody's Seasoned Aaa Corporate Bond Yield（DAAA）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DAAA&cosd=2007-01-01&coed=2026-10-31): 美联储圣路易斯分行 FRED Moody's Aaa 级企业债收益率（DAAA）：2026-10-29 观测值为 5.98%，用于比较高等级企业债与股权预期回报。
- [FRED：Moody's Seasoned Baa Corporate Bond Yield（DBAA）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DBAA&cosd=2007-01-01&coed=2026-10-31): 美联储圣路易斯分行 FRED Moody's Baa 级企业债收益率（DBAA）：2026-10-29 观测值为 6.47%，用于对照信用下沉门槛与股权风险溢价补偿。
- [FRED：Market Yield on U.S. Treasury Securities at 10-Year Constant Maturity（DGS10）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DGS10&cosd=2007-01-01&coed=2026-10-31): 美联储圣路易斯分行 FRED 10 年期固定期限美国国债收益率（DGS10）：2026-10-29 观测值为 4.98%，用作长久期无风险收益率与股权风险溢价对照基准。
- [FRED：Market Yield on U.S. Treasury Securities at 2-Year Constant Maturity（DGS2）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DGS2&cosd=2007-01-01&coed=2026-10-31): 美联储圣路易斯分行 FRED 2 年期固定期限美国国债收益率（DGS2）：2026-10-29 观测值为 4.61%，用作短中期无违约机会成本对照基准。
- [FRED：3-Month Treasury Bill Secondary Market Rate, Discount Basis（DTB3）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DTB3&cosd=2007-01-01&coed=2026-10-31): 美联储圣路易斯分行 FRED 3 个月美国国库券二级市场银行贴现率（DTB3）：2026-10-29 观测值为 4.00%（银行贴现口径），按票息等价收益率公式 365·dr/(360−91·dr)×100 折算为 4.097%，于观测日次一工作日（T−1 日历日滞后规则）进入研究可知基准。
- [Amazon.com, Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm): Amazon 2026 年第三季度 Form 10-Q（2026-10-30 提交 SEC）：截至 2026-09-30，现金及有价证券 114,226 M 美元、长期债务面值 180,887 M、融资租赁 17,955 M、融资义务 11,565 M、未归属 RSU 223.3 M 股；披露表外未起租租赁承诺 1,649.2 亿美元、设备与无条件采购承诺 1,596.4 亿美元、TTM 未付 PP&E 变动 +267.8 亿美元，以及 2,988.0 亿美元三级流动性 AI 实验室投资（含 Anthropic 与 OpenAI 优先股及可转债）对应 5,780 亿美元 AWS RPO。
- [Caterpillar Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm): Caterpillar 2026 年第三季度 Form 10-Q（2026-11-04 提交 SEC）：截至 2026-09-30，客户预付款与合同负债升至 8,706 M 美元（环比 +19.6%、同比 +96.8%，前 9 个月净流入 4,002 M 美元占 MP&E 经营现金流 11,534 M 约 35%）；发电板块高景气（Q3 +30%、积压 780 亿美元）与工程机械 Q4 16 亿美元经销商去库形成周期背离；MP&E 制造口径外部净债务 775 M、TTM 经营现金流 16,067 M、CapEx 2,831 M、利息 525 M、一年到期本金 36 M（双口径覆盖 28.64 倍 / 23.59 倍，对照合并 13,035 M 一年到期债务中 99.7% 属 Cat Financial）；质保准备 1,794 M、未执行回购授权 7,192 M 美元，Rail 由 P&E 内部分部重分类至 RI。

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
- [盈利质量与可比口径](https://ou-liu-red-sugar.github.io/zh/notebook/earnings-quality-comparability/)
- [资本配置、激励与每股结果](https://ou-liu-red-sugar.github.io/zh/notebook/capital-allocation-incentives-per-share/)
- [竞争、定价权与替代](https://ou-liu-red-sugar.github.io/zh/notebook/competition-pricing-power-substitution/)
- [需求、库存与产能周期](https://ou-liu-red-sugar.github.io/zh/notebook/demand-inventory-capacity-cycles/)
- [业务路径、关键驱动与余量](https://ou-liu-red-sugar.github.io/zh/notebook/business-paths-drivers-remainder/)
- [索取权桥接、Minsky 融资姿态与普通股所得](https://ou-liu-red-sugar.github.io/zh/notebook/claims-bridge-minsky-posture/)
- [组合共同暴露、共因上限与两层防线](https://ou-liu-red-sugar.github.io/zh/notebook/portfolio-two-layer-protection/)
