+++
order = 4
catalog_order = 487
related = ["free-cash-flow", "wacc-and-discount-rate", "terminal-value", "enterprise-value-bridge", "margin-of-safety", "valuation-multiples-and-implied-expectations"]
aliases = ["DCF"]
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

建仓库的钱今天就要付，节省的运费却要在往后几年才陆续体现。假设扣除税费和其他开支后，第一年末预计能省下 55 万元。按 $10\%$ 的年回报率算，今天投入多少钱，一年后连本带利正好有 55 万元？以万元为单位，今天需要投入的金额为
$$
\frac{55}{1.10}=50.
$$
今天需要投入的 50 万元，就是一年后这笔节省的现值。把仓库带来的各年净现金流都折回今天，就能把它们的现值之和与建造成本比较。这就是**贴现现金流估值**（discounted cash flow，DCF）的做法。

## 定义

用**贴现现金流法**给企业的经营业务估值，要看这些业务在再投资后能为债权人和股东留下多少现金。记第 $t$ 年末的预期[[free-cash-flow|企业自由现金流]]为 $C_t$，第 $t$ 年适用的年[[wacc-and-discount-rate|折现率]]为 $r_t>-1$。各年的折现率要与现金流的风险和币种相符。以第 $s$ 年为例，年初的 1 元按 $r_s$ 计算到年末就有 $1+r_s$ 元。反过来，年末的 1 元折回年初相当于 $1/(1+r_s)$ 元。将各年的折现因子相乘，就得到第 $t$ 年末的现金流折回今天的折现因子
$$
d_0=1,\qquad d_t=\prod_{s=1}^t\frac{1}{1+r_s}.
$$

假设逐年预测到第 $T$ 年。把从第 $T+1$ 年起的预期现金流折到第 $T$ 年末，得到[[terminal-value|终值]] $\mathrm{TV}_T$。这笔终值还要再折回今天，才能与前 $T$ 年现金流的现值相加，得到今天的[[enterprise-value|经营价值]]
$$
V_0=\sum_{t=1}^{T}d_t C_t+d_T\mathrm{TV}_T.
$$

## 例子

**仓库的建造与出售.** 假设今天要付 140 万元建仓库。与不建仓库相比，扣除运营成本、税费和后续投资后，预计第一年和第二年各能净省 55 万元，按年末收付计算。第二年末卖掉仓库，扣除税费和出售成本后预计还能收到 66 万元。两年的折现率都是 $10\%$。卖方能不能把第二年的净节省额和出售净收入都算进去？

