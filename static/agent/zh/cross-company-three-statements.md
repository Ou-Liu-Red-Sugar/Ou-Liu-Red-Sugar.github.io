# 跨公司三表印证与产业链对账

把单家公司的三张财务报表扩展为产业链跨公司对账网络：按利润传导、资产负债存量、现金流筹资与跨表勾稽四层组织多主体关系，守住存量流量分离、缺失不补零与披露时点三道数据纪律，并以 2026 年 AI 资本开支链条演示领先滞后背离、美元规模加权与系统性资金裂痕识别。

Entry: zh-cross-company-three-statements | Node: NB-I02 | Language: zh | Editorial revision: 2026-11-29

## Reference use
This is reference material for the learner's current request. Use the supplied entry to teach the selected concept. Retrieve the relevant original unit when explaining a claim that depends on its assumptions, figures or rules; the reading list is a map for that work, not a prerequisite to the first lesson. Keep facts, supplied examples and inference distinct. Editorial access dates describe the author's work. The empty runtime_reading_log is an optional record field, not a requested response. Author-supplied scope notes below constrain factual use of the material; the learner's request determines the teaching task and first response.

## Author-supplied scope notes (reference only)
<author_scope_notes>
本篇为主线卷七核心篇 NB-I02《跨公司三表印证与产业链对账》，承接 NB-D05、NB-D06、NB-A05 与 NB-M03，讲解如何把单家企业三表分析升级为跨公司产业链全景对账。全篇分四部分：一、跨公司四层对账结构（#nb-i02-four-statements）：按利润传导层、资产负债存量层、现金流与筹资层、跨表勾稽对账层组织几十家上下游企业的一手披露，只记录客观读数与传导时滞，不混入主观目标价。二、三道数据防错纪律（#nb-i02-data-discipline）：区分流量、存量与价格属性（如 NVDA 1,085 亿美元与 AVGO 约 430 亿美元长期表外担保归属存量或有义务），未单列科目严格标记“未披露”而不静默补零，严守原始文件公开披露日防止事后视角穿越。三、三项行业读数校准（#nb-i02-reading-layer）：区分领先、同步与滞后指标的早期背离（如民航客运周转量对航空制造产出、新签合同对完工收入），切开会计重分类与新股基数断点，以及用美元总规模加权替代简单等权平均（6 家买方 7,115.8 亿美元 +94.56% 对 2 家卖方 3,920.7 亿美元 +74.14%，消除等权平均 +44.57 个百分点的虚假警报）。四、AI 资本开支三环对账全景案例（#nb-i02-ai-capex-study）：贯通宏观债市挤出（5 家买方占全美非金融净发债 61.8%）、买方现金缺口与 1.34 万亿美元未起租租赁棘轮，以及卖方预收款与约 1,515 亿美元表外担保回流，衔接组合两层防线预警。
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
      "source_id": "nb-m3-orcl-10q-q1fy27",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1341439/000119312526389274/orcl-20260831.htm"
      },
      "required_unit": {
        "locator": "Consolidated Statements of Cash Flows（CapEx、客户押金 ProceedsFromDepositsFromCustomers 160.0 亿美元）及 Commitments 附注（2,880.0 亿美元未起租租赁）。",
        "scope": "核对 ORCL 纳入算力买方资本开支对账口径，以及区分客户押金与内生经营现金流的边界。",
        "purpose": "演示跨公司三表对账层如何处理大额客户押金与表外租赁承诺。"
      },
      "title": "Oracle Corporation：FY2027 Q1 Form 10-Q（截至 2026-08-31）",
      "authors": [
        "Oracle Corporation"
      ],
      "version": "2026-09-11 提交（截至 2026-08-31）；2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-d05-nvda-8k-202608",
      "access": {
        "kind": "html_full_text",
        "uri": "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000069/nvda-20260817.htm"
      },
      "required_unit": {
        "locator": "Item 1.01 数据中心租赁兜底担保安排（最高 1,050 亿美元）。",
        "scope": "核对上游芯片卖方长期表外租赁担保属于资产负债存量或有义务而非单期利润表费用。",
        "purpose": "说明存量、流量与价格属性分离在跨公司比较中的重要性。"
      },
      "title": "NVIDIA Corporation：2026-08-17 Form 8-K（OpenAI / SB Energy 4.25 GW 租赁担保）",
      "authors": [
        "NVIDIA Corporation"
      ],
      "version": "2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-m3-cat-10q-26q3",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm"
      },
      "required_unit": {
        "locator": "Note 12 客户预付款（87.06 亿美元，环比 +19.6%）及 Power & Energy 营业现金流线索。",
        "scope": "核对下游资本开支向中上游发电与半导体设备卖方预收款（S1–S4）传导的时滞。",
        "purpose": "连接跨公司现金流对账与中上游设备商预收款领先信号。"
      },
      "title": "Caterpillar Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）",
      "authors": [
        "Caterpillar Inc."
      ],
      "version": "2026-11-04 提交（截至 2026-09-30）；2026-11-28 核对 SEC EDGAR"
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

