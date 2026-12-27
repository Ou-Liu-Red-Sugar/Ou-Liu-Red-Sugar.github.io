+++
order = 7
catalog_order = 516
related = ["invested-capital", "roic", "capital-allocation", "earnings-quality"]
aliases = ["并购商誉", "Goodwill"]
keywords = ["资产减值", "商誉减值", "购买价款分摊", "PPA", "goodwill impairment", "purchase price allocation"]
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
locators = [{ locator = "第四、六、十七、十九、二十二至二十五条" }]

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
locators = [{ locator = "ASC 350-20-35-8", page = 14 }, { locator = "ASC 350-20-35-13", page = 15 }]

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

[[references]]
author = "Hong Kong Institute of Certified Public Accountants"
title = "HKAS 36 · Impairment of Assets"
url = "https://www.hkicpa.org.hk/ebook/HKSA_Members_Handbook_Master/volumeII/hkas36.pdf"
lang = "en"
locators = [{ locator = "Paragraphs 18, 80, 90, 96, 104–105 and 124" }]
+++

# 商誉与减值测试

买方用 10 亿美元买下一家软件公司的全部股权。这家公司的账面净资产只有 8,000 万美元。两者相差的 9.2 亿美元都是商誉吗？

这家公司靠多年期服务合同取得收入。虽然它没有在自己的[[balance-sheet|资产负债表]]上单列客户关系，买方却能根据合同权利辨认出这项无形资产。买方在购买日确认了这项资产和相关负债，才能算出有多少差额要计入商誉。

## 定义

**购买价款的分摊.**

设买方一次购入另一家企业的全部股权，交易构成非同一控制下的企业合并。记合并成本为 $P$，购买日按准则确认和计量的可辨认资产为 $A$，承担的负债为 $L$。可辨认净资产为 $A-L$。若 $P>A-L$，买方在[[consolidated-statements|合并报表]]中将差额确认为**商誉**，即
$$
G=P-(A-L).
$$

回到这笔收购，以下金额以 M 美元计。假设客户关系在购买日的公允价值为 200，计税基础为零，适用税率为 $25\%$。买方要为这笔应纳税暂时性差异确认递延所得税负债，因而可辨认净资产的增加额不到 200。其余资产、负债的计量都不变。

