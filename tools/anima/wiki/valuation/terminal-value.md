+++
order = 6
catalog_order = 489
related = ["discounted-cash-flow", "roic", "reinvestment-rate", "wacc-and-discount-rate", "valuation-multiples-and-implied-expectations"]
aliases = ["Terminal Value", "continuing value"]
keywords = ["永续增长公式", "退出倍数检验", "TV", "RONIC", "新增资本回报率", "永续增长率", "terminal growth rate", "perpetual growth model", "exit multiple", "return on new invested capital"]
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
  { page = 10, locator = "Reinvestment and sustainable growth, p. 313" },
  { page = 11, locator = "Return on capital equal to the cost of capital, p. 314" },
  { page = 12, locator = "Illustration 12.2, cash flow in the final forecast year, p. 315" },
]
+++

# 终值与稳态假设

给一家化工企业估值时，我们逐年预测了未来十年的现金流。预测表只列到第十年，可工厂到第十一年还会继续生产、收款。把第十一年起的现金流折回第十年末，得到的就是这项业务在第十年末的**终值**。要算这些现金流今天值多少，还得把终值再往前折十年。

## 定义

在[[discounted-cash-flow|贴现现金流估值]]中，记第 $t$ 年末的预期[[free-cash-flow|企业自由现金流]]为 $C_t$。若逐年预测到第 $T$ 年，经营业务的**终值** $\mathrm{TV}_T$ 就是从第 $T+1$ 年起各笔现金流在第 $T$ 年末的价值。

第 $T$ 年的现金流已列在逐年预测中，不计入终值。记从第 $t$ 年末折回今天的折现因子为 $d_t$，则今天的经营价值为
$$
V_0=\sum_{t=1}^T d_t C_t+d_T\mathrm{TV}_T.
$$

**永续增长模型.** 假设企业从第 $T+1$ 年起进入稳态。第一笔稳态现金流为 $C_{T+1}$，此后现金流每年按同一比率 $g$ 永续增长。若稳态[[wacc-and-discount-rate|加权平均资本成本]]为常数 $r>0$，且 $-1<g<r$，则
$$
\mathrm{TV}_T=\frac{C_{T+1}}{r-g}.
$$

## 例子

**第十年末的终值.** 回到开头的化工企业。第十年末既有当年的现金流，又有终值。把这两项都算进去，会不会重复？

