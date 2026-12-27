+++
order = 29
catalog_order = 543
related = ["enterprise-value", "ebitda", "capex-maintenance-vs-growth", "free-cash-flow"]
aliases = ["EV/EBITDA", "企业价值倍数"]
passages = [
  { url = "/zh/notebook/value-composition-staged-discount-multiples/#nb-f03-text-ebitda", order = 321 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/value-composition-staged-discount-multiples/"
zh = "NB-F03 · 价值构成、分阶段折现率与倍数反推"
en = "NB-F03 · Value Composition and Staged Discounting"

[[references]]
author = "CFA Institute"
title = "Market-Based Valuation: Price and Enterprise Value Multiples"
url = "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/market-based-valuation-price-enterprise-value-multiples"
lang = "en"
locators = [{ locator = "Summary · EV/EBITDA and cash flow measures" }]

[[references]]
author = "IFRS Foundation"
title = "IFRS 16 Leases — Effects Analysis"
url = "https://www.ifrs.org/content/dam/ifrs/project/leases/ifrs/published-documents/ifrs16-effects-analysis.pdf"
lang = "en"
locators = [{ locator = "Presentation — effects on EBITDA", page = 46 }, { locator = "Comparison with US GAAP", page = 69 }]

[[references]]
author = "Financial Accounting Standards Board"
title = "Leases (Topic 842), ASU 2016-02, Section A"
url = "https://storage.fasb.org/ASU%202016-02_Section%20A.pdf"
lang = "en"
locators = [{ locator = "ASC 842-20-25-6", page = 108 }]

[[references]]
author = "U.S. Securities and Exchange Commission"
title = "Non-GAAP Financial Measures"
url = "https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations/non-gaap-financial-measures"
lang = "en"
locators = [{ locator = "Questions 103.01 and 103.02 · EBITDA and Adjusted EBITDA" }]
+++

# 企业价值与 EBITDA 之比

假设一家油气开采商和一家工业检测公司的年末企业价值（EV）均为 80 亿美元。两家公司全年的息税折旧摊销前利润（EBITDA）都是 10 亿美元，企业价值恰好是全年 EBITDA 的 **8 倍**。如果按这个价格买下其中一家，八年就能收回投入吗？

## 定义

设 $t$ 为估值日，$\mathrm{EV}_t$ 为公司在该日的[[enterprise-value|企业价值]]（EV），$\mathrm{EBITDA}_t$ 为该公司在截至估值日的十二个月内实现的[[ebitda|息税折旧摊销前利润]]（EBITDA）。两项金额应涵盖相同的经营业务，并以同一币种表示。若 $\mathrm{EBITDA}_t\ne 0$，则 **EV/EBITDA 的历史倍数** $M$ 定义为
$$
M=\frac{\mathrm{EV}_t}{\mathrm{EBITDA}_t}.
$$

## 例子

**维持现有业务的资本开支.**

油井的产量会逐渐下降。为了维持产量，开采商可能每年都得钻新井。检测公司也要更新仪器，才能维持原来的检测能力。计算 EBITDA 时没有扣除这些[[capex-maintenance-vs-growth|维持性资本开支]]。假设两家公司的全年支出如下。

![金额以亿美元计。开采商从 10 中扣除 6.5，差额为 3.5。检测公司从 10 中扣除 0.8，差额为 9.2。](#fig-capex)
*每 1 美元 EBITDA 中，开采商要拿出 65 美分维持产量，检测公司只需拿出 8 美分更新仪器。*

如果从 EBITDA 中扣除维持性资本开支，两家公司的企业价值各相当于所得差额的多少倍？下式中的金额以亿美元计。
$$
\begin{aligned}
\text{开采商}\quad &\frac{80}{10-6.5}\approx 22.9,\\
\text{检测公司}\quad &\frac{80}{10-0.8}\approx 8.7.
\end{aligned}
$$

这两个倍数仍然不能告诉我们多少年能收回投入。扣除维持性资本开支后，还要考虑所得税、扩产支出和营运资本的变化。比如，一笔赊销已经带来利润，货款却可能还没收到。

要算简单回收期，可以逐年预测[[free-cash-flow|企业自由现金流]]，再把各年的金额直接累加，不做折现。累计金额达到 80 亿美元时，买方才收回投入。单看 8 倍 EBITDA，无法断定八年就能回本。

## 性质

**倍数的可比性.**

开头两家公司的 EBITDA 都是正数。如果一家公司的 EBITDA 为负，就不能凭算出的负倍数断定它比盈利的同行便宜。

比较倍数时，还要看分子和分母是否相配。为什么用企业价值，而不只用普通股[[market-capitalization|总市值]]？EBITDA 尚未扣除利息费用，因此分子也要反映经营业务对债权人和股东的总价值。

估算 EV 时，在普通股总市值的基础上，加上有息债务和[[preferred-stock|优先股]]的市值。如果分母计入了并表子公司的全部 EBITDA，分子还要加上该子公司[[noncontrolling-interest|非控股权益]]的市值。

最后，扣除超额现金等非经营资产的价值。若 EBITDA 中含有这些资产带来的收益，也要一并剔除。

**租赁和股份支付.** 两家零售商租用相似的店面，支付相同的租金，也可能因租赁的会计处理不同而算出不同的 EBITDA。假设租金固定，租赁成本计入当期损益。

按《国际财务报告准则第 16 号》（IFRS 16），承租人通常分别确认使用权资产折旧和租赁负债利息，计算 EBITDA 时两项都加回。按美国会计准则（ASC 842），承租人对经营租赁通常也确认[[lease-accounting|租赁负债]]，但在损益表中确认一项租赁费用，这笔费用会减少 EBITDA。

若将租赁负债计入 EV，两家公司就都要用扣除相应租赁成本前的 EBITDA 来比较。已加回折旧和利息的，不能再加回一次租金。若两家的 EBITDA 都扣除了租赁费用，计算 EV 时就应排除对应的租赁负债。

公司自己也会调整 EBITDA。假设开头那家检测公司的 EBITDA 为 10 亿美元，计算时已扣除 1 亿美元的非现金[[stock-based-compensation|股份支付]]费用。公司在披露调整后 EBITDA 时加回了这项费用。改用调整后的数字作分母，倍数就从 8 倍降为
$$
\frac{80}{10+1}\approx 7.3.
$$
企业价值没变，员工的报酬也没变。倍数下降是因为分母里加回了这笔费用。

## 关联

**收购报价与债务上限.**

假设买方要收购检测公司的经营业务，出价为该公司未经调整的全年 EBITDA 的 8 倍。银行则在贷款合同中规定，收购后检测公司的总债务不得超过其全年 EBITDA 的 4.5 倍。若双方都采用检测公司同一年度未经调整的 EBITDA，收购报价和债务上限如下，金额以亿美元计。
$$
\begin{aligned}
\text{收购报价}\quad &8\times 10=80,\\
\text{债务上限}\quad &4.5\times 10=45.
\end{aligned}
$$

如果只有贷款合同允许全额加回这 1 亿美元的股份支付费用，总债务上限便提高到
$$
4.5\times(10+1)=49.5\ \text{亿美元}.
$$
买方的收购报价仍是 80 亿美元。要算检测公司在这项限制下还能借多少，还得从总债务上限中扣除已有债务。

# enterprise value to EBITDA

Suppose an oil and gas producer and an industrial testing firm each have a year-end enterprise value (EV) of USD 8 billion. For the year, each reports USD 1 billion in earnings before interest, taxes, depreciation and amortization (EBITDA). Both businesses are valued at **eight times EBITDA**. Does that mean a buyer would recover the purchase price in eight years?

## Definition

Let $\mathrm{EV}_t$ be a company’s [[enterprise-value|enterprise value]] (EV) on the valuation date $t$. Let $\mathrm{EBITDA}_t$ be its [[ebitda|earnings before interest, taxes, depreciation and amortization]] (EBITDA) for the twelve months ending on that date. Both amounts cover the same operations and are expressed in the same currency. For $\mathrm{EBITDA}_t\ne 0$, the **trailing EV/EBITDA multiple** $M$ is defined as
$$
M=\frac{\mathrm{EV}_t}{\mathrm{EBITDA}_t}.
$$

## Examples

**Maintenance capital spending.**

As output from existing wells declines, the producer may need to drill new ones just to keep production flat. The testing firm also needs to replace instruments to maintain capacity. Neither firm deducts this [[capex-maintenance-vs-growth|maintenance capital spending]] in calculating EBITDA. Suppose their outlays for the year are as follows.

![Each company earns USD 1 billion in EBITDA. In billions of dollars, the producer spends 0.65 on maintenance, leaving 0.35. The testing firm spends 0.08, leaving 0.92.](#fig-capex)
*For each dollar of EBITDA, the producer needs 65 cents to sustain output and the testing firm needs 8 cents to replace equipment.*

What multiple do we get for each business if we subtract maintenance spending from EBITDA? The figures below are in billions of dollars.
$$
\begin{aligned}
\text{Producer}\quad &\frac{8}{1-0.65}\approx 22.9,\\
\text{Testing firm}\quad &\frac{8}{1-0.08}\approx 8.7.
\end{aligned}
$$

These multiples are not payback periods. We still need to account for income taxes, expansion spending and changes in working capital. A credit sale, for instance, can add to earnings before the customer pays.

To estimate the simple payback period, project each year’s [[free-cash-flow|free cash flow to the firm]] and add up the amounts without discounting them. The buyer recovers the investment when the cumulative cash flow reaches USD 8 billion. An 8× multiple alone cannot tell us whether that will take eight years.

## Properties

**Comparing multiples.**

Both firms in the example have positive EBITDA. When EBITDA is negative, a negative multiple is no evidence that the company is cheaper than a profitable peer.

The numerator and denominator must also be consistent. Why use EV instead of the [[market-capitalization|market value of common stock]] alone? Because EBITDA is measured before interest expense, the numerator should reflect the value of operations to both lenders and shareholders.

Start with the market value of common stock and add the market values of interest-bearing debt and [[preferred-stock|preferred stock]]. If the denominator includes all of a consolidated subsidiary’s EBITDA, add the market value of any [[noncontrolling-interest|noncontrolling interest]] in that subsidiary.

Subtract the value of excess cash and other nonoperating assets. Exclude any income from those assets that would otherwise be included in EBITDA.

**Leases and stock-based compensation.** Two retailers may pay the same rent for similar stores yet report different EBITDA because they account for their leases differently. Assume that rents are fixed and both retailers recognize lease costs in profit or loss for the period.

Under IFRS 16, the lessee generally recognizes depreciation on the right-of-use asset and interest on the lease liability. Both are added back in calculating EBITDA. Under US GAAP (ASC 842), a lessee with an operating lease generally recognizes a [[lease-accounting|lease liability]] too, but reports a single lease cost that reduces EBITDA.

If EV includes the lease liability, compare both retailers’ EBITDA before the corresponding lease cost. If depreciation and interest have already been added back, do not add back rent as well. Alternatively, use EBITDA after lease costs for both firms and exclude the corresponding liabilities from EV.

Companies also report their own versions of adjusted EBITDA. Suppose the testing firm’s USD 1 billion in EBITDA is net of USD 100 million in noncash [[stock-based-compensation|stock-based compensation]] expense. Adding back that expense increases the denominator and lowers the multiple from 8× to
$$
\frac{8}{1+0.1}\approx 7.3.
$$
The firm’s enterprise value and its employees’ compensation are unchanged. The difference comes entirely from the adjustment to EBITDA.

## Connections

**Purchase price and debt limit.**

Suppose a buyer offers eight times unadjusted annual EBITDA for the testing business. The bank limits the testing firm’s total debt after the acquisition to 4.5 times EBITDA as defined in the loan agreement. If both parties use the firm’s unadjusted EBITDA for the same year, the amounts in billions of dollars are
$$
\begin{aligned}
\text{Offer price}\quad &8\times 1=8,\\
\text{Debt limit}\quad &4.5\times 1=4.5.
\end{aligned}
$$

If only the loan agreement allows the firm to add back the full noncash stock-based compensation expense, the cap on total debt rises to
$$
4.5\times(1+0.1)=4.95\ \text{billion dollars}.
$$
The offer still values the business at USD 8 billion. To find out how much more the firm can borrow under this limit, subtract its existing debt from the cap.

# 图源 / Figure sources

```tikz fig-capex zh
\begin{tikzpicture}[x=1cm,y=1cm,every node/.style={font=\large,inner sep=1.4pt}]
\definecolor{sea}{HTML}{126453}
\definecolor{ink}{HTML}{385169}
\node at (5,4.87) {全年 EBITDA 均为 10 亿美元};
\filldraw[sea,fill=sea!13] (0,3) rectangle (6.5,3.8);
\filldraw[ink,fill=ink!7] (6.5,3) rectangle (10,3.8);
\filldraw[sea,fill=sea!13] (0,1.3) rectangle (.8,2.1);
\filldraw[ink,fill=ink!7] (.8,1.3) rectangle (10,2.1);
\node[anchor=south west] at (0,3.86) {油气开采};
\node[anchor=south west] at (0,2.16) {工业检测};
\node[text=sea] at (3.25,3.4) {6.5};
\node[text=ink] at (8.25,3.4) {3.5};
\node[text=sea] at (.4,1.7) {0.8};
\node[text=ink] at (5.4,1.7) {9.2};
\filldraw[sea,fill=sea!13] (.06,.53) rectangle (.4,.87);
\node[anchor=west,text=sea] at (.54,.70) {维持性资本开支};
\filldraw[ink,fill=ink!7] (6,.53) rectangle (6.34,.87);
\node[anchor=west,text=ink] at (6.48,.70) {扣除后的差额};
\node at (5,.05) {单位为亿美元};
\end{tikzpicture}
```

```tikz fig-capex en
\begin{tikzpicture}[x=1.23cm,y=1cm,every node/.style={font=\large,inner sep=1.4pt}]
\definecolor{sea}{HTML}{126453}
\definecolor{ink}{HTML}{385169}
\node at (5,4.87) {Annual EBITDA of \$1 billion each};
\filldraw[sea,fill=sea!13] (0,3) rectangle (6.5,3.8);
\filldraw[ink,fill=ink!7] (6.5,3) rectangle (10,3.8);
\filldraw[sea,fill=sea!13] (0,1.3) rectangle (.8,2.1);
\filldraw[ink,fill=ink!7] (.8,1.3) rectangle (10,2.1);
\node[anchor=south west] at (0,3.86) {Oil and gas producer};
\node[anchor=south west] at (0,2.16) {Industrial testing firm};
\node[text=sea] at (3.25,3.4) {0.65};
\node[text=ink] at (8.25,3.4) {0.35};
\node[text=sea] at (.4,1.7) {0.08};
\node[text=ink] at (5.4,1.7) {0.92};
\filldraw[sea,fill=sea!13] (.06,.53) rectangle (.4,.87);
\node[anchor=west,text=sea] at (.54,.70) {Maintenance capex};
\filldraw[ink,fill=ink!7] (6,.53) rectangle (6.34,.87);
\node[anchor=west,text=ink] at (6.48,.70) {Remainder};
\node at (5,.05) {Amounts in USD billions};
\end{tikzpicture}
```
