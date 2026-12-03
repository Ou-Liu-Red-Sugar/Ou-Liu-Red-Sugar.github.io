{
  "title": "跨公司三表印证与产业链对账",
  "description": "把单家公司的三张财务报表扩展为产业链跨公司对账网络：按利润传导、资产负债存量、现金流筹资与跨表勾稽四层组织多主体关系，守住存量流量分离、缺失不补零与披露时点三道数据纪律，并以 2026 年 AI 资本开支链条演示领先滞后背离、美元规模加权与系统性资金裂痕识别。",
  "layout": "entry",
  "notebookid": "zh-cross-company-three-statements",
  "math": true,
  "body_format": "markdown",
  "translationKey": "zh-cross-company-three-statements"
}

<link rel="stylesheet" href="/notebook/flow-figures.css?v=20261203p4">
<script src="/notebook/flow-figures.js?v=20261012-6" defer></script>

只盯住一家公司的财报做研究，容易被管理层的口径选择牵着走；可一旦把上下游二三十家企业和宏观信用数据同时摊开，零散的行业新闻与财务比率又很容易乱成一团麻。真正能够让多公司研究立得住的抓手，依然是复式记账背后的朴素公理：**在剔除统计边界差异后，下游买方的资本开支终究要对应上游卖方的营业收入或合同负债；下游买方的资金缺口，迟早会在债券净发行、表外租约或上游厂商担保里现出原形。**

承接[《上下游分工与利润分配》](/zh/notebook/value-chain-profit-allocation/)、[《需求、库存与产能周期》](/zh/notebook/demand-inventory-capacity-cycles/)与上一篇[《Agent 协作分工：机制判断与事实核对》](/zh/notebook/agent-collaboration-judgment-verification/)，本篇介绍如何借 Agent 搭建**跨公司三表对账网**，把散落在上下游几十份财报里的利润、存量承诺与现金流连成可核验的产业链账本，为[《组合共同暴露、共因上限与两层防线》](/zh/notebook/portfolio-two-layer-protection/)提供客观预警信号。

## 从单家财报到跨公司四层对账网 {#nb-i02-four-statements}

搭建跨公司产业图景时，首先要管住“替各家公司自动算命”的冲动：跨公司网络只记录可核对的财务读数、业务上下游方向与传导时滞，不存放主观目标价，也不做“下游预算砍 20% 就把所有供应商收入自动减 20%”的机械外推——因为不同环节的议价权、在手积压与客户多元度截然不同，具体影响仍需回到单家公司的业务模型里独立推算。

先用一笔 **两家公司的 100 元跨表对账小账**建立直觉：下游买方甲订购 **100 元**设备，分两步走账——签单预付 **20 元**订金时，甲记预付款 20 元、乙记合同负债（预收款）20 元；设备交付并再付尾款 **80 元**后，甲累计现金资本开支达 100 元，确认设备 100 元并结转预付款 20 元，乙确认收入 100 元并冲销合同负债 20 元。两张报表跨期一对齐，立刻能抓出两类单看一家看不到的异动：其一，若乙声称高增长，公开样本买方的资本开支却没同步涨，须先排除四项良性口径断层——非上市或主权客户采购不在公开样本内、买方资本开支夹带大量内部资本化人工与土建、ASC 842 非现金融资租赁不进买方现金 CapEx 却记为卖方全额收入，以及买方以云租用或订阅形式计入 OpEx 而非 CapEx——排净这四项后仍对不上账，才指向渠道压货或一次性挪移；其二，若乙另替甲担保 **15 元**机房租约，这属于**信用支持**而非现金回流，应单列卖方尾部敞口；若乙向甲注资 **15 元**支持采购，则须追踪实际回流金额并核查合并口径是否重复计数。

为了让几十家企业的几百项财务指标井然有序，最自然的办法是顺着会计骨架，把跨公司信息分层归入四个层面：