![第十年末的现金流单独折回今天。第十一年起的现金流先折到第十年末，得到终值，再从第十年末折回今天。](#fig-1)
*终值只包括阴影中的现金流。第十年的现金流和终值都从第十年末折回今天，使用同一个折现因子。*

终值中最早的一笔是第十一年末的企业自由现金流。要估计这一年能留下多少现金，得先看企业能赚多少利润，又要拿出多少用于再投资。

假设企业从第十一年起进入稳态，这一年的[[nopat|税后经营利润]]为 100 M 美元。企业每年末将当年税后经营利润的 $15\%$ 用于净再投资。原有项目的利润保持不变，每笔新投资从次年起每年都能赚取 $9\%$ 的税后回报。

第十一年末投入的 15 M 美元，会让第十二年的利润增加 1.35 M 美元。此后每年都按同样的比例再投资，新增资本回报率也不变，所以利润每年增长 $1.35\%$。企业自由现金流始终占税后经营利润的 $85\%$，也就按同样的速度增长。

若稳态资本成本为每年 $9\%$，就能算出第十年末的终值。本例各式中的金额均以 M 美元计。
$$
\begin{aligned}
g&=15\%\times9\%=1.35\%,\\
C_{11}&=100-15=85,\\
\mathrm{TV}_{10}&=\frac{85}{0.09-0.0135}\approx1{,}111.11.
\end{aligned}
$$

如果头十年的资本成本也一直是 $9\%$，把终值折回今天，就得到第十一年起全部现金流的现值。
$$
d_{10}\mathrm{TV}_{10}=\frac{\mathrm{TV}_{10}}{1.09^{10}}\approx469.35.
$$
再加上头十年各笔现金流的现值，才是企业今天的经营价值。

**提高增长率.** 假设第十一年的税后经营利润仍为 100 M 美元，资本成本仍为 $9\%$。如果企业想把此后利润的年增长率提高到 $4\%$，第十一年还能留下 85 M 美元的企业自由现金流吗？

要留下 85 M 美元，第十一年末就只能再投 15 M 美元。要让利润增长 $4\%$，这笔投资得在第十二年多赚 4 M 美元。记新增资本回报率（return on new invested capital，RONIC）为 $R$。这里看的是新项目的税后回报，不能直接套用全部投入资本的平均回报率。假设此后每年都能维持新增资本回报率 $R$ 和原来的再投资率，则
$$
\begin{aligned}
R&=\frac{4}{15}\approx26.7\%,\\
\mathrm{TV}_{10}&=\frac{85}{0.09-0.04}=1{,}700.
\end{aligned}
$$
按这个方案，第十年末的终值比最初的估计高了 $53\%$。要使这一估计成立，企业今后还得不断找到年回报率约为 $26.7\%$ 的新项目。

如果新项目的年回报率仍是 $9\%$ 呢？要达到同样的 $4\%$ 增长目标，企业就得提高[[reinvestment-rate|再投资率]] $b$。这样一来，第十一年能留下的现金就少了。
$$
\begin{aligned}
b&=\frac{4\%}{9\%}=\frac49,\\
C_{11}&=100\left(1-\frac49\right)\approx55.56,\\
\mathrm{TV}_{10}&=\frac{100\times5/9}{0.09-0.04}\approx1{,}111.11.
\end{aligned}
$$
与最初的方案相比，利润增长率从 $1.35\%$ 提到了 $4\%$，终值却没有变化。

## 性质

**增长与价值.** 第二个方案靠增加投资把利润增长率提高到 $4\%$，为什么终值仍和最初一样？记第 $t$ 年的税后经营利润为 $N_t$。沿用例中的假设，原有项目的利润不变，每年末的净再投资从次年起贡献利润。若再投资率 $0\le b<1$ 和[[roic|新增资本回报率]] $R>0$ 都保持不变，则
$$
\begin{aligned}
N_{t+1}-N_t&=RbN_t,\\
C_t&=(1-b)N_t.
\end{aligned}
$$
税后经营利润为正时，第一式给出它的增长率 $g=bR$。第二式表明企业自由现金流占利润的比例不变，所以也按 $g$ 增长。只要 $g<r$，把 $b=g/R$ 代入永续增长模型，就有
$$
\mathrm{TV}_T=\frac{N_{T+1}(1-g/R)}{r-g}.
$$
若 $R=r$，分子里的 $1-g/r$ 恰好等于 $(r-g)/r$，于是
$$
\mathrm{TV}_T=\frac{N_{T+1}}{r}.
$$

可以单看一笔新增投资。例中每多投 1 美元，从次年起每年就能多赚 0.09 美元。按 $9\%$ 折回投资当日，这些收益值 1 美元，恰好抵消当初的投入。在新增资本回报率等于资本成本的情况下，若稳态首年的利润和资本成本不变，多投资能加快增长，却不会提高终值。

**永续增长公式.** 为什么只要知道第一笔稳态现金流、增长率和资本成本，就能估算全部稳态现金流的价值？

站在第 $T$ 年末看，第一笔稳态现金流还要等一年才收到。此后每隔一年，现金流按 $g$ 变动一次，折现期也多一年。把各笔现金流都折回第 $T$ 年末，所得现值构成等比数列，公比为 $q=(1+g)/(1+r)$。由 $-1<g<r$ 可知 $0<q<1$。对等比级数求和，得到
$$
\begin{aligned}
\mathrm{TV}_T
&=\frac{C_{T+1}}{1+r}\sum_{j=0}^{\infty}q^j\\
&=\frac{C_{T+1}}{1+r}\cdot\frac{1}{1-q}\\
&=\frac{C_{T+1}}{r-g}.
\end{aligned}
$$

**过渡期.** 如果第十年末工厂还在扩产，第十一年的现金流还能直接代入这个公式吗？假设企业的经营规模仍在迅速扩大，税后经营利润的年增长率 $g_t$ 还要再过 $m$ 年才会降到长期水平 $g_\infty$。

![第十年后，税后经营利润的年增长率在过渡期内逐渐下降，到第 10+m 年趋于稳定。橙色虚线沿用第十年的增速，灰色虚线标出长期名义 GDP 增速。](#fig-2)
*企业还要经过阴影所示的过渡期，利润增速才会趋于稳定。若沿用第十年的增速（橙色虚线），利润就会一直比图中假设的名义 GDP 增长得快。*

这时应把预测期延长到第 $T=10+m$ 年，逐年估计扩产所需的投资、新项目的回报和企业自由现金流。利润增速趋稳后，还要看再投资率和资本成本能否稳定下来。若企业自由现金流从此按固定比率增长，折现率也保持不变且高于现金流增速，就可以在第 $T$ 年末用永续增长公式。计入终值的第一笔现金流在第 $10+m+1$ 年末。

为什么要和国内生产总值（GDP）比较？如果利润永远比所在经济体增长得快，一家企业的利润占整个经济产出的比重就会大得不合常理。比较时要选取企业实际经营的地区，统一币种。名义现金流对照名义增速，实际现金流对照实际增速。若企业的业务在收缩，还得估算缩减产能时能收回多少资本。

**退出倍数.** 再回到化工企业从第十一年起就进入稳态的例子。假设卖方在第十年末取得当年的企业自由现金流，随即出售整项经营业务。此后的现金流归买方。忽略交易税费，卖方可以用预计售价代替终值。这里的售价指经营业务的价值，股东能分到多少还取决于债务等其他索取权。

在第 $T$ 年末出售时，若[[ev-to-ebitda|企业价值倍数]] $M$ 以过去十二个月的息税折旧摊销前利润（EBITDA）为分母，就用第 $T$ 年的 EBITDA 估算售价。假设这家企业第十年的 EBITDA 为 170 M 美元，按 10 倍出售，则
$$
\begin{aligned}
\mathrm{TV}_T^{\mathrm{exit}}&=M\times\mathrm{EBITDA}_T,\\
\mathrm{TV}_{10}^{\mathrm{exit}}&=10\times170=1{,}700.
\end{aligned}
$$
这 1,700 M 美元就是按退出倍数估计的终值。如果头十年的资本成本仍为 $9\%$，售价折回今天为 $1{,}700/1.09^{10}\approx718.10$ M 美元。若按未来十二个月的预期 EBITDA 报价，同一笔交易的前瞻倍数就要用第十一年的预期 EBITDA 重算。
$$
M_{\mathrm{fwd}}=\frac{1{,}700}{\mathrm{EBITDA}_{11}}.
$$
若倍数取自可比公司，估价还会受这些公司的市场定价影响。化工行业有周期性，选取倍数时还要看利润或倍数是否正处在周期高点。

## 关联

同一笔 1,700 M 美元的售价，相当于第十年 EBITDA 的 10 倍，也相当于第十一年税后经营利润的 17 倍。用稳态首年的税后经营利润作分母，就能把这笔售价和前面用永续增长模型算出的两个终值相比较。

若一家企业今天就进入稳态，计算[[valuation-multiples-and-implied-expectations|估值倍数]]时就用未来一年的税后经营利润 $N_1>0$ 作分母。取 $T=0$，由前面的终值公式得
$$
\frac{V_0}{N_1}=\frac{1-g/R}{r-g}.
$$

若新增资本回报率和资本成本同为 $9\%$，经营价值约为稳态首年税后经营利润的 11.1 倍。

再看化工企业第十年末的售价。若资本成本为 $9\%$、长期增长率为 $4\%$，要让 17 倍的估值成立，企业每年要把多少利润用于再投资？新项目得赚取多高的回报？
$$
\begin{aligned}
b&=1-17(0.09-0.04)=15\%,\\
R&=\frac{4\%}{15\%}\approx26.7\%.
\end{aligned}
$$
这正是前面把利润增长率提高到 $4\%$、又要在第十一年留下 85 M 美元自由现金流的方案。随着产能扩大，企业靠什么[[economic-moat|竞争优势]]让新增资本的年回报率长期维持在约 $26.7\%$？

# terminal value

Suppose we forecast a chemical company’s cash flows for ten years. Our forecast stops at year ten, but the company will still be selling chemicals and collecting payments in year eleven. Discounting all cash flows from year eleven onward to the end of year ten gives the **terminal value** of the business. To find what those cash flows are worth today, we discount the terminal value back another ten years.

## Definition

In [[discounted-cash-flow|discounted cash flow valuation]], let $C_t$ denote expected [[free-cash-flow|free cash flow to the firm]] at the end of year $t$. If the explicit forecast runs through year $T$, the **terminal value** $\mathrm{TV}_T$ is the value at the end of year $T$ of all cash flows from year $T+1$ onward.

The cash flow for year $T$ already appears in the explicit forecast, so we exclude it from terminal value. Let $d_t$ be the discount factor that converts a payment at the end of year $t$ to its present value. The value of operations today is
$$
V_0=\sum_{t=1}^T d_t C_t+d_T\mathrm{TV}_T.
$$

**Perpetual growth model.** Suppose the firm reaches steady state in year $T+1$. It generates $C_{T+1}$ that year, and cash flow grows at a constant annual rate $g$ thereafter. If the [[wacc-and-discount-rate|weighted average cost of capital]] stays at $r>0$ and $-1<g<r$, then
$$
\mathrm{TV}_T=\frac{C_{T+1}}{r-g}.
$$

## Examples

**Terminal value at the end of year ten.** Our forecast for the chemical company shows both year ten’s cash flow and the terminal value at the end of year ten. Would adding the two count any cash flow twice?

![We discount year ten’s cash flow directly to today. We discount cash flows from year eleven onward to the end of year ten, then discount that terminal value to today.](#fig-1)
*Only the shaded cash flows enter terminal value. We discount both year ten’s cash flow and the terminal value back ten years to today, using the same discount factor.*

The first cash flow in terminal value arrives at the end of year eleven. How much cash will the business generate that year after it reinvests enough to sustain growth?

Suppose the company reaches steady state in year eleven with [[nopat|net operating profit after tax]] (NOPAT) of USD 100 million. At the end of each year it reinvests $15\%$ of NOPAT. Earnings from existing projects stay flat. Each new investment earns $9\%$ a year after tax from the following year onward.

The USD 15 million reinvested at the end of year eleven adds USD 1.35 million to year twelve’s NOPAT. As long as both the reinvestment rate and the return on new investment stay the same, NOPAT grows by $1.35\%$ a year. Free cash flow grows at the same rate because it remains at $85\%$ of NOPAT.

At an annual cost of capital of $9\%$ in steady state, we get the following estimate of terminal value. Dollar amounts in the equations are in millions.
$$
\begin{aligned}
g&=15\%\times9\%=1.35\%,\\
C_{11}&=100-15=85,\\
\mathrm{TV}_{10}&=\frac{85}{0.09-0.0135}\approx1{,}111.11.
\end{aligned}
$$

If the cost of capital is also $9\%$ throughout the first ten years, the present value of the cash flows from year eleven onward is
$$
d_{10}\mathrm{TV}_{10}=\frac{\mathrm{TV}_{10}}{1.09^{10}}\approx469.35.
$$
To get the full value of operations, we add the present value of the cash flows for the first ten years.

**Faster growth.** Keep year eleven’s NOPAT at USD 100 million and the cost of capital at $9\%$. Could the company grow NOPAT by $4\%$ a year thereafter and still generate USD 85 million in free cash flow in year eleven?

To keep free cash flow at USD 85 million, the company can reinvest only USD 15 million at the end of year eleven. That investment must add USD 4 million to year twelve’s NOPAT. Let $R$ denote the return on new invested capital (RONIC). This after-tax return on new projects may differ from the average return on all invested capital. If the company maintains $R$ and reinvests the same share of NOPAT each year, then
$$
\begin{aligned}
R&=\frac{4}{15}\approx26.7\%,\\
\mathrm{TV}_{10}&=\frac{85}{0.09-0.04}=1{,}700.
\end{aligned}
$$
Terminal value at the end of year ten is $53\%$ higher than in the original forecast. To justify that estimate, the firm would have to keep finding new projects that earn about $26.7\%$ a year.

What if new investments still earn $9\%$? To grow NOPAT by $4\%$ a year, the company would have to raise its [[reinvestment-rate|reinvestment rate]] $b$. That would leave less free cash flow in year eleven.
$$
\begin{aligned}
b&=\frac{4\%}{9\%}=\frac49,\\
C_{11}&=100\left(1-\frac49\right)\approx55.56,\\
\mathrm{TV}_{10}&=\frac{100\times5/9}{0.09-0.04}\approx1{,}111.11.
\end{aligned}
$$
Growth rises from $1.35\%$ to $4\%$, yet terminal value is the same as in the original forecast.

## Properties

**Growth and value.** Why does reinvesting more to achieve the same $4\%$ growth target leave terminal value unchanged in the second case? Let $N_t$ be NOPAT in year $t$. Continue to assume that only new investment increases profit, with each year’s investment starting to earn a return the following year. For a constant reinvestment rate $0\le b<1$ and a constant [[roic|return on new invested capital]] $R>0$,
$$
\begin{aligned}
N_{t+1}-N_t&=RbN_t,\\
C_t&=(1-b)N_t.
\end{aligned}
$$
When NOPAT is positive, the first equation gives its growth rate, $g=bR$. Free cash flow grows at the same rate because it remains a constant fraction of NOPAT. If $g<r$, substituting $b=g/R$ in the perpetual growth formula gives
$$
\mathrm{TV}_T=\frac{N_{T+1}(1-g/R)}{r-g}.
$$
When $R=r$, the factor $1-g/r$ in the numerator equals $(r-g)/r$, so
$$
\mathrm{TV}_T=\frac{N_{T+1}}{r}.
$$
Consider one extra dollar invested in the chemical business. It earns nine cents a year starting the following year. At a discount rate of $9\%$, those earnings are worth exactly one dollar on the investment date. When the return on new capital equals its cost, the value of the extra earnings just covers the investment. With NOPAT in the first year of steady state and the cost of capital held fixed, faster growth then adds nothing to terminal value.

**The perpetual growth formula.** Why do the first cash flow, the growth rate and the cost of capital suffice to value all the cash flows in steady state?

At the end of year $T$, the first steady-state cash flow is a year away. Each successive cash flow changes at rate $g$ and is discounted for one more year at rate $r$. Discounted to the end of year $T$, the cash flows form a geometric sequence with common ratio $q=(1+g)/(1+r)$. Since $-1<g<r$, we have $0<q<1$. Summing the series gives
$$
\begin{aligned}
\mathrm{TV}_T
&=\frac{C_{T+1}}{1+r}\sum_{j=0}^{\infty}q^j\\
&=\frac{C_{T+1}}{1+r}\cdot\frac{1}{1-q}\\
&=\frac{C_{T+1}}{r-g}.
\end{aligned}
$$

**Transition to steady state.** What if the plant is still expanding rapidly in year ten? Can we still use year eleven’s cash flow in the formula? Suppose annual NOPAT growth $g_t$ takes another $m$ years to settle at its long-run rate $g_\infty$.

![NOPAT growth declines between years 10 and 10+m and then stabilizes. An orange dashed line extends year ten’s growth rate. A gray dashed line marks long-run nominal GDP growth.](#fig-2)
*The shaded years belong in the explicit forecast. Extrapolating year ten’s growth rate along the orange dashed line would have profits outpacing nominal GDP indefinitely.*

Extend the annual forecasts of investment, returns on new capital and free cash flow through year $T=10+m$. As NOPAT growth levels off, check whether the reinvestment rate and the cost of capital have also stabilized. If free cash flow can grow at a constant rate and the discount rate remains constant and above that growth rate, we can apply the perpetual growth formula at the end of year $T$. The first cash flow in terminal value now arrives at the end of year $10+m+1$.

Why compare growth in profits with growth in gross domestic product (GDP)? A firm whose profits permanently outgrew the economy would eventually earn an implausibly large share of total output. Use GDP for the markets the company serves, in the same currency and on the same nominal or real basis as the forecast. For a shrinking business, estimate how much capital it can recover as it scales back production.

**Exit multiples.** Return to the case in which the chemical company reaches steady state in year eleven. Suppose the owner receives year ten’s cash flow and then sells the business at the end of that year. The buyer gets all subsequent cash flows. Ignoring transaction costs and taxes on the sale, we can use the expected sale price in place of terminal value. This price values the operations. What shareholders receive also depends on debt and other claims.

Suppose the buyer pays a multiple $M$ of earnings before interest, taxes, depreciation and amortization (EBITDA) for the preceding twelve months. For a sale at the end of year $T$, this trailing [[ev-to-ebitda|EV/EBITDA]] multiple applies to year $T$’s EBITDA. In our example, year ten’s EBITDA is USD 170 million and the agreed multiple is 10. The sale price is
$$
\begin{aligned}
\mathrm{TV}_T^{\mathrm{exit}}&=M\times\mathrm{EBITDA}_T,\\
\mathrm{TV}_{10}^{\mathrm{exit}}&=10\times170=1{,}700.
\end{aligned}
$$
The USD 1.7 billion sale price is our estimate of terminal value. At a cost of capital of $9\%$ throughout the first ten years, the sale proceeds are worth $1{,}700/1.09^{10}\approx718.10$ million dollars today. A forward multiple for the same transaction uses expected EBITDA for the next twelve months, in this case year eleven.
$$
M_{\mathrm{fwd}}=\frac{1{,}700}{\mathrm{EBITDA}_{11}}.
$$
Taking a multiple from comparable companies brings their market pricing into the estimate. In a cyclical industry such as chemicals, check whether earnings or the multiple reflect a cyclical peak.

## Connections

The same USD 1.7 billion sale price equals ten times year ten’s EBITDA and 17 times year eleven’s NOPAT. Using NOPAT for the first year of steady state as the denominator lets us compare the sale price with both estimates from the perpetual growth model.

For a business entering steady state today, the corresponding denominator is next year’s NOPAT, $N_1>0$. Setting $T=0$ in the terminal value formula gives the following [[valuation-multiples-and-implied-expectations|valuation multiple]].
$$
\frac{V_0}{N_1}=\frac{1-g/R}{r-g}.
$$
If the return on new investment and the cost of capital are both $9\%$, operations are worth about 11.1 times NOPAT for the first year of steady state.

Now return to the chemical company’s sale price at the end of year ten. With the same cost of capital and long-run growth of $4\%$, what reinvestment rate and return on new capital would justify a multiple of 17?
$$
\begin{aligned}
b&=1-17(0.09-0.04)=15\%,\\
R&=\frac{4\%}{15\%}\approx26.7\%.
\end{aligned}
$$
These are the assumptions that let the company grow NOPAT by $4\%$ a year while still generating USD 85 million in free cash flow in year eleven. What [[economic-moat|competitive advantage]] would allow it to keep earning about $26.7\%$ a year on new projects as it expands?

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[x=1cm,y=1cm,>=Stealth,every node/.style={font=\small,inner sep=1.5pt}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \fill[sea!7,rounded corners=3pt] (5.25,1.4) rectangle (9.36,2.24);
  \draw[black!65] (-.1,2.66)--(2.02,2.66);
  \draw[black!65,->] (2.29,2.66)--(9.55,2.66);
  \draw[black!65] (1.95,2.53)--(2.09,2.79) (2.22,2.53)--(2.36,2.79);
  \foreach \x/\y in {.63/今天,3.9/第十年末,6.24/第十一年末,8.42/第十二年末}{
    \draw[black!65] (\x,2.59)--(\x,2.73) node[above] {\y};
  }
  \node[text=rust] (ct) at (3.9,1.82) {$C_{10}$};
  \node[text=sea] at (6.24,1.82) {$C_{11}$};
  \node[text=sea] at (8.42,1.82) {$C_{12}$};
  \node[text=sea] at (9,1.82) {$\ldots$};
  \node[text=sea] (tv) at (3.9,.57) {$\mathrm{TV}_{10}$};
  \draw[sea,->,thick] (7.2,1.4)--(7.2,.57)--(tv.east) node[above,midway] {折至第十年末};
  \node[text=rust] (vct) at (.63,1.82) {$d_{10}C_{10}$};
  \node[text=sea] (vtv) at (.63,.57) {$d_{10}\mathrm{TV}_{10}$};
  \draw[rust,->,thick] (ct.west)--(vct.east);
  \draw[sea,->,thick] (tv.west)--(vtv.east);
  \node at (2.15,1.15) {折回今天};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[x=1cm,y=1cm,>=Stealth,every node/.style={font=\small,inner sep=1.5pt}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \fill[sea!7,rounded corners=3pt] (5.25,1.4) rectangle (9.36,2.24);
  \draw[black!65] (-.1,2.66)--(2.02,2.66);
  \draw[black!65,->] (2.29,2.66)--(9.55,2.66);
  \draw[black!65] (1.95,2.53)--(2.09,2.79) (2.22,2.53)--(2.36,2.79);
  \foreach \x/\y in {.63/Today,3.9/Year 10,6.24/Year 11,8.42/Year 12}{
    \draw[black!65] (\x,2.59)--(\x,2.73) node[above] {\y};
  }
  \node[text=rust] (ct) at (3.9,1.82) {$C_{10}$};
  \node[text=sea] at (6.24,1.82) {$C_{11}$};
  \node[text=sea] at (8.42,1.82) {$C_{12}$};
  \node[text=sea] at (9,1.82) {$\ldots$};
  \node[text=sea] (tv) at (3.9,.57) {$\mathrm{TV}_{10}$};
  \draw[sea,->,thick] (7.2,1.4)--(7.2,.57)--(tv.east) node[above,midway] {Discount to year 10};
  \node[text=rust] (vct) at (.63,1.82) {$d_{10}C_{10}$};
  \node[text=sea] (vtv) at (.63,.57) {$d_{10}\mathrm{TV}_{10}$};
  \draw[rust,->,thick] (ct.west)--(vct.east);
  \draw[sea,->,thick] (tv.west)--(vtv.east);
  \node at (2.15,1.15) {Discount to today};
\end{tikzpicture}
```

```tikz fig-2 zh
\begin{tikzpicture}[scale=0.84, >=Stealth, every node/.style={font=\scriptsize}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \fill[sea!7] (2.2,0) rectangle (4.65,3.3);
  \draw[->, black!75, line width=0.65pt] (0,0) -- (7.7,0) node[right] {$t$};
\draw[->, black!75, line width=0.65pt] (0,0) -- (0,3.55) node[above] {$g_t$};
  \draw[dashed, black!55, line width=0.65pt] (0,1.09) node[left] {$g_{\mathrm{GDP}}$} -- (7.4,1.09);
\draw[dotted, black!55] (2.2,0) node[below] {$10$} -- (2.2,3.3);
\draw[dotted, black!55] (4.65,0) node[below] {$10+m$} -- (4.65,3.3);
  \draw[sea, line width=1.1pt] (0.2,2.75) -- (2.2,2.55) .. controls (3.15,2.35) and (3.85,1.0) .. (4.65,0.78) -- (7.3,0.78) node[right] {$g_\infty$};
  \draw[->, dashed, rust, line width=0.85pt] (2.2,2.55) -- (7.15,2.55);
\node[above, text=rust] at (6.05,2.58) {沿用第十年增速};
  \node[text=black!72] at (1.1,3.08) {高速增长};
  \node[text=sea] at (3.425,3.08) {过渡期};
  \node[text=black!72] at (6.05,1.7) {稳定增长};
\end{tikzpicture}
```

```tikz fig-2 en
\begin{tikzpicture}[scale=0.84, >=Stealth, every node/.style={font=\scriptsize}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \fill[sea!7] (2.2,0) rectangle (4.65,3.3);
  \draw[->, black!75, line width=0.65pt] (0,0) -- (7.7,0) node[right] {$t$};
\draw[->, black!75, line width=0.65pt] (0,0) -- (0,3.55) node[above] {$g_t$};
  \draw[dashed, black!55, line width=0.65pt] (0,1.09) node[left] {$g_{\mathrm{GDP}}$} -- (7.4,1.09);
\draw[dotted, black!55] (2.2,0) node[below] {$10$} -- (2.2,3.3);
\draw[dotted, black!55] (4.65,0) node[below] {$10+m$} -- (4.65,3.3);
  \draw[sea, line width=1.1pt] (0.2,2.75) -- (2.2,2.55) .. controls (3.15,2.35) and (3.85,1.0) .. (4.65,0.78) -- (7.3,0.78) node[right] {$g_\infty$};
  \draw[->, dashed, rust, line width=0.85pt] (2.2,2.55) -- (7.15,2.55);
\node[above, text=rust] at (6.05,2.58) {Year 10 growth};
  \node[text=black!72] at (1.1,3.08) {Fast growth};
  \node[text=sea] at (3.425,3.08) {Transition};
  \node[text=black!72] at (6.05,1.7) {Stable growth};
\end{tikzpicture}
```