![金额以万元计。今天投入 140。第一年末净节省 55，现值为 50。第二年末净节省 55，出售净收入 66，两笔钱的现值合计为 100。](#fig-1)
*绿色表示使用仓库每年省下的净额，橙色表示出售净收入。第二年的净节省额和出售净收入在同一天实现，因此可以合起来折现。金额以万元计。*

仓库在第二年末才交给买方，所以第二年净省的 55 万元仍归卖方。从第三年起，使用仓库的收益归买方。卖方取得出售净收入后，就不能再把买方省下的钱也算作自己的现金流。图中以出售净收入 66 万元为第二年末的终值 $\mathrm{TV}_2$，当年的现金流 $C_2$ 就只计入净省的 55 万元。

把两年节省的净额和出售净收入都折回今天，就得到仓库的估值 $V_0$。从中扣除今天的建造成本，就得到项目的净现值（net present value，NPV）。下式以万元计。
$$
\begin{aligned}
V_0&=\frac{55}{1.10}+\frac{55+66}{1.10^2}=150,\\
\mathrm{NPV}&=150-140=10.
\end{aligned}
$$

**公司的现金流.** 即使新仓库的净现值为正，建造当年整家公司的自由现金流也可能为负。Amazon.com（`AMZN`）在 2022 年第四季度业绩公告中披露，全年经营活动现金流量净额为 467.52 亿美元。购置物业和设备的支出扣除出售所得和激励款后为 583.21 亿美元，由此可算出集团全年的自由现金流。下式以亿美元计。
$$
467.52-583.21=-115.69.
$$
这笔净流出反映的是集团全年的收支。要判断某座仓库值不值得建，仍得比较建成后与不建时各年的现金流，将差额折现后与建造成本比较。

## 性质

**收付时点.** 实际上，运费常常是一年里陆续省下的。若现金流在年内大致均匀发生，可以近似看作年中收付。年折现率固定为 $r$ 时，折现因子改为
$$
d_{t-1/2}=(1+r)^{-(t-1/2)}.
$$
仓库出售款如果在年末一次付清，仍按年末折现。

**价格口径.** 按当年价格估算的现金流用名义折现率，按不变价格估算的现金流用实际折现率。

**现金流的不确定性.** 一种药品的专利已经到期，明年能卖多少，还要看竞争对手进入市场的速度。假设药企明年有 $70\%$ 的概率取得 100 M 美元现金流，另有 $30\%$ 的概率只取得 20 M 美元。若这笔预期现金流适用的风险调整折现率为 $10\%$，就可按下式估算明年末的预期现金流及其现值。金额以 M 美元计。
$$
\begin{aligned}
C_1&=0.70\times100+0.30\times20=76,\\
d_1C_1&=\frac{76}{1.10}\approx69.1.
\end{aligned}
$$
竞争造成的预期损失已计入现金流。如果再为扣除同一笔损失而提高折现率，就会重复计算。

**路径估值.** 上例中，两种情形共用同一个折现因子，可以先对现金流取期望。若各条经营路径采用不同的折现率，就要保留现金流和折现率的对应关系。本站先按各条路径的折现率算出各自的现值 $V_i$。汇总时只对列出的路径分配权重。设各路径的相对权重 $a_i\ge0$，且至少有一个为正。归一化后的权重 $w_i$ 和估值 $V$ 为
$$
w_i=\frac{a_i}{\sum_j a_j},\qquad V=\sum_i w_iV_i.
$$

**终值的敏感性.** 在永续增长模型中，记稳态折现率与增长率之差为 $s=r-g>0$。若稳态首年现金流 $C_{T+1}>0$ 给定，则
$$
\mathrm{TV}_T=\frac{C_{T+1}}{s}.
$$
折现率与增长率之间的差距越小，终值对这一差距的变化就越敏感。比如 $s$ 从 $5\%$ 降至 $4.5\%$ 时，终值上升约 $11.1\%$。同样缩小半个百分点，$s$ 从 $2.5\%$ 降至 $2\%$ 时，终值就会上升 $25\%$。若前 $T$ 年的现金流和折现因子不变，终值的变动对经营价值的影响取决于终值现值占经营价值的比重。设调整前的经营价值 $V_0>0$，则
$$
\frac{\Delta V_0}{V_0}=\frac{d_T\mathrm{TV}_T}{V_0}\cdot\frac{\Delta\mathrm{TV}_T}{\mathrm{TV}_T}.
$$

**经济利润.** 也可以从企业已有的投入资本算起。记第 $t$ 年末的[[invested-capital|投入资本]]为 $K_t$，当年的[[nopat|税后经营利润]]为 $N_t$。假设资本成本固定为 $r$，现金流在年末发生，净再投资额等于投入资本增量。按期初资本计算当年应负担的资本成本，从税后经营利润里扣掉这笔成本，就得到经济利润 $E_t$。于是
$$
\begin{aligned}
E_t&=N_t-rK_{t-1},\\
C_t&=N_t-(K_t-K_{t-1})\\
&=E_t+(1+r)K_{t-1}-K_t.
\end{aligned}
$$

将最后一行折现。由于 $d_t(1+r)=d_{t-1}$，有
$$
d_t C_t=d_t E_t+d_{t-1}K_{t-1}-d_t K_t.
$$
从第一年加到第 $T$ 年，每个中间年份扣除的期末资本现值，都与下一年加回的期初资本现值抵消。与资本余额有关的项只剩 $K_0$ 和 $-d_TK_T$。再加上终值的现值，得到
$$
\begin{aligned}
V_0={}&K_0+\sum_{t=1}^{T}d_t E_t\\
&+d_T(\mathrm{TV}_T-K_T).
\end{aligned}
$$
若第 $T$ 年末的终值恰好等于当时的投入资本，最后一项就为零。若终值高于期末投入资本，差额的现值也应计入经营价值。

若终值只包含从第 $T+1$ 年起的现金流，且各年现金流的现值之和收敛，那么随着 $T$ 增大，$d_T\mathrm{TV}_T$ 作为级数的余项趋于零。若还有 $d_TK_T\to0$，便得到
$$
V_0=K_0+\sum_{t=1}^{\infty}d_t E_t.
$$

## 关联

将企业自由现金流折现，得到的是经营价值。要算[[enterprise-value-bridge|普通股股权价值]]，还得加上非经营资产，扣除债务、优先股等其他索取权。若只需调整超额现金 $H$ 和债务 $D$，则
$$
V_{\mathrm{equity}}=V_0+H-D=V_0-(D-H).
$$
扣除净债务后，超额现金就已经算进去了。

专利例子采用现实概率和经过风险调整的折现率。在无套利市场中，若能用交易资产复制一笔支付，也可以用货币市场账户作计价基准，在相应的[[risk-neutral-measure|风险中性测度]]下对折现后的支付取期望。给经营路径设定的主观权重不能直接当作风险中性概率。

# discounted cash flow

A new warehouse costs money today but saves on freight in the years ahead. Suppose the business expects net savings of 550,000 yuan at the end of the first year, after taxes and other costs. At a required annual return of $10\%$, how much would we need to invest today to have 550,000 yuan at the end of the year? In yuan, the calculation is
$$
\frac{550{,}000}{1.10}=500{,}000.
$$
The present value of the first year’s savings is 500,000 yuan. **Discounted cash flow** (DCF) valuation applies the same calculation to each future net cash flow from the warehouse. We can then compare their total present value with the cost of construction.

## Definition

To value a company’s operations by **discounted cash flow** analysis, we need the cash left for lenders and shareholders after reinvestment. Let $C_t$ be the expected [[free-cash-flow|free cash flow to the firm]] at the end of year $t$. Let $r_t>-1$ be the effective annual [[wacc-and-discount-rate|discount rate]] for that year, appropriate to the risk and currency of the cash flow. At rate $r_s$, one yuan at the beginning of year $s$ grows to $1+r_s$ yuan by year-end. Conversely, one yuan at year-end is worth $1/(1+r_s)$ yuan at the start of that year. Multiplying the one-year factors gives the discount factor from the end of year $t$ back to today.
$$
d_0=1,\qquad d_t=\prod_{s=1}^t\frac{1}{1+r_s}.
$$

Suppose we forecast cash flows year by year through year $T$. Discounting the expected cash flows from year $T+1$ onward back to the end of year $T$ gives the [[terminal-value|terminal value]] $\mathrm{TV}_T$. We discount this amount back to today and add it to the present value of the first $T$ years of cash flows to obtain the [[enterprise-value|value of operations]] today.
$$
V_0=\sum_{t=1}^{T}d_t C_t+d_T\mathrm{TV}_T.
$$

## Examples

**Building a warehouse.** Suppose construction costs 1.4 million yuan today. The company expects the warehouse to save it 550,000 yuan in each of the next two years after operating costs, taxes and any further investment. We treat these savings as year-end cash flows. At the end of year two, the owner expects to sell the warehouse for 660,000 yuan net of taxes and selling costs. The discount rate is $10\%$ in both years. Can the seller count both the second year’s net savings and the net sale proceeds?

![In units of 10,000 yuan, the initial outlay is 140. Year one’s savings of 55 have a present value of 50. Year two’s savings of 55 plus sale proceeds of 66 have a present value of 100.](#fig-1)
*Green shows annual net savings and orange shows net sale proceeds. The seller realizes the second year’s savings and the proceeds on the same date, so we can discount them together. Amounts are in units of 10,000 yuan.*

The seller uses the warehouse throughout year two and keeps that year’s net savings. From year three onward, the buyer receives the benefits. Once the seller counts the net sale proceeds, the buyer’s savings no longer enter the seller’s cash flows. In the diagram, $C_2$ includes only the second year’s net savings. The sale proceeds enter once, as the terminal value $\mathrm{TV}_2$.

The present value of the two years’ net savings and the net sale proceeds gives the warehouse’s value $V_0$. Subtracting construction costs then gives the project’s net present value (NPV). Amounts are in units of 10,000 yuan.
$$
\begin{aligned}
V_0&=\frac{55}{1.10}+\frac{55+66}{1.10^2}=150,\\
\mathrm{NPV}&=150-140=10.
\end{aligned}
$$

**A company’s cash flow.** A firm can spend more cash than it generates this year even when a new warehouse has positive NPV. In its fourth-quarter 2022 earnings release, Amazon.com (`AMZN`) reported USD 46.752 billion in operating cash flow for the year. Purchases of property and equipment, net of sale proceeds and incentives, came to USD 58.321 billion. In billions of US dollars, the group’s free cash flow for the year was
$$
46.752-58.321=-11.569.
$$
That net outflow is a company-wide figure. To evaluate a particular warehouse, we still need to compare the present value of the incremental cash flows it would generate with the cost of construction.

## Properties

**Timing.** Freight savings may accrue throughout the year. For roughly uniform cash flows and a constant annual rate $r$, the midyear convention replaces the year-end factor by
$$
d_{t-1/2}=(1+r)^{-(t-1/2)}.
$$
If the buyer pays for the warehouse in full at year-end, we still discount the sale proceeds from that date.

**Prices and inflation.** Use nominal rates with cash flows in current prices and real rates with cash flows in constant prices.

**Uncertain cash flows.** Suppose a drug’s patent has expired. Sales now depend on how quickly competitors enter. Assume that next year’s cash flow will be USD 100 million with probability $70\%$ and USD 20 million otherwise. Suppose the appropriate risk-adjusted discount rate for this expected cash flow is $10\%$. Its expected amount and present value, in millions of US dollars, are
$$
\begin{aligned}
C_1&=0.70\times100+0.30\times20=76,\\
d_1C_1&=\frac{76}{1.10}\approx69.1.
\end{aligned}
$$
Expected cash flow already reflects the loss from competition. Raising the discount rate to deduct that same loss would count it twice.

**Valuing scenarios.** In the patent example, a common discount factor lets us calculate expected cash flow before discounting. When different scenarios have different discount rates, we need to keep each cash flow paired with its own rate. The convention used on this site is to calculate each scenario’s present value $V_i$ first. We then normalize the relative weights $a_i$ over just the scenarios listed. For nonnegative weights with at least one positive weight, the normalized weights and the resulting estimate are
$$
w_i=\frac{a_i}{\sum_j a_j},\qquad V=\sum_i w_iV_i.
$$

**Sensitivity to terminal value assumptions.** In a perpetual growth model, let $s=r-g>0$ be the difference between the steady-state discount rate and growth rate. Holding the first steady-state cash flow $C_{T+1}>0$ fixed, we have
$$
\mathrm{TV}_T=\frac{C_{T+1}}{s}.
$$
A decline of half a percentage point in $s$ from $5\%$ to $4.5\%$ raises terminal value by about $11.1\%$. The same decline from $2.5\%$ to $2\%$ raises it by $25\%$. If cash flows and discount factors through year $T$ stay fixed, the effect on operating value depends on the share of that value attributable to the discounted terminal value. For an initial operating value $V_0>0$,
$$
\frac{\Delta V_0}{V_0}=\frac{d_T\mathrm{TV}_T}{V_0}\cdot\frac{\Delta\mathrm{TV}_T}{\mathrm{TV}_T}.
$$

**Economic profit.** Let $K_t$ denote [[invested-capital|invested capital]] at year-end and $N_t$ [[nopat|net operating profit after tax]] for the year. Assume a constant cost of capital $r$, year-end cash flows and net reinvestment equal to $K_t-K_{t-1}$. Deducting a capital charge on the opening balance gives economic profit $E_t$.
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
When we sum over years one through $T$, each intermediate closing balance cancels the opening balance of the next year because both have the same discount factor. The remaining capital terms are $K_0$ and $-d_TK_T$. Adding the discounted terminal value gives
$$
\begin{aligned}
V_0={}&K_0+\sum_{t=1}^{T}d_t E_t\\
&+d_T(\mathrm{TV}_T-K_T).
\end{aligned}
$$
If terminal value equals invested capital at the end of year $T$, the last term vanishes. If terminal value exceeds closing capital, the present value of the excess adds to the value of operations.

Suppose terminal value covers only cash flows from year $T+1$ onward. If the series of discounted cash flows converges, its tail $d_T\mathrm{TV}_T$ tends to zero as $T$ increases. If $d_TK_T\to0$ as well, then
$$
V_0=K_0+\sum_{t=1}^{\infty}d_t E_t.
$$

## Connections

Discounting free cash flow to the firm gives the value of operations. To estimate [[enterprise-value-bridge|common equity value]], add nonoperating assets and deduct debt and other senior claims. If the only adjustments are excess cash $H$ and debt $D$, then
$$
V_{\mathrm{equity}}=V_0+H-D=V_0-(D-H).
$$
Subtracting net debt already accounts for the cash.

The patent example uses real-world probabilities and a risk-adjusted rate. For a payoff that traded assets can replicate in an arbitrage-free market, one may instead take the expectation of the discounted payoff under a [[risk-neutral-measure|risk-neutral measure]] using the money market account as numeraire. The subjective weights assigned to business scenarios do not by themselves provide such a measure.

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