<span data-text-versions id="nb-i02-text-shard">前三个层面对应大家熟悉的三张财务报表——**利润传导层**追踪终端景气、量价联动与领先滞后指标，**资产负债存量层**清点积压订单、债务到期墙、未起租租约与或有担保，**现金流与筹资层**监测经营现金流、自由现金流及双口径 Minsky 偿债姿态；第四层单独设立**跨表勾稽对账层**，专门把买方的支出与卖方的收款、利润表的应计增长与现金表的真金白银摆到一起核对差额<span data-text-detail>（分置四层之后，Agent 检索与人工复核都能各司其职：查景气拐点看利润传导层的领先订单，查隐性杠杆看资产负债存量层的附注承诺，查断裂风险看现金流层的跑道覆盖，而一旦上下游增速或利润与现金拉出异常裂口，全部在对账层集中亮灯）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure" id="nb-i02-fig-arch">
<div class="ff-head"><p class="ff-title">跨公司四层对账结构：从单家三表披露到产业链勾稽</p><span class="ff-sub">只汇总客观披露与结构传导方向，与个股主观估值权重严格隔离</span></div>
<div class="nb-fig-stage">
<div class="nb-fork">
  <div class="nb-branches">
    <div class="nb-step">
      <p class="nb-step-title">科目口径对齐</p>
      <p class="nb-step-text">SEC XBRL 与附注定义 · 财年月份 · 币种 · 滞后日</p>
    </div>
    <div class="nb-step">
      <p class="nb-step-title">产业链主体与关系</p>
      <p class="nb-step-text">下游买方 · 各级供应商 · 信用基准 · 传导时滞</p>
    </div>
  </div>
  <span class="nb-arrow" aria-hidden="true"></span>
  <div class="nb-step is-core">
    <p class="nb-step-title">跨公司三表与勾稽四层</p>
    <div class="nb-matrix" style="gap:4px">
      <div class="nb-m-row" style="--row-c:#145343;padding:4px 8px"><strong>1. 利润传导层</strong><span>需求、毛利与领先信号</span></div>
      <div class="nb-m-row" style="--row-c:#23695a;padding:4px 8px"><strong>2. 资产负债层</strong><span>积压、租约与表外担保</span></div>
      <div class="nb-m-row" style="--row-c:#4e8777;padding:4px 8px"><strong>3. 现金筹资层</strong><span>预收转移与 Minsky 覆盖</span></div>
      <div class="nb-m-row" style="--row-c:#a8743f;padding:4px 8px;background:#fcf8f3"><strong style="color:#8f6033">4. 跨表对账层</strong><span>买卖收支与应计现金核对</span></div>
    </div>
  </div>
  <span class="nb-arrow" aria-hidden="true"></span>
  <div class="nb-step is-solid-core">
    <p class="nb-step-title">客观全景读数</p>
    <ul class="nb-step-list">
      <li>定位产业链资金紧绷点</li>
      <li>提示个股追查重点</li>
      <li>衔接组合两层防线</li>
    </ul>
  </div>
</div>
</div>
<figcaption>跨公司对账只负责把上下游真实账目摆平、暴露结构性张力，不把主观估值假设混入底层事实库。</figcaption>
</figure>

按这四层归拢材料后，阅读多家公司财报就有了清晰的动线：看到上游利润高涨（第一层），立刻去资产负债层（第二层）核对有没有大额表外担保或融资应收膨胀，去现金筹资层（第三层）看买方是不是靠举债和押金硬撑，最后在跨表对账层（第四层）检验买卖双方披露的总盘子是否吻合。

## 跨公司数据的三道防错纪律 {#nb-i02-data-discipline}

把多家公司的报表拉到同一张表上比较很方便，可一旦忽略会计属性差异，很容易算出貌似惊人、实则荒谬的结论。跨公司数据整理需要提前立下三道防错规矩：

