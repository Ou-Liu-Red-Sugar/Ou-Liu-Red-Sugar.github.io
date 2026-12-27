+++
order = 18
catalog_order = 532
related = ["total-shareholder-return", "share-repurchase", "free-cash-flow", "capital-allocation"]
aliases = ["股利收益率"]
keywords = ["滚动股息率", "预期股息率", "trailing dividend yield", "forward dividend yield", "股息支付率"]
passages = [
  { url = "/zh/notebook/shareholder-returns-buybacks-issuance/#nb-s02-dividends-tax", order = 289 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/shareholder-returns-buybacks-issuance/"
zh = "NB-S02 · 股东回报：分红、回购与增发"
en = "NB-S02 · Dividends, Buybacks and Issuance"

[[references]]
author = "S&P Dow Jones Indices"
title = "Equity Indices Policies & Practices, August 2026"
url = "https://www.spglobal.com/spdji/en/documents/methodologies/methodology-sp-equity-indices-policies-practices.pdf"
lang = "en"
locators = [
  { page = 26, locator = "Dividend Payment Types and Indicated Annual Dividend" },
]

[[references]]
author = "CFA Institute"
title = "Free Cash Flow Valuation"
url = "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/free-cash-flow-valuation"
lang = "en"
locators = [
  { locator = "Summary, FCFE from operating cash flow" },
]

[[references]]
author = "U.S. Securities and Exchange Commission"
title = "Ex-Dividend Dates: When Are You Entitled to Stock and Cash Dividends"
url = "https://www.investor.gov/introduction-investing/investing-basics/glossary/ex-dividend-dates-when-are-you-entitled-stock-and"
lang = "en"
locators = [
  { locator = "Cash dividends, ex-dividend and payable dates" },
]
+++

# 股息率

一家公用事业公司过去十二个月每股派了 2 美元现金股息。股价从 50 美元跌到 40 美元，按这 2 美元计算的**股息率**就从 $4\%$ 升到了 $5\%$。今天花 40 美元买一股，未来一年能分到 2 美元吗？

## 定义

**股息率**是每股年度现金股息与股价之比。按同一股价计算，**滚动股息率**用过去一年实派的股息，**预期股息率**用未来一年预计派发的股息。

记当前股价为 $P_0>0$，过去十二个月实际派发的每股现金股息合计为 $D_{\mathrm{TTM}}$，未来十二个月预计派发的每股现金股息合计为 $D_1$。三项金额均用同一币种。若期间有拆股，按拆股后的股数调整每股金额。

滚动股息率 $y_{\mathrm{trail}}$ 和预期股息率 $y_{\mathrm{fwd}}$ 分别为
$$
y_{\mathrm{trail}}=\frac{D_{\mathrm{TTM}}}{P_0},\qquad
y_{\mathrm{fwd}}=\frac{D_1}{P_0}.
$$

## 例子

有些行情页会把最近一次公布的常规股息折算成全年金额，再计算股息率。这家公用事业公司最近公布的常规季息是每股 0.50 美元，已在上季度派发。此前三个季度每股也都派了 0.50 美元，所以按常规季息折算的股息率恰好与滚动股息率相同。
$$
\frac{4\times0.50}{40}=5\%.
$$
假如上季度还另外派了一笔特别股息，两种算法的结果就不同了。特别股息要计入过去十二个月的实派总额，滚动股息率就会高于 $5\%$。年化时仍只用常规股息，否则就相当于假设每季都会再派同样的特别股息。

那么今天买一股，未来一年能分到多少？如果接下来四季的股息都能领到，且每季仍派 0.50 美元，全年就能分到 2 美元。若预计公司将常规季息提高到每股 0.55 美元，连续派发四季，未来一年的每股股息就要按 2.20 美元估算。股价仍为 40 美元时，预期股息率为
$$
y_{\mathrm{fwd}}=\frac{4\times0.55}{40}=5.5\%.
$$

即使滚动股息率很高，今天买入的人也可能收不到股息。假设一家电信公司过去十二个月每股派了 3.20 美元，股价从 40 美元跌至 16 美元，滚动股息率便从 $8\%$ 升至 $20\%$。若我们以 16 美元买入后，公司宣布未来一年停派股息，这一年的股息收入就是零。

## 性质

**股息支付率.** 回到那家公用事业公司。如果按预测把常规季息提高到每股 0.55 美元，公司全年要分掉多少利润？设未来十二个月的预期每股收益为 $\mathrm{EPS}_1>0$，每股股息和每股收益按同一股数口径计算。记这段时间的预期股息支付率为 $p$，预期[[price-earnings-ratio|市盈率]]为 $M$，则
$$
p=\frac{D_1}{\mathrm{EPS}_1},\qquad
M=\frac{P_0}{\mathrm{EPS}_1}.
$$
若预期每股收益为 4 美元，全年每股派 2.20 美元就要分掉 $55\%$ 的利润。以每股 40 美元的价格计算，预期市盈率为 10 倍。股息支付率和市盈率都以每股收益为分母。两者相除，每股收益就约掉了。
$$
y_{\mathrm{fwd}}=\frac{p}{M}=\frac{55\%}{10}=5.5\%.
$$

**分红所需的现金.** 派息要用掉一半多的利润。公司的现金够付吗？假设这家公司只靠普通股和银行借款融资，未来十二个月发行在外的普通股保持在 1,000 万股。若每股派 2.20 美元，全年就需要 2,200 万美元。

公司预计，未来十二个月的经营现金流扣除资本支出后还剩 1,800 万美元。这里的经营现金流已经扣除了实际支付的利息。假设同期净借款为 400 万美元，没有其他调整。计入这笔净借款后，得到[[free-cash-flow|股权自由现金流]]（free cash flow to equity，FCFE）。记全年普通股现金股息为 $\mathrm{Div}$。以下金额以万美元计。
$$
\begin{aligned}
\frac{1{,}800}{2{,}200}&\approx82\%,\\
\frac{\mathrm{FCFE}}{\mathrm{Div}}&=\frac{1{,}800+400}{2{,}200}=1.
\end{aligned}
$$
扣除资本支出后，剩下的经营现金流只能支付全年股息的约 $82\%$，还差 400 万美元。净借款恰好补足了这个缺口，FCFE 对全年股息的覆盖倍数为 1。以后能否维持这样的股息，还得看各年的收支和融资安排。

**除息.** 即使公司已经宣布派息，今天买入也未必能领到这一次。以美国股票的常规现金股息为例，若在除息日前的最后一个交易日买入、除息日卖出，仍有权领取这笔股息。若到除息日才买入，即使还没到支付日，也领不到。

在其他条件不变时，这项权利也会体现在股价上。设除息前的含息价为 $P_{\mathrm{cum}}$，每股派息 $D$。忽略税费和付款时差，理论除息价为
$$
P_{\mathrm{ex}}=P_{\mathrm{cum}}-D.
$$
例如，若含息价为 40 美元，每股派息 0.55 美元，理论除息价就是 39.45 美元。实际开盘价由市场交易决定。计算[[total-shareholder-return|股东总回报]]时，要把收到的股息与持股市值的变动一并计入。

## 关联

公司除了派息，还可以用现金向一部分股东[[share-repurchase|回购]]股份。投资者出资认购新股时，认购款则流入公司。要看公司一年向普通股股东净付出了多少现金，这两项也要算进去。

记同一年内普通股现金股息为 $\mathrm{Div}$，回购普通股支付的现金为 $B$，发行普通股收到的现金为 $I$。本文用期初普通股[[market-capitalization|总市值]] $V_0$ 作分母，定义净现金支付比率为
$$
y_{\mathrm{net}}=\frac{\mathrm{Div}+B-I}{V_0}.
$$
公司向员工无偿发行新股时，没有收到认购款，$I$ 不变。未获授新股的股东如果持股数不变，持股比例就会因这次发股而下降。如果同期公司还回购了股份，只看年初和年末的总股数，就可能看不出这次发行造成的[[share-dilution|稀释]]。

# dividend yield

A utility paid USD 2 per share in cash dividends over the past twelve months. Its share price fell from USD 50 to USD 40. Based on those same dividends, its **dividend yield** rose from $4\%$ to $5\%$. If you buy a share at USD 40 today, will you collect USD 2 over the coming year?

## Definition

**Dividend yield** is annual cash dividends per share divided by the share price. At a given price, the **trailing dividend yield** uses dividends already paid and the **forward dividend yield** uses expected dividends.

Let $P_0>0$ be the current share price. Write $D_{\mathrm{TTM}}$ for cash dividends paid per share over the past twelve months and $D_1$ for those expected over the next twelve months. Use the same currency throughout and adjust for any stock splits.

The trailing yield $y_{\mathrm{trail}}$ and the forward yield $y_{\mathrm{fwd}}$ are
$$
y_{\mathrm{trail}}=\frac{D_{\mathrm{TTM}}}{P_0},\qquad
y_{\mathrm{fwd}}=\frac{D_1}{P_0}.
$$

## Examples

Some quote services annualize the most recently declared regular dividend. The utility’s latest declared quarterly dividend was USD 0.50 per share, paid last quarter. It paid the same amount in each of the three preceding quarters, so annualizing the latest payment happens to give the same yield as the trailing calculation.
$$
\frac{4\times0.50}{40}=5\%.
$$
Suppose the utility had also paid a special dividend last quarter. That payment would count toward the twelve-month total, raising the trailing yield above $5\%$. Annualizing the regular dividend alone would still give a yield of $5\%$. Multiplying the combined payment by four would assume that the special dividend recurs every quarter.

What about the next twelve months? You would receive USD 2 if you qualified for all four payments and each stayed at USD 0.50. Now suppose you expect the utility to raise the dividend to USD 0.55 per share next quarter and pay that amount for four quarters. That puts expected dividends at USD 2.20 per share over the coming year. At the same USD 40 share price, the forward yield is
$$
y_{\mathrm{fwd}}=\frac{4\times0.55}{40}=5.5\%.
$$

A high trailing yield can precede a year with no dividend income. Suppose a telecom company paid USD 3.20 per share over the past twelve months. A drop in its share price from USD 40 to USD 16 raises the trailing yield from $8\%$ to $20\%$. If you buy at USD 16 and the company then announces a one-year suspension of dividends, you receive no dividends that year.

## Properties

**Dividend payout ratio.** If the utility raises its quarterly dividend to USD 0.55 per share as forecast, what share of its annual earnings will it pay out? Let $\mathrm{EPS}_1>0$ be expected earnings per share over the next twelve months. Use the same share count for earnings and dividends. The expected payout ratio $p$ and the forward [[price-earnings-ratio|P/E ratio]] $M$ are
$$
p=\frac{D_1}{\mathrm{EPS}_1},\qquad
M=\frac{P_0}{\mathrm{EPS}_1}.
$$
With forecast earnings of USD 4 per share, the annual dividend of USD 2.20 per share would account for $55\%$ of earnings. At a share price of USD 40, the forward P/E is 10. The common denominator, earnings per share, cancels when we divide the payout ratio by the forward P/E.
$$
y_{\mathrm{fwd}}=\frac{p}{M}=\frac{55\%}{10}=5.5\%.
$$

**Cash available for dividends.** The payout would use just over half of earnings. Would the utility have enough cash left after paying interest and investing in equipment? Assume the utility relies solely on bank loans and common equity for financing and has 10 million common shares outstanding throughout the next twelve months. At USD 2.20 per share, the dividend would cost USD 22 million.

The utility expects operating cash flow after interest payments to exceed capital expenditures by USD 18 million over the next twelve months. Assume net borrowing of USD 4 million and no other adjustments. Adding net borrowing to that USD 18 million gives [[free-cash-flow|free cash flow to equity]] (FCFE). Let $\mathrm{Div}$ denote cash dividends on common shares for the year. Amounts are in millions of US dollars.
$$
\begin{aligned}
\frac{18}{22}&\approx82\%,\\
\frac{\mathrm{FCFE}}{\mathrm{Div}}&=\frac{18+4}{22}=1.
\end{aligned}
$$
After capital expenditures, the remaining operating cash flow covers about $82\%$ of the annual dividend. Net borrowing fills the USD 4 million gap, bringing the FCFE coverage ratio to exactly 1. Whether the utility can sustain that dividend depends on future cash flows and financing.

**Ex-dividend date.** Even if the company has declared a dividend, someone buying today may have missed the cutoff. For a regular cash dividend on a US stock, you can buy on the last trading day before the ex-dividend date, sell on the ex-dividend date and still receive the dividend. If you buy on the ex-dividend date, you are too late, even if the payment date is still to come.

The price reflects the right to the dividend. Let $P_{\mathrm{cum}}$ be the price with that right attached and $D$ the dividend per share. Ignoring taxes, transaction costs, the delay until payment and other price movements, the theoretical ex-dividend price is
$$
P_{\mathrm{ex}}=P_{\mathrm{cum}}-D.
$$
For a stock trading at USD 40 with a dividend of USD 0.55 per share, the theoretical ex-dividend price is USD 39.45. Trading determines the actual opening price. A shareholder’s [[total-shareholder-return|total return]] includes both dividends received and the change in the market value of the shares.

## Connections

A company also pays cash to shareholders who sell shares in a [[share-repurchase|buyback]]. When it issues shares for cash, money flows in the opposite direction. Both transactions affect how much cash the company pays out to common shareholders on a net basis.

Let $\mathrm{Div}$ be cash dividends on common shares, $B$ the cash paid to repurchase common shares and $I$ the proceeds from issuing common shares, all for the same year. Here we define the net payout yield using the [[market-capitalization|market capitalization]] of the common shares at the start of the year, $V_0$.
$$
y_{\mathrm{net}}=\frac{\mathrm{Div}+B-I}{V_0}.
$$
If the company grants employees newly issued shares for no cash consideration, $I$ stays the same. An investor who holds the same number of shares now owns a smaller stake. If the company also buys back shares, comparing share counts at the start and end of the year can mask the [[share-dilution|dilution]] from the new issue.
