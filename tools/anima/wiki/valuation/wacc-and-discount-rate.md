+++
order = 5
catalog_order = 488
related = ["hurdle-rate", "discounted-cash-flow", "roic", "terminal-value", "enterprise-value-bridge", "credit-spread-and-repo-funding"]
aliases = ["WACC", "折现率"]
keywords = ["机会成本", "加权平均资本成本", "weighted average cost of capital", "利息税盾"]
passages = [
  { url = "/zh/notebook/compounding-inflation-opportunity-cost/#nb-a04-opportunity-cost", order = 167 },
  { url = "/zh/notebook/value-composition-staged-discount-multiples/#nb-f03-staged-discount", order = 319 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/value-composition-staged-discount-multiples/"
zh = "NB-F03 · 价值构成、分阶段折现率与倍数反推"
en = "NB-F03 · Value Composition and Staged Discounting"

[[sources]]
collection = "notebook"
url = "/zh/notebook/compounding-inflation-opportunity-cost/"
zh = "NB-A04 · 复利、通胀与机会成本"
en = "NB-A04 · Compounding and Opportunity Cost"

[[references]]
author = "Aswath Damodaran"
title = "The Cost of Capital: The Swiss Army Knife of Finance"
url = "https://pages.stern.nyu.edu/~adamodar/pdfiles/papers/costofcapital.pdf"
lang = "en"
locators = [
  { page = 24, locator = "Current cost of debt" },
  { page = 25, locator = "Weights" },
  { page = 27, locator = "Changes over time" },
]

[[references]]
author = "Internal Revenue Service"
title = "Form 1120-REIT (2025)"
url = "https://www.irs.gov/pub/irs-prior/f1120rei--2025.pdf"
lang = "en"
locators = [
  { page = 1, locator = "Part I, lines 15, 22b and 23" },
]

[[references]]
author = "University of Houston"
title = "Capital Structure"
url = "https://www.uh.edu/~ghong/fina6335/ch_15.PDF"
lang = "en"
locators = [
  { page = 7, locator = "Modigliani–Miller with corporate taxes" },
  { page = 8, locator = "Proposition II" },
]

[[references]]
author = "Aswath Damodaran"
title = "The Adjusted Present Value Approach"
url = "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/valquestions/apv.htm"
lang = "en"
locators = [
  { locator = "The mechanics of APV valuation" },
]
+++

# 资本成本与分阶段折现率

公司借钱要付利息。即使一家公司从不借钱，用股东的钱也有成本。股东原本可以把钱投到风险相近的其他项目上，放弃的预期回报就是公司使用这笔资金的机会成本。

如果公司同时靠借款和股东出资经营，扣除再投资后留下的现金就可供债权人和股东分配。给这笔现金流折现时，得把两种资金的成本都算进去。如果经营风险或融资结构随时间改变，不同阶段适用的折现率也可能不同。

## 定义

设公司只用普通股和债务融资，两者的市场价值分别为 $E$ 和 $D$。股东的[[hurdle-rate|必要回报率]]为 $r_e$，公司按当前市场条件借入同类款项的税前成本为 $r_d$。若全部利息都能在当期税前扣除，公司也能按边际所得税率 $\tau$ 享受全部节税收益，则**加权平均资本成本**（weighted average cost of capital，WACC）为
$$
\mathrm{WACC}=\frac{E}{D+E}r_e+\frac{D}{D+E}r_d(1-\tau).
$$

用[[discounted-cash-flow|贴现现金流法]]估值时，若各阶段的 WACC 能反映相应的经营风险和融资结构，就可以按这些利率将预期[[free-cash-flow|企业自由现金流]]逐段折回今天。计算这笔现金流时不扣利息，也不计利息带来的节税收益。节税收益已通过税后债务成本计入 WACC。

采用**分阶段折现率**时，记第 $s$ 年适用的年折现率为 $r_s$，第 $t$ 年末的预期现金流为 $C_t$。这笔现金流今天的现值为
$$
\mathrm{PV}_0(C_t)=\frac{C_t}{\prod_{s=1}^t(1+r_s)}.
$$

## 例子

**今天的债务成本.** 某房地产投资信托（real estate investment trust，REIT）有一批尚未到期的债券，票面利率是 $3.5\%$。若这家信托今天再发行同类债券，年融资成本为 $7.5\%$。计算 WACC 该用哪一个利率？

旧债的票息决定这批债券每年付多少利息。估算债务成本，要看市场今天要求多少回报。可以用同币种、同期限的无风险利率加上这家信托相应的[[credit-spread-and-repo-funding|信用利差]]来估算。

假设按市值计算，债务占这家信托全部债务和股权的 $60\%$。股东要求的年回报率为 $9\%$。若新增利息在当期和将来都不能节税，债务成本就不必再作抵税调整。由此得到
$$
\begin{aligned}
\mathrm{WACC}&=0.40\times9\%+0.60\times7.5\%\\
&=8.1\%.
\end{aligned}
$$
若误用旧债票面利率，算出的资本成本只有 $5.7\%$。新增利息能否节税，不能单凭 REIT 身份判断。对于美国 REIT，利息能节省多少税款，还与应税所得、已付股息扣除额等有关。

**经营风险的变化.** 上例估的是这家信托今天的资本成本。现在换一家软件公司。要给它未来六年的现金流折现，能一直沿用今天的 WACC 吗？

这家公司的客户大多是制造商，这些客户在经济衰退时往往会削减订单。公司预计，今后会有更多订单来自需求较稳定的行业。假设客户构成的变化使公司的现金流受经济周期的影响逐渐减小，投资者因而愿意接受较低的回报率。在其他条件不变的情况下，我们按图中三个阶段逐步调低 WACC。

公司预计第六年末的企业自由现金流为 100 万元。单看这笔钱，今天值多少？

![第一、二年适用的年 WACC 为 14%，第三、四年为 11%，第五、六年为 8.5%。从第六年末起，把 100 万元依次折回第四年末、第二年末和今天。](#fig-1)
*横轴上的 0 表示今天，1 至 6 表示各年年末。每个箭头跨两年，上方标的是该阶段的年 WACC。金额以万元计。*

从第六年末按 $8.5\%$ 折现两年，只能折到第四年末。要折回今天，还得经过前两个阶段。下式以万元计。
$$
\begin{aligned}
\mathrm{PV}_0(C_6)&=\frac{100}{1.14^2\times1.11^2\times1.085^2}\\
&\approx53.05.
\end{aligned}
$$
如果六年都用 $8.5\%$，就等于假定公司今天的经营风险已经降到了最后一个阶段的水平。这样会把现值高估约 8.24 万元。
$$
\frac{100}{1.085^6}-\mathrm{PV}_0(C_6)\approx61.29-53.05=8.24.
$$

## 性质

**杠杆与股权成本.** 第一个例子中，REIT 的债务成本比股权成本低。只要在公式里调高债务的权重，就能降低资本成本吗？

先不考虑所得税。假设一家公司的经营业务不变，只用借款替代一部分股本。两种融资方案下，公司都能按约付息，利息支出也都不随经营利润变化。债权人优先受偿，付息后剩下的利润归股东。因此，经营利润每增减 1 元，股东的收益也增减 1 元。借款替代了部分股本，同样的 1 元就占剩余股本更大的比例，股东回报率的波动也就更大。股东因而可能要求更高的回报率。

现在把公司所得税也算进来。在 Modigliani–Miller 模型中，假设企业永续经营，业务不增长，经营风险和税率不变，永续债务金额固定。利息在税前扣除所节省的税款称为**利息税盾**。假设企业当期就能取得全部节税收益，并按债务成本将这笔收益折现。忽略个人所得税和财务困境成本，记同一业务完全由股东出资时的资本成本为 $r_u$，则
$$
r_e=r_u+(1-\tau)(r_u-r_d)\frac{D}{E}.
$$
当 $r_u>r_d$、两者保持不变且 $\tau<1$ 时，债务股权比越高，股权成本就越高。

**抵税时点.** 定义中的 WACC 公式假设利息当期就能抵税。如果公司亏损或利息扣除受限，节税收益可能要到以后才能兑现。这时可以用调整现值法，先按无杠杆资本成本 $r_u$ 折现不含税盾的企业自由现金流，再根据节税收益预计兑现的时间和风险，加上税盾的现值。融资带来的其他影响另行估值。

**风险与预期现金流.** 软件公司的折现率随现金流对经济周期的敏感程度而变。若担心某位客户会取消订单，可以按取消的概率和损失金额调整预期现金流。再为扣除同一笔预期损失而提高折现率，就会重复计算。

## 关联

把[[roic|投入资本回报率]]与 WACC 相比，可以判断现有业务的回报能否覆盖资本成本。若要新建一条生产线，还得看这条产线的经营风险和融资结构与现有业务是否相同。差异较大时，要另估项目的资本成本，用它折现项目带来的增量自由现金流。

# cost of capital and staged discount rates

A company that borrows money pays interest. Even a firm with no debt incurs a cost of capital. Its shareholders could invest elsewhere at comparable risk, and the return they forgo is the firm’s cost of equity.

When a firm uses both debt and equity, the cash its operations generate after reinvestment is available to both lenders and shareholders. The discount rate for these cash flows therefore reflects the cost of both sources of capital. If the risk of the business or its financing mix changes over time, the appropriate discount rate may differ from one stage to the next.

## Definition

Suppose a firm finances its operations with common equity and debt, with market values $E$ and $D$. Let $r_e$ denote the [[hurdle-rate|required return on equity]] and $r_d$ the current pretax cost of comparable new debt. If the firm can deduct interest in full and realize the tax savings immediately at a marginal corporate tax rate of $\tau$, its **weighted average cost of capital** (WACC) is
$$
\mathrm{WACC}=\frac{E}{D+E}r_e+\frac{D}{D+E}r_d(1-\tau).
$$

In [[discounted-cash-flow|discounted cash flow valuation]], suppose each stage’s WACC reflects the business risk and financing mix for that stage. We can then discount expected [[free-cash-flow|free cash flow to the firm]] back to today one stage at a time, applying the WACC for each stage. Cash flows exclude interest payments and the associated tax savings. The discount rate already accounts for the tax savings.

With **staged discount rates**, let $r_s$ be the annual rate applicable during year $s$. The present value of an expected cash flow $C_t$ at the end of year $t$ is
$$
\mathrm{PV}_0(C_t)=\frac{C_t}{\prod_{s=1}^t(1+r_s)}.
$$

## Examples

**The cost of debt today.** A real estate investment trust (REIT) has bonds outstanding with a $3.5\%$ coupon. It would cost the trust $7.5\%$ a year to issue comparable bonds today. Which rate belongs in its WACC?

The coupon determines the interest payments on the old bonds. For the cost of debt we need the rate the market now requires. We can estimate it by adding the trust’s [[credit-spread-and-repo-funding|credit spread]] to a risk-free rate in the same currency and of the same maturity.

Suppose debt accounts for $60\%$ of the market value of the trust’s debt and equity combined. Shareholders require $9\%$ a year. Assume that additional interest expense generates no tax savings now or later. We therefore use the full pretax cost of debt in computing WACC.
$$
\begin{aligned}
\mathrm{WACC}&=0.40\times9\%+0.60\times7.5\%\\
&=8.1\%.
\end{aligned}
$$
Substituting the old coupon for the cost of debt would give just $5.7\%$. The lack of an additional tax benefit is specific to this example. For a US REIT, the effect of interest on tax depends in part on taxable income and the deduction for dividends paid.

**Changes in business risk.** The REIT example gives us a cost of capital as of today. Now consider a software firm. Can we use its current WACC to discount cash flows for all six years of a forecast?

Most of its customers are manufacturers that tend to cut orders in recessions. The firm expects to win more contracts in industries where demand holds up in downturns. Suppose this shift makes the firm’s cash flows less sensitive to the business cycle. Holding other factors fixed, we assume investors then require lower returns and the firm’s WACC falls in stages as shown below.

Expected free cash flow to the firm at the end of year six is 1 million yuan. What is that single cash flow worth today?

![The annual WACC is 14% in years one and two, 11% in years three and four, and 8.5% in years five and six. The year-six cash flow of 100, in units of 10,000 yuan, is discounted back through all three stages.](#fig-1)
*Time 0 is today. The numbers 1 through 6 mark the ends of the respective years. Each arrow spans two years, and the rate above it is the annual WACC for that stage. Amounts are in units of 10,000 yuan.*

The last rate takes us back only to the end of year four. We still have to discount through the two earlier stages. In units of 10,000 yuan, the result is
$$
\begin{aligned}
\mathrm{PV}_0(C_6)&=\frac{100}{1.14^2\times1.11^2\times1.085^2}\\
&\approx53.05.
\end{aligned}
$$
Using $8.5\%$ for all six years would treat the business as if it already had the lower risk expected in the final stage. That would overstate the present value by about 82,400 yuan. In units of 10,000 yuan, the difference is
$$
\frac{100}{1.085^6}-\mathrm{PV}_0(C_6)\approx61.29-53.05=8.24.
$$

## Properties

**Leverage and the cost of equity.** In the REIT example, debt costs less than equity. Could the trust reduce its WACC simply by increasing the weight on debt in the formula?

Ignore taxes for a moment. Suppose a firm replaces some equity with debt without changing its operations. Under either financing plan it can meet its interest payments, which do not vary with operating profit. Lenders have priority, and shareholders receive the residual earnings. A one-yuan rise or fall in operating profit therefore changes earnings available to shareholders by one yuan in the same direction. With less equity, the same change in earnings produces a larger swing in shareholders’ rate of return. They may therefore require a higher return.

Consider the Modigliani–Miller model with corporate taxes. Assume a perpetual business with no growth, constant business risk, a fixed amount of perpetual debt and a constant tax rate. The tax savings from deducting interest are the **interest tax shield**. Assume the firm realizes these savings in full as interest accrues and that we discount them at the cost of debt. Ignore personal taxes and distress costs. If $r_u$ is the cost of capital of the same business financed entirely with equity, then
$$
r_e=r_u+(1-\tau)(r_u-r_d)\frac{D}{E}.
$$
Suppose $r_u>r_d$ and $\tau<1$. If both $r_u$ and $r_d$ stay fixed, a higher debt-to-equity ratio raises the cost of equity.

**Timing of tax savings.** The WACC formula in the definition assumes an immediate tax benefit. If losses or limits on interest deductions delay the savings, the adjusted present value method lets us value them separately. Discount unlevered free cash flow at $r_u$, then add the present value of the tax savings based on when the firm expects to use them and how risky they are. Account separately for any other financing effects.

**Risk and expected cash flow.** In the software example, the rate changes because the firm’s exposure to the business cycle changes. Now consider the possibility that a particular customer cancels an order. If the cash flow forecast already reflects the probability and cost of cancellation, raising the rate to deduct the same expected loss would count it twice.

## Connections

Comparing [[roic|return on invested capital]] with WACC helps assess what the existing business earns relative to its cost of capital. To value a new production line, compare its operating risk and financing mix with those of the existing business. If they differ materially, estimate the project’s own cost of capital and use it to discount its incremental free cash flows.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[x=1.27cm,y=1cm,>=Stealth,every node/.style={font=\small}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \draw[black!65,->] (-0.14,0) -- (6.4,0) node[right] {$t$};
  \foreach \x in {0,1,...,6}{
    \draw[black!65] (\x,0.07)--(\x,-0.07) node[below] {$\x$};
  }
  \foreach \x in {0,2,4,6}{
    \draw[dotted,black!55] (\x,0)--(\x,1.10);
  }
  \draw[sea,very thick,<-] (0.045,1.10)--(1.96,1.10) node[midway,above] {$14\%$};
  \draw[sea,very thick,<-] (2.045,1.10)--(3.96,1.10) node[midway,above] {$11\%$};
  \draw[sea,very thick,<-] (4.045,1.10)--(5.96,1.10) node[midway,above] {$8.5\%$};
  \node[text=rust] at (6,1.95) {$C_6=100$};
  \node[text=rust] at (0,1.95) {$\mathrm{PV}_0=?$};
  \foreach \x in {0,6}{
    \draw[dotted,black!55] (\x,1.58)--(\x,1.18);
  }
\end{tikzpicture}
```
