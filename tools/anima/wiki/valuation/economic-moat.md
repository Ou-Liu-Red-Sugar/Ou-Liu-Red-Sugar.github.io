+++
order = 7
catalog_order = 490
related = ["roic", "switching-cost", "pricing-power", "network-effect", "terminal-value", "ai-disintermediation-and-loyalty"]
keywords = ["竞争优势", "竞争优势期", "CAP"]
passages = [
  { url = "/zh/notebook/business-portfolios-shared-resources/#nb-d08-shared-interface", order = 149 },
  { url = "/zh/notebook/competition-pricing-power-substitution/#nb-d04-scarcity-vs-moat", order = 165 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/business-portfolios-shared-resources/"
zh = "NB-D08 · 业务集合与共享资源"
en = "NB-D08 · Business Portfolios and Shared Resources"

[[sources]]
collection = "notebook"
url = "/zh/notebook/competition-pricing-power-substitution/"
zh = "NB-D04 · 竞争、定价权与替代"
en = "NB-D04 · Competition, Pricing Power and Substitution"

[[references]]
author = "Morningstar"
title = "Morningstar Equity Research Methodology"
url = "https://www.morningstar.com/content/dam/marketing/shared/research/methodology/705988Morningstar_Equity_Research_Methodology.pdf"
lang = "en"
locators = [
  { page = 1, locator = "The economic moat rating" },
  { page = 2, locator = "Sources of economic moats" },
]

[[references]]
author = "Costco Wholesale Corporation"
title = "FY 2025 Form 10-K"
url = "https://www.sec.gov/Archives/edgar/data/909832/000090983225000101/cost-20250831.htm"
lang = "en"
locators = [
  { locator = "Item 1, Business and Membership · Item 7, Membership Fees" },
]

[[references]]
author = "Michael J. Mauboussin and Dan Callahan"
title = "Competitive Advantage Period: The Neglected Value Driver"
url = "https://www.morganstanley.com/im/publication/insights/articles/article_theneglectedvaluedriver_ltr.pdf"
lang = "en"
locators = [
  { page = 1, locator = "Definition of CAP" },
]
+++

# 经济护城河

一家服装厂率先用上自动裁剪机。即使算上机器折旧，每件衣服的加工成本也比原来低。手头这批订单的价格已经谈妥，成本降了，工厂就能多赚一些毛利。

到了下一轮招标，如果同行也买到同样的机器，掌握了同样的工艺，各家工厂就可能竞相降价。这样一来，机器省下的钱就有一部分让给了买方。

买机器也要占用资金。工厂能留下的那部分收益，够不够补偿这笔资金的成本？要判断这家厂有没有**经济护城河**，还得看它有什么优势让同行难以赶上，靠这项优势能否长期赚取高于资本成本的回报。

## 定义

**经济护城河**（economic moat）指能让企业的[[roic|投入资本回报率]]（ROIC）长期高于[[wacc-and-discount-rate|加权平均资本成本]]（WACC）的竞争优势。

这种优势有时来自较低的单位成本。例如，如果一个地区的需求只能支持少数几家厂商达到经济规模，新进入者就很难把单位成本降到同样低的水平。有些企业靠较高的[[switching-cost|转换成本]]或[[network-effect|网络效应]]留住老顾客。专利保护或品牌信誉则可能给企业带来[[pricing-power|定价权]]。

## 例子

**仓储式会员店.** 服装厂的同行可以买到同样的裁剪机，掌握同样的工艺。如果成本优势来自几项做法的相互配合，同行只学其中一项，也能把成本降到同样低吗？

Costco Wholesale（`COST`）在 2025 财年年报中解释了它的仓储式会员店怎样维持低价。每类商品只选少数几款，采购量就能集中到这些商品上。公司靠大批量采购、高效配送和减少店内搬运来降低成本。低价又有助于扩大销量，加快库存周转，让公司在较低的毛利率下也能获利。

顾客买东西省了钱，每年还要交一笔会费。有多少会员愿意续费？截至 2025 年 8 月 31 日，`COST` 披露的美加两国合计续费率为 $92.3\%$，全球为 $89.8\%$。

这两个比率按报告日前第 7 至第 18 个月的续费情况滚动计算，不含商业会员另付年费的附加持卡人。为什么不算最近六个月？`COST` 解释，逾期续费的会员绝大多数会在到期后六个月内补交会费。为留出这段时间，最近六个月到期的会员即使已经续费，也暂不计入。

续费率本身还不能告诉我们会员为什么续费。要看低价是否有助于留住会员，可以先比较同一个家庭在不同零售商购买同一篮子商品的全年开销，把会费也算进去。若会员店的价格优势在一些地区扩大、在另一些地区缩小，两类地区的续费率各有什么变化？

各地续费率的差别还可能与入会渠道有关。`COST` 在年报中提到，线上入会的会员平均续费率略低。如果某地线上入会的会员占比更高，当地的总体续费率就可能偏低。把会员按入会渠道分组，再在每一组内比较各地的续费率，就能减少这种影响。

即使低价确实能留住会员，同行能不能长期卖得一样便宜？要回答这个问题，还得比较相近销量下各家零售商的采购、配送和门店成本。

## 性质

**经济利润.** 零售商开店、备货也要占用资金。按这样的低价卖货，扣除占用资金的成本后，企业还能赚多少钱？记第 $t$ 年的[[nopat|税后经营利润]]为 $N_t$，期初[[invested-capital|投入资本]]为 $K_{t-1}>0$，当年的加权平均资本成本为 $r_t$。按期初资本计算，当年的投入资本回报率和经济利润（economic profit，EP）分别为
$$
\begin{aligned}
\mathrm{ROIC}_t&=\frac{N_t}{K_{t-1}},\\
\mathrm{EP}_t&=N_t-r_t K_{t-1}\\
&=(\mathrm{ROIC}_t-r_t)K_{t-1}.
\end{aligned}
$$
即使一家企业多年都有正的经济利润，要把它归因于某项竞争优势，还得说明这项优势如何提高收入、降低成本或节省投入资本，以及同行为什么难以赶上。

**超额回报的持续时间.** 假设甲、乙两家企业每年期初的投入资本都为 100 M 美元，净再投资均为零，年资本成本均为 $9\%$。甲起初的回报率比乙低，超额回报却维持得更久。把将来各年的经济利润折回今天再相加，哪一家的现值更高？

![甲在第 1 至第 25 年的投入资本回报率为 19%，乙在第 1 至第 3 年为 45%。此后两者均降至 9%，与资本成本相等。](#fig-1)
*横轴以年为单位。甲、乙的回报率曲线与资本成本线之间的垂直距离表示超额回报率。阴影标出甲取得超额回报的时期和幅度，面积未考虑折现。*

投入资本回报率降到资本成本时，经济利润就降为零。甲的经济利润在前 25 年保持不变，乙的经济利润在前 3 年保持不变。以下金额以 M 美元计。
$$
\begin{aligned}
\mathrm{EP}_{\text{甲}}&=100(19\%-9\%)=10,\\
\mathrm{EP}_{\text{乙}}&=100(45\%-9\%)=36.
\end{aligned}
$$
假设每年的经济利润都在年末取得，按 $9\%$ 的年折现率折回今天。一家企业若连续 $n$ 年每年都赚取经济利润 $E$，各年经济利润的现值就构成等比数列，合计为
$$
\begin{aligned}
\mathrm{PV}(E,n)
&=\sum_{t=1}^{n}\frac{E}{1.09^t}\\
&=E\,\frac{1-1.09^{-n}}{0.09}.
\end{aligned}
$$
分别代入甲、乙的金额和年数，得到
$$
\begin{aligned}
\mathrm{PV}_{\text{甲}}&=\mathrm{PV}(10,25)\approx98.23,\\
\mathrm{PV}_{\text{乙}}&=\mathrm{PV}(36,3)\approx91.13.
\end{aligned}
$$
乙在头三年每年都比甲多赚，但从第 4 年到第 25 年，只有甲还能赚取正的经济利润。即使折回今天，甲在这 22 年里多赚的部分也足以弥补头三年的差额。

**竞争的变化.** 现实中，企业能保持多久的超额回报？以服装厂为例，即使同行只剩几家大厂，若设备闲置的代价高，需求下滑时各厂仍可能降价争夺订单。判断企业能否凭借较高的行业集中度维持超额回报，要对照完整周期内的产能利用率、成交价和资本回报率。

对零售商来说，顾客购物方式的改变也可能削弱原有的优势。过去，有些顾客嫌比价麻烦，愿意在常去的商店多花一点钱。现在可以让 Agent 跨平台比价，商店能收取的溢价就可能缩小。判断会员店能否留住顾客，除了看顾客[[ai-disintermediation-and-loyalty|习惯从哪里下单]]，还得看哪些商品和服务值得他们再交一年会费。

## 关联

零售商在考虑开新店时，还得区分两个期限。老店的高回报还能维持多久？靠开新店赚取超额回报的机会又能持续多久？

Mauboussin 和 Callahan 所说的**竞争优势期**（competitive advantage period，CAP），指企业还能在多长时间内找到回报率高于资本成本的新投资。上图假设两家企业的净再投资都为零，画的是已有资本的回报。单看图中的 25 年和 3 年，推不出两家企业各自的竞争优势期。

估算[[terminal-value|终值]]时，如果假设新店能取得和老店一样的回报，就得看新址能吸引多少顾客，其中又有多少人是从同一家公司的其他门店转来的。估算新店给公司增加的利润时，还得扣掉老店因顾客转去新店而少赚的部分。

# economic moat

An apparel factory is the first in its market to install an automatic fabric cutter. Even after depreciation on the machine, each garment costs less to make. Since the factory has already agreed on prices for its current orders, it earns more gross profit on those orders.

By the next round of bidding, rivals may have bought the same machine and mastered the process. If they bid down prices, some of the savings pass to buyers.

The machine also ties up capital. Are the savings the factory keeps enough to cover the cost of that capital? To judge whether the factory has an **economic moat**, we need to know what rivals would struggle to copy and how that advantage could sustain returns above the cost of capital.

## Definition

An **economic moat** is a competitive advantage that allows a firm to sustain a [[roic|return on invested capital]] (ROIC) above its [[wacc-and-discount-rate|weighted average cost of capital]] (WACC) for an extended period.

Some firms enjoy a lasting cost advantage. For instance, if a local market is large enough for only a few producers to operate at efficient scale, an entrant may struggle to match their unit costs. Other firms retain customers because high [[switching-cost|switching costs]] or [[network-effect|network effects]] make switching products less attractive. Patent protection or a trusted brand may give a firm [[pricing-power|pricing power]].

## Examples

**Membership warehouses.** A rival factory can buy the same fabric cutter and learn to use it. What if low costs depend on several practices working together? Can a competitor match those costs by copying just one of them?

In its fiscal 2025 annual report, Costco Wholesale (`COST`) describes how it keeps prices low at its warehouse clubs. Limiting the selection in each category lets it concentrate orders on fewer products. Bulk purchasing, efficient distribution and less handling in stores reduce costs. Low prices in turn encourage high sales volumes and rapid inventory turnover, allowing the company to earn a profit even at low gross margins.

Access to those prices comes with an annual membership fee. What share of members renew? As of August 31, 2025, `COST` reported renewal rates of $92.3\%$ in the US and Canada combined and $89.8\%$ worldwide.

These rolling rates cover renewals seven to eighteen months before the reporting date and exclude additional paid cardholders on Business memberships. Why leave out the most recent six months? According to `COST`, the vast majority of late renewals occur within six months of expiration. To allow time for them, `COST` leaves out all memberships that expired in the most recent six months, even those already renewed.

The rates alone cannot tell us why members renew. To investigate the role of low prices, compare what a household would spend on the same basket of goods over a year at different retailers, including membership fees. If the savings from shopping at the warehouse club grow in some regions and shrink in others, how do renewal rates change in each group?

Regional differences in renewal rates may also reflect how people joined. `COST` reports that members who sign up online renew at a slightly lower rate on average. A region with a larger share of online signups could therefore have a lower overall renewal rate. To allow for that difference, compare renewal rates across regions for members who joined through the same channel.

Even if low prices do keep members coming back, could rivals afford to match those prices over time? To find out, compare procurement, distribution and store costs at similar sales volumes.

## Properties

**Economic profit.** The retailer ties up capital in stores and inventory. At these low selling prices, what does it earn after covering the cost of that capital? Let $N_t$ be [[nopat|net operating profit after tax]] for year $t$, $K_{t-1}>0$ opening [[invested-capital|invested capital]] and $r_t$ the weighted average cost of capital for that year. Using opening capital, we can calculate ROIC and economic profit (EP) as follows.
$$
\begin{aligned}
\mathrm{ROIC}_t&=\frac{N_t}{K_{t-1}},\\
\mathrm{EP}_t&=N_t-r_t K_{t-1}\\
&=(\mathrm{ROIC}_t-r_t)K_{t-1}.
\end{aligned}
$$
To attribute years of positive economic profit to a particular advantage, we need to show how it raises revenue, cuts costs or reduces the capital needed to run the business. We also need to explain why rivals struggle to catch up.

**Duration of excess returns.** Suppose A and B each begin every year with USD 100 million of invested capital. Neither makes any net reinvestment, and both have an annual cost of capital of $9\%$. A earns a lower return at first but sustains excess returns for longer. Which firm’s economic profits are worth more today?

![A earns 19% on invested capital in years 1 through 25. B earns 45% in years 1 through 3. Each then earns the cost of capital of 9%.](#fig-1)
*The horizontal axis shows years. The vertical distance above the WACC line measures the excess return. The shaded region shows the size and duration of A’s excess return, before discounting.*

When the return on invested capital falls to the cost of capital, economic profit drops to zero. Until then, each firm earns a constant annual amount. For A in years 1–25 and B in years 1–3, annual economic profit in millions of US dollars is
$$
\begin{aligned}
\mathrm{EP}_A&=100(19\%-9\%)=10,\\
\mathrm{EP}_B&=100(45\%-9\%)=36.
\end{aligned}
$$
Suppose we discount each year’s economic profit from year-end at an annual rate of $9\%$. If a firm earns the same economic profit $E$ each year for $n$ years, the discounted amounts form a geometric series with sum
$$
\begin{aligned}
\mathrm{PV}(E,n)
&=\sum_{t=1}^{n}\frac{E}{1.09^t}\\
&=E\,\frac{1-1.09^{-n}}{0.09}.
\end{aligned}
$$
Using each firm’s annual economic profit and the number of years it lasts gives the following present values, in millions of US dollars.
$$
\begin{aligned}
\mathrm{PV}_A&=\mathrm{PV}(10,25)\approx98.23,\\
\mathrm{PV}_B&=\mathrm{PV}(36,3)\approx91.13.
\end{aligned}
$$
B earns more in each of the first three years. In years 4 through 25, only A earns positive economic profit. Even after discounting, the extra 22 years of economic profit more than make up for the initial shortfall.

**Changes in competition.** How long can a company sustain excess returns in practice? Consider the garment industry. Even with only a few producers left, the cost of idle equipment can prompt producers to cut prices to win orders in a downturn. Compare utilization, realized prices and returns on capital over a full cycle to assess whether concentration sustains excess returns.

A retailer can lose an advantage when shopping habits change. Customers who once paid a premium for the convenience of shopping at a familiar store may now use an AI agent to compare prices across platforms. That can erode the premium. For a warehouse club, it helps to look beyond [[ai-disintermediation-and-loyalty|where customers usually place orders]] and ask which goods and services still make membership worth renewing.

## Connections

A retailer considering new stores faces two questions. How long can its existing stores sustain high returns? How long can it keep finding new locations that will earn more than the cost of capital?

Mauboussin and Callahan define the **competitive advantage period** (CAP) as the time over which a company can find new investments that earn more than its cost of capital. The chart assumes no net reinvestment and shows returns on existing capital. The 25 years for A and 3 years for B therefore do not establish either firm’s CAP.

When estimating [[terminal-value|terminal value]], can we assume that new stores will earn the same returns as existing ones? That depends in part on how many customers each new location can attract. If some of those customers switch from the retailer’s own nearby stores, the lost profits at those stores reduce the profit the new location adds to the business.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[x=0.256cm,y=0.081cm,>=Stealth,every node/.style={font=\small}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \fill[sea!9] (0,9) rectangle (25,19);
  \draw[->,black!72] (0,0)--(28.5,0) node[right] {$t$};
  \draw[->,black!72] (0,0)--(0,51) node[above] {$\mathrm{ROIC}$};
  \foreach \x in {0,3,25}{
    \draw[black!70] (\x,0)--(\x,-0.85) node[below] {$\x$};
  }
  \foreach \y in {9,19,45}{
    \draw[black!70] (0,\y)--(-0.36,\y) node[left] {$\y\%$};
  }
  \draw[dotted,black!68] (3,0)--(3,9) (25,0)--(25,9);
  \draw[black!45,line width=0.7pt] (0,9)--(28,9);
  \draw[sea,line width=1.12pt] (0,19)--(25,19)--(25,9)--(28,9);
  \draw[rust,dashed,line width=1.12pt] (0,45)--(3,45)--(3,9)--(28,9);
  \node[above,text=sea] at (15,19) {甲};
  \node[right,text=rust] at (3.3,41) {乙};
  \node[below,text=black!80] at (14,9) {$\mathrm{WACC}$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[x=0.256cm,y=0.081cm,>=Stealth,every node/.style={font=\small}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \fill[sea!9] (0,9) rectangle (25,19);
  \draw[->,black!72] (0,0)--(28.5,0) node[right] {$t$};
  \draw[->,black!72] (0,0)--(0,51) node[above] {$\mathrm{ROIC}$};
  \foreach \x in {0,3,25}{
    \draw[black!70] (\x,0)--(\x,-0.85) node[below] {$\x$};
  }
  \foreach \y in {9,19,45}{
    \draw[black!70] (0,\y)--(-0.36,\y) node[left] {$\y\%$};
  }
  \draw[dotted,black!68] (3,0)--(3,9) (25,0)--(25,9);
  \draw[black!45,line width=0.7pt] (0,9)--(28,9);
  \draw[sea,line width=1.12pt] (0,19)--(25,19)--(25,9)--(28,9);
  \draw[rust,dashed,line width=1.12pt] (0,45)--(3,45)--(3,9)--(28,9);
  \node[above,text=sea] at (15,19) {A};
  \node[right,text=rust] at (3.3,41) {B};
  \node[below,text=black!80] at (14,9) {$\mathrm{WACC}$};
\end{tikzpicture}
```