只盯住一家公司的财报做研究，容易被管理层的口径选择牵着走；可一旦把上下游二三十家企业和宏观信用数据同时摊开，零散的行业新闻与财务比率又很容易乱成一团麻。真正能够让多公司研究立得住的抓手，依然是复式记账背后的朴素公理：**在剔除统计边界差异后，下游买方的资本开支终究要对应上游卖方的营业收入或合同负债；下游买方的资金缺口，迟早会在债券净发行、表外租约或上游厂商担保里现出原形。**

承接[《上下游分工与利润分配》](/zh/notebook/value-chain-profit-allocation/)、[《需求、库存与产能周期》](/zh/notebook/demand-inventory-capacity-cycles/)与上一篇[《Agent 协作分工：机制判断与事实核对》](/zh/notebook/agent-collaboration-judgment-verification/)，本篇介绍如何借 Agent 搭建**跨公司三表对账网**，把散落在上下游几十份财报里的利润、存量承诺与现金流连成可核验的产业链账本，为[《组合共同暴露、共因上限与两层防线》](/zh/notebook/portfolio-two-layer-protection/)提供客观预警信号。

## 从单家财报到跨公司四层对账网 {#nb-i02-four-statements}

搭建跨公司产业图景时，首先要管住“替各家公司自动算命”的冲动：跨公司网络只记录可核对的财务读数、业务上下游方向与传导时滞，不存放主观目标价，也不做“下游预算砍 20% 就把所有供应商收入自动减 20%”的机械外推——因为不同环节的议价权、在手积压与客户多元度截然不同，具体影响仍需回到单家公司的业务模型里独立推算。

先用一笔 **两家公司的 100 元跨表对账小账**建立直觉：下游买方甲花 **100 元**采购设备并提前打给上游卖方乙 **20 元**订金——在甲的报表上，投资现金流记资本开支 100 元、资产负债表记预付款 20 元；在乙的报表上，利润表记收入 100 元、资产负债表记合同负债（预收款）20 元。两张报表一对齐，立刻能抓出两类单看一家看不到的异动：其一，若乙声称高增长，公开样本买方的资本开支却没同步涨，须先排除四项良性口径断层——非上市或主权客户采购不在公开样本内、买方资本开支夹带大量内部资本化人工与土建、ASC 842 非现金融资租赁不进买方现金 CapEx 却记为卖方全额收入，以及买方以云租用或订阅形式计入 OpEx 而非 CapEx——排净这四项后仍对不上账，才指向渠道压货或一次性挪移；其二，若乙为了促成这 100 元订单，暗中替甲担保了 **15 元**机房租约或向甲注资 15 元再让甲回头买货，这 15 元就属于**循环融资（Round-Tripping）**，必须先从双方合并有效需求里剔重，再谈真实景气度。

为了让几十家企业的几百项财务指标井然有序，最自然的办法是顺着会计骨架，把跨公司信息分层归入四个层面：

<span data-text-versions id="nb-i02-text-shard">前三个层面对应大家熟悉的三张财务报表——**利润传导层**追踪终端景气、量价联动与领先滞后指标，**资产负债存量层**清点积压订单、债务到期墙、未起租租约与或有担保，**现金流与筹资层**监测经营现金流、自由现金流及双口径 Minsky 偿债姿态；第四层单独设立**跨表勾稽对账层**，专门把买方的支出与卖方的收款、利润表的应计增长与现金表的真金白银摆到一起核对差额<span data-text-detail>（分置四层之后，Agent 检索与人工复核都能各司其职：查景气拐点看利润传导层的领先订单，查隐性杠杆看资产负债存量层的附注承诺，查断裂风险看现金流层的跑道覆盖，而一旦上下游增速或利润与现金拉出异常裂口，全部在对账层集中亮灯）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure" id="nb-i02-fig-arch">
<div class="ff-head"><p class="ff-title">跨公司四层对账结构：从单家三表披露到产业链勾稽</p><span class="ff-sub">只汇总客观披露与结构传导方向，与个股主观估值权重严格隔离</span></div>
<div class="rel-svg-wrap business-exchange">
<svg viewBox="0 0 720 218" role="img" aria-label="跨公司四层对账结构流向：左侧统一会计科目口径词典与上下游实体清单（买方、卖方、竞争对手与宏观信用序列）汇入中间四个报表层面，即一、利润传导层（景气驱动、单价毛利与领先滞后角色），二、资产负债存量层（积压订单、未起租租约、表外担保与债务到期墙），三、现金流与筹资层（经营与自由现金流、客户预收流向与 Minsky 融资姿态），四、跨表勾稽对账层（买卖双方收支核对、应计利润与现金流剪刀差）。右侧输出客观状态面板，供个股深度研究与组合防线独立调用。" xmlns="http://www.w3.org/2000/svg">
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

