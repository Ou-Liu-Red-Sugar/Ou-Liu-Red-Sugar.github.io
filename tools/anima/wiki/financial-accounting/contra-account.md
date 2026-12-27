+++
order = 17
catalog_order = 576
related = ["chart-of-accounts", "double-entry-bookkeeping", "depreciation-amortization", "balance-sheet", "accounts-receivable", "share-repurchase"]
aliases = ["抵减账户", "备抵科目"]
passages = [
  { url = "/zh/accounting/double-entry-debits-credits-coa/#ac-02-text-contra", order = 332 },
]

[[sources]]
collection = "accounting"
url = "/zh/accounting/double-entry-debits-credits-coa/"
zh = "会计学原理：复式记账的守恒结构"
en = "Accounting: Conservation Structure of Double-Entry"

[[references]]
author = "财政部"
title = "企业会计准则第 4 号——固定资产"
url = "https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46213.htm"
lang = "zh"
locators = [{ locator = "第二十三条、第二十五条，账面价值与折旧披露" }]

[[references]]
author = "财政部"
title = "企业会计准则第 22 号——金融工具确认和计量"
url = "https://kjs.mof.gov.cn/zhengcefabu/201704/P020170406398225042083.pdf"
lang = "zh"
locators = [{ locator = "第四十三条，直接减记", page = 21 }, { locator = "第四十六条，预期信用损失", page = 22 }, { locator = "第六十三条，应收款项损失准备的计量", page = 29 }]

[[references]]
author = "财政部"
title = "企业会计准则第 37 号——金融工具列报"
url = "https://kjs.mof.gov.cn/zhengcefabu/201705/P020170515341845764026.pdf"
lang = "zh"
locators = [{ locator = "第八十三条，损失准备调节表", page = 37 }, { locator = "第八十四条，减记后的执行活动", page = 38 }]

[[references]]
author = "European Commission"
title = "IFRS 9, Financial Instruments, as adopted in Regulation (EU) 2016/2067"
url = "https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX%3A32016R2067"
lang = "en"
locators = [{ locator = "Paragraph 5.4.4, write-offs", page = 18 }, { locator = "Paragraph B5.4.9, partial write-offs", page = 76 }]

[[references]]
author = "IFRS Community"
title = "Impairment of Financial Assets (IFRS 9)"
url = "https://ifrscommunity.com/knowledge-base/ifrs-9-impairment/"
lang = "en"
locators = [{ locator = "Presentation and use of loss allowance, 20 June 2025" }]

[[references]]
author = "财政部"
title = "企业会计准则第 1 号——存货"
url = "https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46216.htm"
lang = "zh"
locators = [{ locator = "第十五条，成本与可变现净值孰低" }]

[[references]]
author = "OpenStax"
title = "Principles of Accounting, Volume 1: Financial Accounting"
url = "https://openstax.org/books/principles-financial-accounting/pages/6-1-compare-and-contrast-merchandising-versus-service-activities-and-transactions"
lang = "en"
locators = [{ locator = "Section 6.1, Sales Returns and Allowances" }]

[[references]]
author = "Tencent Holdings Limited"
title = "二零二五年年報"
url = "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0409/2026040901232_c.pdf"
lang = "zh"
locators = [{ locator = "综合财务状况表，库存股及股份奖励计划所持股份", page = 133 }, { locator = "附注 1，注册地", page = 141 }, { locator = "附注 33，股份回购及权益变动", page = 244 }, { locator = "附注 33(e)，年末尚未注销的股份", page = 246 }]

[[references]]
author = "Constellation Energy Corporation"
title = "2025 Form 10-K"
url = "https://www.sec.gov/Archives/edgar/data/1168165/000186827526000032/ceg-20251231.htm"
lang = "en"
locators = [{ locator = "Note 7, Accounts Receivable, p. 109. Allowance for Credit Losses on Accounts Receivable and Sales of Customer Accounts Receivable" }]

[[references]]
author = "OpenStax"
title = "Principles of Accounting, Volume 1: Financial Accounting"
url = "https://openstax.org/books/principles-financial-accounting/pages/9-2-account-for-uncollectible-accounts-using-the-balance-sheet-and-income-statement-approaches"
lang = "en"
locators = [{ locator = "Section 9.2, Allowance for Doubtful Accounts" }]
+++

