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

一家汽配连锁企业有一笔现金，可以用来开新店，也可以用来回购股份。开店有望增加公司未来的利润。回购会减少公司的现金，也会减少发行在外的股数。对打算继续持股的股东来说，哪种用法能让手里的每一股更值钱？这是管理层做**资本配置**时要回答的问题。

## 定义

**资本配置**指企业根据可支配的资源和融资能力，决定拿多少钱投资、拿多少钱还债，保留多少现金，又通过分红或回购向股东分配多少钱。

企业可以投资自己的业务，也可以收购其他企业。假如收购方用新发行的股份支付全部收购价款，就无须为此动用现金。不过，原有股东若仍持有相同数量的股份，持股比例就会下降。

## 例子

**回购资金.** 汽配商也可以一边开店，一边[[share-repurchase|回购股份]]。以汽配零售商 AutoZone（`AZO`）为例，从当年的[[operating-cash-flow|经营活动现金流量净额]]（OCF）中扣除开店等[[capex-maintenance-vs-growth|资本开支]]（CapEx）后，剩下的钱够不够支付当年的回购款？

`AZO` 在合并现金流量表的“购入库存股”一项列示回购支出，记为 $B$。这里把资本开支和回购支出都记作正数，用来与 $B$ 比较的[[free-cash-flow|自由现金流]]（FCF）为
$$
\mathrm{FCF}=\mathrm{OCF}-\mathrm{CapEx}.
$$

