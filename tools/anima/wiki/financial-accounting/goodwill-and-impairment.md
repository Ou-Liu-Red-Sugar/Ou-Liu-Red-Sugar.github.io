+++
order = 7
catalog_order = 516
related = ["invested-capital", "roic", "capital-allocation", "earnings-quality"]
aliases = ["并购商誉", "Goodwill"]
keywords = ["资产减值"]
passages = [
  { url = "/zh/notebook/earnings-quality-comparability/#nb-e06-quality", order = 209 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/segments-shared-costs-consolidation/"
zh = "NB-E04 · 分部、共同成本与合并"
en = "NB-E04 · Segments, Shared Costs and Consolidation"

[[sources]]
collection = "notebook"
url = "/zh/notebook/earnings-quality-comparability/"
zh = "NB-E06 · 盈利质量与可比口径"
en = "NB-E06 · Earnings Quality and Comparability"

[[references]]
author = "财政部"
title = "企业会计准则第 20 号——企业合并"
url = "https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46228.htm"
lang = "zh"
locators = [{ locator = "第十三、十四条" }]

[[references]]
author = "财政部"
title = "企业会计准则解释第 5 号"
url = "https://kjs.mof.gov.cn/zhengcefabu/201211/t20121122_701308.htm"
lang = "zh"
locators = [{ locator = "第一问" }]

[[references]]
author = "财政部"
title = "企业会计准则第 18 号——所得税"
url = "https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46230.htm"
lang = "zh"
locators = [{ locator = "第十一、十七条" }]

[[references]]
author = "财政部"
title = "企业会计准则第 8 号——资产减值"
url = "https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46240.htm"
lang = "zh"
locators = [{ locator = "第四、六、十七、二十二至二十五条" }]

[[references]]
author = "IFRS Foundation"
title = "IAS 36 Impairment of Assets"
url = "https://www.ifrs.org/issued-standards/list-of-standards/ias-36-impairment-of-assets/"
lang = "en"
locators = [{ locator = "About · Recoverable amount and goodwill impairment" }]

[[references]]
author = "FASB"
title = "ASU 2017-04, Simplifying the Test for Goodwill Impairment"
url = "https://storage.fasb.org/ASU2017-04.pdf"
lang = "en"
locators = [{ locator = "ASC 350-20-35-8 and 35-13", page = 14 }]

[[references]]
author = "Teladoc Health, Inc."
title = "Form 10-K, 2022"
url = "https://www.sec.gov/Archives/edgar/data/1477449/000155837023002559/tdoc-20221231x10k.htm"
lang = "en"
locators = [{ locator = "Item 8 · Consolidated statements of operations" }]

[[references]]
author = "The Kraft Heinz Company"
title = "Fourth quarter and full year 2018 results"
url = "https://www.sec.gov/Archives/edgar/data/1637459/000163745919000010/ex991-erq42018.htm"
lang = "en"
locators = [{ locator = "February 2019 · Impairment losses" }]

[[references]]
author = "The Kraft Heinz Company"
title = "Form 10-K, fiscal 2018"
url = "https://www.sec.gov/Archives/edgar/data/1637459/000163745919000049/form10-k2018.htm"
lang = "en"
locators = [{ locator = "Items 7 and 8 · Goodwill and intangible asset impairment losses" }]
+++

# 商誉与减值测试

买方出价 10 亿美元收购一家软件公司，这家公司的账面净资产只有 8,000 万美元。两者相差的 9.2 亿美元都是商誉吗？

这家公司靠多年期服务合同取得收入，合同带来的客户关系在原来的账上没有单独列示。本例中，买方还得确认这项无形资产和相应的递延所得税负债。用收购价扣除调整后的可辨认净资产，剩下的才是商誉。

收购后，买方预期的协同效应要通过具体业务才能产生收益。商誉本身不能独立带来现金流，所以要和受益的业务一起做减值测试。

## 定义

设买方一次购入另一家企业的全部股权，交易构成非同一控制下的企业合并。以 $P$ 表示合并成本，以 $A$ 和 $L$ 分别表示按购买日适用准则确认、计量的可辨认资产和承担的负债。若 $P>A-L$，买方在合并报表中将差额确认为**商誉**，即
$$
G=P-(A-L).
$$

见《企业会计准则第 20 号——企业合并》第十三、十四条。购买日还要辨认被购买方原先未入账的无形资产，确认条件见《企业会计准则解释第 5 号》第一问。

## 例子

**购买价款分摊（PPA）.** 仍以这笔收购为例，购买日和年末的金额都用 M 美元表示。假设客户关系源于合同权利，购买日公允价值为 200，计税基础为零。按 $25\%$ 的适用税率，买方要就这项差额确认递延所得税负债（第 18 号准则第十一、十七条）。除图中所列项目外，其他资产、负债的计量都不变。

![原账面净资产 80，加客户关系 200，减递延所得税负债 50，得可辨认净资产 230。收购价 1,000，剩余 770 为商誉。金额单位为 M 美元。](#fig-1)
*购买日的价款分摊（单位为 M 美元）。单独确认客户关系后，还要从可辨认资产中扣除相关的递延所得税负债。*

**年末测试.** 假设收购带来的协同效应都归这项软件业务，买方按《企业会计准则第 8 号——资产减值》把商誉全部分摊给这个资产组。年末，资产组连同商誉的账面价值为 1,040。预计未来现金流量的现值为 840，公允价值减去处置费用后的净额为 790。两者中较高的一项就是可收回金额。

若不含商誉的资产组未发生减值，计算结果为
$$
\begin{aligned}\text{资产组减值损失}&=1\,040-\max(840,790)=200,\\\text{剩余商誉}&=770-200=570.\end{aligned}
$$
这笔损失计入当期损益，先冲减商誉。这里的损失小于商誉的账面价值，因而无需再冲减其他资产。

## 性质

**减值测试.** 按照中国企业会计准则，企业合并形成的商誉不摊销。即使没有减值迹象，企业也要在每年年末进行减值测试。若受益的资产组或资产组组合出现减值迹象，先测试不含商誉的部分，确认相应损失，再把商誉计入账面价值进行测试。含商誉的测试中，损失超过商誉的部分按规定分摊给其他资产。见第 8 号准则第四、六、十七、二十二至二十五条。

国际会计准则 `IAS 36` 以受益的现金产生单元或其组合为对象，比较账面价值与可收回金额。发生减值时，也先冲减商誉。

美国上市公司按 `ASC 350-20-35-8` 做定量测试时，则比较报告单位的账面价值和公允价值。忽略相关所得税影响，账面价值超过公允价值的部分确认为商誉减值损失，最多冲减分摊给该报告单位的全部商誉。这三套准则均不允许转回已经确认的商誉减值损失。

**报表列示.** Teladoc Health（`TDOC`）2022 年合并损益表单列了约 134 亿美元商誉减值。Kraft Heinz（`KHC`）2019 年 2 月公布的约 154 亿美元则合计了 2018 年第四季度商誉和其他无形资产减值。其 2018 财年 10-K 列示该季度合计约 155 亿美元，全年合计约 159 亿美元，其中商誉减值约 70 亿美元。

## 关联

确认商誉减值时没有相应的现金流出。如果按账面价值计算[[invested-capital|投入资本]]并计入商誉，减值会使投入资本减少，却不会改变收购时付出的价款。假设软件公司没有债务和多余现金，除上述减值外，按收购价计算的投入资本没有其他变化。若次年税后经营利润为 60 M 美元，用原始投入和减值后的账面投入分别计算[[roic|投入资本回报率]]，得到
$$
\frac{60}{1\,000}=6\%,\qquad\frac{60}{800}=7.5\%.
$$
两项计算用了同一笔利润。评价管理层当初的[[capital-allocation|资本配置]]决策，要把这笔减值加回投入资本。若已出售部分业务，只加回仍持有业务的累计商誉减值，利润也取同一范围。

如果买方公布的调整后利润还剔除了客户关系摊销，核查[[earnings-quality|盈利质量]]时，可以对照它为留住客户实际花了多少钱。

# goodwill and impairment

A buyer offers USD 1 billion for a software company with net assets of just USD 80 million on its books. Is the whole USD 920 million difference goodwill?

The company earns revenue from multiyear service contracts. Its balance sheet does not show the resulting customer relationships as a separate asset. In this case, the buyer recognizes those relationships and the related deferred tax liability. Goodwill is what remains after subtracting the adjusted identifiable net assets from the price paid.

The expected benefits reflected in goodwill depend on the business that earns the cash flows. That is why the buyer tests goodwill for impairment together with the operations that benefit from the acquisition.

## Definition

Suppose a buyer acquires all the shares of a business in one transaction outside common control. Let $P$ be the acquisition cost, $A$ the identifiable assets acquired and $L$ the liabilities assumed, each measured under the applicable acquisition-date rules. If $P>A-L$, the buyer recognizes the excess as **goodwill** in its consolidated accounts,
$$
G=P-(A-L).
$$

See Articles 13 and 14 of China’s Accounting Standard for Business Enterprises No. 20. Question 1 of Interpretation No. 5 addresses intangible assets the acquired business previously had not recognized.

## Examples

**Purchase price allocation (PPA).** Amounts in this example are in USD millions. For the software acquisition, assume that the customer relationships arise from contractual rights, have a fair value of 200 and a tax base of zero. At a tax rate of $25\%$, the difference gives rise to a deferred tax liability (Chinese Standard No. 18, Articles 11 and 17). Assume no other adjustments to the target’s books.

![In USD millions, book net assets of 80 plus customer relationships of 200 less a deferred tax liability of 50 give identifiable net assets of 230. The remaining 770 of the purchase price of 1,000 is goodwill.](#fig-1)
*Purchase price allocation at the acquisition date (USD millions). The deferred tax liability reduces the net increase in identifiable assets from recognizing the customer relationships.*

**Year-end test.** Suppose the software business is the only asset group expected to benefit from the synergies. Under China’s Standard No. 8, the buyer allocates all the goodwill to this group. At year-end its carrying amount including goodwill is 1,040. The present value of expected cash flows is 840 and fair value less costs of disposal is 790. The higher of the two is the recoverable amount.

Assuming no impairment of the group excluding goodwill, the test gives
$$
\begin{aligned}\text{Loss}&=1{,}040-\max(840,790)=200,\\\text{Goodwill remaining}&=770-200=570.\end{aligned}
$$
The buyer recognizes the loss in profit or loss and writes down goodwill first. Here, goodwill absorbs the entire loss, leaving the carrying amounts of the other assets unchanged.

## Properties

**Impairment tests.** Under Chinese standards, acquired goodwill is not amortized. The buyer tests it at each year-end even if there are no signs of impairment. If there are signs of impairment, the buyer first tests the asset group or groups excluding goodwill and recognizes any resulting loss. It then tests the group including goodwill. Any further loss beyond the goodwill balance is allocated to other assets subject to limits (Standard No. 8, Articles 4, 6, 17 and 22–25).

Under `IAS 36` the buyer tests a cash-generating unit or group of units against its recoverable amount, reducing goodwill first.

For a US public company, the quantitative test under `ASC 350-20-35-8` compares a reporting unit’s carrying amount with its fair value. Ignoring tax effects, the goodwill impairment loss equals any excess of carrying amount over fair value, capped at the goodwill allocated to that reporting unit. All three frameworks prohibit reversing goodwill impairment.

**Reported losses.** Teladoc Health (`TDOC`) reported about USD 13.4 billion of goodwill impairment in its 2022 consolidated statement of operations. The USD 15.4 billion Kraft Heinz (`KHC`) announced in February 2019 combined goodwill and other intangible asset impairments for the fourth quarter of 2018. Its fiscal 2018 Form 10-K put that quarter’s total at about USD 15.5 billion and the annual total at USD 15.9 billion, of which about USD 7 billion was goodwill impairment.

## Connections

A goodwill impairment is a noncash charge. If the book value of [[invested-capital|invested capital]] includes goodwill, the charge reduces that value without changing what the buyer paid. Suppose the software company had no debt or excess cash and the impairment was the only change to invested capital since the purchase. With after-tax operating profit of USD 60 million the following year, the [[roic|return on invested capital]] based on the original price and on the written-down amount, respectively, is
$$
\frac{60}{1{,}000}=6\%,\qquad\frac{60}{800}=7.5\%.
$$
Both calculations use the same profit. To assess the original [[capital-allocation|capital allocation]] decision, add the impairment back to invested capital. After a partial disposal, include only the cumulative impairments and profits attributable to the operations still held.

If the buyer also excludes amortization of customer relationships from adjusted earnings, compare that adjustment with the actual cost of retaining customers when evaluating [[earnings-quality|earnings quality]].

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[>=Stealth, every node/.style={font=\small,align=center},box/.style={rounded corners=2pt,minimum height=1.08cm,minimum width=2.45cm,draw=sea,fill=teal!7}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \node[box] (b1) at (0,2.8) {原账面净资产\\[2pt]$80$};
  \node[box] (b2) at (2.85,2.8) {客户关系\\[2pt]$+200$};
  \node[box,draw=rust,fill=orange!8] (b3) at (5.7,2.8) {递延所得税负债\\[2pt]$-50$};
  \node[box,minimum width=3.12cm] (na) at (2.85,0.78) {可辨认净资产\\[2pt]$230$};
  \draw[->,sea] (b1.south) |- (na.west); \draw[->,sea] (b2.south) -- (na.north); \draw[->,rust] (b3.south) |- (na.east);
  \draw[->,sea] (na.south) -- (2.85,-0.45);
  \node[anchor=east] at (1.45,-1.08) {购买价款\\[2pt]$1{,}000$};
  \node at (2.85,-1.08) {净资产\\[2pt]$230$};
  \node[box,draw=rust,fill=orange!9] at (5.7,-1.08) {商誉\\[2pt]$770$}; \node at (1.66,-1.28) {$-$}; \node at (4.1,-1.28) {$=$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[>=Stealth, every node/.style={font=\small,align=center},box/.style={rounded corners=2pt,minimum height=1.08cm,minimum width=2.45cm,draw=sea,fill=teal!7}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \node[box] (b1) at (0,2.8) {Book net assets\\[2pt]$80$};
  \node[box] (b2) at (2.85,2.8) {Customer\\relationships\\[2pt]$+200$};
  \node[box,draw=rust,fill=orange!8] (b3) at (5.7,2.8) {Deferred tax\\liability\\[2pt]$-50$};
  \node[box,minimum width=3.12cm] (na) at (2.85,0.78) {Identifiable net assets\\[2pt]$230$};
  \draw[->,sea] (b1.south) |- (na.west); \draw[->,sea] (b2.south) -- (na.north); \draw[->,rust] (b3.south) |- (na.east);
  \draw[->,sea] (na.south) -- (2.85,-0.45);
  \node[anchor=east] at (1.45,-1.08) {Purchase price\\[2pt]$1{,}000$};
  \node at (2.85,-1.08) {Net assets\\[2pt]$230$};
  \node[box,draw=rust,fill=orange!9] at (5.7,-1.08) {Goodwill\\[2pt]$770$}; \node at (1.66,-1.28) {$-$}; \node at (4.1,-1.28) {$=$};
\end{tikzpicture}
```
