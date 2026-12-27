+++
order = 12
catalog_order = 571
related = ["going-concern", "consolidated-statements", "intercompany-eliminations", "segment-reporting", "subsidiary-ledger"]
aliases = ["会计个体", "核算主体"]
passages = [
  { url = "/zh/accounting/accounting-boundaries-three-jurisdictions/#ac-01-assumptions", order = 323 },
]

[[sources]]
collection = "accounting"
url = "/zh/accounting/accounting-boundaries-three-jurisdictions/"
zh = "AC-01 · 会计的边界、账簿流转与三地体制总图"
en = "AC-01 · Accounting Boundaries and Reporting Regimes"

[[references]]
author = "财政部"
title = "企业会计准则——基本准则"
url = "https://www.mof.gov.cn/zcsjtsgb/gztsgb/201407/t20140723_3578373.htm"
lang = "zh"
locators = [{ locator = "第五条" }]

[[references]]
author = "财政部"
title = "企业会计准则第 33 号——合并财务报表"
url = "https://www.mof.gov.cn/gkml/caizhengwengao/wg2014/wg201405/201412/t20141217_1168564.htm"
lang = "zh"
locators = [{ locator = "第七、二十六、三十、四十及四十一条" }]

[[references]]
author = "财政部"
title = "企业会计准则第 31 号——现金流量表"
url = "https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46250.htm"
lang = "zh"
locators = [{ locator = "第十四、十五条" }]

[[references]]
author = "香港联合交易所有限公司"
title = "纪律行动声明（中国恒大、恒大物业等）"
url = "https://www.hkex.com.hk/-/media/HKEX-Market/Listing/Rules-and-Guidance/Disciplinary-and-Enforcement/Disciplinary-Sanctions/2026/261126_SoDA_sc.pdf"
lang = "zh"
locators = [{ locator = "2026 年 11 月 26 日，第 4 段 · 存款质押", page = 2 }, { locator = "第 4 段续、第 8 段 · 款项去向与公告", page = 3 }]

[[references]]
author = "全国人民代表大会常务委员会"
title = "中华人民共和国公司法（2023 年修订）"
url = "https://www.samr.gov.cn/xyjgs/flfg/art/2024/art_d4e84936a8a744f8928ac7aec7594345.html"
lang = "zh"
locators = [{ locator = "第十三、二百一十条" }]

[[references]]
author = "财政部"
title = "企业会计准则第 2 号——长期股权投资"
url = "https://www.mof.gov.cn/gkml/caizhengwengao/wg2014/wg201406/201501/t20150116_1180710.htm"
lang = "zh"
locators = [{ locator = "第七至九条" }]

[[references]]
author = "IASB"
title = "Conceptual Framework for Financial Reporting — Project Summary"
url = "https://www.ifrs.org/content/dam/ifrs/project/conceptual-framework/fact-sheet-project-summary-and-feedback-statement/conceptual-framework-project-summary.pdf"
lang = "en"
locators = [{ locator = "Chapter 3, Financial statements and the reporting entity", page = 7 }]

[[references]]
author = "IFRS Community"
title = "Accounting for Intra-Group Transactions in Separate Financial Statements"
url = "https://ifrscommunity.com/knowledge-base/intragroup-transactions-in-separate-financial-statements/"
lang = "en"
locators = [{ locator = "Introduction, 9 July 2026" }]

[[references]]
author = "The Stock Exchange of Hong Kong Limited"
title = "Statement of Disciplinary Action (China Evergrande and Evergrande Services)"
url = "https://www.hkex.com.hk/-/media/HKEX-Market/Listing/Rules-and-Guidance/Disciplinary-and-Enforcement/Disciplinary-Sanctions/2026/261126_SoDA.pdf"
lang = "en"
locators = [{ locator = "26 November 2026, paras. 4 and 8", page = 3 }]

[[references]]
author = "IFRS Foundation"
title = "IAS 27 Separate Financial Statements"
url = "https://www.ifrs.org/issued-standards/list-of-standards/ias-27-separate-financial-statements/"
lang = "en"
locators = [{ locator = "Paragraphs 10 and 12 · Investment policy and dividends" }]