# 备抵账户

一家企业有两台设备，账面价值都是 70 万元。只看这个数，能知道每台设备原来花了多少钱，已经提了多少[[depreciation-amortization|折旧]]吗？

## 定义

**原价和累计折旧.**

这家企业采用成本模式，两台设备都没有发生减值。下面是会计从账上查到的数字，单位为万元。

$$
\begin{array}{lrrr}
& \text{原价}&\text{累计折旧}&\text{账面价值}\\
\hline
\text{甲}&100&30&70\\
\text{乙}&80&10&70
\end{array}
$$

在这家企业的[[chart-of-accounts|会计科目表]]里，“固定资产”和“累计折旧”分列。每提一次折旧，会计就把折旧额记入“累计折旧”的贷方。这样，“固定资产”账户里仍可查到设备的原价，扣除累计折旧就能算出表中的账面价值。

“累计折旧”是“固定资产”的**备抵账户**。企业用备抵账户单独记录从一个或一组账户余额中扣减的金额。备抵账户和被抵减账户的正常余额方向相反。比如“固定资产”通常有[[double-entry-bookkeeping|借方余额]]，“累计折旧”通常有贷方余额。

## 例子

**从计提坏账准备到核销.**

“坏账准备”也是一个备抵账户。供应商预计有些货款收不回来时，把预期信用损失记入坏账准备，客户欠款的账面余额仍然保留。对按摊余成本计量的[[accounts-receivable|应收账款]]，[[balance-sheet|资产负债表]]上列示的是扣除相关坏账准备后的净额。

上年末，一家供应商有一笔 80 万港元的应收账款，已计提坏账准备 8 万港元。

今年，欠款的客户进入破产清算。根据管理人提供的财产估值和债权清单，即使把财产全部变现，也不够清偿排在供应商之前的债权。供应商又没有其他担保，已不能合理预期收回任何款项。这笔欠款要全额核销，今年还要确认多少损失？

