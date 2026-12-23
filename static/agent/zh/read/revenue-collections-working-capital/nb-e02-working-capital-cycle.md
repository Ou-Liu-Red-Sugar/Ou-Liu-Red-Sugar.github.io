# 从赊购到回款：净营运资本与四把周转标尺

NB-E02 · 收入、回款与营运资本 · 修订于 2026-12-08

[《三张财报与经营活动》](https://ou-liu-red-sugar.github.io/zh/notebook/three-financial-statements/)里的装配小厂卖出了 75,000 美元零件，利润表如实记下 75,000 美元收入，银行账户当天却只进账 45,000 美元——剩下 30,000 美元变成客户欠条，仓库压着 10,000 美元原料，厂里也欠供应商 40,000 美元货款没结。这三笔进出错期的短期资金，就是日常运转里的**营运资本**。

放到真实股市里，两家增速和利润率相同的公司，现金命运可能截然相反：有的订单越爆、账上越缺钱，利润多半压在仓库和客户账期里；有的越扩张、现金反而比净利润涨得更快，靠上游账期或客户年付预付款免费垫资。分岔口就在**净营运资本**（Net Working Capital，简称 NWC）的结构与方向。

[《客户、产品与收费方式》](https://ou-liu-red-sugar.github.io/zh/notebook/customers-products-pricing/)讲过收费与交付的先后顺序。落到资产负债表上，日常收付错期主要沉淀在四个科目里，正好分成“占钱”和“垫钱”两队：

- **存货**（Inventory，占用现金）：商品卖出前，采购与制造成本全部押在仓库里。
- **应收账款**（Accounts Receivable，占用现金）：货已交付并记收入，客户按账期还没汇来的货款。
- **应付账款**（Accounts Payable，提供现金）：商品已入库，按上游信用条款延后结算的货款。
- **预收／未实现收入**（Deferred / Unearned Revenue，提供现金）：客户提前付清年费或定金、待未来分期履约确认的合同负债——正如[《Agent 时代的基本面投资》](https://ou-liu-red-sugar.github.io/zh/notebook/investment-returns/)里预付定金先落袋的现金。

用占用现金的两项资产减去提供现金的两项负债，就是衡量主业短期占资的**核心净营运资本**（NWC）：

\[
\text{核心 NWC} = \text{应收账款} + \text{存货} - \text{应付账款} - \text{预收／未实现收入}.
\]

到了现金流量表的间接法里，变动方向正好一正一反：资产端（应收、存货）同比增加，说明今年多押进去一笔钱，记作经营现金流的**流出**（负号）；负债端（应付、预收）增加，说明多借来一笔免息资金，记作**流入**（正号）（会计教科书常把广义营运资本写作“流动资产 − 流动负债”。做基本面现金流分析时，通常会剔除现金、短期投资以及一年内到期的有息短债，改看“经营性净营运资本”：现金正是要解释的结果，短债属于融资安排而非经营周转。完整口径下，预付账款归入经营流动资产，应付薪酬与应计经营费用归入经营流动负债，上式抓住的是跨行业差异最大的四项主干）。

不同公司体量相差几十倍，直接比余额看不出周转快慢，习惯把金额换算成“天数”。算天数要守住分母规则：**应收与预收**对应含毛利的售价，除以全年营业收入；**存货与应付**按成本入账，除以全年营业成本（为平滑期末时点波动，计算天数时通常取期初与期末余额的平均值乘以 365 天；遇到会员制或年付软件公司，还会把**预收天数** \(\text{平均预收／未实现收入} \div \text{营业收入} \times 365\) 摆在旁边一并衡量，才不会漏掉客户提前打来的大笔现金）。

\[
\text{DSO} = \frac{\text{平均应收账款}}{\text{营业收入}} \times 365,\quad
\text{DIO} = \frac{\text{平均存货}}{\text{营业成本}} \times 365,\quad
\text{DPO} = \frac{\text{平均应付账款}}{\text{营业成本}} \times 365,
\]

\[
\text{CCC} = \text{DSO} + \text{DIO} - \text{DPO}.
\]

把货在仓库停留的天数（DIO）和等客户打款的天数（DSO）加起来，扣掉供应商垫付的账期（DPO），剩下的**现金转换周期**（Cash Conversion Cycle，简称 CCC）就是公司要自掏腰包周转的净窗口——下面这张图把时间轴和现金流正负号连到了一起：

现金转换周期与四科目现金流方向

经营占款期 **DIO 存货** + **DSO 应收**

账期与净垫资 **DPO 应付** + **CCC ＝ DIO＋DSO−DPO**

t₀ 采购 t₁ 付供应商 t₂ 交付 t₃ 客户回款

经营资产 ↑ ＝ 现金流出 (−)

- **存货增加：** 先付料工费压仓库
- **应收增加：** 已记收入未收现

经营负债 ↑ ＝ 现金流入 (+)

- **应付增加：** 上游提供无息账期
- **预收／递延增加：** 客户先付、分期履约

**点击切换时间轴与科目现金流方向。实证对照：NVDA FY26 CCC 为 +96.9 天（扩产期净占现金 236 亿），COST FY26 含预收净 −2.6 天。**

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/revenue-collections-working-capital/#nb-e02-working-capital-cycle) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/revenue-collections-working-capital.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/revenue-collections-working-capital.md)

<!-- Generated from published notebook Markdown. -->
