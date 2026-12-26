+++
order = 13
catalog_order = 496
related = ["price-earnings-ratio", "ev-to-ebitda", "discounted-cash-flow", "roic", "terminal-value", "enterprise-value-bridge", "stock-based-compensation", "margin-of-safety"]
aliases = ["倍数反推", "估值倍数与隐含预期反推", "反向现金流折现估值", "反向 DCF"]
keywords = ["P/E 与 EV/EBIT 倍数", "Reverse DCF", "EV/NOPAT", "EV/FCF"]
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
  { page = 10, locator = "Reinvestment in stable growth" },
  { page = 11, locator = "Illustration 12.2, Stable Growth Rates and Excess Returns" },
]
+++

# 估值倍数与隐含预期

两家公司按市场价格推算的企业价值，都是下一年预计税后经营利润的 25 倍。单凭这个倍数，能看出两家公司的利润要增长多快吗？

假设两家都靠新增投资带动增长。要维持同样的增速，新增资本回报率较低的公司得把更大比例的利润投回去。这样一来，每赚一元，能留给股东和债权人的现金就少了。

## 定义

**估值倍数**是股权价值或企业价值与相应财务指标的比值。这里的企业价值指估值日的经营业务价值，记为 $\mathrm{EV}_0$。把它与下一年预计的[[nopat|税后经营利润]] $\mathrm{NOPAT}_1>0$ 相比，记作
$$
M=\frac{\mathrm{EV}_0}{\mathrm{NOPAT}_1}.
$$

**反向现金流折现估值**（Reverse DCF）从市场价格出发，给定其他假设，反求能使[[discounted-cash-flow|未来现金流的现值]]等于市场估值的增长率、利润率等。若要从股价反推经营业务的利润增速，先将普通股市值[[enterprise-value-bridge|换算为企业价值]]。

## 例子

**增长所需的再投资.** 假设两家公司都已进入稳态，年资本成本 $r$、新增资本的年回报率 $R$ 和税后经营利润的年增长率 $g$ 都保持不变。原有业务的利润不变，每年年末的净再投资从次年起带来新增利润。

要维持这样的增速，每年需把税后经营利润的 $g/R$ 用于[[reinvestment-rate|再投资]]。这里限定 $0\le g<\min(r,R)$，使增长率低于折现率，净再投资额也低于当年利润。扣除净再投资后，下一年末的企业自由现金流（FCFF）为
$$
\mathrm{FCFF}_1=\mathrm{NOPAT}_1(1-g/R).
$$
再投资率不变，企业自由现金流也就按 $g$ 逐年增长。按[[terminal-value|永续增长公式]]估值，得到
$$
\begin{aligned}
\mathrm{EV}_0&=\frac{\mathrm{FCFF}_1}{r-g},\\
M(g)&=\frac{1-g/R}{r-g}.
\end{aligned}
$$

设两家的资本成本都是 $9\%$，甲的新增资本回报率为 $30\%$，乙的为 $9\%$。若利润每年都要增长 $6\%$，甲只需再投入两成利润，乙却要再投入三分之二。按这些假设算出的估值倍数为
$$
\begin{aligned}
M_{\text{甲}}&=\frac{1-0.06/0.30}{0.09-0.06}\approx26.7,\\
M_{\text{乙}}&=\frac{1-0.06/0.09}{0.09-0.06}\approx11.1.
\end{aligned}
$$

**从倍数反推增长率.** 现在倒过来，把倍数定在 25。图中除了甲和乙，还画出了新增资本回报率只有 $7\%$ 的情形。哪条曲线能与 25 倍的水平线相交？

