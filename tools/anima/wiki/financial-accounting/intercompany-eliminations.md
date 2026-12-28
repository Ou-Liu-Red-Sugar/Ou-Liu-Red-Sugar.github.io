+++
order = 48
catalog_order = 607
related = ["consolidated-statements", "inventory", "revenue-recognition", "accounts-payable", "accounts-receivable", "cost-of-goods-sold", "gross-margin", "segment-reporting", "equity-method", "noncontrolling-interest", "earnings-quality"]
aliases = ["合并抵销", "内部交易抵消", "intragroup eliminations"]
keywords = ["未实现内部利润", "抵销分录", "顺流交易", "逆流交易", "unrealized intercompany profit", "递延所得税资产", "intra-entity transfers of inventory"]
passages = [
  { url = "/zh/notebook/segments-shared-costs-consolidation/#nb-e04-eliminations-shared", order = 278 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/segments-shared-costs-consolidation/"
zh = "NB-E04 · 分部、共同成本与合并"
en = "NB-E04 · Segments, Shared Costs and Consolidation"

[[references]]
author = "财政部"
title = "企业会计准则第 33 号——合并财务报表（2014 年修订）"
url = "https://www.mof.gov.cn/gkml/caizhengwengao/wg2014/wg201405/201412/t20141217_1168564.htm"
lang = "zh"
locators = [{ locator = "第 26、30 条，内部往来、存货及递延所得税" }, { locator = "第 34–36 条，内部购销和未实现内部交易损益的归属" }, { locator = "第 40、41 条，内部现金收付" }]

[[references]]
author = "财政部"
title = "企业会计准则第 18 号——所得税"
url = "https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46230.htm"
lang = "zh"
locators = [{ locator = "第 5、7、13、17、18、21 条，计税基础及递延所得税" }]

[[references]]
author = "财政部"
title = "企业会计准则第 2 号——长期股权投资（2014 年修订）"
url = "https://www.mof.gov.cn/gkml/caizhengwengao/wg2014/wg201406/201501/t20150116_1180710.htm"
lang = "zh"
locators = [{ locator = "第 13 条，联营和合营企业" }]

[[references]]
author = "财政部会计司"
title = "长期股权投资准则实施问答，投资方与联营、合营企业之间未实现内部交易损益的抵销"
url = "https://kjs.mof.gov.cn/zt/kjzzss/sswd/cqgqtzzzsswd/202301/t20230103_3861811.htm"
lang = "zh"
locators = [{ locator = "2023 年 1 月，顺流交易、逆流交易与减值损失" }]

[[references]]
author = "江山"
title = "投资方对子公司之间顺逆流交易会计处理，《中国注册会计师》2019 年第 11 期"
url = "https://www.cicpa.org.cn/ztzl1/zgzckjs/zazhi2019/202012/P020201216271801215252.pdf"
lang = "zh"
locators = [{ locator = "第 99 页，案例延伸 2，所得税与少数股东损益", page = 99 }]

[[references]]
author = "HKICPA"
title = "HKFRS 10 Consolidated Financial Statements"
url = "https://www.hkicpa.org.hk/ebook/HKSA_Members_Handbook_Master/volumeII/hkfrs10.pdf"
lang = "en"
locators = [{ locator = "B86(c), intragroup balances and transactions", page = 47 }]

[[references]]
author = "HKICPA"
title = "HKAS 12 Income Taxes"
url = "https://www.hkicpa.org.hk/ebook/HKSA_Members_Handbook_Master/volumeII/hkas12.pdf"
lang = "en"
locators = [{ locator = "Para 11, separate tax returns", page = 13 }, { locator = "Para 24, recognition of a deferred tax asset", page = 18 }, { locator = "Para 47, tax rate", page = 24 }, { locator = "Illustrative examples, B11, unrealised profits on intragroup sales", page = 41 }]

[[references]]
author = "IFRS Foundation"
title = "IAS 12 Income Taxes"
url = "https://www.ifrs.org/issued-standards/list-of-standards/ias-12-income-taxes/"
lang = "en"
locators = [{ locator = "Deferred tax assets and temporary differences" }]

[[references]]
author = "AASB"
title = "AASB 112 Income Taxes (incorporating IAS 12)"
url = "https://standards.aasb.gov.au/aasb-112-sep-2023"
lang = "en"
locators = [{ locator = "Comparison with IAS 12, paras 11, 24, 47 and illustrative examples B11" }]

[[references]]
author = "FASB"
title = "ASU 2016-16, Intra-Entity Transfers of Assets Other Than Inventory"
url = "https://storage.fasb.org/ASU_2016-16.pdf"
lang = "en"
locators = [{ locator = "ASC 740-10-25-3(e), inventory exception", page = 11 }, { locator = "ASC 740-10-25-3(e), continued", page = 12 }, { locator = "ASC 810-10-45-8, income taxes on intragroup profit", page = 17 }, { locator = "ASC 810-10-45-8, continued", page = 18 }]

[[references]]
author = "The Coca-Cola Company"
title = "Form 10-K for the year ended December 31, 2025"
url = "https://www.sec.gov/Archives/edgar/data/21344/000162828026010047/ko-20251231.htm"
lang = "en"
locators = [{ locator = "Consolidated Statements of Income, Net Operating Revenues" }, { locator = "Note 20, Operating Segments, 2025 third-party and intersegment revenues" }]
+++

# 内部交易抵销

2026 年，母公司把 10 万件零件赊销给全资子公司，总价 1 亿美元。到年底，子公司付了六成货款，已把七成零件卖给集团外的客户。编制[[consolidated-statements|合并财务报表]]时，母公司的这笔销售收入要抵销多少？

## 定义

**内部货款与对外收入.**

编制合并报表时，要从各家公司报表的合计数中剔除集团内部的购销、往来款项和现金收付等，还要抵销资产中尚未实现的内部损益。这就是**内部交易抵销**。如果内部交易表明资产已经减值，减值损失仍要全额确认。

母公司已经交货，符合[[revenue-recognition|收入确认]]条件，在自己的账上确认了 1 亿美元收入。子公司也记了这笔采购。对集团来说，这 10 万件零件只是从一家公司转到另一家公司，因此这 1 亿美元要全部抵销。

子公司把其中 7 万件卖给外部客户，售价合计 95 M 美元。这才是集团当年从这批零件取得的收入。以下金额除单价外均以 M 美元计。

再看货款。子公司已付的 60 和母公司收到的 60 在合并[[cash-flow-statement|现金流量表]]里相互抵销。还欠的 40 记在母公司的[[accounts-receivable|应收账款]]和子公司的[[accounts-payable|应付账款]]里，合并资产负债表上也要抵销。即使子公司年底前就付清了货款，两家公司账上不再有这笔往来余额，集团当年从这批零件取得的收入仍是 95。

## 例子

**仓库里剩下的三万件.**

要算集团的[[gross-margin|毛利]]，还得知道这 7 万件零件对集团来说成本是多少。子公司的进价是每件 1,000 美元，母公司原来取得这些零件的成本是每件 600 美元。假设每件零件的成本相同，没有追加成本或减值。我们把已售的和留在仓库里的分开看。

![金额以 M 美元计。卖出的 7 万件，子公司结转成本 70，集团成本 42。剩下的 3 万件，子公司结存 30，集团只应列 18。](#fig-1)
*子公司每件的进价比集团的原始成本高 400 美元。这部分加价中，28 M 美元计入了子公司的销售成本，12 M 美元还在子公司的期末存货里。*

从集团看，收入为 95，[[cost-of-goods-sold|销售成本]]为 42，毛利为 53。可在两家公司各自的利润表上，母公司的毛利是 $100-60=40$，子公司的是 $95-70=25$，合起来却有 65。

多出的 12 在哪里？母公司已确认整批零件的毛利，子公司却只把 7 万件的进价转入销售成本。余下 3 万件的进价还在子公司的[[inventory|存货]]里，其中每件 400 美元的内部加价，集团要等这批零件卖给外部客户时才能计入毛利。

图中从子公司的进价扣除内部加价，就得到了集团的成本。合并底稿的起点不同。两家公司的销售成本加在一起，既有母公司的 60，又有子公司的 70。

先把内部销售收入和销售成本各冲减 100，毛利不变。再把期末存货调低 12，同时把销售成本调高 12，毛利就少了 12。这样算出的合并销售成本与图中已售零件的集团成本相符。

$$
(60+70)-100+12=42.
$$

## 性质

**存货卖完的那一年.**

次年，子公司把余下的 3 万件零件全部卖给外部客户，收入 40。上年末，这批存货在子公司账上是 30，在合并报表上是 18。两个期末数分别转为次年的期初数，卖完时子公司结转销售成本 30，集团只结转 18。

因此，集团次年的毛利比子公司的毛利多了 12，恰好是上年抵销的那部分。两年合计，集团的毛利等于两次对外销售的收入减去整批零件的原始成本。

$$
\begin{aligned}
53+(40-18)&=(95+40)-60\\
&=75.
\end{aligned}
$$

**所得税.** 回到 2026 年末。合并报表上余下的存货只列 18，子公司次年卖出时，计算应纳税所得额还能扣除 30 吗？

假设母子公司在不同税区分别纳税，税务机关认可内部售价。母公司已按 20% 的税率就内部销售利润缴税。子公司次年卖出余货时，能扣除的成本仍是 30，比集团结转的销售成本 18 多 12。

假设子公司届时适用的税率已确定为 25%，而且很可能有足够的应纳税所得额可供抵扣。两项税率均为本例假设。编制 2026 年合并报表时，所得税费用应调减多少？

## 关联

**分部间收入与存货中的未实现利润.**

年报里往往能查到抵销了多少分部间收入。凭这个数，也能算出期末存货里还有多少未实现的内部利润吗？

The Coca-Cola Company（`KO`）的 2025 年报附注 20 列出了五个经营分部的营业收入净额，合计 48,806。加上总部的 144，再扣除分部间收入 1,009，正好得到合并利润表上的营业收入净额。金额以 M 美元计。

$$
\small 48{,}806+144-1{,}009=47{,}941.
$$

只看收入这一行，抵销分部间收入 1,009，和前例抵销整笔内部销售收入 100 的作用相同。可一个[[segment-reporting|分部]]未必对应一家法人公司。即使能分清哪些收入来自集团内部的商品销售，还得查明期末有哪些货没卖给外部客户、这些货的内部售价和集团原始成本各是多少，才能算出存货中的未实现利润。

## 补充

### 合并底稿上的分录

2026 年末，合并底稿上与内部购销、期末存货和未结清货款有关的[[journal-entry|抵销分录]]如下，金额以 M 美元计。

$$
\small\begin{array}{lrr}
\text{项目}&\text{借方}&\text{贷方}\\\hline
\text{营业收入}&100&\\
\text{营业成本}&&100\\\hline
\text{营业成本}&12&\\
\text{存货}&&12\\\hline
\text{应付账款}&40&\\
\text{应收账款}&&40
\end{array}
$$

这些分录不记入两家公司的[[general-ledger|总账]]。买方的现金流量表仍列现金流出 60，卖方的现金流量表仍列现金流入 60。合并时才抵销这两笔内部现金流。

### 未售比例与未实现利润

假设每件零件的成本相同，内部售价也相同。设整批零件的原始成本为 $C$，内部销售总价为 $P>C$，期末尚未向集团外售出的件数占比为 $\theta$。不计追加成本和减值，期末存货中尚未实现的内部利润为

$$
U=\theta(P-C).
$$

本例中 $U=30\%\times(100-60)=12$。若每件加价不同，能逐件辨认时可以把未售零件的加价逐件相加。同类商品混在一起时，则要按企业采用的存货计价方法确定结存成本。

### 中国内地 · 买方可扣除的成本

按《企业会计准则第 33 号》第三十条和第 18 号准则第十三条，存货的计税基础是子公司出售时可扣除的成本 30。它比合并账面价值 18 高出 12，形成可抵扣暂时性差异。子公司很可能有足够的应纳税所得额可供抵扣，集团在 2026 年末按子公司次年适用的税率确认递延所得税资产。金额以 M 美元计。

$$
(30-18)\times25\%=3.
$$

2026 年合并所得税费用减少 3。次年余货全部卖出时，递延所得税资产全额转回。

### 香港 · 买方可扣除的成本

母子公司分别纳税。按 `HKAS 12` 第 11、24、47 段，存货的计税基础是子公司出售时可扣除的成本 30，比合并账面价值 18 高出 12。子公司很可能有足够的应纳税所得额可供抵扣，集团在 2026 年末按子公司次年适用的税率确认递延所得税资产。金额以 M 美元计。

$$
(30-18)\times25\%=3.
$$

2026 年合并所得税费用减少 3。次年余货全部卖出时，递延所得税资产全额转回。

### 美国 · 卖方已经缴纳的税

`ASC 740-10-25-3(e)` 对集团内部转让存货有专门规定。合并时，买方计税基础与合并账面价值之间的差额不产生递延所得税资产。

按 `ASC 810-10-45-8`，本例选择递延卖方就未实现利润已缴的所得税。因此用卖方的税率 20% 计算递延的税款，金额以 M 美元计。

$$
(30-18)\times20\%=2.4.
$$

2026 年合并所得税费用减少 2.4。次年余货全部对外售出时，再将这笔税款计入所得税费用。

### 国际准则 · 买方可扣除的成本

按 `IAS 12` 第 11、24、47 段，存货的计税基础是子公司出售时可扣除的成本 30，比合并账面价值 18 高出 12。子公司很可能有足够的应纳税所得额可供抵扣，集团在 2026 年末按子公司次年适用的税率确认递延所得税资产。金额以 M 美元计。

$$
(30-18)\times25\%=3.
$$

2026 年合并所得税费用减少 3。次年余货全部卖出时，递延所得税资产全额转回。

### 顺流和逆流的利润归属

改设母公司持有子公司 80% 的同权普通股并控制子公司。按中国内地企业会计准则编报，假设双方适用的所得税税率均为 25%，这笔可抵扣暂时性差异可全额确认递延所得税资产。以 M 美元计，年末未实现的内部利润仍为 12，合并所得税费用调减 3，合并净利润就要调减 $12-3=9$。

按第 33 号准则第三十六条，这 9 应从谁的利润中扣除，取决于谁是卖方。母公司卖给子公司是**顺流交易**，这 9 全部调减归母净利润。

如果改由子公司卖给母公司，余货留在母公司，就是**逆流交易**。这次是子公司确认了尚未实现的利润，因而要按持股比例分别调减归母净利润和[[noncontrolling-interest|少数股东损益]]。

$$
\small\begin{aligned}
\text{归母净利润调减}&=9\times80\%=7.2,\\
\text{少数股东损益调减}&=9\times20\%=1.8.
\end{aligned}
$$

无论哪一方是卖方，期末存货都要调减 12。

### 卖给联营企业的零件

假设卖方持有买方 30% 的股份，并对买方有重大影响。买方是卖方的联营企业，不在合并范围内。卖方按[[equity-method|权益法]]核算这项投资，双方的收入和成本不逐项合并。假设这批零件不构成一项业务，单价和数量与前例相同，投资方按持股比例分享损益，不计所得税。

按中国内地第 2 号准则第十三条，投资方在个别报表中按权益法计算投资收益时，要抵销自己应占的未实现利润。以 M 美元计，投资收益调减 $12\times30\%=3.6$。

如果投资方另有子公司，还要编制合并报表。按财政部会计司关于顺流交易的实施问答，合并时要把这项调整从投资收益转到营业收入和营业成本。联营企业尚未售出的零件，投资方当初的售价合计 30，原始成本为 18。

$$
\small\begin{aligned}
\text{营业收入调减}&=30\times30\%=9,\\
\text{营业成本调减}&=18\times30\%=5.4,\\
\text{投资收益调增}&=9-5.4=3.6.
\end{aligned}
$$

毛利减少 3.6，投资收益相应增加 3.6，合并净利润不再减少。若内部交易发生亏损，其中确属资产减值的损失仍要全额确认。

# intercompany eliminations

In 2026 a parent sells 100,000 parts on credit to its wholly owned subsidiary for USD 100 million. By year-end, the subsidiary has paid 60% of the price and sold 70% of the parts to outside customers. How much of the parent’s revenue should the group eliminate from its [[consolidated-statements|consolidated financial statements]]?

## Definition

**Internal payments and external sales.**

**Intercompany eliminations** remove transactions, balances and cash flows between group companies from the combined figures. They also remove unrealized intercompany profits and losses from the carrying amounts of assets. Any impairment revealed by an internal transaction must still be recognized in full.

The parent has delivered the parts and met the conditions for [[revenue-recognition|recognizing revenue]]. It records revenue of USD 100 million and the subsidiary records the purchase. From the group’s perspective, the parts have simply moved from one company to another. The group eliminates the entire USD 100 million sale.

Except for unit prices, all amounts below are in millions of US dollars. The subsidiary sold 70,000 parts to outside customers for a total of 95. That is the group’s revenue from the parts.

In the consolidated [[cash-flow-statement|statement of cash flows]], the subsidiary’s payment of 60 cancels out the parent’s receipt of 60. The remaining 40 appears in the parent’s [[accounts-receivable|accounts receivable]] and the subsidiary’s [[accounts-payable|accounts payable]]. Those balances cancel out on the consolidated balance sheet. Payment in full by year-end would have cleared both balances without changing the group’s revenue of 95 from the parts.

## Examples

**The 30,000 parts still in the warehouse.**

To calculate the group’s [[gross-margin|gross profit]], we need the cost of the 70,000 parts sold. The subsidiary recorded the parts at USD 1,000 each. The parent originally acquired them for USD 600 each. Assume uniform costs, no additional costs and no impairment. We can follow both prices into cost of sales and closing inventory.

![USD millions. The 70,000 parts sold cost the subsidiary 70 and the group 42. The subsidiary carries the remaining 30,000 at 30, but they cost the group only 18.](#fig-1)
*The subsidiary’s purchase price exceeded the group’s original cost by USD 400 per part. Of that markup, USD 28 million went into the subsidiary’s cost of sales and USD 12 million remains in its inventory.*

The group’s sales of 95 less [[cost-of-goods-sold|cost of goods sold]] of 42 give gross profit of 53. Yet the parent reports gross profit of $100-60=40$ and the subsidiary reports $95-70=25$, a total of 65.

Where does the extra 12 come from? The parent recognized a profit on all 100,000 parts. The subsidiary’s cost of sales covers only the 70,000 parts it resold. Its [[inventory|inventory]] still includes a markup of USD 400 on each of the remaining 30,000 parts. The group recognizes that profit only when it sells those parts outside the group.

The diagram starts with the subsidiary’s purchase price and subtracts the markup. The consolidation worksheet starts with the two companies’ combined cost of sales, including 60 from the parent and 70 from the subsidiary.

First, subtract 100 from both revenue and cost of sales. Gross profit stays the same. Then reduce inventory by 12 and increase cost of sales by 12. That removes the excess gross profit and brings consolidated cost of sales to the figure shown in the diagram for the 70,000 parts sold.

$$
(60+70)-100+12=42.
$$

## Properties

**Selling the remaining parts.**

The following year the subsidiary sells the remaining 30,000 parts to outside customers for 40. Opening inventory is 30 on the subsidiary’s books and 18 in the consolidated statements. On sale, the subsidiary charges 30 to cost of sales and the group charges 18.

The group’s gross profit for the second year therefore exceeds the subsidiary’s by 12, exactly the amount eliminated in the first year. Over both years, the group’s gross profit equals its revenue from the two external sales less the original cost of the parts.

$$
\begin{aligned}
53+(40-18)&=(95+40)-60\\
&=75.
\end{aligned}
$$

**Income tax.** At the end of 2026, the consolidated balance sheet shows inventory of just 18. Can the subsidiary still deduct 30 for tax purposes when it sells the remaining parts the following year?

Suppose the companies file separate returns in different tax jurisdictions and the tax authorities accept the transfer price. The parent has paid tax on the internal profit at 20%. The subsidiary’s deduction on sale is 30, or 12 more than the group’s cost of sales of 18.

Assume the enacted rate for the subsidiary in the year of sale is 25% and that it is probable the subsidiary will have enough taxable profit to use the deduction. Both rates are illustrative. By how much should consolidation reduce income tax expense for 2026?

## Connections

**Intersegment revenue and unrealized profit in inventory.**

The segment note in an annual report often shows how much intersegment revenue the company eliminated on consolidation. Is that enough to calculate the unrealized profit in closing inventory?

In Note 20 to its 2025 Form 10-K, The Coca-Cola Company (`KO`) reports total net operating revenues of 48,806 for its five operating segments, plus 144 for Corporate. Subtracting intersegment revenues gives the net operating revenues in the consolidated income statement, in millions of US dollars.

$$
\small 48{,}806+144-1{,}009=47{,}941.
$$

On the revenue line alone, eliminating 1,009 is like eliminating the full internal sale of 100 in the parts example. But [[segment-reporting|operating segments]] need not correspond to individual legal entities. Even if we knew which sales involved goods transferred within the group, we would still need to identify the goods left on hand and compare their transfer prices with their original costs to the group.

## Supplements

### Entries on the consolidation worksheet

These entries eliminate the internal sale, unrealized profit in closing inventory and unpaid balance at the end of 2026. Amounts are in millions of US dollars.

$$
\small\begin{array}{lrr}
\text{Account}&\text{Dr}&\text{Cr}\\\hline
\text{Revenue}&100&\\
\text{Cost of sales}&&100\\\hline
\text{Cost of sales}&12&\\
\text{Inventory}&&12\\\hline
\text{Payables}&40&\\
\text{Receivables}&&40
\end{array}
$$

Neither company posts these [[journal-entry|entries]] to its own [[general-ledger|general ledger]]. In their separate cash flow statements, the buyer reports a payment of 60 and the seller a receipt of 60. Those amounts cancel on consolidation.

### Unsold units and unrealized profit

Assume all units have the same cost and transfer price. Let $C$ be the original cost of the batch, $P>C$ the total internal selling price and $\theta$ the fraction of units still held within the group. With no further costs or impairment, unrealized profit in closing inventory is

$$
U=\theta(P-C).
$$

Here $U=30\%\times(100-60)=12$. If markups differ and the unsold units can be identified individually, add up the markups on those units. For interchangeable goods held together, apply the company’s inventory costing method.

### Mainland China · The buyer’s future deduction

Under Article 30 of `CAS 33` and Article 13 of `CAS 18`, the inventory’s tax base is the 30 the subsidiary can deduct on sale. This exceeds the consolidated carrying amount of 18 by 12, creating a deductible temporary difference. The subsidiary will probably have enough taxable profit to use the deduction. At the end of 2026 the group recognizes a deferred tax asset at the rate applicable to the buyer on sale. In millions of US dollars, the asset is

$$
(30-18)\times25\%=3.
$$

Consolidated income tax expense for 2026 falls by 3. The asset reverses in full when the subsidiary sells the remaining parts the following year.

### Hong Kong · The buyer’s future deduction

The companies file separate returns. Under paragraphs 11, 24 and 47 of `HKAS 12`, the inventory’s tax base is the 30 the subsidiary can deduct on sale. This exceeds the consolidated carrying amount of 18 by 12. The subsidiary will probably have enough taxable profit to use the deduction. At the end of 2026 the group recognizes a deferred tax asset at the rate applicable to the buyer on sale. In millions of US dollars, the asset is

$$
(30-18)\times25\%=3.
$$

Consolidated income tax expense for 2026 falls by 3. The asset reverses in full when the subsidiary sells the remaining parts the following year.

### United States · Tax paid by the seller

Under the inventory exception in `ASC 740-10-25-3(e)`, the group does not recognize a deferred tax asset for the excess of the buyer’s tax basis over the consolidated carrying amount.

In this example the group chooses to defer the tax the seller paid on the unrealized profit, as permitted by `ASC 810-10-45-8`. At the seller’s rate, the amount deferred in millions of US dollars is

$$
(30-18)\times20\%=2.4.
$$

Consolidated income tax expense for 2026 falls by 2.4. The group recognizes that expense when the subsidiary sells the remaining parts outside the group the following year.

### IFRS · The buyer’s future deduction

Under paragraphs 11, 24 and 47 of `IAS 12`, the inventory’s tax base is the 30 the subsidiary can deduct on sale. This exceeds the consolidated carrying amount of 18 by 12. The subsidiary will probably have enough taxable profit to use the deduction. At the end of 2026 the group recognizes a deferred tax asset at the rate applicable to the buyer on sale. In millions of US dollars, the asset is

$$
(30-18)\times25\%=3.
$$

Consolidated income tax expense for 2026 falls by 3. The asset reverses in full when the subsidiary sells the remaining parts the following year.

### Attributing profit on downstream and upstream sales

Now assume the parent controls the subsidiary and owns 80% of its ordinary shares, all with equal rights. Apply mainland Chinese accounting standards. Both companies pay tax at 25% and the full deductible temporary difference qualifies for recognition of a deferred tax asset. In millions of US dollars, eliminating 12 of unrealized profit reduces tax expense by 3. Consolidated net income therefore falls by $12-3=9$.

Under Article 36 of `CAS 33`, attribution depends on who sold the parts. A sale by the parent to the subsidiary is **downstream**. The full 9 reduces net income attributable to the parent’s shareholders.

If the subsidiary sells to the parent instead, the parent holds the remaining parts. In this **upstream** sale the subsidiary recorded the profit, so the parent’s shareholders and the [[noncontrolling-interest|noncontrolling interests]] (NCI) share the reduction in net income.

$$
\small\begin{aligned}
\text{Parent’s share}&=9\times80\%=7.2,\\
\text{NCI share}&=9\times20\%=1.8.
\end{aligned}
$$

Closing inventory falls by 12 in either case.

### A sale to an associate

Suppose the seller holds 30% of the buyer’s shares and has significant influence over it. The buyer is an associate outside the group, so the seller applies the [[equity-method|equity method]] without combining the two companies’ revenues and expenses line by line. Assume the parts do not constitute a business. Keep the same prices and quantities, allocate profit in proportion to ownership and ignore income tax.

Under Article 13 of mainland China’s `CAS 2`, the investor eliminates its share of unrealized profit when calculating equity income in its separate financial statements. In millions of US dollars, equity income falls by $12\times30\%=3.6$.

If the investor also has subsidiaries and prepares consolidated statements, the Ministry of Finance’s guidance on downstream sales calls for a reclassification. The investor originally sold the parts still held by the associate for 30 at a cost of 18. Reduce revenue by $30\times30\%=9$ and cost of sales by $18\times30\%=5.4$. The consolidation entry is

$$
\small\begin{array}{lrr}
\text{Account}&\text{Dr}&\text{Cr}\\\hline
\text{Revenue}&9&\\
\text{Cost of sales}&&5.4\\
\text{Equity income}&&3.6
\end{array}
$$

The increase of 3.6 in equity income offsets the fall in gross profit. Net income does not fall a second time. If the sale results in a loss, any portion that represents impairment is recognized in full.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[every node/.style={font=\small,inner sep=0pt}, >=Stealth]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \node[anchor=west] at (0,0) {10 万件零件};
  \node[anchor=east] at (6.5,0) {单位：M 美元};
  \draw[black!25] (0,-0.34)--(6.5,-0.34);
  \node[align=center] at (3.24,-1.02) {子公司进价\\[3pt]$100$};
  \draw[->,rust,line width=0.85pt] (2.75,-1.55)--(1.48,-2.45);
  \draw[->,sea,line width=0.85pt] (3.73,-1.55)--(5,-2.45);
  \node[rust,align=center] at (1.48,-3.22) {已售 7 万件\\[3pt]销售成本 $70$};
  \node[sea,align=center] at (5,-3.22) {余下 3 万件\\[3pt]期末存货 $30$};
  \draw[->,rust,line width=0.85pt] (1.48,-3.85)--(1.48,-4.74);
  \draw[->,sea,line width=0.85pt] (5,-3.85)--(5,-4.74);
  \node[anchor=west,rust] at (1.70,-4.27) {$-28$};
  \node[anchor=west,sea] at (5.22,-4.27) {$-12$};
  \node[align=center,rust] at (1.48,-5.18) {销售成本 $42$};
  \node[align=center,sea] at (5,-5.18) {期末存货 $18$};
  \draw[black!30] (1.48,-5.57)--(1.48,-5.79)--(5,-5.79)--(5,-5.57);
  \node at (3.24,-6.23) {集团原始成本 $60$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[every node/.style={font=\small,inner sep=0pt}, >=Stealth]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \node[anchor=west] at (0,0) {100,000 parts};
  \node[anchor=east] at (6.5,0) {USD millions};
  \draw[black!25] (0,-0.34)--(6.5,-0.34);
  \node[align=center] at (3.24,-1.02) {Subsidiary's purchase price\\[3pt]$100$};
  \draw[->,rust,line width=0.85pt] (2.75,-1.55)--(1.48,-2.45);
  \draw[->,sea,line width=0.85pt] (3.73,-1.55)--(5,-2.45);
  \node[rust,align=center] at (1.48,-3.22) {70,000 sold\\[3pt]Cost of sales $70$};
  \node[sea,align=center] at (5,-3.22) {30,000 on hand\\[3pt]Inventory $30$};
  \draw[->,rust,line width=0.85pt] (1.48,-3.85)--(1.48,-4.74);
  \draw[->,sea,line width=0.85pt] (5,-3.85)--(5,-4.74);
  \node[anchor=west,rust] at (1.70,-4.27) {$-28$};
  \node[anchor=west,sea] at (5.22,-4.27) {$-12$};
  \node[align=center,rust] at (1.48,-5.18) {Cost of sales $42$};
  \node[align=center,sea] at (5,-5.18) {Inventory $18$};
  \draw[black!30] (1.48,-5.57)--(1.48,-5.79)--(5,-5.79)--(5,-5.57);
  \node at (3.24,-6.23) {Original cost to the group $60$};
\end{tikzpicture}
```
