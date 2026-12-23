# 表外担保与厂商融资：下游资金风险怎样逆向回流

NB-D05 · 上下游分工与利润分配 · 修订于 2026-12-08

比预付款时间错位更隐蔽的，是信用风险的逆向传导。常规理解里，上游卖方卖出高毛利芯片或设备后风险即告结束，下游买方背着负自由现金流去外部市场举债即可。但 CSCO 在 2001 年已经给出反例：当供应商为了维持订单增速亲自向高杠杆客户放贷或担保时，卖方实际上是在替自己兜底应收款。一旦算力基础设施的单体投资额跨越百亿乃至千亿美元、而部分云与模型客户尚未取得投资级信用评级，项目方与融资债权人往往拒绝独自承担租赁违约风险，转而要求最上游、资产负债表最干净的芯片供应商签下兜底合约。

这种逆向回流首先走通了两条卖方通道：一是**表外租赁与残值担保**——NVDA 与 AVGO 报表正文几乎不见沉重有息债务（依 ASC 460，担保方签约初期通常仅按承担担保承诺本身的公允价值［准则称“待命义务”］确认少量表内负债，并视适用范围按 ASC 326-20 预期信用损失或 ASC 450-20 或有赔付同步评估，通常远低于潜在最大赔付额，见[三套账与表外边界](https://ou-liu-red-sugar.github.io/zh/accounting/accounting-boundaries-three-jurisdictions/#ac-01-direction-three-books)），却在附注与 Form 8-K 合计签下约 1,515 亿美元表外担保敞口[^nvda-8k]，[^avgo-8k]，一旦下游利用率不及预期或非投资级（非 IG）租户违约即转为真实赔付；二是**厂商融资应收款膨胀**——DELL 旗下金融服务部门（DFS）向买方提供销售型租赁，交货当季照常确认整机收入与利润，现金却被锁进多年分期应收款并直接拖累当期 OCF[^dell-10q]。

信用风险回流双通道：表外租赁兜底与厂商融资／闭环投资

NVDA 表内流动性

- **565.86 亿美元** （现金 224.4 ＋ 有价债 341.4 亿）
- 净现金 ＋232.20 亿美元
- 供应产能承诺 2,790 亿 · 额外云租承诺 560 亿

        供货

表外兜底合计 ~1,515 亿

- **NVDA 1,085 亿美元：** 1,050 亿 Portsmouth ＋ 35 亿云租
- **AVGO 约 430 亿美元：** 特殊目的载体（SPV）机柜 72.5% 残值缺口支持

非投资级前担保持续生效

      ↩ 信用回流：表外兜底敞口逆向带回上游资产负债表

    违约触发赔付

下游风险源

- **OpenAI / 非 IG 租户：** 2028+ 起租租金义务
- **AVGO 客户集中度：** 单分销 50% · 前五 55%

DELL：厂商融资抽血

- DFS 应收 **204.30 亿** （6 个月 +43.1%）
- 6M OCF 拖累 −64.04 亿（Q2 单季 −66.67 亿）

利润前置 · 现金跨年回收

AMZN：实验室投资闭环

- Level 3 非上市投资 **2,988.0 亿** （Anthropic ＋ OpenAI）
- AWS RPO 5,780 亿（两家云承诺逾 2,000 亿）

投资方与卖方主体重合

GOOGL：非重叠兜底

- 表外担保 **985 亿美元** （DC 757 ＋ 能源 162 ＋ TPU 66 亿）
- 独立于 1,305 亿未起租租赁及 219 亿股权承诺

**口径说明（金额单位：亿美元）：NVDA 取 FY27 Q2 10-Q 与 2026-08-17 8-K，AVGO 取 2026-10-27 8-K 与 FY26 Q3 10-Q，DELL 取 FY27 Q2 10-Q，AMZN 与 GOOGL 取 2026 Q3 10-Q。**

第三条通道出现在买方与前沿模型实验室之间：买方以股权或可转债注资大模型公司，再签回多年云算力采购合约，形成投资与剩余履约义务（RPO）相互支撑的闭环[^amzn-10q]。即便是表内稳健的云厂商，也会通过信用衍生品与回购条款把部分电力和芯片风险留在表外；这些或有负债在企业索取权桥接与 Minsky 分级中的扣除方式，会在[《索取权桥接、Minsky 融资姿态与普通股所得》](https://ou-liu-red-sugar.github.io/zh/notebook/claims-bridge-minsky-posture/)进一步展开。

对比表外担保与表内流动性时，容易在两个财报口径上失手。一是 XBRL 标签变更：NVDA 自 2025 年 10 月停用旧有价证券标签后，若只读现金及等价物会漏计流动有价债务证券[^nvda-10q]；二是附注跨表重复加总，例如把已包含子项的 MD&A 汇总金额与明细项再加一遍（以 NVDA 为例，FY27 Q2 现金及等价物 224.43 亿美元加流动有价债务证券 `DebtSecuritiesCurrent` 341.43 亿美元合计 565.86 亿美元，扣除 333.66 亿美元有息债务后净现金为 +232.20 亿美元，且另持有 427.83 亿美元有价股权投资；而 GOOGL 2026 Q3 MD&A 披露的 228 亿美元能源与硬件担保已包含 66 亿美元 TPU 担保，剔除重复后非重叠表外兜底应为 985 亿美元而非 1,051 亿美元）。

[^nvda-8k]: NVIDIA Corporation，[2026-08-17 Form 8-K](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000069/nvda-20260817.htm)，SB Energy Portsmouth 4.25 GW 园区 1,050 亿美元租赁担保及投资级评级终止条款。

[^avgo-8k]: Broadcom Inc.，[2026-10-27 Form 8-K](https://www.sec.gov/Archives/edgar/data/1730168/000119312526434271/d148323d8k.htm)，SPV AI 机柜未偿租赁余额 72.5% 残值缺口兜底（约 430 亿美元敞口）；客户集中度见 [FY2026 Q3 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1730168/000173016826000080/avgo-20260802.htm)。

[^dell-10q]: Dell Technologies Inc.，[FY2027 Q2 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1571996/000157199626000046/dell-20260731.htm)，2026-09-08 提交，DFS 融资应收款增至 204.30 亿美元及对 6 个月、Q2 单季经营现金流的拖累。

[^amzn-10q]: Amazon.com, Inc.，[2026 年 Q3 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm)，2026-10-30 提交，AI 实验室投资余额与 AWS RPO 披露。

[^nvda-10q]: NVIDIA Corporation，[FY2027 Q2 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda-20260726.htm)，2026-08-26 提交，资产负债表有价债务证券及 Commitments and Contingencies 附注。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/value-chain-profit-allocation/#nb-d05-guarantees-vendor) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/value-chain-profit-allocation.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/value-chain-profit-allocation.md)

<!-- Generated from published notebook Markdown. -->
