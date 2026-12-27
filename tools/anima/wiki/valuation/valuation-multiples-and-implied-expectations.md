+++
order = 13
catalog_order = 496
related = ["price-earnings-ratio", "ev-to-ebitda", "discounted-cash-flow", "roic", "terminal-value", "enterprise-value-bridge", "stock-based-compensation", "margin-of-safety"]
aliases = ["倍数反推", "估值倍数与隐含预期反推", "反向现金流折现估值", "反向贴现现金流估值", "反向 DCF"]
keywords = ["P/E 与 EV/EBIT 倍数", "Reverse DCF", "EV/NOPAT", "EV/FCF", "隐含增长率", "implied growth rate", "reverse discounted cash flow analysis"]
passages = [
  { url = "/learning/stochastic.pdf#page=208", order = 140 },
  { url = "/zh/notebook/value-composition-staged-discount-multiples/#nb-f03-multiple-trap", order = 320 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/value-composition-staged-discount-multiples/"
zh = "NB-F03 · 价值构成、分阶段折现率与倍数反推"
en = "NB-F03 · Value Composition and Staged Discounting"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=208"
zh = "随机过程与金融市场 PDF"
en = "Stochastic Processes and Financial Markets PDF"

[[references]]
author = "CFA Institute"
title = "Market-Based Valuation: Price and Enterprise Value Multiples"
url = "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/market-based-valuation-price-enterprise-value-multiples"
lang = "en"
locators = [
  { locator = "2026 Level II, Introduction and Summary" },
]

[[references]]
author = "Aswath Damodaran"
title = "Investment Valuation, 3rd ed., Chapter 12, Closure in Valuation"
url = "https://pages.stern.nyu.edu/~adamodar/pdfiles/val3ed/c12.pdf"
lang = "en"
locators = [
  { page = 10, locator = "Reinvestment in stable growth, p. 313" },
  { page = 11, locator = "Return on capital and the cost of capital, Illustration 12.2, p. 314" },
]
+++

# 估值倍数与隐含预期

按当前市价推算，甲、乙两家公司的企业价值都是各自下一年预计税后经营利润的 25 倍。同样是 25 倍，市场对两家公司的利润增长预期就一样吗？

假设两家公司都靠再投资增加利润。要维持同样的利润增速，新项目回报率较低的公司得把更大比例的利润投回去。这样一来，每赚一元利润，能留给股东和债权人的现金就少了。

## 定义

**估值倍数**是股权价值或企业价值与相应财务指标的比值。开头的倍数 $M$ 用今天的[[enterprise-value|企业价值]] $\mathrm{EV}_0$ 与未来一年的预计[[nopat|税后经营利润]]（NOPAT）相比。两者应涵盖同一范围的经营业务。将这笔利润记为 $N_1=\mathrm{NOPAT}_1>0$，则
$$
M=\frac{\mathrm{EV}_0}{N_1}.
$$
若从股价出发，先算出普通股市值，再[[enterprise-value-bridge|换算为企业价值]]。

给定利润增速、再投资需求和折现率，我们可以将[[discounted-cash-flow|未来现金流折现]]，估算企业价值。已知市价时，也可以倒过来问，其他假设不变，利润要增长多快，未来现金流的现值才等于市场给出的企业价值？

这种从价格反求增长率、利润率等条件的做法称为**反向现金流折现估值**（reverse DCF）。在所选模型和假设下，能解释这个价格的经营预期就是价格的**隐含预期**。

## 例子

**增长所需的再投资.** 先给甲、乙定同一个增长目标。假设两家公司第一年的税后经营利润都是 100 M 美元，第二年都要增至 106 M 美元。原有业务的利润不变，第二年增加的 6 M 美元全靠第一年末的净再投资。

甲、乙的[[roic|新增资本回报率]]分别为 $30\%$ 和 $9\%$，均为税后年回报率。要从第二年起每年多赚这 6 M 美元，两家公司第一年末各要投多少钱？把所需的净再投资额记为 $I$，下列金额以 M 美元计。
$$
\begin{aligned}
I_{\text{甲}}&=6/0.30=20,\\
I_{\text{乙}}&=6/0.09\approx66.67.
\end{aligned}
$$
同样赚到 100 M 美元，扣除净再投资后，甲还剩 80 M 美元的[[free-cash-flow|企业自由现金流]]（FCFF），乙只剩约 33.33 M 美元。

第一年，甲的净再投资占税后经营利润的 $20\%$，乙的这一比例约为 $66.67\%$。若要年年维持 $6\%$ 的利润增速，这两个比例会变吗？

记第 $t$ 年的税后经营利润为 $N_t$，年末的净再投资额为 $I_t$，[[reinvestment-rate|再投资率]]为 $b$。假设利润的年增长率 $g$ 和新增资本的税后年回报率 $R>0$ 保持不变。以往投资贡献的利润不变，下一年的利润增量全部来自第 $t$ 年末的净再投资，因而
$$
\begin{aligned}
N_{t+1}-N_t&=gN_t=RI_t,\\
b&=\frac{I_t}{N_t}=\frac{g}{R}.
\end{aligned}
$$
可见，只要 $g$ 和 $R$ 不变，再投资率就不变。企业自由现金流始终占税后经营利润的 $1-b$，也就按 $g$ 增长。第一年末的企业自由现金流为
$$
\mathrm{FCFF}_1=N_1(1-g/R).
$$

假设年资本成本 $r>0$ 不变，且 $0\le g<\min(r,R)$。其中 $g<R$ 保证净再投资小于当年利润，$g<r$ 保证各年现金流的折现值之和收敛。按[[terminal-value|永续增长公式]]估算今天的企业价值及其对应的倍数，得到
$$
\begin{aligned}
\mathrm{EV}_0&=\frac{\mathrm{FCFF}_1}{r-g},\\
M(g)&=\frac{1-g/R}{r-g}.
\end{aligned}
$$

若甲、乙的资本成本都是 $9\%$，利润每年都增长 $6\%$，模型给出的倍数分别为
$$
\begin{aligned}
M_{\text{甲}}&=\frac{1-0.06/0.30}{0.09-0.06}\approx26.7,\\
M_{\text{乙}}&=\frac{1-0.06/0.09}{0.09-0.06}\approx11.1.
\end{aligned}
$$
同样的利润增速下，甲每年能留下更多现金，算出的倍数也更高。与市场给出的 25 倍相比，甲略高，乙却低得多。

**从倍数反推增长率.** 保持各自的新增资本回报率和资本成本不变，只调整利润增速，能否解释市场给甲、乙的估值？图中用水平虚线标出 25 倍的市场报价，另画出新增资本回报率只有 $7\%$ 时的曲线。

![横轴为利润年增长率，纵轴为企业价值与下一年税后经营利润之比。甲的曲线在增长率约 5.77% 处与 25 倍的报价线相交。乙的倍数始终约为 11.1，第三条曲线从 11.1 倍向下。](#fig-1)
*资本成本为 9%。若新增投资每年只能赚取 7% 的回报，每多投一元，新增现金流的现值就不足一元。这样增长得越快，倍数反而越低。*

只有甲的曲线与市场报价线相交。要算出交点对应的增长率，先把倍数公式中含 $g$ 的项移到一边。
$$
(M-1/R)g=Mr-1.
$$
若 $M\ne1/R$，由此解得
$$
g=\frac{Mr-1}{M-1/R}.
$$
代入甲的数据，得到
$$
g=\frac{25\times0.09-1}{25-1/0.30}\approx5.77\%.
$$
这个增速低于资本成本和新增资本回报率，符合模型条件。

换成乙的数据，同一算式给出 $g=9\%$。这恰好等于资本成本，永续增长公式的分母为零，这个增速不符合模型条件。乙的新增资本回报率也等于资本成本。把 $R=r$ 代入原来的倍数公式，对所有允许的增速都有
$$
M(g)=\frac{1-g/r}{r-g}=\frac1r.
$$
所以图中乙的倍数始终约为 11.1。要解释市场给乙的 25 倍估值，光改增长率不够，还得重新考察资本成本、新增资本回报率或稳态假设。

## 性质

**有解的条件.** 市场给出的倍数改变时，图中代表报价的水平虚线也会随之移动。它与每家公司的曲线会有几个交点？当 $g=0$ 时，三条曲线都从 $M(0)=1/r$ 出发。固定 $r$ 和 $R$，对 $g$ 求导，得到
$$
M'(g)=\frac{1-r/R}{(r-g)^2}.
$$
若 $R>r$，倍数随增速上升。当 $g$ 逐渐接近 $r$ 时，倍数可以任意大，所以每个 $M\ge 1/r$ 都对应唯一的增速。

若 $R<r$，倍数随增速下降。当 $g$ 逐渐接近 $R$ 时，几乎全部利润都要用于再投资，倍数趋近于零。此时只有 $0<M\le 1/r$ 才有解，且解唯一。

这两种情形下，$1/R$ 都落在可取的倍数范围之外。若 $R=r$，就得到图中乙的水平线。只有 $M=1/r$ 与模型相符，且所有允许的增速都能解释它。

**财务指标的口径.** 若行情表里的 25 倍指的是[[price-earnings-ratio|市盈率]]（P/E），它比较的是普通股股价和每股收益。上面的倍数公式不适用于市盈率。[[ev-to-ebitda|EV/EBITDA]] 的分子仍是企业价值，分母则是尚未扣除利息、所得税、折旧和摊销的利润。即使倍数名称相同，也要分清分母用的是过去十二个月的业绩，还是未来一年的预测。

同一年的每股收益也会因费用处理不同而变化。例如，假设股价为 100 美元，两种算法采用相同的股数。剔除[[stock-based-compensation|股份支付]]费用时，每股收益为 4 美元，计入这笔费用时为 3 美元。对应的市盈率分别为
$$
\frac{100}{4}=25,\qquad \frac{100}{3}\approx33.3.
$$
股价没变，计入这笔费用后每股收益下降，市盈率随之升高。这两个倍数反映的都是股价与会计利润的关系。要估算股权自由现金流，还得考虑资本开支、营运资本变化和净借款等项目。

## 关联

回到甲公司。甲的企业价值是第一年预计税后经营利润的 25 倍。前面据此反推出的 $5.77\%$ 是永续增速。现在假设甲是一家连锁企业，只在未来十年开新店。老店的利润不变，新店从开业次年起每年的利润也保持不变。等最后一批新店开始贡献利润，公司利润就不再增长。要让今天的估值成立，甲在这十年里每年得开多少家店？

沿用 $9\%$ 的年资本成本。现有门店每年的税后经营利润合计为 100 M 美元，每年末的企业自由现金流也是 100 M 美元。新店一律在年末开业，每家投入 10 M 美元，从次年末起每年贡献税后经营利润和企业自由现金流各 3 M 美元。各家门店不会分走其他门店的生意，维持经营所需的投资已从自由现金流中扣除。

![首批新店在第一年末每家投入 10 M 美元，第二年末起每年收回 3 M 美元。末批新店在第十年末投入，到第十一年末才有第一笔净现金流入。](#fig-2)
*每行列出一家新店的现金流，单位为 M 美元。两家店在各自开业时的净现值相同，折回今天，末批新店要比首批多折现九年。*

每家新店开业后的净现金流入构成一笔永续年金，首笔款项在开业一年后收到。这笔年金在开业时的现值扣除开店投入，就是单店的净现值 $v$。以下金额以 M 美元计。
$$
v=\frac{3}{0.09}-10\approx23.33.
$$
设第一年至第十年每年末都开 $x$ 家店。每批新店在开业时的净现值都是 $xv$，第 $t$ 年末开业的一批要折现 $t$ 年。现有门店每年提供的现金流也是一笔永续年金。把它的现值与十批新店折回今天的净现值相加，得到
$$
\begin{aligned}
\mathrm{EV}_0(x)&=\frac{100}{0.09}+xv\sum_{t=1}^{10}\frac1{1.09^t}\\
&\approx1{,}111.11+149.75x.
\end{aligned}
$$
首批新店到第二年才贡献利润，第一年的税后经营利润仍是 100 M 美元。按市场给出的 25 倍计算，甲今天的企业价值为 $25\times100=2{,}500$ M 美元。令 $\mathrm{EV}_0(x)=2{,}500$，解得
$$
x\approx\frac{2{,}500-1{,}111.11}{149.75}\approx9.275.
$$

每年开 9 家店，算出的企业价值约为 2,459 M 美元。每年开 10 家则约为 2,609 M 美元。如果每年开店数相同，就没有恰好匹配报价的整数解。要达到或超过报价，每年至少要开 10 家。

如果甲每年最多只能找到 9 个合适的店址，这套假设下的估值就低于市价。评估[[margin-of-safety|安全边际]]时，还得查证甲的开店能力和单店回报。单凭价格，推不出市场给各个情景分配的概率。

# valuation multiples and implied expectations

At current market prices, Firms A and B each have an enterprise value of 25 times next year’s expected net operating profit after tax. Does the same multiple imply the same expectations for profit growth?

Suppose both companies grow by investing more capital. To achieve the same growth rate, the one earning a lower return on new capital must reinvest a larger share of its profit. Less of each dollar of profit is then available to shareholders and creditors.

## Definition

A **valuation multiple** is the ratio of equity value or enterprise value to a corresponding financial measure. The multiple $M$ above compares today’s [[enterprise-value|enterprise value]] $\mathrm{EV}_0$ with expected [[nopat|net operating profit after tax]] (NOPAT) for the next year, $N_1=\mathrm{NOPAT}_1>0$. Both cover the same operating businesses.
$$
M=\frac{\mathrm{EV}_0}{N_1}.
$$
If we start from a share price, we first calculate market capitalization and then [[enterprise-value-bridge|convert it to enterprise value]].

Given assumptions about profit growth, reinvestment needs and the discount rate, we can [[discounted-cash-flow|discount future cash flows]] to estimate enterprise value. Starting from the market price, we can reverse the calculation. Holding the other assumptions fixed, what growth rate would make the present value of those cash flows equal to the observed enterprise value?

Solving for growth, a profit margin or another input in this way is **reverse discounted cash flow analysis** (reverse DCF). The **implied expectations** are the operating assumptions consistent with the price under the chosen model.

## Examples

**Reinvestment and growth.** Suppose Firms A and B each expect NOPAT of USD 100 million in year one and aim for USD 106 million in year two. Profit from existing operations stays flat. All USD 6 million of additional profit must therefore come from new investment at the end of year one.

A earns an annual after-tax [[roic|return on new capital]] of $30\%$, while B earns $9\%$. How much must each invest at the end of year one to earn another USD 6 million a year? Denote the required net investment by $I$. The following amounts are in millions of US dollars.
$$
\begin{aligned}
I_A&=6/0.30=20,\\
I_B&=6/0.09\approx66.67.
\end{aligned}
$$
After reinvestment, A has USD 80 million in [[free-cash-flow|free cash flow to the firm]] (FCFF) and B has only about USD 33.33 million.

In year one, A reinvests $20\%$ of NOPAT and B about $66.67\%$. Would these percentages change if NOPAT continued to grow at $6\%$ a year?

Let $N_t$ be NOPAT in year $t$, $I_t$ net investment at year-end and $b$ the [[reinvestment-rate|reinvestment rate]]. Suppose the annual growth rate $g$ and the annual after-tax return on new capital $R>0$ stay constant. Earlier investments continue to earn the same annual profit, so the increase in NOPAT in year $t+1$ comes entirely from the investment at the end of year $t$.
$$
\begin{aligned}
N_{t+1}-N_t&=gN_t=RI_t,\\
b&=\frac{I_t}{N_t}=\frac{g}{R}.
\end{aligned}
$$
With $g$ and $R$ fixed, the reinvestment rate stays constant. FCFF therefore remains a constant fraction $1-b$ of NOPAT and grows at the same rate $g$. At the end of year one,
$$
\mathrm{FCFF}_1=N_1(1-g/R).
$$

Assume a constant annual cost of capital $r>0$ and restrict growth to $0\le g<\min(r,R)$. The condition $g<R$ leaves some NOPAT available as free cash flow, and $g<r$ ensures that the sum of discounted cash flows converges. The [[terminal-value|growing perpetuity formula]] gives the following enterprise value and multiple.
$$
\begin{aligned}
\mathrm{EV}_0&=\frac{\mathrm{FCFF}_1}{r-g},\\
M(g)&=\frac{1-g/R}{r-g}.
\end{aligned}
$$

If both firms have a $9\%$ cost of capital and NOPAT grows at $6\%$ a year in perpetuity, the model gives
$$
\begin{aligned}
M_A&=\frac{1-0.06/0.30}{0.09-0.06}\approx26.7,\\
M_B&=\frac{1-0.06/0.09}{0.09-0.06}\approx11.1.
\end{aligned}
$$

At the same growth rate, A generates more free cash flow each year. Its estimated multiple is just above the market multiple of 25, while B’s falls well short.

**Implied growth.** What growth rate, if any, would justify a multiple of 25 for each firm? Hold the cost of capital and each firm’s return on new capital fixed. The horizontal dashed line marks the market multiple. The chart also shows a third firm earning just $7\%$ on new capital.

![The vertical axis shows enterprise value divided by next year's NOPAT and the horizontal axis shows annual NOPAT growth. A reaches a multiple of 25 at about 5.77% growth. B stays at about 11.1 times. The third curve slopes downward from 11.1.](#fig-1)
*The cost of capital is fixed at $9\%$. At a $7\%$ return on new capital, each extra dollar invested generates less than a dollar of present value. Faster growth therefore reduces the multiple.*

Only A’s curve crosses the dashed line at 25. To find the growth rate at the intersection, collect the terms in $g$ on one side of the multiple equation.
$$
(M-1/R)g=Mr-1.
$$
Provided $M\ne1/R$, we can solve for $g$.
$$
g=\frac{Mr-1}{M-1/R}.
$$
For A, we obtain
$$
g=\frac{25\times0.09-1}{25-1/0.30}\approx5.77\%.
$$
This rate is below both A’s cost of capital and its return on new capital.

For B, the same calculation gives $g=9\%$. At that rate, growth equals the cost of capital and the denominator of the growing perpetuity formula is zero. B also earns exactly its cost of capital on new investment. Substituting $R=r$ into the original formula gives the same multiple for every admissible growth rate.
$$
M(g)=\frac{1-g/r}{r-g}=\frac1r.
$$
B’s multiple therefore stays at about 11.1 times next year’s NOPAT. No change in growth alone can explain a multiple of 25. We would have to revisit the cost of capital, the return on new investment or the steady-state assumption.

## Properties

**Existence of a solution.** If the market multiple changes, how many times can the dashed line intersect each firm’s curve? All three curves start at $M(0)=1/r$. Holding $r$ and $R$ fixed, we can see how the multiple changes with growth by differentiating with respect to $g$.
$$
M'(g)=\frac{1-r/R}{(r-g)^2}.
$$
When $R>r$, the multiple rises without bound as $g$ approaches $r$. Each $M\ge 1/r$ corresponds to exactly one growth rate.

When $R<r$, the multiple falls as growth increases. As $g$ approaches $R$, the firm must reinvest nearly all of NOPAT and the multiple approaches zero. There is exactly one solution for each $0<M\le 1/r$. Neither range includes $M=1/R$.

When $R=r$, we get the horizontal line for B. The only possible multiple is $M=1/r$, and every admissible growth rate gives that multiple.

**Matching values and earnings.** If the quoted multiple of 25 is a [[price-earnings-ratio|price-to-earnings ratio]] (P/E), it compares the share price with earnings per share (EPS). The formula for enterprise value relative to NOPAT does not apply. [[ev-to-ebitda|EV/EBITDA]] keeps enterprise value in the numerator but uses earnings before interest, taxes, depreciation and amortization in the denominator. Even multiples with the same name may use trailing twelve-month earnings or forecasts for the coming year.

EPS for the same year can also differ depending on which expenses are deducted. For example, suppose a share trades at USD 100. With the same share count in both calculations, EPS is USD 4 excluding [[stock-based-compensation|stock-based compensation]] and USD 3 including it. The corresponding P/E ratios are
$$
\frac{100}{4}=25,\qquad \frac{100}{3}\approx33.3.
$$
At the same share price, including the expense raises P/E from 25 to about 33.3. Both figures are earnings multiples. Estimating free cash flow to equity also requires information on capital spending, changes in working capital and net borrowing, among other items.

## Connections

For Firm A, an enterprise value of 25 times next year’s NOPAT implied perpetual growth of $5.77\%$. Now suppose A runs a retail chain and plans to open stores for just ten years. Profit at existing stores stays flat, and each new store earns a constant annual profit starting the year after it opens. Once the last group starts contributing, profit stops growing. How many stores would A need to open each year to justify today’s valuation?

Keep the annual cost of capital at $9\%$. At the end of each year, existing stores together generate USD 100 million in NOPAT and the same amount in FCFF. Each new store costs USD 10 million to open at year-end. Starting at the end of the following year, it adds USD 3 million to annual NOPAT and the same amount to annual FCFF in perpetuity. Stores do not take business from one another. Free cash flow is net of the investment needed to maintain operations.

![The first group of stores costs USD 10 million per store at the end of year one and generates USD 3 million per store each year from year two. The last group opens at the end of year ten and generates its first net cash inflow at the end of year eleven.](#fig-2)
*Each row shows one store’s cash flows in millions of US dollars. The net present value at opening is the same for each store, but the last group’s value must be discounted for nine more years.*

Each store’s annual net cash inflows form a level perpetuity starting one year after it opens. At opening, the net present value $v$ is the value of this perpetuity less the initial outlay. In millions of US dollars,
$$
v=\frac{3}{0.09}-10\approx23.33.
$$
Suppose A opens $x$ stores at the end of each of the first ten years. Each group has a net present value of $xv$ at opening, which we discount for $t$ years if the stores open at the end of year $t$. The cash flows from existing stores also form a level perpetuity. Adding its present value to the discounted values of all ten groups gives
$$
\begin{aligned}
\mathrm{EV}_0(x)&=\frac{100}{0.09}+xv\sum_{t=1}^{10}\frac1{1.09^t}\\
&\approx1{,}111.11+149.75x.
\end{aligned}
$$
The first new stores start contributing in year two, so year-one NOPAT is still USD 100 million. At 25 times that amount, the market values A’s operations at USD 2,500 million. Solving for the number of stores A would need to open each year gives
$$
x\approx\frac{2{,}500-1{,}111.11}{149.75}\approx9.275.
$$

Opening nine stores each year gives an enterprise value of about USD 2,459 million. Ten a year gives about USD 2,609 million. No fixed whole number of openings matches the valuation exactly. To meet or exceed it at a constant pace, A would need to open at least ten stores a year.

If the chain can find at most nine suitable sites each year, its estimated value under these assumptions falls short of the market price. Assessing the [[margin-of-safety|margin of safety]] calls for evidence on both the pace of openings and the return per store. Price alone cannot tell us what probability the market assigns to each scenario.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[x=.83cm,y=.15cm,>=Stealth,every node/.style={font=\small}]
  \draw[->, black!75] (0,0) -- (8.2,0) node[right] {$g$};
  \draw[->, black!75] (0,0) -- (0,35) node[above] {$M=\mathrm{EV}_0/\mathrm{NOPAT}_1$};
  \node[below left] at (0,0) {$0$};
  \foreach \g in {2,4} \draw (\g,0)--(\g,-.55) node[below] {$\g\%$};
  \draw[dashed,black!70, line width=.7pt] (0,25) node[left] {$25$} -- (6.4,25);
  \node[above] at (2.5,25) {市场估值};
  \draw[dashed,teal!65!black, line width=.7pt] (5.76923,25) -- (5.76923,0) node[below] {$5.77\%$};
  \draw[teal!65!black,line width=1pt,domain=0:6.4,samples=80] plot (\x,{100*(1-\x/30)/(9-\x)}) node[right] {甲 $R=30\%$};
  \draw[black!75,line width=.85pt] (0,11.1111) node[left] {$11.1$} -- (6.4,11.1111) node[right] {乙 $R=9\%$};
  \draw[red!65!black,line width=1pt,domain=0:6.4,samples=80] plot (\x,{100*(1-\x/7)/(9-\x)}) node[right] {$R=7\%$};
  \fill[black!75] (0,11.1111) circle (1.5pt);
  \fill[teal!65!black] (5.76923,25) circle (2pt);
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[x=.83cm,y=.15cm,>=Stealth,every node/.style={font=\small}]
  \draw[->, black!75] (0,0) -- (8.2,0) node[right] {$g$};
  \draw[->, black!75] (0,0) -- (0,35) node[above] {$M=\mathrm{EV}_0/\mathrm{NOPAT}_1$};
  \node[below left] at (0,0) {$0$};
  \foreach \g in {2,4} \draw (\g,0)--(\g,-.55) node[below] {$\g\%$};
  \draw[dashed,black!70, line width=.7pt] (0,25) node[left] {$25$} -- (6.4,25);
  \node[above] at (2.5,25) {Market multiple};
  \draw[dashed,teal!65!black, line width=.7pt] (5.76923,25) -- (5.76923,0) node[below] {$5.77\%$};
  \draw[teal!65!black,line width=1pt,domain=0:6.4,samples=80] plot (\x,{100*(1-\x/30)/(9-\x)}) node[right] {A $R=30\%$};
  \draw[black!75,line width=.85pt] (0,11.1111) node[left] {$11.1$} -- (6.4,11.1111) node[right] {B $R=9\%$};
  \draw[red!65!black,line width=1pt,domain=0:6.4,samples=80] plot (\x,{100*(1-\x/7)/(9-\x)}) node[right] {$R=7\%$};
  \fill[black!75] (0,11.1111) circle (1.5pt);
  \fill[teal!65!black] (5.76923,25) circle (2pt);
\end{tikzpicture}
```

```tikz fig-2 zh
\begin{tikzpicture}[x=1cm,y=1cm,>=Stealth,every node/.style={font=\small,inner sep=1.4pt}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \draw[black!70] (1.33,2.14)--(4.55,2.14);
  \draw[->,black!70] (5.33,2.14)--(8.72,2.14);
  \node at (0,2.4) {各年末};
  \foreach \x/\y in {2.1/第 1 年,3.68/第 2 年,6.23/第 10 年,7.86/第 11 年}{
    \draw[black!70] (\x,2.07)--(\x,2.21) node[above] {\y};
  }
  \node at (4.94,2.14) {$\cdots$};
  \node at (0,1.37) {首批新店};
  \node at (0,.43) {末批新店};
  \node[text=rust] (a) at (2.1,1.37) {$-10$};
  \node[text=sea] (b) at (3.68,1.37) {$+3$};
  \draw[->,black!65] (a.east)--(b.west);
  \node at (4.94,1.37) {$\cdots$};
  \node[text=sea] at (6.23,1.37) {$+3$};
  \node[text=sea] at (7.86,1.37) {$+3$};
  \node[text=rust] (c) at (6.23,.43) {$-10$};
  \node[text=sea] (d) at (7.86,.43) {$+3$};
  \draw[->,black!65] (c.east)--(d.west);
  \node[text=sea] at (8.80,1.37) {$\cdots$};
  \node[text=sea] at (8.80,.43) {$\cdots$};
\end{tikzpicture}
```

```tikz fig-2 en
\begin{tikzpicture}[x=1cm,y=1cm,>=Stealth,every node/.style={font=\small,inner sep=1.4pt}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \draw[black!70] (1.33,2.14)--(4.55,2.14);
  \draw[->,black!70] (5.33,2.14)--(8.72,2.14);
  \node at (0,2.4) {Year-end};
  \foreach \x/\y in {2.1/1,3.68/2,6.23/10,7.86/11}{
    \draw[black!70] (\x,2.07)--(\x,2.21) node[above] {\y};
  }
  \node at (4.94,2.14) {$\cdots$};
  \node at (0,1.37) {First cohort};
  \node at (0,.43) {Last cohort};
  \node[text=rust] (a) at (2.1,1.37) {$-10$};
  \node[text=sea] (b) at (3.68,1.37) {$+3$};
  \draw[->,black!65] (a.east)--(b.west);
  \node at (4.94,1.37) {$\cdots$};
  \node[text=sea] at (6.23,1.37) {$+3$};
  \node[text=sea] at (7.86,1.37) {$+3$};
  \node[text=rust] (c) at (6.23,.43) {$-10$};
  \node[text=sea] (d) at (7.86,.43) {$+3$};
  \draw[->,black!65] (c.east)--(d.west);
  \node[text=sea] at (8.80,1.37) {$\cdots$};
  \node[text=sea] at (8.80,.43) {$\cdots$};
\end{tikzpicture}
```
