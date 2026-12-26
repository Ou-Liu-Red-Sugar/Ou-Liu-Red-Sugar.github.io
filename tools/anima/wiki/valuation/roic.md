+++
order = 1
catalog_order = 484
related = ["invested-capital", "nopat", "free-cash-flow", "reinvestment-rate", "wacc-and-discount-rate", "dupont-analysis", "economic-moat", "valuation-multiples-and-implied-expectations"]
aliases = ["ROIC"]
keywords = ["增量投入资本回报率", "ROIIC"]
passages = [
  { url = "/zh/notebook/business-portfolios-shared-resources/#nb-d08-unit-split", order = 148 },
  { url = "/zh/notebook/capital-allocation-incentives-per-share/#nb-e07-roic", order = 150 },
  { url = "/zh/notebook/profit-capex-cash/#nb-e03-four-rulers", order = 250 },
  { url = "/zh/notebook/tech-innovation-commercialization/#nb-d07-capex-payback", order = 299 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/profit-capex-cash/"
zh = "NB-E03 · 利润、资本开支与现金"
en = "NB-E03 · Profit, CapEx and Cash"

[[sources]]
collection = "notebook"
url = "/zh/notebook/capital-allocation-incentives-per-share/"
zh = "NB-E07 · 资本配置、激励与每股结果"
en = "NB-E07 · Capital Allocation and Per-Share Outcomes"

[[references]]
author = "Costco Wholesale Corporation"
title = "Fiscal 2026 results"
url = "https://www.sec.gov/Archives/edgar/data/909832/000090983226000084/costex9918-k92426.htm"
lang = "en"
locators = [
  { locator = "Consolidated Statements of Income · 52 weeks ended August 30, 2026" },
]

[[references]]
author = "Aswath Damodaran"
title = "The Fundamental Determinants of Growth"
url = "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/valquestions/growth.htm"
lang = "en"
locators = [
  { locator = "Growth in Operating Income" },
]
+++

# 投入资本回报率

两家零售商一年赚到的税后经营利润一样多，甲平均占用的经营资金却只有乙的一半。按每一元资金赚到的利润算，甲的**投入资本回报率**（return on invested capital，ROIC）就是乙的两倍。

开店的钱既有股东投入的，也有从银行借来的。利息是债权人取得的回报。要看两方的资金合起来赚了多少，计算税后经营利润时就不扣利息，也不计利息抵税带来的好处。

## 定义

设一家非金融企业第 $t$ 年的[[nopat|税后经营利润]]（net operating profit after tax，NOPAT）为 $\mathrm{NOPAT}_t$，同一业务全年平均占用的[[invested-capital|投入资本]]为 $\overline{\mathrm{IC}}_t$。本条采用的**投入资本回报率**为
$$
\mathrm{ROIC}_t=\frac{\mathrm{NOPAT}_t}{\overline{\mathrm{IC}}_t}.
$$
计算税后经营利润时，按不扣利息的经营所得计税。投入资本按账面价值计算，等于经营资产减去无息经营负债。它由[[working-capital|经营性净营运资本]]和长期经营净资产组成。

计算全年平均投入资本时，按各笔资金实际占用的时间加权。若年内投入资本变动较为均匀，可以用年初和年末余额的平均数估算全年平均值。记年末余额为 $\mathrm{IC}_t$，则
$$
\overline{\mathrm{IC}}_t\approx\frac{\mathrm{IC}_{t-1}+\mathrm{IC}_t}{2}.
$$

## 例子

**年末购店.** 假设第一年，甲的老店全年占用 100 万元，乙的门店全年占用 200 万元。两家各赚了 20 万元税后经营利润。以下算式中的金额以万元计，甲、乙的回报率分别为
$$
\begin{aligned}\mathrm{ROIC}_A&=\frac{20}{100}=20\%,\\ \mathrm{ROIC}_B&=\frac{20}{200}=10\%.\end{aligned}
$$

就在第一年结束的那一刻，甲花了 25 万元买下一家店，此前并未为这家店投入资金。新店第二天开始为甲营业。这笔钱该怎样计入第一年的平均投入资本？

![第一年，甲的老店占用 100 万元。年末甲投入 25 万元买下新店。从第二年起，两部分资本合计 125 万元。](#fig-1)
*甲买下新店的投资已经计入年末余额，第一年的利润却全由老店赚得。金额以万元计。*

用年末余额作分母，相当于多算了新店一整年的资金占用。取年初和年末余额的平均数，仍会多算半年。两种算法分别得到
$$
\frac{20}{125}=16\%,\qquad\frac{20}{(100+125)/2}\approx17.78\%.
$$
按资金实际占用的时间加权，第一年平均占用的仍是 100 万元，回报率仍为 $20\%$。

**新店的回报.** 第二年各店占用的资本不变，老店的税后经营利润仍是 20 万元。甲新增的 1.5 万元税后经营利润全部来自新店。将这笔增量利润与买店的投入相比，就得到这次收购的**增量投入资本回报率**（ROIIC）。甲全部门店和新店的回报率分别为
$$
\begin{aligned}\mathrm{ROIC}_2&=\frac{20+1.5}{100+25}=17.2\%,\\ \mathrm{ROIIC}&=\frac{1.5}{25}=6\%.\end{aligned}
$$
若新店的[[wacc-and-discount-rate|加权平均资本成本]]为 $10\%$，收购后的第一个完整年度，新店的经济利润为
$$
1.5-25\times10\%=-1.
$$
新店虽然盈利，离补偿资本成本还差 1 万元。

## 性质

**周转率与利润率.** 一元资本在一年里能带来多少收入？每一元收入又能留下多少税后经营利润？记同一年的营业收入为 $S>0$，借用 [[dupont-analysis|DuPont 分析]]的方法，可以把这两项分别写成投入资本周转率和税后经营利润率。两者相乘时，收入恰好约去，得到
$$
\mathrm{ROIC}=\frac{S}{\overline{\mathrm{IC}}}\times\frac{\mathrm{NOPAT}}{S}.
$$
因此即使利润率很低，只要同样的资本能带来足够多的销售收入，回报率仍然可以很高。

以 Costco Wholesale（`COST`）为例。2026 财年业绩公告的合并利润表列示，含会员费的总收入为 3,031.54 亿美元，营业利润为 116.85 亿美元。假设经营所得税率为 $25\%$，不另作租赁调整，估算的税后经营利润率为
$$
\frac{116.85\times(1-25\%)}{3{,}031.54}\approx2.89\%.
$$
要算 `COST` 的 ROIC，还得从资产负债表等资料估算同期平均投入资本。

**投入资本的调整.** 甲评估买店的回报时，投入资本应包括收购形成的商誉。若比较不同门店本身的经营效率，可以另算剔除商誉后的回报率。研发支出的处理也会影响比较。若把原来计入费用的研发支出视为投资，就要把尚未摊销的研发资产计入投入资本。重算经营利润时，先加回当期研发费用，再扣除当期摊销，并相应调整所得税。

**再投资与增长.** 再看甲买下的新店。若把收购这家店的现金支出计入再投资，且甲第一年没有其他净再投资，当年的[[free-cash-flow|企业自由现金流]]（FCFF）为 $20-25=-5$ 万元。第二年新店贡献的利润使甲的税后经营利润增加了 $1.5/20=7.5\%$。为实现这样的增长，甲第一年的净再投资相当于当年税后经营利润的多少？

一般地，设原有业务每年赚取税后经营利润 $N>0$，本年净再投资 $I$ 从明年起取得年回报率 $R>0$。如果明年的利润增量全部来自这笔投资，那么次年税后经营利润增长率 $g$ 和本年的自由现金流满足
$$
\begin{aligned}gN&=RI,\\ \frac{\mathrm{FCFF}}{N}&=\frac{N-I}{N}=1-\frac{g}{R}.\end{aligned}
$$
对甲来说，式中的 $R$ 是新店的 $6\%$，因此
$$
\frac{I}{N}=\frac{7.5\%}{6\%}=125\%.
$$
再投资额超过了当年税后经营利润，所以企业自由现金流为负。若用全部门店的 $17.2\%$ 代替，就会低估这次增长所需的投入。

## 关联

老店的[[economic-moat|竞争优势]]能否延续到新店？如果老店的高周转率主要得益于当地客流量大，新店能否取得同样的回报，就得看新址的客流、销售额和所需投入。

用[[terminal-value|终值]]模型估算合理的[[valuation-multiples-and-implied-expectations|估值倍数]]时，也会遇到这个问题。沿用上面的假设，在当年税后经营利润和次年利润增长率均为正且给定时，新增资本的回报率越低，所需的再投资就越多，可供分配的现金也越少。

# return on invested capital

Two retailers earn the same after-tax operating profit in a year, but A employs, on average, half as much capital as B. A earns twice as much operating profit after tax per yuan of capital employed. Its **return on invested capital** (ROIC) is therefore twice B’s.

A store may use both shareholders’ money and bank loans. Interest is part of the return to lenders. To measure what the business earns on both sources of capital, we calculate operating profit after tax without deducting interest or counting the tax savings it generates.

## Definition

For a nonfinancial company, let $\mathrm{NOPAT}_t$ denote [[nopat|net operating profit after tax]] in year $t$. Let $\overline{\mathrm{IC}}_t$ be average [[invested-capital|invested capital]] in the same operations during that year. We calculate **return on invested capital** as
$$
\mathrm{ROIC}_t=\frac{\mathrm{NOPAT}_t}{\overline{\mathrm{IC}}_t}.
$$
We calculate tax on operating income before deducting interest. Invested capital is the book value of operating assets less non-interest-bearing operating liabilities. It comprises [[working-capital|net operating working capital]] and net long-term operating assets.

We weight each invested capital balance by the fraction of the year it was in effect. If capital changes fairly evenly over the year, we can estimate the annual average from the opening and closing balances. Writing $\mathrm{IC}_t$ for the closing balance gives
$$
\overline{\mathrm{IC}}_t\approx\frac{\mathrm{IC}_{t-1}+\mathrm{IC}_t}{2}.
$$

## Examples

**Investing at year-end.** Throughout year one, A’s existing stores employ 1 million yuan in capital and B’s stores employ 2 million yuan. Each retailer earns 200,000 yuan in NOPAT. All monetary amounts in the formulas for A and B are in units of 10,000 yuan. Their returns are
$$
\begin{aligned}\mathrm{ROIC}_A&=\frac{20}{100}=20\%,\\ \mathrm{ROIC}_B&=\frac{20}{200}=10\%.\end{aligned}
$$

At the very end of year one, A buys a store for 250,000 yuan. No capital was committed to the purchase earlier. A starts operating the store the next day. How much of the investment should count toward average capital in year one?

![A’s existing stores employ 1 million yuan in year one. A invests 250,000 yuan at year-end. Total capital employed in year two is 1.25 million yuan.](#fig-1)
*The purchase is on A’s year-end balance sheet, but all of A’s profit for year one came from its existing stores. Amounts are in units of 10,000 yuan.*

Using the closing balance would count the investment for a full year. Averaging the opening and closing balances would still count it for half a year. The two estimates are
$$
\frac{20}{125}=16\%,\qquad\frac{20}{(100+125)/2}\approx17.78\%.
$$
The time-weighted average for year one is still 1 million yuan and the return is still $20\%$.

**Return on the new store.** In year two, capital at each store stays constant and A’s existing stores still earn 200,000 yuan in NOPAT. The entire 15,000 yuan increase in NOPAT comes from the new store. We can now compare A’s overall ROIC with the **return on incremental invested capital** (ROIIC) for the acquisition.
$$
\begin{aligned}\mathrm{ROIC}_2&=\frac{20+1.5}{100+25}=17.2\%,\\ \mathrm{ROIIC}&=\frac{1.5}{25}=6\%.\end{aligned}
$$
With a [[wacc-and-discount-rate|weighted average cost of capital]] of $10\%$, the store’s economic profit in the first full year under A’s ownership is
$$
1.5-25\times10\%=-1.
$$
The store earns a profit but falls 10,000 yuan short of covering its cost of capital.

## Properties

**Turnover and margin.** How much revenue does each dollar of capital generate in a year? How much operating profit is left after tax from each dollar of revenue? The first ratio is invested capital turnover and the second is the after-tax operating margin. Writing $S>0$ for annual revenue, we can use a [[dupont-analysis|DuPont decomposition]] to express ROIC as their product.
$$
\mathrm{ROIC}=\frac{S}{\overline{\mathrm{IC}}}\times\frac{\mathrm{NOPAT}}{S}.
$$
A business can earn a high return even on a thin margin if it generates enough sales per dollar of capital.

For example, the consolidated statement of income in Costco Wholesale’s (`COST`) fiscal 2026 earnings release shows USD 303.154 billion in total revenue, including membership fees, and USD 11.685 billion in operating income. Assuming a $25\%$ tax rate on operating income and making no further lease adjustments gives an estimated after-tax operating margin of
$$
\frac{11.685\times(1-25\%)}{303.154}\approx2.89\%.
$$
To calculate ROIC for `COST`, we still need to estimate average invested capital for the year using balance sheets and related disclosures.

**Adjustments to invested capital.** When assessing the return on a purchase like A’s, include any goodwill from the acquisition in invested capital. A separate return excluding goodwill can help compare operating efficiency across stores. The treatment of research and development also affects comparisons. If we capitalize research and development (R&D) costs that were originally expensed, we include the unamortized balance in invested capital. To recalculate NOPAT, we add back the period’s R&D expense, deduct amortization and adjust taxes accordingly.

**Reinvestment and growth.** Consider A’s new store again. If net reinvestment includes the cash acquisition and there is no other net investment in year one, [[free-cash-flow|free cash flow to the firm]] (FCFF) is $20-25=-5$ in units of 10,000 yuan. In year two, the store increases A’s NOPAT by $1.5/20=7.5\%$. How large was the reinvestment needed to achieve that growth relative to A’s NOPAT in year one?

More generally, suppose existing operations continue to earn annual NOPAT of $N>0$. This year's net reinvestment $I$ earns an annual return $R>0$ starting next year. If all the increase in earnings comes from that investment, next year's NOPAT growth rate $g$ and this year's free cash flow satisfy
$$
\begin{aligned}gN&=RI,\\ \frac{\mathrm{FCFF}}{N}&=\frac{N-I}{N}=1-\frac{g}{R}.\end{aligned}
$$
For A, $R$ is the new store's $6\%$, so
$$
\frac{I}{N}=\frac{7.5\%}{6\%}=125\%.
$$
Reinvestment exceeded that year's NOPAT, making FCFF negative. Using the $17.2\%$ return across all stores would understate the investment needed to achieve that growth.

## Connections

Do the [[economic-moat|competitive advantages]] of existing stores extend to new locations? If heavy foot traffic accounts for high capital turnover at existing stores, an estimate for a new location needs to reflect local traffic, expected sales and the capital required.

The same question arises when using a [[terminal-value|terminal value]] model to estimate a justified [[valuation-multiples-and-implied-expectations|valuation multiple]]. Under the assumptions above, for a given positive NOPAT and a given positive growth rate, a lower return on new investment requires more reinvestment, leaving less free cash flow.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[>=Stealth, every node/.style={font=\small}]
  \fill[teal!10] (0,0) rectangle (4,1.25); \fill[orange!14] (4,0) rectangle (8,1.25);
  \draw[->,black!75,thick] (-0.15,0) -- (8.28,0);
  \draw[teal!70!black,thick] (0,1.25) -- (4,1.25); \draw[red!68!black,thick] (4,1.25) -- (8,1.25);
  \node[above] at (2,1.32) {第一年}; \node[above] at (6,1.32) {第二年};
  \node[align=center,text=teal!70!black] at (2,.64) {老店\\[2pt]$100$};
  \node[align=center,text=red!68!black] at (6,.64) {老店和新店\\[2pt]$100+25=125$};
  \draw[dashed,black!70] (4,1.7) -- (4,0); \fill[black!70] (4,0) circle(1.7pt);
  \draw[->,red!68!black,thick] (4,-.62) node[below] {年末购店 $+25$} -- (4,-.1);
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[>=Stealth, every node/.style={font=\small}]
  \fill[teal!10] (0,0) rectangle (4,1.25); \fill[orange!14] (4,0) rectangle (8,1.25);
  \draw[->,black!75,thick] (-0.15,0) -- (8.28,0);
  \draw[teal!70!black,thick] (0,1.25) -- (4,1.25); \draw[red!68!black,thick] (4,1.25) -- (8,1.25);
  \node[above] at (2,1.32) {Year 1}; \node[above] at (6,1.32) {Year 2};
  \node[align=center,text=teal!70!black] at (2,.64) {Existing stores\\[2pt]$100$};
  \node[align=center,text=red!68!black] at (6,.64) {All stores\\[2pt]$100+25=125$};
  \draw[dashed,black!70] (4,1.7) -- (4,0); \fill[black!70] (4,0) circle(1.7pt);
  \draw[->,red!68!black,thick] (4,-.62) node[below] {Store purchase at year-end $+25$} -- (4,-.1);
\end{tikzpicture}
```
