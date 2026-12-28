+++
order = 47
catalog_order = 606
related = ["accounting-entity", "balance-sheet", "income-statement", "cash-flow-statement", "net-income", "noncontrolling-interest", "intercompany-eliminations", "equity-method", "segment-reporting", "enterprise-value-bridge"]
aliases = ["合并报表", "合并财报", "group financial statements"]
keywords = ["并表", "合并范围", "控制权", "可变利益实体", "VIE", "variable interest entity", "Hong Kong Disneyland Resort", "香港迪士尼乐园", "归母权益"]
passages = [
  { url = "/zh/notebook/segments-shared-costs-consolidation/#nb-e04-ownership-consolidation", order = 275 },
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
locators = [{ locator = "第 2、7–14、21 条，控制与合并范围" }, { locator = "第 26–32 条，合并程序、投资抵销及权益列报" }, { locator = "第 34、35、38、40、41、43 条，损益和现金流量" }]

[[references]]
author = "财政部"
title = "企业会计准则第 2 号——长期股权投资（2014 年修订）"
url = "https://www.mof.gov.cn/gkml/caizhengwengao/wg2014/wg201406/201501/t20150116_1180710.htm"
lang = "zh"
locators = [{ locator = "第 7、8 条，成本法" }]

[[references]]
author = "财政部"
title = "企业会计准则第 31 号——现金流量表"
url = "https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46250.htm"
lang = "zh"
locators = [{ locator = "第 14、15 条，吸收投资和取得借款" }]

[[references]]
author = "HKICPA"
title = "HKFRS 10 Consolidated Financial Statements"
url = "https://www.hkicpa.org.hk/ebook/HKSA_Members_Handbook_Master/volumeII/hkfrs10.pdf"
lang = "en"
locators = [{ locator = "Paras 5–7, control", page = 9 }, { locator = "B41–B43, Example 4", page = 27 }, { locator = "B86–B87, consolidation procedures", page = 47 }, { locator = "B88, income and expenses", page = 48 }, { locator = "B94, allocation of profit", page = 49 }]

[[references]]
author = "IFRS Foundation"
title = "IFRS 10 Consolidated Financial Statements"
url = "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-10-consolidated-financial-statements/"
lang = "en"
locators = [{ locator = "Standard overview, control as the basis for consolidation" }]

[[references]]
author = "IASB"
title = "Effect Analysis of IFRS 10 and IFRS 12 (updated July 2013)"
url = "https://www.ifrs.org/content/dam/ifrs/project/consolidation-and-disclosure/ifrs-10-and-12-effects-analysis.pdf"
lang = "en"
locators = [{ locator = "Example 1, shareholder participation and effective control", page = 22 }]

[[references]]
author = "FASB"
title = "ASU 2015-02, Consolidation (Topic 810), Amendments to the Consolidation Analysis"
url = "https://storage.fasb.org/ASU%202015-02.pdf"
lang = "en"
locators = [{ locator = "ASC 810-10-15-8, voting interests", page = 23 }, { locator = "ASC 810-10-25-38, consolidation of a VIE", page = 38 }, { locator = "ASC 810-10-25-38A, primary beneficiary", page = 39 }, { locator = "ASC 810-10-25-38H, fees for services", page = 40 }, { locator = "ASC 810-10-25-38I–J, terms and risk of loss", page = 41 }]

[[references]]
author = "EY"
title = "US GAAP/IFRS Accounting Differences Identifier Tool (January 2021)"
url = "https://www.ey.com/content/dam/ey-unified-site/ey-com/en-us/technical/accountinglink/documents/ey-ifrs11561-211us-01-14-2021.pdf"
lang = "en"
locators = [{ locator = "Consolidation, question 4, de facto control", page = 42 }]

[[references]]
author = "The Walt Disney Company"
title = "Form 10-K for the fiscal year ended October 3, 2026"
url = "https://www.sec.gov/Archives/edgar/data/1744489/000174448926000066/dis-20261003.htm"
lang = "en"
locators = [{ locator = "Note 2, Principles of Consolidation" }, { locator = "Note 6, International Theme Parks, Asia Theme Parks and Hong Kong Disneyland Resort" }]
+++

# 合并财务报表

一家保洁公司全年的服务收入为 400 万元，全部来自集团外的客户。母公司持有保洁公司 60% 的股份。编制合并[[income-statement|利润表]]时，这笔收入该列 240 万元，还是 400 万元？

## 定义

**合并范围与持股比例.**

**合并财务报表**把母公司及其控制的子公司视为一个[[accounting-entity|会计主体]]，反映整个集团的财务状况、经营成果和现金流量。一般来说，哪些公司要纳入合并范围，取决于母公司是否控制它们。

保洁公司只发行了一类普通股，每股权利相同。服务定价和人员配置对利润影响最大，这两项决策都要经持有过半数表决权的股东同意。母公司全年都能单独决定这两件事，因而能影响保洁公司的利润，进而影响自己作为股东享有的回报。母公司控制着保洁公司，合并时要把全年的 400 万元收入和相应费用全部并入。

假如第一大股东只有 48% 的表决权呢？另有一家公司，全年的对外收入也是 400 万元，也只发行了一类同权普通股。第一大股东持有 48% 的股份，享有 48% 的表决权。其余股份分散在几千名股东手里，每人持股都不超过 1%。股东之间没有共同行动的约定，也没有人能凭表决权以外的安排左右经营决策。

股东会表决经营方针时，赞成票超过实际投票数的一半即可通过。最近几次股东会的投票率在 70% 至 78% 之间，第一大股东每次都行使了所持的全部表决权。即使投票率达到 78%，第一大股东投的票仍占实际投票数的六成以上。假设这些情况全年未变，第一大股东要把这家公司纳入合并范围吗？

## 例子

**母公司的出资.**

回到母公司持股 60% 的保洁公司。收入全额并入以后，其他股东持有的那 40% 股份在报表里怎么体现？我们从年初设立保洁公司时的出资看起。

出资前，母公司只有银行存款 200 万元，没有负债。它拿出 60 万元，其他股东合计投入 40 万元，共同设立了保洁公司。母公司把自己的出资记作长期股权投资。保洁公司收到出资，银行存款和实收资本各增加 100 万元。

![单位为万元。母公司原有存款 200，出资 60 后还剩 140。保洁公司收到母公司出资 60 和外部股东出资 40，合计存款 100。](#fig-1)
*保洁公司成立后，母子公司共有 240 万元存款。集团新增的 40 万元来自外部股东。*

把两家公司的存款相加，钱一分也没有多算。可要是把资产总额直接相加，母公司出资的 60 万元就算了两次，一次算在母公司的投资里，一次算在保洁公司的存款里。合并时，把这笔投资与保洁公司实收资本中对应的 60 万元抵销。两家公司自己的账都不改。

后来保洁公司向银行借入 300 万元。银行在集团之外，这笔债务没有对应的集团内部债权可供抵销，合并[[balance-sheet|资产负债表]]上的存款和借款都增加了 300 万元。按借款合同，保洁公司是唯一的借款人，母公司没有提供担保。

## 性质

**年末的两份权益.**

这一年，保洁公司的 400 万元服务收入都已收现，工资、利息、所得税等费用合计 300 万元，也都已付清。借款本金尚未偿还。假设母子公司没有其他交易。

保洁公司赚了 100 万元。母公司自身没有其他损益，集团的合并[[net-income|净利润]]也就是 100 万元。虽然保洁公司没有宣告分红，合并利润表上仍要按持股比例列明利润归属。60 万元归母公司股东，40 万元归保洁公司的其他股东。

保洁公司刚成立时，归属于母公司股东的权益仍是 200 万元。保洁公司其他股东投入的 40 万元在合并资产负债表上单列为[[noncontrolling-interest|少数股东权益]]。两类股东的年初权益分别加上各自应占的利润，就得到年末的权益。以下算式以万元计。

$$
\begin{aligned}
\text{归母权益}&=200+60=260,\\
\text{少数股东权益}&=40+40=80.
\end{aligned}
$$

两项合计 340 万元。我们还可以从合并资产负债表的另一边核对。保洁公司成立时，集团共有 240 万元存款。后来保洁公司借入 300 万元，全年收取的服务费又比付出的各项费用多 100 万元。从年末存款中扣除尚未归还的借款，得到同样的结果。

$$
(240+300+100)-300=340.
$$

## 关联

**香港迪士尼乐园的 48% 股权.**

在前面持股 48% 的例子里，其余股份分散在几千名小股东手中。The Walt Disney Company（`DIS`）持有香港迪士尼乐园度假区 48% 的股权，其余 52% 却全由香港特区政府持有。为什么 `DIS` 按美国会计准则编制的 2026 财年合并报表里也有这座乐园？

`DIS` 在年报附注 2 中把香港和上海两座乐园列为可变利益实体（variable interest entity，VIE）。按 `ASC 810`，这时要判断谁是 VIE 的主要受益人。它既要有权主导对 VIE 经营业绩影响最大的活动，又要有义务承担损失或有权取得利益，且这类损失或利益对 VIE 而言可能是重大的。主要受益人应当合并该实体。

据 `DIS` 披露，合资方保留了一些保护性权利，集团旗下的管理公司仍有权依协议主导日常运营、制定经营策略。`DIS` 认为这些活动对两座乐园的业绩影响最大，管理公司有权收取的管理费对两座乐园而言也可能具有重大影响。`DIS` 据此认定自己是主要受益人，将两座乐园都纳入了合并范围。换一家管理公司，单凭管理费的金额还不能作出同样的判断。

## 补充

### 中国内地 · 持股 48% 的股东合并多少收入

按《企业会计准则第 33 号》第七条、第十四条，投资方持有的表决权不超过半数时，还要看其他股东的持股分布和以往的表决情况。本例中，普通股股东的回报随公司业绩而变。持股 48% 的股东能单独决定经营方针，借此影响自己的回报。因此它控制这家公司，合并时计入全年对外收入 400 万元。

### 香港 · 持股 48% 的股东合并多少收入

按 `HKFRS 10` 第 B41 至 B43 段，持有的表决权不到半数，仍有可能单独主导相关活动。本例中，其余股份高度分散，以往的投票情况也表明，持股 48% 的股东实际上能单独决定经营方针。它能借此影响自己作为普通股股东享有的可变回报，因而控制这家公司，合并时计入全年对外收入 400 万元。

### 美国 · 持股 48% 的股东合并多少收入

假设这家公司适用 `ASC 810` 的表决权模式。最近几次股东会上，第一大股东所投的票都超过了实际投票数的一半。但它只持有全部表决权的 48%，也没有其他控制权来源。因此它不合并这家公司，自己的营业收入中也就不包括这 400 万元。若它对这家公司有重大影响，通常按[[equity-method|权益法]]确认投资收益。

### 国际准则 · 持股 48% 的股东合并多少收入

`IFRS 10` 第 B41 至 B43 段要求判断投资方实际上能否单独主导相关活动。从其余股份的分散程度和以往的投票情况看，持股 48% 的股东能单独决定经营方针，借此影响自己作为普通股股东享有的可变回报。因此它控制这家公司，合并时计入全年对外收入 400 万元。

### 母公司的个别报表

假设母公司按中国内地企业会计准则编报，在个别报表中按成本法核算对保洁公司的投资。保洁公司没有宣告分红，母公司也就没有确认股利收入。年末母公司仍有银行存款 140 万元、长期股权投资 60 万元，所有者权益合计 200 万元。合并报表中的归母权益比这个数多 60 万元，正是母公司股东应占的那部分子公司利润。

### 年末的存款

母子公司间转账 60 万元，在合并[[cash-flow-statement|现金流量表]]上收付相抵。保洁公司收到外部股东投入的 40 万元，又收到银行放款 300 万元，这两笔都是集团的[[financing-cash-flow|筹资活动现金流入]]。加上收取服务费和支付各项费用的净额，年末集团存款如下，金额以万元计。

$$
200+40+300+(400-300)=640.
$$

其中母公司账户里只有 140 万元，另外 500 万元在保洁公司的账户里。假如母公司将来自己借了钱，能不能用保洁公司的存款还债，还得看保洁公司能否分红、它与银行签订的借款合同是否限制资金转出。

### 年中取得控制

另有一家投资方，原来持有某公司 49% 的股份，按[[equity-method|权益法]]核算。7 月 1 日，它从非关联股东手里买入一部分股份，将持股比例提高到 51%，当天取得控制并保持到年末。假设这是非同一控制下的企业合并，双方均在 12 月 31 日结账。

年末合并资产负债表列入子公司当日的全部资产和负债。合并利润表和合并现金流量表逐项并入的则是 7 月 1 日起的收入、费用和现金流量。合并前要统一会计政策，按购买日的计量基础作必要调整，再做[[intercompany-eliminations|内部交易抵销]]。因此即使这家公司的销量和价格都没变，投资方报表上的收入也可能因合并范围扩大而增加。

### 两座乐园与三座乐园

`DIS` 在 2026 财年年报附注 6 中列出了香港和上海两座乐园纳入合并资产负债表的金额。截至 2026 年 10 月 3 日，两座乐园的资产合计 75.92 亿美元，负债合计 24.28 亿美元。

接下来的收入和费用表列的是 International Theme Parks，还包括巴黎迪士尼乐园。三座乐园的收入合计 65.36 亿美元，不能直接拿来除以前两座乐园的资产。读[[segment-reporting|分部报告]]时，也要先核对各行包括哪些业务。

# consolidated financial statements

A cleaning company reports CNY 4 million in revenue for the year, all from customers outside the group. Its parent owns 60% of the shares. Should the consolidated [[income-statement|income statement]] show CNY 2.4 million or the full CNY 4 million?

## Definition

**Control and ownership.**

**Consolidated financial statements** present a parent and the subsidiaries it controls as a single [[accounting-entity|reporting entity]]. They show the group’s financial position, results of operations and cash flows. Control generally determines which companies the parent consolidates.

The cleaning company has a single class of ordinary shares with equal rights. Pricing and staffing have the greatest effect on profits. Both decisions require the approval of shareholders holding more than half the voting rights. Throughout the year the parent can decide both matters on its own and thus affect its returns as a shareholder. It controls the company, so the group includes all CNY 4 million of revenue and all the related expenses.

What if the largest shareholder holds only 48% of the voting rights? Consider another company with the same CNY 4 million in external revenue and a single class of ordinary shares with equal rights. One investor holds 48% of the shares and voting rights. Thousands of other shareholders hold the rest, none with more than 1%. There is no agreement to act together and no other arrangement gives anyone power over operating decisions.

Operating policies require a majority of the votes cast. Turnout at recent meetings ranged from 70% to 78% of all voting rights. The largest shareholder exercised all its voting rights each time. Even at 78% turnout, it cast more than 60% of the votes. If these conditions hold throughout the year, should this investor consolidate the company?

## Examples

**The parent’s investment.**

The cleaning company’s parent owns 60% of the shares but includes all of the company’s revenue in its consolidated income statement. Where do the other shareholders’ interests appear? We can trace them back to the contributions the shareholders made when they set up the company at the start of the year.

Before making its contribution, the parent had CNY 2 million in the bank, no other assets and no liabilities. It invested CNY 0.6 million in the cleaning company and the other shareholders put in CNY 0.4 million. The parent recorded its contribution as an investment. The subsidiary recorded an increase of CNY 1 million in both cash and paid-in capital.

![In millions of yuan, the parent started with 2 and retained 1.4 after investing 0.6 in the subsidiary. The subsidiary received 0.6 from the parent and 0.4 from outside shareholders, giving it 1 in cash.](#fig-1)
*The two companies now hold CNY 2.4 million in cash. Only the CNY 0.4 million from outside shareholders increased the group’s cash.*

Adding the bank balances counts each yuan once. Adding total assets would count the parent’s CNY 0.6 million twice, once as an investment on the parent’s books and again as cash on the subsidiary’s. On consolidation the parent eliminates the investment against its share of the subsidiary’s paid-in capital. Neither company changes its own books.

The subsidiary later borrowed CNY 3 million from a bank outside the group. No company in the group holds the corresponding receivable, so there is nothing to eliminate. Cash and borrowings on the consolidated [[balance-sheet|balance sheet]] each rose by CNY 3 million. Under the loan agreement the subsidiary is the sole borrower. The parent gave no guarantee.

## Properties

**Equity at year-end.**

The cleaning company collected the full CNY 4 million from customers. Its expenses for the year, including wages, interest and income tax, totaled CNY 3 million, all paid by year-end. The loan principal remained outstanding. Assume neither company had any other transactions.

The subsidiary earned CNY 1 million. With no other income or expenses at the parent, consolidated [[net-income|net income]] was also CNY 1 million. Although the subsidiary declared no dividends, the consolidated income statement still shows how profit is split. CNY 0.6 million is attributable to the parent’s shareholders and CNY 0.4 million to the subsidiary’s other shareholders.

When the cleaning company was formed, equity attributable to the parent’s shareholders remained at CNY 2 million. The other shareholders’ CNY 0.4 million contribution appeared on the consolidated balance sheet as a [[noncontrolling-interest|noncontrolling interest]] (NCI) within equity. Adding each group’s share of profit gives the year-end balances in millions of yuan.

$$
\begin{aligned}
\text{Parent’s share}&=2+0.6=2.6,\\
\text{NCI}&=0.4+0.4=0.8.
\end{aligned}
$$

The two balances add up to CNY 3.4 million. To check that figure, start with the CNY 2.4 million in cash the group held when the subsidiary was formed. The bank loan brought in another CNY 3 million, and customer receipts exceeded expenses paid by CNY 1 million. Subtracting the outstanding loan from year-end cash gives the same total equity.

$$
(2.4+3+1)-3=3.4.
$$

## Connections

**A 48% stake in Hong Kong Disneyland Resort.**

In the earlier example, one investor held 48% of the shares and thousands of others held the remaining 52%. The Walt Disney Company (`DIS`) owns 48% of Hong Kong Disneyland Resort, but the Hong Kong government alone owns the other 52%. Why did `DIS` consolidate the resort under US GAAP in fiscal 2026?

In Note 2 to its annual report, `DIS` identifies the Hong Kong and Shanghai resorts as variable interest entities (VIEs). Under `ASC 810`, a VIE’s primary beneficiary must consolidate it. The primary beneficiary has the power to direct the activities that most affect the VIE’s economic performance. It must also have an obligation to absorb losses or a right to receive benefits that could be significant to the VIE.

According to `DIS`, management agreements give its subsidiaries the power to direct day-to-day operations and develop business strategies, subject to the partners’ protective rights. `DIS` judged that these activities had the greatest effect on the resorts’ performance and that the fees payable to its management companies could be significant to the resorts. It concluded that it was the primary beneficiary of both VIEs and consolidated them. The size of a management fee alone would not establish that another manager should consolidate a VIE.

## Supplements

### Mainland China · Revenue with a 48% stake

Under Articles 7 and 14 of `CAS 33`, an investor with no more than half the voting rights considers the distribution of the remaining shares and past voting patterns. Here the returns on ordinary shares vary with the company’s performance. The 48% shareholder can set operating policy on its own and thereby affect its returns. It controls the company and includes all CNY 4 million of external revenue.

### Hong Kong · Revenue with a 48% stake

Under paragraphs B41–B43 of `HKFRS 10`, an investor can have power with less than half the voting rights. Here the dispersion of the other holdings and past voting patterns show that the 48% shareholder can set operating policy on its own. It can use that power to affect the variable returns on its shares. It controls the company and includes all CNY 4 million of external revenue.

### United States · Revenue with a 48% stake

Assume the voting interest model in `ASC 810` applies. At recent meetings, the largest shareholder cast a majority of the votes. It holds only 48% of all voting rights, however, and has no other basis for control. It does not consolidate the company, so none of the CNY 4 million enters its revenue. If it has significant influence, it generally recognizes investment income under the [[equity-method|equity method]].

### IFRS · Revenue with a 48% stake

Under paragraphs B41–B43 of `IFRS 10`, the question is whether the investor can in practice direct the relevant activities alone. The dispersion of the other holdings and past voting patterns show that the 48% shareholder can set operating policy on its own and thus affect the variable returns on its shares. It controls the company and includes all CNY 4 million of external revenue.

### The investment on the parent’s own books

Suppose the parent applies mainland China’s Accounting Standards for Business Enterprises and carries the investment at cost in its separate financial statements. The cleaning company declared no dividends, so the parent recognized no dividend income. Its separate balance sheet at year-end shows CNY 1.4 million in cash, an investment of CNY 0.6 million and equity of CNY 2 million. On consolidation, equity attributable to the parent’s shareholders is higher by CNY 0.6 million, their share of the subsidiary’s profit.

### Cash at year-end

The CNY 0.6 million transfer between parent and subsidiary cancels out in the consolidated [[cash-flow-statement|statement of cash flows]]. The CNY 0.4 million from outside shareholders and CNY 3 million from the bank are both [[financing-cash-flow|financing inflows]]. Including service fees collected and expenses paid gives closing cash in millions of yuan.

$$
2+0.4+3+(4-3)=6.4.
$$

Only CNY 1.4 million is in the parent’s account. The remaining CNY 5 million belongs to the subsidiary. Suppose the parent later takes out a loan of its own. To see whether it could use any of the subsidiary’s cash to repay that loan, check whether the subsidiary can pay dividends and whether its own loan agreement restricts transfers.

### Control obtained during the year

A different investor owns 49% of a business and applies the [[equity-method|equity method]]. On July 1 it buys additional shares from an unrelated shareholder, raising its stake to 51%. It gains control and retains it through December 31, the year-end of both companies. Assume a business combination between parties not under common control.

The consolidated balance sheet includes all the subsidiary’s assets and liabilities at December 31. The group includes the subsidiary’s revenue, expenses and cash flows line by line from July 1. The parent aligns accounting policies, adjusts for acquisition-date measurements and makes [[intercompany-eliminations|intercompany eliminations]]. Its reported revenue can therefore rise even if the business sells the same volume at the same prices.

### Two resorts or three?

In Note 6 of its fiscal 2026 annual report, `DIS` gives the assets and liabilities of the Hong Kong and Shanghai resorts included in its balance sheet. At October 3, 2026 these came to USD 7.592 billion and USD 2.428 billion respectively.

The next table covers International Theme Parks, including Disneyland Paris. Dividing the USD 6.536 billion in revenue for all three resorts by the assets of just two would mix different sets of businesses. The same question arises in [[segment-reporting|segment reporting]]. Which businesses does each line include?

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[every node/.style={font=\small,inner sep=0pt}, >=Stealth]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \node[anchor=west] at (0,0) {存款与出资};
  \node[anchor=east] at (6.4,0) {单位：万元};
  \draw[black!25] (0,-0.35)--(6.4,-0.35);
  \node[align=center] at (1.4,-1.05) {母公司原有存款\\[3pt]$200$};
  \node[align=center,rust] at (5.1,-1.05) {外部股东出资\\[3pt]$40$};
  \draw[->,black!60,line width=0.7pt] (1.4,-1.65)--(1.4,-3.06);
  \draw[->,sea,line width=1pt] (1.9,-1.65)--(4.62,-3.06);
  \node[sea,above] at (3.48,-2.12) {出资 $60$};
  \draw[->,rust,line width=1pt] (5.1,-1.65)--(5.1,-3.06);
  \node[align=center] at (1.4,-3.75) {母公司存款\\[3pt]$140$};
  \node[align=center] at (5.1,-3.75) {保洁公司存款\\[3pt]$\textcolor{sea}{60}+\textcolor{rust}{40}=100$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[every node/.style={font=\small,inner sep=0pt}, >=Stealth]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \node[anchor=west] at (0,0) {Cash contributions};
  \node[anchor=east] at (6.4,0) {CNY millions};
  \draw[black!25] (0,-0.35)--(6.4,-0.35);
  \node[align=center] at (1.4,-1.05) {Parent's cash\\[3pt]$2$};
  \node[align=center,rust] at (5.1,-1.05) {Outside owners\\[3pt]$0.4$};
  \draw[->,black!60,line width=0.7pt] (1.4,-1.65)--(1.4,-3.06);
  \draw[->,sea,line width=1pt] (1.9,-1.65)--(4.62,-3.06);
  \node[sea,above] at (3.57,-2.10) {Invests $0.6$};
  \draw[->,rust,line width=1pt] (5.1,-1.65)--(5.1,-3.06);
  \node[align=center] at (1.4,-3.75) {Parent's cash\\[3pt]$1.4$};
  \node[align=center] at (5.1,-3.75) {Subsidiary's cash\\[3pt]$\textcolor{sea}{0.6}+\textcolor{rust}{0.4}=1$};
\end{tikzpicture}
```
