# 价格位置、Risk-Reward 与替代比较

把当前市价放进已桥接好的普通股路径价值区间，反读市场押注位置与反向交易对手盘立场；说明现价落出全部路径区间时的排查纪律，将 1–3 年终点所得折算为同期限、同币种、含费税的年化条件回报分布，并与 DTB3 短债、国债、企业债与宽基指数基准横向取舍。

Entry: zh-price-position-risk-reward-alternatives | Node: NB-F05 | Language: zh | Editorial revision: 2026-12-02

## Reference use
This is reference material for the learner's current request. Use the supplied entry to teach the selected concept. Retrieve the relevant original unit when explaining a claim that depends on its assumptions, figures or rules; the reading list is a map for that work, not a prerequisite to the first lesson. Keep facts, supplied examples and inference distinct. Editorial access dates describe the author's work. The empty runtime_reading_log is an optional record field, not a requested response. Author-supplied scope notes below constrain factual use of the material; the learner's request determines the teaching task and first response.

## Author-supplied scope notes (reference only)
<author_scope_notes>
本篇为主线卷五核心篇 NB-F05《价格位置、Risk-Reward 与替代比较》，承接 NB-A04 机会成本、NB-A03 亏损与持有能力及 NB-F02–F04 多路径估值与索取权桥接，完成打开二级市场报价后的位置反读、对手盘初绘与现实替代对比。全篇分四节：一、价格位置读法与落出区间触发纪律（#nb-f05-price-ruler）：把现价放进路径价值分布标尺辨认市场押注（对比 AMZN 现价 250.69 美元落在第 35.8 百分位 vs CAT 现价 623.94 美元落出常规周期路径上沿）；阐明现价落出全部路径区间时按算术口径→遗漏路径→结构性资金顺序核查，严禁迎合市价改动权重。二、初绘反向交易对手盘（#nb-f05-counterparty-sketch）：区分卖方对手盘、买方对手盘与“同价不同梦”的双向对手盘，并把基本面分歧者与制度约束型结构资金分开，为 NB-F06 四步价差拆解铺路。三、同期限年化条件回报与价格滑块推演（#nb-f05-annualized-rr）：纠正用今日折现现值直接除以现价算 CAGR 而遗漏折现率复利积累的误区，按终点价值加税后分红对含摩擦买价折算同期限同币种年化条件回报，配 2 年期交互价格滑块（150–410 美元，含 $190/$250/$278/$340/$390 预设）动态展示各分支年化、对手盘站位与相对 DTB3/DBAA 利差。四、现实替代横向比较（#nb-f05-alternatives-hurdle）：对齐 2026-11 截面 DTB3（票息等价 4.097%／BIL）、DGS2（4.61%）、DGS10（4.98%）、DAAA（5.98%）、DBAA（6.47%）与 S&P 500 稳态预期（8.09%），确立赔率不足时继续持有生息短债等待的纪律，并交棒 NB-F06。
</author_scope_notes>

