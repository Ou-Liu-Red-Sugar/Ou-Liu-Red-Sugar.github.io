+++
order = 10
catalog_order = 493
related = ["share-repurchase", "roic", "free-cash-flow", "reinvestment-rate", "stock-based-compensation", "goodwill-and-impairment", "valuation-multiples-and-implied-expectations"]
keywords = ["回购与分红", "并购资本配置", "每股内在价值"]
passages = [
  { url = "/zh/notebook/capital-allocation-incentives-per-share/#nb-e07-allocation-incentives", order = 154 },
  { url = "/zh/notebook/shareholder-returns-buybacks-issuance/#nb-s02-buybacks", order = 286 },
  { url = "/fieldnotes/register/#VEEV", order = 361 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/shareholder-returns-buybacks-issuance/"
zh = "NB-S02 · 股东回报：分红、回购与增发"
en = "NB-S02 · Dividends, Buybacks and Issuance"

[[sources]]
collection = "notebook"
url = "/zh/notebook/capital-allocation-incentives-per-share/"
zh = "NB-E07 · 资本配置、激励与每股结果"
en = "NB-E07 · Capital Allocation and Per-Share Outcomes"

[[references]]
author = "AutoZone, Inc."
title = "2025 Annual Report"
url = "https://www.sec.gov/Archives/edgar/data/866787/000110465925103219/azo-20250830xars.pdf"
lang = "en"
locators = [
  { page = 142, locator = "Consolidated Statements of Cash Flows" },
]

[[references]]
author = "AutoZone, Inc."
title = "2025 Form 10-K"
url = "https://www.sec.gov/Archives/edgar/data/866787/000110465925102611/azo-20250830x10k.htm"
lang = "en"
locators = [
  { locator = "Item 7 · Repurchases and non-GAAP reconciliation" },
]

[[references]]
author = "CFA Institute"
title = "Capital Investments and Capital Allocation"
url = "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/capital-investments-and-capital-allocation"
lang = "en"
locators = [
  { locator = "Overview" },
]

[[references]]
author = "Warren Buffett"
title = "An Owner’s Manual"
url = "https://www.berkshirehathaway.com/ownman.pdf"
lang = "en"
locators = [
  { page = 3, locator = "Principle 9" },
]

[[references]]
author = "Berkshire Hathaway Inc."
title = "2009 Annual Letter"
url = "https://www.berkshirehathaway.com/letters/2009ltr.pdf"
lang = "en"
locators = [
  { page = 1, locator = "Berkshire’s Corporate Performance vs. the S&P 500" },
]
+++

# 资本配置

一家汽配连锁企业有一笔可动用的现金。拿去开新店，今后可能多赚一份利润。拿去回购股份，公司的现金少了，流通在外的股数也少了。对打算继续持有股票的股东来说，哪种用法能让手里的每一股更值钱？这是管理层做**资本配置**时要回答的问题。

## 定义

**资本配置**指企业在现有资金和融资能力的约束下，决定拿多少钱投资或还债，保留多少现金，又通过分红或回购向股东分配多少钱。

企业可以投资自己的业务，也可以收购其他企业。即使收购方用增发的股票支付全部对价，不直接付出现金，原有股东的持股比例也会下降。

## 例子

**回购资金.** 要查一家公司为[[share-repurchase|回购股份]]付了多少现金，可以看现金流量表。以汽配零售商 AutoZone（`AZO`）为例，每个财年的[[operating-cash-flow|经营活动现金流量净额]]（OCF）扣除[[capex-maintenance-vs-growth|资本开支]]（CapEx）后，够不够支付当年的回购款？

记 `AZO` 合并现金流量表中购入库存股的现金支出为 $B$。本文按下式计算[[free-cash-flow|自由现金流]]（FCF），用来与 $B$ 比较。
$$
\mathrm{FCF}=\mathrm{OCF}-\mathrm{CapEx}.
$$

![按 2023、2024、2025 财年排列，每年对照自由现金流和回购款，金额为 M 美元。两数依次为 2144.1 和 3699.6、1931.4 和 3140.9、1790.1 和 1578.2。](#fig-1)
*AZO 各财年的自由现金流（FCF）与回购支出（$B$），单位为 M 美元，图中金额四舍五入到小数点后一位。2024 财年有 53 周，其余两个财年各 52 周。*

前两个财年，回购款都超过了当年的自由现金流。`AZO` 在 2025 财年年报中说明，三年的回购资金主要来自经营现金流，以及 2023 和 2024 财年增加的借款。单看现金流量表，无法把某一笔借款对应到某一次回购。

到了 2025 财年，扣掉回购款后，自由现金流还剩约 2.12 亿美元。为什么年末的现金及现金等价物反倒比年初少了？

记现金及现金等价物余额为 $C$，年末比年初的增减额为 $\Delta C$。从发债所得中扣除偿还的债务本金，再加上商业票据融资净额，得到净借款 $L$。其余投资和筹资活动的现金流量包括售股所得、偿还融资租赁本金等。这些收支的净额加上汇率变动的影响，合计记为 $X$。

以下金额以 M 美元计，按年报原数计算。
$$
\begin{aligned}
\mathrm{FCF}-B
&=3117.337-1327.257\\
&\quad-1578.186\\
&=211.894,\\
L&=500-900+168.6\\
&=-231.4,\\
X&=-6.863,\\
\Delta C&=(\mathrm{FCF}-B)+L+X\\
&=-26.369.
\end{aligned}
$$
扣除新借入的资金后，`AZO` 当年偿还的本金仍超过了回购后的结余。公司在 10-K 第 7 项另行披露的“回购和债务变动前现金流”还计入了 $X$，当年为 $\mathrm{FCF}+X=1783.217$ M 美元。

**持股比例.** 回购支出告诉我们公司付了多少钱。要知道一股股票占公司的份额变了多少，还得看公司回购了多少股，同期又发行了多少股。

另设一家公司年初有 1 亿股流通在外，年内回购 500 万股，又因[[stock-based-compensation|股份支付]]新发 500 万股。没有其他股数变动，年末仍有 1 亿股流通在外。一直持有 100 万股的股东，持股比例仍是 $1\%$。

## 性质

**回购价格.** 现在假设只有回购会改变股数。流通在外的股数减少，每一股占公司的份额就会增大。可是公司手里的现金也少了。回购价要低到什么程度，留下来的每一股才会更值钱？

设公司有 $N$ 股流通在外。若保留超额现金 $B$，每股内在价值为 $V$。这里假设每元超额现金值一元，$V$ 中还没有计入开新店能增加的价值。

公司若用这笔钱按每股 $P>0$ 回购，就能买回 $B/P$ 股。设 $0<B<NP$，回购不改变业务价值和负债，忽略税费。回购后普通股权益价值减少 $B$，剩余每股的内在价值为
$$
V_{\mathrm{post}}=\frac{NV-B}{N-B/P}.
$$
与保留现金相比，每股内在价值的变动为
$$
V_{\mathrm{post}}-V=\frac{B(V-P)}{NP-B}.
$$
当 $P<V$ 时，留下来的每一股都更值钱。按内在价值回购，每股价值不变。若 $P>V$，每股价值反而会下降。

**开店和收购.** 假如开头的汽配商用这笔钱回购后就无力开店，两者该怎么选？即使回购价低于 $V$，也要看开店能给每股增加多少价值。

设开店也正好用掉这笔现金 $B$，无须借款或增发股份，股数仍为 $N$。把新店未来的增量现金流按项目的[[hurdle-rate|最低要求回报率]]折现，扣除初始投入 $B$，得到新店的净现值 $J$。仍以保留现金为基准，开店带来的每股增值为 $J/N$。把它与回购带来的每股增值 $V_{\mathrm{post}}-V$ 相比，就能判断哪种用法对继续持股的股东更有利。

即使新店预计能赚到高于资金成本的[[roic|投入资本回报率]]，也要比较其他用途。提前还款可以减少利息支出，但会减少应付淡季周转的现金。

如果管理层奖金取决于营业收入，收购同行有可能增加奖金，却未必增加每股价值。事后可以用收购业务实际带来的现金流核对原先的预期，并查阅[[goodwill-and-impairment|商誉减值]]说明。

## 关联

企业把利润留在公司里，长远看给股东增加了多少价值？Berkshire Hathaway（`BRK.A`、`BRK.B`）最初在《股东手册》第 9 条提出一项检验。每年回看过去五年，公司每留存 1 美元利润，是否为股东增加了至少 1 美元市值？

Warren Buffett 后来指出，即使账面价值增长，[[price-book-ratio|市净率]]下降也可能让公司通不过这项检验。他把检验改成了两个问题。五年间，每股账面价值的增幅有没有超过标普 500 指数含股息的回报率？这段时间里，股价是否始终高于每股账面价值？

要判断开店等具体决策是否增加了每股内在价值，还得看这些投资带来的现金流和同期的股数变化。

# capital allocation

An auto parts retailer has cash to invest. A new store could bring in more profit. A share buyback would leave the company with less cash and fewer shares outstanding. For a shareholder who plans to hold on to the stock, which use of the cash would make each share worth more? This is a **capital allocation** decision.

## Definition

**Capital allocation** is the process of deciding how much of a company’s available cash and financing to devote to investment, debt repayment, cash reserves and distributions to shareholders through dividends or buybacks.

A company can invest in its own operations or acquire another business. Even when it pays entirely in newly issued shares, existing shareholders give up part of their ownership.

## Examples

**Funding a buyback.** The cash flow statement records how much a company spent on [[share-repurchase|share repurchases]]. Consider the auto parts retailer AutoZone (`AZO`). Did each year’s [[operating-cash-flow|operating cash flow]] (OCF) cover that year’s repurchases after [[capex-maintenance-vs-growth|capital expenditures]] (CapEx)?

Let $B$ denote the amount `AZO` paid for treasury stock as shown on its consolidated statement of cash flows. For this comparison, we calculate [[free-cash-flow|free cash flow]] (FCF) as
$$
\mathrm{FCF}=\mathrm{OCF}-\mathrm{CapEx}.
$$

![Free cash flow and buybacks in millions of dollars were 2,144.1 and 3,699.6 in fiscal 2023, 1,931.4 and 3,140.9 in fiscal 2024, and 1,790.1 and 1,578.2 in fiscal 2025.](#fig-1)
*AZO’s free cash flow (FCF) and buyback spending ($B$) by fiscal year, in millions of dollars rounded to one decimal place. Fiscal 2024 had 53 weeks. The other two years had 52 each.*

Repurchases exceeded free cash flow in the first two years. In its fiscal 2025 annual report, `AZO` says it funded the three years of repurchases primarily with operating cash flow and additional borrowing in fiscal 2023 and 2024. The cash flow statement alone cannot link a particular loan to a specific repurchase.

In fiscal 2025, free cash flow exceeded repurchases by about USD 212 million. Why did cash and cash equivalents end the year below their opening balance?

Let $C$ be the balance of cash and cash equivalents and $\Delta C$ the change from the start to the end of the fiscal year. Net borrowing $L$ equals proceeds from bond issues less principal repayments, plus net proceeds from commercial paper. The term $X$ combines the remaining investing and financing cash flows, such as proceeds from issuing stock and principal payments on finance leases, with the effect of exchange rate changes on cash.

Using the amounts reported in the statement, in millions of dollars, we get
$$
\begin{aligned}
\mathrm{FCF}-B
&=3117.337-1327.257\\
&\quad-1578.186\\
&=211.894,\\
L&=500-900+168.6\\
&=-231.4,\\
X&=-6.863,\\
\Delta C&=(\mathrm{FCF}-B)+L+X\\
&=-26.369.
\end{aligned}
$$
Net debt repayments alone exceeded the cash left after repurchases. In Item 7 of its Form 10-K, `AZO` also reports “Cash Flow Before Share Repurchases and Changes in Debt.” That measure includes $X$. For fiscal 2025 it came to $\mathrm{FCF}+X=1783.217$ million dollars.

**Ownership.** Repurchase spending tells us how much the company paid. To see how much of the company each share now represents, we need to know both how many shares the company bought back and how many it issued over the same period.

Take a hypothetical company with 100 million shares outstanding at the start of the year. It buys back 5 million and issues another 5 million for [[stock-based-compensation|stock-based compensation]]. With no other changes, it ends the year with 100 million shares outstanding. A shareholder who held 1 million shares throughout still owns $1\%$.

## Properties

**Repurchase price.** Suppose a buyback is the only change in shares outstanding. Each remaining share represents a larger stake, but the company also holds less cash. How low must the repurchase price be for the remaining shares to gain value?

Suppose the company has $N$ shares outstanding. If it keeps its surplus cash $B$, each share has an intrinsic value of $V$. This baseline values each dollar of surplus cash at a dollar and excludes any value the proposed store might add.

At a price of $P>0$ per share, the company can use $B$ to repurchase $B/P$ shares. Assume $0<B<NP$, hold the value of operations and liabilities constant, and ignore taxes and transaction costs. The value of common equity falls by $B$, leaving intrinsic value per share of
$$
V_{\mathrm{post}}=\frac{NV-B}{N-B/P}.
$$
Compared with keeping the cash, the change in value per share is
$$
V_{\mathrm{post}}-V=\frac{B(V-P)}{NP-B}.
$$
Buying shares below $V$ raises the value of each remaining share. Buying at $V$ leaves it unchanged, and buying above $V$ reduces it.

**New stores and acquisitions.** Suppose the auto parts retailer can either open a store or repurchase shares. Even if the retailer can repurchase shares below $V$, the new store might add more value per share.

Assume the store requires the same cash outlay $B$ and no additional borrowing or share issuance. Discount the store’s incremental cash flows at the project’s [[hurdle-rate|hurdle rate]] and subtract $B$ to obtain the project’s net present value $J$. Relative to keeping the cash, opening the store adds $J/N$ per share. Continuing shareholders can compare that gain with $V_{\mathrm{post}}-V$ from the repurchase.

Even a store with an expected [[roic|return on invested capital]] above the cost of capital competes with other uses of the money. Repaying debt early can save interest but leaves less cash for working capital in the slow season.

If executives earn bonuses based on revenue, acquiring a competitor may boost their pay without increasing value per share. Compare subsequent cash flows from the acquired business with the original forecasts and check any [[goodwill-and-impairment|goodwill impairment]] disclosures.

## Connections

How much value do retained earnings create for shareholders? In Principle 9 of its Owner’s Manual, Berkshire Hathaway (`BRK.A`, `BRK.B`) originally asked whether each dollar retained had added at least one dollar in market value over rolling five-year periods.

Warren Buffett later pointed out that a decline in the [[price-book-ratio|price-to-book ratio]] could cause Berkshire to fail the test even as book value grew. He revised the test to ask whether the five-year percentage increase in book value per share exceeded the total return on the S&P 500 and whether the stock consistently traded above book value per share.

To judge whether opening a particular store raised intrinsic value per share, we still need to examine the store’s incremental cash flows and changes in shares outstanding.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[x=0.00172cm,y=1cm, every node/.style={font=\small}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \foreach \year/\y/\a/\b/\atxt/\btxt in {
    2023/3.6/2144.131/3699.552/{2{,}144.1}/{3{,}699.6},
    2024/1.8/1931.420/3140.917/{1{,}931.4}/{3{,}140.9},
    2025/0/1790.080/1578.186/{1{,}790.1}/{1{,}578.2}}{
    \node[anchor=east] at (-910,\y) {$\year$};
    \node[anchor=east,text=sea] at (-25,\y+0.32) {$\mathrm{FCF}$};
    \node[anchor=east,text=rust] at (-25,\y-0.32) {$B$};
    \fill[sea] (0,\y+0.1) rectangle (\a,\y+0.54);
    \fill[rust] (0,\y-0.54) rectangle (\b,\y-0.1);
    \node[anchor=west,text=sea] at (\a,\y+0.32) {$\atxt$};
    \node[anchor=west,text=rust] at (\b,\y-0.32) {$\btxt$};
  }
  \draw[black!48] (0,-0.6)--(0,4.2);
\end{tikzpicture}
```
