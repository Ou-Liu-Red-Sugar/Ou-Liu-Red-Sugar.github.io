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

**股息率**是每股年度现金股息与股价之比。记当前股价为 $P_0>0$，过去十二个月已派发的每股现金股息合计为 $D_{\mathrm{TTM}}$，预计未来十二个月将派发的每股现金股息合计为 $D_1$。三项均用同一币种。若期间有拆股，按拆股后的股数调整每股金额。

用已派发的股息计算**滚动股息率**，用预计将派发的股息计算**预期股息率**。
$$
y_{\mathrm{trail}}=\frac{D_{\mathrm{TTM}}}{P_0},\qquad
y_{\mathrm{fwd}}=\frac{D_1}{P_0}.
$$

## 例子

这家公用事业公司过去四个季度都按每股 0.50 美元派息。假定最近一次公布的常规季度股息仍是每股 0.50 美元，而且已经支付。按这个金额推算全年股息，在 40 美元的股价下，算出的股息率恰好与滚动股息率相同。
$$
\frac{4\times0.50}{40}=5\%.
$$
若某一季另有一笔特别股息，要把它单列出来。连同常规股息一起乘以四，就相当于假设每季都会派一笔同样的特别股息。

今后每季都按最近一次公布的金额派息，只是一种假设。如果预计从下季起每股改派 0.55 美元，并维持四季，预计的全年每股股息就是 2.20 美元。股价仍为 40 美元时，预期股息率为
$$
y_{\mathrm{fwd}}=\frac{4\times0.55}{40}=5.5\%.
$$

即使滚动股息率很高，今天买入的人也可能收不到股息。假设一家电信公司过去十二个月每股派了 3.20 美元，股价从 40 美元跌至 16 美元，滚动股息率便从 $8\%$ 升至 $20\%$。若我们以 16 美元买入后，公司才宣布接下来一年停派股息，那么这一年我们的股息收入就是零。

## 性质

**股息支付率.** 回到公用事业公司的例子。公司能维持每季每股 0.55 美元的派息水平吗？可以先看预计要把多少利润分给股东。设未来十二个月的预期每股收益为 $\mathrm{EPS}_1>0$，每股股息和每股收益按同一股数口径计算。记这段时间的预期股息支付率为 $p$，预期[[price-earnings-ratio|市盈率]]为 $M$，则
$$
p=\frac{D_1}{\mathrm{EPS}_1},\qquad
M=\frac{P_0}{\mathrm{EPS}_1}.
$$
若预期每股收益为 4 美元，每股派 2.20 美元就要分掉 $55\%$ 的利润。以每股 40 美元的价格计算，预期市盈率为 10 倍。用这两个数也能算出预期股息率。
$$
y_{\mathrm{fwd}}=\frac{p}{M}=\frac{55\%}{10}=5.5\%.
$$

**分红所需的现金.** 即使只分掉一半多的利润，公司付完利息、更新设备后，还能剩下足够的现金吗？假设这家公司只靠普通股和银行借款融资，未来十二个月发行在外的普通股保持在 1,000 万股。若每股派 2.20 美元，全年就需要 2,200 万美元。

公司预计，未来十二个月的经营现金流扣除资本支出后还剩 1,800 万美元。这里的经营现金流已扣除付现利息。假设同期净借款为 400 万美元，且没有其他调整。记全年普通股现金股息为 $\mathrm{Div}$。以万美元为单位，按[[free-cash-flow|股权自由现金流]]（FCFE）计算的股息覆盖倍数为
$$
\frac{\mathrm{FCFE}}{\mathrm{Div}}
=\frac{1{,}800+400}{2{,}200}=1.
$$
经营现金流扣除资本支出后只能支付约 $82\%$ 的股息。计入 400 万美元净借款后，股权自由现金流才刚好够付全年股息。

**除息.** 公司付得起股息，今天买入的人就能领到吗？以美国股票的常规现金股息为例，在除息日买入股票的人无权领取这次股息。设除息前的含息价为 $P_{\mathrm{cum}}$，每股派息 $D$。忽略税费、付款时差和其他影响价格的因素，理论除息价为
$$
P_{\mathrm{ex}}=P_{\mathrm{cum}}-D.
$$
实际开盘价由市场交易决定。原股东虽能收到这次股息，持有股票的市值也可能发生变化。计算[[total-shareholder-return|股东总回报]]时，两项都要计入。

## 关联

公司还可以通过[[share-repurchase|回购]]把现金付给卖出股份的股东。要算这一年公司向普通股股东净付出了多少现金，还得扣除发股收到的款项。

记同一年内普通股现金股息为 $\mathrm{Div}$，回购普通股支付的现金为 $B$，发行普通股收到的现金为 $I$。本文用期初普通股[[market-capitalization|总市值]] $V_0$ 作分母，定义净现金支付比率为
$$
y_{\mathrm{net}}=\frac{\mathrm{Div}+B-I}{V_0}.
$$
公司向员工无偿发行新股时，这笔发行不会增加 $I$，原有股东的持股比例却会下降。要看这部分[[share-dilution|稀释]]，还得查发行在外股数的变化。

# dividend yield