## Shared notation and writing conventions
数学期望统一写成 \mathbb{E}，条件期望用 \mathbb{E}[X\mid\mathcal{G}]，需要时注明测度 P 或 Q。保留局部变量的明确定义。金额与数量使用 K=10^3、M=10^6、B=10^9；表格标明币种、量级与期间，变更量级时同步换算数值。主文通常保留不超过三位小数，很小的数值或复算输入保留必要精度；计算使用原始数据。直接解释对象、机制与推理；保留影响结论的假设和事实来源，把编辑流程留在记录中。中文语句使用中文标点，代码、公式和原文引用保留各自格式。基础定义与推导直接讲内容，出处放在紧邻脚注；来源读取、复审和采用范围等编辑经过留在记录中。
[Notation and units](https://ou-liu-red-sugar.github.io/agent/zh/notation.md)

## Required readings and runtime protocol
```json
{
  "required_readings": [
    {
      "source_id": "nb-m03-fred-dtb3",
      "access": {
        "kind": "html_full_text",
        "uri": "https://fred.stlouisfed.org/graph/fredgraph.csv?id=DTB3&cosd=2007-01-01&coed=2026-10-31"
      },
      "required_unit": {
        "locator": "2026-10-29 观测值（4.00% 银行贴现率，票息等价收益率 4.097%），配合 DGS2（4.61%）、DGS10（4.98%）、DAAA（5.98%）与 DBAA（6.47%）。",
        "scope": "核对无风险短债与各期限国债、企业债收益率的机会成本阶梯及 360/365 天口径折算。",
        "purpose": "为个股年化条件回报分布建立同币种、同口径的现实替代参照。"
      },
      "title": "FRED：3-Month Treasury Bill Secondary Market Rate, Discount Basis（DTB3）",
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
        "locator": "S&P 500 指数隐含股权风险溢价（ERP 约 3.92%，配合稳态无风险率 4.1725% 构成 8.0925% 宽基基准）。",
        "scope": "核对宽基股票指数在同截面利率环境下的隐含预期年化回报基准。",
        "purpose": "区分单票条件回报是否真正跨过宽基指数与企业债的现实机会成本。"
      },
      "title": "Aswath Damodaran：Implied Equity Risk Premium（November 2026）",
      "authors": [
        "Aswath Damodaran"
      ],
      "version": "2026-11-28 核对公开数据"
    },
    {
      "source_id": "nb-m3-amzn-10q-26q3",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm"
      },
      "required_unit": {
        "locator": "Segment Information、Debt 附注与 Stockholders' Equity（未归属 RSU 与零回购背景），对照 2026-11-03 收盘价 250.69 美元与路径价值分布（p10 154.40 / 含余量基准 277.82 / p90 419.97 美元）。",
        "scope": "核对现价落在路径价值区间偏下分位（第 35.8 百分位）时的价格位置读法与卖方对手盘画像。",
        "purpose": "演示折价状态下的年化条件回报、不对称赔率与替代资产比较。"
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
        "locator": "Contract Liabilities、Segment Information 与 Repurchases，对照 2026-11-03 收盘价 623.94 美元与跨周期加权价值 340.20 美元。",
        "scope": "核对现价大幅落出常规路径区间上沿时的核查流程与买方对手盘画像。",
        "purpose": "演示高溢价状态下如何避免迎合市价调权重，并确认持短债等待的合理性。"
      },
      "title": "Caterpillar Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）",
      "authors": [
        "Caterpillar Inc."
      ],
      "version": "2026-11-04 提交（截至 2026-09-30）；2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-m02-irs-tc409",
      "access": {
        "kind": "html_full_text",
        "uri": "https://www.irs.gov/taxtopics/tc409"
      },
      "required_unit": {
        "locator": "短期与长期资本利得持有满一年分界及对应税率层级说明。",
        "scope": "核对 1–3 年股票持有期内不同卖出时点对应的税后年化净回报差异。",
        "purpose": "确保替代比较统一扣除税费与交易摩擦，不拿税前名义涨幅硬比免税或低波动基准。"
      },
      "title": "IRS Tax Topic No. 409：Capital Gains and Losses",
      "authors": [
        "Internal Revenue Service"
      ],
      "version": "2026-12-02 核对 IRS"
    }
  ],
  "runtime_reading_log": [],
  "export_mode": "public",
  "optional_readings": []
}
```

## Supplied entry
<link rel="stylesheet" href="/notebook/flow-figures.css?v=20261127d">
<link rel="stylesheet" href="/notebook/price-position/ui.css?v=20261202a">
<script src="/notebook/flow-figures.js?v=20261012-6" defer></script>

沿着前四篇把路径、折现率、索取权与净股数全部算平后，手里终于握住了每一条经营世界对应的普通股每股价值。到这一步，股票究竟该不该买依然没有答案——只要买入价格一变，同一门生意在未来两年的条件回报与盈亏不对称性就会彻底反转。

承接[《事实、判断与“价格不进权重”》](/zh/notebook/facts-judgments-price-firewall/)的受控通道一与上一篇[《索取权桥接、Minsky 融资姿态与普通股所得》](/zh/notebook/claims-bridge-minsky-posture/)输出的每股价值分布，本篇正式打开市场报价：先看现价落在路径标尺的哪一格、初步辨认今天站在对面的交易对手盘，再把 1–3 年终点所得折算为含费税的年化条件回报，同具名现实替代逐档对照。

## 价格位置读法与落出区间触发纪律 {#nb-f05-price-ruler}

孤立报出一个“目标价 278 美元”用处有限，因为单个期望数字抹平了分叉路径的宽度与尾部。把当前市价直接放进完整的路径价值标尺里，通常能立刻读出两层信息：其一，市价正卡在**哪两条具体路径的价值之间**，也就是二级市场此刻默认定价了怎样的经营兑现程度；其二，市价距离下行底线（如第 10 百分位与显式余量）和上行空间（如第 90 百分位）各自留出了多宽的缓冲。

当现价落在已知路径区间内部时，读法直截了当；真正考验研究纪律的，是**现价彻底落出全部路径上沿或下沿**的极端局面。此时第一反应切忌顺着股价去改路径权重，而应立即触发三步排查清单：先核查算术与附注口径有无硬伤（例如漏算现金或重扣租约），再核查是否漏掉了市场正在交易的一条合法经营路径（呼应共识世界覆盖检验），最后辨认推动价格越界的是不是脱离基本面的结构性资金。

<figure class="flow-figure" id="nb-f05-ruler-fig" data-ff-views>
<div class="ff-head"><p class="ff-title">现价在路径价值标尺上的位置读法（2026-11-03 截面）</p><div class="ff-switch" role="group" aria-label="切换公司标尺" hidden><button type="button" data-ff-view-choice="amzn" aria-pressed="true">AMZN · 区间偏下（第 35.8 分位）</button><button type="button" data-ff-view-choice="cat" aria-pressed="false">CAT · 落出常规路径上沿</button></div></div>
<div class="rel-svg-wrap business-exchange" data-ff-only="amzn">
<svg viewBox="0 0 720 190" role="img" aria-label="AMZN 价格位置标尺（2026-11-03）：左侧 p10 下沿 154.40 美元，含 10% 下行余量基准 277.82 美元，中位 p50 为 293.30 美元，右侧 p90 上沿 419.97 美元。当日收盘价 250.69 美元落在区间第 35.8 百分位，位于承压路径与含余量基准之间，触发卖方对手盘核查而非向下调权重。" xmlns="http://www.w3.org/2000/svg">
  <rect x="48" y="76" width="624" height="14" rx="7" fill="#e8eee9"/>
  <rect x="126" y="76" width="470" height="14" rx="7" fill="#cfe3d8"/>
  <line x1="126" y1="66" x2="126" y2="100" stroke="#8f6033" stroke-width="2"/>
  <text x="126" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#8f6033">p10 · $154.40</text>
  <text x="126" y="118" text-anchor="middle" font-size="10.5" fill="#5e6d65">承压下行底线</text>
  <line x1="346" y1="66" x2="346" y2="100" stroke="#23695a" stroke-width="2"/>
  <text x="346" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#23695a">含余量基准 $277.82</text>
  <text x="346" y="118" text-anchor="middle" font-size="10.5" fill="#5e6d65">p50 $293.30</text>
  <line x1="596" y1="66" x2="596" y2="100" stroke="#23695a" stroke-width="2"/>
  <text x="596" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#23695a">p90 · $419.97</text>
  <text x="596" y="118" text-anchor="middle" font-size="10.5" fill="#5e6d65">积压顺畅上沿</text>
  <rect x="286" y="68" width="16" height="30" rx="4" fill="#145343" stroke="#ffffff" stroke-width="2"/>
  <rect x="226" y="18" width="136" height="26" rx="13" fill="#145343"/>
  <text x="294" y="35" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">现价 $250.69（35.8%）</text>
  <line x1="294" y1="44" x2="294" y2="68" stroke="#145343" stroke-width="1.6"/>
  <rect x="48" y="138" width="624" height="36" rx="7" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.2"/>
  <text x="360" y="160" text-anchor="middle" font-size="11.5" fill="#22392f">读法：现价落入区间偏下位置（折价 −$27.13 相对含余量基准），保留非价格权重不变，优先深挖卖方担忧的折旧与诉讼风险。</text>
</svg>
</div>
<div class="rel-svg-wrap business-exchange" data-ff-only="cat" hidden>
<svg viewBox="0 0 720 190" role="img" aria-label="CAT 价格位置标尺（2026-11-03）：左侧正常周期路径与加权中枢 340.20 美元居于区间内部，而当日收盘价 623.94 美元大幅越出常规路径上沿（正价差 +283.74 美元），强制触发口径遗漏核查、发电长周期分歧归因与主题资金流排查，不随市价上调周期权重。" xmlns="http://www.w3.org/2000/svg">
  <rect x="48" y="76" width="624" height="14" rx="7" fill="#faeae7"/>
  <rect x="84" y="76" width="292" height="14" rx="7" fill="#cfe3d8"/>
  <line x1="224" y1="66" x2="224" y2="100" stroke="#23695a" stroke-width="2"/>
  <text x="224" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#23695a">跨周期加权 $340.20</text>
  <text x="224" y="118" text-anchor="middle" font-size="10.5" fill="#5e6d65">λ = 1.00 · g = 2.5%</text>
  <line x1="376" y1="66" x2="376" y2="100" stroke="#8f6033" stroke-width="2" stroke-dasharray="3 2"/>
  <text x="376" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#8f6033">常规周期上沿边界</text>
  <text x="376" y="118" text-anchor="middle" font-size="10.5" fill="#5e6d65">未假设永续峰值利润率</text>
  <rect x="588" y="68" width="16" height="30" rx="4" fill="#b5483a" stroke="#ffffff" stroke-width="2"/>
  <rect x="512" y="18" width="164" height="26" rx="13" fill="#b5483a"/>
  <text x="594" y="35" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">现价 $623.94（区间外）</text>
  <line x1="596" y1="44" x2="596" y2="68" stroke="#b5483a" stroke-width="1.6"/>
  <rect x="48" y="138" width="624" height="36" rx="7" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.2"/>
  <text x="360" y="160" text-anchor="middle" font-size="11.5" fill="#b5483a">触发纪律：现价落出全部常规路径（+$283.74）→ 先核查分部附注有无漏算，再单列长期景气与主题资金溢价，绝不迎合调权重。</text>
</svg>
</div>
<figcaption>点击切换两家实证标尺。Amazon（AMZN）与 Caterpillar（CAT）在同日呈现相反落点，分别指向不同的核查起点与等待纪律。</figcaption>
</figure>

<span data-text-versions id="nb-f05-text-outofrange">对比 Amazon（AMZN）与 Caterpillar（CAT）在 2026 年三季报后的落点，能直观看出“区间内折价”与“区间外越界”的处理差异<span data-text-detail>（AMZN 现价 250.69 美元落在第 35.8 百分位，距含余量基准 277.82 美元留出折价，核查重心放在确认 5 年服务器折旧与反垄断诉讼是否被低估；CAT 现价 623.94 美元冲出常规周期上沿，先按排查清单回查 10-Q 分部重分类排除漏算，确认无硬伤后再将大幅正价差交由下一篇拆解给长期发电景气假设、较低稳态折现率与电力主题资金流）</span>。[^amzn-10q-26q3]<sup>，</sup>[^cat-10q-26q3]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 按价格落点初绘反向交易对手盘 {#nb-f05-counterparty-sketch}

每一笔二级市场成交背后，都有一个按同样价格做反向动作的对手盘。只要把现价与独立推算的路径中枢摆在同一把标尺上，对手盘的站位与核心诉求立刻浮出水面——而这正是把单票估值过渡到下一篇完整四步拆解的桥梁。

具体来看，价格落点会对应三类截然不同的反向对手盘情景，每一类都需要先分清对面站的是**基本面分歧者**还是受规则约束的**结构性资金**：

<figure class="flow-figure" id="nb-f05-counterparty-fig">
<div class="ff-head"><p class="ff-title">由价格位置初绘反向对手盘：三类落点与两类资金动机</p><span class="ff-sub">先识别对面是谁、凭什么交易，再进入 NB-F06 完整钢人论证与四步价差闭合</span></div>
<div class="rel-svg-wrap business-exchange">
<svg viewBox="0 0 720 198" role="img" aria-label="三类价格落点对应的反向交易对手盘画像：左侧现价低于独立推算的价值时面对卖方对手盘（如 AMZN 折价），基本面卖方担忧折旧压利或竞争恶化，结构性卖方受负自由现金流筛选或高管定期减持约束；中间现价接近独立推算的价值时呈现双向同价不同梦，表面价差小但可能因相反的经营与折现率假设相互抵消；右侧现价高于独立推算的价值时面对买方对手盘（如 CAT 溢价），基本面买方押注长周期景气迁移，结构性买方受主题 ETF 申赎或无价限加速回购驱动。" xmlns="http://www.w3.org/2000/svg">
  <rect x="14" y="18" width="218" height="162" rx="9" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="123" y="42" text-anchor="middle" font-size="12.5" font-weight="700" fill="#23695a">现价 ＜ 研究底稿中枢（卖方对手盘）</text>
  <text x="28" y="68" font-size="11" fill="#22392f"><tspan font-weight="700">基本面卖方：</tspan>押注毛利下台阶、</text>
  <text x="28" y="86" font-size="11" fill="#3c4c44">折旧吃掉现金流或监管重罚</text>
  <text x="28" y="114" font-size="11" fill="#8f6033"><tspan font-weight="700">结构性卖方：</tspan>剔除负 FCF 筛选、</text>
  <text x="28" y="132" font-size="11" fill="#5e6d65">无回购期 RSU 供给、季度止损</text>
  <text x="123" y="164" text-anchor="middle" font-size="10.5" font-weight="700" fill="#23695a">代表：AMZN 折价区</text>
  <rect x="251" y="18" width="218" height="162" rx="9" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="360" y="42" text-anchor="middle" font-size="12.5" font-weight="700" fill="#8f6033">现价 ≈ 研究底稿中枢（双向对手盘）</text>
  <text x="265" y="68" font-size="11" fill="#22392f"><tspan font-weight="700">表象：</tspan>价差极窄，看似达成共识</text>
  <text x="265" y="92" font-size="11" fill="#3c4c44"><tspan font-weight="700">盲区：</tspan>“同价不同梦”——</text>
  <text x="265" y="110" font-size="11" fill="#3c4c44">高盈利假设配高折现率，与低盈</text>
  <text x="265" y="128" font-size="11" fill="#3c4c44">利配低折现率恰好碰出同一现价</text>
  <text x="360" y="164" text-anchor="middle" font-size="10.5" font-weight="700" fill="#8f6033">动作：仍需核查驱动分歧</text>
  <rect x="488" y="18" width="218" height="162" rx="9" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.4"/>
  <text x="597" y="42" text-anchor="middle" font-size="12.5" font-weight="700" fill="#b5483a">现价 ＞ 研究底稿中枢（买方对手盘）</text>
  <text x="502" y="68" font-size="11" fill="#22392f"><tspan font-weight="700">基本面买方：</tspan>押注周期永久上移、</text>
  <text x="502" y="86" font-size="11" fill="#3c4c44">新赛道放量且折现参数下移</text>
  <text x="502" y="114" font-size="11" fill="#8f6033"><tspan font-weight="700">结构性买方：</tspan>主题 ETF 资金流入、</text>
  <text x="502" y="132" font-size="11" fill="#5e6d65">指数被动配置、无价限加速回购</text>
  <text x="597" y="164" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b5483a">代表：CAT 溢价区</text>
</svg>
</div>
<figcaption>把“对面是不是因为制度限制在交易”先单列出来，既防把被动抛压错当成基本面坍塌，也防把主题拥挤错当成长期盈利护城河。</figcaption>
</figure>

区分基本面分歧与结构性资金，直接决定接下来该问什么问题。如果卖方主要是因为某家公司处于重资本扩产期、当期自由现金流转负而触碰了某些基金的红线被迫卖出，只要资产负债表与融资窗口稳健，这种供给错位反而可能留出赔率；反之，如果卖方手里握着真实的客户流失或折旧悬崖线索，表面便宜的折扣就可能是估值陷阱。完整的反方钢人论证与序贯价差闭合，会在下一篇[《对手盘分析、四分法拆解与前向更新》](/zh/notebook/counterparty-analysis-firewall/)展开。

## 同期限年化条件回报与价格滑块推演 {#nb-f05-annualized-rr}

看清价格位置后，要把“现价折价 10%”翻译成可以跨资产横向对比的**年化条件回报分布**。实务里最常踩错的一步，是拿“今日折现后的内在价值 \(V_0\) 直接除以现价 \(P_0\)”再开 \(T\) 次方——这种算法漏掉了 \(T\) 年持有期间原本就包含在折现率 \(r\) 里的复利积累。

正确口径应把每条路径滚动至未来 \(T\) 年的终点普通股价值 \(V_{T,i}\)，加上期间实得税后净分红 \(D_{\text{net},i}\)，再相对含买入价差与佣金的实际建仓成本 \(P_0(1 + c_{\text{buy}})\) 折算同期限、同币种的年化复利回报；同时必须对两项现实摩擦留出安全折算：一是**估值收敛系数 \(\theta \in [0, 1]\)**——如果缺乏硬催化剂（如大额回购注销、分拆或周期反转兑现），市场未必在 24 个月内 100% 填平折价，无催化剂的深度价值股应将终点市价按 \(P_{T,i} = P_0 + \theta(V_{T,i} - P_0)\)（例如取 \(\theta = 0.5\)）或拉长收敛期折算，防止把“慢修复”高估成年化暴利；二是**税后不对称与几何复利视角**——在美股等应税账户中，盈利须缴资本利得税，而净资本亏损在全额冲抵同类资本利得后，每年抵扣普通所得存在上限（免税退休账户或免征个人股票利得税的辖区则无此不对称）；此外，大幅回撤对单路径复利（对数效用 \(\mathbb{E}[\ln(1+R)]\)）的伤害远大于同等幅度的算术均值收益：[^irs-tc409]

\[
\text{CAGR}_i(P_0) = \left(\frac{V_{T,i} + D_{\text{net},i}}{P_0(1 + c_{\text{buy}})}\right)^{1/T} - 1
\]

<span data-text-versions id="nb-f05-text-rollforward">照这条公式算下来，哪怕现价 \(P_0\) 恰好等于今日内在价值 \(V_0\)，只要公司按预期路径兑现且估值未恶化，持有 \(T\) 年的税前期望回报就约等于折现率 \(r\) 本身，而非 0%<span data-text-detail>（以无现金分红、稳态折现率 \(r = 7.94\%\) 的 AMZN 教学分布为例：若某条路径今日折现值为 \(V_0\)，两年后未扭曲的终点价值约为 \(V_2 = V_0 \times 1.0794^2 \approx 1.1651\,V_0\)。因此按今日中枢 278 美元买入时，扣 0.05% 大盘建仓价差后的两年加权年化约为 +7.9%（低／零佣金时代美股高流动大盘股买卖价差极窄；若涉及跨境换汇、非美市场印花税或中小盘滑点，可把 `c_buy` 相应调高至 0.2%–0.5%）。只有在买价低于 278 美元、额外叠加估值回归收益时，年化回报才会显著甩开折现率与企业债门槛。若涉及跨境持仓或美国应税账户，还须换算至账户主币种，并按 IRS Publication 550 与 Topic 409 区分短期与长期利得税率）</span>。[^irs-pub550]<sup>，</sup>[^irs-tc409]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

滑动下方买入价格，或直接点选预设价位，观察同一组路径分布下各分支 2 年期年化回报、对手盘站位以及相对无风险短债（`DTB3`）与投资级企业债（`DBAA`）的超额利差如何同步重排：

<figure class="flow-figure f05-sim" id="nb-f05-slider-fig" data-f05-sim>
<div class="ff-head"><p class="ff-title">价格位置、2 年期年化条件回报与对手盘站位推演器</p><span class="ff-sub">教学分布锚定 AMZN 折现框架（r = 7.94%、零分红、0.05% 低佣大盘价差，θ = 1.0，含余量今日中枢 $278）</span></div>
<div class="f05-controls">
  <label for="nb-f05-price-in">假设买入价 <output for="nb-f05-price-in" data-f05-price-out>$250</output></label>
  <input id="nb-f05-price-in" type="range" min="150" max="410" step="2" value="250" aria-valuetext="250 美元，位于承压与中枢之间，算术年化 +13.8%，对数复利 +11.3%" disabled>
  <div class="f05-presets" hidden>
    <button type="button" data-f05-preset="190">$190</button>
    <button type="button" data-f05-preset="250" aria-pressed="true">$250</button>
    <button type="button" data-f05-preset="278">$278</button>
    <button type="button" data-f05-preset="340">$340</button>
    <button type="button" data-f05-preset="390">$390</button>
  </div>
</div>
<div class="f05-ruler" aria-hidden="true">
  <div class="f05-ruler-track">
    <div class="f05-ruler-band"></div>
    <div class="f05-tick" style="left:17.3%"><span>承压 $195</span></div>
    <div class="f05-tick" style="left:49.2%"><span>中枢 $278</span></div>
    <div class="f05-tick" style="left:84.6%"><span>上行 $370</span></div>
    <div class="f05-pin" data-f05-pin style="left:38.5%"><span class="f05-pin-tag" data-f05-pin-tag>现价 $250</span></div>
  </div>
</div>
<div class="f05-rows">
  <div class="f05-row" data-f05-path="up">
    <div class="f05-path-name"><strong>上行 · 积压顺畅兑现</strong><small>今日 V₀ $370 → 2 年终点 $431.1</small></div>
    <div class="f05-num">权重 30%</div>
    <div class="f05-num">2 年年化</div>
    <div class="f05-bar-cell"><div class="f05-bar-track"><div class="f05-bar-zero"></div><div class="f05-bar-fill" data-f05-bar style="left:44%;width:31.8%;background:#145343"></div></div><span class="f05-cagr-val is-pos" data-f05-cagr>+31.3%</span></div>
  </div>
  <div class="f05-row" data-f05-path="mid">
    <div class="f05-path-name"><strong>中枢 · 折旧前置消化</strong><small>今日 V₀ $285 → 2 年终点 $332.1</small></div>
    <div class="f05-num">权重 40%</div>
    <div class="f05-num">2 年年化</div>
    <div class="f05-bar-cell"><div class="f05-bar-track"><div class="f05-bar-zero"></div><div class="f05-bar-fill" data-f05-bar style="left:44%;width:15.4%;background:#145343"></div></div><span class="f05-cagr-val is-pos" data-f05-cagr>+15.2%</span></div>
  </div>
  <div class="f05-row" data-f05-path="stress">
    <div class="f05-path-name"><strong>承压 · 利润率与融资收窄</strong><small>今日 V₀ $195 → 2 年终点 $227.2</small></div>
    <div class="f05-num">权重 20%</div>
    <div class="f05-num">2 年年化</div>
    <div class="f05-bar-cell"><div class="f05-bar-track"><div class="f05-bar-zero"></div><div class="f05-bar-fill" data-f05-bar style="left:38.7%;width:5.3%;background:#b5483a"></div></div><span class="f05-cagr-val is-neg" data-f05-cagr>−4.7%</span></div>
  </div>
  <div class="f05-row f05-row-rem" data-f05-path="rem">
    <div class="f05-path-name"><strong>显式余量 · 体制或诉讼下行</strong><small>今日 V₀ $140 → 2 年终点 $163.1</small></div>
    <div class="f05-num">余量 10%</div>
    <div class="f05-num">2 年年化</div>
    <div class="f05-bar-cell"><div class="f05-bar-track"><div class="f05-bar-zero"></div><div class="f05-bar-fill" data-f05-bar style="left:22.8%;width:21.2%;background:#b5483a"></div></div><span class="f05-cagr-val is-neg" data-f05-cagr>−19.2%</span></div>
  </div>
</div>
<div class="f05-kpis">
  <div class="f05-kpi"><span class="f05-kpi-label">2 年加权期望年化（税前净摩擦）</span><strong class="f05-kpi-val is-pos" data-f05-wcagr>+13.8% / 年</strong><span class="f05-kpi-sub" data-f05-spread>对数复利 +11.3% · 相对 DTB3 +9.7 pp · DBAA +7.3 pp</span></div>
  <div class="f05-kpi"><span class="f05-kpi-label">价格落点与对手盘站位</span><strong class="f05-kpi-val is-pos" data-f05-cp>卖方对手盘（折价区）</strong><span class="f05-kpi-sub" data-f05-zone>位于承压与中枢之间</span></div>
  <div class="f05-kpi"><span class="f05-kpi-label">本步决策提示</span><strong class="f05-kpi-val" style="font-size:12.5px" data-f05-action>条件回报显著跨过 DTB3 与 DBAA，进入对手盘深挖</strong><span class="f05-kpi-sub">切换至 $390 可见区间外触发规则</span></div>
</div>
<figcaption>静默默认显示 $250 读数（按 θ = 1.0 完全收敛演示；无脚本与打印完整保留）。上方主值按算术期望终点折算，副栏同步给出对数复利期望折算值以暴露左尾拖累；向左拉至 $190 时连承压路径均转正（+9.3%/年），向右越过 $370 后触发遗漏核查。</figcaption>
</figure>

把滑块从 190 美元拉到 390 美元，能一眼看出**上行凸性与下行底线**怎样被价格重塑：在 250 美元处，只要不撞上 10% 极端余量，承压路径两年累计回撤不过个位数，而中枢与上行分支分别给出 15% 与 31% 的年化空间；一旦追涨到 340 美元以上，中枢分支立刻翻负，买方实质上只剩三成权重的单一上行剧本能跑赢企业债，赔率结构完全倒挂。

## 横向对照现实替代：建仓还是持短债等待 {#nb-f05-alternatives-hurdle}

算出单只股票的年化条件回报分布后，不能只在“正收益还是负收益”里打转，而要把它放进投资人当天真正买得到的**现实替代阶梯**里比划——呼应[《复利、通胀与机会成本》](/zh/notebook/compounding-inflation-opportunity-cost/)确立的机会成本尺子。对美元投资账户而言，手头的现金至少摆着五级无需承担单票经营风险的公开去处：

<figure class="flow-figure" id="nb-f05-alternatives-fig">
<div class="ff-head"><p class="ff-title">2026-11 截面现实替代收益阶梯与单票进攻过关区</p><span class="ff-sub">单票条件回报须在扣减税费与组合保护成本后，显著跨过债市与宽基基准</span></div>
<div class="rel-svg-wrap business-exchange">
<svg viewBox="0 0 720 212" role="img" aria-label="现实替代收益率阶梯图（2026-10 末至 11 月初公开基准）：第一级 3 个月短期国库券 DTB3 票息等价收益率 4.097%（如 BIL 扣费后约 3.96%）；第二级 2 年期美债 DGS2 4.61%；第三级 10 年期美债 DGS10 4.98%；第四级 Moody's Aaa 企业债 5.98% 与 Baa 企业债 6.47%；第五级 S&amp;P 500 宽基指数稳态隐含预期回报 8.09%（4.1725% 稳态无风险率加 3.92% 隐含 ERP）。单票进攻需额外覆盖单票尾部波动、组合双层保护与税费摩擦，回报须相对当期短债、企业债与宽基留出清晰超额利差（在 2026-11 截面约落入 12% 以上；利率体制下移时绝对台阶同步平移）。" xmlns="http://www.w3.org/2000/svg">
  <text x="22" y="26" font-size="12" font-weight="700" fill="#22392f">公开现实替代（美元同币种）</text>
  <text x="698" y="26" text-anchor="end" font-size="11" fill="#5e6d65">年化收益率 ／ 隐含预期基准</text>
  <text x="22" y="56" font-size="11.5" fill="#3c4c44">DTB3（3M 短债等价）</text>
  <rect x="186" y="43" width="131" height="17" rx="4" fill="#23695a"/>
  <text x="325" y="56" font-size="11.5" font-weight="700" fill="#23695a">4.10%（零久期待命底座）</text>
  <text x="22" y="84" font-size="11.5" fill="#3c4c44">DGS2 ／ DGS10 国债</text>
  <rect x="186" y="71" width="159" height="17" rx="4" fill="#518778"/>
  <text x="353" y="84" font-size="11.5" font-weight="700" fill="#3c4c44">4.61% — 4.98%</text>
  <text x="22" y="112" font-size="11.5" fill="#3c4c44">DAAA ／ DBAA 企业债</text>
  <rect x="186" y="99" width="207" height="17" rx="4" fill="#c2925e"/>
  <text x="401" y="112" font-size="11.5" font-weight="700" fill="#8f6033">5.98% — 6.47%（优先受偿）</text>
  <text x="22" y="140" font-size="11.5" fill="#3c4c44">S&amp;P 500 宽基稳态</text>
  <rect x="186" y="127" width="259" height="17" rx="4" fill="#8f6033"/>
  <text x="453" y="140" font-size="11.5" font-weight="700" fill="#8f6033">8.09%（分散指数基准）</text>
  <line x1="186" y1="154" x2="698" y2="154" stroke="#dfe5dc" stroke-dasharray="4 3"/>
  <text x="22" y="178" font-size="11.5" font-weight="700" fill="#145343">单票进攻候选区</text>
  <rect x="186" y="165" width="259" height="18" rx="4" fill="#eef3ec"/>
  <rect x="445" y="165" width="120" height="18" rx="4" fill="#145343"/>
  <text x="573" y="178" font-size="11.5" font-weight="700" fill="#145343">跨过宽基＋保护税费</text>
  <text x="186" y="199" font-size="10.5" fill="#5e6d65">本截面下落在 5%–9%（相对当期宽基利差偏薄）多属灰区，宜留短债或宽基等待</text>
</svg>
</div>
<figcaption>口径：FRED 2026-10-29 国债与 Moody's 企业债收益率、Aswath Damodaran 2026-11 S&amp;P 500 隐含 ERP（3.92%）及 BIL／VOO 公开招募说明书。</figcaption>
</figure>

把单只股票摆到这五级阶梯旁，许多看似“便宜 10%”的买点会立刻露怯。既然持有 3 个月美国国库券或短期国债 ETF（SPDR Bloomberg 1–3 Month T-Bill ETF，BIL）几乎无需承受久期与信用波动就能拿到约 4% 的正票息[^fred-dtb3]<sup>，</sup>[^bil]，买进一篮子高度分散的标普 500 指数基金（如 Vanguard S&P 500 ETF，VOO）也能在同截面隐含约 8.1% 的长期回报[^damodaran-erp]<sup>，</sup>[^voo-prospectus]，一只承担着单家企业折旧、诉讼与融资尾部的个股，如果预期年化只比国债多出两三个百分点，根本不值得动用稀缺的风险预算。

需要留意利率体制的迁移：2026-11 截面的 `DTB3` 约 4.1% 提供了正实际票息，等待现金不至于白白贬值；若处在 2010–2021 年那样的零利率或负实际利率时期，长期满仓停在短债会持续折损购买力并踏空复利，默认等待底座应向核心宽基指数偏移，个股出手门槛始终看**相对当期基准的超额利差**而非写死的绝对数字。

因此，**“算完以后选择不买、继续停在当期合适的低风险或宽基替代里等更好价格”本身就是完整的研究产出**。只有当个股同时满足三项条件——年化期望显著跨过现实替代、下行底线贴合资金期限与持有能力（衔接[《亏损、波动与持有能力》](/zh/notebook/loss-volatility-holding-capacity/)），且上行不对称性足以覆盖后续保护与税费摩擦——才值得推进到单票研究的最后一步：进入[《对手盘分析、四分法拆解与前向更新》](/zh/notebook/counterparty-analysis-firewall/)，让站在盘面对面的反向交易方把我们可能漏掉的硬伤全部摊在桌上。

<script src="/notebook/price-position/ui.js?v=20261202b" defer></script>

[^amzn-10q-26q3]: Amazon.com, Inc.，[2026 年第三季度 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm)，2026-10-30 提交（截至 2026-09-30），业务与资产负债底稿用于构建 2026-11-03 截面路径价值分布教学示例。
[^cat-10q-26q3]: Caterpillar Inc.，[2026 年第三季度 Form 10-Q](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm)，2026-11-04 提交（截至 2026-09-30），对比 2026-11-03 截面 623.94 美元市价与 340.20 美元跨周期加权估值。
[^irs-tc409]: Internal Revenue Service，[Tax Topic No. 409: Capital Gains and Losses](https://www.irs.gov/taxtopics/tc409)，2026-12-02 查阅，短期与长期资本利得持有满一年门槛与税率分层。
[^irs-pub550]: Internal Revenue Service，[Publication 550: Investment Income and Expenses](https://www.irs.gov/publications/p550)，投资利息、分红与资本利得计税规则。
[^fred-dtb3]: Federal Reserve Bank of St. Louis FRED，[3-Month Treasury Bill Secondary Market Rate（DTB3）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DTB3&cosd=2007-01-01&coed=2026-10-31)（2026-10-29 贴现率 4.00%，票息等价 4.097%），及同期 [DGS2（4.61%）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DGS2&cosd=2007-01-01&coed=2026-10-31)、[DGS10（4.98%）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DGS10&cosd=2007-01-01&coed=2026-10-31)、[DAAA（5.98%）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DAAA&cosd=2007-01-01&coed=2026-10-31)与 [DBAA（6.47%）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DBAA&cosd=2007-01-01&coed=2026-10-31)。
[^bil]: State Street Global Advisors，[SPDR Bloomberg 1–3 Month T-Bill ETF（BIL）摘要招募说明书](https://www.sec.gov/Archives/edgar/data/1064642/000119312525256752/d50862d497k.htm)，2025-10-31。
[^damodaran-erp]: Aswath Damodaran，[Implied Equity Risk Premium（November 2026）](https://pages.stern.nyu.edu/~adamodar/pc/implprem/ERPNov26.xlsx)，NYU Stern，S&P 500 指数隐含股权风险溢价（3.92%，配合稳态无风险率 4.1725% 得出 8.0925% 宽基基准）。
[^voo-prospectus]: The Vanguard Group，[Vanguard S&P 500 ETF（VOO）Summary Prospectus](https://www.sec.gov/Archives/edgar/data/36405/000003640526000183/f44783d1.htm)，低费率宽基股票替代参照。


## Sources
- [IRS Tax Topic No. 409：Capital Gains and Losses](https://www.irs.gov/taxtopics/tc409): 美国国税局（IRS）关于短期与长期资本利得税率分层、持有满一年门槛及资本亏损年度抵扣限额的公开税则说明。
- [Aswath Damodaran：Implied Equity Risk Premium（November 2026）](https://pages.stern.nyu.edu/~adamodar/pc/implprem/ERPNov26.xlsx): NYU Stern Aswath Damodaran 2026 年 11 月隐含股权风险溢价（ERP）数据表与求解框架，对应 S&P 500 指数隐含 ERP（约 3.92%）与稳态增长率参数。
- [FRED：Moody's Seasoned Aaa Corporate Bond Yield（DAAA）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DAAA&cosd=2007-01-01&coed=2026-10-31): 美联储圣路易斯分行 FRED Moody's Aaa 级企业债收益率（DAAA）：2026-10-29 观测值为 5.98%，用于比较高等级企业债与股权预期回报。
- [FRED：Moody's Seasoned Baa Corporate Bond Yield（DBAA）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DBAA&cosd=2007-01-01&coed=2026-10-31): 美联储圣路易斯分行 FRED Moody's Baa 级企业债收益率（DBAA）：2026-10-29 观测值为 6.47%，用于对照信用下沉门槛与股权风险溢价补偿。
- [FRED：Market Yield on U.S. Treasury Securities at 10-Year Constant Maturity（DGS10）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DGS10&cosd=2007-01-01&coed=2026-10-31): 美联储圣路易斯分行 FRED 10 年期固定期限美国国债收益率（DGS10）：2026-10-29 观测值为 4.98%，用作长久期无风险收益率与股权风险溢价对照基准。
- [FRED：Market Yield on U.S. Treasury Securities at 2-Year Constant Maturity（DGS2）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DGS2&cosd=2007-01-01&coed=2026-10-31): 美联储圣路易斯分行 FRED 2 年期固定期限美国国债收益率（DGS2）：2026-10-29 观测值为 4.61%，用作短中期无违约机会成本对照基准。
- [FRED：3-Month Treasury Bill Secondary Market Rate, Discount Basis（DTB3）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DTB3&cosd=2007-01-01&coed=2026-10-31): 美联储圣路易斯分行 FRED 3 个月美国国库券二级市场银行贴现率（DTB3）：2026-10-29 观测值为 4.00%（银行贴现口径），按票息等价收益率公式 365·dr/(360−91·dr)×100 折算为 4.097%，于观测日次一工作日（T−1 日历日滞后规则）进入研究可知基准。
- [Amazon.com, Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm): Amazon 2026 年第三季度 Form 10-Q（2026-10-30 提交 SEC）：截至 2026-09-30，现金及有价证券 114,226 M 美元、长期债务面值 180,887 M、融资租赁 17,955 M、融资义务 11,565 M、未归属 RSU 223.3 M 股；披露表外未起租租赁承诺 1,649.2 亿美元、设备与无条件采购承诺 1,596.4 亿美元、TTM 未付 PP&E 变动 +267.8 亿美元，以及 2,988.0 亿美元三级流动性 AI 实验室投资（含 Anthropic 与 OpenAI 优先股及可转债）对应 5,780 亿美元 AWS RPO。
- [Caterpillar Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm): Caterpillar 2026 年第三季度 Form 10-Q（2026-11-04 提交 SEC）：截至 2026-09-30，客户预付款与合同负债升至 8,706 M 美元（环比 +19.6%、同比 +96.8%，前 9 个月净流入 4,002 M 美元占 MP&E 经营现金流 11,534 M 约 35%）；发电板块高景气（Q3 +30%、积压 780 亿美元）与工程机械 Q4 16 亿美元经销商去库形成周期背离；MP&E 制造口径外部净债务 775 M、TTM 经营现金流 16,067 M、CapEx 2,831 M、利息 525 M、一年到期本金 36 M（双口径覆盖 28.64 倍 / 23.59 倍，对照合并 13,035 M 一年到期债务中 99.7% 属 Cat Financial）；质保准备 1,794 M、未执行回购授权 7,192 M 美元，Rail 由 P&E 内部分部重分类至 RI。
- [State Street SPDR：Bloomberg 1–3 Month T-Bill ETF（BIL）摘要招募说明书](https://www.sec.gov/Archives/edgar/data/1064642/000119312525256752/d50862d497k.htm): SEC EDGAR 披露的 BIL 摘要招募说明书（2025-10-31）：跟踪剩余期限 1 至 3 个月的美国短期国库券指数，总费用率约 0.14%。
- [IRS Publication 550](https://www.irs.gov/publications/p550): IRS Publication 538，Cash Method—Income、Constructive receipt；IRS Publication 550，Dividends Used To Buy More Stock、What Is a Sale or Trade?、Redemption of stock、Capital Gains and Losses。未出售者的表述是将处置规则用于普通公开市场回购的情形。
- [VOO Summary Prospectus](https://www.sec.gov/Archives/edgar/data/36405/000003640526000183/f44783d1.htm): Vanguard，VOO Summary Prospectus，2026-04-28，投资目标、策略和费用表：管理 0.02%、其他 0.01%、合计 0.03%。

## Content relations
```json
[
  {
    "from": "zh-price-position-risk-reward-alternatives",
    "relation": "part_of",
    "to": "topic-F",
    "reason": "主要 topic 归属"
  }
]
```

## Related entries
- [复利、通胀与机会成本](https://ou-liu-red-sugar.github.io/zh/notebook/compounding-inflation-opportunity-cost/)
- [亏损、波动与持有能力](https://ou-liu-red-sugar.github.io/zh/notebook/loss-volatility-holding-capacity/)
- [事实、判断与“价格不进权重”](https://ou-liu-red-sugar.github.io/zh/notebook/facts-judgments-price-firewall/)
- [业务路径、关键驱动与余量](https://ou-liu-red-sugar.github.io/zh/notebook/business-paths-drivers-remainder/)
- [价值构成、分阶段折现率与倍数反推](https://ou-liu-red-sugar.github.io/zh/notebook/value-composition-staged-discount-multiples/)
- [索取权桥接、Minsky 融资姿态与普通股所得](https://ou-liu-red-sugar.github.io/zh/notebook/claims-bridge-minsky-posture/)
- [对手盘分析、四分法拆解与前向更新](https://ou-liu-red-sugar.github.io/zh/notebook/counterparty-analysis-firewall/)
- [从账户目标与研究到资本取舍](https://ou-liu-red-sugar.github.io/zh/notebook/account-goals-capital-hurdles/)
