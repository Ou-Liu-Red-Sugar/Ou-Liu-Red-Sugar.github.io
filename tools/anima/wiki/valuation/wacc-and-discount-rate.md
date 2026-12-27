+++
order = 5
catalog_order = 488
related = ["hurdle-rate", "discounted-cash-flow", "roic", "terminal-value", "enterprise-value-bridge", "credit-spread-and-repo-funding"]
aliases = ["WACC", "折现率"]
keywords = ["机会成本", "加权平均资本成本", "weighted average cost of capital", "利息税盾", "interest tax shield", "股权成本", "股权资本成本", "cost of equity", "债务成本", "cost of debt", "调整现值法", "adjusted present value", "APV"]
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
url = "https://pages.stern.nyu.edu/adamodar/pdfiles/papers/costofcapital.pdf"
lang = "en"
locators = [
  { page = 3, locator = "Opportunity cost and project risk" },
  { page = 24, locator = "The cost of debt, current and consistent" },
  { page = 25, locator = "The tax benefit of debt and market value weights" },
  { page = 27, locator = "Lesson 1, changes over time" },
  { page = 28, locator = "Lesson 2, risk and expected cash flows" },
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
  { page = 3, locator = "Proposition II without taxes" },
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

公司借钱要付利息。如果一家公司从不借钱，只用股东出的钱做生意，这笔钱有成本吗？股东原本可以投资于风险和期限相近的其他项目。他们放弃的预期回报，就是公司使用股东资金的机会成本。

假设这家公司改用银行贷款筹集一部分资金。经营所得扣除再投资后，剩下的现金可供股东和银行分配。给这笔现金流折现时，得把两种资金的成本都算进去。如果经营风险或融资结构随时间改变，不同阶段适用的折现率也可能不同。

## 定义

**资本成本**是企业使用资金的机会成本，通常用年率表示。

::: definition [加权平均资本成本] {#def-wacc}
设公司只用普通股和债务融资，两者的市场价值分别为 $E$ 和 $D$。股权成本 $r_e$ 是股东要求的年回报率。税前债务成本 $r_d$ 是公司今天借入一笔条件相近的款项所需支付的年利率。

公司在计算应税所得时扣除利息，由此节省的所得税称为**利息税盾**。若利息当期就能全额扣除，且公司能按边际所得税率 $\tau$ 取得全部节税收益，税后债务成本就是 $r_d(1-\tau)$。按股权和债务各自的市值占比加权，得到**加权平均资本成本**（weighted average cost of capital，WACC）。
$$
\mathrm{WACC}=\frac{E r_e+D r_d(1-\tau)}{D+E}.
$$
:::

用[[discounted-cash-flow|贴现现金流法]]估值时，我们按 WACC 折现预期的[[free-cash-flow|企业自由现金流]]（FCFF）。所用的 WACC 应反映这项业务的经营风险和融资结构。计算 FCFF 时，既不扣利息，也不加利息税盾。税盾已通过税后债务成本计入 WACC。若折现的是股权自由现金流，就用股权成本 $r_e$。

无论给哪种现金流折现，都要选择与计价币种相符的折现率。名义现金流配名义折现率，扣除通胀影响的实际现金流配实际折现率。

::: definition [分阶段折现率] {#def-staged-rates}
采用**分阶段折现率**时，先为预测期内的每个阶段选定年折现率。记第 $t$ 年末的预期现金流为 $C_t$，第 $s$ 年适用的年折现率为 $r_s$。从第 $t$ 年末折回今天，每年都用当年适用的折现率。这笔现金流的现值为
$$
\mathrm{PV}_0(C_t)=\frac{C_t}{\prod_{s=1}^t(1+r_s)}.
$$
:::

## 例子

**今天的债务成本.** 某房地产投资信托（real estate investment trust，REIT）有一批尚未到期的债券，票面年利率为 $3.5\%$。若这家信托今天再发行同类债券，年融资成本为 $7.5\%$。计算今天的 WACC，该选哪一个利率？

应选 $7.5\%$。旧债的票面利率决定这批债券每年付多少利息。估算当前的债务成本，得看市场今天要求多少回报。若没有新债报价，可以先选取与债券币种、期限相同的无风险利率，再加上这家信托相应的[[credit-spread-and-repo-funding|信用利差]]。

假设按市值计算，债务占这家信托全部融资的 $60\%$，普通股占 $40\%$。股东要求的年回报率为 $9\%$。再假设新增利息在当期和将来都不能节税，那么税后债务成本仍为 $7.5\%$。由此得到
$$
\begin{aligned}
\mathrm{WACC}&=0.40\times9\%+0.60\times7.5\%\\
&=8.1\%.
\end{aligned}
$$
若误用旧债票面利率，算出的 WACC 只有 $5.7\%$。新增利息不能节税是本例的假设，仅凭 REIT 身份无法得出这个结论。以美国 REIT 为例，新增利息能省下多少税，还与应税所得、已付股息扣除额等有关。

**经营风险的变化.** 上例算的是这家信托今天的资本成本。再看一家经营风险会随时间改变的软件公司。它今天的 WACC 能一直用到第六年吗？

这家软件公司的客户大多是制造商。这些客户在经济衰退时往往会削减订单。公司预计，今后会有更多订单来自需求较稳定的行业。假设随着这类订单占比上升，公司的现金流受经济周期的影响逐渐减小，投资者因而愿意接受较低的回报率。其他条件不变，我们把未来六年分成三个阶段，逐步调低 WACC。

公司预计第六年末的企业自由现金流为 100 万元。我们按人民币名义金额预测现金流，折现时也用相应的名义年率。单看第六年末这笔钱，今天值多少？

![第六年末的 100 万元先按年率 8.5% 折回第四年末，约值 84.95 万元。再按 11% 折回第二年末，约值 68.94 万元。最后按 14% 折回今天，约值 53.05 万元。](#fig-1)
*从右向左读，每个箭头跨两年，上方标出该阶段的年 WACC。横轴上的 0 表示今天。图中各金额是同一笔现金流在不同时点的价值，单位为万元。*

按年率 $8.5\%$ 折现两年，只能折回第四年末。余下四年分属前两个阶段，各按该阶段的年率折现两年。以下金额以万元计。
$$
\begin{aligned}
\mathrm{PV}_0(C_6)&=\frac{100}{1.14^2\times1.11^2\times1.085^2}\\
&\approx53.05.
\end{aligned}
$$
若六年都用 $8.5\%$，就等于假设公司今天的经营风险已经降到了最后一个阶段的水平。这样算出的现值会偏高，差额为
$$
\begin{aligned}
\frac{100}{1.085^6}-\mathrm{PV}_0(C_6)
&\approx61.29-53.05\\
&=8.24.
\end{aligned}
$$

## 性质

**杠杆与股权成本.** 上面那家信托的债务成本低于股权成本。多借些钱，少用些股本，就能降低 WACC 吗？

先不考虑所得税。假设公司用借款替代一部分股本，业务保持不变。无论采用哪种融资方案，公司都能按约付息，利息支出也不随经营利润变化。债权人优先收取利息，剩下的利润归股东。因此，经营利润每增减 1 元，股东的收益也增减 1 元。股本减少后，同样的 1 元占股本的比例更大，股东回报率的波动也就更大。承担了更大的风险，股东可能会要求更高的回报率。

股权成本上升，会不会抵消多用低成本债务带来的好处？我们把公司所得税也算进来，用 Modigliani–Miller 模型比较几种融资方案。假设公司永续经营，业务不增长，经营风险不变。每年末的预期企业自由现金流都是 $C$。这笔现金流已扣除经营所得应缴的税款，不含利息税盾。若完全用股权融资，记这项业务的资本成本为 $r_u$，则业务价值为 $V_U=C/r_u$。

再看几种债务融资方案。每种方案都假定公司在估值日按面值发行永续债，所以 $D$ 既是债券本金，也是当天的债务市值。发债金额因方案而异，发行后本金保持不变，每年付息 $r_dD$。

假设公司所得税率 $\tau$ 不变，利息当期就能足额抵税。忽略个人所得税和财务困境成本，并假设利息税盾可按债务成本折现。公司每年节税 $\tau r_dD$，这笔永续年金的现值为 $\tau D$。有债务时，公司的价值比完全用股权融资时多出这部分税盾的现值。
$$
E+D=V_U+\tau D.
$$
假设公司每年都将企业自由现金流和当年的节税收益全部分配给股东和债权人。在这个无增长的模型中，两者预期每年合计收到的金额为
$$
E r_e+D r_d=C+\tau r_dD.
$$
代入 $C=r_uV_U$ 和 $V_U=E+(1-\tau)D$，解得股权成本
$$
r_e=r_u+(1-\tau)(r_u-r_d)\frac{D}{E}.
$$
假设 $r_u>r_d$ 且 $\tau<1$。在 $r_u$ 和 $r_d$ 不变的情况下，债务与股权的市值之比越高，股权成本就越高。把上式代回 WACC 公式，得到
$$
\begin{aligned}
\mathrm{WACC}
&=\frac{C}{D+E}=\frac{r_u V_U}{D+E}\\
&=r_u\left(1-\tau\frac{D}{D+E}\right).
\end{aligned}
$$
在这个模型里，若不征公司所得税，股权成本的上升恰好抵消了增加低成本债务的影响，WACC 仍是 $r_u$。若公司所得税率为正、税盾能足额兑现，债务占比越高，WACC 越低。回到信托的例子，评估多借钱的影响时，不能把股权成本固定在原来的 $9\%$，只改两个权重。

**抵税时点.** 刚才推导含税的 WACC 时，假设利息当期就能足额抵税。如果公司亏损或利息扣除受限，节税收益可能要到以后才能兑现。这时可以用**调整现值法**（adjusted present value，APV），先按无杠杆资本成本 $r_u$ 折现不含税盾的企业自由现金流，得到 $V_U$。再按节税收益预计兑现的时间和风险，单独估算税盾的现值。若融资的影响仅限于利息税盾，调整后的价值为
$$
\mathrm{APV}=V_U+\mathrm{PV}_0(\text{利息税盾}).
$$
若还要考虑财务困境等成本，则应另扣其预期现值。

**风险与预期现金流.** 软件公司的折现率随现金流对经济周期的敏感程度而变。若担心某位客户会取消订单，又该怎样处理？

假设客户保留订单时，第六年末的企业自由现金流预计为 102 万元。客户有 $10\%$ 的可能取消订单，一旦取消，现金流就少 20 万元，降至 82 万元。按两种结果的概率加权，得到前例的预期现金流。金额以万元计。
$$
C_6=0.9\times102+0.1\times82=100.
$$
这 100 万元已经扣除了取消订单造成的 2 万元预期损失。再为同一笔损失调高折现率就会重复计算。不过，如果客户在经济衰退时更容易取消订单，现金流对经济周期的敏感程度仍会影响投资者要求的回报率。

## 关联

将[[roic|投入资本回报率]]与 WACC 相比，可以判断现有业务的回报能否覆盖资本成本。假设一家制造商打算新建一条生产线，能沿用现有业务的 WACC 吗？如果新产线的经营风险或融资结构与现有业务差异较大，就要另估项目的资本成本，用它折现项目带来的增量企业自由现金流。

# cost of capital and staged discount rates

A company pays interest on borrowed money. If it relies entirely on shareholders’ money, does it still face a cost of capital? The shareholders could invest elsewhere for the same period at comparable risk. The return they expect to earn on that alternative is the firm’s cost of equity.

Suppose the firm now borrows from a bank to meet part of its financing needs. The cash its operations generate after reinvestment is available to both the bank and the shareholders. The discount rate for that cash flow therefore reflects both sources of funding. If business risk or the financing mix changes over time, the appropriate rate may differ from one stage to the next.

## Definition

The **cost of capital** is the opportunity cost of the funds a business uses, usually expressed as an annual rate.

::: definition [weighted average cost of capital] {#def-wacc}
Suppose a firm uses only common equity and debt to finance its operations. Let $E$ and $D$ be their respective market values. The cost of equity $r_e$ is the annual return shareholders require. The pretax cost of debt $r_d$ is the annual rate the firm would pay on comparable new borrowing today.

The tax savings from deducting interest are the **interest tax shield**. If the firm can deduct all interest and realize the full tax savings immediately at a marginal corporate tax rate of $\tau$, its after-tax cost of debt is $r_d(1-\tau)$. Weighting the two costs by the market values of equity and debt gives the **weighted average cost of capital** (WACC).
$$
\mathrm{WACC}=\frac{E r_e+D r_d(1-\tau)}{D+E}.
$$
:::

In [[discounted-cash-flow|discounted cash flow valuation]], we can discount expected [[free-cash-flow|free cash flow to the firm]] (FCFF) at a WACC that reflects the risk and financing mix of the business. We calculate FCFF before interest payments and exclude the interest tax shield. The after-tax cost of debt already accounts for the shield. To discount free cash flow to equity, we use the cost of equity $r_e$ instead.

In either case, use a discount rate appropriate for the currency of the cash flows. Match nominal cash flows with a nominal rate and inflation-adjusted cash flows with a real rate.

::: definition [staged discount rates] {#def-staged-rates}
With **staged discount rates**, we set an annual rate for each stage of the forecast. Let $C_t$ be an expected cash flow at the end of year $t$ and $r_s$ the annual rate applicable during year $s$. Discounting back through every stage from year $t$ to today gives the present value
$$
\mathrm{PV}_0(C_t)=\frac{C_t}{\prod_{s=1}^t(1+r_s)}.
$$
:::

## Examples

**The cost of debt today.** A real estate investment trust (REIT) has bonds outstanding with a $3.5\%$ coupon. It would cost the trust $7.5\%$ a year to issue comparable bonds today. Which rate belongs in its WACC?

Use $7.5\%$. The coupon determines the interest payments on the old bonds. The cost of debt reflects what lenders charge the trust today. If there is no quote for a new issue, we can estimate the cost by adding the trust’s [[credit-spread-and-repo-funding|credit spread]] to a risk-free rate in the same currency and of the same maturity.

Suppose debt accounts for $60\%$ of financing by market value and common equity for $40\%$. Shareholders require $9\%$ a year. Assume additional interest expense generates no tax savings now or later, so the after-tax cost of debt is also $7.5\%$. We obtain
$$
\begin{aligned}
\mathrm{WACC}&=0.40\times9\%+0.60\times7.5\%\\
&=8.1\%.
\end{aligned}
$$
Substituting the old coupon for the cost of debt would give just $5.7\%$. The lack of an additional tax benefit is specific to this example. For a US REIT, the tax savings from additional interest depend in part on taxable income and the deduction for dividends paid.

**Changes in business risk.** The REIT example gives us a cost of capital as of today. Now consider a software firm whose business risk is expected to change. Can we use its current WACC for all six years of a forecast?

Most of its customers are manufacturers that tend to cut orders in recessions. The software firm expects a growing share of orders from industries where demand holds up in downturns. Suppose this shift makes its cash flows less sensitive to the business cycle. With everything else held constant, investors would then require lower returns. We model the decline in WACC in three two-year stages.

We use nominal cash flows in thousands of yuan and the corresponding nominal discount rates. The company forecasts FCFF of 1,000 at the end of year six. What is that single cash flow worth today?

![In thousands of yuan, the year-six cash flow of 1,000 is worth about 849.5 at the end of year four, 689.4 at the end of year two and 530.5 today. Reading from right to left, the annual rates are 8.5%, 11% and 14%.](#fig-1)
*Each arrow spans two years. The rate above it is the annual WACC for that stage. The amounts, in thousands of yuan, show the value of the same cash flow at different dates. Time 0 is today.*

Discounting for two years at $8.5\%$ takes us back only to the end of year four. We still have four years to cover, two at each of the earlier rates. In thousands of yuan, the present value is
$$
\begin{aligned}
\mathrm{PV}_0(C_6)&=\frac{1{,}000}{1.14^2\times1.11^2\times1.085^2}\\
&\approx530.5.
\end{aligned}
$$
Using $8.5\%$ for all six years would treat the business as if it already had the lower risk expected in the final stage. The overstatement in thousands of yuan would be
$$
\begin{aligned}
\frac{1{,}000}{1.085^6}-\mathrm{PV}_0(C_6)
&\approx612.9-530.5\\
&=82.4.
\end{aligned}
$$

## Properties

**Leverage and the cost of equity.** In the REIT example, debt costs less than equity. Could the trust lower its WACC just by replacing some equity with debt?

Ignore taxes for a moment. Suppose a firm replaces some equity with debt without changing its operations. Under either financing plan it can meet its interest payments, which do not vary with operating profit. Lenders have priority, and shareholders receive the residual earnings. A one-yuan rise or fall in operating profit therefore changes earnings available to shareholders by one yuan in the same direction. With less equity, the same change in earnings produces a larger swing in shareholders’ rate of return. They may therefore require a higher return.

Does a higher cost of equity offset the savings from using more debt? To examine both effects, consider the Modigliani–Miller model with corporate income tax. Assume the firm operates in perpetuity with no growth and no change in business risk. Its expected after-tax FCFF at each year-end is $C$, excluding the interest tax shield. Let $r_u$ be the cost of capital if the business is financed entirely with equity. Its unlevered value is $V_U=C/r_u$.

Under each plan that uses debt, the firm issues perpetual bonds at par on the valuation date. Thus $D$ is both the principal and the market value of the debt on that date. The principal varies across plans but remains fixed under each plan. Annual interest payments are $r_dD$.

Assume a constant corporate tax rate $\tau$ and immediate use of the full interest deduction. Ignore personal taxes and financial distress costs. Suppose the cost of debt is the appropriate discount rate for the tax shield. The annual tax savings of $\tau r_dD$ then have a present value of $\tau D$, which adds to the value of the business.
$$
E+D=V_U+\tau D.
$$
Each year, the tax savings increase the cash available to shareholders and lenders. If the firm distributes all that cash, the two groups’ expected annual receipts in this no-growth model satisfy
$$
E r_e+D r_d=C+\tau r_dD.
$$
Substituting $C=r_uV_U$ and $V_U=E+(1-\tau)D$ and solving for the cost of equity gives
$$
r_e=r_u+(1-\tau)(r_u-r_d)\frac{D}{E}.
$$
Suppose $r_u>r_d$ and $\tau<1$. If both $r_u$ and $r_d$ stay fixed, a higher debt-to-equity ratio raises the cost of equity. Substituting into the WACC formula gives
$$
\begin{aligned}
\mathrm{WACC}
&=\frac{C}{D+E}=\frac{r_u V_U}{D+E}\\
&=r_u\left(1-\tau\frac{D}{D+E}\right).
\end{aligned}
$$
In this model, without corporate taxes the rise in the cost of equity exactly offsets the greater use of cheaper debt. WACC stays at $r_u$. With a positive corporate tax rate and a fully usable tax shield, WACC falls as the debt weight rises. In the REIT example, we cannot assess the effect of borrowing more by changing the weights while holding the cost of equity at $9\%$.

**Timing of tax savings.** The derivation with corporate taxes assumes an immediate tax benefit. Losses or limits on interest deductions may delay the savings. The **adjusted present value** (APV) method lets us value them separately. First, discount unlevered free cash flow at $r_u$ to obtain $V_U$. Then discount the expected tax savings according to their timing and risk. If the tax shield is the only effect of financing,
$$
\mathrm{APV}=V_U+\mathrm{PV}_0(\text{tax shield}).
$$
If financing also entails costs such as financial distress, subtract their expected present value.

**Risk and expected cash flow.** We changed the software firm’s discount rate because its exposure to the business cycle changed. How should we account for the possibility that one customer cancels an order?

Suppose there is a $10\%$ chance the customer will cancel the order. In thousands of yuan, expected FCFF at the end of year six is 1,020 if the order goes ahead. Cancellation would reduce it by 200, to 820. Weighting the two outcomes by their probabilities gives the original forecast.
$$
\begin{aligned}
C_6&=0.9\times1{,}020+0.1\times820\\
&=1{,}000.
\end{aligned}
$$
The drop from 1,020 to 1,000 already accounts for the expected loss from cancellation. Raising the discount rate to account for that same loss would count it twice. If cancellations are more likely in a recession, investors will still take the firm’s exposure to the business cycle into account when setting their required return.

## Connections

Comparing [[roic|return on invested capital]] with WACC helps assess whether the existing business covers its cost of capital. Can a manufacturer use its existing WACC for a new production line? If the project’s operating risk or financing mix differs materially from that of the existing business, estimate the project’s own cost of capital and use it to discount the incremental free cash flow to the firm.

# 图源 / Figure sources

```tikz fig-1 zh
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
  \foreach \x/\v in {0/53.05,2/68.94,4/84.95,6/100}{
    \node[text=rust] at (\x,1.99) {$\v$};
    \draw[dotted,black!55] (\x,1.73)--(\x,1.18);
  }
\end{tikzpicture}
```

```tikz fig-1 en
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
  \foreach \x/\v in {0/530.5,2/689.4,4/849.5,6/{1{,}000}}{
    \node[text=rust] at (\x,1.99) {$\v$};
    \draw[dotted,black!55] (\x,1.73)--(\x,1.18);
  }
\end{tikzpicture}
```
