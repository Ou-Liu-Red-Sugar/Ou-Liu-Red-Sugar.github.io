+++
order = 22
catalog_order = 536
related = ["market-capitalization", "net-debt", "enterprise-value-bridge", "ev-to-ebitda", "noncontrolling-interest"]
aliases = ["EV"]
keywords = ["经营资产价值"]
passages = [
  { url = "/zh/notebook/claims-bridge-minsky-posture/#nb-f04-claims-bridge", order = 160 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/claims-bridge-minsky-posture/"
zh = "NB-F04 · 索取权桥接、Minsky 融资姿态与普通股所得"
en = "NB-F04 · Claims Bridge and Ordinary Equity Value"

[[references]]
author = "Aswath Damodaran"
title = "Financial Measures and Ratios"
url = "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/definitions.html"
lang = "en"
locators = [
  { locator = "Enterprise Value and Minority Interests" },
]

[[references]]
author = "Aswath Damodaran"
title = "Investment Valuation, Chapter 16"
url = "https://pages.stern.nyu.edu/adamodar/pdfiles/valn2ed/ch16.pdf"
lang = "en"
locators = [
  { page = 2, locator = "Operating Cash Requirements" },
]

[[references]]
author = "Aswath Damodaran"
title = "Capital Structure"
url = "https://pages.stern.nyu.edu/adamodar/New_Home_Page/lectures/capstr.html"
lang = "en"
locators = [
  { locator = "The Costs and the Benefits of Debt" },
]

[[references]]
author = "Aswath Damodaran"
title = "Leases, Debt and Value"
url = "https://pages.stern.nyu.edu/~adamodar/pdfiles/papers/newlease.pdf"
lang = "en"
locators = [
  { page = 25, locator = "The Free Cash Flow Adjustment" },
]

[[references]]
author = "Aswath Damodaran"
title = "Financial Service Company Characteristics"
url = "https://pages.stern.nyu.edu/adamodar/New_Home_Page/littlebook/financialsvccompanies.htm"
lang = "en"
locators = [
  { locator = "Debt and Equity" },
]
+++

# 企业价值

甲、乙两家公司的普通股总市值都是 100 亿美元。甲没有借债，手头的现金超过了日常经营所需。乙借了钱，超额现金也比甲少。市场给哪家公司的经营业务估价更高？

乙的债权人也对公司资产享有求偿权。给乙的经营业务估价时，要先把股权市值和全部有息债务的市值加在一起。假设两家公司除经营业务外都只有一笔超额现金。把这笔现金从各自的债务和股权总值中扣除，余下的就是经营业务的价值，称为**企业价值**（EV）。

## 定义

这里的**企业价值**（EV）指经营业务对全体出资人的价值。用市场价格估算时，记母公司普通股[[market-capitalization|总市值]]为 $M$，集团对外的有息债务价值为 $D$，[[preferred-stock|优先股]]价值为 $P$，并表子公司的[[noncontrolling-interest|非控股权益]]价值为 $\mathrm{NCI}$，非经营资产价值为 $A$。

各项取同一时点的市场价值，没有报价时估算其市值。若无其他调整项，企业价值为
$$
\mathrm{EV}=M+D+P+\mathrm{NCI}-A.
$$

$A$ 包括超额现金，也包括单独估值、收益未计入经营利润的资产，如按[[equity-method|权益法]]核算的联营公司股权。维持经营所需的现金已经计入经营业务，不能再扣除。

## 例子

假设甲、乙都没有优先股和非控股权益。图中每家公司都有两行，表示同一笔总价值。上排按出资人分，下排按资产用途分。

![金额以亿美元计。甲的普通股市值为 100，没有债务，经营业务值 70，超额现金为 30。乙的普通股市值为 100，另有债务 60，经营业务值 155，超额现金为 5。](#fig-1)
*虚线与两家公司普通股市值一栏的右端对齐。乙的上排向右多出一段，表示债务的价值。两家公司各自扣除超额现金后，经营业务的价值就可以直接从下排的绿色部分读出。*

乙比甲多了 60 亿美元债务，要扣除的超额现金又少了 25 亿美元。两项都使乙的企业价值高于甲。以亿美元计，差额为
$$
\mathrm{EV}_\text{乙}-\mathrm{EV}_\text{甲}=60+25=85.
$$

**合并范围.** 假设另一家母公司持有子公司 $60\%$ 的普通股，并将这家子公司纳入合并报表。抵销内部交易后，子公司的息税折旧摊销前利润（EBITDA）全部计入集团的 EBITDA。计算 [[ev-to-ebitda|EV/EBITDA]] 时，分子也要覆盖子公司的全部业务。就子公司的股权而言，母公司的总市值只反映它持有的那部分，因此还要加上外部股东持有的其余 $40\%$ 股权的价值。

## 性质

**还债和回购.** 乙有两个方案可选，都以图中的数字为起点。假设交易按市价成交，投资计划、经营现金流和经营风险不变，原有债务中未偿还部分的市值也不变。暂不考虑税收、交易费用、财务困境成本或交易向市场传递的新信息。

若用 5 亿美元超额现金偿还等值债务，现金和债务等额减少，[[net-debt|净负债]]不变。若保留原有现金，另借 5 亿美元全部用于[[share-repurchase|回购]]股票，债务就会增加 5 亿美元，普通股总市值则等额减少。以亿美元计，两个方案下的企业价值分别为
$$
\begin{aligned}
100+55-0&=155,\\
95+65-5&=155.
\end{aligned}
$$
两种方案下经营业务的价值相同。不过，借钱回购后，继续持股的股东可能要承担更高的财务风险。

**负企业价值.** 若非经营资产的价值超过债务和各类股权的合计市值，反推的企业价值就为负数。此时要核实扣除的现金中有多少使用受限、多少必须留作周转，再检查是否漏计了债务或其他义务。即使这些项目都已核清，持续亏损的业务也可能耗掉一部分现金。

**金融机构.** 银行吸收存款再放贷，保险公司承保后要为赔款计提准备金。这类负债本身就来自日常经营。分析银行和保险公司时，常直接估算股权价值，用[[price-book-ratio|市净率]]或[[price-earnings-ratio|市盈率]]作比较。

## 关联

估算企业价值时，若已用扣除超额现金后的净负债代替 $D$，就要从 $A$ 中去掉这笔现金，避免重复扣减。

若在估值中把[[lease-accounting|租赁]]视为融资，就把相应的租赁负债计入 $D$。预测企业自由现金流时，不再把租金中的还本付息部分作为经营支出扣除。通过新增租赁取得资产的投入仍要计入再投资。

从市场报价可以反推经营业务的价值。采用[[discounted-cash-flow|贴现现金流估值]]时，也可以把企业自由现金流按与其风险相符的资本成本折现，独立估计同一组经营业务的价值，再从[[enterprise-value-bridge|企业价值推算普通股价值]]。

# enterprise value

Companies A and B each have a market capitalization of USD 10 billion. A has no debt and holds more cash than it needs to operate. B has borrowed money and has less excess cash than A. Which company's operations does the market value more highly?

B's creditors also have a claim on its assets, so we start by adding the market value of all its interest-bearing debt to the market value of its equity. Suppose excess cash is the only nonoperating asset either company holds. Subtracting each company's excess cash from the combined value of its debt and equity gives the value of its operations, or **enterprise value** (EV).

## Definition

**Enterprise value** (EV) is the value of a business's operations to all its capital providers. Let $M$ denote the [[market-capitalization|market capitalization]] of the parent's common stock, $D$ the value of the group's interest-bearing debt owed to outside creditors, $P$ the value of its [[preferred-stock|preferred stock]], $\mathrm{NCI}$ the value of [[noncontrolling-interest|noncontrolling interests]] in consolidated subsidiaries and $A$ the value of its nonoperating assets.

Use market values as of the same date, estimating them when quotes are unavailable. With no other adjustments, enterprise value is
$$
\mathrm{EV}=M+D+P+\mathrm{NCI}-A.
$$

Here $A$ includes excess cash and separately valued assets whose income is excluded from operating profit, such as an [[equity-method|equity-method]] stake in an associate. Cash needed to run the business remains part of operations.

## Examples

Assume neither company has preferred stock or noncontrolling interests. The two bars for each company represent the same total value. The upper bar divides it among capital providers. The lower bar shows how much comes from operations and how much from excess cash.

![In billions of US dollars, A has a market cap of 10 and no debt, with operations worth 7 and excess cash of 3. B has a market cap of 10 and debt of 6, with operations worth 15.5 and excess cash of 0.5.](#fig-1)
*The dashed line marks the right edge of both market cap segments. The extra length of B's upper bar represents its debt. In each lower bar, the green segment shows the value of operations after excluding excess cash.*

B has USD 6 billion more debt and USD 2.5 billion less excess cash to deduct. Both differences make B's enterprise value higher. In billions of US dollars, the gap is
$$
\mathrm{EV}_B-\mathrm{EV}_A=6+2.5=8.5.
$$

**Consolidation.** Suppose a parent owns $60\%$ of a subsidiary's common shares and consolidates the subsidiary. After eliminating intragroup transactions, the group includes all of the subsidiary's earnings before interest, taxes, depreciation and amortization (EBITDA) in its consolidated EBITDA. The numerator of [[ev-to-ebitda|EV/EBITDA]] must cover all those operations too. The parent's market cap already reflects its stake in the subsidiary. To cover the rest, add the value of the $40\%$ held by outside shareholders.

## Properties

**Debt repayment and share repurchases.** Consider two alternatives, each starting from B's position in the figure. Assume the transactions take place at market prices and leave investment plans, operating cash flows and business risk unchanged. Assume also that any existing debt left outstanding retains its market value. Ignore taxes, transaction costs, financial distress costs and any new information the transactions might convey to the market.

B could use USD 0.5 billion of excess cash to retire an equal amount of debt at market value. Cash and debt would fall by the same amount, leaving [[net-debt|net debt]] unchanged. Alternatively, B could keep its cash, borrow USD 0.5 billion and use all the proceeds to [[share-repurchase|repurchase shares]]. Debt would rise by USD 0.5 billion and market cap would fall by the same amount. In billions of US dollars, the two enterprise values would be
$$
\begin{aligned}
10+5.5-0&=15.5,\\
9.5+6.5-0.5&=15.5.
\end{aligned}
$$
The operations have the same value in both cases. The debt-financed repurchase may, however, increase the financial risk borne by the remaining shareholders.

**Negative EV.** If nonoperating assets are worth more than all debt and equity claims combined, implied EV is negative. Check how much cash is restricted or needed to run the business and whether any obligations are missing. Even after those adjustments, operating losses can consume some of the cash.

**Financial institutions.** Banks take deposits to fund lending. Insurers set aside reserves for claims arising from underwriting. These liabilities are part of their operations. Analysts often value their equity directly and compare [[price-book-ratio|P/B]] or [[price-earnings-ratio|P/E]] ratios.

## Connections

If you use net debt in place of $D$ to estimate EV, exclude from $A$ any excess cash already deducted from debt. Otherwise the same cash is deducted twice.

When treating [[lease-accounting|leases]] as financing in a valuation, include the related liabilities in $D$. In forecasts of free cash flow to the firm, exclude the principal and interest portions of lease payments from operating expenses. Assets acquired under new leases still count as reinvestment.

The calculations above infer the value of operations from market prices. [[discounted-cash-flow|Discounted cash flow valuation]] offers an independent estimate by discounting free cash flow to the firm at a cost of capital appropriate for its risk. The [[enterprise-value-bridge|enterprise-to-equity value bridge]] then gives the value of the common shares.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[x=.057cm,y=1cm,every node/.style={font=\large,inner sep=2pt}]
  \definecolor{eq}{HTML}{294862}
  \definecolor{op}{HTML}{0A6353}
  \definecolor{db}{HTML}{943B27}
  \definecolor{ca}{HTML}{80550E}
  \node[anchor=south west,inner xsep=0pt] at (0,5.29) {单位：亿美元};
  \node[anchor=east] at (-2,4.16) {\textbf{甲}};
  \node[anchor=east] at (-2,1.10) {\textbf{乙}};
  \foreach \y in {4.26,1.20} {
    \filldraw[draw=eq,fill=eq!8] (0,\y) rectangle ++(100,.93);
    \node[text=eq] at (50,{\y+.465}) {普通股市值 $100$};
  }
  \filldraw[draw=db,fill=db!10] (100,1.20) rectangle (160,2.13);
  \node[text=db] at (130,1.665) {债务 $60$};
  \filldraw[draw=op,fill=op!12] (0,3.12) rectangle (70,4.05);
  \node[text=op] at (35,3.585) {\textbf{经营业务} $70$};
  \filldraw[draw=ca,fill=ca!17] (70,3.12) rectangle (100,4.05);
  \filldraw[draw=op,fill=op!12] (0,.06) rectangle (155,.99);
  \node[text=op] at (77.5,.525) {\textbf{经营业务} $155$};
  \filldraw[draw=ca,fill=ca!17] (155,.06) rectangle (160,.99);
  \draw[ca] (85,3.585)--(109,3.585) node[right] {超额现金 $30$};
  \draw[ca] (157.5,.525)--(157.5,-.39)--(145,-.39) node[left] {超额现金 $5$};
  \draw[densely dashed,eq!75] (100,3.12)--(100,2.13);
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[x=.057cm,y=1cm,every node/.style={font=\large,inner sep=2pt}]
  \definecolor{eq}{HTML}{294862}
  \definecolor{op}{HTML}{0A6353}
  \definecolor{db}{HTML}{943B27}
  \definecolor{ca}{HTML}{80550E}
  \node[anchor=south west,inner xsep=0pt] at (0,5.29) {USD billions};
  \node[anchor=east] at (-2,4.16) {\textbf{A}};
  \node[anchor=east] at (-2,1.10) {\textbf{B}};
  \foreach \y in {4.26,1.20} {
    \filldraw[draw=eq,fill=eq!8] (0,\y) rectangle ++(100,.93);
    \node[text=eq] at (50,{\y+.465}) {Market cap $10$};
  }
  \filldraw[draw=db,fill=db!10] (100,1.20) rectangle (160,2.13);
  \node[text=db] at (130,1.665) {Debt $6$};
  \filldraw[draw=op,fill=op!12] (0,3.12) rectangle (70,4.05);
  \node[text=op] at (35,3.585) {\textbf{Operations} $7$};
  \filldraw[draw=ca,fill=ca!17] (70,3.12) rectangle (100,4.05);
  \filldraw[draw=op,fill=op!12] (0,.06) rectangle (155,.99);
  \node[text=op] at (77.5,.525) {\textbf{Operations} $15.5$};
  \filldraw[draw=ca,fill=ca!17] (155,.06) rectangle (160,.99);
  \draw[ca] (85,3.585)--(109,3.585) node[right] {Excess cash $3$};
  \draw[ca] (157.5,.525)--(157.5,-.39)--(145,-.39) node[left] {Excess cash $0.5$};
  \draw[densely dashed,eq!75] (100,3.12)--(100,2.13);
\end{tikzpicture}
```
