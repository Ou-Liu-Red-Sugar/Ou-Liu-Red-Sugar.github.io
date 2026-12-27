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
url = "https://pages.stern.nyu.edu/adamodar/pdfiles/papers/newlease.pdf"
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

甲、乙两家公司的普通股总市值都是 100 亿美元。甲只靠普通股融资，乙的资金一部分来自普通股股东，一部分来自有息借款。两家公司的现金都超过了日常周转所需，乙的超额现金比甲少。假设两家都没有其他非经营资产，市场给哪家公司的经营业务估价更高？

乙。甲的出资人只有普通股股东，乙还有债权人。债权人对乙的资产也有求偿权，所以估算乙的总价值时，要在普通股市值的基础上加上债务的市场价值。从两家公司的总价值中分别扣除超额现金，余下的就是经营业务的价值，称为**企业价值**（EV）。乙的总价值较高，扣掉的现金又较少，两家的差距就更大了。

## 定义

这里的**企业价值**（EV）指经营业务对全体出资人的价值。用市场价格估算时，记母公司普通股[[market-capitalization|总市值]]为 $M$，母公司[[preferred-stock|优先股]]市值为 $P$，集团对外的有息债务市值为 $D$，并表子公司的[[noncontrolling-interest|非控股权益]]市值为 $\mathrm{NCI}$。

记集团非经营资产的市值为 $A$。各项均按同一估值日的市场价格计算。没有报价的项目要另行估计市值。若无其他调整项，企业价值为
$$
\mathrm{EV}=M+D+P+\mathrm{NCI}-A.
$$

$A$ 包括超额现金，也包括单独估值、收益未计入经营利润的资产，如按[[equity-method|权益法]]核算的联营公司股权。日常周转所需的现金属于经营资产，不计入 $A$。

## 例子

乙的企业价值比甲高多少？图中每家公司都用两条等长的横条表示。上面一条按出资人划分总价值，下面一条把同一笔总价值分成经营业务和超额现金两部分。

