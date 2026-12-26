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

一家服装厂率先用上自动裁剪机。即使算上机器折旧，每件衣服的加工成本也比原来低。手头订单的价格已经谈妥，省下来的钱就成了工厂多赚的利润。

下一轮招标时，若同行也买到了同样的机器，掌握了同样的工艺，几家工厂就可能竞相降价。这样一来，节省的成本有一部分就让给了买方。要判断这家厂有没有**经济护城河**，还得看它能否凭借同行难以复制的优势，长期赚取高于资本成本的回报。

## 定义

**经济护城河**（economic moat）指能让企业的[[roic|投入资本回报率]]（ROIC）长期高于[[wacc-and-discount-rate|加权平均资本成本]]（WACC）的竞争优势。

这种优势有时来自较低的单位成本。比如一个地区的需求只够少数几家厂商达到经济规模，新进入者就很难把单位成本降到同样低的水平。有些企业靠较高的[[switching-cost|转换成本]]或[[network-effect|网络效应]]留住老顾客。专利保护或品牌信誉则可能给企业带来[[pricing-power|定价权]]。

## 例子

**仓储式会员店.** 服装厂的同行可以买到同样的裁剪机。仓储式会员店降低成本，往往要靠采购、配送和门店经营相互配合。竞争对手只照搬其中一项，还能省下同样多的钱吗？

Costco Wholesale（`COST`）在 2025 财年年报中解释了它怎样维持低价。每类商品只选有限的品种，采购量就能集中到少数几款上。低价有助于扩大销量，加快库存周转。再加上大批量采购、高效配送和较少的店内搬运，门店在较低的毛利率下也能获利。

低价对会员有多大吸引力？先看有多大比例的会员续了费。截至 2025 年 8 月 31 日，`COST` 披露的美加两国合计续费率为 $92.3\%$，全球为 $89.8\%$。

这两个比率按报告日前第 7 至第 18 个月的续费情况滚动计算，不含商业会员另付年费的附加持卡人。`COST` 说明，逾期续费的会员绝大多数在到期后六个月内续费。为留出这段时间，最近六个月到期的会员即使已经续费，也暂不计入。

单看续费率，还不知道会员为什么续费。要检验低价的作用，可以先比较一个家庭在不同零售商买同一篮子商品的全年开销，把会费也算进去。若有些地区的价差扩大，有些地区的价差缩小，还可以选取入会渠道相似的会员，比较各地续费率的变化。至于同行能否长期跟着降价，就得比较同等销量下的采购、配送和门店成本。

## 性质

**经济利润.** 扣除占用资本的成本，企业一年还赚了多少钱？记第 $t$ 年的[[nopat|税后经营利润]]为 $N_t$，期初[[invested-capital|投入资本]]为 $K_{t-1}>0$，年资本成本为 $r_t$。按期初资本计算，当年的投入资本回报率和经济利润（EP）分别为
$$
\begin{aligned}
\mathrm{ROIC}_t&=\frac{N_t}{K_{t-1}},\\
\mathrm{EP}_t&=N_t-r_t K_{t-1}\\
&=(\mathrm{ROIC}_t-r_t)K_{t-1}.
\end{aligned}
$$
即使一家企业多年都有正的经济利润，要把它归因于某项竞争优势，还得说明这项优势如何提高收入或降低成本，以及同行为什么难以赶上。

**超额回报的持续时间.** 假设甲、乙两家企业每年期初的投入资本都为 100 M 美元，净再投资均为零，年资本成本均为 $9\%$。甲起初的回报率比乙低，超额回报却维持得更久。把两家企业未来的经济利润分别折回今天，哪一家的现值更高？

