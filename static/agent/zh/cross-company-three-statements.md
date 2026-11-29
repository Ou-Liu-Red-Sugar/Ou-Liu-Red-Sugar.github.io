# 跨公司三表印证与产业链对账

把单家公司的三张财务报表扩展为产业链跨公司对账网络：按利润传导、资产负债存量、现金流筹资与跨表勾稽四层组织多主体关系，守住存量流量分离、缺失不补零与披露时点三道数据纪律，并以 2026 年 AI 资本开支链条演示领先滞后背离、美元规模加权与系统性资金裂痕识别。

Entry: zh-cross-company-three-statements | Node: NB-I02 | Language: zh | Editorial revision: 2026-11-29

## Reference use
This is reference material for the learner's current request. Use the supplied entry to teach the selected concept. Retrieve the relevant original unit when explaining a claim that depends on its assumptions, figures or rules; the reading list is a map for that work, not a prerequisite to the first lesson. Keep facts, supplied examples and inference distinct. Editorial access dates describe the author's work. The empty runtime_reading_log is an optional record field, not a requested response. Author-supplied scope notes below constrain factual use of the material; the learner's request determines the teaching task and first response.

## Author-supplied scope notes (reference only)
<author_scope_notes>
本篇为主线第五幕核心篇 NB-I02《跨公司三表印证与产业链对账》，承接 NB-D05、NB-D06、NB-A05 与 NB-M03，讲解如何把单家企业三表分析升级为跨公司产业链全景对账。全篇分四部分：一、跨公司四层对账结构（#nb-i02-four-statements）：按利润传导层、资产负债存量层、现金流与筹资层、跨表勾稽对账层组织几十家上下游企业的一手披露，只记录客观读数与传导时滞，不混入主观目标价。二、三道数据防错纪律（#nb-i02-data-discipline）：区分流量、存量与价格属性（如 NVDA 1,085 亿美元与 AVGO 约 430 亿美元长期表外担保归属存量或有义务），未单列科目严格标记“未披露”而不静默补零，严守原始文件公开披露日防止事后视角穿越。三、三项行业读数校准（#nb-i02-reading-layer）：区分领先、同步与滞后指标的早期背离（如民航客运周转量对航空制造产出、新签合同对完工收入），切开会计重分类与新股基数断点，以及用美元总规模加权替代简单等权平均（6 家买方 7,115.8 亿美元 +94.56% 对 2 家卖方 3,920.7 亿美元 +74.14%，消除等权平均 +44.57 个百分点的虚假警报）。四、AI 资本开支三环对账全景案例（#nb-i02-ai-capex-study）：贯通宏观债市挤出（5 家买方占全美非金融净发债 61.8%）、买方现金缺口与 1.34 万亿美元未起租租赁棘轮，以及卖方预收款与约 1,515 亿美元表外担保回流，衔接组合两层防线预警。
</author_scope_notes>