<span data-text-versions id="nb-i02-text-discipline">第一，严格区分**流量、存量与价格**：跨越十余年的表外租赁担保上限属于存量或有义务，只能同净现金等存量对照，不能同单年营收或利润混减；第二，**未单列科目不补零**：财报颗粒度不一时应显式标为未披露，随手填零会凭空制造对账缺口；第三，**严守文件公开日**：复盘历史截面只调用当日已披露的原件，防止事后视角穿越<span data-text-detail>（例如 NVIDIA（NVDA）1,085 亿美元数据中心及云担保上限与 Broadcom（AVGO）约 430 亿美元机柜残值支持，合计约 1,515 亿美元均归入资产负债存量层；分析焦点因而落在“若 2028 年后非投资级租户违约，年化赔付占当期自由现金流几成”，避免拿多年担保总额直接冲减单年利润的量纲错误）</span>。[^nvda-8k]<sup>，</sup>[^avgo-8k]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure" id="nb-i02-fig-discipline">
<div class="ff-head"><p class="ff-title">跨公司对账的三道底层数据纪律</p><span class="ff-sub">先对齐量纲属性、缺失标记与可知时点，再解读跨表差额</span></div>
<div class="nb-fig-stage">
<div class="nb-cols-3">
  <div class="nb-step is-risk">
    <p class="nb-step-title">① 防存量与流量混算</p>
    <p class="nb-step-text">误把多年担保上限比单年利润</p>
    <p class="nb-step-foot" style="color:#145343"><strong>流量 · 存量 · 价格分栏：</strong>期间发生额只对期间发生额；NVDA / AVGO 担保归入存量。</p>
  </div>
  <div class="nb-step is-warn">
    <p class="nb-step-title">② 防缺失数据补零</p>
    <p class="nb-step-text">未单列科目填 0 扭曲对账</p>
    <p class="nb-step-foot" style="color:#145343"><strong>未披露显式标“未知”：</strong>区分“确认为零”与“未单列”，如实暴露产业链统计覆盖率。</p>
  </div>
  <div class="nb-step is-core">
    <p class="nb-step-title">③ 防事后视角穿越</p>
    <p class="nb-step-text">误用后期披露解释早期行情</p>
    <p class="nb-step-foot" style="color:#145343"><strong>严守文件公开披露日：</strong>按财报实际提交日对齐截面，保证历史复盘真实可检验。</p>
  </div>
</div>
</div>
<figcaption>把“未知”和“量纲差异”摆在明处，跨公司对账亮起的警报才代表真实的经济张力而非统计错觉。</figcaption>
</figure>

守住这三道门槛后，研究者才不会被表面平静或虚假红灯误导——只有当买卖双方都真实披露了可比口径、且金额或增速依然对不上账时，才值得顺藤摸瓜深挖背后的库存积压或表外融资。

## 行业读数的三项校准：领跑背离、口径断点与金额加权 {#nb-i02-reading-layer}

在干净的底层报表之上观察行业周期，还需要处理三个常见的统计盲点：同一行业内不同指标的反应时差、公司会计重分类造成的历史断层，以及企业体量悬殊带来的加权扭曲。

<span data-text-versions id="nb-i02-text-reading">一是将同链条指标按**领先、同步与滞后**分层，用新签合同与客户预收款的拐点提前预警滞后交付收入；二是遇到企业重划统计边界（如 Cummins（CMI）调整剩余履约义务口径）或新股低基数（如 CoreWeave（CRWV）上市初期）时切开断点重算；三是跨公司汇总上下游增速时**按美元总金额加权**，避免小基数样本拉偏行业均值<span data-text-detail>（以 2026 年 AI 基础设施对账为例：纳入 Oracle（ORCL）与 CRWV 后，6 家买方合计资本开支 7,115.81 亿美元，对比 2 家芯片卖方相关收入 3,920.73 亿美元；简单等权平均会报出 +44.57 个百分点的虚假撕裂，改按美元总规模加权后，买方 +94.56% 对卖方 +74.14%，增速差收敛至 +20.41 个百分点的正常配套区间）</span>。[^orcl-q1]<sup>，</sup>[^crwv-q2]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure" id="nb-i02-fig-reading" data-ff-views>
<div class="ff-head"><p class="ff-title">跨公司周期校准：领先滞后背离识别与美元规模加权对账</p><div class="ff-switch" role="group" aria-label="切换视角" hidden><button type="button" data-ff-view-choice="monsoon" aria-pressed="true">领先与滞后早期背离</button><button type="button" data-ff-view-choice="weighted" aria-pressed="false">美元金额加权对账</button></div></div>
<div class="nb-fig-stage" data-ff-only="monsoon">
<div class="nb-cols-3">
  <div class="nb-step">
    <p class="nb-step-title">行业指标时序分层</p>
    <ul class="nb-step-list">
      <li class="is-em">领先信号：新签订单／预付款</li>
      <li>同步景气：产能利用率／出货</li>
      <li>滞后确认：完工交付／折旧</li>
    </ul>
    <p class="nb-step-foot" style="color:#8f6033">+ 会计重划处切开断点起算</p>
  </div>
  <div class="nb-step is-warn">
    <p class="nb-step-title">民航与航空制造链</p>
    <ul class="nb-step-list">
      <li>领先：航司客运周转量（RPM）</li>
      <li style="color:#b5483a;font-weight:700">⇅ 需求先变、交付滞后</li>
      <li>滞后：航空装备工业产出</li>
    </ul>
  </div>
  <div class="nb-step is-core">
    <p class="nb-step-title">防务与重型装备链</p>
    <ul class="nb-step-list">
      <li>领先：新签合同与客户订金</li>
      <li style="color:#b5483a;font-weight:700">⇅ 积压厚掩盖新单放缓</li>
      <li>滞后：财政拨付与完工营收</li>
    </ul>
  </div>
