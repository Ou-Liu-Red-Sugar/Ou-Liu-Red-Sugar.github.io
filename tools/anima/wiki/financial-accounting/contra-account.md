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
locators = [{ locator = "第四十三、四十六、六十三条，减记与预期信用损失", page = 21 }]

[[references]]
author = "财政部"
title = "企业会计准则第 37 号——金融工具列报"
url = "https://kjs.mof.gov.cn/zhengcefabu/201705/P020170515341845764026.pdf"
lang = "zh"
locators = [{ locator = "第八十三、八十四条，损失准备调节与减记后的执行活动", page = 37 }]

[[references]]
author = "European Commission"
title = "IFRS 9, Financial Instruments, as adopted in Regulation (EU) 2016/2067"
url = "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32016R2067"
lang = "en"
locators = [{ locator = "Paragraphs 5.4.4 and B5.4.9, write-offs" }]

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
locators = [{ locator = "综合财务状况表及附注 1、33，尤其是 33(e)", page = 133 }]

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

一台设备原价 100 万元，已计提折旧 30 万元。另一台设备原价 80 万元，只提了 10 万元折旧。两台设备都没有发生减值，按成本计量，账面价值同为 70 万元。

只看账面价值，分不清哪台设备已经计提了更多折旧。企业在“固定资产”账户保留设备原价，另设“累计折旧”账户记录已提折旧额，就能分别查到这两个数。“累计折旧”就是“固定资产”的**备抵账户**。

## 定义

**备抵账户**单独记录从某一账户或一组账户的余额中扣减的金额。它的正常余额方向与所抵减的账户相反。

例如，按摊余成本计量的[[accounts-receivable|应收账款]]通常有借方余额 $G$，相应的坏账准备通常有贷方余额 $C$。应收账款的账面价值 $N$ 为

$$
N=G-C.
$$

## 例子

**坏账准备与核销.** 一家执行中国企业会计准则的供应商，上年末有一笔 80 万港元的应收账款，已计提坏账准备 8 万港元。今年，客户进入破产清算程序。根据管理人提供的财产清单，即使把财产全部变现，也不够偿还优先受偿的债权人。供应商的受偿顺序排在后面，又没有其他担保，预计一分钱也收不回来。

《企业会计准则第 22 号》第四十三条要求企业直接减记不再合理预期能收回的部分。按这一规定，企业现在就要核销这笔应收账款，无须等到破产程序终结。《国际财务报告准则第 9 号》（IFRS 9）第 5.4.4 段也以收回预期为依据。

本例把当天的账务处理分成两笔。

1. 补提坏账准备，借记信用减值损失，贷记坏账准备。
2. 核销应收账款，借记坏账准备，贷记应收账款。