<span data-text-versions id="nb-i02-text-discipline">第一，严格区分**流量、存量与价格**：跨越十余年的表外租赁担保上限属于存量或有义务，只能同净现金等存量对照，不能同单年营收或利润混减；第二，**未单列科目不补零**：财报颗粒度不一时应显式标为未披露，随手填零会凭空制造对账缺口；第三，**严守文件公开日**：复盘历史截面只调用当日已披露的原件，防止事后视角穿越<span data-text-detail>（例如 NVIDIA（NVDA）1,085 亿美元数据中心及云担保上限与 Broadcom（AVGO）约 430 亿美元机柜残值支持，合计约 1,515 亿美元均归入资产负债存量层；分析焦点因而落在“若 2028 年后非投资级租户违约，年化赔付占当期自由现金流几成”，避免拿多年担保总额直接冲减单年利润的量纲错误）</span>。[^nvda-8k]<sup>，</sup>[^avgo-8k]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure" id="nb-i02-fig-discipline">
<div class="ff-head"><p class="ff-title">跨公司对账的三道底层数据纪律</p><span class="ff-sub">先对齐量纲属性、缺失标记与可知时点，再解读跨表差额</span></div>
<div class="rel-svg-wrap business-exchange">
<svg viewBox="0 0 720 185" role="img" aria-label="三道数据防错纪律对照：一、存量与流量混算陷阱（如把十余年表外担保总额当成单年费用）通过显式区分流量、存量与价格属性解决；二、未披露科目填零陷阱（扭曲行业加总与恒等式）通过严格保留未披露未知状态解决；三、事后视角穿越陷阱（拿后来才披露的客户或担保关系评估历史时点）通过严守原始文件发布日解决。" xmlns="http://www.w3.org/2000/svg">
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

<span data-text-versions id="nb-i02-text-reading">一是将同链条指标按**领先、同步与滞后**分层，用新签合同与客户预收款的拐点提前预警滞后交付收入；二是遇到企业重划统计边界（如 Cummins（CMI）调整剩余履约义务口径）或新股低基数（如 CoreWeave（CRWV）上市初期）时切开断点重算；三是跨公司汇总上下游增速时**按美元总金额加权**，避免小基数样本拉偏行业均值<span data-text-detail>（以 2026 年 AI 基础设施对账为例：纳入 Oracle（ORCL）与 CRWV 后，6 家买方合计资本开支 7,115.81 亿美元，对比 2 家芯片卖方相关收入 3,920.73 亿美元；简单等权平均会报出 +44.57 个百分点的虚假撕裂，改按美元总规模加权后，买方 +94.56% 对卖方 +74.14%，增速差收敛至 +20.41 个百分点的正常配套区间）</span>。[^orcl-q1]<sup>，</sup>[^crwv-q2]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure" id="nb-i02-fig-reading" data-ff-views>
<div class="ff-head"><p class="ff-title">跨公司周期校准：领先滞后背离识别与美元规模加权对账</p><div class="ff-switch" role="group" aria-label="切换视角" hidden><button type="button" data-ff-view-choice="monsoon" aria-pressed="true">领先与滞后早期背离</button><button type="button" data-ff-view-choice="weighted" aria-pressed="false">美元金额加权对账</button></div></div>
<div class="rel-svg-wrap business-exchange" data-ff-only="monsoon">
<svg viewBox="0 0 720 185" role="img" aria-label="行业指标领先与滞后分层：同一条产业链指标按领先、同步与滞后区分，当领先端走弱而滞后端因在手积压仍处高位时提示早期背离。代表性场景包括航空出行链条中美国客运周转量（领先）与航空制造产出（滞后）的方向分化，以及防务链条中新签装备订单（领先）与实际国防拨付支出（滞后）的时差。" xmlns="http://www.w3.org/2000/svg">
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
<div class="rel-svg-wrap business-exchange" data-ff-only="weighted" hidden>
<svg viewBox="0 0 720 198" role="img" aria-label="简单等权平均对比美元规模加权双柱图（横轴增速 0% 至 120%）：左侧简单等权平均因纳入小体量高增速样本，报出买方资本开支同比正 110.6%、卖方收入同比正 66.0%，制造出正 44.6 个百分点假性裂口警报；右侧改按美元总金额加权后，买方同比正 94.6% 对比卖方正 74.1%，真实增速差大幅收敛至约 20 个百分点。" xmlns="http://www.w3.org/2000/svg">
  <line x1="184" y1="30" x2="680" y2="30" stroke="#dfe5dc"/>
  <text x="184" y="22" text-anchor="middle" font-size="11" fill="#5e6d65">0%</text>
  <text x="349" y="22" text-anchor="middle" font-size="11" fill="#5e6d65">40%</text>
  <text x="515" y="22" text-anchor="middle" font-size="11" fill="#5e6d65">80%</text>
  <text x="680" y="22" text-anchor="middle" font-size="11" fill="#5e6d65">120%</text>
  <text x="18" y="54" font-size="12" font-weight="700" fill="#b5483a">简单等权（易失真）</text>
  <text x="18" y="74" font-size="11" fill="#5e6d65">6 买方 CapEx vs 卖方</text>
  <rect x="184" y="40" width="457" height="17" rx="3" fill="#b5483a"/>
  <text x="647" y="53" font-size="11.5" font-weight="700" fill="#b5483a">+110.6%</text>
  <rect x="184" y="61" width="273" height="17" rx="3" fill="#c79e6e"/>
  <text x="464" y="74" font-size="11.5" font-weight="700" fill="#8f6033">+66.0%（假警报差 +44.6 pp）</text>

  <line x1="18" y1="100" x2="700" y2="100" stroke="#dfe5dc" stroke-dasharray="4 3"/>

  <text x="18" y="130" font-size="12" font-weight="700" fill="#145343">美元规模加权（真实）</text>
  <text x="18" y="150" font-size="11" fill="#5e6d65">总金额对账 · 覆盖 55%</text>
  <rect x="184" y="116" width="391" height="17" rx="3" fill="#145343"/>
  <text x="582" y="129" font-size="11.5" font-weight="700" fill="#145343">+94.6%</text>
  <rect x="184" y="137" width="306" height="17" rx="3" fill="#4e8777"/>
  <text x="498" y="150" font-size="11.5" font-weight="700" fill="#23695a">+74.1%（真实差约 +20 pp）</text>

  <text x="184" y="182" font-size="11" fill="#5e6d65">注：跨公司财年截止月不同且存在 ODM 交付时滞，增速差宜看整数级量级而非两位小数</text>