![横轴为年增长率，纵轴为企业价值与下一年税后经营利润的比值。资本成本为 9% 时，只有新增资本回报率为 30% 的上升曲线与 25 倍水平线相交，交点对应约 5.77% 的增长率。](#fig-1)
*资本成本固定为 $9\%$。当新增资本的年回报率只有 $7\%$ 时，每多投一元，新增现金流的现值就不足一元，所以增长越快，倍数反而越低。*

只有甲的曲线与 25 倍的水平线相交。要算出交点对应的年增长率，可以把倍数公式改写为
$$
g=\frac{Mr-1}{M-1/R}\qquad(M\ne 1/R).
$$
算出的 $g$ 还要落在 $0\le g<\min(r,R)$ 的范围内。对甲而言，
$$
g=\frac{25\times0.09-1}{25-1/0.30}\approx5.77\%.
$$
这个增速低于甲的资本成本和新增资本回报率。对乙套用同一算式，却会得到 $g=9\%$，与 $g<r$ 矛盾。乙的新增资本回报率恰好等于资本成本，因而
$$
M(g)=\frac{1-g/r}{r-g}=\frac1r.
$$
在允许的增速范围内，乙的倍数始终约为 11.1。若市场给乙的估值是下一年预计税后经营利润的 25 倍，就得重新考察资本成本、新增资本回报率或稳态假设。

## 性质

**有解的条件.** 增速为零时，图中三条曲线都经过 $M=1/r$ 这一点。要看倍数随增速上升还是下降，可以对 $g$ 求导。
$$
M'(g)=\frac{1-r/R}{(r-g)^2}.
$$
若 $R>r$，倍数随增速上升。当 $g$ 逐渐接近 $r$ 时，倍数可以任意大，所以每个 $M\ge 1/r$ 都对应唯一的增速。

若 $R<r$，倍数随增速下降。当 $g$ 逐渐接近 $R$ 时，几乎全部利润都要用于再投资，倍数趋近于零。此时只有 $0<M\le 1/r$ 才有解，且解唯一。两种情形下的倍数都取不到 $1/R$。

若 $R=r$，只有 $M=1/r$ 才与模型相符，此时所有允许的增速都能解释这个倍数。

**财务指标的口径.** 上例两家都用下一年的税后经营利润作分母。换成[[price-earnings-ratio|市盈率]]，分子也得换成普通股市值，分母则用归属普通股股东的净利润。[[ev-to-ebitda|EV/EBITDA]] 的分子仍是企业价值，分母尚未扣除利息、所得税、折旧和摊销。比较两家公司的倍数时，还要分清用的是过去十二个月的业绩还是下一年的预测。

即使用的都是同一年的每股收益，也要看扣除了哪些成本。假设股价为 100 美元，股数口径相同，剔除[[stock-based-compensation|股份支付]]后的每股收益为 4 美元，计入后为 3 美元。对应的市盈率分别为
$$
\frac{100}{4}=25,\qquad \frac{100}{3}\approx33.3.
$$
两者都是利润倍数。要估算股权自由现金流，还得考虑资本开支、营运资本变化和净借款等项目。

## 关联

前面假设利润会按同一增速一直增长。若一家连锁企业只打算在未来几年集中开店，可以把扩张期和此后的经营分开估值。假设扩张期内每年新开同样多的门店。给定各阶段的单店利润、每家新店的投入和折现率，再对扩张结束后的增速作出假设，就可以试算每年要开多少家店才能与当前估值相符。

评估[[margin-of-safety|安全边际]]时，可以把这个数与每年能找到的合适店址数量和公司实际的开店能力对照。不同假设可能解释同一个价格，单凭价格推不出市场给每种情景分配的概率。

# valuation multiples and implied expectations

At current market prices, two companies each have an enterprise value of 25 times next year’s expected net operating profit after tax. Can that multiple alone tell us how fast each company’s profit needs to grow?

Suppose both companies grow by investing more capital. To achieve the same growth rate, the one earning a lower return on new capital must reinvest a larger share of its profit. Less of each dollar of profit is then available to shareholders and creditors.

## Definition

A **valuation multiple** compares the value of equity or the enterprise with a corresponding financial measure. Here the numerator is the value of operations today, $\mathrm{EV}_0$, and the denominator is next year's expected [[nopat|net operating profit after tax]], $\mathrm{NOPAT}_1>0$.
$$
M=\frac{\mathrm{EV}_0}{\mathrm{NOPAT}_1}.
$$

**Reverse discounted cash flow analysis** (reverse DCF) starts from a market price. Holding other assumptions fixed, it asks what growth rate, margin or other input would make the [[discounted-cash-flow|present value of future cash flows]] equal to the market valuation. To infer operating profit growth from a share price, first [[enterprise-value-bridge|convert market capitalization to enterprise value]].

## Examples

**Reinvestment and growth.** Suppose both firms are in a steady state. The cost of capital $r$, the return on new capital $R$ and the growth rate $g$ of NOPAT are all constant annual rates. Existing operations earn the same profit each year. Net investment made at each year-end starts generating additional profit the following year.

The [[reinvestment-rate|reinvestment rate]] needed to sustain this growth is $g/R$. Assume $0\le g<\min(r,R)$, so growth is below the discount rate and the firm can fund growth by reinvesting less than 100% of NOPAT. The free cash flow to the firm (FCFF) at the end of next year is
$$
\mathrm{FCFF}_1=\mathrm{NOPAT}_1(1-g/R).
$$
With a constant reinvestment rate, FCFF also grows at $g$ each year. The [[terminal-value|growing perpetuity formula]] then gives
$$
\begin{aligned}
\mathrm{EV}_0&=\frac{\mathrm{FCFF}_1}{r-g},\\
M(g)&=\frac{1-g/R}{r-g}.
\end{aligned}
$$

Both firms have a $9\%$ cost of capital. Firm A earns $30\%$ on new capital and Firm B earns $9\%$. To grow NOPAT by $6\%$ a year, A must reinvest one fifth of its NOPAT and B must reinvest two thirds. The multiples implied by these assumptions are
$$
\begin{aligned}
M_A&=\frac{1-0.06/0.30}{0.09-0.06}\approx26.7,\\
M_B&=\frac{1-0.06/0.09}{0.09-0.06}\approx11.1.
\end{aligned}
$$

**Implied growth.** Now fix the multiple at 25. The chart shows A and B alongside a firm earning just $7\%$ on new capital. Which curve crosses the horizontal line at 25?

![The vertical axis shows EV divided by next year's NOPAT, the horizontal axis the annual growth rate. At a 9% cost of capital, only the rising curve for a 30% return on new capital crosses 25, at about 5.77% growth.](#fig-1)
*The cost of capital is fixed at $9\%$. At a $7\%$ return on new capital, each extra dollar invested generates less than a dollar of present value. Faster growth therefore reduces the multiple.*

Only A’s curve crosses the line. To find the growth rate at the intersection, solve the multiple formula for $g$.
$$
g=\frac{Mr-1}{M-1/R}\qquad(M\ne 1/R).
$$
The result must also satisfy $0\le g<\min(r,R)$. For A the intersection occurs at
$$
g=\frac{25\times0.09-1}{25-1/0.30}\approx5.77\%.
$$
This rate is below both A’s cost of capital and its return on new capital. For B the same calculation gives $g=9\%$, which violates $g<r$. B earns its cost of capital on new investments, so
$$
M(g)=\frac{1-g/r}{r-g}=\frac1r.
$$
Every admissible growth rate implies about 11.1 times next year's NOPAT. Explaining a multiple of 25 requires revisiting the cost of capital, the return on new investment or the steady-state assumption.

## Properties

**Existence of a solution.** All three curves start at $M=1/r$ when growth is zero. The sign of the derivative tells us whether the multiple rises or falls as growth increases.
$$
M'(g)=\frac{1-r/R}{(r-g)^2}.
$$
When $R>r$, the multiple rises without bound as $g$ approaches $r$. Each $M\ge 1/r$ corresponds to exactly one growth rate.

When $R<r$, the multiple falls as growth increases. As $g$ approaches $R$, the firm must reinvest nearly all of NOPAT and the multiple approaches zero. There is exactly one solution for each $0<M\le 1/r$. Neither range includes $M=1/R$.

When $R=r$, the model admits only $M=1/r$, and every admissible growth rate gives that multiple.

**Matching values and earnings.** The example uses next year's NOPAT. The [[price-earnings-ratio|price-to-earnings ratio]] (P/E) instead divides the market value of common equity by earnings attributable to common shareholders. [[ev-to-ebitda|EV/EBITDA]] keeps enterprise value in the numerator but measures earnings before interest, taxes, depreciation and amortization. For comparisons, distinguish trailing twelve-month figures from forecasts for the coming year.

Even earnings per share (EPS) for the same year can differ with the treatment of expenses. Suppose a share trades at USD 100. On the same share count, EPS is USD 4 excluding [[stock-based-compensation|stock-based compensation]] and USD 3 including it. The corresponding P/E ratios are
$$
\frac{100}{4}=25,\qquad \frac{100}{3}\approx33.3.
$$
Both are earnings multiples. Estimating free cash flow to equity also requires information on capital spending, changes in working capital and net borrowing, among other items.

## Connections

The example assumes a constant growth rate in perpetuity. If a retail chain plans to expand rapidly for only a few years, we can value the expansion period and the years that follow separately. Suppose the chain opens the same number of stores each year during the expansion. Given assumptions about profit per store, investment per opening, discount rates and growth after the expansion, we can estimate how many stores the chain would need to open each year to support its market valuation.

Comparing that number with the supply of suitable sites each year and the company’s capacity to open stores helps assess the [[margin-of-safety|margin of safety]]. Different assumptions can support the same price, so price alone cannot reveal the probabilities the market assigns to individual scenarios.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[x=.83cm,y=.15cm,>=Stealth,every node/.style={font=\small}]
  \draw[->, black!75] (0,0) -- (8.2,0) node[right] {$g$};
  \draw[->, black!75] (0,0) -- (0,35) node[above] {$M=\mathrm{EV}_0/\mathrm{NOPAT}_1$};
  \node[below left] at (0,0) {$0$};
  \foreach \g in {2,4} \draw (\g,0)--(\g,-.55) node[below] {$\g\%$};
  \draw[dashed,black!70, line width=.7pt] (0,25) node[left] {$25$} -- (6.4,25);
  \draw[dashed,teal!65!black, line width=.7pt] (5.76923,25) -- (5.76923,0) node[below] {$5.77\%$};
  \draw[teal!65!black,line width=1pt,domain=0:6.4,samples=80] plot (\x,{100*(1-\x/30)/(9-\x)}) node[right] {$R=30\%$};
  \draw[black!75,line width=.85pt] (0,11.1111) node[left] {$1/r$} -- (6.4,11.1111) node[right] {$R=9\%$};
  \draw[red!65!black,line width=1pt,domain=0:6.4,samples=80] plot (\x,{100*(1-\x/7)/(9-\x)}) node[right] {$R=7\%$};
  \fill[black!75] (0,11.1111) circle (1.5pt);
  \fill[teal!65!black] (5.76923,25) circle (2pt);
\end{tikzpicture}
```
