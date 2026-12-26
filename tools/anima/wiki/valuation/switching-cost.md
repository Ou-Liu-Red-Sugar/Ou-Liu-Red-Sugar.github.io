+++
order = 8
catalog_order = 491
related = ["total-cost-of-ownership", "economic-moat", "pricing-power", "unit-economics", "deferred-revenue", "ai-disintermediation-and-loyalty"]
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
  { locator = "1. Sunk costs" },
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

一家工厂如果改向另一家供应商采购原料，每年能少付 10 万元。可是要把新原料用到生产线上，工厂得先花 24 万元重新验证工艺。只有更换供应商才要付这笔验证费，所以它是工厂的**转换成本**。省下的原料款够不够抵掉这笔钱，取决于生产线还能用几年。

## 定义

**转换成本**是客户改用另一种产品或改向另一家供应商采购时，相比维持现状多承担的代价，包括解约费、迁移和培训开支，以及转换期间可能停工造成的预期损失。已经支付、无论换不换都收不回的钱属于沉没成本。若更换供应商会使客户失去一笔本可拿到的退款，这笔损失也算转换成本。

## 例子

**软件迁移.** 企业更换销售管理系统时，若能自动导入客户档案，就省下了一部分数据迁移费。但员工在新系统里能查看哪些资料，仍要逐一核对。与合作伙伴交换数据的接口也得重新测试。这两项工作所需的额外开支仍是转换成本。

**工艺验证.** 回到开头的工厂。假设两种原料的用量相同，产品的一次合格率也相同，除了原料款和验证费，其他收支都一样。工厂今天付验证费，此后每年年末结算原料款。生产线再用两年，省下的原料款够抵掉验证费吗？再用四年呢？