[[references]]
author = "HKICPA"
title = "HKAS 27 Separate Financial Statements"
url = "https://www.hkicpa.org.hk/ebook/HKSA_Members_Handbook_Master/volumeII/hkas27_2011.pdf"
lang = "en"
locators = [
  { locator = "Paragraph 10 · Investments in subsidiaries", page = 6 },
  { locator = "Paragraph 12 · Dividends", page = 7 },
]

[[references]]
author = "ConnectOne Bancorp, Inc."
title = "Form 10-K, December 31, 2025"
url = "https://www.sec.gov/Archives/edgar/data/712771/000143774926005320/R34.htm"
lang = "en"
locators = [{ locator = "Note 22 · Parent Corporation Only Financial Statements" }]
+++

# 会计主体

子公司向母公司借了 60 万元，到期要还。母公司账上有一笔债权，子公司账上有一笔债务。可是在母公司编制的合并[[balance-sheet|资产负债表]]里，两项都看不到。为什么同一笔借款换一张报表就消失了？

## 定义

**借款记在谁的账上.**

一套账反映谁的经济活动，谁就是这套账的**会计主体**。子公司编自己的报表，得列出欠母公司的 60 万元。母公司编制[[consolidated-statements|合并财务报表]]时，把自己和控制的子公司看作一个整体，这笔钱只在集团内部转手。

假设这是一家全资子公司。母公司动用自有资金借给它 60 万元。同一天，子公司还从集团外的银行借了钱。两笔借款都按市场利率计息。先看放款时的本金收付，暂不考虑手续费和减值。

