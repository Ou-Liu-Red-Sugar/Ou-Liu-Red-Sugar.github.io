# 上下游分工与利润分配

以 2026 年 AI 资本开支链条为例，拆解产业五层卡位如何分配利润池、客户预付款如何提前 1–4 季转移经营现金流，以及表外担保与厂商融资如何把下游高杠杆信用风险逆向回流到上游资产负债表。

Entry: zh-value-chain-profit-allocation | Node: NB-D05 | Language: zh | Editorial revision: 2026-11-29

## Reference use
This is reference material for the learner's current request. Use the supplied entry to teach the selected concept. Retrieve the relevant original unit when explaining a claim that depends on its assumptions, figures or rules; the reading list is a map for that work, not a prerequisite to the first lesson. Keep facts, supplied examples and inference distinct. Editorial access dates describe the author's work. The empty runtime_reading_log is an optional record field, not a requested response. Author-supplied scope notes below constrain factual use of the material; the learner's request determines the teaching task and first response.

## Author-supplied scope notes (reference only)
<author_scope_notes>
本篇为主线核心篇 NB-D05《上下游分工与利润分配》，承接 NB-D01、NB-D03 与三张报表基础（NB-E02、NB-E03），聚焦跨公司三张报表传导中的结构性分工与风险分配。全篇围绕四个部分展开：一、五层利润池分布：对比 L1 整机组装（WIWYNN 5.6%–7.3% OM）、L2 算力芯片（NVDA/AVGO）、L3 存储器（MU/SK hynix 75%–80% 峰值 OM）、L4 光刻与代工（ASML/TSM 50.8% OM）及 L5 电力设备（CAT/CMI），区分长期工艺壁垒与周期性供需缺口，并指出买方自研（GOOGL TPU、AMZN Trainium）的定价约束。二、客户预付款与合同负债的跨期现金转移：以 CAT（87.06 亿美元预收占 MP&E OCF 约 35%）、ASML（93.0 亿欧元非流动合同负债）、TSM（Note 20c 2,342.3 亿新台币且可协商退回或抵账）、ORCL（153.6 亿美元 Q1 押金及递延占 OCF 66.5%）与 CRWV（96.92 亿美元递延收入）实证说明预收款如何提前 1–4 季拉升卖方 OCF 并在扩产暂停时率先反转。三、表外担保与厂商融资的逆向风险回流：拆解 NVDA 1,085 亿美元担保加 560 亿美元额外承诺、AVGO 约 430 亿美元 SPV 残值兜底、DELL DFS 融资应收款跳升 43.1% 至 204.30 亿美元对 OCF 的拖累（-64.04 亿美元），以及 AMZN 2,988.0 亿美元三级实验室投资与 GOOGL 剔重后 985 亿美元表外兜底。四、三表核查边界与可证伪触发条件：建立现金转换率、合同负债边际变化与表外担保对照净现金的三道核验标准，衔接 NB-D06 的时滞分析与 NB-F04 的索取权桥接。
</author_scope_notes>