![工厂今天支付 24 万元，此后每年末节省 10 万元。第 3 年和第 4 年的两笔节省额落在阴影区。](#fig-1)
*横轴以年计，金额以万元计。如果第二年末停产，工厂就省不下阴影区里的两笔原料款。*

暂不计折现，两种情况下工厂净节省的金额分别为
$$
\begin{aligned}
2\times10-24&=-4\ \text{万元},\\
4\times10-24&=16\ \text{万元}.
\end{aligned}
$$
如果生产线还能用三年，不计折现也能净省 6 万元。可是工厂今天就得付验证费，最后一笔原料款要到第三年末才能省下来。若年折现率为 $15\%$，更换供应商的净现值为
$$
\sum_{t=1}^{3}\frac{10}{1.15^t}-24
\approx-1.17\ \text{万元}.
$$

按这个折现率算，三年省下的原料款折回今天还不够付验证费。

## 性质

**更换供应商的收益.** 刚才假设更换原料不影响产品的一次合格率。这家工厂要把初检不合格的产品送回车间返工。若新原料能提高一次合格率，工厂就能省下一部分返工费。

在同一生产期限内，记使用原料所得收益扣除返工等费用后的现值为 $U$，原料款的现值另记为 $P$。下标 $n$ 和 $o$ 分别指新旧供应商。把转换成本也折算到今天，记其现值为 $K$。更换供应商给工厂带来的净收益增量为
$$
\Delta V=(U_n-U_o)+(P_o-P_n)-K.
$$
当 $\Delta V>0$ 时，更换更划算。当 $\Delta V<0$ 时，继续向原供应商采购更划算。若 $\Delta V=0$，两种方案的净收益相等。节省的返工费已经计入 $U_n-U_o$，再从 $K$ 中扣除就重复计算了。

**定价权与续约.** 假设两种原料给工厂带来的收益相同，转换成本只有验证费。若节省的原料款折回今天还不够付验证费，即使原供应商报价略高，工厂继续向它采购的[[total-cost-of-ownership|总拥有成本]]仍然更低。若新供应商补贴一部分验证费，工厂实际承担的转换成本就会下降，原供应商的[[pricing-power|提价空间]]也随之缩小。

即使原有客户全都续约，采购量也可能减少。若单价不变，每家客户都少买一些，原供应商的[[net-revenue-retention|净收入留存率]]就会低于 $100\%$。

## 关联

在供应商的[[unit-economics|单位经济模型]]里，客户续约的概率和续约后的采购量都会影响[[customer-lifetime-value|客户终身价值]]（LTV）。假设一批新客户第一年都履约，每家在第一年末给供应商带来的[[contribution-margin|边际贡献]]为 $G$。从第一年起，每次年末结算完，客户都有 $c$ 的概率永久流失，留存客户的平均边际贡献每年增长 $g$。

每家新客户第二年继续采购的概率是 $1-c$。继续采购的客户平均能带来 $G(1+g)$ 的边际贡献。因此，按最初的客户数计算，第二年末每家客户的预期边际贡献为
$$
G(1-c)(1+g).
$$

若年折现率为 $r>-1$，且 $r$、$c$ 和 $g$ 每年不变，各年预期边际贡献的现值构成等比数列，首项为 $G/(1+r)$，公比为
$$
q=\frac{(1-c)(1+g)}{1+r}.
$$
当 $0\le q<1$ 时，把各年现值相加，得到
$$
\begin{aligned}
\mathrm{LTV}&=\frac{G}{1+r}\sum_{j=0}^{\infty}q^j\\
&=\frac{G}{r+c-g+cg}.
\end{aligned}
$$
若留存客户的平均边际贡献不变，即 $g=0$，便得到 $\mathrm{LTV}=G/(r+c)$。再减去期初支付的[[customer-acquisition-cost|获客成本]]，就得到扣除获客投入后的单客贡献现值。

# switching cost

A factory can save 100,000 yuan a year on raw materials by changing suppliers. Before it can use the new material, it has to spend 240,000 yuan to requalify the process. The factory incurs this **switching cost** only if it changes suppliers. Whether the savings cover it depends on how long the production line will stay in service.

## Definition

**Switching costs** are the extra costs a customer incurs by changing products or suppliers compared with staying put. They include termination fees, migration and training costs, and expected losses from possible downtime during the change. Past outlays that cannot be recovered under either option are sunk costs. If switching means giving up a refund the customer could otherwise collect, the lost refund counts as a switching cost.

## Examples

**Software migration.** A company replacing its sales management system can save on data migration by importing customer records automatically. It still has to check which records each employee can access and retest the interfaces used to exchange data with business partners. The extra cost of that work is part of the cost of switching.

**Process qualification.** Suppose the factory in the opening example uses the same amount of either material and achieves the same first-pass yield, the share of units that pass inspection without rework. Only the material bill and the qualification fee change. The factory pays for qualification today and settles its material bills at each year-end. Will the savings cover the cost if the line runs for another two years? What if it runs for four?

![The factory pays 240,000 yuan today and saves 100,000 yuan at the end of each year. The shaded area covers the savings in years three and four.](#fig-1)
*Time is in years and amounts are in units of 10,000 yuan. If the line closes at the end of year two, the factory forgoes the savings for years three and four, shown in the shaded area.*

Ignoring discounting, net savings in units of 10,000 yuan are
$$
\begin{aligned}
2\times10-24&=-4,\\
4\times10-24&=16.
\end{aligned}
$$
With three years left, the undiscounted savings would exceed the fee by 60,000 yuan. But the fee is due today, and the factory has to wait until the end of year three for the last 100,000 yuan in savings. At an annual discount rate of $15\%$, the net present value of switching, in units of 10,000 yuan, is
$$
\sum_{t=1}^{3}\frac{10}{1.15^t}-24
\approx-1.17.
$$

At that discount rate, the present value of three years of savings falls short of the qualification fee.

## Properties

**Gains from switching.** So far we have assumed that first-pass yield stays the same. If the factory reworks every unit that fails inspection, a higher first-pass yield with the new material also saves on rework.

Compare both materials over the same production period. Let $U$ be the present value of the benefits of using a material, net of rework and similar costs. Account separately for the present value of material purchases, $P$, and the present value of switching costs, $K$. The subscripts $n$ and $o$ refer to the new and old suppliers. The factory’s net gain from switching is
$$
\Delta V=(U_n-U_o)+(P_o-P_n)-K.
$$
Switching pays if $\Delta V>0$. Staying with the incumbent pays more if $\Delta V<0$. At $\Delta V=0$ the alternatives have equal net benefits. Rework savings already enter $U_n-U_o$. Deducting them from $K$ as well would count them twice.

**Pricing power and renewals.** Suppose both materials deliver the same benefits and the qualification fee is the only switching cost. If the present value of the savings falls short of that fee, the factory faces a lower [[total-cost-of-ownership|total cost of ownership]] with the incumbent, even at a higher purchase price. If the new supplier covers part of the fee, the factory pays less to switch and the incumbent loses some [[pricing-power|pricing power]].

Even if every existing customer renews, order volumes can fall. If prices stay the same and each customer buys less, the incumbent's [[net-revenue-retention|net revenue retention]] falls below $100\%$.

## Connections

For a supplier modeling its [[unit-economics|unit economics]], both the probability of renewal and the volume purchased after renewal affect [[customer-lifetime-value|customer lifetime value]] (LTV). Suppose every customer in a new cohort stays for the first year and generates a [[contribution-margin|contribution margin]] of $G$ at year-end. After each year-end payment, starting with the first, each customer leaves permanently with probability $c$. Average contribution per retained customer grows at rate $g$ each year.

Each new customer has a probability $1-c$ of returning in year two. Those who return contribute $G(1+g)$ on average. The expected contribution per original customer at the end of year two is therefore
$$
G(1-c)(1+g).
$$

Let $r>-1$ be the annual discount rate. If $r$, $c$ and $g$ stay constant, the present values of the expected annual contributions form a geometric sequence with first term $G/(1+r)$ and common ratio
$$
q=\frac{(1-c)(1+g)}{1+r}.
$$
For $0\le q<1$, the sum of these present values is
$$
\begin{aligned}
\mathrm{LTV}&=\frac{G}{1+r}\sum_{j=0}^{\infty}q^j\\
&=\frac{G}{r+c-g+cg}.
\end{aligned}
$$
If average contribution per retained customer stays constant, $g=0$ and $\mathrm{LTV}=G/(r+c)$. Subtracting the upfront [[customer-acquisition-cost|customer acquisition cost]] gives the present value of contributions per customer net of acquisition spending.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[x=1.75cm,y=0.084cm,>=Stealth,every node/.style={font=\small}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \fill[sea!8] (2.5,-8) rectangle (4.4,17);
  \draw[black!70,->] (-0.45,0)--(4.68,0) node[right] {$t$};
  \draw[rust,very thick,->] (0,0)--(0,-24) node[below] {$-24$};
  \node[above] at (0,0) {$0$};
  \foreach \x in {1,...,4}{
    \draw[sea,very thick,->] (\x,0)--(\x,10) node[above] {$+10$};
    \node[below] at (\x,0) {$\x$};
  }
  \draw[densely dotted,sea!70!black] (2.5,-8)--(2.5,17);
\end{tikzpicture}
```