![母公司和子公司同在虚线框内。母公司向子公司支付 60 万元，框外的银行向子公司支付 40 万元。](#fig-1)
*箭头表示放款方向，金额为人民币。只有银行支付的款项从集团外流入。*

两笔钱到账后，子公司的银行存款和借款本金各增加 100 万元。其中有一笔钱是从母公司的账户转来的。要算集团多了多少存款，还得扣掉母公司付出的那一笔（单位为万元）。

$$\underbrace{100}_{\text{子公司收到}}-\underbrace{60}_{\text{母公司付出}}=40.$$

合并时，母公司对子公司的债权与子公司对母公司的债务相互抵销，集团只新增了 40 万元银行借款。内部转账的收付也相互抵销，合并[[cash-flow-statement|现金流量表]]只把银行转入的 40 万元列作[[financing-cash-flow|筹资活动现金流入]]。借款本金不计入收入。

## 例子

**子公司赚了钱，母公司怎样记账.**

如果子公司把货卖给集团外的客户，合并时还要像处理内部借款那样抵销吗？这笔交易有一方在集团外，销售收入和相应的成本都会保留在合并报表里。

再看另一个年度。母公司全年持有子公司全部股份。子公司赚了 20 万元净利润，没有宣告分红。假设没有内部交易或其他需要调整的事项，集团当年的合并利润就包括这 20 万元。单看母公司自己的报表，能看到多少投资收益？

## 性质

**谁有义务还钱.**

回到开头的两笔借款。合并报表里抵销了内部往来，借款合同仍然有效。子公司到期仍须分别向母公司和银行还款。

在中国内地，子公司具有法人资格，依法独立承担民事责任。若母公司还为银行贷款提供了担保，银行能否要求母公司还款，要看担保合同和适用法律。

## 关联

**谁的存款作了担保.**

一家公司向银行借了钱，另一家公司用存款作担保。最终用这笔贷款的，还可能是第三家公司。

香港联交所 2026 年 11 月 26 日的纪律行动声明记载，2020 年 12 月至 2021 年 8 月，Evergrande Property Services（`6666.HK`）及其子公司以净额为人民币 134 亿元的定期存款作质押。多名第三方据此取得了银行承兑汇票和贷款。贷款资金最终转回了 China Evergrande。

2022 年 3 月 21 日，两家公司分别公告，中国内地的银行已执行质押。只追查谁最后用了这笔钱，容易漏掉承担存款被扣划风险的公司。

## 补充

### 会计主体和报告主体

一家公司的事业部可以单独核算，成为会计主体。它是否列作[[segment-reporting|报告分部]]，还要看分部报告准则。

按规定或自愿编制财务报表的单位称为**报告主体**。母公司编制合并报表时，报告主体是整个集团。

### 把报表范围缩到子集团

假如子公司还控制着几家生产企业，它和这几家企业就构成了一个子集团。图中的母公司在这个子集团的合并范围之外。这套报表里没有母公司的那笔债权可供抵销，所以子集团仍须列示欠母公司的 60 万元。

### 核对内部借款的抵销分录

检查集团的[[intercompany-eliminations|抵销分录]]时，先把双方账上的借款本金、起息日和利率与借款合同逐项核对。期末若有应收未收的利息，再看借款方是否也记了相应的应付利息。

### 中国内地 · 母公司的个别报表

按《企业会计准则第 2 号——长期股权投资》第七、八条，母公司在个别报表中按成本法核算对子公司的长期股权投资。子公司尚未宣告分红，母公司当年不确认这笔投资收益。等到子公司宣告分派现金股利或利润时，母公司才按应得的金额确认投资收益。

### 香港 · 先核对母公司的会计政策

按 `HKAS 27` 第 10、12 段，母公司编制单独财务报表时，对子公司的投资可以按成本计量、按 `HKFRS 9` 计量，或采用[[equity-method|权益法]]。同一类投资要采用一致的会计政策。

若按成本计量，本例母公司当年还无权收取股利，因而没有股利收益。若采用权益法，母公司当年确认 20 万元投资收益，以后子公司宣告分红时再冲减投资的账面价值。

### 美国 · 母公司单独披露的收益

可以在合并报表附注里找母公司单独披露的资料。例如，ConnectOne Bancorp（`CNOB`）在 2025 年 `10-K` 附注 22 中说明，母公司按[[equity-method|权益法]]确认其全资子公司 ConnectOne Bank 的收益。

沿用这项政策，本例的母公司当年确认 20 万元投资收益，并相应增加投资的账面价值。子公司以后分派股利时，母公司再冲减投资的账面价值。

### 国际准则 · 先核对母公司的会计政策

按 `IAS 27` 第 10、12 段，母公司编制单独财务报表时，对子公司的投资可以按成本计量、按 `IFRS 9` 计量，或采用[[equity-method|权益法]]。同一类投资要采用一致的会计政策。

若按成本计量，本例母公司当年还无权收取股利，因而没有股利收益。若采用权益法，母公司当年确认 20 万元投资收益，以后子公司宣告分红时再冲减投资的账面价值。

### 母公司能拿这笔利润分红吗

集团的合并利润不能直接当作母公司可分配的利润。以中国内地公司为例，按《公司法》第二百一十条，母公司分配当年税后利润时，还要看自己是否有待弥补的亏损、是否需要提取法定公积金。

### 为合营企业的借款担保

公司也可能为合并范围外的企业担保。例如，投资方按[[equity-method|权益法]]核算对合营企业的投资时，合营企业的借款不逐笔列入投资方的合并负债。如果投资方为借款提供担保，还要另查其担保义务、相关负债和附注披露。

### 替股东垫付装修费

一家公司从银行账户支付了股东自宅的装修费 20 万港元。假设这笔装修费由股东个人负担，股东须立即全额偿还。公司账上减少的是银行存款，增加的是对股东的应收款。若股东兼任董事，还要核对这笔往来适用的审批和披露要求。

### 核对合同、存款和收款人

借款合同列明了谁向银行借款，质押合同列明了谁提供存款。还得沿着银行流水查，才能知道钱最后到了谁的账户。做[[cross-company-triangulation|跨公司三表印证]]时，先核对一方点名的客户或供应商究竟是另一方的哪家公司。

# accounting entity

A subsidiary borrows RMB 600,000 from its parent. The parent records a receivable and the subsidiary records a liability. Neither balance appears on the parent’s consolidated [[balance-sheet|balance sheet]]. What happened to the loan?

## Definition

**The subsidiary and the group.**

An **accounting entity** is the unit whose economic activities are recorded in a set of accounts. In its own statements the subsidiary reports the RMB 600,000 it owes its parent. The parent’s [[consolidated-statements|consolidated financial statements]] present the parent and the subsidiaries it controls as one entity. The loan merely transfers funds within that group.

Suppose the parent lends the RMB 600,000 from its own funds to a wholly owned subsidiary. On the same day the subsidiary also borrows from a bank outside the group. Both loans carry market rates. For now, consider just the principal at disbursement and ignore fees and impairment.

![The parent and subsidiary are inside the dashed outline. The subsidiary receives RMB 600,000 from the parent and RMB 400,000 from a bank outside the group.](#fig-1)
*Arrows show the disbursements in RMB. Only the bank brings new money into the group.*

The subsidiary’s bank balance and borrowings each rise by RMB 1 million. Part of the money came from the parent’s own bank account. The change in the group’s deposits, in thousands of RMB, is therefore

$$\underbrace{1{,}000}_{\text{Received}}-\underbrace{600}_{\text{Paid}}=400.$$

On consolidation, the parent’s receivable and the subsidiary’s corresponding liability cancel out. This leaves RMB 400,000 of new bank debt. The group also eliminates the matching cash inflow and outflow, so only the bank loan appears as a [[financing-cash-flow|financing inflow]] in the consolidated [[cash-flow-statement|statement of cash flows]]. Neither loan generates revenue.

## Examples

**The subsidiary’s earnings in the parent’s accounts.**

What if the subsidiary sells goods to customers outside the group? The customers are outside the scope of consolidation, so the sales and the related costs both remain in the consolidated statements.

Suppose the subsidiary is wholly owned for another full year. The subsidiary earns RMB 200,000 and declares no dividend. There are no intragroup transactions or other adjustments. The full RMB 200,000 contributes to consolidated profit. How much investment income does the parent report on its own?

## Properties

**Responsibility for repayment.**

Return to the two loans. Eliminating the intragroup balance on consolidation leaves the contract in force. The subsidiary must repay both the parent and the bank.

Under mainland China’s Company Law, a subsidiary is a legal person with its own civil liabilities. If the parent guarantees the bank loan, the terms of the guarantee and the applicable law determine whether the bank can seek repayment from the parent.

## Connections

**Deposits pledged as collateral.**

The borrower, the ultimate recipient of the money and the company pledging its deposits can be three different parties.

In a disciplinary statement dated 26 November 2026, the Stock Exchange of Hong Kong reported that between December 2020 and August 2021, Evergrande Property Services (`6666.HK`) and its subsidiaries pledged time deposits with a net value of RMB 13.4 billion. The pledges secured bank drafts and loans obtained by several third parties. The loan proceeds ultimately went back to China Evergrande.

On 21 March 2022, both companies announced that banks in mainland China had enforced the pledges. Tracing the loans to their ultimate beneficiary tells us who got the money. Identifying the deposit holders tells us who stood to lose it.

## Supplements

### Accounting entities and reporting entities

A division that keeps its own accounts can be an accounting entity. Segment reporting rules determine whether it is a [[segment-reporting|reportable segment]].

A **reporting entity** is a unit that must prepare financial statements or chooses to do so. When a parent prepares consolidated financial statements, the reporting entity is the group.

### When the subsidiary heads a subgroup

Now suppose the subsidiary itself controls several manufacturing companies and prepares consolidated statements for that subgroup. The subgroup excludes the parent shown in the diagram. Without the parent’s receivable to offset it, the RMB 600,000 liability remains on the subgroup’s consolidated balance sheet.

### Checking the entries for the intragroup loan

To check the [[intercompany-eliminations|elimination entries]], compare the principal, the date interest starts accruing and the interest rate in the loan agreement with both sets of books. For any interest receivable at year-end, look for a matching payable in the borrower’s accounts.

### Mainland China · The parent’s separate statements

Under Articles 7 and 8 of `CAS 2` on long-term equity investments, the parent accounts for its investment in the subsidiary at cost in its separate financial statements. With no dividend declared, the parent recognizes no investment income from the subsidiary this year. It recognizes its share when the subsidiary declares a cash dividend or a distribution of profits.

### Hong Kong · Check the accounting policy

Under paragraphs 10 and 12 of `HKAS 27`, the parent can account for investments in subsidiaries at cost, under `HKFRS 9` or using the [[equity-method|equity method]] in its separate financial statements. It must apply a consistent policy to each category of investments.

At cost, the parent has no dividend income this year because it has no right to a dividend yet. Under the equity method, it recognizes RMB 200,000 of earnings now. Subsequent distributions reduce the investment’s carrying amount.

### United States · Parent-only information

Look for parent-only information in the notes to the consolidated financial statements. For instance, in Note 22 to its 2025 Form 10-K, ConnectOne Bancorp (`CNOB`) explains that the parent uses the [[equity-method|equity method]] to recognize the earnings of its wholly owned bank subsidiary.

Applying that policy to our example, the parent recognizes RMB 200,000 of earnings and increases the carrying amount of its investment by the same amount. Subsequent dividends reduce the carrying amount.

### IFRS · Check the accounting policy

Under paragraphs 10 and 12 of `IAS 27`, the parent can account for investments in subsidiaries at cost, under `IFRS 9` or using the [[equity-method|equity method]] in its separate financial statements. It must apply a consistent policy to each category of investments.

At cost, the parent has no dividend income this year because it has no right to a dividend yet. Under the equity method, it recognizes RMB 200,000 of earnings now. Subsequent distributions reduce the investment’s carrying amount.

### Can the parent distribute the profit?

Consolidated profit alone does not establish how much the parent can distribute. Under mainland China’s Company Law, for example, Article 210 requires the parent to consider its own accumulated losses and required transfers to the statutory reserve before distributing the year’s after-tax profit.

### A guarantee for a joint venture

A company can also guarantee debt that does not appear among its consolidated borrowings. For example, an investor using the [[equity-method|equity method]] for a joint venture does not consolidate the venture’s borrowings line by line. If the investor guarantees a loan, its own obligations under the guarantee, any recognized liability and the disclosures still matter.

### Paying a shareholder’s personal expenses

A company pays HKD 200,000 out of its bank account to renovate a shareholder’s home. The shareholder must reimburse the company in full immediately. The cost belongs to the shareholder. The company records a receivable and a reduction in cash. If the shareholder is also a director, the company should check which approval and disclosure requirements apply.

### Tracing the loan and the collateral

Check the borrower’s name on the loan agreement and the depositor’s name on the pledge agreement. Then follow the bank transfers to see who ultimately received the proceeds. In [[cross-company-triangulation|cross-company comparisons]], identify which company in the other group a filing names as its customer or supplier.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[every node/.style={font=\small},box/.style={draw=teal!65!black,rounded corners=2pt,fill=teal!7,minimum height=0.84cm,minimum width=1.8cm},flow/.style={->,>=stealth,line width=1pt}]
  \draw[rounded corners=4pt,dashed,teal!65!black] (-1.17,0.28) rectangle (5.17,2.96);
  \node[teal!55!black,anchor=west] at (-1.03,2.52) {母公司合并范围};
  \node[box] (p) at (0,1.32) {母公司};
  \node[box] (s) at (3.90,1.32) {子公司};
  \node[box,draw=orange!65!black,fill=orange!10] (b) at (3.90,-1.45) {银行};
  \draw[flow,teal!55!black] (p) -- node[above,text=black] {$60$ 万元} (s);
  \draw[flow,orange!65!black] (b) -- node[pos=0.35,left,text=black] {$40$ 万元} (s);
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[every node/.style={font=\small},box/.style={draw=teal!65!black,rounded corners=2pt,fill=teal!7,minimum height=0.84cm,minimum width=1.8cm},flow/.style={->,>=stealth,line width=1pt}]
  \draw[rounded corners=4pt,dashed,teal!65!black] (-1.17,0.28) rectangle (5.17,2.96);
  \node[teal!55!black,anchor=west] at (-1.03,2.52) {Parent and its subsidiaries};
  \node[box] (p) at (0,1.32) {Parent};
  \node[box] (s) at (3.90,1.32) {Subsidiary};
  \node[box,draw=orange!65!black,fill=orange!10] (b) at (3.90,-1.45) {Bank};
  \draw[flow,teal!55!black] (p) -- node[above,text=black] {$600{,}000$} (s);
  \draw[flow,orange!65!black] (b) -- node[pos=0.35,left,text=black] {$400{,}000$} (s);
\end{tikzpicture}
```