## Shared notation and writing conventions
数学期望统一写成 \mathbb{E}，条件期望用 \mathbb{E}[X\mid\mathcal{G}]，需要时注明测度 P 或 Q。保留局部变量的明确定义。金额与数量使用 K=10^3、M=10^6、B=10^9；表格标明币种、量级与期间，变更量级时同步换算数值。主文通常保留不超过三位小数，很小的数值或复算输入保留必要精度；计算使用原始数据。直接解释对象、机制与推理；保留影响结论的假设和事实来源，把编辑流程留在记录中。中文语句使用中文标点，代码、公式和原文引用保留各自格式。基础定义与推导直接讲内容，出处放在紧邻脚注；来源读取、复审和采用范围等编辑经过留在记录中。
[Notation and units](https://ou-liu-red-sugar.github.io/agent/zh/notation.md)

## Required readings and runtime protocol
```json
{
  "required_readings": [
    {
      "source_id": "nb-i02-fed-z1",
      "access": {
        "kind": "html_full_text",
        "uri": "https://fred.stlouisfed.org/graph/fredgraph.csv?id=BOGZ1FU104122005Q&cosd=1990-01-01&coed=2026-11-01"
      },
      "required_unit": {
        "locator": "2026-06-30 季度美国非金融企业净债券发行总额（3,654.56 亿美元）。",
        "scope": "核对 AI 买家资本开支净发债（2,259.77 亿美元）对全美企业债市场 61.83% 的挤出比。",
        "purpose": "核对跨公司资金面对账中 AI 买方净发债对全美非金融企业债市场的挤出比例。"
      },
      "title": "Federal Reserve Z.1：Nonfinancial Corporate Business Debt Securities Net Issuance（BOGZ1FU104122005Q）",
      "authors": [
        "Board of Governors of the Federal Reserve System"
      ],
      "version": "2026-11-28 核对 Federal Reserve / FRED"
    },
    {
      "source_id": "nb-i02-orcl-q1fy27",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1341439/000119312526389274/orcl-20260831.htm"
      },
      "required_unit": {
        "locator": "Consolidated Statements of Cash Flows（CapEx、客户押金 ProceedsFromDepositsFromCustomers 160.0 亿美元）及 Commitments 附注（2,880.0 亿美元未起租租赁）。",
        "scope": "核对 ORCL 纳入算力买方资本开支对账口径，以及区分客户押金与内生经营现金流的边界。",
        "purpose": "演示跨公司三表对账层如何处理大额客户押金与表外租赁承诺。"
      },
      "title": "Oracle Corporation：Q1 FY2027 Form 10-Q（截至 2026-08-31）",
      "authors": [
        "Oracle Corporation"
      ],
      "version": "2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-i02-nvda-8k-lease",
      "access": {
        "kind": "html_full_text",
        "uri": "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000069/nvda-20260817.htm"
      },
      "required_unit": {
        "locator": "Item 1.01 数据中心租赁兜底担保安排（最高 1,050 亿美元）。",
        "scope": "核对上游芯片卖方长期表外租赁担保属于资产负债存量或有义务而非单期利润表费用。",
        "purpose": "说明存量、流量与价格属性分离在跨公司比较中的重要性。"
      },
      "title": "NVIDIA Corporation：Form 8-K（2026-08-17 SB Energy / Portsmouth 租赁担保公告）",
      "authors": [
        "NVIDIA Corporation"
      ],
      "version": "2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-i02-cat-q3-26",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm"
      },
      "required_unit": {
        "locator": "Note 12 客户预付款（87.06 亿美元，环比 +19.6%）及 Power & Energy 营业现金流线索。",
        "scope": "核对下游资本开支向中上游发电与半导体设备卖方预收款（S1–S4）传导的时滞。",
        "purpose": "连接跨公司现金流对账与中上游设备商预收款领先信号。"
      },
      "title": "Caterpillar Inc.：Q3 2026 Form 10-Q（截至 2026-09-30）",
      "authors": [
        "Caterpillar Inc."
      ],
      "version": "2026-11-28 核对 SEC EDGAR"
    }
  ],
  "runtime_reading_log": [],
  "export_mode": "public",
  "optional_readings": []
}
```

## Supplied entry
<link rel="stylesheet" href="/notebook/flow-figures.css?v=20261127d">
<script src="/notebook/flow-figures.js?v=20261012-6" defer></script>

只盯住一家公司的财报做研究，容易被管理层的口径选择牵着走；可一旦把上下游二三十家企业和宏观信用数据同时摊开，零散的行业新闻与财务比率又很容易乱成一团麻。真正能够让多公司研究立得住的抓手，依然是复式记账背后的朴素公理：**甲公司的资本开支，必然对应乙公司的营业收入或合同负债；下游买方的资金缺口，迟早会在债券净发行、表外租约或上游厂商担保里现出原形。**

承接第二幕的[《上下游分工与利润分配》](/zh/notebook/value-chain-profit-allocation/)、[《需求、库存与产能周期》](/zh/notebook/demand-inventory-capacity-cycles/)与[《判断交给 Agent，记账交给工具》](/zh/notebook/#topic-I)的人机分工思路，本篇展示怎样用 Agent 辅助搭建一张**跨公司三表对账网**，把分散在各家 SEC 财报里的利润、存量承诺与现金流串成可客观核验的产业链全景，并为第四幕[《组合共同暴露、共因上限与两层防线》](/zh/notebook/portfolio-two-layer-protection/)提供扎实的预警依据。

## 从单家财报到跨公司四层对账网 {#nb-i02-four-statements}

搭建跨公司产业图景时，首先要管住“替各家公司自动算命”的冲动：跨公司网络只记录可核对的财务读数、业务上下游方向与传导时滞，不存放主观目标价，也不做“下游预算砍 20% 就把所有供应商收入自动减 20%”的机械外推——因为不同环节的议价权、在手积压与客户多元度截然不同，具体影响仍需回到单家公司的业务模型里独立推算。

为了让几十家企业的几百项财务指标井然有序，最自然的办法是顺着会计骨架，把跨公司信息分层归入四个层面：

<span data-text-versions id="nb-i02-text-shard">前三个层面对应大家熟悉的三张财务报表——**利润传导层**追踪终端景气、量价联动与领先滞后指标，**资产负债存量层**清点积压订单、债务到期墙、未起租租约与或有担保，**现金流与筹资层**监测经营现金流、自由现金流及双口径 `Minsky` 偿债姿态；第四层单独设立**跨表勾稽对账层**，专门把买方的支出与卖方的收款、利润表的应计增长与现金表的真金白银摆到一起核对差额<span data-text-detail>（分置四层之后，Agent 检索与人工复核都能各司其职：查景气拐点看利润传导层的领先订单，查隐性杠杆看资产负债存量层的附注承诺，查断裂风险看现金流层的跑道覆盖，而一旦上下游增速或利润与现金拉出异常裂口，全部在对账层集中亮灯）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure" id="nb-i02-fig-arch">
<div class="ff-head"><p class="ff-title">跨公司四层对账结构：从单家三表披露到产业链勾稽</p><span class="ff-sub">只汇总客观披露与结构传导方向，与个股主观估值权重严格隔离</span></div>
<div class="rel-svg-wrap business-exchange" aria-label="跨公司四层对账结构流向：左侧统一会计科目口径词典与上下游实体清单（买方、卖方、竞争对手与宏观信用序列）汇入中间四个报表层面，即一、利润传导层（景气驱动、单价毛利与领先滞后角色），二、资产负债存量层（积压订单、未起租租约、表外担保与债务到期墙），三、现金流与筹资层（经营与自由现金流、客户预收流向与 Minsky 融资姿态），四、跨表勾稽对账层（买卖双方收支核对、应计利润与现金流剪刀差）。右侧输出客观状态面板，供个股深度研究与组合防线独立调用。">
<svg viewBox="0 0 720 218" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="i02-f1-s" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker>
  </defs>
  <rect x="14" y="18" width="172" height="86" rx="8" fill="#fbfbf6" stroke="#cfd6ce" stroke-width="1.3"/>
  <text x="100" y="42" text-anchor="middle" font-size="12.5" font-weight="700" fill="#22392f">科目口径对齐</text>
  <text x="100" y="63" text-anchor="middle" font-size="11" fill="#5e6d65">SEC XBRL 与附注定义</text>
  <text x="100" y="83" text-anchor="middle" font-size="11" fill="#5e6d65">财年月份 · 币种 · 滞后日</text>
  <rect x="14" y="116" width="172" height="86" rx="8" fill="#fbfbf6" stroke="#cfd6ce" stroke-width="1.3"/>
  <text x="100" y="140" text-anchor="middle" font-size="12.5" font-weight="700" fill="#22392f">产业链主体与关系</text>
  <text x="100" y="161" text-anchor="middle" font-size="11" fill="#5e6d65">下游买方 · 各级供应商</text>
  <text x="100" y="181" text-anchor="middle" font-size="11" fill="#5e6d65">信用基准 · 传导时滞</text>
  <line x1="186" y1="61" x2="226" y2="95" stroke="#23695a" stroke-width="1.8" marker-end="url(#i02-f1-s)"/>
  <line x1="186" y1="159" x2="226" y2="125" stroke="#23695a" stroke-width="1.8" marker-end="url(#i02-f1-s)"/>
  <rect x="232" y="16" width="266" height="188" rx="10" fill="#f3f8f4" stroke="#23695a" stroke-width="1.5"/>
  <text x="365" y="40" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">跨公司三表与勾稽四层</text>
  <rect x="246" y="52" width="238" height="32" rx="6" fill="#ffffff" stroke="#c8dad0" stroke-width="1"/>
  <text x="256" y="72" font-size="11.5" fill="#22392f"><tspan font-weight="700">1. 利润传导层</tspan> · 需求、毛利与领先信号</text>
  <rect x="246" y="90" width="238" height="32" rx="6" fill="#ffffff" stroke="#c8dad0" stroke-width="1"/>
  <text x="256" y="110" font-size="11.5" fill="#22392f"><tspan font-weight="700">2. 资产负债层</tspan> · 积压、租约与表外担保</text>
  <rect x="246" y="128" width="238" height="32" rx="6" fill="#ffffff" stroke="#c8dad0" stroke-width="1"/>
  <text x="256" y="148" font-size="11.5" fill="#22392f"><tspan font-weight="700">3. 现金筹资层</tspan> · 预收转移与 Minsky 覆盖</text>
  <rect x="246" y="166" width="238" height="32" rx="6" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1"/>
  <text x="256" y="186" font-size="11.5" fill="#8f6033"><tspan font-weight="700">4. 跨表对账层</tspan> · 买卖收支与应计现金核对</text>
  <line x1="498" y1="110" x2="538" y2="110" stroke="#23695a" stroke-width="2" marker-end="url(#i02-f1-s)"/>
  <rect x="544" y="44" width="162" height="132" rx="10" fill="#23695a"/>
  <text x="625" y="74" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">客观全景读数</text>
  <text x="625" y="98" text-anchor="middle" font-size="11.5" fill="#d7e8df">定位产业链资金紧绷点</text>
  <text x="625" y="122" text-anchor="middle" font-size="11.5" fill="#e5efe9">提示个股追查重点</text>
  <text x="625" y="150" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">衔接组合两层防线</text>
</svg>
</div>
<figcaption>跨公司对账只负责把上下游真实账目摆平、暴露结构性张力，不把主观估值假设混入底层事实库。</figcaption>
</figure>

按这四层归拢材料后，阅读多家公司财报就有了清晰的动线：看到上游利润高涨（第一层），立刻去资产负债层（第二层）核对有没有大额表外担保或融资应收膨胀，去现金筹资层（第三层）看买方是不是靠举债和押金硬撑，最后在跨表对账层（第四层）检验买卖双方披露的总盘子是否吻合。

## 跨公司数据的三道防错纪律 {#nb-i02-data-discipline}

把多家公司的报表拉到同一张表上比较很方便，可一旦忽略会计属性差异，很容易算出貌似惊人、实则荒谬的结论。跨公司数据整理需要提前立下三道防错规矩：

<span data-text-versions id="nb-i02-text-discipline">第一，严格区分**流量（Flow）、存量（Stock）与价格（Price）**：例如 **NVIDIA Corporation**（NVDA）披露的 1,085 亿美元数据中心租赁与云担保上限，以及 **Broadcom Inc.**（AVGO）约 430 亿美元的机柜残值支持，都是横跨十余年的**资产负债表外或有存量敞口**，只能跟它们的账面净现金或长期资产存量对照，绝不能拿去和单季或单年的利润表流量直接加减；第二，**未披露科目绝不静默当成零**：不同公司财报颗粒度不一，某家企业从未在报表里单列客户预收款或分部订单积压时，必须老实记为`未披露`，一旦在表格里随手填上 `0`，就会凭空捏造出对账缺口或虚假安全垫；第三，**严守历史披露时点**：横向复盘过去某个季度的产业状态时，只能调用截至当天已经公开的财报和供应链关系，不能拿两年后才曝光的大客户依赖去倒推当时的已知风险<span data-text-detail>（以 NVDA 与 AVGO 为例，把约 1,515 亿美元的表外担保总上限明确定位在存量或有负债层后，分析问题才会准确落在“一旦 2028 年后下游非投资级租户违约，年化赔付流出占上游自由现金流几成”，避免出现拿十年担保总额直接冲减当年净利润的量纲错误）</span>。[^nvda-8k]<sup>，</sup>[^avgo-8k]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure" id="nb-i02-fig-discipline">
<div class="ff-head"><p class="ff-title">跨公司对账的三道底层数据纪律</p><span class="ff-sub">先对齐量纲属性、缺失标记与可知时点，再解读跨表差额</span></div>
<div class="rel-svg-wrap business-exchange" aria-label="三道数据防错纪律对照：一、存量与流量混算陷阱（如把十余年表外担保总额当成单年费用）通过显式区分流量、存量与价格属性解决；二、未披露科目填零陷阱（扭曲行业加总与恒等式）通过严格保留未披露未知状态解决；三、事后视角穿越陷阱（拿后来才披露的客户或担保关系评估历史时点）通过严守原始文件发布日解决。">
<svg viewBox="0 0 720 185" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <rect x="16" y="16" width="214" height="152" rx="10" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.3"/>
  <text x="123" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#b5483a">① 防存量与流量混算</text>
  <text x="123" y="68" text-anchor="middle" font-size="11.5" fill="#3c4c44">误把多年担保上限比单年利润</text>
  <line x1="34" y1="86" x2="212" y2="86" stroke="#e4c2bc" stroke-width="1"/>
  <text x="123" y="112" text-anchor="middle" font-size="12.5" font-weight="700" fill="#23695a">流量 · 存量 · 价格分栏</text>
  <text x="123" y="136" text-anchor="middle" font-size="11.5" fill="#5e6d65">期间发生额只对期间发生额</text>
  <text x="123" y="154" text-anchor="middle" font-size="11" fill="#5e6d65">NVDA / AVGO 担保归入存量</text>
  <rect x="253" y="16" width="214" height="152" rx="10" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.3"/>
  <text x="360" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#8f6033">② 防缺失数据补零</text>
  <text x="360" y="68" text-anchor="middle" font-size="11.5" fill="#3c4c44">未单列科目填 0 扭曲对账</text>
  <line x1="271" y1="86" x2="449" y2="86" stroke="#ead9c4" stroke-width="1"/>
  <text x="360" y="112" text-anchor="middle" font-size="12.5" font-weight="700" fill="#23695a">未披露显式标“未知”</text>
  <text x="360" y="136" text-anchor="middle" font-size="11.5" fill="#5e6d65">区分“确认为零”与“未单列”</text>
  <text x="360" y="154" text-anchor="middle" font-size="11" fill="#5e6d65">如实暴露产业链统计覆盖率</text>
  <rect x="490" y="16" width="214" height="152" rx="10" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.3"/>
  <text x="597" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">③ 防事后视角穿越</text>
  <text x="597" y="68" text-anchor="middle" font-size="11.5" fill="#3c4c44">误用后期披露解释早期行情</text>
  <line x1="508" y1="86" x2="686" y2="86" stroke="#c8dad0" stroke-width="1"/>
  <text x="597" y="112" text-anchor="middle" font-size="12.5" font-weight="700" fill="#23695a">严守文件公开披露日</text>
  <text x="597" y="136" text-anchor="middle" font-size="11.5" fill="#5e6d65">按财报实际提交日对齐截面</text>
  <text x="597" y="154" text-anchor="middle" font-size="11" fill="#23695a">保证历史复盘真实可检验</text>
</svg>
</div>
<figcaption>把“未知”和“量纲差异”摆在明处，跨公司对账亮起的警报才代表真实的经济张力而非统计错觉。</figcaption>
</figure>

守住这三道门槛后，研究者才不会被表面平静或虚假红灯误导——只有当买卖双方都真实披露了可比口径、且金额或增速依然对不上账时，才值得顺藤摸瓜深挖背后的库存积压或表外融资。

## 行业读数的三项校准：领跑背离、口径断点与金额加权 {#nb-i02-reading-layer}

在干净的底层报表之上观察行业周期，还需要处理三个常见的统计盲点：同一行业内不同指标的反应时差、公司会计重分类造成的历史断层，以及企业体量悬殊带来的加权扭曲。

<span data-text-versions id="nb-i02-text-reading">首先，把同一产业链指标按**领先、同步与滞后**分层对照，才能在总营收见顶前抓到拐点——比如民航客运周转量往往领先于航空制造工业产出，军工新签合同订单领先于国防财政实际拨付，上游设备商的新增客户预付款领先于其交付确认收入；其次，遇到公司调整统计口径（如 **Cummins Inc.**（CMI）调整剩余履约义务披露边界）或新上市企业基数极低（如 **CoreWeave, Inc.**（CRWV）上市初期），应从新口径起点切开重算，避免硬拼失真同比；最后，跨公司汇总上下游增速时，**必须采用美元总金额加权而非简单等权平均**<span data-text-detail>（以 2026 年 AI 基础设施买卖双方对账为例：把 **Oracle Corporation**（ORCL）与 CRWV 纳入买方后，6 家买方合计资本开支 7,115.81 亿美元，2 家核心算力芯片卖方合计相关收入 3,920.73 亿美元。若按简单等权平均计算，买方平均增速高达 +110.60%，对比卖方 +66.03% 会拉出 +44.57 个百分点的虚假警报；一旦改按美元总规模加权同比计算，买方整体增速为 +94.56%、卖方为 +74.14%，增速差收敛至 +20.41 个百分点的正常设备交付与基建配套区间）</span>。[^orcl-q1]<sup>，</sup>[^crwv-q2]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure" id="nb-i02-fig-reading" data-ff-views>
<div class="ff-head"><p class="ff-title">跨公司周期校准：领先滞后背离识别与美元规模加权对账</p><div class="ff-switch" role="group" aria-label="切换视角" hidden><button type="button" data-ff-view-choice="monsoon" aria-pressed="true">领先与滞后早期背离</button><button type="button" data-ff-view-choice="weighted" aria-pressed="false">美元金额加权对账</button></div></div>
<div class="rel-svg-wrap business-exchange" data-ff-only="monsoon" aria-label="行业指标领先与滞后分层：同一条产业链指标按领先、同步与滞后区分，当领先端走弱而滞后端因在手积压仍处高位时提示早期背离。代表性场景包括航空出行链条中美国客运周转量（领先）与航空制造产出（滞后）的方向分化，以及防务链条中新签装备订单（领先）与实际国防拨付支出（滞后）的时差。">
<svg viewBox="0 0 720 185" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <rect x="18" y="22" width="212" height="140" rx="10" fill="#fbfbf6" stroke="#cfd6ce" stroke-width="1.3"/>
  <text x="124" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="#22392f">行业指标时序分层</text>
  <text x="36" y="76" font-size="12" fill="#23695a">• 领先信号（新签订单／预付款）</text>
  <text x="36" y="100" font-size="12" fill="#3c4c44">• 同步景气（产能利用率／出货）</text>
  <text x="36" y="124" font-size="12" fill="#5e6d65">• 滞后确认（完工交付／折旧）</text>
  <text x="36" y="148" font-size="11" fill="#8f6033">+ 会计重划处切开断点起算</text>
  <rect x="254" y="22" width="214" height="140" rx="10" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="361" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="#8f6033">民航与航空制造链</text>
  <text x="361" y="82" text-anchor="middle" font-size="12" fill="#22392f">领先：航司客运周转量（RPM）</text>
  <text x="361" y="106" text-anchor="middle" font-size="12" fill="#b5483a">⇅ 需求先变、交付滞后</text>
  <text x="361" y="130" text-anchor="middle" font-size="12" fill="#5e6d65">滞后：航空装备工业产出</text>
  <rect x="492" y="22" width="210" height="140" rx="10" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.4"/>
  <text x="597" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">防务与重型装备链</text>
  <text x="597" y="82" text-anchor="middle" font-size="12" fill="#22392f">领先：新签合同与客户订金</text>
  <text x="597" y="106" text-anchor="middle" font-size="12" fill="#b5483a">⇅ 积压厚掩盖新单放缓</text>
  <text x="597" y="130" text-anchor="middle" font-size="12" fill="#5e6d65">滞后：财政拨付与完工营收</text>
</svg>
</div>
<div class="rel-svg-wrap business-exchange" data-ff-only="weighted" hidden aria-label="AI 基础设施买卖双方增速对账：按简单等权算术平均计算，6 家买方资本开支平均增速 +110.60%、2 家芯片卖方收入增速 +66.03%，差值 +44.57 个百分点误报严重撕裂；改按美元总规模加权计算，买方合计 7,115.81 亿美元增速 +94.56%、卖方合计 3,920.73 亿美元增速 +74.14%，差值收敛至 +20.41 个百分点。">
<svg viewBox="0 0 720 185" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <rect x="18" y="24" width="326" height="138" rx="10" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.4"/>
  <text x="181" y="52" text-anchor="middle" font-size="13" font-weight="700" fill="#b5483a">失真口径：简单等权算术平均</text>
  <text x="181" y="84" text-anchor="middle" font-size="12.5" fill="#22392f">6 家买方 +110.60% vs 2 家卖方 +66.03%</text>
  <text x="181" y="114" text-anchor="middle" font-size="16" font-weight="700" fill="#b5483a">差值 +44.57 pp · 虚假撕裂警报</text>
  <text x="181" y="140" text-anchor="middle" font-size="11.5" fill="#5e6d65">被体量较小、翻倍扩产的 ORCL / CRWV 拉偏</text>
  <rect x="374" y="24" width="328" height="138" rx="10" fill="#f3f8f4" stroke="#23695a" stroke-width="1.5"/>
  <text x="538" y="52" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">校准口径：美元总金额加权同比</text>
  <text x="538" y="84" text-anchor="middle" font-size="11.5" fill="#22392f">买方 7,115.8 亿 +94.56% vs 卖方 3,920.7 亿 +74.14%</text>
  <text x="538" y="114" text-anchor="middle" font-size="16" font-weight="700" fill="#23695a">差值 +20.41 pp · 上下游规模闭合</text>
  <text x="538" y="140" text-anchor="middle" font-size="11.5" fill="#5e6d65">按合计美元盘子度量产业链真实资金吞吐</text>
</svg>
</div>
<figcaption>点击切换时序背离与规模加权视角。剔除小基数等权噪音后，才能把注意力集中到真正紧绷的表外租赁与信用传导上。</figcaption>
</figure>

经过这三项校准，许多表面热闹的假信号便自动退场：既不会在重型设备交付高峰期误以为新需求还在加速，也不会因为一两家小体量新贵翻倍扩产就误判全行业供需失控。

## 全景案例：AI 资本开支链条的三环对账 {#nb-i02-ai-capex-study}

把这套四层对账方法放到 2026 年三季报后的 AI 算力与供电基础设施链条上，就能一次看清宏观债市、下游买方与上游卖方三环之间真实的资金紧绷点。

<span data-text-versions id="nb-i02-text-study">我们将美国企业债市场利差与净发行量，同 **Alphabet Inc.**（GOOGL）、**Amazon.com, Inc.**（AMZN）、**Microsoft Corporation**（MSFT）、**Meta Platforms, Inc.**（META）、ORCL、CRWV 六家买方的现金流及表外承诺，以及 **Caterpillar Inc.**（CAT）、**ASML Holding N.V.**（ASML）、**Taiwan Semiconductor Manufacturing Company Limited**（TSM）、NVDA、AVGO、**Dell Technologies Inc.**（DELL）六家卖方的预收款、表外担保与融资应收放在同一张面板上核对<span data-text-detail>（全景核对同样需要坦白标出公开数据的盲区：例如非公开长协的传统存储芯片交割价拐点，以及各州电网与环保机构尚未集中汇编的数据中心排放许可积压，都应如实列为“待补充观察项”，不用二手传闻勉强填数）</span>。[^fed-z1]<sup>，</sup>[^googl-q3]<sup>，</sup>[^cat-q3]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure" id="nb-i02-fig-study">
<div class="ff-head"><p class="ff-title">AI 基础设施资金链全景对账：宏观信用、买方缺口与卖方担保</p><span class="ff-sub">三环并置可见：公开债市整体仍宽，但高杠杆买方缺口已借预收与担保传回上游</span></div>
<div class="rel-svg-wrap business-exchange" aria-label="AI 基础设施资金链三环对账图（2026Q3 财报截面）：第一环宏观信用与发债底座显示 Moody's Baa 利差 1.538% 与美联储超额债券溢价 EBP −0.39% 仍处宽松位，但五家买方已吸纳全美非金融企业净发债（Fed Z.1）的 61.8%，且 CRWV 2032 债券收益率达约 15.0%；第二环买方现金与表外承诺显示四巨头资本开支与经营现金流增速差达 +60.5 个百分点，六家买方未起租租赁合计 1.34 万亿美元，AMZN、ORCL、CRWV 三家扣 CapEx 后呈 Minsky 庞氏姿态，GOOGL 去重后表外兜底达 985 亿美元；第三环卖方预收与信用回流显示 CAT、ASML、TSM 预收款领先收入 1 至 4 季，同时 NVDA（1,085 亿美元）与 AVGO（约 430 亿美元）合计背负约 1,515 亿美元表外租赁与残值担保，DELL 厂商融资半年拖累经营现金流 64.04 亿美元。">
<svg viewBox="0 0 720 218" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="i02-f4-a" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#a8743f"/></marker>
    <marker id="i02-f4-r" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#b5483a"/></marker>
  </defs>
  <rect x="14" y="18" width="214" height="180" rx="10" fill="#fbfbf6" stroke="#cfd6ce" stroke-width="1.4"/>
  <text x="121" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#22392f">一、宏观信用与债市容量</text>
  <text x="28" y="68" font-size="11.5" fill="#3c4c44">• Baa 利差 1.538% / EBP −0.39%</text>
  <text x="28" y="90" font-size="11.5" fill="#3c4c44">• 金融条件指数 NFCI −0.459</text>
  <text x="28" y="112" font-size="11.5" fill="#b5483a">• CRWV 2032 债收益率 ~15.0%</text>
  <text x="28" y="134" font-size="11.5" fill="#5e6d65">• 边缘租户与投资级巨头明显分层</text>
  <text x="28" y="166" font-size="11" fill="#8f6033">挤出：5 家买方占全美净发债 61.8%</text>
  <line x1="228" y1="108" x2="252" y2="108" stroke="#a8743f" stroke-width="2" marker-end="url(#i02-f4-a)"/>
  <rect x="258" y="18" width="214" height="180" rx="10" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.4"/>
  <text x="365" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#b5483a">二、买方现金缺口与表外棘轮</text>
  <text x="272" y="68" font-size="11.5" fill="#3c4c44">• 四巨头 CapEx−OCF 差 +60.5pp</text>
  <text x="272" y="90" font-size="11.5" fill="#3c4c44">• 6 买方未起租租赁 1.34 万亿美元</text>
  <text x="272" y="112" font-size="11.5" fill="#b5483a">• 3/6 扣 CapEx 落入庞氏区间</text>
  <text x="272" y="134" font-size="11.5" fill="#5e6d65">  （AMZN / ORCL / CRWV）</text>
  <text x="272" y="166" font-size="11" fill="#b5483a">GOOGL 非重叠表外兜底 985 亿美元</text>
  <line x1="472" y1="80" x2="496" y2="80" stroke="#a8743f" stroke-width="2" marker-end="url(#i02-f4-a)"/>
  <line x1="496" y1="146" x2="472" y2="146" stroke="#b5483a" stroke-width="2" marker-end="url(#i02-f4-r)"/>
  <rect x="502" y="18" width="204" height="180" rx="10" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.4"/>
  <text x="604" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">三、卖方预收与信用风险回流</text>
  <text x="516" y="68" font-size="11.5" fill="#3c4c44">• CAT / ASML / TSM 预收款充沛</text>
  <text x="516" y="90" font-size="11.5" fill="#3c4c44">• NVDA 1,085 亿 + AVGO 430 亿</text>
  <text x="516" y="112" font-size="11.5" fill="#b5483a">  表外租赁与残值担保 ~1,515 亿</text>
  <text x="516" y="134" font-size="11.5" fill="#8f6033">• DELL 融资应收拖累 OCF −64 亿</text>
  <text x="516" y="166" font-size="11" fill="#5e6d65">盲区备案：非公开合约价与环评</text>
</svg>
</div>
<figcaption>单看上游利润率一片繁荣，拉通三环对账后才能看清下游发债挤出与上游担保回流怎样绑在同一根信用绳索上。</figcaption>
</figure>

把三环拼成一张整图后，跨公司三表印证的实战价值便一目了然：它不替投资者拍脑袋预测下季度哪只股票涨跌，而是把看似分散在十几份 10-Q 与宏观统计里的信用利差、未起租租约和上游兜底连成一条清晰的传导链，直接告诉账户管理人“此刻哪些持仓共享着同一根资金绷弦、什么时候该收紧共同暴露或评估阶段性对冲”。当然，跨公司拉通的数据越多，读错附注口径、漏抓财报标签或重算租赁支出的风险也随之放大——主线最后一篇[《事前留档、口径排雷与前向基本面复盘》](/zh/notebook/forward-review-accounting-traps/)就来系统拆解这些实战排雷经验与前向复盘闭环。

[^nvda-8k]: NVIDIA Corporation，[Form 8-K（2026-08-17 SB Energy / Portsmouth 租赁担保公告）](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000069/nvda-20260817.htm) 及 [Q2 FY2027 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda-20260726.htm)，合计 1,085 亿美元长期租赁及云担保上限归属存量或有义务。
[^avgo-8k]: Broadcom Inc.，[Form 8-K（2026-10-27 SPV 机柜残值担保公告）](https://www.sec.gov/Archives/edgar/data/1730168/000119312526434271/d148323d8k.htm)，72.5% SPV 机柜残值支持敞口约 430 亿美元。
[^orcl-q1]: Oracle Corporation，[Q1 FY2027 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1341439/000119312526389274/orcl-20260831.htm)，2026-09-11 提交，披露过去十二个月客户押金 160.0 亿美元与 2,880.0 亿美元未起租租赁承诺。
[^crwv-q2]: CoreWeave, Inc.，[Q2 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000366/crwv-20260630.htm)，2026-08-12 提交；及 [Q2 2026 业绩电话会记录](https://s205.q4cdn.com/133937190/files/doc_financials/2026/q2/CRWV-US-CORRECTED-TRANSCRIPT-CoreWeave-Q2-2026-Earnings-Call-11August2026.pdf)。
[^fed-z1]: Board of Governors of the Federal Reserve System，[Z.1 非金融企业净债券发行（BOGZ1FU104122005Q）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=BOGZ1FU104122005Q&cosd=1990-01-01&coed=2026-11-01)，截至 2026-06-30 季度数据；另结合 [Federal Reserve EBP](https://www.federalreserve.gov/econres/notes/feds-notes/ebp_csv.csv)、[NFCI](https://fred.stlouisfed.org/graph/fredgraph.csv?id=NFCI&cosd=1970-01-01&coed=2026-11-01) 与 [BAA10Y](https://fred.stlouisfed.org/graph/fredgraph.csv?id=BAA10Y&cosd=1990-01-01&coed=2026-10-31)。
[^googl-q3]: Alphabet Inc.，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/goog-20260930.htm)，2026-10-29 提交，剔除内部包含项后的非重叠表外兜底合计 985 亿美元。
[^cat-q3]: Caterpillar Inc.，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm)，2026-11-04 提交；Dell 金融服务应收款现金流拖累见 [Dell Q2 FY2027 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1571996/000157199626000046/dell-20260731.htm)。


## Sources
- [Amazon.com, Inc. FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm): Amazon.com, Inc.
- [CoreWeave Q2 2026 Earnings Call — Corrected Transcript](https://s205.q4cdn.com/133937190/files/doc_financials/2026/q2/CRWV-US-CORRECTED-TRANSCRIPT-CoreWeave-Q2-2026-Earnings-Call-11August2026.pdf): 管理层称新签了一份延续到 2029 年的 A100 算力服务合同。；旧代设备可以继续承接付费服务，存量设备使用与购买新硬件需分别观察。
- [NVIDIA Corporation：FY2026 Form 10-K（截至 2026-01-25）](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm): NVIDIA 2026 财年年报（2026 年 2 月 25 日提交 SEC）：财年截止于每年一月最后一个周日（2026 财年截至 2026 年 1 月 25 日），展示跨自然年财年与季度编号的典型错位。
- [Microsoft Corporation：FY2026 Form 10-K（截至 2026-06-30）](https://www.sec.gov/Archives/edgar/data/789019/000119312526323660/msft-20260630.htm): Microsoft 2026 财年经审计年报（2026 年 7 月 29 日提交 SEC）：总收入 331,839、营业成本 106,374、期末应收账款净额 80,876（上年 69,905）、存货 1,397（上年 938）、应付账款 42,416（上年 27,724）、短期未实现收入 72,965（上年 64,555）及长期未实现收入 2,747（合计 75,712）。Note 6 披露截至 2026-06-30 尚计入应付账款的固定资产资本开支采购达 267 亿美元（上年 69 亿美元）；Note 12 披露全年新增递延收入 194,184、当期确认 185,737（M 美元）。
- [Microsoft Corporation：FY2027 Q1 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/789019/000119312526436133/msft-20260930.htm): Microsoft 2027 财年第一季报（截至 2026 年 9 月 30 日）：期末应收账款由 2026-06-30 的 80,876 回落至 62,084 M 美元，单季经营现金流因应收回款流入 +17,104 M 美元；Note 11 披露未实现收入当季新增递延 44,007、确认 50,156，验证企业级软件年末集中开票与次季回款的季节性结构。
- [Alphabet Inc.：FY2025 Form 10-K（Consolidated Statements、Note 3、Note 7、Note 10 与 Note 15）](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000018/goog-20251231.htm): Alphabet 2025 财年年报（2026 年 2 月 5 日提交 SEC）：Note 15 明确 CODM 为 CEO Sundar Pichai，按 Google Services（收入 342,721、营业利润 139,404）、Google Cloud（58,705 / 13,910）与 Other Bets（1,537 / −7,515）三块披露；未分配外汇套保损益 −127 调节出合并总收入 402,836，未分配 Alphabet-level activities（主要为通用前沿 AI 共享研发及总部费用）亏损 −16,760 调节出合并营业利润 129,039；Note 3 与 Note 7 披露其他收益净额 29,787 含非上市及上市股权证券公允价值净收益 24,080（期末替代法非上市股权账面 641 亿美元）、权益法收益 281，合并净利润 132,170；Note 10 披露 Waymo 等并表子公司期末少数股东权益 34 亿美元。
- [Meta Platforms, Inc.：FY2025 Form 10-K（截至 2025-12-31）](https://www.sec.gov/Archives/edgar/data/1326801/000162828026003942/meta-20251231.htm): Meta Platforms 2025 财年年报 Note 1（Summary of Significant Accounting Policies — Use of Estimates）与主表：自 2025 年 1 月 1 日起将大多数服务器与网络资产预计使用年限延长至 5.5 年，2025 全年因此减少 GAAP 折旧费用 2.92 B 美元，增加 GAAP 净利润 2.59 B 美元或每股稀释收益 1.00 美元；全年收入 200,966 M、营业利润 83,276 M、净利润 60,458 M（稀释 EPS 23.49 美元）、经营现金流 115,800 M 美元。
- [Broadcom Inc.：Form 8-K（2026-10-27 SPV 机柜残值担保公告）](https://www.sec.gov/Archives/edgar/data/1730168/000119312526434271/d148323d8k.htm): Broadcom 2026-10-27 提交的 Form 8-K：披露针对机柜融资 SPV 的 72.5% 残值担保（约 430 亿美元），揭示上游芯片卖方通过表外担保承接下游客户融资信用风险。
- [Caterpillar Inc.：Q3 2026 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm): Caterpillar 2026 年第 3 季度 Form 10-Q（2026-11-04 提交 SEC）：披露发电设备客户预付款达 87.06 亿美元（环比 +19.6%）、Rail 分部由 Power & Energy 重分类至 Resource Industries（9M26 外部收入 24.71 亿美元）及 1.5GW 发动机产能计划重启而非已交付口径。
- [CoreWeave, Inc.：Q2 2026 Form 10-Q（截至 2026-06-30）](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000366/crwv-20260630.htm): CoreWeave 2026 年第 2 季度 Form 10-Q（2026-08-12 提交 SEC）：披露单一大客户收入占比已由 2025 年报的 67.0% 降至 Q2 的 36%（客户 B 占 26%、客户 C 占 10%），并披露有追索权与无追索权 12 个月到期债务合计 75.13 亿美元及递延收入 96.92 亿美元。
- [Dell Technologies Inc.：Q2 FY2027 Form 10-Q（截至 2026-07-31）](https://www.sec.gov/Archives/edgar/data/1571996/000157199626000046/dell-20260731.htm): Dell Technologies 2027 财年第 2 季度 Form 10-Q（2026-09-08 提交 SEC）：披露 Dell Financial Services（DFS）融资应收款半年增长 43.1% 至 204.3 亿美元，半年形成 −64.04 亿美元（−6,404 M 美元）经营现金流净拖累。
- [Federal Reserve Board：Excess Bond Premium（EBP）](https://www.federalreserve.gov/econres/notes/feds-notes/ebp_csv.csv): 美联储超额债券溢价（EBP）序列：剔除违约概率预期后的信用利差风险偏好指标，截至 2026-11-28 读数为 −0.3919%（历史第 9.3 百分位），刻画宽松信用环境。
- [Federal Reserve Z.1：Nonfinancial Corporate Business Debt Securities Net Issuance（BOGZ1FU104122005Q）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=BOGZ1FU104122005Q&cosd=1990-01-01&coed=2026-11-01): 美联储 Z.1 资金流量表美国非金融企业净债券发行数据（截至 2026-06-30）：用于测算 5 家大型 AI 买家净发债占全美非金融企业净发债的挤出比例（2,259.77 亿 / 3,654.56 亿美元 = 61.83%）。
- [FRED：Moody's Seasoned Baa Corporate Bond Yield Relative to Yield on 10-Year Treasury（BAA10Y）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=BAA10Y&cosd=1990-01-01&coed=2026-10-31): Moody's Baa 企业债相对 10 年期美债信用利差（BAA10Y）：信号 C1 监测指标，读数 1.538%（历史第 8.8 百分位）。
- [FRED：Chicago Fed National Financial Conditions Index（NFCI）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=NFCI&cosd=1970-01-01&coed=2026-11-01): 芝加哥联储全国金融状况指数（NFCI）：用于监测美国货币市场、债券市场与银行体系综合融资松紧度（信号 C4，读数 −0.459）。
- [Alphabet Inc.：Q3 2026 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/goog-20260930.htm): Alphabet 2026 年第 3 季度 Form 10-Q（2026-10-29 提交 SEC）：披露数据中心信用衍生与合资兜底（757 亿美元）、能源设备担保（162 亿美元）与 TPU 回购担保（66 亿美元），剔除包涵重复后非重叠表外兜底总计 985 亿美元。
- [Meta Platforms, Inc.：Q3 2026 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/1326801/000162828026066773/meta-20260930.htm): Meta Platforms 2026 年第 3 季度 Form 10-Q（2026-10-22 提交 SEC）：披露 Q3 非 GAAP 资本开支 349.1 亿美元已包含约 9.64 亿美元融资租赁本金支付（对应 GAAP 资本开支 339.42 亿美元），并披露未起租表外租赁承诺 3,557.3 亿美元。
- [NVIDIA Corporation：Form 8-K（2026-08-17 SB Energy / Portsmouth 租赁担保公告）](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000069/nvda-20260817.htm): NVIDIA 2026-08-17 提交的 Form 8-K：披露规模最高 1,050 亿美元的数据中心基础设施租赁兜底担保安排，属资产负债表外存量或有负债。
- [NVIDIA Corporation：Q2 FY2027 Form 10-Q（截至 2026-07-26）](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda-20260726.htm): NVIDIA 2027 财年第 2 季度 Form 10-Q（2026-08-26 提交 SEC）：合并资产负债表将 341.43 亿美元短期可变现债务证券记入 DebtSecuritiesCurrent（叠加 224.43 亿美元现金及等价物后现金及短期投资总额达 565.86 亿美元），并披露 AI 云业务租赁担保（35 亿美元）与额外采购/投资承诺。
- [Oracle Corporation：Q1 FY2027 Form 10-Q（截至 2026-08-31）](https://www.sec.gov/Archives/edgar/data/1341439/000119312526389274/orcl-20260831.htm): Oracle 2027 财年第 1 季度 Form 10-Q（2026-09-11 提交 SEC）：披露资本开支大幅扩张、TTM 客户押金净流入（160.0 亿美元）、未起租数据中心租赁承诺（2,880.0 亿美元）与资本开支后融资缺口。
- [Amazon.com, Inc.：Q3 2026 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm): Amazon 2026 年第 3 季度 Form 10-Q（2026-10-30 提交 SEC）：披露 AWS 营业利润率、资本开支与未起租数据中心租赁承诺，用于核对多路径假设、阶段性对冲锚点与对手盘价差拆解。
- [ASML Holding N.V.：Q3 2026 Form 6-K US GAAP 财务报表](https://www.sec.gov/Archives/edgar/data/937966/000162828026065813/financial_statementsxusx.htm): ASML 2026 年第 3 季度 Form 6-K 报表（2026-10-14 提交 SEC）：披露 EUV 与 High-NA 光刻系统交付、非流动合同负债（93.0 亿欧元，单季增 57.3 亿欧元）与营运资金对现金流的影响。
- [Taiwan Semiconductor Manufacturing Company：Q3 2026 Form 6-K 业绩简报](https://www.sec.gov/Archives/edgar/data/1046179/000104617926000726/a3q26presentatione.htm): TSMC 2026 年第 3 季度 Form 6-K 业绩简报（2026-10-15 提交 SEC）：披露先进制程占比、晶圆产能爬坡、毛利率表现及客户预收货款与长期产能安排。

## Content relations
```json
[
  {
    "from": "zh-cross-company-three-statements",
    "relation": "part_of",
    "to": "topic-I",
    "reason": "主要 topic 归属"
  }
]
```

## Related entries
- [上下游分工与利润分配](https://ou-liu-red-sugar.github.io/zh/notebook/value-chain-profit-allocation/)
- [需求、库存与产能周期](https://ou-liu-red-sugar.github.io/zh/notebook/demand-inventory-capacity-cycles/)
- [事实、判断与“价格不进权重”](https://ou-liu-red-sugar.github.io/zh/notebook/facts-judgments-price-firewall/)
- [索取权桥接、Minsky 融资姿态与普通股所得](https://ou-liu-red-sugar.github.io/zh/notebook/claims-bridge-minsky-posture/)
- [组合共同暴露、共因上限与两层防线](https://ou-liu-red-sugar.github.io/zh/notebook/portfolio-two-layer-protection/)
- [事前留档、口径排雷与前向基本面复盘](https://ou-liu-red-sugar.github.io/zh/notebook/forward-review-accounting-traps/)