</svg>
</div>
<figcaption>点击切换时序背离与规模加权视角。剔除小基数等权噪音后，才能把注意力集中到真正紧绷的表外租赁与信用传导上。</figcaption>
</figure>

经过这三项校准，许多表面热闹的假信号便自动退场：既不会在重型设备交付高峰期误以为新需求还在加速，也不会因为一两家小体量新贵翻倍扩产就误判全行业供需失控。

## 全景案例：AI 资本开支链条的三环对账 {#nb-i02-ai-capex-study}

拿历史已经走完的周期先做一次校验，最直观的标尺是 2000 至 2002 年电信设备投资链：**Cisco Systems**（CSCO）与多家网络设备商在行业顶峰一边确认创纪录设备收入，一边通过厂商融资部门向资金链单薄的电信新秀提供购机贷款；等到外部高收益债市场收紧、下游买方现金流断档，CSCO 在 FY2001 第三季度一次性计提 **22.49 亿美元**过剩存货减值，次年营收回落 15.2%（由 22,293 M 降至 18,915 M 美元）。[^csco-10k] 这段已闭环的历史提醒我们：在跨公司对账时，必须额外执行两条剔噪规则——一是**循环融资剔重**（供应商向客户股权注资、提供表外租赁兜底或反租算力形成的闭环收入，应单独扣减再评估终端真实需求）；二是**财年错位与 ODM 渠道时滞警示**（各家公司财年截止月不同，例如 NVDA 止于 1 月、MSFT 止于 6 月、GOOGL 止于 12 月，且芯片常先发给台湾组装厂 ODM 再交付云厂商，因此跨公司同比增速差只看整数级方向与量级，切忌迷信小数点后两位的表面精确）。

带着 CSCO 历史闭环与上述两条剔噪规则，再把四层对账方法放进尚未走完的 2026 年三季报 AI 算力与供电链条做当代压力检验，就能一次看清宏观债市、下游买方与上游卖方三环之间真实的资金紧绷点。

