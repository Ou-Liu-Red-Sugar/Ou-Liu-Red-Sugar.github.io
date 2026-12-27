+++
order = 4
catalog_order = 487
related = ["free-cash-flow", "wacc-and-discount-rate", "terminal-value", "enterprise-value-bridge", "margin-of-safety", "valuation-multiples-and-implied-expectations"]
aliases = ["DCF", "现金流折现法", "折现现金流估值"]
keywords = ["路径估值", "内在价值"]
passages = [
  { url = "/zh/notebook/value-composition-staged-discount-multiples/#nb-f03-value-layers", order = 317 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/value-composition-staged-discount-multiples/"
zh = "NB-F03 · 价值构成、分阶段折现率与倍数反推"
en = "NB-F03 · Value Composition and Staged Discounting"

[[references]]
author = "Amazon.com, Inc."
title = "Fourth Quarter 2022 Results"
url = "https://www.sec.gov/Archives/edgar/data/1018724/000101872423000002/amzn-20221231xex991.htm"
lang = "en"
locators = [
  { locator = "Free cash flow · Twelve months ended December 31, 2022" },
]

[[references]]
author = "Aswath Damodaran"
title = "Economic Value Added (EVA)"
url = "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/lectures/eva.html"
lang = "en"
locators = [
  { locator = "Economic profit and discounted cash flow" },
]

[[references]]
author = "CFA Institute"
title = "Free Cash Flow Valuation"
url = "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/free-cash-flow-valuation"
lang = "en"
locators = [
  { locator = "Free cash flow to the firm" },
]
+++

# 贴现现金流估值

一家公司打算建一座仓库。建造费今天就要付，运费却要在仓库投入使用后才能陆续省下来。要看省下的钱够不够抵偿建造费，先得知道这些钱今天值多少。

扣除税费和其他开支后，公司预计第一年末能净省 55 万元。按公司要求的年回报率 $10\%$ 计算，这 55 万元今天值多少？设这笔节省额的现值为 $x$ 万元，由复利公式得
$$
\begin{aligned}
1.10x&=55,\\
x&=\frac{55}{1.10}=50.
\end{aligned}
$$
把以后各年省下的钱也折回今天，和这 50 万元相加，就能把节省额的总现值与建造费相比。这就是**贴现现金流估值**（discounted cash flow，DCF）的思路。

## 定义

**贴现现金流估值**以资产未来各期预期净现金流的现值之和作为资产今天的估值。给企业的经营业务估值时，采用[[free-cash-flow|企业自由现金流]]，即满足再投资需要后，企业可分配给债权人和股东的现金。

记第 $t$ 年末的预期企业自由现金流为 $C_t$，该年的有效年[[wacc-and-discount-rate|折现率]]为 $r_t>-1$。折现率要与现金流的风险和币种相符。

从第一年末折回今天只需折现一次。更远的现金流则要按各年的折现率逐年往回折。第 $s$ 年末的 1 元在该年年初值 $1/(1+r_s)$ 元，因此把第 $t$ 年末的现金流折回今天，所用的折现因子为
$$
d_0=1,\qquad d_t=\prod_{s=1}^t\frac{1}{1+r_s}.
$$

如果只逐年预测到第 $T$ 年，往后的现金流怎么办？把第 $T+1$ 年起的预期现金流折到第 $T$ 年末，得到[[terminal-value|终值]] $\mathrm{TV}_T$。终值和 $C_T$ 都在第 $T$ 年末，要用同一个折现因子 $d_T$ 折回今天。今天的[[enterprise-value|经营价值]]为
$$
V_0=\sum_{t=1}^{T}d_t C_t+d_T\mathrm{TV}_T.
$$

## 例子

**仓库的建造与出售.** 假设公司今天支付 140 万元建造费。与不建仓库相比，公司预计头两年每年能净省 55 万元，其中已经扣除了运营成本、税费和后续投资。仍按年末收付计算，两年的折现率都是 $10\%$。

公司打算把仓库用到第二年末，当天把仓库交给买方并收取售款。扣除税费和出售成本后，预计能收回 66 万元。估值时，卖方能把第二年的净节省额和出售净收入都算进去吗？

![金额以万元计。今天投入 140。第一年末净节省 55，现值为 50。第二年末净节省 55，出售净收入 66，两笔钱的现值合计为 100。](#fig-1)
*绿色表示使用仓库每年省下的净额，橙色表示出售净收入。第二年末两笔现金流的折现期限相同。金额以万元计。*

可以。卖方在第二年仍使用仓库，所以这一年省下的运费归卖方。从第三年起，使用仓库的收益才归买方。卖方将出售净收入计为终值 $\mathrm{TV}_2$，$C_2$ 中就只计入当年使用仓库省下的净额。

仓库带来的未来现金流折现后合计为 $V_0$。从中扣除今天的建造费，得到项目的净现值（net present value，NPV）。以下金额以万元计。
$$
\begin{aligned}
V_0&=\frac{55}{1.10}+\frac{55+66}{1.10^2}=150,\\
\mathrm{NPV}&=150-140=10.
\end{aligned}
$$

**公司一年的自由现金流.** 公司在动工时就付了建造费，运费却是往后几年才省下来的。即使项目的净现值为正，建造支出也可能让公司当年的自由现金流变成负数。

如果一家公司披露的自由现金流为负，可以先查它扣除了哪些支出。以 Amazon.com（`AMZN`）2022 年第四季度业绩公告为例，全年经营活动现金流量净额为 467.52 亿美元。购置物业和设备的支出扣除出售所得和激励款后为 583.21 亿美元。按 `AMZN` 的口径，全年自由现金流（亿美元）为
$$
467.52-583.21=-115.69.
$$
这笔净流出说明当年的经营活动现金流量净额不足以支付购置物业和设备的净支出。若要用公司披露的自由现金流给经营业务估值，还要核对利息等项目的处理方法。例如，若经营活动现金流量净额已扣除利息支出，计算可供债权人和股东分配的企业自由现金流时，就要加回税后利息。

公司一年的收支也无法说明某座仓库值不值得建。判断这个项目，得逐年比较建与不建两种情形下的现金流，再将建成后各年差额的现值之和与建造费相比。

## 性质

**收付时点.** 实际上，运费常常是一年里陆续省下的。若现金流在年内大致均匀发生，可以近似看作年中收付。年折现率固定为 $r$ 时，折现因子改为
$$
d_{t-1/2}=(1+r)^{-(t-1/2)}.
$$
仓库出售款如果在年末一次付清，仍按年末折现。

**价格与通胀.** 假如预计运价会上涨，这一涨幅也会影响未来能省下的运费。用各年预计的价格估算现金流时，采用名义折现率。如果剔除通胀，按不变价格估算现金流，就用实际折现率。

**现金流的不确定性.** 有时连明年能收到多少钱也拿不准。比如，一种药品的专利已经到期，明年的销量取决于竞争对手多快进入市场。假设药企明年末有 $70\%$ 的概率从这种药品取得 100 M 美元的净现金流，有 $30\%$ 的概率只取得 20 M 美元。

假设适用于预期现金流的风险调整折现率为 $10\%$。按上述概率加权得到的预期现金流 $C_1$ 及其现值（M 美元）分别为
$$
\begin{aligned}
C_1&=0.70\times100+0.30\times20=76,\\
d_1C_1&=\frac{76}{1.10}\approx69.1.
\end{aligned}
$$
竞争导致的预期损失已经计入现金流。若再为扣除同一笔损失而提高折现率，就会重复计算。

**路径估值.** 在专利例子里，我们先按现实概率求出预期现金流，再按 $10\%$ 折现。

如果对不同经营路径分别设定折现率，本站的做法是先按各条路径的折现率求出相应的现值 $V_i$，再加权平均。记第 $i$ 条路径的相对权重为 $a_i\ge0$，至少有一个权重为正。只对列出的路径求和，归一化后的权重 $w_i$ 和估值 $V$ 为
$$
w_i=\frac{a_i}{\sum_j a_j},\qquad V=\sum_i w_iV_i.
$$

**终值的敏感性.** 仓库的卖方可以用出售净收入估算终值。如果企业在预测期后继续经营，终值就取决于此后各年的现金流。假设从第 $T+1$ 年起，现金流每年以固定速率 $g$ 增长。记稳态折现率 $r$ 与增长率之差为 $s=r-g>0$。给定稳态首年的现金流 $C_{T+1}>0$，永续增长模型给出的终值为
$$
\mathrm{TV}_T=\frac{C_{T+1}}{s}.
$$
折现率与增长率之差越小，终值对这一差额的变化越敏感。例如，$s$ 从 $5\%$ 降至 $4.5\%$ 时，终值上升约 $11.1\%$。同样缩小半个百分点，$s$ 从 $2.5\%$ 降至 $2\%$ 时，终值就会上升 $25\%$。

终值涨了这么多，经营价值会涨多少？如果前 $T$ 年的现金流和折现因子不变，经营价值的涨幅还取决于终值的现值原来占经营价值的比重。设调整前的经营价值 $V_0>0$，则
$$
\frac{\Delta V_0}{V_0}=\frac{d_T\mathrm{TV}_T}{V_0}\cdot\frac{\Delta\mathrm{TV}_T}{\mathrm{TV}_T}.
$$

**经济利润.** 计算企业自由现金流时，我们从[[nopat|税后经营利润]]中扣除净再投资。这笔投资怎样反映在下一年年初的[[invested-capital|投入资本]]里？

记第 $t$ 年末的投入资本为 $K_t$，当年的税后经营利润为 $N_t$。假设每年的净再投资额恰好等于当年投入资本的增量，现金流都在年末发生，资本成本和折现率均为常数 $r$。从当年的税后经营利润中扣除年初投入资本所需的回报，剩下的就是经济利润 $E_t$。于是
$$
\begin{aligned}
E_t&=N_t-rK_{t-1},\\
C_t&=N_t-(K_t-K_{t-1})\\
&=E_t+(1+r)K_{t-1}-K_t.
\end{aligned}
$$

利用 $d_t(1+r)=d_{t-1}$ 将最后一行折回今天，得到
$$
d_t C_t=d_t E_t+d_{t-1}K_{t-1}-d_t K_t.
$$
每年的期末投入资本就是下一年的期初投入资本。两者折回今天的金额相同，符号相反，所以从第一年加到第 $T$ 年，中间各期的资本项恰好抵消。加上终值的现值，经营价值就可以写成
$$
\begin{aligned}
V_0={}&K_0+\sum_{t=1}^{T}d_t E_t\\
&+d_T(\mathrm{TV}_T-K_T).
\end{aligned}
$$
只有当终值恰好等于第 $T$ 年末的投入资本时，最后一项才为零。终值高于投入资本时，差额的现值要加回去，低于投入资本时则要扣掉相应的现值。

如果把逐年预测的期限不断延长，最后一项会怎样？假设终值只包含同一组现金流中从第 $T+1$ 年起的部分，且各年现金流的现值之和收敛。那么 $d_T\mathrm{TV}_T$ 作为级数的余项趋于零。若还有 $d_TK_T\to0$，便得到
$$
V_0=K_0+\sum_{t=1}^{\infty}d_t E_t.
$$

## 关联

将企业自由现金流折现，得到的是经营价值。要算[[enterprise-value-bridge|普通股股权价值]]，还得加上非经营资产，扣除债务、优先股等其他索取权。若只需调整超额现金 $H$ 和债务 $D$，则
$$
\begin{aligned}
V_{\mathrm{equity}}&=V_0+H-D\\
&=V_0-(D-H).
\end{aligned}
$$
这里的[[net-debt|净债务]] $D-H$ 已经扣除了超额现金，算股权价值时不用再加一次。

专利例子采用现实概率和经过风险调整的折现率。如果可以用市场上交易的资产复制未来的支付，也能从这些资产的价格出发给这笔支付估值。在无套利市场中，以货币市场账户为计价基准，在相应的[[risk-neutral-measure|风险中性测度]]下对折现后的支付取期望，就得到这笔可复制支付的现值。给经营路径设定的主观权重不能直接当作风险中性概率。

# discounted cash flow

Suppose a company pays for a new warehouse today and expects to save on freight over the next few years. To compare those savings with the construction cost, the company needs to know what the savings are worth today.

After taxes and other costs, the company expects to save 550,000 yuan at the end of year one. At the company’s required annual return of $10\%$, how much are those savings worth today? Let $x$ be their present value in yuan. The compound interest formula gives
$$
\begin{aligned}
1.10x&=550{,}000,\\
x&=\frac{550{,}000}{1.10}=500{,}000.
\end{aligned}
$$
The first year’s net savings are worth 500,000 yuan today. **Discounted cash flow** (DCF) valuation applies the same principle to later years. The company can then compare the sum of the present values with the cost of construction.

## Definition

**Discounted cash flow** valuation estimates an asset’s value today by summing the present values of its expected future net cash flows. To value a company’s operations, we use [[free-cash-flow|free cash flow to the firm]], the amount available to lenders and shareholders after reinvestment.

Let $C_t$ be expected free cash flow to the firm at the end of year $t$. The effective annual [[wacc-and-discount-rate|discount rate]] $r_t>-1$ for that year must reflect the risk and currency of the cash flow.

For the first year’s savings, we discounted just once. For later cash flows, we work back one year at a time. One yuan at the end of year $s$ is worth $1/(1+r_s)$ yuan at the start of that year. Multiplying these one-year factors gives the discount factor from the end of year $t$ back to today.
$$
d_0=1,\qquad d_t=\prod_{s=1}^t\frac{1}{1+r_s}.
$$

What if the detailed forecast stops at year $T$? The [[terminal-value|terminal value]] $\mathrm{TV}_T$ is the value at the end of year $T$ of all expected cash flows from year $T+1$ onward. Because the terminal value and $C_T$ refer to the same date, we discount both using $d_T$. The [[enterprise-value|value of operations]] today is
$$
V_0=\sum_{t=1}^{T}d_t C_t+d_T\mathrm{TV}_T.
$$

## Examples

**Building and selling a warehouse.** Suppose the company pays 1.4 million yuan today to build the warehouse. It expects to spend 550,000 yuan less in each of the first two years than it would without the warehouse. These savings are net of operating costs, taxes and any further investment. We treat the savings as year-end cash flows and use a discount rate of $10\%$ in both years.

The company plans to use the warehouse through the end of year two. It will transfer ownership and collect the sale proceeds on that same day. It expects to receive 660,000 yuan net of taxes and selling costs. Can the seller count both the second year’s net savings and the net sale proceeds?

![In units of 10,000 yuan, the initial outlay is 140. Year one’s savings of 55 have a present value of 50. Year two’s savings of 55 plus sale proceeds of 66 have a present value of 100.](#fig-1)
*Green shows annual net savings and orange shows net sale proceeds. Both year-two amounts are discounted over the same period. Amounts are in units of 10,000 yuan.*

Yes. The seller keeps the savings from using the warehouse throughout year two. The buyer benefits from year three onward. We count the net sale proceeds as terminal value $\mathrm{TV}_2$, leaving only the second year’s net savings in $C_2$.

The warehouse’s value $V_0$ is the present value of these future cash flows. Subtracting the construction cost gives the project’s net present value (NPV). Amounts are in units of 10,000 yuan.
$$
\begin{aligned}
V_0&=\frac{55}{1.10}+\frac{55+66}{1.10^2}=150,\\
\mathrm{NPV}&=150-140=10.
\end{aligned}
$$

**A company’s annual free cash flow.** The construction bill falls due before the company starts saving on freight. Even a project with a positive NPV can push the company’s free cash flow below zero in the year of construction.

When a company reports negative free cash flow, it helps to check which expenditures it deducted. In its fourth-quarter 2022 earnings release, Amazon.com (`AMZN`) reported USD 46.752 billion in operating cash flow for the year. Purchases of property and equipment, net of sale proceeds and incentives, came to USD 58.321 billion. In billions of US dollars, the company’s annual free cash flow was
$$
46.752-58.321=-11.569.
$$
The shortfall tells us that operating cash flow did not cover net purchases of property and equipment that year. To use a company’s reported free cash flow to value operations, we need to check how it treats items such as interest. For example, if operating cash flow is net of interest expense, we add back after-tax interest to measure the cash available to both lenders and shareholders.

A company’s cash flow for one year cannot tell us whether it should build a particular warehouse. We need to compare cash flows year by year with and without the warehouse, then weigh the present value of the incremental cash flows after construction against the construction cost.

## Properties

**Timing.** Freight savings may accrue throughout the year. For roughly uniform cash flows and a constant annual rate $r$, the midyear convention replaces the year-end factor by
$$
d_{t-1/2}=(1+r)^{-(t-1/2)}.
$$
If the buyer pays for the warehouse in full at year-end, we still discount the sale proceeds from that date.

**Prices and inflation.** If freight rates rise, the savings from using the warehouse may rise too. Discount cash flows expressed in each year’s projected prices at a nominal rate. If we strip out inflation and use constant prices, we need a real rate.

**Uncertain cash flows.** Suppose a drug’s patent has expired. Next year’s sales will depend on how quickly competitors enter the market. Assume the drug has a $70\%$ chance of generating USD 100 million in net cash flow at the end of next year and a $30\%$ chance of generating only USD 20 million.

Assume a risk-adjusted discount rate of $10\%$ for the expected cash flow. In millions of US dollars, the probability-weighted cash flow $C_1$ and its present value are
$$
\begin{aligned}
C_1&=0.70\times100+0.30\times20=76,\\
d_1C_1&=\frac{76}{1.10}\approx69.1.
\end{aligned}
$$
Expected cash flow already reflects the loss from competition. Raising the discount rate to deduct that same loss would count it twice.

**Valuing scenarios.** In the patent example, we first calculate the expected cash flow using real-world probabilities and then discount it at $10\%$.

When each business scenario has its own discount rate, the convention on this site is to calculate each scenario’s present value $V_i$ first and then take a weighted average. Let $a_i\ge0$ be the relative weight of scenario $i$, with at least one weight positive. Summing only over the scenarios listed gives the normalized weights $w_i$ and the estimate $V$.
$$
w_i=\frac{a_i}{\sum_j a_j},\qquad V=\sum_i w_iV_i.
$$

**Sensitivity to terminal value assumptions.** For the seller of the warehouse, the net sale proceeds give the terminal value. For a business that continues to operate, terminal value depends on cash flows beyond the forecast period. Suppose these cash flows grow at a constant rate $g$ in perpetuity. Write $s=r-g>0$ for the spread between the steady-state discount rate $r$ and the growth rate. For a given first cash flow $C_{T+1}>0$, terminal value is
$$
\mathrm{TV}_T=\frac{C_{T+1}}{s}.
$$
A decline in $s$ from $5\%$ to $4.5\%$ raises terminal value by about $11.1\%$. The same half-point decline from $2.5\%$ to $2\%$ raises it by $25\%$.

How much of that increase carries through to the value of operations? If cash flows and discount factors through year $T$ stay fixed, the percentage increase depends on the share of the original value attributable to the discounted terminal value. For an initial operating value $V_0>0$,
$$
\frac{\Delta V_0}{V_0}=\frac{d_T\mathrm{TV}_T}{V_0}\cdot\frac{\Delta\mathrm{TV}_T}{\mathrm{TV}_T}.
$$

**Economic profit.** We deduct net reinvestment from [[nopat|net operating profit after tax]] to calculate free cash flow to the firm. How does this reinvestment affect [[invested-capital|invested capital]] at the start of the following year?

Let $K_t$ denote invested capital at the end of year $t$ and $N_t$ net operating profit after tax for that year. Assume net reinvestment equals the change in invested capital each year. Cash flows occur at year-end, and the constant cost of capital $r$ also serves as the discount rate. Economic profit $E_t$ is what remains of $N_t$ after charging for the capital in use at the start of the year.
$$
\begin{aligned}
E_t&=N_t-rK_{t-1},\\
C_t&=N_t-(K_t-K_{t-1})\\
&=E_t+(1+r)K_{t-1}-K_t.
\end{aligned}
$$

Discount the last line using $d_t(1+r)=d_{t-1}$ to obtain
$$
d_t C_t=d_t E_t+d_{t-1}K_{t-1}-d_t K_t.
$$
Each year’s closing invested capital is the next year’s opening balance. When we sum over years one through $T$, each intermediate balance appears twice with the same discount factor and opposite signs, so the two terms cancel. Adding the discounted terminal value gives
$$
\begin{aligned}
V_0={}&K_0+\sum_{t=1}^{T}d_t E_t\\
&+d_T(\mathrm{TV}_T-K_T).
\end{aligned}
$$
The last term vanishes only when terminal value equals invested capital at the end of year $T$. If terminal value exceeds invested capital, add the present value of the excess. If it falls short, subtract the present value of the shortfall.

What happens as we extend the forecast? Suppose terminal value covers only the cash flows from year $T+1$ onward in the same series. If the series of discounted cash flows converges, its tail $d_T\mathrm{TV}_T$ tends to zero as $T$ increases. If $d_TK_T\to0$ as well, then
$$
V_0=K_0+\sum_{t=1}^{\infty}d_t E_t.
$$

## Connections

Discounting free cash flow to the firm gives the value of operations. To estimate [[enterprise-value-bridge|common equity value]], add nonoperating assets and deduct debt, preferred stock and other claims on the business. If the only adjustments are excess cash $H$ and debt $D$, then
$$
\begin{aligned}
V_{\mathrm{equity}}&=V_0+H-D\\
&=V_0-(D-H).
\end{aligned}
$$
Here [[net-debt|net debt]] $D-H$ already accounts for excess cash. Adding that cash again would count it twice.

The patent example uses real-world probabilities and a risk-adjusted discount rate. If a portfolio of traded assets can replicate a future payoff, the portfolio’s price offers another way to value it. In an arbitrage-free market, take the money market account as numeraire. The present value of the replicable payoff is the expectation of the discounted payoff under the corresponding [[risk-neutral-measure|risk-neutral measure]]. The subjective weights assigned to business scenarios do not by themselves provide such a measure.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[x=1cm,y=1cm,>=Stealth,every node/.style={font=\small}]
  \definecolor{income}{HTML}{116752}
  \definecolor{sale}{HTML}{943F18}
  \draw[->,black!65] (-.55,0) -- (8.38,0) node[right] {$t$};
  \foreach \x/\n in {0/0,3.65/1,7.3/2}{
    \fill[black!75] (\x,0) circle (1.7pt);
    \node[below right] at (\x,-.01) {$\n$};
  }
  \node[above,draw=black!40,fill=black!4,inner sep=4pt] at (0,.32) {$-140$};
  \node[above,draw=income,fill=income!8,text=income,inner sep=4pt] at (3.65,.32) {$C_1=55$};
  \node[above,draw=income,fill=income!8,text=income,inner sep=4pt] at (7.3,.32) {$C_2=55$};
  \node[above,draw=sale,fill=sale!9,text=sale,inner sep=4pt] at (7.3,1.13) {$\mathrm{TV}_2=66$};
  \draw[income,thick,->] (3.65,-.09) -- (3.65,-.88) -- node[above] {$\div 1.10$} (.60,-.88);
  \node[income] at (0,-.88) {$+50$};
  \draw[black!72,thick,->] (7.3,-.09) -- (7.3,-1.82) -- node[above] {$(55+66)\div 1.10^2$} (.60,-1.82);
  \node at (0,-1.82) {$+100$};
\end{tikzpicture}
```