![金额以亿美元计。甲的普通股市值为 100，没有债务，经营业务值 70，超额现金为 30。乙的普通股市值为 100，另有债务 60，经营业务值 155，超额现金为 5。](#fig-1)
*两家公司普通股市值相同，图中两段蓝色横条的右端都对齐虚线。绿色部分表示经营业务的价值。*

乙的债务市值比甲高 60 亿美元，要扣除的超额现金又少了 25 亿美元。以亿美元计，两家公司的企业价值相差
$$
\mathrm{EV}_\text{乙}-\mathrm{EV}_\text{甲}=60+25=85.
$$

**合并范围.** 如果母公司只持有子公司的一部分股份，计算集团的企业价值时，为什么还要加上子公司其他股东所持股份的市值？

假设母公司持有子公司 $60\%$ 的普通股，控制这家子公司并将其纳入合并报表。抵销内部交易后，集团的息税折旧摊销前利润（EBITDA）包含子公司的全部 EBITDA。计算 [[ev-to-ebitda|EV/EBITDA]] 时，分子也要涵盖子公司的全部业务。

子公司的股权中，只有母公司持有的 $60\%$ 反映在母公司的普通股市值里，另外 $40\%$ 归集团外的股东。计算集团的企业价值时，除了加上这部分非控股权益的市值，还要按同一合并范围计入对外有息债务、扣除非经营资产。

## 性质

**还债和回购.** 乙的债务比甲多，企业价值也更高。如果乙只改变融资方式，企业价值会怎样变化？下面两个方案都从图中乙的财务状况出发。

假设两种方案中的交易都按公允市价成交，投资计划、经营现金流和经营风险不变，原有债务中未偿还部分的市值也不变。暂不考虑利息抵税等税收影响、交易费用、财务困境成本以及交易向市场传递的新信息。

如果乙用全部超额现金偿还市值为 5 亿美元的债务，现金和债务市值就会等额减少，[[net-debt|净负债]]和普通股总市值都不变。

另一种方案是保留原有的超额现金，另借 5 亿美元，全部用于[[share-repurchase|回购]]普通股。借来的钱全付给卖出股票的股东，所以回购完成后，乙的资产总值与交易前相同。债务市值增加了 5 亿美元，普通股总市值就相应减少了 5 亿美元。以亿美元计，还债和借款回购后的企业价值分别为
$$
\begin{aligned}
100+55-0&=155,\\
95+65-5&=155.
\end{aligned}
$$
两种方案都没有改变经营业务的价值。不过，借款回购后，乙要优先偿付的债务本息增加了。同样的经营收益波动要由更少的权益资本承担，继续持股的股东面临的财务风险可能更高。

**负企业价值.** 当 $A>M+D+P+\mathrm{NCI}$ 时，按市价反推的企业价值为负。此时要核实扣除的现金中有多少使用受限、多少必须留作周转，再检查是否漏计了债务或其他义务。如果核实后企业价值仍为负，一种可能是市场预计持续亏损的经营业务会耗掉一部分现金。

**金融机构.** 银行吸收存款再放贷，保险公司承保后要为赔款计提准备金。存款和保险准备金这类负债与日常经营密不可分，很难像上例那样把融资和经营分开。分析银行和保险公司时，常直接估算股权价值，用[[price-book-ratio|市净率]]或[[price-earnings-ratio|市盈率]]作比较。

## 关联

估算企业价值时，如果用净负债代替 $D$，就要从 $A$ 中剔除已在计算净负债时扣过的超额现金，避免重复扣减。

若在估值中把[[lease-accounting|租赁]]视为融资，就把相应的租赁负债计入 $D$。预测企业自由现金流时，不再把租金中的还本付息部分作为经营支出扣除。通过新增租赁取得资产的投入仍要计入再投资。

除了从市场报价反推企业价值，还可以从经营业务本身出发。采用[[discounted-cash-flow|贴现现金流估值]]时，把企业自由现金流按与其风险相符的资本成本折现，就能独立估计同一组经营业务的价值。再把定义式中的调整反过来，就能从[[enterprise-value-bridge|企业价值推算普通股价值]]。

# enterprise value

Companies A and B each have a market capitalization of USD 10 billion. A relies entirely on common equity for financing. B uses both common equity and interest-bearing debt. Both hold more cash than they need to operate, but B has less excess cash than A. If neither has any other nonoperating assets, which company’s operations does the market value more highly?

The market values B’s operations more highly. A’s common shareholders are its only capital providers. B’s lenders also have a claim on its assets, so we add the market value of B’s debt to its market capitalization. Subtracting each company’s excess cash from its total gives the value of its operations, or **enterprise value** (EV). B starts with a higher total and has less cash to subtract.

## Definition

**Enterprise value** (EV) is the value of a company’s operations to all its capital providers. Let $M$ denote the [[market-capitalization|market capitalization]] of the parent’s common stock and $P$ the market value of its [[preferred-stock|preferred stock]]. Let $D$ denote the market value of the group’s interest-bearing debt owed to outside creditors and $\mathrm{NCI}$ the market value of [[noncontrolling-interest|noncontrolling interests]] in consolidated subsidiaries.

Let $A$ be the value of the group’s nonoperating assets. Use market values as of the same date, estimating them when quotes are unavailable. With no other adjustments, enterprise value is
$$
\mathrm{EV}=M+D+P+\mathrm{NCI}-A.
$$

Here $A$ includes excess cash and separately valued assets whose income is excluded from operating profit, such as an investment in an associate accounted for under the [[equity-method|equity method]]. Cash needed to run the business remains part of operations.

## Examples

How much more are B’s operations worth than A’s? The two bars for each company represent the same total value. The upper bar shows how that value is divided among capital providers. The lower bar separates the value of operations from excess cash.

![In billions of US dollars, A has a market cap of 10 and no debt, with operations worth 7 and excess cash of 3. B has a market cap of 10 and debt of 6, with operations worth 15.5 and excess cash of 0.5.](#fig-1)
*The dashed line marks the right edge of both blue bars, which represent equal market capitalizations. The green bars show the value of each company’s operations.*

The market value of B’s debt is USD 6 billion higher, and B has USD 2.5 billion less excess cash to deduct. In billions of US dollars, the difference in enterprise value is
$$
\mathrm{EV}_B-\mathrm{EV}_A=6+2.5=8.5.
$$

**Consolidation.** Why does a group’s enterprise value include the value of shares of a subsidiary held by investors outside the group?

Suppose a parent owns $60\%$ of a subsidiary’s common shares, controls it and consolidates its accounts. Once the group eliminates intragroup transactions, its consolidated earnings before interest, taxes, depreciation and amortization (EBITDA) include all of the subsidiary’s EBITDA. The numerator of [[ev-to-ebitda|EV/EBITDA]] must cover all of those operations as well.

The parent’s market capitalization reflects its $60\%$ stake in the subsidiary. To account for the other $40\%$, we add the market value of the noncontrolling interest held by outside shareholders. We also include interest-bearing debt owed to outside creditors and deduct nonoperating assets across the same consolidated group.

## Properties

**Debt repayment and share repurchases.** B has both more debt and a higher enterprise value than A. What if B changes only how it finances its business? Consider two alternatives, each starting from B’s position in the figure.

Assume both transactions would take place at fair market prices and leave B’s investment plans, operating cash flows and business risk unchanged. The market value of any existing debt left outstanding would also stay the same. Ignore any tax effects, including the interest tax shield, as well as transaction costs, the costs of financial distress and any information either transaction might convey to the market.

B could use its entire USD 0.5 billion of excess cash to retire debt with the same market value. The equal reductions in cash and debt would leave both [[net-debt|net debt]] and market capitalization unchanged.

Alternatively, B could keep its excess cash and borrow USD 0.5 billion to [[share-repurchase|repurchase common shares]]. The borrowed funds would go straight to the selling shareholders, leaving B’s assets worth as much as before. With debt worth USD 0.5 billion more, the market value of common equity would fall by the same amount. The first line shows EV after debt repayment and the second after the buyback. Amounts are in billions of US dollars.
$$
\begin{aligned}
10+5.5-0&=15.5,\\
9.5+6.5-0.5&=15.5.
\end{aligned}
$$
Neither transaction would change the value of B’s operations. The debt-financed buyback would increase principal and interest payments, which take priority over distributions to shareholders. A smaller equity base would absorb the same fluctuations in operating earnings. The remaining shareholders could therefore bear more financial risk even with no change in business risk.

**Negative EV.** Implied EV is negative when $A>M+D+P+\mathrm{NCI}$. Check how much of the cash deducted is restricted or needed to run the business and whether any obligations are missing. If EV is still negative, the market may expect continuing operating losses to consume some of the cash.

**Financial institutions.** Banks take deposits to fund lending. Insurers record liabilities for claims under the policies they issue. These liabilities are integral to the business, making it difficult to separate financing from operations. Analysts often value the equity of banks and insurers directly and compare [[price-book-ratio|price-to-book]] or [[price-earnings-ratio|price-to-earnings]] ratios.

## Connections

If you use net debt in place of $D$ to estimate EV, exclude from $A$ any excess cash already deducted from debt. Otherwise the same cash is deducted twice.

When treating [[lease-accounting|leases]] as financing in a valuation, include the related liabilities in $D$. In forecasts of free cash flow to the firm, exclude the principal and interest portions of lease payments from operating expenses. Assets acquired under new leases still count as reinvestment.

Market prices give us one estimate of the value of operations. An independent estimate comes from [[discounted-cash-flow|discounted cash flow valuation]]. We discount free cash flow to the firm at a cost of capital that reflects the risk of those cash flows. Reversing the adjustments in the EV calculation then gives us the [[enterprise-value-bridge|value of the common shares]].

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