![原账面净资产 80，加客户关系 200，减递延所得税负债 50，得可辨认净资产 230。收购价 1,000，剩余 770 为商誉。金额单位为 M 美元。](#fig-1)
*购买日的价款分摊（单位为 M 美元）。确认客户关系会增加可辨认净资产，确认相关的递延所得税负债则会减少可辨认净资产。*

扣除相关负债后，可辨认净资产比原账面数增加了 150。开头那笔 920 的差额中，只有 770 计入商誉。

## 例子

**商誉的年末减值测试.**

年末，这笔商誉有没有减值？假如买方指望通过原有销售渠道多卖些软件，这笔收购能带来多少收益，就要看软件业务的销售和回款。商誉本身不能独立带来现金流入，买方得把它和预期受益的业务放在一起测试。

假设买方预期只有软件业务会受益，因而把 770 的商誉全部分摊给它。年末，这项业务连同商誉的账面价值为 1,040，公允价值为 800，预计处置费用为 10。继续经营所能带来的未来现金流量现值为 840。以下假设其他资产没有单独发生减值，不考虑减值的所得税影响。

## 性质

**年报中的减值损失.**

上例的损失全部冲减商誉，计入当期损益。读一家公司的[[income-statement|利润表]]时，还得看“减值损失”这一行包括哪些资产。Teladoc Health（`TDOC`）在 2022 年合并损益表中单列商誉减值，约为 134 亿美元。Kraft Heinz（`KHC`）在 2018 年第四季度的业绩公告中把商誉和其他无形资产减值合在了一起。要比较两家公司的商誉减值，就得先把 `KHC` 的两项损失分开。

## 关联

**收购回报与账面回报.**

确认减值损失时，买方没有支付现金，也没收回当初付出的价款。若[[invested-capital|投入资本]]包括商誉，账面投入资本却会随之减少。想用[[roic|投入资本回报率]]评价买方当初的[[capital-allocation|资本配置]]决策，分母该取哪个数？

前面用的 1,040 是减值测试时的年末账面价值。衡量当初的投入，得回到购买日的交易。下面仍以 M 美元计，另作一项比较，只沿用收购价和刚算出的商誉减值额。假设软件公司没有债务和多余现金，买方的初始投入就是收购价 1,000。此后除了减值，投入资本没有其他变动。次年[[nopat|税后经营利润]]为 60。

## 补充

### 客户关系和递延所得税负债

购买价款分摊（purchase price allocation，`PPA`）中，客户关系的账面价值比计税基础高 200。按本例的税率计算，购买日的递延所得税负债为

$$
(200-0)\times25\%=50\ \text{M 美元}.
$$

中国内地关于企业合并、单独辨认无形资产和递延所得税负债的规定，分别见《企业会计准则第 20 号——企业合并》第十三、十四条，《企业会计准则解释第 5 号》第一问及《企业会计准则第 18 号——所得税》第十一、十七条。

### 中国内地 · 资产组的可收回金额

商誉应分摊给预期受益的资产组或资产组组合。本例假设软件业务有独立的现金流入，单独构成一个资产组。按《企业会计准则第 8 号——资产减值》，买方要比较继续经营和处置两种方式下可收回的金额，取其中较高者。

$$
\begin{aligned}
\text{可收回金额}&=\max(840,800-10)=840,\\
\text{减值损失}&=1\,040-840=200,\\
\text{剩余商誉}&=770-200=570.
\end{aligned}
$$

商誉不摊销，至少每年年末测试一次。有减值迹象时，先测试不含商誉的资产组并确认相应损失，再把商誉计入后测试。后一次测试的损失先冲减商誉，超过商誉的部分按规定分摊给其他资产。已确认的商誉减值损失不得转回。

### 香港 · 现金产生单元的可收回金额

假设这项软件业务构成一个现金产生单元，买方将商誉全部分摊给它。按 `HKAS 36`，要比较该单元的使用价值 840 和公允价值减去处置成本后的净额 790，取较高者作为可收回金额。

$$
\begin{aligned}
\text{减值损失}&=1\,040-840=200,\\
\text{剩余商誉}&=770-200=570.
\end{aligned}
$$

该单元每年要做减值测试，出现减值迹象时也要测试。损失先冲减商誉，本例中无需再冲减其他资产。商誉减值损失不得转回。

### 美国 · 报告单位的公允价值

假设买方是执行美国会计准则的上市公司，这项业务构成一个报告单位。按 `ASC 350-20-35-8` 做定量测试时，直接用报告单位的公允价值 800 与账面价值比较，既不用 840 的使用价值，也不扣除处置费用。

$$
\begin{aligned}
\text{商誉减值损失}&=1\,040-800=240,\\
\text{剩余商誉}&=770-240=530.
\end{aligned}
$$

这项减值损失以分摊给报告单位的商誉为限，确认后不得转回。

### 国际准则 · 现金产生单元的可收回金额

商誉要分摊给预期受益的现金产生单元或其组合。假设这项业务构成一个现金产生单元。按 `IAS 36`，应当比较该单元的使用价值和公允价值减去处置成本后的净额，取其中较高者作为可收回金额。

$$
\begin{aligned}
\text{可收回金额}&=\max(840,800-10)=840,\\
\text{减值损失}&=1\,040-840=200,\\
\text{剩余商誉}&=770-200=570.
\end{aligned}
$$

分摊了商誉的单元每年要测试，出现减值迹象时也要测试。损失先冲减商誉。本例中损失小于商誉，无需再冲减其他资产。商誉减值损失不得转回。

### Kraft Heinz 的季度公告与全年数字

`KHC` 在 2019 年 2 月的业绩公告中披露，2018 年第四季度商誉和其他无形资产减值合计约 154 亿美元。

`KHC` 后来提交的 2018 财年 `10-K` 将该季度的合计数列为约 155 亿美元。全年两项合计约 159 亿美元，其中商誉减值约 70 亿美元，其他无形资产减值约 89 亿美元。

### 中国内地 · 扣除 200 后的回报率

两项回报率用的是同一笔利润。后一个比率更高，完全是因为分母减少了。下式中金额以 M 美元计。

$$
\begin{aligned}
\text{按原始投入}&=\frac{60}{1\,000}=6\%,\\
\text{按减值后账面额}&=\frac{60}{1\,000-200}=7.5\%.
\end{aligned}
$$

### 香港 · 扣除 200 后的回报率

两项回报率用的是同一笔利润。后一个比率更高，完全是因为分母减少了。下式中金额以 M 美元计。

$$
\begin{aligned}
\text{按原始投入}&=\frac{60}{1\,000}=6\%,\\
\text{按减值后账面额}&=\frac{60}{1\,000-200}=7.5\%.
\end{aligned}
$$

### 美国 · 扣除 240 后的回报率

两项回报率用的是同一笔利润。后一个比率更高，完全是因为分母减少了。下式中金额以 M 美元计。

$$
\begin{aligned}
\text{按原始投入}&=\frac{60}{1\,000}=6\%,\\
\text{按减值后账面额}&=\frac{60}{1\,000-240}\approx7.89\%.
\end{aligned}
$$

### 国际准则 · 扣除 200 后的回报率

两项回报率用的是同一笔利润。后一个比率更高，完全是因为分母减少了。下式中金额以 M 美元计。

$$
\begin{aligned}
\text{按原始投入}&=\frac{60}{1\,000}=6\%,\\
\text{按减值后账面额}&=\frac{60}{1\,000-200}=7.5\%.
\end{aligned}
$$

### 只比较仍持有的业务

本例中，把累计商誉减值加回分母，就能还原买方的初始投入。如果买方已经出售部分业务，要还原仍持有业务的投入，就只加回这部分业务累计确认的商誉减值，利润也取同一范围。

如果买方公布的调整后利润还剔除了客户关系摊销，核查[[earnings-quality|盈利质量]]时，可以对照它为留住客户实际花了多少钱。

# goodwill and impairment

A buyer pays USD 1 billion for all the shares of a software company with net assets of USD 80 million on its books. Is the entire USD 920 million difference goodwill?

The company earns revenue from multiyear service contracts. Its [[balance-sheet|balance sheet]] does not show the resulting customer relationships as a separate asset. Their contractual basis allows the buyer to identify them separately from goodwill. Recognizing that asset and the related liability changes how much of the price the buyer assigns to goodwill.

## Definition

**Allocating the purchase price.**

Suppose a buyer acquires all the shares of a business in a single transaction and the two parties are not under common control. Let $P$ denote the cost of the acquisition. Identifiable net assets equal the identifiable assets acquired, $A$, less the liabilities assumed, $L$, measured at the acquisition date under the applicable standards. If $P>A-L$, the buyer recognizes the excess as **goodwill** in its [[consolidated-statements|consolidated financial statements]]. Thus
$$
G=P-(A-L).
$$

Amounts below are in millions of US dollars. For the software acquisition, assume the customer relationships have a fair value of 200 and a tax base of zero. The tax rate is $25\%$ and there are no other adjustments. The buyer recognizes a deferred tax liability on this difference, so identifying the asset adds less than 200 to net assets.

![In USD millions, book net assets of 80 plus customer relationships of 200 less a deferred tax liability of 50 give identifiable net assets of 230. The remaining 770 of the purchase price of 1,000 is goodwill.](#fig-1)
*Purchase price allocation at the acquisition date (USD millions). The deferred tax liability offsets part of the increase in identifiable net assets from recognizing the customer relationships.*

Identifiable net assets are now 150 above the original book value. That leaves 770 of the 920 difference as goodwill.

## Examples

**The year-end impairment test.**

Goodwill generates no independent cash inflows. Suppose the buyer plans to sell the acquired software through its own distribution network. Any benefit would show up in sales and collections from the software business. The buyer therefore tests goodwill together with the operations expected to benefit.

Assume only the software business benefits, so the buyer assigns all 770 of goodwill to it. At year-end the business has a carrying amount of 1,040 including goodwill. Its fair value is 800, and disposal would cost 10. The present value of cash flows from continued use is 840. Assume no other asset is separately impaired and ignore tax effects of the write-down.

## Properties

**Reported impairment losses.**

In the example the entire loss reduces goodwill and is charged to earnings. Which assets does an impairment line cover in an actual filing? Teladoc Health (`TDOC`) reported about USD 13.4 billion of goodwill impairment on a separate line in its 2022 consolidated [[income-statement|statement of operations]]. Kraft Heinz (`KHC`) combined goodwill and other intangible asset impairments in its earnings release for the fourth quarter of 2018. A comparison of goodwill charges alone requires a breakdown of the `KHC` total.

## Connections

**Return on the original investment.**

A goodwill impairment is a noncash charge. If the book value of [[invested-capital|invested capital]] includes goodwill, the charge reduces that value without returning any of the purchase price to the buyer.

What denominator should we use to assess this [[capital-allocation|capital allocation]] decision using [[roic|return on invested capital]]? The 1,040 used in the impairment test is a year-end carrying amount. To judge the acquisition, we need the amount the buyer originally paid.

For a separate comparison, keep the purchase price and the goodwill charge from the example. Suppose the software company had no debt or excess cash. In USD millions, the initial investment equals the purchase price of 1,000. The write-down is the only change to invested capital, and [[nopat|net operating profit after tax]] the following year is 60.

## Supplements

### Customer relationships and deferred tax

In the purchase price allocation (`PPA`), the carrying amount of the customer relationships exceeds their tax base by 200. At the assumed tax rate, the deferred tax liability at acquisition is, in millions of US dollars,

$$
(200-0)\times25\%=50.
$$

For the mainland Chinese requirements, see ASBE No. 20, Articles 13 and 14, on business combinations, Interpretation No. 5, Question 1, on identifying intangible assets, and ASBE No. 18, Articles 11 and 17, on deferred tax.

### Mainland China · Recoverable amount of the asset group

Goodwill is allocated to the asset group or groups expected to benefit. Suppose the software business generates independent cash inflows and constitutes one such group. Under China’s Standard No. 8, the recoverable amount is the higher of the present value of expected cash flows and fair value less costs of disposal.

$$
\begin{aligned}
\text{Recoverable amount}&=\max(840,800-10)=840,\\
\text{Impairment loss}&=1{,}040-840=200,\\
\text{Goodwill left}&=770-200=570.
\end{aligned}
$$

The buyer tests goodwill at each year-end and does not amortize it. If there are signs of impairment, the buyer first tests the group excluding goodwill and recognizes any loss. It then tests the group including goodwill. Any resulting impairment reduces goodwill first, with any excess allocated to other assets subject to limits. Goodwill impairment cannot be reversed.

### Hong Kong · Recoverable amount of the cash-generating unit

Suppose the software operation is the cash-generating unit to which the buyer allocated goodwill. Under `HKAS 36` the recoverable amount is the higher of value in use, 840, and fair value less costs of disposal, 790.

$$
\begin{aligned}
\text{Impairment loss}&=1{,}040-840=200,\\
\text{Goodwill left}&=770-200=570.
\end{aligned}
$$

The buyer tests the unit annually and whenever there is an indication of impairment. The loss reduces goodwill first. Here it leaves the other assets unchanged. Goodwill impairment cannot be reversed.

### United States · Fair value of the reporting unit

Suppose the buyer is a public company applying US GAAP and the software business is a reporting unit. The quantitative test under `ASC 350-20-35-8` compares the unit’s carrying amount with its fair value of 800. It does not use the value in use of 840 or deduct disposal costs.

$$
\begin{aligned}
\text{Impairment loss}&=1{,}040-800=240,\\
\text{Goodwill left}&=770-240=530.
\end{aligned}
$$

The loss cannot exceed the goodwill allocated to the reporting unit. Once recognized, the loss cannot be reversed.

### IFRS · Recoverable amount of the cash-generating unit

Goodwill is allocated to a cash-generating unit or group of units expected to benefit. Suppose this business constitutes one such unit. Under `IAS 36` the buyer takes the higher of the unit’s value in use and its fair value less costs of disposal.

$$
\begin{aligned}
\text{Recoverable amount}&=\max(840,800-10)=840,\\
\text{Impairment loss}&=1{,}040-840=200,\\
\text{Goodwill left}&=770-200=570.
\end{aligned}
$$

The buyer tests a unit containing goodwill annually and whenever there is an indication of impairment. The loss reduces goodwill first. Here it leaves the other assets unchanged. Goodwill impairment cannot be reversed.

### Quarterly and annual figures at Kraft Heinz

In February 2019, `KHC` announced a combined impairment loss of about USD 15.4 billion on goodwill and other intangible assets for the fourth quarter of 2018.

In its subsequent fiscal 2018 Form 10-K, `KHC` put that quarter’s combined loss at about USD 15.5 billion. The full-year loss of USD 15.9 billion comprised roughly USD 7 billion for goodwill and USD 8.9 billion for other intangible assets.

### Mainland China · A write-down of 200

The same profit gives two different returns. Only the denominator changes. Amounts are in millions of US dollars.

$$
\begin{aligned}
\text{Return on cost}&=\frac{60}{1{,}000}=6\%,\\
\text{After impairment}&=\frac{60}{1{,}000-200}=7.5\%.
\end{aligned}
$$

### Hong Kong · A write-down of 200

The same profit gives two different returns. Only the denominator changes. Amounts are in millions of US dollars.

$$
\begin{aligned}
\text{Return on cost}&=\frac{60}{1{,}000}=6\%,\\
\text{After impairment}&=\frac{60}{1{,}000-200}=7.5\%.
\end{aligned}
$$

### United States · A write-down of 240

The same profit gives two different returns. Only the denominator changes. Amounts are in millions of US dollars.

$$
\begin{aligned}
\text{Return on cost}&=\frac{60}{1{,}000}=6\%,\\
\text{After impairment}&=\frac{60}{1{,}000-240}\approx7.89\%.
\end{aligned}
$$

### IFRS · A write-down of 200

The same profit gives two different returns. Only the denominator changes. Amounts are in millions of US dollars.

$$
\begin{aligned}
\text{Return on cost}&=\frac{60}{1{,}000}=6\%,\\
\text{After impairment}&=\frac{60}{1{,}000-200}=7.5\%.
\end{aligned}
$$

### Matching profit and capital after a disposal

Adding back cumulative goodwill impairments restores the original investment in this example. After a partial disposal, include only the cumulative impairments and profits attributable to the operations still held.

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