</div>
</div>
<div class="nb-fig-stage" data-ff-only="weighted" hidden>
<div class="nb-wf">
  <p class="nb-hbar-hd" style="color:#b5483a">简单等权（易失真 · 6 买方 CapEx vs 卖方收入）</p>
  <div class="nb-wf-row"><span class="nb-wf-lbl">等权 · 买方 CapEx</span><span class="nb-wf-meta"><strong class="is-neg">+110.6%</strong></span><div class="nb-wf-track" aria-hidden="true"><i class="nb-wf-bar" style="--start:0%;--len:92.17%;--bar-c:#b5483a"></i></div></div>
  <div class="nb-wf-row"><span class="nb-wf-lbl">等权 · 卖方收入</span><span class="nb-wf-meta"><strong class="is-warn">+66.0%</strong><span>假警报差 +44.6 pp</span></span><div class="nb-wf-track" aria-hidden="true"><i class="nb-wf-bar" style="--start:0%;--len:55.00%;--bar-c:#c79e6e"></i></div></div>
  <p class="nb-hbar-hd" style="margin-block-start:6px;padding-block-start:8px;border-block-start:1px dashed var(--ff-rule);color:#145343">美元规模加权（真实 · 总金额对账 · 覆盖 55%）</p>
  <div class="nb-wf-row"><span class="nb-wf-lbl">加权 · 买方 CapEx</span><span class="nb-wf-meta"><strong>+94.6%</strong></span><div class="nb-wf-track" aria-hidden="true"><i class="nb-wf-bar" style="--start:0%;--len:78.83%;--bar-c:#145343"></i></div></div>
  <div class="nb-wf-row"><span class="nb-wf-lbl">加权 · 卖方收入</span><span class="nb-wf-meta"><strong>+74.1%</strong><span>真实差约 +20 pp</span></span><div class="nb-wf-track" aria-hidden="true"><i class="nb-wf-bar" style="--start:0%;--len:61.75%;--bar-c:#4e8777"></i></div></div>
  <div class="nb-wf-scale-wrap"><div class="nb-div-scale" aria-hidden="true"><span style="left:0%;transform:none">0%</span><span style="left:33.3%">40%</span><span style="left:66.7%">80%</span><span style="left:100%;transform:translateX(-100%)">120%</span></div></div>
  <p class="nb-step-foot">注：跨公司财年截止月不同且存在 ODM 交付时滞，增速差宜看整数级量级而非两位小数。</p>
</div>
</div>
<figcaption>点击切换时序背离与规模加权视角。剔除小基数等权噪音后，才能把注意力集中到真正紧绷的表外租赁与信用传导上。</figcaption>
</figure>

经过这三项校准，许多表面热闹的假信号便自动退场：既不会在重型设备交付高峰期误以为新需求还在加速，也不会因为一两家小体量新贵翻倍扩产就误判全行业供需失控。

## 全景案例：AI 资本开支链条的三环对账 {#nb-i02-ai-capex-study}

拿历史已经走完的周期先做一次校验，最直观的标尺是 2000 至 2002 年电信设备投资链：**Cisco Systems**（CSCO）与多家网络设备商在行业顶峰一边确认创纪录设备收入，一边通过厂商融资部门向资金链单薄的电信新秀提供购机贷款；等到外部高收益债市场收紧、下游买方现金流断档，CSCO 在 FY2001 第三季度一次性计提 **22.49 亿美元**过剩存货减值，次年营收回落 15.2%（由 22,293 M 降至 18,915 M 美元）。[^csco-10k] 这段已闭环的历史提醒我们：在跨公司对账时，必须额外执行两条剔噪规则——一是**循环融资剔重**（供应商向客户股权注资、提供表外租赁兜底或反租算力形成的闭环收入，应单独扣减再评估终端真实需求）；二是**财年错位与 ODM 渠道时滞警示**（各家公司财年截止月不同，例如 NVDA 止于 1 月、MSFT 止于 6 月、GOOGL 止于 12 月，且芯片常先发给台湾组装厂 ODM 再交付云厂商，因此跨公司同比增速差只看整数级方向与量级，切忌迷信小数点后两位的表面精确）。