![单位为万港元。应收账款原余额为 80，已有准备 8，账面价值为 72。补提 72 后账面价值降为零。核销 80 时，应收账款与准备余额同时归零。](#fig-1)
*每行是同一笔货款在该步的余额，单位为万港元。箭头所在的一列在这一步保持不变。*

以前期间已经确认了 8 万港元的损失，本期只需确认剩下的 72 万港元。核销时账面价值已经为零，这一步既不再减少利润，也不产生现金流。

企业在会计上终止确认这笔应收账款后，仍可能依法追偿。《企业会计准则第 37 号》第八十四条规定，当期已直接减记的金融资产如仍受执行活动影响，企业还应披露尚未结算的合同金额。

**其他抵减项目.** 存货跌价准备通常有贷方余额，用来抵减存货成本。若企业另设“销售退回与折让”账户来抵减销售收入，该账户通常有借方余额。

权益也有抵减项目。例如，在开曼群岛注册的 Tencent Holdings（`0700.HK`）将库存股和股份奖励计划所持股份分开列示。按 2025 年末合并财务状况表，这两项分别抵减权益 34.50 亿元和 71.24 亿元人民币。附注 33(e) 说明，年末那批已回购、尚待注销的库存股于次年 1 月注销。

## 性质

**损失准备的变动.** 期末准备比期初少，企业当期仍可能计提了减值损失。Constellation Energy（`CEG`）2025 年 Form 10-K 附注 7 列出了客户应收账款的损失准备变动。下表按该附注的项目核对两年的余额，单位为 M 美元。

$$
\begin{array}{lrr}
 & 2024 & 2025\\
\hline
\text{期初余额} &56&190\\
\text{当期计提} &+17&+47\\
\text{净核销额} &-21&-79\\
\text{融资协议修订影响} &+138&0\\
\hline
\text{期末余额} &190&158
\end{array}
$$

2025 年的净核销额超过当期计提额，准备余额随之下降。收回已核销款项的影响已计入净核销额，再加一次就与期末余额对不上了。

上年准备余额大增，原因又不同。2024 年底，CEG 修订应收账款融资协议，此前出售而尚未结清的应收款转回公司。随这批应收款一同入账的准备，远多于当年的计提额。

## 关联

核销还可能改变坏账准备占应收账款账面余额的比例。假设除了图中那笔货款，这家供应商还有 120 万港元应收账款，相应的坏账准备为 12 万港元。把这部分应收账款和准备加到图中最后两行，就能比较核销前后的比例。下式金额以万港元计。

$$
\begin{aligned}
\text{核销前}\quad &\frac{80+12}{80+120}=46\%,\\
\text{核销后}\quad &\frac{12}{120}=10\%.
\end{aligned}
$$

比例下降，是因为企业核销了已经全额计提准备的款项，余下客户的偿付能力并无变化。分析[[earnings-quality|盈利质量]]时，可比较剩余款项的账龄、逾期情况和期后回款，判断准备是否充足。

# contra account

One machine cost RMB 1 million and has accumulated depreciation of RMB 300,000. Another cost RMB 800,000 and has accumulated depreciation of just RMB 100,000. The company uses the cost model and neither machine has been impaired. Both have a carrying amount of RMB 700,000.

That figure alone tells us little about how much of each machine's cost the company has already allocated through depreciation. The equipment account preserves the original cost. A separate **contra account**, accumulated depreciation, records the amount allocated to date.

## Definition

A **contra account** records a deduction from the balance of a related account or group of accounts. Its normal balance is on the opposite side of the ledger.

For [[accounts-receivable|trade receivables]] measured at amortized cost, the gross balance $G$ is normally a debit and the corresponding loss allowance $C$ a credit. The carrying amount $N$ is

$$
N=G-C.
$$

## Examples

**Allowance and write-off.** A supplier applying China's Accounting Standards for Business Enterprises had a trade receivable of HKD 800,000 and a loss allowance of HKD 80,000 at the previous year-end. This year the customer enters liquidation. The liquidator's list of assets shows that even selling all the assets would leave senior creditors short. The supplier ranks behind them and has no other security or guarantee. It can no longer reasonably expect to recover anything.

Article 43 of Chinese Accounting Standard (CAS) 22 requires a direct reduction in the gross balance for the amount the supplier no longer reasonably expects to recover. The supplier must write off the receivable now, even though the liquidation is still in progress. International Financial Reporting Standard 9 (IFRS 9), paragraph 5.4.4, uses the same test.

In this example the supplier makes two entries on the same day.

1. To increase the allowance, debit impairment loss and credit the loss allowance.
2. To write off the receivable, debit the loss allowance and credit trade receivables.

![The receivable starts at HKD 800,000 with an allowance of HKD 80,000. Adding HKD 720,000 to the allowance brings the net amount to zero. The write-off then clears both balances.](#fig-1)
*Each row shows the same receivable in units of HKD 10,000. An arrow marks the balance that stays unchanged at each step.*

The supplier had already recognized HKD 80,000 of the loss in prior periods. Only the remaining HKD 720,000 affects this period's profit. By the time of the write-off, the carrying amount is zero. That entry has no further effect on profit and involves no cash flow.

The supplier may continue enforcement after derecognizing the receivable. For assets written off during the period that remain subject to enforcement, CAS 37, Article 84, requires disclosure of the outstanding contractual amount.

**Other deductions.** An allowance for inventory write-downs normally has a credit balance and reduces inventory cost. A separate sales returns and allowances account, where used, normally has a debit balance and reduces sales revenue.

Equity can also include deductions. Tencent Holdings (`0700.HK`), incorporated in the Cayman Islands, reported separate deductions of RMB 3.450 billion for treasury shares and RMB 7.124 billion for shares held for award schemes at the end of 2025. Note 33(e) explains that the shares repurchased and awaiting cancellation at year-end were cancelled the following January.

## Properties

**Changes in the loss allowance.** A falling allowance can coexist with a new impairment charge. Constellation Energy (`CEG`) reconciles the loss allowance on customer receivables in Note 7 of its 2025 Form 10-K. The figures below are in millions of US dollars.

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

In 2025 net write-offs exceeded the year's provision, reducing the balance. The write-off figure already reflects recoveries. Adding them again would overstate the closing balance.

A different event explains the large increase in 2024. At year-end CEG amended its receivables financing agreement. Receivables previously sold and still outstanding were assigned back to the company. The allowance that came back with them far exceeded that year's provision.

## Connections

A write-off can also change the allowance as a percentage of gross receivables. Suppose the supplier in the figure has other receivables of HKD 1.2 million with an allowance of HKD 120,000. Adding these balances to the last two rows of the figure gives the following ratios before and after the write-off. Amounts are again in units of HKD 10,000.

$$
\begin{aligned}
\text{Before}\quad &\frac{80+12}{80+120}=46\%,\\
\text{After}\quad &\frac{12}{120}=10\%.
\end{aligned}
$$

The ratio fell because the supplier removed a fully provided receivable. The remaining customers' ability to pay did not change. When assessing [[earnings-quality|earnings quality]], compare the age of the remaining balances, delinquency and subsequent collections to judge whether the allowance is adequate.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[>=Stealth,every node/.style={font=\small},flow/.style={->,line width=.7pt,black!65}]
\definecolor{sea}{HTML}{176455}
\definecolor{rust}{HTML}{92351D}
\node at (0,0) {\textbf{应收账款}};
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
\foreach \r/\a/\b/\c in {0/80/8/72,1/80/80/0,2/0/0/0}{
  \path[draw=black!25,fill=black!3,rounded corners=3pt] (-1.25,{-0.4-1.8*\r}) rectangle (6.85,{-1.12-1.8*\r});
  \node at (0,{-0.76-1.8*\r}) {$\a$};
  \node at (1.4,{-0.76-1.8*\r}) {$-$};
  \node[text=rust] at (2.8,{-0.76-1.8*\r}) {$\b$};
  \node at (4.2,{-0.76-1.8*\r}) {$=$};
  \node[text=sea] at (5.6,{-0.76-1.8*\r}) {$\mathbf{\c}$};
}
\draw[flow] (0,-1.2) -- (0,-2.12);
\node[text=rust] at (2.8,-1.66) {Add $72$};
\node[text=sea] at (5.6,-1.66) {Loss of $72$};
\draw[flow] (5.6,-3) -- (5.6,-3.92);
\node at (0,-3.46) {Write off $80$};
\node[text=rust] at (2.8,-3.46) {Use $80$};
\end{tikzpicture}
```
