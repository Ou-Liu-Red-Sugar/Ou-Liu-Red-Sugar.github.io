# 利润池为什么停在少数卡位

NB-D05 · 上下游分工与利润分配 · 修订于 2026-12-08

2000 至 2001 年电信基础设施投资热潮退去时，网络设备龙头 **Cisco Systems**（CSCO）在 2001 财年第三季度一次性计提了 **22.49 亿美元**过剩存货减值（直接计入销售成本），紧接着 2002 财年营收从 22,293 M 美元回落 15.2% 至 18,915 M 美元。[^csco-10k] 景气高点时，上游设备厂账面毛利丰厚，甚至通过旗下金融部门（Cisco Systems Capital）向高杠杆新兴电信运营商放贷促成设备采购；一旦下游买方外部融资断裂，卖方账上的利润不仅迅速回吐，前期锁定在供应链里的不可撤销采购承诺和融资应收款也一并回流成真实损失。

这一历史闭环揭示了产业链研究的重心：单看一家公司财报很难辨明利润的持久度，须把上下游报表并排对齐。先用一笔 **100 元算力机房小账**建立直觉——假设买方花 100 元新建机房：其中 55 元买独占芯片（卖方拿走 30 元营业利润）、30 元买电力与机柜（卖方拿走 7 元）、15 元交给标准化组装厂（卖方只留 1 元）；若买方还提前打给设备厂 20 元订金（买方现金流出提前、卖方经营现金流 OCF 即前文所称 CFO 提前增厚），同时上游芯片商为了促成交易又替买方担保了 15 元机房租约，账面上的利润、现金流与信用风险便明显分了家。

承接[《客户、产品与收费方式》](https://ou-liu-red-sugar.github.io/zh/notebook/customers-products-pricing/)与[《成本结构与经营杠杆》](https://ou-liu-red-sugar.github.io/zh/notebook/cost-structure-operating-leverage/)，下面以 CSCO 历史周期为镜，再把这套三表追踪框架放进 2026 年三季报截面的 AI 算力扩产链做当代压力检验（下游买方自由现金流转负的融资底线分析留到卷四[《债务、融资与现金低谷》](https://ou-liu-red-sugar.github.io/zh/notebook/debt-financing-cash-troughs/)与卷五[《索取权桥接、Minsky 融资姿态与普通股所得》](https://ou-liu-red-sugar.github.io/zh/notebook/claims-bridge-minsky-posture/)系统展开）。

同一笔基础设施预算流经不同环节，谁能截留超额利润，取决于买方当期有没有第二供应源可切，以及对手扩产要跨过多少工程与交期门槛。标准化程度高的整机组装（L1）如 Wiwynn（6669，台湾）与 Dell Technologies（DELL）虽握有庞大积压订单，却因易替代而利润微薄；相反，卡住软件生态的算力芯片（L2）NVIDIA（NVDA）与 Broadcom（AVGO）、独占极紫外光刻与先进良率的（L4）ASML Holding（ASML）与 TSMC（TSM／2330），以及受制于重型燃机交期的（L5）Caterpillar（CAT）与 Cummins（CMI），则稳稳截留了产业链利润池。

同样在紧缺期录得高利润率的 L3 高带宽存储，持久度却明显偏弱。Micron Technology（MU）与 SK hynix（000660，韩国）峰值营业利润率虽能越过七成，但议价权更多来自阶段性产能错配而非独占工艺（参考 MU FY2026 年报披露的产能爬坡与约 1,340 亿美元剩余履约义务 RPO；一旦高价吸引跨周期资本开支集中落地，存储环节的毛利弹性会比先进光刻与代工更快回吐）。

AI 算力价值链五层卡位：各环节利润率与壁垒来源对照

对比每美元收入截留幅度（注意 CMI 按分部 EBITDA 口径列示，最终盈利质量还须对照资本周转率与 ROIC）

五层价值链营业利润率对照：L1 整机组装 WIWYNN 仅 5.6% 至 7.3%；L5 电力设备 CMI 动力系统 EBITDA 利润率 26.3%、CAT 动力及能源高景气配 780 亿美元积压订单；L4 先进代工与光刻 TSM 营业利润率 50.8%、ASML 具独家 EUV 壁垒；L3 存储器在紧缺周期高峰 MU 达 75%（毛利率 81%）、SK hynix 达 80%；L2 算力芯片 NVDA 与 AVGO 占据核心计算卡位，分别拥有 86.81 倍与 7.34 倍 FCF 覆盖。

**口径说明（金额单位：亿美元）：Wiwynn 取 2025 Q4–2026 Q2 营业利润率区间，CMI 为 2026 前 9 个月动力系统 EBITDA 利润率，TSM 为 FY2025 合并营业利润率，MU 与 SK hynix 反映高带宽存储紧缺期营业利润率峰值，L2 兼受生态主导权与客户自研替代约束。另须注意利润率高低不等同于资本回报优劣：低利润率但高周转轻资产的整机组装仍可实现较高 ROIC，而高利润率代工须匹配巨额资本开支；CMI 动力分部披露为 EBITDA 利润率，扣除折旧后营业利润率略低。**

高利润卡位并非高枕无忧，买方规模集中到一定程度后会主动重构分工边界。当少数云厂商同时吃掉供应链半数以上产能时，自研专用芯片（例如 Alphabet（GOOGL）的 TPU 与 Amazon.com（AMZN）的 Trainium）与多供应商认证便成为压低 L2 算力芯片长期超额租金的杠杆[^googl-10q]；哪怕短期尚未撼动通用芯片生态，只要自研方案具备可验证的单位算力成本优势，上游在续约定价与付款条件上的让步压力就会提前出现。

[^csco-10k]: Cisco Systems, Inc.，[FY2001–FY2002 Form 10-K（SEC EDGAR 档案）](https://www.sec.gov/edgar/browse/?CIK=0000858877)，2001 财年第三季度 22.49 亿美元过剩存货减值、Cisco Systems Capital 供应商融资与不可撤销采购承诺，以及 FY2001（22,293 M 美元）至 FY2002（18,915 M 美元）营收回落 15.2%。

[^googl-10q]: Alphabet Inc.，[2026 年 Q3 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/goog-20260930.htm)，2026-10-29 提交，Note 4（1,305.0 亿美元未起租租赁）、Note 5（219.0 亿美元股权出资承诺）及 MD&A 数据中心、能源设备与 TPU 回购表外兜底披露。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/value-chain-profit-allocation/#nb-d05-margin-pool) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/value-chain-profit-allocation.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/value-chain-profit-allocation.md)

<!-- Generated from published notebook Markdown. -->