A utility paid USD 2 per share in cash dividends over the past twelve months. Its share price fell from USD 50 to USD 40. Based on those same dividends, its **dividend yield** rose from $4\%$ to $5\%$. If you buy a share at USD 40 today, will you collect USD 2 over the coming year?

## Definition

**Dividend yield** is annual cash dividends per share divided by the share price. Let $P_0>0$ be the current share price. Write $D_{\mathrm{TTM}}$ for cash dividends paid per share over the past twelve months and $D_1$ for those expected over the next twelve months. Use the same currency throughout and adjust for any stock splits.

Using dividends already paid gives the **trailing dividend yield**. Using expected dividends gives the **forward dividend yield**.
$$
y_{\mathrm{trail}}=\frac{D_{\mathrm{TTM}}}{P_0},\qquad
y_{\mathrm{fwd}}=\frac{D_1}{P_0}.
$$

## Examples

The utility paid USD 0.50 per share in each of the past four quarters. Suppose its most recently declared regular quarterly dividend was also USD 0.50 per share and has already been paid. At a share price of USD 40, annualizing that dividend gives the same yield as the trailing calculation.
$$
\frac{4\times0.50}{40}=5\%.
$$
A special dividend calls for separate treatment. Multiplying a quarter's combined regular and special dividends by four would assume that the special payment recurs every quarter.

One forecast assumes the latest regular dividend will continue for the next four quarters. Suppose instead that we expect the quarterly dividend to rise to USD 0.55 per share next quarter and stay there for four quarters. That puts expected dividends at USD 2.20 per share over the coming year. At the same share price, the forward yield is
$$
y_{\mathrm{fwd}}=\frac{4\times0.55}{40}=5.5\%.
$$

A high trailing yield can precede a year with no dividend income. Suppose a telecom company paid USD 3.20 per share over the past twelve months. A drop in its share price from USD 40 to USD 16 raises the trailing yield from $8\%$ to $20\%$. If you buy at USD 16 and the company then announces a one-year suspension of dividends, you receive no dividends that year.

## Properties

**Dividend payout ratio.** Could the utility sustain a quarterly dividend of USD 0.55 per share? Start with the share of expected earnings it would pay out. Let $\mathrm{EPS}_1>0$ be expected earnings per share over the next twelve months. Using the same share count for earnings and dividends gives the expected payout ratio $p$ and the forward [[price-earnings-ratio|P/E ratio]] $M$.
$$
p=\frac{D_1}{\mathrm{EPS}_1},\qquad
M=\frac{P_0}{\mathrm{EPS}_1}.
$$
At expected earnings of USD 4 per share, paying USD 2.20 per share would distribute $55\%$ of earnings. At USD 40 per share, the forward P/E is 10. The same forward yield follows from these two figures.
$$
y_{\mathrm{fwd}}=\frac{p}{M}=\frac{55\%}{10}=5.5\%.
$$

**Cash available for dividends.** The payout would use just over half of earnings. Would the utility have enough cash left after paying interest and investing in equipment? Suppose it finances itself solely with bank loans and common equity, with 10 million common shares outstanding throughout the next twelve months. At USD 2.20 per share, the dividend would cost USD 22 million.

The utility expects operating cash flow to exceed capital expenditures by USD 18 million over the next twelve months. Operating cash flow is already net of interest paid. Assume net borrowing of USD 4 million and no other adjustments. Let $\mathrm{Div}$ denote cash dividends on common shares over the year. With amounts in millions of US dollars, dividend coverage based on [[free-cash-flow|free cash flow to equity]] (FCFE) is
$$
\frac{\mathrm{FCFE}}{\mathrm{Div}}=\frac{18+4}{22}=1.
$$
Operating cash flow after capital expenditures alone covers about $82\%$ of the dividend. With the USD 4 million in net borrowing included, FCFE just covers the full amount.

**Ex-dividend price.** If the company can pay the dividend, will someone who buys today receive it? For a regular cash dividend on a US stock, a buyer on the ex-dividend date is not entitled to that dividend. Let $P_{\mathrm{cum}}$ be the price with the dividend attached and $D$ the dividend per share. Ignoring taxes, transaction costs, the delay until payment and other price movements, the theoretical ex-dividend price is
$$
P_{\mathrm{ex}}=P_{\mathrm{cum}}-D.
$$
Trading determines the actual opening price. The existing shareholder receives the dividend, but the market value of the shares may change. Both enter the shareholder's [[total-shareholder-return|total return]].

## Connections

A company can also return cash to shareholders who sell shares in a [[share-repurchase|buyback]]. To measure the net cash paid to common shareholders over the year, we also need to account for cash the company received from issuing shares.

Let $\mathrm{Div}$ be cash dividends on common shares, $B$ the cash paid to repurchase common shares and $I$ the proceeds from issuing common shares, all for the same year. Here we define the net payout yield using the [[market-capitalization|market capitalization]] of the common shares at the start of the year, $V_0$.
$$
y_{\mathrm{net}}=\frac{\mathrm{Div}+B-I}{V_0}.
$$
Issuing new shares to employees for no cash reduces existing shareholders' percentage ownership without increasing $I$. To assess that [[share-dilution|dilution]], check changes in shares outstanding.
