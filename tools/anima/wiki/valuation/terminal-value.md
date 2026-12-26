+++
order = 6
catalog_order = 489
related = ["discounted-cash-flow", "roic", "reinvestment-rate", "wacc-and-discount-rate", "valuation-multiples-and-implied-expectations"]
aliases = ["Terminal Value"]
keywords = ["永续增长公式", "退出倍数检验", "TV", "RONIC", "新增资本回报率"]
passages = [
  { url = "/zh/notebook/value-composition-staged-discount-multiples/#nb-f03-value-layers", order = 318 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/value-composition-staged-discount-multiples/"
zh = "NB-F03 · 价值构成、分阶段折现率与倍数反推"
en = "NB-F03 · Value Composition and Staged Discounting"

[[references]]
author = "Aswath Damodaran"
title = "Investment Valuation, 3rd ed., ch. 12. Closure in Valuation: Estimating Terminal Value"
url = "https://pages.stern.nyu.edu/~adamodar/pdfiles/val3ed/c12.pdf"
lang = "en"
locators = [
  { page = 2, locator = "Exit multiples, p. 305" },
  { page = 3, locator = "Stable growth, p. 306" },
  { page = 4, locator = "Currency and inflation, p. 307" },
  { page = 10, locator = "Reinvestment, pp. 313–315" },
]
+++

# 终值与稳态假设

给一家化工企业估值时，我们逐年预测了未来十年的现金流。预测表只列到第十年，工厂到第十一年还会生产、收款。把从第十一年起的现金流折回第十年末，得到的就是这个时点的**终值**。要估算企业今天的价值，还得把终值再往前折十年。

## 定义

在[[discounted-cash-flow|贴现现金流估值]]中，记第 $t$ 年末的预期[[free-cash-flow|企业自由现金流]]为 $C_t$。若逐年预测到第 $T$ 年，经营业务的**终值** $\mathrm{TV}_T$ 就是从第 $T+1$ 年起各笔现金流在第 $T$ 年末的价值。第 $T$ 年的现金流已经列在逐年预测中，不属于终值。记从第 $t$ 年末折回今天的折现因子为 $d_t$，则今天的经营价值为
$$
V_0=\sum_{t=1}^T d_t C_t+d_T\mathrm{TV}_T.
$$

**永续增长模型.** 假设企业从第 $T+1$ 年起进入稳态。第一笔稳态现金流为 $C_{T+1}$，此后现金流的年增长率恒为 $g$。若稳态[[wacc-and-discount-rate|加权平均资本成本]]为常数 $r>0$，且 $-1<g<r$，则
$$
\mathrm{TV}_T=\frac{C_{T+1}}{r-g}.
$$

## 例子

**再投资与增长.** 假设这家化工企业从第十一年起进入稳态，该年的[[nopat|税后经营利润]]预计为 100 M 美元。企业每年末将当年税后经营利润的 $15\%$ 用于净再投资。原有项目的利润保持不变，新投资从次年起每年都能赚取 $9\%$ 的税后回报。资本成本也为每年 $9\%$。

第十一年末投入的 15 M 美元会使第十二年的利润增加 1.35 M 美元。由于每年都按同一比例再投资，企业自由现金流始终占税后经营利润的 $85\%$。如果新增资本回报率也保持不变，两者的年增长率就都稳定在 $1.35\%$。本例各式中的金额均以 M 美元计。
$$
\begin{aligned}
g&=15\%\times9\%=1.35\%,\\
C_{11}&=100-15=85,\\
\mathrm{TV}_{10}&=\frac{85}{0.09-0.0135}\approx1{,}111.11.
\end{aligned}
$$

**提高增长率.** 假设第十一年的税后经营利润仍为 100 M 美元，资本成本仍为 $9\%$。如果企业想把利润的年增长率提高到 $4\%$，第十一年还能留下 85 M 美元的自由现金流吗？

要留下 85 M 美元，再投资率就得维持在 $15\%$。这意味着企业要靠第十一年末投入的 15 M 美元，让第十二年的利润增加 4 M 美元。记新增资本回报率（return on new invested capital，RONIC）为 $R$。若此后的新投资也能维持这一回报率，则
$$
\begin{aligned}
R&=\frac{4}{15}\approx26.7\%,\\
\mathrm{TV}_{10}&=\frac{85}{0.09-0.04}=1{,}700.
\end{aligned}
$$
终值比原来提高了 $53\%$。这项估计假定企业能持续找到年回报率约为 $26.7\%$ 的新项目。

如果新增资本回报率仍是 $9\%$，要让利润每年增长 $4\%$，就得提高[[reinvestment-rate|再投资率]] $b$。这样一来，第十一年能留下的现金就少了。
$$
\begin{aligned}
b&=\frac{4\%}{9\%}=\frac49,\\
C_{11}&=100\left(1-\frac49\right)\approx55.56,\\
\mathrm{TV}_{10}&=\frac{100\times5/9}{0.09-0.04}\approx1{,}111.11.
\end{aligned}
$$
与最初的方案相比，利润增长率从 $1.35\%$ 提到了 $4\%$，终值却没有变化。

## 性质

**增长与价值.** 在这个例子里，为什么多投资、增长得更快，终值却没变？记第 $t$ 年的税后经营利润为 $N_t$。沿用例中的假设，利润增长全靠再投资，当年末的投资从次年起贡献利润。若再投资率 $0\le b<1$ 和[[roic|新增资本回报率]] $R>0$ 都保持不变，则
$$
\begin{aligned}
N_{t+1}-N_t&=RbN_t,\\
C_t&=(1-b)N_t.
\end{aligned}
$$
税后经营利润为正时，第一式给出它的增长率 $g=bR$。第二式表明自由现金流占利润的比例不变，所以也按 $g$ 增长。将 $b=g/R$ 代入终值公式，得到
$$
\mathrm{TV}_T=\frac{N_{T+1}(1-g/R)}{r-g}.
$$
若 $R=r$，约去分子、分母中的公因子后就有
$$
\mathrm{TV}_T=\frac{N_{T+1}}{r}.
$$
此时每多投 1 元，带来的未来现金流折回投资当日恰好值 1 元。只要稳态首年的利润和资本成本不变，加快增长带来的收益就恰好抵偿了为此多投入的资金。

**永续增长公式.** 从第 $T$ 年末算起，第一笔稳态现金流要等一年才收到。相邻两笔现金流中，后一笔多增长一年，也要多折现一年。折回第 $T$ 年末后，后一笔的现值就是前一笔的 $q=(1+g)/(1+r)$ 倍。由 $-1<g<r$ 可知 $0<q<1$，对这个等比级数求和，得到
$$
\begin{aligned}
\mathrm{TV}_T
&=\frac{C_{T+1}}{1+r}\sum_{j=0}^{\infty}q^j\\
&=\frac{C_{T+1}}{1+r}\cdot\frac{1}{1-q}\\
&=\frac{C_{T+1}}{r-g}.
\end{aligned}
$$

**过渡期.** 若第十年末工厂仍在扩产，何时才适合用永续增长公式？假设税后经营利润的年增长率 $g_t$ 还要再过 $m$ 年才会降到长期水平 $g_\infty$。

![税后经营利润的年增长率从第十年起逐渐下降，到第 10+m 年趋于稳定。橙色虚线延续第十年的增速，灰色虚线标出长期名义 GDP 增速。](#fig-1)
*实线表示假设的利润增速，阴影部分是需要继续逐年预测的过渡期。橙色虚线表示沿用第十年的增速，灰色虚线是供比较的长期名义 GDP 增速。*

这时要逐年估算过渡期内的投资、回报和现金流，将预测期延长到第 $T=10+m$ 年。计入终值的第一笔现金流就要到第 $10+m+1$ 年末才收到。

用经济增长率检验永续增长假设时，所选经济体要与企业的业务范围相符，使用的币种也要与估值一致。名义现金流对照名义增速，实际现金流对照实际增速。假如企业永久保持高于所在经济体的增速，长期推算下去，它在经济中所占的比重就会大得不合常理。若企业的业务在收缩，还得估算缩减产能时能收回多少资本。

**退出倍数.** 若打算在第 $T$ 年末出售这项业务，也可以用届时的预期售价估计终值。若采用第 $T$ 年全年的息税折旧摊销前利润（EBITDA），就应选用以过去十二个月 EBITDA 为分母的[[ev-to-ebitda|企业价值倍数]] $M$。
$$
\mathrm{TV}_T^{\mathrm{exit}}=M\times\mathrm{EBITDA}_T.
$$
若选用以未来十二个月 EBITDA 为分母的倍数，就要改用第 $T+1$ 年的预期 EBITDA。若倍数取自可比公司，估值就会受这些公司市场定价的影响，还要检查利润或倍数是否处在周期高点。与永续增长模型比较时，可以把两种估值都除以第 $T+1$ 年的税后经营利润，前提是这笔利润为正。

## 关联

假设企业今天就已进入稳态，次年的税后经营利润 $N_1>0$。取 $T=0$，就能算出上述再投资假设隐含的[[valuation-multiples-and-implied-expectations|估值倍数]]。
$$
\frac{V_0}{N_1}=\frac{1-g/R}{r-g}.
$$
当新增资本回报率和资本成本同为 $9\%$ 时，经营价值约为次年税后经营利润的 11.1 倍。化工企业例子中较高的估计相当于 17 倍，要求新增资本长期赚取约 $26.7\%$ 的回报。企业在扩产的同时，靠什么[[economic-moat|竞争优势]]来维持这样的回报率？

# terminal value

Suppose we forecast a chemical company’s cash flows for ten years. The forecast ends in year ten, but the plant will still be producing chemicals and collecting payments in year eleven. Discount the cash flows from year eleven onward back to the end of year ten. The resulting amount is the company’s **terminal value** at that date. We still need to discount this amount back ten years to value the business today.

## Definition

In [[discounted-cash-flow|discounted cash flow valuation]], let $C_t$ be expected [[free-cash-flow|free cash flow to the firm]] at the end of year $t$. Suppose we forecast annual cash flows through year $T$. The **terminal value** $\mathrm{TV}_T$ is the value, at the end of year $T$, of the cash flows from year $T+1$ onward. It excludes the cash flow for year $T$, which is already in the explicit forecast. If $d_t$ discounts a year-$t$ payment to today, the value of operations today is
$$
V_0=\sum_{t=1}^T d_t C_t+d_T\mathrm{TV}_T.
$$

The **perpetual growth model** starts with the first steady-state cash flow $C_{T+1}$. Each subsequent cash flow grows at a constant annual rate $g$. With a constant [[wacc-and-discount-rate|weighted average cost of capital]] $r>0$ and $-1<g<r$, terminal value is
$$
\mathrm{TV}_T=\frac{C_{T+1}}{r-g}.
$$

## Examples

**Growth financed by reinvestment.** Suppose the chemical company enters steady state in year eleven. It expects [[nopat|net operating profit after tax]] (NOPAT) of USD 100 million that year. The company reinvests $15\%$ of NOPAT at each year-end. Existing projects maintain their earnings. Each new investment earns $9\%$ a year after tax from the following year onward. The cost of capital is also $9\%$ a year.

The USD 15 million reinvested at the end of year eleven adds USD 1.35 million to year twelve’s profit. With the reinvestment rate fixed, free cash flow remains at $85\%$ of NOPAT. As long as the return on new investment is also unchanged, NOPAT and free cash flow both grow at $1.35\%$ a year. Amounts in the formulas for this example are in millions of US dollars.
$$
\begin{aligned}
g&=15\%\times9\%=1.35\%,\\
C_{11}&=100-15=85,\\
\mathrm{TV}_{10}&=\frac{85}{0.09-0.0135}\approx1{,}111.11.
\end{aligned}
$$

**Faster growth.** Keep year eleven’s NOPAT at USD 100 million and the cost of capital at $9\%$. If the firm targets annual NOPAT growth of $4\%$, can it still generate USD 85 million in free cash flow in year eleven?

To leave that much cash, the company must keep its reinvestment rate at $15\%$. The USD 15 million invested at the end of year eleven must then add USD 4 million to NOPAT in year twelve. Let $R$ denote the return on new invested capital (RONIC). If subsequent investments earn the same return, we have
$$
\begin{aligned}
R&=\frac{4}{15}\approx26.7\%,\\
\mathrm{TV}_{10}&=\frac{85}{0.09-0.04}=1{,}700.
\end{aligned}
$$
Terminal value rises by $53\%$. This estimate assumes that the company can keep finding projects that earn about $26.7\%$ a year.

If new investments still earn $9\%$, the company must raise its [[reinvestment-rate|reinvestment rate]] $b$ to grow at $4\%$. This leaves less cash in year eleven.
$$
\begin{aligned}
b&=\frac{4\%}{9\%}=\frac49,\\
C_{11}&=100\left(1-\frac49\right)\approx55.56,\\
\mathrm{TV}_{10}&=\frac{100\times5/9}{0.09-0.04}\approx1{,}111.11.
\end{aligned}
$$
Growth rises from $1.35\%$ to $4\%$, yet terminal value is the same as in the original forecast.

## Properties

**Growth and value.** Why does reinvesting more leave terminal value unchanged in this case? Let $N_t$ be NOPAT in year $t$. Continue to assume that only new investment increases profit, with each year’s investment starting to earn a return the following year. For a constant reinvestment rate $0\le b<1$ and a constant [[roic|return on new invested capital]] $R>0$,
$$
\begin{aligned}
N_{t+1}-N_t&=RbN_t,\\
C_t&=(1-b)N_t.
\end{aligned}
$$
For positive NOPAT, the first equation gives its growth rate $g=bR$. Free cash flow grows at the same rate because it remains a constant fraction of NOPAT. Substituting $b=g/R$ gives
$$
\mathrm{TV}_T=\frac{N_{T+1}(1-g/R)}{r-g}.
$$
If $R=r$, then
$$
\mathrm{TV}_T=\frac{N_{T+1}}{r}.
$$
Each additional dollar invested produces future cash flows worth one dollar at the time of investment. Holding first-year NOPAT and the cost of capital fixed, the value of the extra growth just offsets the cash reinvested.

**The perpetual growth formula.** At the end of year $T$, the first steady-state payment is still a year away. Each subsequent cash flow grows for one more year at rate $g$ and is discounted for one more year at rate $r$. At the end of year $T$, each payment after the first is therefore worth $q=(1+g)/(1+r)$ times the preceding one. Since $-1<g<r$, we have $0<q<1$. Summing the geometric series gives
$$
\begin{aligned}
\mathrm{TV}_T
&=\frac{C_{T+1}}{1+r}\sum_{j=0}^{\infty}q^j\\
&=\frac{C_{T+1}}{1+r}\cdot\frac{1}{1-q}\\
&=\frac{C_{T+1}}{r-g}.
\end{aligned}
$$

**Transition to steady state.** What if the plant is still expanding rapidly in year ten? Suppose annual NOPAT growth $g_t$ takes another $m$ years to settle at its long-run rate $g_\infty$.

![NOPAT growth declines between years 10 and 10+m and then stabilizes. An orange dashed line extends year ten’s growth rate. A gray dashed line marks long-run nominal GDP growth.](#fig-1)
*The solid line shows the assumed path of NOPAT growth. We extend the explicit forecast through the shaded years. The orange dashed line holds growth at the year-ten rate. The gray dashed line shows long-run nominal GDP growth for comparison.*

Forecast investment, returns and cash flows year by year through $T=10+m$. The first cash flow included in terminal value now arrives at the end of year $10+m+1$.

For a long-run growth check, use economic growth for the markets the company serves, in the same currency and on the same nominal or real basis as the forecast. A firm that permanently outgrew that economy would eventually account for an implausible share of it. For a shrinking business, estimate how much capital it can recover as it scales back production capacity.

**Exit multiples.** If the owner plans to sell the business at the end of year $T$, we can estimate its selling price using an exit multiple. To use year-$T$ earnings before interest, taxes, depreciation and amortization (EBITDA), choose an [[ev-to-ebitda|EV/EBITDA]] multiple $M$ based on the trailing twelve months.
$$
\mathrm{TV}_T^{\mathrm{exit}}=M\times\mathrm{EBITDA}_T.
$$
A forward multiple based on the next twelve months calls for forecast EBITDA for year $T+1$. A multiple drawn from comparable firms brings their market pricing into the estimate. Check whether earnings or the multiple reflect a cyclical peak. To compare the implied valuation with the perpetual growth model, divide both estimates by NOPAT for year $T+1$, provided it is positive.

## Connections

For a firm already in steady state, set $T=0$ and assume $N_1>0$. The [[valuation-multiples-and-implied-expectations|multiple of next year’s NOPAT]] implied by the reinvestment model is
$$
\frac{V_0}{N_1}=\frac{1-g/R}{r-g}.
$$
At a $9\%$ cost of capital, new investments earning $9\%$ imply a multiple of about $11.1$ times. The chemical company’s higher estimate of 17 times assumes it can keep earning about $26.7\%$ on new investment. What [[economic-moat|competitive advantage]] would allow it to sustain that return as it expands?

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[scale=0.84, >=Stealth, every node/.style={font=\scriptsize}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \fill[sea!7] (2.2,0) rectangle (4.65,3.3);
  \draw[->, black!75, line width=0.65pt] (0,0) -- (7.7,0) node[right] {$t$};
\draw[->, black!75, line width=0.65pt] (0,0) -- (0,3.55) node[above] {$g_t$};
  \draw[dashed, black!55, line width=0.65pt] (0,0.95) node[left] {$g_{\mathrm{GDP}}$} -- (7.4,0.95);
\draw[dotted, black!55] (2.2,0) node[below] {$10$} -- (2.2,3.3);
\draw[dotted, black!55] (4.65,0) node[below] {$10+m$} -- (4.65,3.3);
  \draw[sea, line width=1.1pt] (0.2,2.75) -- (2.2,2.55) .. controls (3.15,2.35) and (3.85,1.0) .. (4.65,0.78) -- (7.3,0.78) node[right] {$g_\infty$};
  \draw[->, dashed, rust, line width=0.85pt] (2.2,2.55) -- (7.15,2.55);
\node[above, text=rust] at (6.05,2.58) {沿用第十年增速};
  \node[text=black!72] at (1.1,3.08) {高速增长};
  \node[text=sea] at (3.425,3.08) {过渡期};
  \node[text=black!72] at (6.05,1.55) {稳定增长};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[scale=0.84, >=Stealth, every node/.style={font=\scriptsize}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \fill[sea!7] (2.2,0) rectangle (4.65,3.3);
  \draw[->, black!75, line width=0.65pt] (0,0) -- (7.7,0) node[right] {$t$};
\draw[->, black!75, line width=0.65pt] (0,0) -- (0,3.55) node[above] {$g_t$};
  \draw[dashed, black!55, line width=0.65pt] (0,0.95) node[left] {$g_{\mathrm{GDP}}$} -- (7.4,0.95);
\draw[dotted, black!55] (2.2,0) node[below] {$10$} -- (2.2,3.3);
\draw[dotted, black!55] (4.65,0) node[below] {$10+m$} -- (4.65,3.3);
  \draw[sea, line width=1.1pt] (0.2,2.75) -- (2.2,2.55) .. controls (3.15,2.35) and (3.85,1.0) .. (4.65,0.78) -- (7.3,0.78) node[right] {$g_\infty$};
  \draw[->, dashed, rust, line width=0.85pt] (2.2,2.55) -- (7.15,2.55);
\node[above, text=rust] at (6.05,2.58) {Year 10 growth};
  \node[text=black!72] at (1.1,3.08) {Fast growth};
  \node[text=sea] at (3.425,3.08) {Transition};
  \node[text=black!72] at (6.05,1.55) {Stable growth};
\end{tikzpicture}
```