<span data-text-versions id="nb-i02-text-study">我们将全美企业债净发行与信用利差，同六家核心算力买方的现金流及表外租约、六家关键芯片与设备卖方的预收款及表外兜底并排对账，集中定位资金链最紧绷的环节<span data-text-detail>（买方涵盖 Alphabet（GOOGL）、Amazon（AMZN）、Microsoft（MSFT）、Meta Platforms（META）、ORCL 与 CRWV；卖方涵盖 Caterpillar（CAT）、ASML Holding（ASML）、TSMC（TSM）、NVDA、AVGO 与 Dell Technologies（DELL）。同时如实单列公开披露盲区，如非公开存储长协交割价与各州环评积压，不用传闻勉强填数）</span>。[^fed-z1]<sup>，</sup>[^googl-q3]<sup>，</sup>[^cat-q3]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure" id="nb-i02-fig-study">
<div class="ff-head"><p class="ff-title">AI 基础设施资金链三环桑基流图（2026 Q3 压力截面）</p><span class="ff-sub">连线粗细映射资金体量，一眼追踪债市资金经买方资本开支与租约流向上游、再借担保逆向回流</span></div>
<div class="rel-svg-wrap business-exchange">
<svg viewBox="0 0 720 220" role="img" aria-label="AI 基础设施资金链三环双向桑基流图：左侧第一环美国非金融企业债市净发行 3,655 亿美元中有 61.8%（2,260 亿美元）流向五家算力买方；中间第二环六家买方 TTM 资本开支达 7,116 亿美元（OCF 7,307 亿）并背负 1.34 万亿美元表外未起租租赁承诺，资金大动脉流向右侧第三环芯片与设备卖方（NVDA 与 AVGO 合计 3,921 亿，覆盖 55%）；同时下方红色回流带标注上游芯片商签下约 1,515 亿美元表外租赁担保与循环投资，将下游信用敞口逆向带回卖方。" xmlns="http://www.w3.org/2000/svg">
  <path d="M186 78 C 228 78, 228 78, 266 78" fill="none" stroke="#a8743f" stroke-opacity="0.38" stroke-width="24"/>
  <path d="M454 78 C 496 78, 496 72, 534 72" fill="none" stroke="#145343" stroke-opacity="0.32" stroke-width="34"/>
  <path d="M534 164 C 494 188, 494 188, 454 164" fill="none" stroke="#b5483a" stroke-opacity="0.45" stroke-width="14"/>
  <text x="494" y="196" text-anchor="middle" font-size="11" font-weight="700" fill="#b5483a">← $1,515 亿担保／循环回流</text>
  <text x="226" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#8f6033">占净发债 61.8%</text>
  <text x="494" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#145343">芯片/设备订单＋预收 →</text>

  <rect x="16" y="24" width="170" height="150" rx="9" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="101" y="48" text-anchor="middle" font-size="12.5" font-weight="700" fill="#8f6033">一环 · 宏观信用</text>
  <text x="28" y="76" font-size="11.5" fill="#3c4c44">• Baa 利差 1.54%</text>
  <text x="28" y="98" font-size="11.5" fill="#3c4c44">• EBP −0.39%（宽松）</text>
  <text x="28" y="122" font-size="11.5" font-weight="700" fill="#8f6033">• 5 买方净发债 $2,260 亿</text>
  <text x="28" y="146" font-size="11" fill="#b5483a">• 边缘租户债息 ~15%</text>

  <rect x="266" y="24" width="188" height="150" rx="9" fill="#ffffff" stroke="#145343" stroke-width="1.6"/>
  <text x="360" y="48" text-anchor="middle" font-size="12.5" font-weight="700" fill="#145343">二环 · 六家买方</text>
  <text x="278" y="76" font-size="11.5" fill="#3c4c44">• TTM CapEx $7,116 亿</text>
  <text x="278" y="98" font-size="11.5" fill="#3c4c44">• OCF $7,307 亿（薄缓冲）</text>
  <text x="278" y="122" font-size="11.5" font-weight="700" fill="#b5483a">• 未起租租赁 $1.34 万亿</text>
  <text x="278" y="146" font-size="11" fill="#5e6d65">• 剔除循环融资重算真需求</text>

  <rect x="534" y="24" width="170" height="150" rx="9" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.4"/>
  <text x="619" y="48" text-anchor="middle" font-size="12.5" font-weight="700" fill="#23695a">三环 · 六家卖方</text>
  <text x="546" y="76" font-size="11.5" fill="#3c4c44">• 芯片覆 55%（$3,921 亿）</text>
  <text x="546" y="98" font-size="11.5" fill="#3c4c44">• CAT 积压 $780 亿</text>
  <text x="546" y="122" font-size="11.5" font-weight="700" fill="#23695a">• 预收提前 1–4 季转移</text>
  <text x="546" y="146" font-size="11" font-weight="700" fill="#b5483a">• 表外担保 $1,515 亿</text>
</svg>
</div>
<figcaption>与 2001 年 CSCO 供应商融资历史闭环对照：上方绿色主干流向上游确认收入，下方红色回流带一旦遇下游融资收缩就会反向转为表内赔付与存货减值。</figcaption>
</figure>

三环并置后，分散在十几份季报与宏观统计里的发债挤出、表外租约棘轮和上游担保回流便连成同一条传导链，直接提示组合层“哪些持仓正绑在同一根信用绳索上、何时需收紧共同暴露或评估阶段性对冲”。跨公司汇总的数据越多，附注重算与标签漏抓的风险也随之放大，主线收束篇[《事前留档、口径排雷与前向基本面复盘》](/zh/notebook/forward-review-accounting-traps/)接着拆解口径排雷与前向复盘闭环。