带着 CSCO 历史闭环与上述两条剔噪规则，再把四层对账方法放进尚未走完的 2026 年三季报 AI 算力与供电链条做当代压力检验，就能一次看清宏观债市、下游买方与上游卖方三环之间真实的资金紧绷点。

<span data-text-versions id="nb-i02-text-study">我们将全美企业债净发行与信用利差，同六家核心算力买方的现金流及表外租约、六家关键芯片与设备卖方的预收款及表外兜底并排对账，集中定位资金链最紧绷的环节<span data-text-detail>（买方涵盖 Alphabet（GOOGL）、Amazon（AMZN）、Microsoft（MSFT）、Meta Platforms（META）、ORCL 与 CRWV；卖方涵盖 Caterpillar（CAT）、ASML Holding（ASML）、TSMC（TSM）、NVDA、AVGO 与 Dell Technologies（DELL）。同时如实单列公开披露盲区，如非公开存储长协交割价与各州环评积压，不用传闻勉强填数）</span>。[^fed-z1]<sup>，</sup>[^googl-q3]<sup>，</sup>[^cat-q3]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure tex2jax_ignore" id="nb-i02-fig-study">
<div class="ff-head"><p class="ff-title">AI 基础设施资金链三环资金与信用回流图（2026 Q3 压力截面）</p><span class="ff-sub">正向追踪债市资金经买方资本开支与租约流向上游，回流连线标明担保与循环投资如何将下游信用敞口带回卖方</span></div>
<div class="nb-fig-stage">
<div class="nb-ret-wrap">
  <div class="nb-ret-main has-lead">
    <div class="nb-step is-warn">
      <p class="nb-step-title">一环 · 宏观信用</p>
      <ul class="nb-step-list">
        <li>Baa 利差 1.54% · EBP −0.39%（宽松）</li>
        <li>美非金融企业净发债 $3,655 亿</li>
        <li class="is-warn" style="font-weight:700">5 买方净发债 $2,260 亿（61.8%）</li>
        <li style="color:#b5483a">边缘租户债息 ~15%</li>
      </ul>
    </div>
    <span class="nb-arrow-lbl" style="--lbl-c:#8f6033">占净发债 61.8%</span>
    <div class="nb-ret-pair">
      <div class="nb-ret-nodes">
        <div class="nb-step is-core">
          <p class="nb-step-title">二环 · 六家买方</p>
          <ul class="nb-step-list">
            <li>TTM CapEx $7,116 亿 · OCF $7,307 亿（薄缓冲）</li>
            <li style="color:#b5483a;font-weight:700">未起租租赁 $1.34 万亿</li>
            <li>剔除循环融资重算真需求</li>
          </ul>
        </div>
        <span class="nb-arrow-lbl" style="--lbl-c:#145343">芯片/设备订单＋预收</span>
        <div class="nb-step is-core">
          <p class="nb-step-title">三环 · 六家卖方</p>
          <ul class="nb-step-list">
            <li>芯片覆 55%（$3,921 亿）· CAT 积压 $780 亿</li>
            <li class="is-em">预收提前 1–4 季转移</li>
            <li style="color:#b5483a;font-weight:700">表外担保 $1,515 亿</li>
          </ul>
        </div>
      </div>
      <div class="nb-ret-bracket" style="--wire-c:#b5483a" aria-hidden="true"></div>
      <span class="nb-ret-tag" style="--wire-c:#b5483a">↩ 卖方 → 买方：担保／循环投资（卖方承接下游信用风险）</span>
    </div>
  </div>
</div>
</div>
<figcaption>与 2001 年 CSCO 供应商融资历史闭环对照：主干流向上游确认收入，回流线标示的担保与循环投资一旦遇下游融资收缩，就会反向转为表内赔付与存货减值。</figcaption>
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