## Shared notation and writing conventions
数学期望统一写成 \mathbb{E}，条件期望用 \mathbb{E}[X\mid\mathcal{G}]，需要时注明测度 P 或 Q。保留局部变量的明确定义。金额与数量使用 K=10^3、M=10^6、B=10^9；表格标明币种、量级与期间，变更量级时同步换算数值。主文通常保留不超过三位小数，很小的数值或复算输入保留必要精度；计算使用原始数据。直接解释对象、机制与推理；保留影响结论的假设和事实来源，把编辑流程留在记录中。中文语句使用中文标点，代码、公式和原文引用保留各自格式。基础定义与推导直接讲内容，出处放在紧邻脚注；来源读取、复审和采用范围等编辑经过留在记录中。
[Notation and units](https://ou-liu-red-sugar.github.io/agent/zh/notation.md)

## Required readings and runtime protocol
```json
{
  "required_readings": [
    {
      "source_id": "nb-d05-nvda-10q-q2fy27",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda-20260726.htm"
      },
      "required_unit": {
        "locator": "Commitments and Contingencies 附注及资产负债表流动有价债务证券科目（FY27Q2，截至 2026-07-26）。",
        "scope": "核对 1,085 亿美元表外担保、560 亿美元额外云协议与第三方租赁承诺、2,790 亿美元产能承诺，以及 224.43 亿现金加 341.43 亿流动有价债务证券（合计 565.86 亿美元）。",
        "purpose": "验证算力芯片龙头如何在账面净现金充足的同时背负远超流动储备的下游租赁兜底。"
      },
      "title": "NVIDIA Corporation：FY2027 Q2 Form 10-Q（截至 2026-07-26）",
      "authors": [
        "NVIDIA Corporation"
      ],
      "version": "2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-d05-nvda-8k-202608",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000069/nvda-20260817.htm"
      },
      "required_unit": {
        "locator": "Item 1.01 / 8.01 SB Energy Portsmouth 4.25 GW 租赁担保条款（2026-08-17）。",
        "scope": "核对最高 1,050 亿美元担保上限、FY2029 起租时间及承租方获得投资级信用评级时终止兜底的触发条件。",
        "purpose": "展示上游供应商信用如何直接替下游非投资级 AI 实体做表外增信。"
      },
      "title": "NVIDIA Corporation：2026-08-17 Form 8-K（OpenAI / SB Energy 4.25 GW 租赁担保）",
      "authors": [
        "NVIDIA Corporation"
      ],
      "version": "2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-d05-avgo-8k-202610",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1730168/000119312526434271/d148323d8k.htm"
      },
      "required_unit": {
        "locator": "SPV AI 机柜租赁残值支持安排（2026-10-27）。",
        "scope": "核对约 430 亿美元未折现敞口及未偿租赁余额 72.5% 残值缺口兜底条款。",
        "purpose": "对照两家算力芯片供应商合计约 1,480 亿美元核心租赁残值支持（总担保约 1,515 亿美元）的行业结构。"
      },
      "title": "Broadcom Inc.：2026-10-27 Form 8-K（SPV AI 机柜租赁残值担保）",
      "authors": [
        "Broadcom Inc."
      ],
      "version": "2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-d05-dell-10q-q2fy27",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1571996/000157199626000046/dell-20260731.htm"
      },
      "required_unit": {
        "locator": "Dell Financial Services（DFS）融资应收款附注与合并现金流量表（FY27Q2，截至 2026-07-31）。",
        "scope": "核对 DFS 净融资应收款 6 个月增长 43.1% 至 204.30 亿美元，以及前 6 个月经营现金流拖累 64.04 亿美元（Q2 单季拖累 66.67 亿美元）。",
        "purpose": "区分 OEM 厂商融资下销售型租赁提前确认收入与多年回收现金的跨表撕裂。"
      },
      "title": "Dell Technologies Inc.：FY2027 Q2 Form 10-Q（截至 2026-07-31）",
      "authors": [
        "Dell Technologies Inc."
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
        "locator": "资产负债表客户预付款/合同负债、MP&E 现金流量表及积压订单披露（2026-09-30）。",
        "scope": "核对 87.06 亿美元客户预付款（环比 +19.6%、同比 +96.8%）、前 9 个月流入 40.02 亿美元占 MP&E 经营现金流约 35% 及 780 亿美元积压订单。",
        "purpose": "验证电力设备卖方如何在 GAAP 营收确认之前提前 1–3 季把客户预付款兑现为经营现金流。"
      },
      "title": "Caterpillar Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）",
      "authors": [
        "Caterpillar Inc."
      ],
      "version": "2026-11-04 提交（截至 2026-09-30）；2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-d05-asml-6k-q326",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/937966/000162828026065813/financial_statementsxusx.htm"
      },
      "required_unit": {
        "locator": "US GAAP 资产负债表非流动合同负债与现金流量表（2026-09-27）。",
        "scope": "核对 93.0 亿欧元非流动合同负债、Q3 单季跳升 57.3 亿欧元以及营运资金占 Q3 经营现金流 59.4% 的比重。",
        "purpose": "展示极长交期光刻设备的客户预收款对卖方当期现金流的放大效应。"
      },
      "title": "ASML Holding N.V.：2026 年 Q3 Form 6-K（US GAAP 合并财务报表）",
      "authors": [
        "ASML Holding N.V."
      ],
      "version": "2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-d05-tsmc-6k-q226",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1046179/000104617926000541/a2026q2consolidatedreport-.htm"
      },
      "required_unit": {
        "locator": "Note 20c Temporary Receipts from Customers（2026-06-30）。",
        "scope": "核对 2,342.3 亿新台币客户产能预付款（流动 1,418.5 亿加非流动 923.7 亿）及经双方同意可退回或抵扣应收账款的合约条款。",
        "purpose": "防止把附带可退回／抵扣条款的客户预付款误判为无条件永久沉淀现金。"
      },
      "title": "Taiwan Semiconductor Manufacturing Company Limited：2026 年 Q2 Form 6-K（合并财报与附注 20c）",
      "authors": [
        "Taiwan Semiconductor Manufacturing Company Limited"
      ],
      "version": "2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-m3-googl-10q-26q3",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/goog-20260930.htm"
      },
      "required_unit": {
        "locator": "Note 4 未起租租赁、Note 5 股权出资承诺与 MD&A 信用衍生品及设备担保（2026-09-30）。",
        "scope": "核对剔重后的 985 亿美元非重叠表外兜底（757 亿数据中心兜底加 162 亿能源设备担保加 66 亿 TPU 回购担保），并区分 1,305.0 亿未起租租赁与 219.0 亿股权出资承诺。",
        "purpose": "演练跨附注剔重核对方法，避免把已并入 MD&A 总额的子项重复计算。"
      },
      "title": "Alphabet Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）",
      "authors": [
        "Alphabet Inc."
      ],
      "version": "2026-10-29 提交（截至 2026-09-30）；2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-m3-amzn-10q-26q3",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm"
      },
      "required_unit": {
        "locator": "权益投资与 AWS 剩余履约义务附注（2026-09-30）。",
        "scope": "核对 2,988.0 亿美元三级流动性 AI 实验室投资与 5,780 亿美元 AWS RPO 之间的双向承诺闭环。",
        "purpose": "识别买方同时充当下游 AI 实验室融资方时形成的账面收入与未实现估值闭环。"
      },
      "title": "Amazon.com, Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）",
      "authors": [
        "Amazon.com, Inc."
      ],
      "version": "2026-10-30 提交（截至 2026-09-30）；2026-11-28 核对 SEC EDGAR"
    }
  ],
  "runtime_reading_log": [],
  "optional_readings": [],
  "export_mode": "public"
}
```

## Supplied entry
<link rel="stylesheet" href="/notebook/flow-figures.css?v=20261202a">
<script src="/notebook/flow-figures.js?v=20261012-6" defer></script>

2000 至 2001 年电信基础设施投资热潮退去时，网络设备龙头 **Cisco Systems**（CSCO）在 2001 财年第三季度一次性计提了 **22.49 亿美元**过剩存货减值（直接计入销售成本），紧接着 2002 财年营收从 22,293 M 美元回落 15.2% 至 18,915 M 美元。[^csco-10k] 景气高点时，上游设备厂账面毛利丰厚，甚至通过旗下金融部门（Cisco Systems Capital）向高杠杆新兴电信运营商放贷促成设备采购；一旦下游买方外部融资断裂，卖方账上的利润不仅迅速回吐，前期锁定在供应链里的不可撤销采购承诺和融资应收款也一并回流成真实损失。

这一历史闭环揭示了产业链研究的重心：单看一家公司财报很难辨明利润的持久度，必须把上下游报表并排对齐。先用一笔 **100 元算力机房小账**建立直觉——假设买方花 100 元新建机房：其中 55 元买独占芯片（卖方拿走 30 元营业利润）、30 元买电力与机柜（卖方拿走 7 元）、15 元交给标准化组装厂（卖方只留 1 元）；若买方还提前打给设备厂 20 元订金（买方现金流出提前、卖方经营现金流 OCF 即前文所称 CFO 提前增厚），同时上游芯片商为了促成交易又替买方担保了 15 元机房租约，账面上的利润、现金流与信用风险便彻底分了家。

承接[《客户、产品与收费方式》](/zh/notebook/customers-products-pricing/)与[《成本结构与经营杠杆》](/zh/notebook/cost-structure-operating-leverage/)，下面以 CSCO 历史周期为镜，再把这套三表追踪框架放进 2026 年三季报截面的 AI 算力扩产链做当代压力检验（下游买方自由现金流转负的融资底线分析留到卷四[《债务、融资与现金低谷》](/zh/notebook/debt-financing-cash-troughs/)与卷五[《索取权桥接、Minsky 融资姿态与普通股所得》](/zh/notebook/claims-bridge-minsky-posture/)系统展开）。

## 利润池为什么停在少数卡位 {#nb-d05-margin-pool}

同一笔基础设施预算流经不同环节，谁能截留超额利润，取决于买方当期有没有第二供应源可切，以及对手扩产要跨过多少工程与交期门槛。标准化程度高的整机组装（L1）如 Wiwynn（6669，台湾）与 Dell Technologies（DELL）虽握有庞大积压订单，却因易替代而利润微薄；相反，卡住软件生态的算力芯片（L2）NVIDIA（NVDA）与 Broadcom（AVGO）、独占极紫外光刻与先进良率的（L4）ASML Holding（ASML）与 TSMC（TSM／2330），以及受制于重型燃机交期的（L5）Caterpillar（CAT）与 Cummins（CMI），则稳稳截留了产业链利润池。

<span data-text-versions id="nb-d05-text-pool">同样在紧缺期录得高利润率的 L3 高带宽存储，持久度却明显偏弱。Micron Technology（MU）与 SK hynix（000660，韩国）峰值营业利润率虽能越过七成，但议价权更多来自阶段性产能错配而非独占工艺<span data-text-detail>（参考 MU FY2026 年报披露的产能爬坡与约 1,340 亿美元剩余履约义务 RPO；一旦高价吸引跨周期资本开支集中落地，存储环节的毛利弹性会比先进光刻与代工更快回吐）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure" id="nb-d05-chain-bars-fig">
<div class="ff-head"><p class="ff-title">AI 算力价值链五层卡位：各环节利润率与壁垒来源对照</p><span class="ff-sub">对比每美元收入截留幅度（注意 CMI 按分部 EBITDA 口径列示，最终盈利质量还须对照资本周转率与 ROIC）</span></div>
<div class="ff-bars business-exchange" aria-label="五层价值链营业利润率对照：L1 整机组装 WIWYNN 仅 5.6% 至 7.3%；L5 电力设备 CMI 动力系统 EBITDA 利润率 26.3%、CAT 动力及能源高景气配 780 亿美元积压订单；L4 先进代工与光刻 TSM 营业利润率 50.8%、ASML 具独家 EUV 壁垒；L3 存储器在紧缺周期高峰 MU 达 75%（毛利率 81%）、SK hynix 达 80%；L2 算力芯片 NVDA 与 AVGO 占据核心计算卡位，分别拥有 86.81 倍与 7.34 倍 FCF 覆盖。">
<span class="fb-name">L1 整机组装<small>6669 · DELL 承压</small></span><span class="fb-bar"><i style="--w:9%;--c:#a8743f"></i></span><span class="fb-val">5.6%–7.3%</span>
<span class="fb-name">L5 电力设备<small>CMI 动力 EBITDA 口径 · CAT 积压</small></span><span class="fb-bar"><i style="--w:33%;--c:#6b9f8c;opacity:0.78"></i></span><span class="fb-val">26.3% (EBITDA)</span>
<span class="fb-name">L4 光刻代工<small>TSM · ASML 工艺独占</small></span><span class="fb-bar"><i style="--w:64%"></i></span><span class="fb-val">50.8%</span>
<span class="fb-name">L3 高带宽存储<small>MU · 000660 峰值</small></span><span class="fb-bar"><i style="--w:94%;--c:#8f6033"></i></span><span class="fb-val">75%–80%</span>
<span class="fb-name">L2 算力芯片<small>NVDA · AVGO 生态锁定</small></span><span class="fb-bar"><span class="fb-badge">生态壁垒 · 利润率居链首</span></span><span class="fb-val">软硬锁定</span>
</div>
<figcaption>口径说明（金额单位：亿美元）：Wiwynn 取 2025 Q4–2026 Q2 营业利润率区间，CMI 为 2026 前 9 个月动力系统 EBITDA 利润率，TSM 为 FY2025 合并营业利润率，MU 与 SK hynix 反映高带宽存储紧缺期营业利润率峰值，L2 兼受生态主导权与客户自研替代约束。另须注意利润率高低不等同于资本回报优劣：低利润率但高周转轻资产的整机组装仍可实现较高 ROIC，而高利润率代工须匹配巨额资本开支；CMI 动力分部披露为 EBITDA 利润率，扣除折旧后营业利润率略低。</figcaption>
</figure>

高利润卡位并非高枕无忧，买方规模集中到一定程度后会主动重构分工边界。当少数云厂商同时吃掉供应链半数以上产能时，自研专用芯片（例如 Alphabet（GOOGL）的 TPU 与 AMZN 的 Trainium）与多供应商认证便成为压低 L2 算力芯片长期超额租金的杠杆[^googl-10q]；哪怕短期尚未撼动通用芯片生态，只要自研方案具备可验证的单位算力成本优势，上游在续约定价与付款条件上的让步压力就会提前出现。

## 预收款与合同负债：现金流怎样提前 1–4 季转移 {#nb-d05-advances-ocf}

在紧缺周期里，上下游之间最先出现时间差的往往是双方现金流量表，而非当期利润表。当下游买方为了抢占晶圆片源、光刻机排期、燃气轮机或云算力机位而支付大额订金时，这笔现金离开买方的资本开支或营运资金，同步进入卖方的经营现金流（OCF），形成负债端的**客户预付款**或**合同负债**[^e02-wc]。

这组跨公司分录制造了一个常见错觉：卖方现金流增速大幅跑赢收入增速，看似盈利质量极佳，实则只是把未来 1–4 个季度（重型电力设备甚至长达 4–8 个季度）才会确认的 GAAP 收入提前搬进了当期 OCF。一旦下游买方放缓或暂停扩产，新增预付款瞬间归零甚至转为净消耗，卖方经营现金流的拐点会整整比收入见顶早一到四个季度爆发，先前堆高的预收池在交付履约阶段反而不再产生增量现金。

<figure class="flow-figure" id="nb-d05-advances-tabs-fig" data-ff-views>
<div class="ff-head"><p class="ff-title">跨公司三表传导：卖方客户预付款怎样提前推高当期 OCF</p><div class="ff-switch" role="group" aria-label="切换公司案例" hidden><button type="button" data-ff-view-choice="cat" aria-pressed="true">CAT · 电力预收</button><button type="button" data-ff-view-choice="asml" aria-pressed="false">ASML · 合同负债</button><button type="button" data-ff-view-choice="tsm" aria-pressed="false">TSM · 附注 20c</button><button type="button" data-ff-view-choice="orcl" aria-pressed="false">ORCL · CRWV 押金</button></div></div>
<div class="rel-svg-wrap business-exchange" data-ff-only="cat">
<svg viewBox="0 0 720 190" role="img" aria-label="CAT 客户预付款传导：截至 2026-09-30 客户预付款与合同负债达 87.06 亿美元（环比 +19.6%、同比 +96.8%），前 9 个月净流入 40.02 亿美元，贡献制造业务 MP&amp;E 经营现金流 115.34 亿美元的约 35%（合并口径约 38%），与云厂商资本开支呈 3 季滞后正相关（r=0.61）。" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="d05-cat-a" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#a8743f"/></marker><marker id="d05-cat-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker></defs>
  <rect x="18" y="36" width="192" height="112" rx="10" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="114" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#8f6033">1. 买方排产锁机位</text>
  <text x="114" y="96" text-anchor="middle" font-size="16.5" font-weight="700" fill="#22392f">+40.02 亿美元</text>
  <text x="114" y="124" text-anchor="middle" font-size="11.5" fill="#5e6d65">9 个月预付款净流入</text>
  <line x1="210" y1="92" x2="254" y2="92" stroke="#a8743f" stroke-width="2" marker-end="url(#d05-cat-a)"/>
  <rect x="260" y="36" width="200" height="112" rx="10" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.4"/>
  <text x="360" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">2. 资产负债表预收池</text>
  <text x="360" y="96" text-anchor="middle" font-size="16.5" font-weight="700" fill="#23695a">87.06 亿美元</text>
  <text x="360" y="124" text-anchor="middle" font-size="11.5" fill="#5e6d65">同比 +96.8% · 环比 +19.6%</text>
  <line x1="460" y1="92" x2="504" y2="92" stroke="#23695a" stroke-width="2" marker-end="url(#d05-cat-g)"/>
  <rect x="510" y="36" width="192" height="112" rx="10" fill="#23695a"/>
  <text x="606" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#e5efe9">3. 当期 OCF 提前兑现</text>
  <text x="606" y="96" text-anchor="middle" font-size="16.5" font-weight="700" fill="#ffffff">占 MP&amp;E OCF ~35%</text>
  <text x="606" y="124" text-anchor="middle" font-size="11.5" fill="#d7e8df">滞后云 CapEx 3 季 r=0.61</text>
</svg>
</div>
<div class="rel-svg-wrap business-exchange" data-ff-only="asml" hidden>
<svg viewBox="0 0 720 190" role="img" aria-label="ASML 合同负债传导：截至 2026-09-27 非流动合同负债升至 93.0 亿欧元，仅 Q3 单季即跳升 57.3 亿欧元，营运资金流入占 Q3 经营现金流的 59.4%，推动 Q3 TTM 自由现金流覆盖率从 FY25 20-F 的 6.16 倍跃升至 11.42 倍。" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="d05-asml-a" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#a8743f"/></marker><marker id="d05-asml-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker></defs>
  <rect x="18" y="36" width="192" height="112" rx="10" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="114" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#8f6033">1. Q3 单季大额订金</text>
  <text x="114" y="96" text-anchor="middle" font-size="16.5" font-weight="700" fill="#22392f">+57.3 亿欧元</text>
  <text x="114" y="124" text-anchor="middle" font-size="11.5" fill="#5e6d65">光刻设备交期 4–6 季</text>
  <line x1="210" y1="92" x2="254" y2="92" stroke="#a8743f" stroke-width="2" marker-end="url(#d05-asml-a)"/>
  <rect x="260" y="36" width="200" height="112" rx="10" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.4"/>
  <text x="360" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">2. 非流动合同负债</text>
  <text x="360" y="96" text-anchor="middle" font-size="16.5" font-weight="700" fill="#23695a">93.0 亿欧元</text>
  <text x="360" y="124" text-anchor="middle" font-size="11.5" fill="#5e6d65">远期装机前暂不入利润表</text>
  <line x1="460" y1="92" x2="504" y2="92" stroke="#23695a" stroke-width="2" marker-end="url(#d05-asml-g)"/>
  <rect x="510" y="36" width="192" height="112" rx="10" fill="#23695a"/>
  <text x="606" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#e5efe9">3. 营运资金撑起 OCF</text>
  <text x="606" y="96" text-anchor="middle" font-size="16.5" font-weight="700" fill="#ffffff">占 Q3 OCF 59.4%</text>
  <text x="606" y="124" text-anchor="middle" font-size="11.5" fill="#d7e8df">TTM FCF 覆盖升至 11.42×</text>
</svg>
</div>
<div class="rel-svg-wrap business-exchange" data-ff-only="tsm" hidden>
<svg viewBox="0 0 720 190" role="img" aria-label="TSM Note 20c 客户预付款：截至 2026-06-30 客户产能预付款合计 2,342.3 亿新台币，其中流动部分 1,418.5 亿、非流动部分 923.7 亿（上半年非流动部分较 433.0 亿翻倍以上），且附注明文规定经双方同意可退回或抵扣应收账款。" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="d05-tsm-a" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#a8743f"/></marker><marker id="d05-tsm-r" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#b5483a"/></marker></defs>
  <rect x="18" y="36" width="192" height="112" rx="10" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="114" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#8f6033">1. 流动＋非流动预收</text>
  <text x="114" y="96" text-anchor="middle" font-size="16.5" font-weight="700" fill="#22392f">2,342.3 亿新台币</text>
  <text x="114" y="124" text-anchor="middle" font-size="10.5" fill="#5e6d65">流动 1,418.5 ＋ 长期 923.7 亿</text>
  <line x1="210" y1="92" x2="254" y2="92" stroke="#a8743f" stroke-width="2" marker-end="url(#d05-tsm-a)"/>
  <rect x="260" y="36" width="200" height="112" rx="10" fill="#fbfbf6" stroke="#cfd6ce" stroke-width="1.4"/>
  <text x="360" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#22392f">2. 非流动项半年翻倍</text>
  <text x="360" y="96" text-anchor="middle" font-size="16.5" font-weight="700" fill="#23695a">433.0 亿 → 923.7 亿</text>
  <text x="360" y="124" text-anchor="middle" font-size="11.5" fill="#5e6d65">提前锁定未来晶圆代工产能</text>
  <line x1="460" y1="92" x2="504" y2="92" stroke="#b5483a" stroke-width="2" marker-end="url(#d05-tsm-r)"/>
  <rect x="510" y="36" width="192" height="112" rx="10" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.4"/>
  <text x="606" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#b5483a">3. Note 20c 合约边界</text>
  <text x="606" y="96" text-anchor="middle" font-size="15.5" font-weight="700" fill="#b5483a">可协商退款或抵账</text>
  <text x="606" y="124" text-anchor="middle" font-size="11.5" fill="#5e6d65">并非无条件永久现金沉淀</text>
</svg>
</div>
<div class="rel-svg-wrap business-exchange" data-ff-only="orcl" hidden>
<svg viewBox="0 0 720 190" role="img" aria-label="ORCL 与 CRWV 客户押金及递延收入：ORCL 过去 12 个月客户押金流入 160.0 亿美元，FY27 Q1 单季连同递延收入净流入 153.6 亿美元，占 Q1 经营现金流 231.0 亿美元的 66.5%；CRWV 期末递延收入 96.92 亿美元，过去 12 个月净流入 47.96 亿美元，占 TTM 经营现金流 69.1 亿美元的 69.4%。" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="d05-orcl-a" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#a8743f"/></marker></defs>
  <rect x="20" y="24" width="324" height="142" rx="10" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="182" y="54" text-anchor="middle" font-size="14" font-weight="700" fill="#8f6033">ORCL（算力租赁卖方视角）</text>
  <text x="182" y="88" text-anchor="middle" font-size="16" font-weight="700" fill="#22392f">Q1 押金及递延 +153.6 亿美元</text>
  <text x="182" y="116" text-anchor="middle" font-size="12.5" fill="#3c4c44">占 Q1 OCF 231.0 亿美元的 66.5%</text>
  <text x="182" y="142" text-anchor="middle" font-size="11.5" fill="#b5483a">剔除后基础 OCF 仅 77.4 亿美元</text>
  <rect x="376" y="24" width="324" height="142" rx="10" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.4"/>
  <text x="538" y="54" text-anchor="middle" font-size="14" font-weight="700" fill="#b5483a">CRWV（算力租赁卖方视角）</text>
  <text x="538" y="88" text-anchor="middle" font-size="16" font-weight="700" fill="#22392f">TTM 递延流入 +47.96 亿美元</text>
  <text x="538" y="116" text-anchor="middle" font-size="12.5" fill="#3c4c44">占 TTM OCF 69.1 亿美元的 69.4%</text>
  <text x="538" y="142" text-anchor="middle" font-size="11.5" fill="#b5483a">期末递延总额达 96.92 亿美元</text>
</svg>
</div>
<figcaption>口径说明：CAT 取 2026 Q3 10-Q，ASML 取 2026 Q3 6-K，TSM 取 2026 Q2 6-K 附注 20c，ORCL 与 CRWV 分别取 FY27 Q1 及 Q2 2026 10-Q；当下游扩产停步时，正流入会率先熄火。</figcaption>
</figure>

<span data-text-versions id="nb-d05-text-note20c">核对预收款现金含量时，不能只看现金流量表那一行的增额，还要翻进附注核查退还条款与对手方质量。TSM 2026 年二季报附注 20c 约定，客户预付款经双方同意可退回或抵扣应收账款[^tsm-6k]；云租赁侧的 ORCL 押金与 CRWV 递延收入已占当期 OCF 三分之二以上[^orcl-10q]<sup>，</sup>[^crwv-10q]，将其视作内生盈利会高估偿债能力<span data-text-detail>（在 XBRL 现金流量标签中，ORCL 把客户押金单列为 `ProceedsFromDepositsFromCustomers`，过去 12 个月达 160.0 亿美元；测算买方资金跑道时要把这笔依赖续约流水的押金与内生 OCF 剥离开，避免重复计入长期偿债来源）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 表外担保与厂商融资：下游资金风险怎样逆向回流 {#nb-d05-guarantees-vendor}

比预付款时间错位更隐蔽的，是信用风险的逆向传导。常规理解里，上游卖方卖出高毛利芯片或设备后风险即告结束，下游买方背着负自由现金流去外部市场举债即可。但 CSCO 在 2001 年已经给出反例：当供应商为了维持订单增速亲自向高杠杆客户放贷或担保时，卖方实际上是在替自己兜底应收款。但当算力基础设施的单体投资额跨越百亿乃至千亿美元、而部分云与模型客户尚未取得投资级信用评级时，项目方与贷方往往拒绝独自承担租赁违约风险，转而要求最上游、资产负债表最干净的芯片供应商签下兜底合约。

这种逆向回流首先走通了两条卖方通道：一是**表外租赁与残值担保**——NVDA 与 AVGO 报表正文几乎不见沉重有息债务，却在附注与 Form 8-K 合计签下约 1,515 亿美元表外担保[^nvda-8k]<sup>，</sup>[^avgo-8k]，一旦下游利用率不及预期或非投资级租户违约即转为真实赔付；二是**厂商融资应收款膨胀**——DELL 旗下金融服务部门向买方提供销售型租赁，交货当季照常确认整机收入与利润，现金却被锁进多年分期应收款并直接拖累当期 OCF[^dell-10q]。

<figure class="flow-figure" id="nb-d05-credit-boomerang-fig" data-ff-views>
<div class="ff-head"><p class="ff-title">信用风险回流双通道：表外租赁兜底与厂商融资／闭环投资</p><div class="ff-switch" role="group" aria-label="切换回流通道" hidden><button type="button" data-ff-view-choice="guarantees" aria-pressed="true">算力芯片表外兜底</button><button type="button" data-ff-view-choice="vendor-loop" aria-pressed="false">OEM 融资与闭环投资</button></div></div>
<div class="rel-svg-wrap business-exchange" data-ff-only="guarantees">
<svg viewBox="0 0 720 205" role="img" aria-label="算力芯片表外担保回流：NVDA 账面现金及流动有价债务证券 565.86 亿美元（净现金 +232.20 亿美元），但表外担保达 1,085 亿美元（含 SB Energy Portsmouth OpenAI 4.25 GW 1,050 亿美元上限及 35 亿美元 AI 云担保），另加 560 亿美元额外云协议与第三方租赁承诺；AVGO 提供约 430 亿美元 SPV AI 机柜 72.5% 残值兜底，且单一分销商占 50%、前五大终端占 55%；两家核心租赁残值兜底合计约 1,480 亿美元（总担保约 1,515 亿美元）。" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="d05-g-r" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#b5483a"/></marker><marker id="d05-g-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker></defs>
  <rect x="18" y="22" width="212" height="162" rx="10" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.4"/>
  <text x="124" y="48" text-anchor="middle" font-size="13.5" font-weight="700" fill="#23695a">NVDA 表内流动性</text>
  <text x="124" y="78" text-anchor="middle" font-size="16" font-weight="700" fill="#22392f">565.86 亿美元</text>
  <text x="124" y="100" text-anchor="middle" font-size="10.5" fill="#5e6d65">现金 224.4 亿 ＋ 有价债 341.4 亿</text>
  <text x="124" y="124" text-anchor="middle" font-size="12" font-weight="600" fill="#23695a">净现金 ＋232.20 亿美元</text>
  <text x="124" y="148" text-anchor="middle" font-size="11" fill="#5e6d65">另有供应产能承诺 2,790 亿</text>
  <text x="124" y="168" text-anchor="middle" font-size="11" fill="#5e6d65">及额外云租承诺 560 亿</text>
  <path d="M230 82 L278 82" fill="none" stroke="#23695a" stroke-width="2" marker-end="url(#d05-g-g)"/>
  <text x="254" y="72" text-anchor="middle" font-size="11" fill="#23695a">供货</text>
  <path d="M278 124 L230 124" fill="none" stroke="#b5483a" stroke-width="2" marker-end="url(#d05-g-r)"/>
  <text x="254" y="142" text-anchor="middle" font-size="11" fill="#b5483a">回流</text>
  <rect x="284" y="22" width="202" height="162" rx="10" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.4"/>
  <text x="385" y="48" text-anchor="middle" font-size="13.5" font-weight="700" fill="#b5483a">表外兜底合计 ~1,515 亿</text>
  <text x="385" y="78" text-anchor="middle" font-size="15.5" font-weight="700" fill="#b5483a">NVDA 1,085 亿美元</text>
  <text x="385" y="100" text-anchor="middle" font-size="10.5" fill="#5e6d65">1,050 亿 Portsmouth ＋ 35 亿云租</text>
  <text x="385" y="128" text-anchor="middle" font-size="15.5" font-weight="700" fill="#b5483a">AVGO 约 430 亿美元</text>
  <text x="385" y="150" text-anchor="middle" font-size="11.5" fill="#5e6d65">SPV AI 机柜 72.5% 残值缺口支持</text>
  <text x="385" y="170" text-anchor="middle" font-size="11" fill="#8f6033">非投资级前担保持续生效</text>
  <path d="M528 103 L486 103" fill="none" stroke="#b5483a" stroke-width="2" marker-end="url(#d05-g-r)"/>
  <rect x="532" y="22" width="170" height="162" rx="10" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="617" y="48" text-anchor="middle" font-size="13.5" font-weight="700" fill="#8f6033">下游风险源</text>
  <text x="617" y="80" text-anchor="middle" font-size="12.5" font-weight="600" fill="#22392f">OpenAI / 非 IG 租户</text>
  <text x="617" y="104" text-anchor="middle" font-size="11.5" fill="#5e6d65">2028+ 起租租金义务</text>
  <text x="617" y="132" text-anchor="middle" font-size="12.5" font-weight="600" fill="#22392f">AVGO 客户集中度</text>
  <text x="617" y="154" text-anchor="middle" font-size="11.5" fill="#5e6d65">单分销 50% · 前五 55%</text>
  <text x="617" y="172" text-anchor="middle" font-size="11" fill="#b5483a">违约即触发上游赔付</text>
</svg>
</div>
<div class="rel-svg-wrap business-exchange" data-ff-only="vendor-loop" hidden>
<svg viewBox="0 0 720 205" role="img" aria-label="OEM 厂商融资与买方闭环投资：DELL 旗下 DFS 净融资应收款 6 个月跳升 43.1% 至 204.30 亿美元，拖累 6 个月 OCF 64.04 亿美元（Q2 单季拖累 66.67 亿美元）；AMZN 账面 2,988.0 亿美元三级流动性 AI 实验室投资对应 5,780 亿美元 AWS RPO；GOOGL 剔重后非重叠表外兜底合计 985 亿美元（757 亿美元数据中心兜底加 162 亿美元能源设备担保加 66 亿美元 TPU 回购担保），独立于 1,305.0 亿美元未起租租赁与 219.0 亿美元股权承诺。" xmlns="http://www.w3.org/2000/svg">
  <rect x="18" y="22" width="214" height="162" rx="10" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.4"/>
  <text x="125" y="48" text-anchor="middle" font-size="13.5" font-weight="700" fill="#b5483a">DELL：厂商融资抽血</text>
  <text x="125" y="78" text-anchor="middle" font-size="15.5" font-weight="700" fill="#22392f">DFS 应收 204.30 亿</text>
  <text x="125" y="100" text-anchor="middle" font-size="11.5" fill="#5e6d65">6 个月增速 +43.1%</text>
  <text x="125" y="128" text-anchor="middle" font-size="15" font-weight="700" fill="#b5483a">6M OCF 拖累 −64.04 亿</text>
  <text x="125" y="152" text-anchor="middle" font-size="11.5" fill="#5e6d65">Q2 单季拖累 −66.67 亿美元</text>
  <text x="125" y="170" text-anchor="middle" font-size="11" fill="#8f6033">利润前置 · 现金跨年回收</text>
  <rect x="252" y="22" width="216" height="162" rx="10" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="360" y="48" text-anchor="middle" font-size="13.5" font-weight="700" fill="#8f6033">AMZN：实验室投资闭环</text>
  <text x="360" y="78" text-anchor="middle" font-size="15.5" font-weight="700" fill="#22392f">L3 投资 2,988.0 亿</text>
  <text x="360" y="100" text-anchor="middle" font-size="11.5" fill="#5e6d65">Anthropic ＋ OpenAI 权益债</text>
  <text x="360" y="128" text-anchor="middle" font-size="15" font-weight="700" fill="#23695a">AWS RPO 5,780 亿美元</text>
  <text x="360" y="152" text-anchor="middle" font-size="11.5" fill="#5e6d65">两家多年云承诺逾 2,000 亿</text>
  <text x="360" y="170" text-anchor="middle" font-size="11" fill="#8f6033">投资方与卖方主体重合</text>
  <rect x="488" y="22" width="214" height="162" rx="10" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.4"/>
  <text x="595" y="48" text-anchor="middle" font-size="13.5" font-weight="700" fill="#23695a">GOOGL：非重叠兜底</text>
  <text x="595" y="78" text-anchor="middle" font-size="15.5" font-weight="700" fill="#22392f">表外担保 985 亿美元</text>
  <text x="595" y="100" text-anchor="middle" font-size="11.5" fill="#5e6d65">DC 757 亿 ＋ 能源 162 亿</text>
  <text x="595" y="124" text-anchor="middle" font-size="11.5" fill="#5e6d65">＋ TPU 回购担保 66 亿美元</text>
  <text x="595" y="150" text-anchor="middle" font-size="11.5" fill="#23695a">独立于 1,305 亿未起租租赁</text>
  <text x="595" y="170" text-anchor="middle" font-size="11" fill="#5e6d65">及 219 亿 Note 5 股权承诺</text>
</svg>
</div>
<figcaption>口径说明（金额单位：亿美元）：NVDA 取 FY27 Q2 10-Q 与 2026-08-17 8-K，AVGO 取 2026-10-27 8-K 与 FY26 Q3 10-Q，DELL 取 FY27 Q2 10-Q，AMZN 与 GOOGL 取 2026 Q3 10-Q。</figcaption>
</figure>

第三条通道出现在买方与前沿模型实验室之间：买方以股权或可转债注资大模型公司，再签回多年云算力采购合约，形成投资与剩余履约义务（RPO）相互支撑的闭环[^amzn-10q]。即便是表内稳健的云厂商，也会通过信用衍生品与回购条款把部分电力和芯片风险留在表外；这些或有负债在企业索取权桥接与 Minsky 分级中的扣除方式，会在[《索取权桥接、Minsky 融资姿态与普通股所得》](/zh/notebook/claims-bridge-minsky-posture/)进一步展开。

<span data-text-versions id="nb-d05-text-nvdacash">对比表外担保与表内流动性时，容易在两个财报口径上失手。一是 XBRL 标签变更：NVDA 自 2025 年 10 月停用旧有价证券标签后，若只读现金及等价物会漏计流动有价债务证券[^nvda-10q]；二是附注跨表重复加总，例如把已包含子项的 MD&A 汇总金额与明细项再加一遍<span data-text-detail>（以 NVDA 为例，FY27 Q2 现金及等价物 224.43 亿美元加流动有价债务证券 `DebtSecuritiesCurrent` 341.43 亿美元合计 565.86 亿美元，扣除 333.66 亿美元有息债务后净现金为 +232.20 亿美元，且另持有 427.83 亿美元有价股权投资；而 GOOGL 2026 Q3 MD&A 披露的 228 亿美元能源与硬件担保已包含 66 亿美元 TPU 担保，剔除重复后非重叠表外兜底应为 985 亿美元而非 1,051 亿美元）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 判断边界：区分真壁垒与赊销兜底 {#nb-d05-boundaries}

面对账面高增长、高利润的上游企业，单看当期利润率很容易把预收透支或赊销兜底错当成长期壁垒。要把真实定价权与脆弱增长区分开来，需沿三张财报同步核查现金转换效率、合同负债边际变化率与表外担保敞口：

<figure class="flow-figure" id="nb-d05-boundary-fig">
<div class="ff-head"><p class="ff-title">三道跨表核查边界：区分真实产业壁垒与赊销透支</p><span class="ff-sub">利润表须同时经过现金转换、预收斜率与表外兜底三关核验</span></div>
<div class="rel-svg-wrap business-exchange">
<svg viewBox="0 0 720 170" role="img" aria-label="三道跨表边界核查图：一、现金转换率核查经营现金流与营业利润是否同步，警惕融资应收款大幅膨胀拖累现金；二、合同负债边际斜率追踪新增预收款何时放缓或转负，将当年增量从内生现金流单独剥离；三、表外担保摆在净现金旁边，若对非投资级租户担保远超表内净现金则上下游共享同一条偿债曲线。" xmlns="http://www.w3.org/2000/svg">
  <rect x="14" y="18" width="220" height="134" rx="9" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.4"/>
  <text x="124" y="44" text-anchor="middle" font-size="12.5" font-weight="700" fill="#23695a">边界一 · 现金转换率</text>
  <text x="28" y="72" font-size="11.5" fill="#3c4c44">对照 OCF 与营业利润方向</text>
  <text x="28" y="96" font-size="11" fill="#5e6d65">• 警报：应收或 DFS 融资应收</text>
  <text x="28" y="116" font-size="11" fill="#5e6d65">  增速远超收入并拖垮 OCF</text>
  <text x="28" y="138" font-size="11" font-weight="600" fill="#b5483a">→ 识别放账期换来的账面利润</text>
  <rect x="250" y="18" width="220" height="134" rx="9" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="360" y="44" text-anchor="middle" font-size="12.5" font-weight="700" fill="#8f6033">边界二 · 预收边际斜率</text>
  <text x="264" y="72" font-size="11.5" fill="#3c4c44">拆出合同负债／预付款增量</text>
  <text x="264" y="96" font-size="11" fill="#5e6d65">• 警报：紧缺期预收脉冲熄火</text>
  <text x="264" y="116" font-size="11" fill="#5e6d65">  或附注含可退回／抵账条款</text>
  <text x="264" y="138" font-size="11" font-weight="600" fill="#8f6033">→ 须从内生 FCF 单独剥离估值</text>
  <rect x="486" y="18" width="220" height="134" rx="9" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.4"/>
  <text x="596" y="44" text-anchor="middle" font-size="12.5" font-weight="700" fill="#b5483a">边界三 · 表外信用兜底</text>
  <text x="500" y="72" font-size="11.5" fill="#3c4c44">对照表外担保与表内净现金</text>
  <text x="500" y="96" font-size="11" fill="#5e6d65">• 警报：对非 IG 租户兜底敞口</text>
  <text x="500" y="116" font-size="11" fill="#5e6d65">  高出表内净现金数倍</text>
  <text x="500" y="138" font-size="11" font-weight="600" fill="#b5483a">→ 上下游共享同一偿债曲线</text>
</svg>
</div>
<figcaption>单看毛利率或营业利润率容易误判卡位质量，三道跨表边界把资金占用与或有赔付拉回同一把标尺。</figcaption>
</figure>

<span data-text-versions id="nb-d05-text-boundary">结构性利润池与脆弱赊销之间的分水岭，同样需要预先写明可证伪触发条件：只要下游承租方凭商业化现金流跨过投资级门槛、卖方预收款随新产能落地平滑转化为收入，高利润卡位就属于真实溢价；反之，若关键租户信用恶化触发担保赔付事件，或厂商融资减值损失明显抬头，上游卖方就会遭遇跨周期反噬<span data-text-detail>（在 2026 年样本中，可把 OpenAI 关联实体取得投资级评级从而终止 NVDA 1,050 亿美元担保视为正向证伪条件；负向边界则观察是否出现 Form 8-K 担保触发事件，或 DELL 金融应收款减值损失率突破 2% 且单期超 4.0 亿美元）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

弄清利润、预收现金与信用兜底怎样在上下游企业间横向搬运之后，接下来需要回答时间维度的问题：当买方资本开支突然收手时，不同层级为什么不会在同一季度踩下刹车？这正是下一篇[《需求、库存与产能周期》](/zh/notebook/demand-inventory-capacity-cycles/)以及[《跨公司三表印证与产业链对账》](/zh/notebook/cross-company-three-statements/)要接手追踪的跨期时滞与全景对账。

[^googl-10q]: Alphabet Inc.，[2026 年 Q3 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/goog-20260930.htm)，2026-10-29 提交，Note 4（1,305.0 亿美元未起租租赁）、Note 5（219.0 亿美元股权出资承诺）及 MD&A 数据中心、能源设备与 TPU 回购表外兜底披露。
[^e02-wc]: 营运资金与预收款如何改变当期经营现金流的基础分录机制，见[《收入、回款与营运资本》](/zh/notebook/revenue-collections-working-capital/)；资本开支与自由现金流扣减见[《利润、资本开支与现金》](/zh/notebook/profit-capex-cash/)。
[^tsm-6k]: Taiwan Semiconductor Manufacturing Company Limited，[2026 年 Q2 Form 6-K](https://www.sec.gov/Archives/edgar/data/1046179/000104617926000541/a2026q2consolidatedreport-.htm)，2026-08-14 提交，Note 20c（截至 2026-06-30 客户产能预付款 2,342.3 亿新台币及可协商退回或抵扣应收账款条款）。
[^orcl-10q]: Oracle Corporation，[FY2027 Q1 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1341439/000119312526389274/orcl-20260831.htm)，2026-09-11 提交，现金流量表客户押金流入与未起租租赁披露。
[^crwv-10q]: CoreWeave, Inc.，[2026 年 Q2 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000366/crwv-20260630.htm)，2026-08-12 提交，期末递延收入 96.92 亿美元与经营现金流构成。
[^nvda-8k]: NVIDIA Corporation，[2026-08-17 Form 8-K](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000069/nvda-20260817.htm)，SB Energy Portsmouth 4.25 GW 园区 1,050 亿美元租赁担保及投资级评级终止条款。
[^avgo-8k]: Broadcom Inc.，[2026-10-27 Form 8-K](https://www.sec.gov/Archives/edgar/data/1730168/000119312526434271/d148323d8k.htm)，SPV AI 机柜未偿租赁余额 72.5% 残值缺口兜底（约 430 亿美元敞口）；客户集中度见 [FY2026 Q3 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1730168/000173016826000080/avgo-20260802.htm)。
[^dell-10q]: Dell Technologies Inc.，[FY2027 Q2 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1571996/000157199626000046/dell-20260731.htm)，2026-09-08 提交，DFS 融资应收款增至 204.30 亿美元及对 6 个月、Q2 单季经营现金流的拖累。
[^amzn-10q]: Amazon.com, Inc.，[2026 年 Q3 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm)，2026-10-30 提交，AI 实验室投资余额与 AWS RPO 披露。
[^nvda-10q]: NVIDIA Corporation，[FY2027 Q2 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda-20260726.htm)，2026-08-26 提交，资产负债表有价债务证券及 Commitments and Contingencies 附注。

[^csco-10k]: Cisco Systems, Inc.，[FY2001–FY2002 Form 10-K（SEC EDGAR 档案）](https://www.sec.gov/edgar/browse/?CIK=0000858877)，2001 财年第三季度 22.49 亿美元过剩存货减值、Cisco Systems Capital 供应商融资与不可撤销采购承诺，以及 FY2001（22,293 M 美元）至 FY2002（18,915 M 美元）营收回落 15.2%。


## Sources
- [ASML Holding N.V.：2026 年 Q3 Form 6-K（US GAAP 合并财务报表）](https://www.sec.gov/Archives/edgar/data/937966/000162828026065813/financial_statementsxusx.htm): ASML 2026 年第三季度 Form 6-K（2026-10-14 提交 SEC）：截至 2026-09-27 非流动合同负债增至 93.0 亿欧元（Q3 单季增加 57.3 亿欧元），营运资金流入占 Q3 经营现金流的 59.4%；Q3 TTM 自由现金流对利息及短期债务覆盖率升至 11.42 倍（高于 FY25 20-F 的 6.16 倍）。
- [Broadcom Inc.：FY2026 Q3 Form 10-Q（截至 2026-08-02）](https://www.sec.gov/Archives/edgar/data/1730168/000173016826000080/avgo-20260802.htm): Broadcom 2026 财年第三季度 Form 10-Q（2026-09-10 提交 SEC）：披露单一分销商占比 50%、前五大终端客户占比 55% 的客户集中度，以及 TTM 自由现金流对利息和 12 个月到期债务 7.34 倍的覆盖水平。
- [Broadcom Inc.：2026-10-27 Form 8-K（SPV AI 机柜租赁残值担保）](https://www.sec.gov/Archives/edgar/data/1730168/000119312526434271/d148323d8k.htm): Broadcom 2026-10-27 提交的 Form 8-K：披露与 SPV 相关的约 430 亿美元未折现残值兜底安排，约定客户违约时对 AI 机柜未偿租赁余额 72.5% 以下的残值缺口提供支持，使芯片龙头表外租赁残值兜底合计约 1,480 亿美元（含其他担保总计约 1,515 亿美元）。
- [Dell Technologies Inc.：FY2027 Q2 Form 10-Q（截至 2026-07-31）](https://www.sec.gov/Archives/edgar/data/1571996/000157199626000046/dell-20260731.htm): Dell Technologies 2027 财年第二季度 Form 10-Q（2026-09-08 提交 SEC）：披露 DFS 净融资应收款 6 个月内跳升 43.1% 至 204.30 亿美元（短期 128.05 亿美元、长期 76.25 亿美元），因销售型租赁前置确认收入与利润、现金跨年回收，拖累前 6 个月经营现金流 64.04 亿美元（Q2 单季拖累 66.67 亿美元）。
- [NVIDIA Corporation：FY2027 Q2 Form 10-Q（截至 2026-07-26）](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda-20260726.htm): NVIDIA 2027 财年第二季度 Form 10-Q（2026-08-26 提交 SEC）：披露表外担保合计 1,085 亿美元（含 1,050 亿美元 Portsmouth 担保与 35 亿美元 AI 云租赁担保）、额外云协议与第三方租赁承诺 560 亿美元、供应与产能承诺 2,790 亿美元，以及现金及等价物 224.43 亿美元加流动有价债务证券 341.43 亿美元（合计 565.86 亿美元，净现金 +232.20 亿美元）。
- [NVIDIA Corporation：2026-08-17 Form 8-K（OpenAI / SB Energy 4.25 GW 租赁担保）](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000069/nvda-20260817.htm): NVIDIA 2026-08-17 提交的 Form 8-K：披露为 SB Energy Portsmouth 4.25 GW 园区向 OpenAI 关联主体提供的最高 1,050 亿美元租赁担保（预计 FY2029 起租），约定当承租方取得投资级信用评级时担保终止，展示下游信用风险如何通过表外担保回流算力芯片供应商。
- [Taiwan Semiconductor Manufacturing Company Limited：2026 年 Q2 Form 6-K（合并财报与附注 20c）](https://www.sec.gov/Archives/edgar/data/1046179/000104617926000541/a2026q2consolidatedreport-.htm): TSMC 2026 年第二季度 Form 6-K（2026-08-14 提交 SEC）：Note 20c 披露截至 2026-06-30 客户产能预付款（暂收客户款）达 2,342.3 亿新台币（流动 1,418.5 亿、非流动 923.7 亿，非流动项半年翻倍以上），同时明确写明经双方同意可退回或抵扣应收账款。
- [Micron Technology, Inc.：FY2026 Form 10-K（截至 2026-09-03）](https://www.sec.gov/Archives/edgar/data/723125/000072312526000023/mu-20260903.htm): Micron Technology 2026 财年 Form 10-K（2026-10-09 提交 SEC）：记录 HBM 与存储景气高峰期的高毛利率与扩产承诺，配合约 1,340 亿美元 RPO 及 FY27 超 500 亿美元资本开支计划，说明 L3 存储层在 1–4 季传导时滞下的盈利与资本开支剧烈摆动。
- [Cisco Systems, Inc.：FY2001–FY2002 Form 10-K（SEC EDGAR 档案，CIK 0000858877）](https://www.sec.gov/edgar/browse/?CIK=0000858877): Cisco Systems FY2001（截至 2001-07-28）与 FY2002（截至 2002-07-27）Form 10-K 档案：Q3 FY2001 计入销售成本的 22.49 亿美元过剩存货减值、Cisco Systems Capital 供应商融资与不可撤销采购承诺，以及营收由 22,293 M 美元回落 15.2% 至 18,915 M 美元的历史闭环记录。
- [Amazon.com, Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm): Amazon 2026 年第三季度 Form 10-Q（2026-10-30 提交 SEC）：截至 2026-09-30，现金及有价证券 114,226 M 美元、长期债务面值 180,887 M、融资租赁 17,955 M、融资义务 11,565 M、未归属 RSU 223.3 M 股；披露表外未起租租赁承诺 1,649.2 亿美元、设备与无条件采购承诺 1,596.4 亿美元、TTM 未付 PP&E 变动 +267.8 亿美元，以及 2,988.0 亿美元三级流动性 AI 实验室投资（含 Anthropic 与 OpenAI 优先股及可转债）对应 5,780 亿美元 AWS RPO。
- [Caterpillar Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm): Caterpillar 2026 年第三季度 Form 10-Q（2026-11-04 提交 SEC）：截至 2026-09-30，客户预付款与合同负债升至 8,706 M 美元（环比 +19.6%、同比 +96.8%，前 9 个月净流入 4,002 M 美元占 MP&E 经营现金流 11,534 M 约 35%）；发电板块高景气（Q3 +30%、积压 780 亿美元）与工程机械 Q4 16 亿美元经销商去库形成周期背离；MP&E 制造口径外部净债务 775 M、TTM 经营现金流 16,067 M、CapEx 2,831 M、利息 525 M、一年到期本金 36 M（双口径覆盖 28.64 倍 / 23.59 倍，对照合并 13,035 M 一年到期债务中 99.7% 属 Cat Financial）；质保准备 1,794 M、未执行回购授权 7,192 M 美元，Rail 由 P&E 内部分部重分类至 RI。
- [CoreWeave, Inc.：2026 年 Q2 Form 10-Q（截至 2026-06-30）](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000366/crwv-20260630.htm): CoreWeave 2026 年第二季度 Form 10-Q（2026-08-12 提交 SEC）：截至 2026-06-30，现金及有价证券 5,539 M 美元、总债务 35,551 M 美元、12 个月到期债务 7,513 M 美元（区分追索与非追索部分，对应 XBRL 年报代理口径 6,180 M）、TTM 经营现金流 69.1 亿（含递延收入流入 47.96 亿，占比 69.4%；期末递延收入 96.92 亿美元）、CapEx 205.7 亿、表外未起租租赁 355.0 亿美元（另有 147.0 亿 393 MW 容量上限），以及单季前三大客户集中度（36%、26%、10%）。
- [Alphabet Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/goog-20260930.htm): Alphabet 2026 年第三季度 Form 10-Q（2026-10-29 提交 SEC）：截至 2026-09-30，TTM 经营现金流 1,795.5 亿、CapEx 1,598.0 亿、利息 30.8 亿、资本化利息 11.8 亿、12 个月到期债务 10.2 亿美元；Note 4 披露表外未起租租赁承诺 1,305.0 亿美元，Note 5 披露股权出资承诺 219.0 亿美元，非重叠表外兜底合计 985 亿美元（数据中心 757 亿、能源设备 162 亿及 TPU 回购担保 66 亿美元），并列示 904.0 亿美元权益证券。
- [Oracle Corporation：FY2027 Q1 Form 10-Q（截至 2026-08-31）](https://www.sec.gov/Archives/edgar/data/1341439/000119312526389274/orcl-20260831.htm): Oracle 2027 财年第一季度 Form 10-Q（2026-09-11 提交 SEC）：截至 2026-08-31，TTM 经营现金流 469.4 亿（含 160.0 亿美元客户押金流入）、CapEx 756.6 亿、利息 51.0 亿、12 个月到期债务 76.2 亿美元，扣 CapEx 后覆盖倍数 −2.26 倍（庞氏姿态）；Q1 经营现金流 231.0 亿美元含客户押金及递延收入净流入 153.6 亿美元（66.5%），并披露表外未起租租赁承诺 2,880.0 亿美元（TTM CapEx 的 3.81 倍，FY27Q2 至 FY29 陆续起租）。

## Content relations
```json
[
  {
    "from": "zh-value-chain-profit-allocation",
    "relation": "part_of",
    "to": "topic-D",
    "reason": "主要 topic 归属"
  }
]
```

## Related entries
- [客户、产品与收费方式](https://ou-liu-red-sugar.github.io/zh/notebook/customers-products-pricing/)
- [成本结构与经营杠杆](https://ou-liu-red-sugar.github.io/zh/notebook/cost-structure-operating-leverage/)
- [收入、回款与营运资本](https://ou-liu-red-sugar.github.io/zh/notebook/revenue-collections-working-capital/)
- [利润、资本开支与现金](https://ou-liu-red-sugar.github.io/zh/notebook/profit-capex-cash/)
- [需求、库存与产能周期](https://ou-liu-red-sugar.github.io/zh/notebook/demand-inventory-capacity-cycles/)
- [索取权桥接、Minsky 融资姿态与普通股所得](https://ou-liu-red-sugar.github.io/zh/notebook/claims-bridge-minsky-posture/)
