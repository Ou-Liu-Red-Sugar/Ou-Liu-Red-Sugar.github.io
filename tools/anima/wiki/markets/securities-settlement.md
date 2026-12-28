+++
order = 20
catalog_order = 552
related = ["market-order", "liquidity", "margin-collateral", "short-selling", "etf-creation-redemption-and-arbitrage"]
aliases = ["交割", "结算交收"]
keywords = ["货银对付", "DVP", "CNS", "NSCC", "DTC", "T+1", "T+2", "除息日", "股权登记日", "交券失败", "ex-dividend date", "netting", "fail to deliver"]
passages = [
  { url = "/zh/notebook/quotes-orders-execution/#nb-b02-settlement", order = 257 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/quotes-orders-execution/"
zh = "NB-B02 · 报价、订单与实际成交"
en = "NB-B02 · Quotes, Orders and Execution"

[[references]]
author = "中国证券监督管理委员会"
title = "证券业登记结算核心术语（JR/T 0249—2022）"
url = "https://www.csrc.gov.cn/csrc/c101954/c6550642/6550642/files/%E9%99%84%E4%BB%B62%EF%BC%9A%E8%AF%81%E5%88%B8%E4%B8%9A%E7%99%BB%E8%AE%B0%E7%BB%93%E7%AE%97%E6%A0%B8%E5%BF%83%E6%9C%AF%E8%AF%AD.pdf"
lang = "zh"
locators = [{ locator = "3.25–3.29 清算、交收、结算与净额结算", page = 8 }, { locator = "3.35 货银对付", page = 9 }]

[[references]]
author = "CPSS and IOSCO Technical Committee"
title = "Principles for Financial Market Infrastructures"
url = "https://www.bis.org/publications/cpmi-paper/d101a.pdf"
lang = "en"
locators = [{ locator = "Principle 12, pp. 76–77, exchange-of-value settlement systems", page = 82 }, { locator = "Glossary, pp. 175–176, clearing, DvP and final settlement", page = 181 }]

[[references]]
author = "Depository Trust & Clearing Corporation"
title = "CNS"
url = "https://www.dtcc.com/products-and-services/clearing-settlement-services/equities-clearing/cns"
lang = "en"
locators = [{ locator = "Overview, Key Features & Benefits, Using This Service and 05 Money Settlement" }]

[[references]]
author = "Canadian Securities Administrators"
title = "Canadian securities regulators announce move to T+1 settlement cycle"
url = "https://www.securities-administrators.ca/news/canadian-securities-regulators-announce-move-to-t1-settlement-cycle/"
lang = "en"
locators = [{ locator = "May 27, 2024, equity and long-term debt trades" }]

[[references]]
author = "U.S. Securities and Exchange Commission"
title = "New “T+1” Settlement Cycle – What Investors Need To Know"
url = "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/new-t1-settlement-cycle-what-investors-need-know-investor-bulletin"
lang = "en"
locators = [{ locator = "Settlement cycle, covered transactions and compliance date" }]

[[references]]
author = "FINRA"
title = "Rule 11140. Transactions in Securities “Ex-Dividend,” “Ex-Rights” or “Ex-Warrants”"
url = "https://www.finra.org/rules-guidance/rulebooks/finra-rules/11140"
lang = "en"
locators = [{ locator = "Rule 11140(a), (b)(1)–(2) and (c)" }]

[[references]]
author = "U.S. Securities and Exchange Commission"
title = "Ex-Dividend Dates: When Are You Entitled to Stock and Cash Dividends"
url = "https://www.investor.gov/introduction-investing/investing-basics/glossary/ex-dividend-dates-when-are-you-entitled-stock-and"
lang = "en"
locators = [{ locator = "Record dates and ex-dividend dates" }]

[[references]]
author = "U.S. Securities and Exchange Commission"
title = "Investor Bulletin: Holding Your Securities"
url = "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-97"
lang = "en"
locators = [{ locator = "Street Name Registration" }]

[[references]]
author = "Fidelity Investments"
title = "Cash Available to Withdraw"
url = "https://www.fidelity.com/products/stocksbonds/content/cash-available-to-withdraw.shtml"
lang = "en"
locators = [{ locator = "Treatment of sell orders" }]

[[references]]
author = "Fidelity Investments"
title = "Avoiding cash account trading violations"
url = "https://www.fidelity.com/learning-center/trading-investing/trading/avoiding-cash-trading-violations"
lang = "en"
locators = [{ locator = "Good faith violation, Marty’s example" }]

[[references]]
author = "U.S. Securities and Exchange Commission"
title = "Regulation SHO, Rule 204. Close-out requirement"
url = "https://www.ecfr.gov/current/title-17/chapter-II/part-242/section-242.204"
lang = "en"
locators = [{ locator = "17 CFR § 242.204(a), (d)" }]

[[references]]
author = "SIFMA, ICI and DTCC"
title = "Accelerating the U.S. Securities Settlement Cycle to T+1"
url = "https://www.ici.org/system/files/2021-11/21_ppr_t1.pdf"
lang = "en"
locators = [{ locator = "pp. 29–30, ETF creation and redemption, collateral requirements", page = 29 }]

[[references]]
author = "U.S. Securities and Exchange Commission"
title = "Staff Report on Equity and Options Market Structure Conditions in Early 2021"
url = "https://www.sec.gov/files/staff-report-equity-options-market-struction-conditions-early-2021.pdf"
lang = "en"
locators = [{ locator = "pp. 14–15, § 2.5, clearing agencies and margin", page = 15 }, { locator = "p. 31, § 3.5, NSCC intraday margin calls", page = 32 }, { locator = "p. 32, §§ 3.5–3.6, trading restrictions", page = 33 }]
+++

# 证券交收

券商已经确认股票卖出，为什么有时还得等到下一个营业日才能取出卖股款？成交时，买卖双方就确定了股数和价款。等到股票和资金按约定划转，这笔买卖才完成交收。

## 定义

::: definition [交收] {#def-settlement}
证券交易的**交收**（settlement）是指交易各方按清算结果划转证券和资金，履行各自的交付义务。买卖股票时，卖方交付股票，买方支付价款。
:::

::: definition [清算] {#def-clearing}
证券交易的**清算**（clearing）是指成交后核对交易记录，按规则确定各方应收、应付的证券数量和资金数额。若按规则将多笔交易的应收与应付相抵，只按差额确定交付义务，就称为**净额清算**。
:::

::: definition [券款对付] {#def-dvp}
**券款对付**（delivery versus payment，DVP），也称**货银对付**，是一种交收方式。证券的最终交付与对应款项的最终支付互为条件。
:::

::: definition [交收周期] {#def-settlement-cycle}
**交收周期**是从成交日到约定交收日的间隔。记成交日为 $T$，按相应市场的交收日历，$T+n$ 指成交日之后的第 $n$ 个交收营业日。
:::

## 例子

**两笔交易的净额.**

投资者通过券商买卖股票。券商可以作为清算会员自行办理清算和交收，也可以委托其他清算会员办理。假设一家清算会员以每股 25 美元买入某只股票 1,000 股，又以每股 26 美元卖出同一只股票 700 股。两笔交易的约定交收日相同，按规则可以轧差。

这家会员买入时应收股票、应付价款，卖出时正好相反。只看这两笔交易，不计费用，轧差后会员净应收 $N$ 股，按成交价计算的净应付价款为 $C$ 美元。

$$
\begin{aligned}
N&=1{,}000-700=300,\\
C&=1{,}000\times25-700\times26\\
 &=6{,}800.
\end{aligned}
$$

只知道净应收 300 股，为什么算不出要付多少钱？若两笔都按每股 25 美元成交，会员就得净付 7,500 美元。实际卖出的 700 股每股多卖了 1 美元，正好少付 700 美元。

在美国，清算机构 National Securities Clearing Corporation（NSCC）通过连续净额结算系统（CNS）按会员和证券分别轧差。若这家会员在 CNS 中没有这只股票的其他待交收头寸，系统算出的净应收量就是 300 股。证券存管机构 The Depository Trust Company（DTC）通过簿记划转股票。只有如期足额交收，会员才会在约定交收日收到全部 300 股。

会员当天实际收付的资金还取决于其他已交收的交易，以及未交收头寸按市价重估产生的调整额。

轧差决定各方应交多少证券、应付多少钱。即使算清了数额，若买方付清款项却收不到股票，仍可能损失全部本金。券款对付能消除这种本金风险。只要一方未能履约，另一方的交付也不会最终生效。证券和资金仍可采用不同的轧差方式，两项划转也不必同时完成。

## 性质

**交收日与除息日.**

加拿大和美国分别自 2024 年 5 月 27 日和 28 日起，将多数股票交易的标准交收周期从 $T+2$ 缩短到 $T+1$。假设周五卖出股票，周末不交收，下周一是交收营业日，约定交收日就是下周一。

股票派息时，公司根据**股权登记日**的股东名册确定在册股东。投资者要判断买入的股票是否带有这次股息，还得看**除息日**。从除息日起买入，买方就无权凭这笔交易领取这次股息。

以适用美国金融业监管局（FINRA）第 11140 条规则的常规股票交易为例。假设周三至周五均为交收营业日，周四为股权登记日。若股息信息及时送达，现金股息低于股票价值的 $25\%$，周四也是除息日。

![两种情形下，卖方原本都有权领息。周三买入，周四交收，股息归买方。周四是除息日和股权登记日，当天买入，周五交收，卖方保留股息。](#fig-dividend)
*图中两行是两种独立情形，均假设卖方原本有权领取这次股息，交易按 $T+1$ 如期交收。*

图中的股权登记日和除息日恰好重合。若现金股息占股票价值的 $25\%$ 或以上，按同一规则，除息日通常改为派息日后的第一个营业日。此时即使在股权登记日之后买入，只要还没到除息日，买方仍有权领取这次股息。

通过美国券商间接持股时，发行人的股东名册上通常登记的是中介机构或其代名人。券商在自己的账上记录谁是实益拥有人，再把相应股息记入投资者账户。

## 关联

**待交收的资金与证券.**

**可取资金.** 以美国 Fidelity 的现金账户为例，卖股款在交收日才计入可取余额，但券商可能允许你在交收前就用这笔钱买股。假设账户里没有其他现金。周一，你卖出已付清买款的甲股，用这笔尚未交收的卖股款买入乙股。此时你还没用已交收资金付清乙股的买款，若当天就卖出乙股，便违反了现金账户的付款规定（good faith violation）。

**交券失败.** 到了约定交收日，负有交付义务的一方未能交足证券，就发生了交券失败（fail to deliver）。持股卖出和[[short-selling|卖空]]都可能出现这种情况。

按美国 Regulation SHO 第 204 条，注册清算机构的参与人若有股票交付缺口，通常须买入或借入同种、同量的股票。买入或借入的时间不得迟于约定交收日后第一个交收日正常交易开始时。若参与人能用账簿记录证明缺口源于持股卖出，期限通常可延至约定交收日后第三个交收日正常交易开始时。

**跨市场申购.** 交易所交易基金（ETF）的 [[etf-creation-redemption-and-arbitrage|AP]]（authorized participant）是有权直接向基金申购、赎回份额的机构。假设一家 AP 买入一篮子境外股票，用来申购美国上市的 ETF。两地的交收日历相同。基金在 $T+1$ 交付份额，AP 却要到 $T+2$ 才能收到股票。若协议允许，AP 可以先提供担保品取得份额，等一个营业日后收到股票，再把股票交给基金。

## 补充

### 交收前的清算保证金

成交后若股价大涨，卖方却没能交券，按市价补买同样数量的股票就要多花钱。NSCC 作为中央对手方，在会员违约时仍须履行对另一方的交收义务，因此会向会员收取[[margin-collateral|保证金]]。

据美国证券交易委员会（SEC）工作人员的报告，2021 年 1 月 27 日，GameStop（`GME`）等股票价格剧烈波动，NSCC 在盘中向 36 家清算会员合计追加约 69 亿美元保证金。随后，部分券商自行决定限制客户交易某些股票。

# securities settlement

Your broker has confirmed the sale of your shares. Why might you have to wait until the next business day to withdraw the proceeds? Execution fixes the number of shares and the amount due. The trade settles when the shares and cash change hands.

## Definition

::: definition [Settlement] {#def-settlement}
**Securities settlement** is the transfer of securities and funds to discharge the obligations determined in clearing. In a stock trade, the seller delivers the shares and the buyer pays for them.
:::

::: definition [Clearing] {#def-clearing}
**Clearing** is the process of reconciling trade records and determining how many securities and how much cash each party owes or is due to receive. **Netting** offsets eligible obligations against one another to determine the amounts remaining to be settled.
:::

::: definition [Delivery versus payment] {#def-dvp}
**Delivery versus payment** (DVP) is a settlement mechanism in which the transfer of securities becomes final if and only if the corresponding payment becomes final.
:::

::: definition [Settlement cycle] {#def-settlement-cycle}
The **settlement cycle** is the interval between the trade date $T$ and the agreed settlement date. Under a $T+n$ convention, settlement is due on the $n$th settlement business day after the trade, using the calendar for the relevant market.
:::

## Examples

**Netting a purchase and a sale.**

A broker can clear and settle trades for its customers as a clearing member or use another member to do so. Suppose a member buys 1,000 shares of a stock at USD 25 each and sells 700 shares of the same stock at USD 26 each. Both trades are due to settle on the same date and qualify for netting.

On the purchase, the member is due to receive shares and pay cash. On the sale, the obligations run the other way. For these two trades alone, let $N$ be the net number of shares due to the member and $C$ the net amount it owes in dollars, using the trade prices and ignoring fees.

$$
\begin{aligned}
N&=1{,}000-700=300,\\
C&=1{,}000\times25-700\times26\\
 &=6{,}800.
\end{aligned}
$$

The net share count alone does not tell you how much the member owes. If both trades had gone through at USD 25, the net payment would have been USD 7,500. Selling 700 shares for an extra dollar apiece reduces that payment by USD 700.

In the United States, the National Securities Clearing Corporation (NSCC) nets eligible trades by member and security through its Continuous Net Settlement (CNS) system. If the member has no other open positions in this stock, it is due to receive 300 shares. The Depository Trust Company (DTC) transfers the shares by book entry. The member receives all 300 shares on the agreed date if settlement takes place in full and on time.

The member’s daily cash settlement also reflects other trades that have settled and any mark-to-market adjustments on open positions.

Netting determines how much each party owes. A buyer who pays in full but receives no shares could lose the entire purchase price. DVP eliminates that principal risk by making each final transfer conditional on the other. Securities and cash can still be netted differently, and the transfers need not occur at the same time.

## Properties

**Settlement and the ex-dividend date.**

Canada and the United States shortened the standard settlement cycle for most stock trades from $T+2$ to $T+1$ on May 27 and May 28, 2024, respectively. If you sell on Friday and Monday is the next settlement business day, settlement is due on Monday.

When a company declares a dividend, it sets a **record date** to identify its shareholders of record. To tell whether a purchase carries the dividend, check the **ex-dividend date**. Buying on or after that date gives you no claim to that dividend.

Consider a regular-way U.S. stock trade subject to Rule 11140 of the Financial Industry Regulatory Authority (FINRA). Suppose Wednesday through Friday are settlement business days and Thursday is the record date. If FINRA receives definitive information in time and the cash dividend is less than $25\%$ of the stock’s value, Thursday is also the ex-dividend date.

![The seller initially holds the right to the dividend in each scenario. A Wednesday purchase settles on Thursday and carries the dividend. Thursday is both the ex-dividend date and the record date. A Thursday purchase settles on Friday and the seller keeps the dividend.](#fig-dividend)
*The rows show two independent scenarios. In each, the seller would have been entitled to the dividend without the sale, and the trade settles on time under $T+1$.*

Here the ex-dividend date coincides with the record date. For a cash distribution of $25\%$ or more of the stock’s value, the same rule generally sets the ex-dividend date on the first business day after the payment date. A purchase after the record date but before that ex-date can still carry the dividend.

When U.S. stocks are held in street name, the issuer’s register typically lists an intermediary or its nominee. The broker records the investor as the beneficial owner and credits the dividend to the investor’s account.

## Connections

**Unsettled cash and securities.**

**Cash available to withdraw.** In a U.S. cash account at Fidelity, sale proceeds become available for withdrawal on the settlement date. You may be able to use them to buy another stock sooner. Suppose you have no other cash. On Monday, you sell fully paid shares of A and use the unsettled proceeds to buy B. Selling B that same day would be a good faith violation because you would be selling the shares before paying for them in full with settled funds.

**Failure to deliver.** A fail to deliver occurs when a party does not deliver all the securities due on the settlement date. This can happen after either a long sale or a [[short-selling|short sale]].

Under Rule 204 of U.S. Regulation SHO, a participant in a registered clearing agency generally must close out the fail by buying or borrowing shares of the same kind and quantity. The deadline for buying or borrowing the shares is the start of regular trading on the first settlement day after the scheduled settlement date. If the participant can show from its books and records that the fail arose from a long sale, the usual deadline is the start of regular trading on the third consecutive settlement day after the scheduled settlement date.

**Cross-border ETF creations.** An [[etf-creation-redemption-and-arbitrage|authorized participant]] (AP) can create and redeem shares directly with an exchange-traded fund (ETF). Suppose an AP buys a basket of foreign stocks to create shares of a U.S.-listed ETF. Assume the two markets follow the same settlement calendar. The fund is due to deliver the ETF shares on $T+1$, but the AP will not receive the stocks until $T+2$. If the agreement allows the AP to post collateral in the meantime, the AP can receive the ETF shares on $T+1$ and deliver the stocks a business day later.

## Supplements

### Clearing margin before settlement

If the seller defaults after a price surge, replacing the shares at the new market price costs more. As central counterparty, NSCC must meet its obligations to the other side of a trade even if a member defaults. It collects [[margin-collateral|margin]] from members to cover that risk.

According to U.S. Securities and Exchange Commission (SEC) staff, NSCC made intraday margin calls totaling about USD 6.9 billion across 36 clearing members on January 27, 2021, amid volatility in GameStop (`GME`) and other stocks. Some brokers then chose to restrict customer trading in certain stocks.

# 图源 / Figure sources

```tikz fig-dividend zh
\begin{tikzpicture}[every node/.style={font=\footnotesize,inner sep=0pt},>=Stealth]
\definecolor{early}{HTML}{215D52}
\definecolor{late}{HTML}{8C3F15}
\fill[late!8] (1.64,-.07) rectangle (4.28,2.8);
\draw[black!35] (-.04,1.7)--(8.46,1.7);
\node at (.67,2.48) {周三};
\node at (2.96,2.48) {周四};
\node at (5.25,2.48) {周五};
\node at (7.48,2.48) {股息归属};
\node at (2.96,2.04) {除息日、登记日};
\draw[black!35] (6.23,2.8)--(6.23,-.07);
\node[early] at (.67,1.22) {买入};
\draw[early,->,thick] (1.12,1.22)--(2.43,1.22);
\node[early] at (2.96,1.22) {交收};
\node[early] at (7.48,1.22) {买方};
\node[late] at (2.96,.39) {买入};
\draw[late,->,thick,dashed] (3.41,.39)--(4.72,.39);
\node[late] at (5.25,.39) {交收};
\node[late] at (7.48,.39) {卖方};
\end{tikzpicture}
```

```tikz fig-dividend en
\begin{tikzpicture}[every node/.style={font=\footnotesize,inner sep=0pt},>=Stealth]
\definecolor{early}{HTML}{215D52}
\definecolor{late}{HTML}{8C3F15}
\fill[late!8] (1.64,-.07) rectangle (4.28,2.8);
\draw[black!35] (-.04,1.7)--(8.46,1.7);
\node at (.67,2.48) {Wed};
\node at (2.96,2.48) {Thu};
\node at (5.25,2.48) {Fri};
\node at (7.48,2.48) {Dividend};
\node at (2.96,2.04) {Ex \& record date};
\draw[black!35] (6.23,2.8)--(6.23,-.07);
\node[early] at (.67,1.22) {Buy};
\draw[early,->,thick] (1.12,1.22)--(2.43,1.22);
\node[early] at (2.96,1.22) {Settle};
\node[early] at (7.48,1.22) {Buyer};
\node[late] at (2.96,.39) {Buy};
\draw[late,->,thick,dashed] (3.41,.39)--(4.72,.39);
\node[late] at (5.25,.39) {Settle};
\node[late] at (7.48,.39) {Seller};
\end{tikzpicture}
```
