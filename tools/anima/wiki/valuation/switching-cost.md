+++
order = 8
catalog_order = 491
related = ["total-cost-of-ownership", "economic-moat", "pricing-power", "unit-economics", "deferred-revenue", "ai-disintermediation-and-loyalty"]
aliases = ["切换成本", "switching costs", "customer switching cost"]
keywords = ["迁移成本", "工作流锁定"]
passages = [
  { url = "/zh/notebook/competition-pricing-power-substitution/#nb-d04-switching-selfbuild", order = 164 },
  { url = "/zh/notebook/customers-products-pricing/#nb-d01-software-contracts", order = 192 },
  { url = "/fieldnotes/register/#CTAS", order = 341 },
  { url = "/fieldnotes/register/#FAST", order = 343 },
  { url = "/fieldnotes/register/#GWW", order = 344 },
  { url = "/fieldnotes/register/#LII", order = 355 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/customers-products-pricing/"
zh = "NB-D01 · 客户、产品与收费方式"
en = "NB-D01 · Customers, Products and Pricing"

[[sources]]
collection = "notebook"
url = "/zh/notebook/competition-pricing-power-substitution/"
zh = "NB-D04 · 竞争、定价权与替代"
en = "NB-D04 · Competition, Pricing Power and Substitution"

[[sources]]
collection = "fieldnotes"
url = "/zh/fieldnotes/"
url_en = "/en/fieldnotes/"
zh = "田野笔记"
en = "Fieldnotes"

[[references]]
author = "Joseph Farrell and Paul Klemperer"
title = "Coordination and Lock-In: Competition with Switching Costs and Network Effects"
url = "https://www.nuffield.ox.ac.uk/economics/papers/2006/w7/Farrell_KlempererWP.pdf"
lang = "en"
locators = [
  { page = 12, locator = "§ 2.1" },
]

[[references]]
author = "ACCA"
title = "Relevant costs"
url = "https://www.accaglobal.com/gb/en/student/exam-support-resources/fundamentals-exams-study-resources/f5/technical-articles/relevant-costs.html"
lang = "en"
locators = [
  { locator = "§§ 1 and 4, sunk costs and changes in cash flows" },
]

[[references]]
author = "Peter S. Fader and Bruce G. S. Hardie"
title = "What’s Wrong With This CLV Formula?"
url = "https://www.brucehardie.com/notes/033/what_is_wrong_with_this_CLV_formula.pdf"
lang = "en"
locators = [
  { page = 2, locator = "Issue #3" },
  { page = 3, locator = "Issue #5" },
]
+++

# 转换成本

一家工厂若改向另一家供应商采购原料，每年能少付 10 万元。但要把新原料用到生产线上，工厂得先花 24 万元重新验证工艺。只有更换供应商才要付这笔验证费，所以它是工厂的**转换成本**。每年省下的原料款能不能抵掉这笔钱，还得看生产线还能用几年。

## 定义

客户更换产品或供应商时，与继续使用原产品或向原供应商采购相比，额外承担的代价就是**转换成本**。常见的有解约费、数据迁移费、员工培训费，以及转换期间停工可能造成的损失。

## 例子

**工艺验证.** 假设开头的工厂无论用哪种原料，产量和原料用量都一样。一批产品中，无需返工就通过首次检验的产品占比称为一次合格率。先假设两种原料的一次合格率相同。除了原料款和验证费，其他收支都不变。

若更换供应商，工厂今天就要付验证费。原料款则在每年末结算。生产线再用两年，省下的原料款够抵掉验证费吗？再用四年呢？

![工厂今天支付 24 万元，此后每年末节省 10 万元。第 3 年和第 4 年的两笔节省额落在阴影区。](#fig-1)
*如果第二年末停产，图中阴影内的两笔节省额就都没有了。*

先不计折现。与继续向原供应商采购相比，生产线再用两年或四年，工厂的净节省额分别为
$$
\begin{aligned}
2\times10-24&=-4\ \text{万元},\\
4\times10-24&=16\ \text{万元}.
\end{aligned}
$$
两年省下的原料款不够付验证费，四年则有余。如果生产线恰好还能用三年呢？三年共省 30 万元，比验证费多出 6 万元。可是验证费今天就得付，最后一笔原料款要到第三年末才能省下来。

若年折现率为 $15\%$，三年省下的原料款折到今天只有约 22.83 万元。以万元计，更换供应商的净现值为
$$
\begin{aligned}
\Delta V&=\sum_{t=1}^3\frac{10}{1.15^t}-24\\
&\approx 22.83-24=-1.17.
\end{aligned}
$$

**已付的费用.** 工厂当初采用旧原料时若也付过验证费，今天还要把这笔钱算进去吗？换不换供应商都收不回的费用属于沉没成本，不影响今天的选择。若只有继续向原供应商采购才能拿到退款，那么更换供应商时放弃的这笔退款也算转换成本。

## 性质

**原料质量与返工费.** 三年省下的原料款折回今天，离付清验证费还差约 1.17 万元。如果新原料能提高一次合格率呢？假设工厂把首次检验不合格的产品全部送回车间返工，每件返工费相同。一次合格率提高，返工的产品就少了。只要省下的返工费折回今天能补上这笔差额，更换供应商就不吃亏。

比较两种方案时，取相同的生产期限，把各项收支都折算到今天。记销售收入扣除返工费等支出后的现值为 $U$。原料款和工厂实际承担的转换成本另算，现值分别记为 $P$ 和 $K$。下标 $n$ 和 $o$ 分别指新旧供应商。更换供应商的净现值为
$$
\Delta V=(U_n-U_o)+(P_o-P_n)-K.
$$
$\Delta V$ 为正时，更换供应商更划算。若为负，继续向原供应商采购更划算。若恰好为零，两种方案等值。

例如，若三年节省的返工费合计现值为 2 万元，改用新原料就能净省约 0.83 万元。这 2 万元已经计入 $U_n-U_o$，不能再从验证费中扣一遍。

**定价权.** 回到两种原料一次合格率相同的情形。原供应商的报价虽然较高，继续向它采购却可以免去验证费。按上例的三年期限和折现率比较，原方案的[[total-cost-of-ownership|总拥有成本]]仍低约 1.17 万元。

如果新供应商今天就补贴 2 万元验证费呢？工厂实际负担的转换成本 $K$ 就降至 22 万元。三年省下的原料款现值仍约为 22.83 万元，改向新供应商采购反倒能净省约 0.83 万元。原供应商若想留住这家工厂，就很难维持原来的报价。这是转换成本影响供应商[[pricing-power|定价权]]的一种方式。

**软件迁移与续约.** 转换成本也会影响软件客户是否续约。一家企业更换销售管理系统时，即使能自动导入客户档案，也得逐一核对员工的访问权限，重新测试与合作伙伴交换数据的接口。这些额外开支可能使企业决定续用原来的系统。可是，客户都续约了，软件公司就能保住原来的年费收入吗？

假设软件公司按付费账号数收取年费。原有客户全都续约了，但每家都少买了一成账号。按客户数算，续约率是 $100\%$。若每个账号的年费不变，也没有其他收费，这批客户续约后的合同年费总额就只有续约前的九成，[[net-revenue-retention|净收入留存率]]为 $90\%$。

## 关联

软件公司除了要估计客户续约的概率，还要估计每家客户每年能贡献多少钱。在[[unit-economics|单位经济模型]]中，用订阅收入扣除为客户提供服务所需的变动成本，得到[[contribution-margin|边际贡献]]。把每家新客户未来各年的预期边际贡献折算到签约时，加总就得到这里的[[customer-lifetime-value|客户终身价值]]（LTV）。

另设一批客户在第一年年初签约，都用满第一年，年末每家带来 $G$ 元的边际贡献。客户在每年末结算后决定是否续约。每次合约到期时，客户都有 $c$ 的概率永久流失。留存客户的平均边际贡献每年按同一比率 $g$ 变化，$g$ 可以为负。

第一年末，每家客户都有 $1-c$ 的概率续约。到了第二年末，续约的客户平均每家贡献 $G(1+g)$ 元，流失的客户贡献为零。按最初签约的客户数平均，就要把这两种结果都算进去。若年折现率为 $r>-1$，前两年每家新客户的预期边际贡献折回签约日，现值分别为
$$
\begin{aligned}
V_1&=\frac{G}{1+r},\\
V_2&=\frac{G(1-c)(1+g)}{(1+r)^2}.
\end{aligned}
$$

客户再续约一次，才会在下一年继续为软件公司带来边际贡献。留存客户的平均边际贡献可能增加，也可能减少，折现期则多了一年。若 $r$、$c$ 和 $g$ 每年不变，各年预期边际贡献的现值就构成等比数列，公比为
$$
q=\frac{(1-c)(1+g)}{1+r}.
$$
当 $0\le q<1$ 时，求和得到
$$
\begin{aligned}
\mathrm{LTV}&=\frac{G}{1+r}\sum_{j=0}^{\infty}q^j\\
&=\frac{G}{r+c-g+cg}.
\end{aligned}
$$

若留存客户的平均边际贡献不变，即 $g=0$，就有 $\mathrm{LTV}=G/(r+c)$。两式所得的 LTV 均未扣除[[customer-acquisition-cost|获客成本]]。再减去期初的平均获客成本，就得到每家新客户的净贡献现值。

# switching cost

A factory could save 100,000 yuan a year on raw materials by changing suppliers. Before it can use the new material, it has to spend 240,000 yuan to requalify the production process. The factory incurs this **switching cost** only if it changes suppliers. Whether the savings cover it depends on how long the production line stays in service.

## Definition

**Switching costs** are the extra costs a customer incurs by changing products or suppliers compared with keeping the current product or supplier. Examples include cancellation fees, the cost of moving data and training staff, and expected losses from downtime during the change.

## Examples

**Process qualification.** Suppose the factory uses the same quantity of material and produces the same number of units whichever supplier it chooses. The proportion of units that pass the first inspection without rework is called the first-pass yield. For now, assume both materials give the same first-pass yield. Only the material bill and the qualification fee change.

If the factory switches suppliers, it pays the qualification fee today. It settles its material bills at the end of each year. Will the savings cover the fee if the line runs for another two years? What if it runs for four?

![The factory pays 240,000 yuan today and saves 100,000 yuan at the end of each year. The shaded area covers the savings in years three and four.](#fig-1)
*If the line shuts down at the end of year two, the savings shown in the shaded area never materialize.*

Before discounting, the net savings over two and four years, in thousands of yuan, are
$$
\begin{aligned}
2\times100-240&=-40,\\
4\times100-240&=160.
\end{aligned}
$$
Two years of savings fall short. Four years more than cover the fee. What if the line has exactly three years left? The savings total 300,000 yuan, or 60,000 yuan more than the fee. But the fee is due today, and the factory does not save the last 100,000 yuan until the end of year three.

At an annual discount rate of $15\%$, the savings are worth about 228,300 yuan today. The net present value of switching, in thousands of yuan, is
$$
\begin{aligned}
\Delta V&=\sum_{t=1}^3\frac{100}{1.15^t}-240\\
&\approx 228.3-240=-11.7.
\end{aligned}
$$

**Past payments.** What if the factory also paid a fee to qualify the original material? If it cannot recover that fee under either option, the payment is a sunk cost and has no bearing on the decision today. A refund available only if the factory stays with its current supplier is different. Giving up the refund is a cost of switching.

## Properties

**Quality and rework.** In the three-year example, the present value of the savings on materials falls about 11,700 yuan short of the qualification fee. What if the new material improves first-pass yield? Suppose every unit that fails the first inspection needs rework at the same cost per unit. A higher yield means fewer units to rework. If the present value of those savings covers the shortfall, the factory is at least as well off switching.

Compare the two alternatives over the same production period. Let $U$ denote the present value of sales revenue net of rework and similar costs. Account separately for the present value of material purchases, $P$, and the present value of switching costs borne by the factory, $K$. Subscripts $n$ and $o$ refer to the new and old suppliers. The net present value of switching is
$$
\Delta V=(U_n-U_o)+(P_o-P_n)-K.
$$
If $\Delta V>0$, switching pays. If $\Delta V<0$, staying with the current supplier is more profitable. At $\Delta V=0$ the factory is indifferent.

Suppose the rework savings over three years are worth 20,000 yuan today. The shortfall becomes a net gain of about 8,300 yuan. The savings already enter $U_n-U_o$. Deducting them from the qualification fee as well would count them twice.

**Pricing power.** Return to the case where first-pass yield is the same for both materials. The current supplier charges more for materials, but staying with it saves the entire qualification fee. Over three years at the same discount rate, the [[total-cost-of-ownership|total cost of ownership]] is about 11,700 yuan lower with the current supplier.

What if the new supplier offers to cover 20,000 yuan of the qualification fee today? The factory’s switching cost $K$ falls to 220,000 yuan. The savings on materials are still worth about 228,300 yuan today, so switching now saves about 8,300 yuan on balance. The current supplier will find it harder to keep the factory’s business at the old price. This is one way switching costs affect a supplier’s [[pricing-power|pricing power]].

**Software migration and renewals.** Switching costs can also influence whether customers renew a software subscription. A company considering a new sales management system can import its customer records automatically. It still has to check each employee’s access rights and retest the interfaces it uses to exchange data with business partners. The extra work may persuade the company to keep its current system. If all customers renew, can the vendor count on the same annual fees?

Suppose the vendor charges a flat annual fee per seat. Every customer renews, but each buys $10\%$ fewer seats. The customer renewal rate is $100\%$. If the price per seat stays the same and there are no other charges, total contracted annual fees for the same group fall by $10\%$ at renewal. The vendor’s [[net-revenue-retention|net revenue retention]] is therefore $90\%$.

## Connections

The software vendor’s [[unit-economics|unit economics]] depend both on whether customers renew and on each customer’s contribution. Subtracting the variable costs of serving a customer from subscription revenue gives the [[contribution-margin|contribution margin]]. Here, [[customer-lifetime-value|customer lifetime value]] (LTV) is the sum of the expected annual contributions per new customer, discounted to the date of signing.

Now consider a group of customers who sign up at the start of year one. They all stay for the full year, each contributing $G$ yuan at year-end. At the end of each year, starting with year one, customers decide whether to renew after settling their bills. Each customer still under contract has a probability $c$ of leaving for good. The average contribution per retained customer changes at an annual rate $g$, which can be negative.

Each original customer has a probability $1-c$ of renewing for year two. At the end of that year, customers who renewed contribute $G(1+g)$ yuan each on average. Customers who left contribute nothing. Both groups count when we average over the original customers. At an annual discount rate $r>-1$, the first two years’ expected contributions per original customer have the following present values at signing.
$$
\begin{aligned}
V_1&=\frac{G}{1+r},\\
V_2&=\frac{G(1-c)(1+g)}{(1+r)^2}.
\end{aligned}
$$

Each additional year brings another renewal decision, a potential change in average contribution per retained customer and one more year of discounting. With $r$, $c$ and $g$ constant, the present values form a geometric sequence with common ratio
$$
q=\frac{(1-c)(1+g)}{1+r}.
$$
For $0\le q<1$, the sum of those present values is
$$
\begin{aligned}
\mathrm{LTV}&=\frac{G}{1+r}\sum_{j=0}^{\infty}q^j\\
&=\frac{G}{r+c-g+cg}.
\end{aligned}
$$

If the average contribution per retained customer stays constant, $g=0$ and $\mathrm{LTV}=G/(r+c)$. Neither formula deducts the upfront [[customer-acquisition-cost|customer acquisition cost]]. Subtract that cost per new customer from LTV to find the net present value of the customer’s contributions.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[x=1.85cm,y=.082cm,>=Stealth,every node/.style={font=\small,inner sep=1.5pt}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \fill[sea!9] (2.5,-7.5) rectangle (4.42,17.5);
  \draw[densely dotted,sea!75!black] (2.5,-7.5)--(2.5,17.5);
  \draw[black!70,->] (-.33,0)--(4.66,0);
  \node[anchor=west] at (-.32,22.5) {更换供应商后的现金流变化（万元）};
  \draw[rust,very thick,->] (0,0)--(0,-24) node[below] {$-24$};
  \node[above] at (0,0) {今天};
  \node[anchor=west,text=rust] at (.17,-22.2) {工艺验证费};
  \foreach \x in {1,...,4}{
    \draw[sea,very thick,->] (\x,0)--(\x,10) node[above] {$+10$};
    \node[below] at (\x,0) {第 \x{} 年末};
  }
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[x=1.85cm,y=.082cm,>=Stealth,every node/.style={font=\small,inner sep=1.5pt}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \fill[sea!9] (2.5,-7.5) rectangle (4.42,17.5);
  \draw[densely dotted,sea!75!black] (2.5,-7.5)--(2.5,17.5);
  \draw[black!70,->] (-.33,0)--(4.66,0);
  \node[anchor=west] at (-.32,22.5) {Cash flows from switching (thousands of yuan)};
  \draw[rust,very thick,->] (0,0)--(0,-24) node[below] {$-240$};
  \node[above] at (0,0) {Today};
  \node[anchor=west,text=rust] at (.17,-22.2) {Qualification fee};
  \foreach \x in {1,...,4}{
    \draw[sea,very thick,->] (\x,0)--(\x,10) node[above] {$+100$};
    \node[below] at (\x,0) {Year \x};
  }
\end{tikzpicture}
```
