+++
order = 30
catalog_order = 544
related = ["real-return", "wacc-and-discount-rate", "capital-allocation", "roic"]
aliases = ["门槛收益率"]
keywords = ["投资门槛"]
passages = [
  { url = "/zh/notebook/account-goals-capital-hurdles/#nb-m02-hurdle-waterfall", order = 144 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/account-goals-capital-hurdles/"
zh = "NB-M02 · 用钱日期、持仓与换仓成本"
en = "NB-M02 · Payment Dates, Positions and Switching Costs"

[[references]]
author = "Aswath Damodaran"
title = "Introduction to Corporate Finance"
url = "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/background/cfin.htm"
lang = "en"
locators = [{ locator = "The Investment Principle" }]

[[references]]
author = "CFA Institute"
title = "Capital Investments and Capital Allocation"
url = "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/capital-investments-and-capital-allocation"
lang = "en"
locators = [{ locator = "Overview · Net present value, internal rate of return and return on invested capital" }]

[[references]]
author = "Institutional Limited Partners Association"
title = "ILPA Model LPA Term Sheet (DBD Version)"
url = "https://ilpa.org/wp-content/uploads/2020/07/ILPA-Model-LPA-Term-Sheet-DBD-Version.pdf"
lang = "en"
locators = [{ locator = "Preferred Return and Distributions/Waterfall", page = 3 }]
+++

# 最低要求回报率

节能改造和试销新品各需投入 100 元。公司预计，一年后能通过节能改造省下 109 元电费，从新品试销中净收回 112 元。试销新品的预期回报更高，为什么公司却可能只愿意做节能改造？

## 定义

**最低要求回报率**（hurdle rate）是企业或投资者事先为一项投资设定的最低可接受的预期回报率，记作 $h$。这里的 $h$ 是与现金流币种一致的名义年回报率。

设一项投资期初支出 $I>0$，预计一年后净收回 $C$，没有其他现金流。项目达标的条件是预期回报率不低于 $h$，即
$$
\frac{C-I}{I}\ge h.
$$

## 例子

**两项投资的取舍.**

假设公司可以分别决定是否投资这两个项目。除期初投入外，每个项目都只有一笔年末现金流。节能改造预计节省 109 元，试销新品预计净收回 112 元，这两笔金额都已扣除所得税。节能改造的预期回报率为 $9\%$，试销新品的为 $12\%$。若公司统一要求 $10\%$，只有试销新品达标。

不过，两个项目的风险可能不同。公司可以为每个项目找一项期限相同、风险相近的替代投资，用它的预期回报率来估计原项目的[[wacc-and-discount-rate|资本成本]]，再以此为门槛。

假设节电量和电价都相对稳定，新品销量却容易随经济景气程度起落。根据可比投资的预期回报率，公司估计节能改造的资本成本为 $7\%$，试销新品的为 $15\%$。

![统一门槛为 10%。节能改造的预期回报率为 9%，比资本成本高 2 个百分点。试销新品的预期回报率为 12%，比资本成本低 3 个百分点。](#fig-hurdles)
*圆点表示预期回报率。按统一门槛（虚线）衡量，只有试销新品达标。改用各项目的资本成本（短竖线），就只有节能改造达标。*

按各自的资本成本折现，两项投资预计在年末带来的现金流今天各值多少？从现值中扣除期初投入的 100 元，得到各项目的净现值（NPV），单位为元。
$$
\begin{aligned}
\text{节能改造}\quad &\frac{109}{1.07}-100\approx 1.87,\\
\text{试销新品}\quad &\frac{112}{1.15}-100\approx -2.61.
\end{aligned}
$$

当期初投入等于年末现金流的现值时，净现值为零，项目恰好达标。因此，公司今天最多愿为节能改造投入约 101.87 元，为试销新品投入约 97.39 元。试销新品虽然预计多收回 3 元，但按它较高的资本成本折现，现值却低于所需的 100 元。

## 性质

**分期回款与内部收益率.**

若改造后的设备能连续几年节省电费，就要把各年节省的金额分别折现。设期初投入 $I>0$，项目持续 $T$ 年，第 $t$ 年末预计的增量净现金流为 $C_t$。以固定的年回报率 $h>-1$ 为门槛，项目的净现值为
$$
\mathrm{NPV}(h)=-I+\sum_{t=1}^T\frac{C_t}{(1+h)^t}.
$$

净现值为正，说明按这个门槛折现后，预计净现金流的现值超过了期初投入。

使净现值等于零的折现率称为**内部收益率**（IRR）。假设期初投入以后各期净现金流都非负，且至少一期为正。随着折现率提高，每一笔正现金流的现值都连续下降，所以净现值连续且严格递减。

当折现率从右侧趋近于 $-1$ 时，净现值趋于正无穷。折现率趋于正无穷时，净现值趋于 $-I$。因此，净现值只在一个折现率下为零。记这个唯一的内部收益率为 $r$，则
$$
\mathrm{NPV}(h)>0\quad\Longleftrightarrow\quad r>h.
$$

若项目结束时还要支付一大笔清理费，净现金流可能再次转负。假设今天投入 100 元，第一年末收回 230 元，第二年末支付 132 元清理费。按元计，项目的净现值为
$$
\mathrm{NPV}(h)=-100+\frac{230}{1+h}-\frac{132}{(1+h)^2}.
$$
折现率取 $10\%$ 或 $20\%$，净现值都等于零。若门槛是 $15\%$，两个内部收益率一个在门槛之下，一个在门槛之上。选不同的内部收益率作比较，结论会正好相反。直接按 $15\%$ 折现，净现值约为 0.19 元，项目达标。

## 关联

**换仓的税后比较.**

在应税账户里卖出已经升值的股票，若要从卖出所得中留一笔钱缴税，能用来买另一只股票的资金就少了。新买的股票要涨多少，两年后清仓时的税后所得才能和继续持有原来那只股票一样多？

沿用投资学笔记里的例子。我们当初花 100 美元买入股票甲，今天这笔持仓值 160 美元。我们可以继续持有甲，也可以今天卖掉甲，改买股票乙。两种方案都在两年后的同一天清仓。

假设两只股票都不分红，不计交易费用。每次卖出若有盈利，就留出盈利的 $20\%$ 缴税，不再投入。如果我们继续持有甲，且甲在这两年里累计上涨 $25\%$，那么清仓时这笔持仓就值 200 美元。扣税后可得
$$
200-0.2(200-100)=180\ \text{美元}.
$$

如果今天就卖出甲，扣税后能用来买乙的资金为
$$
160-0.2(160-100)=148\ \text{美元}.
$$
设乙两年的税前累计涨幅为 $g>0$。清仓时，除了收回 148 美元本金，我们还能留下盈利的 $80\%$。要使两种方案的税后所得都为 180 美元，就要满足
$$
\begin{aligned}
148+0.8\times148g&=180,\\
g&=\frac{40}{148}\approx27.03\%.
\end{aligned}
$$
乙的累计涨幅要比甲高约 2.03 个百分点。在这组假设下，换仓所需的最低税前年化回报率为
$$
h_{\text{换仓}}=\sqrt{1+g}-1\approx12.71\%.
$$

## 补充

### 公司资本成本与项目资本成本

企业做[[capital-allocation|资本配置]]时，若新项目的经营风险和融资结构与现有业务相近，可以用公司的税后加权平均资本成本（WACC）估计项目的资本成本。用这一利率折现的应是项目的税后、融资前增量自由现金流。若现金流按不变价格估算，应改用同一币种的[[real-return|实际收益率]]折现。

要考察公司整体的资本使用成效，可以看[[roic|投入资本回报率]]（ROIC）。

### 基金分配条款中的 hurdle rate

在私募股权基金的分配条款中，hurdle rate 可以指计算有限合伙人优先回报的约定比率。例如，合同可以规定，先向有限合伙人返还约定的出资，再分配优先回报，此后普通合伙人才开始参与业绩分成。哪些出资计入、从哪天起算、是否复利，取决于合同。

# hurdle rate

An energy efficiency upgrade and a trial launch of a new product each cost 100 yuan up front. A company expects the upgrade to save 109 yuan on electricity in one year and the trial to bring in 112 yuan net. Why might it approve only the upgrade, even though the trial has the higher expected return?

## Definition

A **hurdle rate** $h$ is the minimum expected rate of return a company or investor sets before deciding whether to invest. Here $h$ is a nominal annual rate in the currency of the cash flows.

Suppose a project costs $I>0$ today and is expected to generate a single net cash inflow of $C$ in one year. The project meets the hurdle if its expected return is at least $h$, that is,
$$
\frac{C-I}{I}\ge h.
$$

## Examples

**Project-specific hurdles.**

Suppose the company can approve each project independently. The expected savings of 109 yuan and the expected net proceeds of 112 yuan are both after tax. Each project has just two cash flows, the initial outlay and the year-end inflow. The upgrade has an expected return of $9\%$ and the product trial $12\%$. Only the trial meets a company-wide hurdle of $10\%$.

The two projects may differ in risk. For each one, what could the company expect to earn on an alternative investment with the same time horizon and similar risk? That expected return provides an estimate of the project’s [[wacc-and-discount-rate|cost of capital]], which the company can use as its hurdle rate.

Suppose both the electricity price and the amount of energy saved are relatively stable, while demand for the new product rises and falls with the economy. Based on comparable investments, the company estimates a cost of capital of $7\%$ for the upgrade and $15\%$ for the trial.

![The upgrade is expected to earn 9% against a cost of capital of 7%. The trial is expected to earn 12% against a cost of capital of 15%. The uniform cutoff is 10%.](#fig-hurdles)
*The dots show expected returns. Only the product trial meets the common hurdle (dashed line). When each project’s cost of capital (short vertical bar) sets the hurdle, only the upgrade qualifies.*

How much is each expected year-end cash flow worth today? Discounting at each project’s cost of capital and subtracting the initial outlay gives the net present value (NPV) in yuan.
$$
\begin{aligned}
\text{Upgrade}\quad &\frac{109}{1.07}-100\approx 1.87,\\
\text{Trial}\quad &\frac{112}{1.15}-100\approx -2.61.
\end{aligned}
$$

At an initial outlay equal to the present value of its expected cash flow, a project has zero NPV and just meets its hurdle. The company could spend up to about 101.87 yuan on the upgrade but only 97.39 yuan on the trial. The trial is expected to bring in 3 yuan more, yet its higher cost of capital puts the present value of that cash flow below the 100 yuan required today.

## Properties

**Cash flows over several years.**

If an upgrade cuts electricity bills for several years, discount each year’s savings separately. Let $I>0$ be the initial outlay and $C_t$ the expected incremental net cash flow at the end of year $t$ of a $T$-year project. At a constant annual hurdle rate $h>-1$, the project’s NPV is
$$
\mathrm{NPV}(h)=-I+\sum_{t=1}^T\frac{C_t}{(1+h)^t}.
$$

A positive NPV means that the present value of the expected cash flows exceeds the initial investment.

An **internal rate of return** (IRR) is a discount rate at which NPV is zero. Suppose all cash flows after the initial outlay are nonnegative and at least one is positive. As the discount rate rises, the present value of each positive cash flow falls continuously. NPV is therefore continuous and strictly decreasing.

As the discount rate approaches $-1$ from above, NPV tends to positive infinity. As the rate tends to positive infinity, NPV approaches $-I$. It crosses zero exactly once. Writing $r$ for the unique IRR, we have
$$
\mathrm{NPV}(h)>0\quad\Longleftrightarrow\quad r>h.
$$

A cleanup bill can turn the final cash flow negative. Suppose a project costs 100 yuan today, pays 230 yuan at the end of year one and requires a cleanup payment of 132 yuan at the end of year two. Its NPV in yuan is
$$
\mathrm{NPV}(h)=-100+\frac{230}{1+h}-\frac{132}{(1+h)^2}.
$$
The two IRRs, $10\%$ and $20\%$, fall on opposite sides of a $15\%$ hurdle. Choosing one IRR over the other would reverse the decision. Discounting at the hurdle rate itself gives a positive NPV of about 0.19 yuan, so the project clears the hurdle.

## Connections

**The return required to switch stocks.**

Selling a stock at a gain in a taxable account can leave less money to reinvest if the investor sets aside part of the proceeds for tax. How much must the replacement stock gain over two years to match the after-tax proceeds from holding on to the original stock?

In the investment notebook’s example, an investor paid USD 100 for a position in stock A that is now worth USD 160. The investor can keep A or sell it today and buy stock B. In either case, the investor sells the entire position on the same date two years from now.

Assume neither stock pays dividends and there are no trading costs. On each sale the investor sets aside $20\%$ of any gain for tax and does not reinvest it. If A gains $25\%$ over the two years, the original holding will be worth USD 200. Selling it then leaves
$$
200-0.2(200-100)=180\ \text{USD}.
$$

Selling A today would leave the following amount to invest in B.
$$
160-0.2(160-100)=148\ \text{USD}.
$$
Let $g>0$ be B’s cumulative pretax rate of return over the two years. On selling B, the investor keeps the initial USD 148 and $80\%$ of the gain. To match the USD 180 from holding A, the return must satisfy
$$
\begin{aligned}
148+0.8\times148g&=180,\\
g&=\frac{40}{148}\approx27.03\%.
\end{aligned}
$$
B must gain about 2.03 percentage points more than A over the two years. Under these assumptions, the minimum annualized pretax return on B is
$$
h_{\text{switch}}=\sqrt{1+g}-1\approx12.71\%.
$$

## Supplements

### Company and project costs of capital

In [[capital-allocation|capital allocation]], a company’s after-tax weighted average cost of capital (WACC) can serve as an estimate of a project’s cost of capital if the project’s operating risk and financing mix resemble those of the existing business. Use this rate to discount the project’s incremental free cash flows after tax and before financing. Cash flows stated in constant prices call for a [[real-return|real rate of return]] in the same currency.

[[roic|Return on invested capital]] (ROIC) measures how effectively the company as a whole uses its capital.

### Hurdles in private equity fund agreements

A private equity fund agreement can specify a hurdle rate for calculating the preferred return due to limited partners. For example, the agreement may provide for the return of specified contributions to limited partners and payment of their preferred return before the general partner receives any carried interest. The agreement determines which contributions count, when the return starts accruing and whether it compounds.

# 图源 / Figure sources

```tikz fig-hurdles zh
\begin{tikzpicture}[x=.92cm,y=1cm,every node/.style={font=\large,inner sep=1.4pt}]
\definecolor{sea}{HTML}{126453}
\definecolor{rust}{HTML}{92351D}
\draw[black!55,dashed] (4,.45) -- (4,4.45);
\node[above] at (4,4.45) {统一门槛 $10\%$};
\foreach \y in {1,3}{\draw[black!45] (0,\y) -- (10,\y);}
\draw[very thick,sea] (1,3) -- (3,3);
\draw[very thick,rust] (6,1) -- (9,1);
\draw[very thick] (1,2.78) -- (1,3.22);
\draw[very thick] (9,.78) -- (9,1.22);
\fill[sea] (3,3) circle (3pt);
\fill[rust] (6,1) circle (3pt);
\node[above,text=sea] at (1.95,3.2) {节能改造 $9\%$};
\node[below] at (1.5,2.7) {资本成本 $7\%$};
\node[above,text=rust] at (7,1.2) {试销新品 $12\%$};
\node[below] at (8.6,.67) {资本成本 $15\%$};
\end{tikzpicture}
```

```tikz fig-hurdles en
\begin{tikzpicture}[x=.92cm,y=1cm,every node/.style={font=\large,inner sep=1.4pt}]
\definecolor{sea}{HTML}{126453}
\definecolor{rust}{HTML}{92351D}
\draw[black!55,dashed] (4,.45) -- (4,4.45);
\node[above] at (4,4.45) {Uniform hurdle $10\%$};
\foreach \y in {1,3}{\draw[black!45] (0,\y) -- (10,\y);}
\draw[very thick,sea] (1,3) -- (3,3);
\draw[very thick,rust] (6,1) -- (9,1);
\draw[very thick] (1,2.78) -- (1,3.22);
\draw[very thick] (9,.78) -- (9,1.22);
\fill[sea] (3,3) circle (3pt);
\fill[rust] (6,1) circle (3pt);
\node[above,text=sea] at (1.95,3.2) {Upgrade $9\%$};
\node[below] at (1.5,2.7) {Cost of capital $7\%$};
\node[above,text=rust] at (7,1.2) {Product trial $12\%$};
\node[below] at (8.6,.67) {Cost of capital $15\%$};
\end{tikzpicture}
```