[^nvda-8k]: NVIDIA Corporation，[Form 8-K（2026-08-17 SB Energy / Portsmouth 租赁担保公告）](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000069/nvda-20260817.htm) 及 [Q2 FY2027 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda-20260726.htm)，合计 1,085 亿美元长期租赁及云担保上限归属存量或有义务。
[^avgo-8k]: Broadcom Inc.，[Form 8-K（2026-10-27 SPV 机柜残值担保公告）](https://www.sec.gov/Archives/edgar/data/1730168/000119312526434271/d148323d8k.htm)，72.5% SPV 机柜残值支持敞口约 430 亿美元。
[^orcl-q1]: Oracle Corporation，[Q1 FY2027 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1341439/000119312526389274/orcl-20260831.htm)，2026-09-11 提交，披露过去十二个月客户押金 160.0 亿美元与 2,880.0 亿美元未起租租赁承诺。
[^crwv-q2]: CoreWeave, Inc.，[Q2 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000366/crwv-20260630.htm)，2026-08-12 提交；及 [Q2 2026 业绩电话会记录](https://s205.q4cdn.com/133937190/files/doc_financials/2026/q2/CRWV-US-CORRECTED-TRANSCRIPT-CoreWeave-Q2-2026-Earnings-Call-11August2026.pdf)。
[^fed-z1]: Board of Governors of the Federal Reserve System，[Z.1 非金融企业净债券发行（BOGZ1FU104122005Q）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=BOGZ1FU104122005Q&cosd=1990-01-01&coed=2026-11-01)，截至 2026-06-30 季度数据；另结合 [Federal Reserve EBP](https://www.federalreserve.gov/econres/notes/feds-notes/ebp_csv.csv)、[NFCI](https://fred.stlouisfed.org/graph/fredgraph.csv?id=NFCI&cosd=1970-01-01&coed=2026-11-01) 与 [BAA10Y](https://fred.stlouisfed.org/graph/fredgraph.csv?id=BAA10Y&cosd=1990-01-01&coed=2026-10-31)。
[^googl-q3]: Alphabet Inc.，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/goog-20260930.htm)，2026-10-29 提交，剔除内部包含项后的非重叠表外兜底合计 985 亿美元。
[^cat-q3]: Caterpillar Inc.，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm)，2026-11-04 提交；Dell 金融服务应收款现金流拖累见 [Dell Q2 FY2027 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1571996/000157199626000046/dell-20260731.htm)。

[^csco-10k]: Cisco Systems, Inc.，[FY2001–FY2002 Form 10-K（SEC EDGAR 档案）](https://www.sec.gov/edgar/browse/?CIK=0000858877)，2001 财年第三季度 22.49 亿美元过剩存货减值、Cisco Systems Capital 供应商融资，以及 FY2001 至 FY2002 营收由 22,293 M 美元回落至 18,915 M 美元。


## Sources
- [Alphabet 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000018/goog-20251231.htm): Alphabet 2025 Form 10-K，Item 5、Note 11、Note 12；股份权利说明，Voting Rights、Liquidation Rights、Conversion。
- [Amazon.com, Inc. FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm): Amazon.com, Inc.
- [CoreWeave Q2 2026 Earnings Call — Corrected Transcript](https://s205.q4cdn.com/133937190/files/doc_financials/2026/q2/CRWV-US-CORRECTED-TRANSCRIPT-CoreWeave-Q2-2026-Earnings-Call-11August2026.pdf): 管理层称新签了一份延续到 2029 年的 A100 算力服务合同。；旧代设备可以继续承接付费服务，存量设备使用与购买新硬件需分别观察。
- [NVIDIA FY2026 Form 10-K — Markets, Manufacturing and Customers](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm): NVDA 的计算平台可以以机架系统、子系统、模块及相关软件服务交付。；直接采购者与实际部署使用者可以不同。；公司采用晶圆代工和合同制造，明确提到 TSMC 制造晶圆与 CoWoS 封装技术。
- [ASML Holding N.V.：2026 年 Q3 Form 6-K（US GAAP 合并财务报表）](https://www.sec.gov/Archives/edgar/data/937966/000162828026065813/financial_statementsxusx.htm): ASML 2026 年第三季度 Form 6-K（2026-10-14 提交 SEC）：截至 2026-09-27 非流动合同负债增至 93.0 亿欧元（Q3 单季增加 57.3 亿欧元），营运资金流入占 Q3 经营现金流的 59.4%；Q3 TTM 自由现金流对利息及短期债务覆盖率升至 11.42 倍（高于 FY25 20-F 的 6.16 倍）。
- [Broadcom Inc.：2026-10-27 Form 8-K（SPV AI 机柜租赁残值担保）](https://www.sec.gov/Archives/edgar/data/1730168/000119312526434271/d148323d8k.htm): Broadcom 2026-10-27 提交的 Form 8-K：披露与 SPV 相关的约 430 亿美元未折现残值兜底安排，约定客户违约时对 AI 机柜未偿租赁余额 72.5% 以下的残值缺口提供支持，使芯片龙头表外租赁残值兜底合计约 1,480 亿美元（含其他担保总计约 1,515 亿美元）。
- [Dell Technologies Inc.：FY2027 Q2 Form 10-Q（截至 2026-07-31）](https://www.sec.gov/Archives/edgar/data/1571996/000157199626000046/dell-20260731.htm): Dell Technologies 2027 财年第二季度 Form 10-Q（2026-09-08 提交 SEC）：披露 DFS 净融资应收款 6 个月内跳升 43.1% 至 204.30 亿美元（短期 128.05 亿美元、长期 76.25 亿美元），因销售型租赁前置确认收入与利润、现金跨年回收，拖累前 6 个月经营现金流 64.04 亿美元（Q2 单季拖累 66.67 亿美元）。
- [NVIDIA Corporation：FY2027 Q2 Form 10-Q（截至 2026-07-26）](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda-20260726.htm): NVIDIA 2027 财年第二季度 Form 10-Q（2026-08-26 提交 SEC）：披露表外担保合计 1,085 亿美元（含 1,050 亿美元 Portsmouth 担保与 35 亿美元 AI 云租赁担保）、额外云协议与第三方租赁承诺 560 亿美元、供应与产能承诺 2,790 亿美元，以及现金及等价物 224.43 亿美元加流动有价债务证券 341.43 亿美元（合计 565.86 亿美元，净现金 +232.20 亿美元）。
- [NVIDIA Corporation：2026-08-17 Form 8-K（OpenAI / SB Energy 4.25 GW 租赁担保）](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000069/nvda-20260817.htm): NVIDIA 2026-08-17 提交的 Form 8-K：披露为 SB Energy Portsmouth 4.25 GW 园区向 OpenAI 关联主体提供的最高 1,050 亿美元租赁担保（预计 FY2029 起租），约定当承租方取得投资级信用评级时担保终止，展示下游信用风险如何通过表外担保回流算力芯片供应商。
- [Microsoft Corporation：FY2026 Form 10-K（截至 2026-06-30）](https://www.sec.gov/Archives/edgar/data/789019/000119312526323660/msft-20260630.htm): Microsoft 2026 财年经审计年报（2026 年 7 月 29 日提交 SEC）：总收入 331,839、营业成本 106,374、期末应收账款净额 80,876（上年 69,905）、存货 1,397（上年 938）、应付账款 42,416（上年 27,724）、短期未实现收入 72,965（上年 64,555）及长期未实现收入 2,747（合计 75,712）。Note 6 披露截至 2026-06-30 尚计入应付账款的固定资产资本开支采购达 267 亿美元（上年 69 亿美元）；Note 12 披露全年新增递延收入 194,184、当期确认 185,737（M 美元）。
- [Microsoft Corporation：FY2027 Q1 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/789019/000119312526436133/msft-20260930.htm): Microsoft 2027 财年第一季报（截至 2026 年 9 月 30 日）：期末应收账款由 2026-06-30 的 80,876 回落至 62,084 M 美元，单季经营现金流因应收回款流入 +17,104 M 美元；Note 11 披露未实现收入当季新增递延 44,007、确认 50,156，验证企业级软件年末集中开票与次季回款的季节性结构。
- [Meta Platforms, Inc.：FY2025 Form 10-K（截至 2025-12-31）](https://www.sec.gov/Archives/edgar/data/1326801/000162828026003942/meta-20251231.htm): Meta Platforms 2025 财年年报 Note 1（Summary of Significant Accounting Policies — Use of Estimates）与主表：自 2025 年 1 月 1 日起将大多数服务器与网络资产预计使用年限延长至 5.5 年，2025 全年因此减少 GAAP 折旧费用 2.92 B 美元，增加 GAAP 净利润 2.59 B 美元或每股稀释收益 1.00 美元；全年收入 200,966 M、营业利润 83,276 M、净利润 60,458 M（稀释 EPS 23.49 美元）、经营现金流 115,800 M 美元。
- [Cisco Systems, Inc.：FY2001–FY2002 Form 10-K（SEC EDGAR 档案，CIK 0000858877）](https://www.sec.gov/edgar/browse/?CIK=0000858877): Cisco Systems FY2001（截至 2001-07-28）与 FY2002（截至 2002-07-27）Form 10-K 档案：Q3 FY2001 计入销售成本的 22.49 亿美元过剩存货减值、Cisco Systems Capital 供应商融资与不可撤销采购承诺，以及营收由 22,293 M 美元回落 15.2% 至 18,915 M 美元的历史闭环记录。
- [Federal Reserve Board：Excess Bond Premium（EBP）](https://www.federalreserve.gov/econres/notes/feds-notes/ebp_csv.csv): 美联储超额债券溢价（EBP）序列：剔除违约概率预期后的信用利差风险偏好指标，截至 2026-11-28 读数为 −0.3919%（历史第 9.3 百分位），刻画宽松信用环境。
- [Federal Reserve Z.1：Nonfinancial Corporate Business Debt Securities Net Issuance（BOGZ1FU104122005Q）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=BOGZ1FU104122005Q&cosd=1990-01-01&coed=2026-11-01): 美联储 Z.1 资金流量表美国非金融企业净债券发行数据（截至 2026-06-30）：用于测算 5 家大型 AI 买家净发债占全美非金融企业净发债的挤出比例（2,259.77 亿 / 3,654.56 亿美元 = 61.83%）。
- [FRED：Moody's Seasoned Baa Corporate Bond Yield Relative to Yield on 10-Year Treasury（BAA10Y）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=BAA10Y&cosd=1990-01-01&coed=2026-10-31): Moody's Baa 企业债相对 10 年期美债信用利差（BAA10Y）：信号 C1 监测指标，读数 1.538%（历史第 8.8 百分位）。
- [FRED：Chicago Fed National Financial Conditions Index（NFCI）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=NFCI&cosd=1970-01-01&coed=2026-11-01): 芝加哥联储全国金融状况指数（NFCI）：用于监测美国货币市场、债券市场与银行体系综合融资松紧度（信号 C4，读数 −0.459）。
- [Taiwan Semiconductor Manufacturing Company：Q3 2026 Form 6-K 业绩简报](https://www.sec.gov/Archives/edgar/data/1046179/000104617926000726/a3q26presentatione.htm): TSMC 2026 年第 3 季度 Form 6-K 业绩简报（2026-10-15 提交 SEC）：披露先进制程占比、晶圆产能爬坡、毛利率表现及客户预收货款与长期产能安排。
- [Amazon.com, Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm): Amazon 2026 年第三季度 Form 10-Q（2026-10-30 提交 SEC）：截至 2026-09-30，现金及有价证券 114,226 M 美元、长期债务面值 180,887 M、融资租赁 17,955 M、融资义务 11,565 M、未归属 RSU 223.3 M 股；披露表外未起租租赁承诺 1,649.2 亿美元、设备与无条件采购承诺 1,596.4 亿美元、TTM 未付 PP&E 变动 +267.8 亿美元，以及 2,988.0 亿美元三级流动性 AI 实验室投资（含 Anthropic 与 OpenAI 优先股及可转债）对应 5,780 亿美元 AWS RPO。
- [Caterpillar Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm): Caterpillar 2026 年第三季度 Form 10-Q（2026-11-04 提交 SEC）：截至 2026-09-30，客户预付款与合同负债升至 8,706 M 美元（环比 +19.6%、同比 +96.8%，前 9 个月净流入 4,002 M 美元占 MP&E 经营现金流 11,534 M 约 35%）；发电板块高景气（Q3 +30%、积压 780 亿美元）与工程机械 Q4 16 亿美元经销商去库形成周期背离；MP&E 制造口径外部净债务 775 M、TTM 经营现金流 16,067 M、CapEx 2,831 M、利息 525 M、一年到期本金 36 M（双口径覆盖 28.64 倍 / 23.59 倍，对照合并 13,035 M 一年到期债务中 99.7% 属 Cat Financial）；质保准备 1,794 M、未执行回购授权 7,192 M 美元，Rail 由 P&E 内部分部重分类至 RI。
- [CoreWeave, Inc.：2026 年 Q2 Form 10-Q（截至 2026-06-30）](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000366/crwv-20260630.htm): CoreWeave 2026 年第二季度 Form 10-Q（2026-08-12 提交 SEC）：截至 2026-06-30，现金及有价证券 5,539 M 美元、总债务 35,551 M 美元、12 个月到期债务 7,513 M 美元（区分追索与非追索部分，对应 XBRL 年报代理口径 6,180 M）、TTM 经营现金流 69.1 亿（含递延收入流入 47.96 亿，占比 69.4%；期末递延收入 96.92 亿美元）、CapEx 205.7 亿、表外未起租租赁 355.0 亿美元（另有 147.0 亿 393 MW 容量上限），以及单季前三大客户集中度（36%、26%、10%）。
- [Alphabet Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/goog-20260930.htm): Alphabet 2026 年第三季度 Form 10-Q（2026-10-29 提交 SEC）：截至 2026-09-30，TTM 经营现金流 1,795.5 亿、CapEx 1,598.0 亿、利息 30.8 亿、资本化利息 11.8 亿、12 个月到期债务 10.2 亿美元；Note 4 披露表外未起租租赁承诺 1,305.0 亿美元，Note 5 披露股权出资承诺 219.0 亿美元，非重叠表外兜底合计 985 亿美元（数据中心 757 亿、能源设备 162 亿及 TPU 回购担保 66 亿美元），并列示 904.0 亿美元权益证券。
- [Meta Platforms, Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/1326801/000162828026066773/meta-20260930.htm): Meta Platforms 2026 年第三季度 Form 10-Q（2026-10-22 提交 SEC）：截至 2026-09-30，现金及有价证券 82,449 M 美元、TTM 经营现金流 1,330.9 亿、CapEx 1,044.4 亿、利息 25.9 亿、12 个月到期债务 27.5 亿美元；披露表外未起租租赁承诺 3,557.3 亿美元、总不可撤销承诺 4,545.2 亿美元（含 2027 年 1,214.1 亿美元），并说明 Q3 非 GAAP CapEx 349.1 亿美元已包含 9.64 亿美元融资租赁本金（对应 GAAP CapEx 339.42 亿美元）。
- [Oracle Corporation：FY2027 Q1 Form 10-Q（截至 2026-08-31）](https://www.sec.gov/Archives/edgar/data/1341439/000119312526389274/orcl-20260831.htm): Oracle 2027 财年第一季度 Form 10-Q（2026-09-11 提交 SEC）：截至 2026-08-31，TTM 经营现金流 469.4 亿（含 160.0 亿美元客户押金流入）、CapEx 756.6 亿、利息 51.0 亿、12 个月到期债务 76.2 亿美元，扣 CapEx 后覆盖倍数 −2.26 倍（庞氏姿态）；Q1 经营现金流 231.0 亿美元含客户押金及递延收入净流入 153.6 亿美元（66.5%），并披露表外未起租租赁承诺 2,880.0 亿美元（TTM CapEx 的 3.81 倍，FY27Q2 至 FY29 陆续起租）。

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
- [Agent 协作分工：机制判断与事实核对](https://ou-liu-red-sugar.github.io/zh/notebook/agent-collaboration-judgment-verification/)
- [事前留档、口径排雷与前向基本面复盘](https://ou-liu-red-sugar.github.io/zh/notebook/forward-review-accounting-traps/)