![甲在第 1 至第 25 年的投入资本回报率为 19%，乙在第 1 至第 3 年为 45%。此后两者均降至 9%，与资本成本相等。](#fig-1)
*横轴以年为单位。甲从第 26 年起、乙从第 4 年起只能赚回资本成本。回报率曲线与资本成本线的垂直距离表示超额回报率。图中阴影的面积没有考虑折现。*

回报率降到资本成本时，经济利润就降为零。以 M 美元为单位，甲在前 25 年和乙在前 3 年每年的经济利润分别为
$$
\begin{aligned}
\mathrm{EP}_{\text{甲}}&=100(19\%-9\%)=10,\\
\mathrm{EP}_{\text{乙}}&=100(45\%-9\%)=36.
\end{aligned}
$$
假设每年的经济利润都在年末取得，按 $9\%$ 的年折现率折回今天，得到
$$
\begin{aligned}
\mathrm{PV}_{\text{甲}}&=10\,\frac{1-1.09^{-25}}{0.09}\approx98.23,\\
\mathrm{PV}_{\text{乙}}&=36\,\frac{1-1.09^{-3}}{0.09}\approx91.13.
\end{aligned}
$$
按现值比较，甲从第 4 年到第 25 年多赚的经济利润，足以弥补头三年比乙少赚的部分。

**竞争的变化.** 即使行业只剩几家大厂，若设备闲置的代价高，需求下滑时各厂仍可能降价争夺订单。判断企业能否凭借较高的行业集中度维持超额回报，要对照完整周期内的产能利用率、成交价和资本回报率。

零售商则可能因为顾客改变购物方式而失去优势。有些顾客过去嫌比价麻烦，愿意多花点钱。现在可以让 Agent 跨平台比价，这部分溢价就可能缩小。即使知道顾客[[ai-disintermediation-and-loyalty|习惯从哪里下单]]，也未必知道哪些商品和服务能让他们愿意再交一年会费。

## 关联

老店的高回报还能维持多久？靠开新店赚取超额回报的机会又能持续多久？这两个期限要分开估计。Mauboussin 和 Callahan 所说的**竞争优势期**（competitive advantage period，CAP），指企业还能在多长时间内找到回报率高于资本成本的新投资。上图假设两家企业的净再投资都为零，画的是已有资本的回报。单看图中的 25 年和 3 年，推不出两家企业各自的竞争优势期。

估算[[terminal-value|终值]]时，若假设新店也能长期取得老店的回报，就要看新址能否吸引足够多的顾客，新店的销售额又有多少是从附近老店转移过来的。

# economic moat

An apparel factory is the first to install an automatic fabric cutter. It has already agreed on prices for its current orders. Even after depreciation on the machine, each garment costs less to make, so the factory earns more on those orders.

By the next round of bidding, rivals may have bought the same machine and mastered the process. If they bid down prices, some of the savings pass to buyers. To decide whether the factory has an **economic moat**, we need to know what rivals would struggle to copy and how that advantage could sustain returns above the cost of capital.

## Definition

An **economic moat** is a competitive advantage that allows a firm to sustain a [[roic|return on invested capital]] (ROIC) above its [[wacc-and-discount-rate|weighted average cost of capital]] (WACC) for an extended period.

Some firms enjoy a lasting cost advantage. For instance, if a local market is large enough for only a few producers to operate at efficient scale, an entrant may struggle to match their unit costs. Other firms retain customers because high [[switching-cost|switching costs]] or [[network-effect|network effects]] make switching products less attractive. Patent protection or a trusted brand may give a firm [[pricing-power|pricing power]].

## Examples

**Membership warehouses.** A rival factory can buy the same fabric cutter. A warehouse club may depend on several practices working together to keep costs low. Can a rival match the savings by copying just one of them?

In its fiscal 2025 annual report, Costco Wholesale (`COST`) describes how it can sustain low prices. Carrying a limited selection concentrates purchases on fewer products. Low prices help generate large sales volumes and rapid inventory turnover. Combined with volume purchasing, efficient distribution and less handling in warehouses, this lets the company operate profitably at lower gross margins.

How much do members value those low prices? One place to start is the share of members who renew. As of August 31, 2025, `COST` reported renewal rates of $92.3\%$ in the US and Canada combined and $89.8\%$ worldwide.

These rolling rates cover renewals seven to eighteen months before the reporting date and exclude additional paid cardholders on Business memberships. According to `COST`, the vast majority of late renewals occur within six months of expiration. To allow for late renewals, `COST` leaves out all memberships that expired in the most recent six months, even those already renewed.

The rates alone cannot tell us why members renew. To investigate the role of low prices, compare what a household would spend on the same basket of goods over a year at different retailers, including any membership fees. If the price gap widens in some regions and narrows in others, we can compare changes in renewal rates across regions among members who joined through similar channels. Whether rivals can keep matching low prices depends in part on their procurement, distribution and store costs at comparable sales volumes.

## Properties

**Economic profit.** How much does the business earn after covering its cost of capital? Let $N_t$ be [[nopat|net operating profit after tax]] for year $t$, $K_{t-1}>0$ opening [[invested-capital|invested capital]] and $r_t$ the cost of capital for that year. Using opening capital, we can calculate ROIC and economic profit (EP) as follows.
$$
\begin{aligned}
\mathrm{ROIC}_t&=\frac{N_t}{K_{t-1}},\\
\mathrm{EP}_t&=N_t-r_t K_{t-1}\\
&=(\mathrm{ROIC}_t-r_t)K_{t-1}.
\end{aligned}
$$
To attribute years of positive economic profit to a particular advantage, we need to explain how that advantage raises revenue or reduces costs and why rivals struggle to catch up.

**Duration of excess returns.** Suppose A and B each begin every year with USD 100 million of invested capital. Neither makes any net reinvestment, and both have an annual cost of capital of $9\%$. A earns a lower return at first but sustains excess returns for longer. Which firm’s economic profits are worth more today?

![A earns 19% on invested capital in years 1 through 25. B earns 45% in years 1 through 3. Each then earns the cost of capital of 9%.](#fig-1)
*The horizontal axis shows years. A earns its cost of capital from year 26 onward and B from year 4 onward. The vertical gap above the WACC line measures the excess return. The shaded area does not account for discounting.*

Once the return on capital falls to the cost of capital, economic profit is zero. For A in years 1–25 and B in years 1–3, annual economic profit in millions of US dollars is
$$
\begin{aligned}
\mathrm{EP}_A&=100(19\%-9\%)=10,\\
\mathrm{EP}_B&=100(45\%-9\%)=36.
\end{aligned}
$$
Discounting each year’s economic profit from year-end at $9\%$ gives the following present values, also in millions of US dollars.
$$
\begin{aligned}
\mathrm{PV}_A&=10\,\frac{1-1.09^{-25}}{0.09}\approx98.23,\\
\mathrm{PV}_B&=36\,\frac{1-1.09^{-3}}{0.09}\approx91.13.
\end{aligned}
$$
Even after discounting, A’s extra 22 years of economic profit more than make up for its lower earnings in the first three years.

**Changes in competition.** Even in a concentrated industry, the cost of idle equipment can prompt producers to cut prices to win orders in a downturn. Compare utilization, realized prices and returns on capital over a full cycle to assess whether concentration sustains excess returns.

A retailer can lose an advantage when shopping habits change. Customers who once accepted a premium to avoid searching may use an AI agent to compare prices across platforms. That can erode the premium. [[ai-disintermediation-and-loyalty|Where customers usually place orders]] is a separate question from which products and services make a membership worth renewing.

## Connections

How long can existing stores sustain high returns? How much longer can the retailer open new stores that earn more than its cost of capital? The two periods can differ. Mauboussin and Callahan define the **competitive advantage period** (CAP) as the time over which a company can find new investments that earn more than its cost of capital. The chart assumes no net reinvestment and shows returns on existing capital. The 25 years for A and 3 years for B therefore do not establish either firm’s CAP.

A [[terminal-value|terminal value]] estimate that assumes new stores can match the returns of existing ones calls for two checks. Will each new location draw enough customers? How much of its sales will come at the expense of nearby stores?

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