![各财年的自由现金流和回购支出，单位为 M 美元。2023 财年分别为 2,144.1 和 3,699.6，2024 财年分别为 1,931.4 和 3,140.9，2025 财年分别为 1,790.1 和 1,578.2。](#fig-1)
*AZO 各财年的自由现金流（FCF）与回购支出（$B$），单位为 M 美元，图中金额四舍五入到小数点后一位。2024 财年有 53 周，其余两个财年各 52 周。*

前两个财年，回购款都超过了当年的自由现金流。`AZO` 在 2025 财年年报中说明，三年的回购资金主要来自经营现金流，以及 2023 和 2024 财年增加的借款。单看现金流量表，无法把某一笔借款对应到某一次回购。

到了 2025 财年，扣掉资本开支和回购款后，经营活动带来的现金还剩约 2.12 亿美元。既然还有结余，为什么年末的现金及现金等价物反倒比年初少了？

还要看公司当年借了多少钱，又还了多少钱。净借款 $L$ 涉及三项，依次是发债所得、偿还的债务本金和商业票据融资净额。以下按现金流量表的原数计算，金额以 M 美元计。
$$
\begin{aligned}
\mathrm{FCF}&=3117.337-1327.257\\
&=1790.080,\\
\mathrm{FCF}-B
&=1790.080-1578.186\\
&=211.894,\\
L&=500-900+168.6\\
&=-231.400.
\end{aligned}
$$
这一年，`AZO` 偿还的债务比新借的多了 231.4 M 美元。光是这笔净还款就超过了回购后的结余。

全年现金及现金等价物的变动额 $\Delta C$ 还取决于其余收支和汇率变动。记这部分的合计金额为 $X$。式中三项依次是资本开支以外的投资现金流、回购和借还款以外的筹资现金流，以及汇率变动对现金的影响。
$$
\begin{aligned}
X&=-73.173+62.767+3.543\\
&=-6.863,\\
\Delta C&=(\mathrm{FCF}-B)+L+X\\
&=211.894-231.400-6.863\\
&=-26.369.
\end{aligned}
$$
`AZO` 在 10-K 第 7 项另行披露的“回购和债务变动前现金流”比这里的自由现金流多计入了这三项。按公司的口径，2025 财年这项现金流为 $\mathrm{FCF}+X=1783.217$ M 美元。

**持股比例.** 现金流量表告诉我们公司为回购付了多少钱。要知道一股股票在公司所占的份额变了多少，还得看公司回购了多少股，同期又发行了多少股。

假设另一家公司年初有 1 亿股发行在外，年内回购 500 万股，又为支付员工报酬新发 500 万股。这笔[[stock-based-compensation|股份支付]]恰好抵销了回购对股数的影响。若无其他股数变动，年末发行在外的股份仍为 1 亿股。一直持有 100 万股的股东，年初和年末的持股比例都是 $1\%$。

## 性质

**回购价格.** 现在假设公司只回购，不增发，也没有其他股数变动。继续持股的股东所占的份额变大了，可公司手里的现金也少了。回购价要低到什么程度，留下来的每一股才会更值钱？

设一家公司有 $N$ 股发行在外，打算拿出超额现金 $B$ 回购股份。先以保留这笔现金为基准，记此时的每股内在价值为 $V$。这里假设每元超额现金值一元，$V$ 中还没有计入开新店可能增加的价值。

公司若按每股 $P>0$ 回购，就能买回 $B/P$ 股。设 $0<B<NP$，这样回购后仍有股份发行在外。假设现有业务和负债的价值不因回购而改变，忽略税费。公司付出 $B$ 后，普通股权益的总价值就减少了 $B$，每股内在价值变为
$$
V_{\mathrm{post}}=\frac{NV-B}{N-B/P}.
$$
与保留现金相比，每股内在价值的变动为
$$
V_{\mathrm{post}}-V=\frac{B(V-P)}{NP-B}.
$$
当 $P<V$ 时，留下来的每一股都更值钱。按内在价值回购，每股价值不变。若 $P>V$，每股价值反而会下降。

**回购与开店.** 回到开头假设的那家汽配商。如果公司能以低于内在价值的价格回购股份，继续持股的股东就能从中受益。把同一笔钱用来开店，能否让每股价值增加得更多？

假设这家汽配商有 100 万股发行在外，要在回购和开店之间二选一。若把 200 万元超额现金留在公司，每股内在价值为 10 元，普通股权益的总价值为 1,000 万元。按每股 8 元回购，公司可以买回 25 万股。以下金额以万元计，股数以万股计。与保留现金相比，回购带来的每股增值（元）为
$$
\begin{aligned}
V_{\mathrm{post}}-V
&=\frac{1000-200}{100-25}-10\\
&\approx 0.67.
\end{aligned}
$$
若改用这 200 万元开店，公司无须借款或增发，股数仍为 $N$。把新店未来的税后增量现金流按与项目风险相称的[[hurdle-rate|最低要求回报率]]折现，再扣除初始投入 $B$，就得到新店的净现值 $J$。假设这些现金流的现值为 280 万元，仍以保留现金为基准，开店带来的每股增值（元）为
$$
\frac{J}{N}=\frac{280-200}{100}=0.80.
$$
按这组估计，回购价虽然比每股内在价值低两成，开店仍比回购划算，每股能多增值约 0.13 元。

**其他用途.** 即使开店的净现值为正，管理层也要考虑公司还有哪些资金需求。比如，提前还款可以节省利息，却会减少可供淡季周转的现金。

换成收购同行，管理层和股东对结果的评价可能不同。假如管理层的奖金与营业收入挂钩，收购带来的收入增长可能增加奖金，却未必提高每股价值。事后可以把收购业务实际带来的现金流与原先的预测作比较，并查阅[[goodwill-and-impairment|商誉减值]]说明。

## 关联

一家新店的投资回报可以单独估算。公司多年来留存的利润，合起来又给股东增加了多少价值？Berkshire Hathaway（`BRK.A`、`BRK.B`）在《股东手册》第 9 条中介绍了最初的检验办法。每年回看过去五年，公司每留存 1 美元利润，是否为股东增加了至少 1 美元市值？

Warren Buffett 后来指出，即使每股账面价值持续增长，[[price-book-ratio|市净率]]回落也会拖累股价表现，公司就可能通不过检验。他改用两项比较来评估这五年的表现。每股账面价值的增幅有没有超过标普 500 指数含股息的回报率？在此期间，股价是否始终高于每股账面价值？

这两项比较考察的是公司整体。要判断某家新店使每股内在价值增加了多少，还得看这家店带来的增量现金流和公司同期的股数变化。

# capital allocation

An auto parts retailer can use its cash to open a store or buy back shares. A new store could increase future earnings. A buyback would leave the company with less cash and fewer shares outstanding. Which choice would add more value per share for investors who keep their stock? This is a **capital allocation** decision.

## Definition

**Capital allocation** is how a company decides how much to invest, how much debt to repay, how much cash to keep and how much to return to shareholders through dividends or buybacks. Its available resources and access to financing limit those choices.

A company can invest in its own operations or acquire another business. By paying the seller entirely in newly issued shares, the buyer can conserve cash. Existing shareholders who keep the same number of shares then own a smaller percentage of the company.

## Examples

**Funding a buyback.** A retailer can open stores and [[share-repurchase|repurchase shares]] in the same year. Consider AutoZone (`AZO`), an auto parts retailer. After [[capex-maintenance-vs-growth|capital expenditures]] (CapEx) on new stores and other investments, did each year’s [[operating-cash-flow|operating cash flow]] (OCF) cover that year’s buybacks?

On its consolidated statement of cash flows, `AZO` reports the cash spent on buybacks under “Purchase of treasury stock.” Denote this outlay by $B$ and use positive amounts for both $B$ and CapEx. For comparison with $B$, we calculate [[free-cash-flow|free cash flow]] (FCF) as
$$
\mathrm{FCF}=\mathrm{OCF}-\mathrm{CapEx}.
$$

![Free cash flow and buybacks in millions of dollars were 2,144.1 and 3,699.6 in fiscal 2023, 1,931.4 and 3,140.9 in fiscal 2024, and 1,790.1 and 1,578.2 in fiscal 2025.](#fig-1)
*AZO’s free cash flow (FCF) and buyback spending ($B$) by fiscal year, in millions of dollars rounded to one decimal place. Fiscal 2024 had 53 weeks. The other two years had 52 each.*

Repurchases exceeded free cash flow in the first two years. In its fiscal 2025 annual report, `AZO` says it funded buybacks over those three years primarily with operating cash flow and additional borrowing in fiscal 2023 and 2024. The cash flow statement alone cannot link a particular loan to a specific repurchase.

In fiscal 2025, `AZO` had about USD 212 million left from operations after capital expenditures and buybacks. Why did the balance of cash and cash equivalents fall over the year?

Consider how much `AZO` borrowed and how much it repaid. For net borrowing $L$, we include proceeds from debt issues, principal repayments and net proceeds from commercial paper. Using the reported figures in millions of dollars, we get
$$
\begin{aligned}
\mathrm{FCF}&=3117.337-1327.257\\
&=1790.080,\\
\mathrm{FCF}-B
&=1790.080-1578.186\\
&=211.894,\\
L&=500-900+168.6\\
&=-231.400.
\end{aligned}
$$
In fiscal 2025, `AZO` repaid USD 231.4 million more than it borrowed. That alone exceeded the cash left after buybacks.

Three more items affect the change in cash and cash equivalents $\Delta C$. Let $X$ be the sum of cash flows from investing activities other than CapEx, financing cash flows other than repurchases and debt transactions, and the effect of exchange rate changes on cash. In that order, the figures give
$$
\begin{aligned}
X&=-73.173+62.767+3.543\\
&=-6.863,\\
\Delta C&=(\mathrm{FCF}-B)+L+X\\
&=211.894-231.400-6.863\\
&=-26.369.
\end{aligned}
$$
In Item 7 of its Form 10-K, `AZO` also reports “Cash Flow Before Share Repurchases and Changes in Debt.” This measure includes the three items in $X$, so the fiscal 2025 figure was $\mathrm{FCF}+X=1783.217$ million dollars.

**Ownership.** The cash flow statement tells us how much a company spent on buybacks. What fraction of the company does one share represent after the buybacks? That depends on how many shares the company repurchased and how many it issued over the same period.

Take a hypothetical company with 100 million shares outstanding at the start of the year. It buys back 5 million and issues another 5 million for [[stock-based-compensation|stock-based compensation]]. With no other changes, it ends the year with 100 million shares outstanding. A shareholder who held 1 million shares throughout still owns $1\%$.

## Properties

**Repurchase price.** Suppose a buyback is the only change in shares outstanding. Each remaining share represents a larger stake, but the company also holds less cash. How low must the repurchase price be for the remaining shares to gain value?

Let $N$ be the number of shares outstanding and $B$ the surplus cash available for a buyback. Our baseline is the intrinsic value per share $V$ if the company keeps the cash. We take the cash at face value and exclude any gain from opening a new store.

At a price of $P>0$ per share, the company can use $B$ to repurchase $B/P$ shares. Assume $0<B<NP$ so that some shares remain outstanding. If the buyback leaves the value of operations and liabilities unchanged, common equity falls in value by $B$, ignoring taxes and transaction costs. Intrinsic value per share after the buyback is
$$
V_{\mathrm{post}}=\frac{NV-B}{N-B/P}.
$$
Compared with keeping the cash, the change in value per share is
$$
V_{\mathrm{post}}-V=\frac{B(V-P)}{NP-B}.
$$
Buying shares below $V$ raises the value of each remaining share. Buying at $V$ leaves it unchanged, and buying above $V$ reduces it.

**Buybacks and new stores.** A buyback below intrinsic value benefits continuing shareholders. Could the retailer in the opening example add even more value per share by spending the same money on a new store?

Suppose the retailer has 1 million shares outstanding and 2 million yuan in surplus cash to spend on either a buyback or a new store. If it keeps the cash, each share is worth 10 yuan and total common equity is worth 10 million yuan. At 8 yuan a share, the retailer could buy back 0.25 million shares. The calculations below use millions of yuan and millions of shares. Compared with keeping the cash, the gain in yuan per remaining share is
$$
\begin{aligned}
V_{\mathrm{post}}-V
&=\frac{10-2}{1-0.25}-10\\
&\approx 0.67.
\end{aligned}
$$
If the retailer spends the same 2 million yuan on a new store, it needs no additional borrowing or share issuance. The share count stays at $N$. To find the store’s net present value $J$, discount its incremental after-tax cash flows at a [[hurdle-rate|hurdle rate]] appropriate for its risk and subtract the initial outlay $B$. If those future cash flows have a present value of 2.8 million yuan, the gain in yuan per share relative to keeping the cash is
$$
\frac{J}{N}=\frac{2.8-2}{1}=0.80.
$$
On these estimates, the store adds about 0.13 yuan more per share than a buyback at a $20\%$ discount to intrinsic value.

**Other uses of cash.** Even if the store has a positive net present value, management must weigh other demands on the company’s cash. Paying down debt early can save interest but leaves less cash for working capital in the slow season.

An acquisition can also put management’s incentives at odds with shareholders’ interests. If executives earn bonuses based on revenue, acquiring a competitor may boost their pay without increasing value per share. Shareholders can compare subsequent cash flows from the acquired business with the original forecasts and check any [[goodwill-and-impairment|goodwill impairment]] disclosures.

## Connections

We can estimate the return on a single store. How much value has the company created with all the earnings it has retained over the years? In Principle 9 of its Owner’s Manual, Berkshire Hathaway (`BRK.A`, `BRK.B`) originally asked whether each dollar retained had added at least one dollar in market value over rolling five-year periods.

Warren Buffett later pointed out that a decline in the [[price-book-ratio|price-to-book ratio]] could cause Berkshire to fail the test even as book value per share grew. He revised the test to ask two questions. Did the percentage gain in book value per share exceed the total return on the S&P 500 over the five years? Did the stock consistently trade above book value per share?

Both questions concern the company as a whole. To judge how much a particular store added to intrinsic value per share, we still need to examine its incremental cash flows and changes in shares outstanding.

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