![单位为万港元。应收账款原余额为 80，已有准备 8，账面价值为 72。补提 72 后账面价值降为零。核销 80 时，应收账款与准备余额同时归零。](#fig-1)
*从上到下依次为补提准备前、补提后和核销后的余额，单位为万港元。箭头标出这一步没有变化的余额。*

供应商上年已确认损失 8 万港元，今年只需补提 72 万港元。至此，这笔应收账款的账面价值已经降到零。接下来核销整笔欠款时，应收账款和坏账准备同时减少，利润不再下降，也没有现金收付。

## 性质

**核销前后的准备比例.**

再看供应商的其他客户。假设他们合计欠款 120 万港元，相关坏账准备为 12 万港元。这两项金额都没变，供应商的坏账准备占全部应收账款账面余额的比例会变吗？

图中第二行是刚补足准备时的余额，第三行是核销后的余额。把其他客户的准备和欠款分别加进来，就能比较核销前后的比例。式中金额以万港元计。

$$
\begin{aligned}
\text{核销前}\quad &\frac{80+12}{80+120}=46\%,\\
\text{核销后}\quad &\frac{12}{120}=10\%.
\end{aligned}
$$

被核销的这笔应收账款已全额计提坏账准备，核销时分子和分母各减少 80 万港元。即使其他客户的偿付能力没有任何变化，比例也会下降。

## 关联

**从附注查准备余额的变动.**

上例只考察了一笔核销。要解释准备余额一年来的变化，还得看当年计提了多少准备，有没有别的交易让应收账款余额发生变化。

下表根据 Constellation Energy（`CEG`）2025 年 Form 10-K 附注 7 编制，列出客户应收账款损失准备的变动，单位为 M 美元。

$$
\begin{array}{lrr}
 & 2024 & 2025\\
\hline
\text{期初余额} &56&190\\
\text{当期计提} &+17&+47\\
\text{净核销影响} &-21&-79\\
\text{融资协议修订影响} &+138&0\\
\hline
\text{期末余额} &190&158
\end{array}
$$

2025 年，净核销额超过当期计提额，准备余额随之减少。2024 年的净核销额也超过了计提额，准备余额怎么反而增加了？

当年 12 月底，`CEG` 修订了应收账款融资协议。买方按约定把此前受让但尚未结清的应收账款转回给了 `CEG` 旗下的公司。随着这些款项重新入账，损失准备增加了 1.38 亿美元。

判断[[earnings-quality|盈利质量]]时，先从附注里分清准备变动的原因。至于剩下的欠款是否已提足准备，还要看账龄、逾期情况和期后实际收回的金额。

## 补充

### 备抵账户也会有借方余额吗

坏账准备和[[inventory|存货]]跌价准备跟累计折旧一样，都抵减资产，通常有贷方余额。销售收入增加记贷方，如果企业另设“销售退回与折让”账户来抵减销售收入，退回与折让就记在借方。

### 从腾讯年报能查到哪些抵减项

Tencent Holdings（`0700.HK`）在开曼群岛注册。公司在 2025 年末的综合财务状况表中把库存股和股份奖励计划所持股份分开列示，两项分别抵减权益 34.50 亿元和 71.24 亿元人民币。年报附注 33(e) 说明，年末已[[share-repurchase|回购]]但尚未注销的那批库存股在 2026 年 1 月注销。仅凭这两行报表，还不能确定公司内部怎样设置账户。

### 何时核销，核销后还能否追偿

这家供应商执行中国企业会计准则，赊销合同不含重大融资成分。《企业会计准则第 22 号》第四十三条要求企业直接减记已不能合理预期收回的部分。本例中，供应商根据财产估值和债权清单判断整笔货款都收不回来，就应当核销全额，无须等到破产程序终结。《国际财务报告准则第 9 号》（IFRS 9）第 5.4.4 段采用相同的判断依据。

会计上核销了这笔应收账款，供应商仍可能依法追偿。《企业会计准则第 37 号》第八十四条规定，当期已直接减记的金融资产如果仍受执行活动影响，企业还应披露尚未结算的合同金额。

### 补提与核销的两笔分录

按图中两步分别编制[[journal-entry|分录]]，金额以万港元计。

$$
\begin{array}{lrr}
\text{补提}&\text{借方}&\text{贷方}\\
\hline
\text{信用减值损失}&72&\\
\text{坏账准备}&&72
\end{array}
$$

$$
\begin{array}{lrr}
\text{核销}&\text{借方}&\text{贷方}\\
\hline
\text{坏账准备}&80&\\
\text{应收账款}&&80
\end{array}
$$

### 如果还能收回一部分

如果按清偿顺序，供应商预计能分到 20 万港元，其余款项已无合理收回预期，就只核销收不回来的 60 万港元。对仍列在账上的 20 万港元，还要按预计收款的时间和金额估计信用损失。

### 以前核销的款项又收了回来

`CEG` 披露的净核销额已经扣除了此前核销、本期收回的款项。核对期末余额时，如果再把收回额加一次，就会把损失准备算多。

# contra account

A company owns two machines, each with a carrying amount of RMB 700,000. Can you tell from that figure what each machine originally cost or how much [[depreciation-amortization|depreciation]] the company has recorded?

## Definition

**Cost and accumulated depreciation.**

The company uses the cost model and neither machine has been impaired. Here are the original costs, depreciation to date and carrying amounts, in thousands of yuan.

$$
\begin{array}{lrrr}
&\text{Cost}&\text{Depreciation}&\text{Net}\\
\hline
\text{A}&1{,}000&300&700\\
\text{B}&800&100&700
\end{array}
$$

The company lists equipment and accumulated depreciation separately in its [[chart-of-accounts|chart of accounts]]. Each time it records depreciation, it credits accumulated depreciation. The equipment account still shows the original cost. Deducting accumulated depreciation gives the carrying amount of each machine in the table.

Accumulated depreciation is a **contra account**. A contra account records a deduction from the balance of a related account or group of accounts. Its normal balance is opposite to that of the account it reduces. Equipment normally has a debit balance and accumulated depreciation a [[double-entry-bookkeeping|credit balance]].

## Examples

**From an allowance to a write-off.**

A loss allowance serves a similar purpose. A supplier can recognize expected credit losses while keeping a record of the full amount a customer owes. For [[accounts-receivable|trade receivables]] measured at amortized cost, the [[balance-sheet|balance sheet]] shows the amount net of that allowance.

Last year the supplier recorded an allowance of HKD 80,000 against a year-end receivable of HKD 800,000. This year the customer enters liquidation. The liquidator’s valuations and list of claims show that even selling all the assets would leave senior creditors short. The supplier ranks behind them and has no other security or guarantee. With no reasonable prospect of recovery, how much more of a loss does it need to recognize this year?

![The receivable starts at HKD 800,000 with an allowance of HKD 80,000. Adding HKD 720,000 to the allowance brings the net amount to zero. The write-off then clears both balances.](#fig-1)
*The rows show the balances before the increase in the allowance, after the increase and after the write-off, in thousands of Hong Kong dollars. Each arrow marks the balance that stays unchanged in that step.*

The supplier recognized HKD 80,000 of the loss last year. This year it recognizes the remaining HKD 720,000, bringing the carrying amount to zero. Writing off the debt then clears both the receivable and the allowance. No cash changes hands and there is no further charge to profit.

## Properties

**The allowance as a share of gross receivables.**

Suppose the supplier’s other customers owe HKD 1.2 million, with a loss allowance of HKD 120,000. If both amounts stay the same, can the write-off still change the ratio of the total allowance to gross receivables?

The last two rows of the diagram show the balances just before and after the write-off. Adding the other customers’ balances to each row gives the following percentages. Amounts are in thousands of Hong Kong dollars.

$$
\begin{aligned}
\text{Before}\quad &\frac{800+120}{800+1{,}200}=46\%,\\
\text{After}\quad &\frac{120}{1{,}200}=10\%.
\end{aligned}
$$

The supplier had already provided for the debt in full. The write-off reduces both the numerator and the denominator by HKD 800,000. The percentage falls even though the other customers are no better able to pay.

## Connections

**Explaining a change in the allowance.**

The calculation isolates one write-off. To explain the change in the allowance over a year, we also need to account for new losses and any transactions that brought receivables onto the balance sheet.

Constellation Energy (`CEG`) reconciles the allowance on customer receivables in Note 7 to its 2025 Form 10-K. The figures below are in millions of US dollars.

$$
\begin{array}{lrr}
 & 2024 & 2025\\
\hline
\text{Opening balance} &56&190\\
\text{Provision} &+17&+47\\
\text{Net write-offs} &-21&-79\\
\text{Facility amendment} &+138&0\\
\hline
\text{Closing balance} &190&158
\end{array}
$$

In 2025 net write-offs exceeded the provision for the year, and the allowance fell. Net write-offs also exceeded the provision in 2024. Why did the allowance rise that year?

On December 31, 2024, `CEG` amended its receivables financing agreement. The purchasers assigned the outstanding receivables back to a `CEG` subsidiary. Bringing those receivables back onto the balance sheet added USD 138 million to the allowance.

When assessing [[earnings-quality|earnings quality]], use the notes to identify what changed the allowance. To judge whether it covers the expected losses on the remaining balances, examine their age, how much is overdue and what the company collected after year-end.

## Supplements

### When a contra account carries a debit balance

Loss allowances on receivables and allowances for [[inventory|inventory]] write-downs reduce assets and normally carry credit balances, just like accumulated depreciation. Sales revenue normally has a credit balance. A separate account for sales returns and allowances therefore normally carries a debit balance.

### What Tencent deducts from equity

Tencent Holdings (`0700.HK`), incorporated in the Cayman Islands, reported separate deductions of RMB 3.450 billion for treasury shares and RMB 7.124 billion for shares held for award schemes at the end of 2025. Some of the shares Tencent had [[share-repurchase|repurchased]] were still held in treasury at year-end. Note 33(e) states that Tencent cancelled them in January 2026. The financial statements alone do not tell us how Tencent organized its ledger accounts.

### Write-offs and further collection efforts

The supplier follows China’s Accounting Standards for Business Enterprises. The sale has no significant financing component. Article 43 of Chinese Accounting Standard (CAS) 22 requires the supplier to reduce the gross balance directly by the amount it no longer reasonably expects to collect. Here the liquidator’s evidence supports writing off the entire balance before the proceedings end. Paragraph 5.4.4 of International Financial Reporting Standard 9 (IFRS 9) uses the same test.

The supplier may still pursue the debt after the write-off. For financial assets written off during the period that remain subject to enforcement, Article 84 of CAS 37 requires disclosure of the contractual amount still outstanding.

### Entries for the additional loss and the write-off

These two [[journal-entry|journal entries]] show the steps in the diagram. Amounts are in thousands of Hong Kong dollars.

$$
\begin{array}{lrr}
\text{Provision}&\text{Debit}&\text{Credit}\\
\hline
\text{Impairment loss}&720&\\
\text{Loss allowance}&&720
\end{array}
$$

$$
\begin{array}{lrr}
\text{Write-off}&\text{Debit}&\text{Credit}\\
\hline
\text{Loss allowance}&800&\\
\text{Trade receivables}&&800
\end{array}
$$

### A partial write-off

Suppose the supplier expects to receive HKD 200,000 in the liquidation and has no reasonable prospect of recovering more. It writes off only the remaining HKD 600,000. In estimating credit losses on the HKD 200,000 still on its books, the supplier considers both the amount and timing of the expected proceeds.

### Recoveries after a write-off

The net write-offs reported by `CEG` already reflect any recoveries on accounts it wrote off earlier. Adding the recoveries again would overstate the closing allowance.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[>=Stealth,every node/.style={font=\small},flow/.style={->,line width=.7pt,black!65}]
\definecolor{sea}{HTML}{176455}
\definecolor{rust}{HTML}{92351D}
\node at (0,0) {\textbf{账面余额}};
\node at (2.8,0) {\textbf{坏账准备}};
\node at (5.6,0) {\textbf{账面价值}};
\foreach \r/\a/\b/\c in {0/80/8/72,1/80/80/0,2/0/0/0}{
  \path[draw=black!25,fill=black!3,rounded corners=3pt] (-1.25,{-0.4-1.8*\r}) rectangle (6.85,{-1.12-1.8*\r});
  \node at (0,{-0.76-1.8*\r}) {$\a$};
  \node at (1.4,{-0.76-1.8*\r}) {$-$};
  \node[text=rust] at (2.8,{-0.76-1.8*\r}) {$\b$};
  \node at (4.2,{-0.76-1.8*\r}) {$=$};
  \node[text=sea] at (5.6,{-0.76-1.8*\r}) {$\mathbf{\c}$};
}
\draw[flow] (0,-1.2) -- (0,-2.12);
\node[text=rust] at (2.8,-1.66) {补提准备 $72$};
\node[text=sea] at (5.6,-1.66) {确认损失 $72$};
\draw[flow] (5.6,-3) -- (5.6,-3.92);
\node at (0,-3.46) {核销 $80$};
\node[text=rust] at (2.8,-3.46) {冲减准备 $80$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[>=Stealth,every node/.style={font=\small},flow/.style={->,line width=.7pt,black!65}]
\definecolor{sea}{HTML}{176455}
\definecolor{rust}{HTML}{92351D}
\node at (0,0) {\textbf{Gross balance}};
\node at (2.8,0) {\textbf{Allowance}};
\node at (5.6,0) {\textbf{Net amount}};
\foreach \r/\a/\b/\c in {0/800/80/720,1/800/800/0,2/0/0/0}{
  \path[draw=black!25,fill=black!3,rounded corners=3pt] (-1.25,{-0.4-1.8*\r}) rectangle (6.85,{-1.12-1.8*\r});
  \node at (0,{-0.76-1.8*\r}) {$\a$};
  \node at (1.4,{-0.76-1.8*\r}) {$-$};
  \node[text=rust] at (2.8,{-0.76-1.8*\r}) {$\b$};
  \node at (4.2,{-0.76-1.8*\r}) {$=$};
  \node[text=sea] at (5.6,{-0.76-1.8*\r}) {$\mathbf{\c}$};
}
\draw[flow] (0,-1.2) -- (0,-2.12);
\node[text=rust] at (2.8,-1.66) {Add $720$};
\node[text=sea] at (5.6,-1.66) {Loss of $720$};
\draw[flow] (5.6,-3) -- (5.6,-3.92);
\node at (0,-3.46) {Write off $800$};
\node[text=rust] at (2.8,-3.46) {Use $800$};
\end{tikzpicture}
```
