+++
order = 24
catalog_order = 556
related = ["short-selling", "hedging", "drawdown-and-holding-capacity", "credit-spread-and-repo-funding", "futures-contract", "perpetual-futures"]
aliases = ["交易保证金"]
keywords = ["保证金要求", "追加保证金", "初始保证金率", "维持保证金率", "保证金账户", "强制平仓", "margin collateral", "margin account", "house margin", "maintenance requirement"]
passages = [
  { url = "/zh/notebook/settlement-margin-cash/#nb-b03-margin", order = 283 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/settlement-margin-cash/"
zh = "NB-B03 · 保证金、对冲与期间现金"
en = "NB-B03 · Margin, Hedging and Interim Cash"

[[references]]
author = "Board of Governors of the Federal Reserve System"
title = "Regulation T — Credit by Brokers and Dealers"
url = "https://www.federalreserve.gov/frrs/regulations/section-22012-supplement-margin-requirements.htm"
lang = "en"
locators = [{ locator = "12 CFR § 220.12(a), margin equity security" }]

[[references]]
author = "FINRA"
title = "Rule 4210. Margin Requirements"
url = "https://www.finra.org/rules-guidance/rulebooks/finra-rules/4210"
lang = "en"
locators = [{ locator = "(a)(2), (5) and (7), market value, equity and margin" }, { locator = "(b), (c)(1)–(3) and (d)(1), initial, maintenance and house requirements" }, { locator = "(g), portfolio margin" }]

[[references]]
author = "FINRA"
title = "Rule 2264. Margin Disclosure Statement"
url = "https://www.finra.org/rules-guidance/rulebooks/finra-rules/2264"
lang = "en"
locators = [{ locator = "(a), sales of securities, customer notice and house requirements" }]

[[references]]
author = "US Securities and Exchange Commission"
title = "Understanding Margin Accounts — Investor Bulletin"
url = "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/understanding-margin-accounts-investor-bulletin"
lang = "en"
locators = [{ locator = "Know the Margin Rules, initial and maintenance margin" }]

[[references]]
author = "CME Group"
title = "Performance Bonds/Margins FAQ"
url = "https://www.cmegroup.com/solutions/risk-management/performance-bonds-margins/faq-performance-bonds-margins.html"
lang = "en"
locators = [{ locator = "Questions 1–2, initial and maintenance margin" }]

[[references]]
author = "CME Group"
title = "Acceptable Collateral"
url = "https://www.cmegroup.com/solutions/clearing/financial-and-collateral-management/acceptable-collateral.html"
lang = "en"
locators = [{ locator = "Treasuries, Haircut Schedule, U.S. Treasury Notes, over one to three years" }]

[[references]]
author = "CME Group"
title = "Money Calculations for CME-cleared Futures and Options"
url = "https://www.cmegroup.com/clearing/files/CME-Money-Calculations-Futures-and-Options.pdf"
lang = "en"
locators = [{ locator = "p. 1, Variation calculations for futures", page = 1 }]
+++

# 保证金

你向券商借钱买入股票。股价下跌后，券商通知你追加 4.5 万美元保证金。从账户外拿 4.5 万美元还款，缺口就能补上。为什么卖掉等值的股票还款却不够？

券商要求账户净权益至少占持股市值的一定比例。从账户外拿钱还债，持股不变，净权益增加。卖股还债时，持股市值和欠款同额减少，净权益不变。这时要补足缺口，就得卖出足够多的股票，让券商要求的最低净权益降下来。

## 定义

::: definition [保证金] {#def-margin}
在美国证券保证金账户中，**保证金**（margin）是客户持有证券头寸时须在账户中保有的净权益。融资买入的股票可以用作借款的担保品。若账户里只有股票多头和融资欠款，净权益就是持股市值减去欠款。

在期货交易中，**保证金**是多空双方为担保履约而须缴存的现金或其他合格资产。
:::

::: definition [初始保证金] {#def-initial-margin}
**初始保证金**（initial margin）是新建头寸时须满足的保证金要求。融资买入股票时，这项要求限制能借多少钱。期货开仓时，这项要求规定须提供多少履约担保。
:::

::: definition [维持保证金] {#def-maintenance-margin}
**维持保证金**（maintenance margin）是持仓期间所需的最低保证金。若某股票多头的维持保证金率为 $h$，持股市值为 $V$，则所需的最低净权益为 $hV$。
:::

::: definition [追加保证金通知] {#def-margin-call}
保证金不足时，券商可以要求客户补款或补交担保品，清算机构也可以向清算会员提出同样的要求。传达这一要求的通知称为**追加保证金通知**（margin call）。须补到什么水平，取决于适用的规则和协议。
:::

## 例子

**存入现金与卖股还款.**

假设你在美国的证券保证金账户中以每股 100 美元买入 1 万股普通股。这只股票可以融资买入，你出了 50 万美元，另向券商借了 50 万美元。账户里没有其他资产和负债。券商要求初始保证金为市值的 $50\%$，维持保证金为市值的 $30\%$。以下不计利息和交易费用。

后来券商按每股 65 美元给持仓估值。股票市值降到 65 万美元，欠款仍有 50 万美元。以下金额以万美元为单位，账户净权益 $E$、维持保证金 $R$ 和缺口分别为

$$
\begin{aligned}
E&=65-50=15,\\
R&=0.30\times65=19.5,\\
R-E&=4.5.
\end{aligned}
$$

假设券商只要求净权益占比恢复到 $30\%$。下图从股价下跌后的同一账户出发，比较存入现金和卖股还款两种办法。股价保持在 65 美元，卖股也按这个价格成交，所得全部用于还款。

![补足前欠款 50 万美元、净权益 15 万美元。存入现金还款后，欠款降到 45.5 万美元，净权益增至 19.5 万美元。若改为卖股还款，欠款须降到 35 万美元，净权益仍为 15 万美元。](#fig-margin)
*每条色带的总长表示股票市值。右边列出净权益占市值的比例。图中先按金额计算，不考虑整股限制。*

**存入现金.** 从账户外转入 4.5 万美元还债，净权益便增加 4.5 万美元。持股数量不变，所需的净权益仍是 19.5 万美元。现在账户刚好满足要求。

**卖股还款.** 每卖出 1 美元的股票并用所得还债，持股市值和欠款都减少 1 美元。净权益仍是 15 万美元，所需的最低净权益却只降低 0.30 美元。要消除 4.5 万美元的缺口，所需的卖股款为

$$
\frac{45{,}000}{0.30}=150{,}000\ \text{美元}.
$$

若只能卖整股，按每股 65 美元成交，至少要卖 $\lceil150{,}000/65\rceil=2{,}308$ 股。卖 2,307 股，净权益还差 13.50 美元。卖 2,308 股，所得 150,020 美元全部用于还款后，净权益就比维持要求多 6 美元。

## 性质

**维持保证金的临界股价.**

回到还没补款或卖股的时候。设账户持有 $N>0$ 股股票，每股估值为 $P$，欠款为 $D>0$，没有其他资产或负债。设维持保证金率 $h$ 固定，且 $0<h<1$。记净权益刚好达到维持要求时的股价为 $P_*$，则

$$
\begin{aligned}
NP_*-D&=hNP_*,\\
P_*&=\frac{D}{N(1-h)}.
\end{aligned}
$$

因此，出现缺口的条件是

$$
NP-D<hNP\quad\iff\quad P<P_*.
$$

上例的临界股价为

$$
P_*=\frac{500{,}000}{10{,}000(1-0.30)}
\approx71.43\ \text{美元}.
$$

若融资利息计入欠款，$D$ 增加，临界股价就会上升。券商调高 $h$ 也有同样的效果。因此即使股价没跌，账户也可能出现缺口。

**强制平仓.** 临界股价用于判断净权益是否充足。券商实际卖出股票时，成交价可能已经低得多。美国金融业监管局（FINRA）规则 2264(a) 要求券商向非机构客户披露强制平仓的风险。保证金不足时，券商可以不事先通知客户就卖出股票。即使已经通知客户，也可能在通知所列的补款期限届满前卖出。

假设券商按每股 65 美元卖掉 2,308 股，余下 7,692 股。随后股价从 65 美元回到 100 美元，期间没有其他交易。与补入现金、保留全部 1 万股相比，卖股还款让你在这段反弹中少赚了

$$
2{,}308(100-65)=80{,}780\ \text{美元}.
$$

组合能承受多大[[drawdown-and-holding-capacity|回撤]]，也取决于下跌时能否及时拿到现金。

## 关联

**期货的履约担保.**

融资买股时，账户中有一笔要偿还的借款。开立[[futures-contract|期货合约]]的多头或空头头寸时，缴纳保证金是为了担保履约。交易者并没有借入合约名义金额和保证金之间的差额。

履约担保和盯市亏损对现金的要求也不同。以芝加哥商业交易所清算机构（CME Clearing）对清算会员的规定为例，剩余期限超过一年、不超过三年的美国中期国债（Treasury notes）适用 $2\%$ 的折扣率。用这类国债满足美元保证金要求时，每 100 美元市值可抵 $100(1-0.02)=98$ 美元保证金。[[futures-contract|逐日盯市]]产生的亏损仍须以现金结算。

## 补充

### 美国股票的保证金要求

上例中，投资者通过美国普通证券保证金账户融资买入符合条件的普通股。按美联储 Regulation T 第 220.12(a) 条，初始保证金通常为股票市值的 $50\%$。若交易地监管机构规定的比例更高，就采用较高的比例。美国金融业监管局（FINRA）规则 4210(b) 还规定了新交易所需的最低账户净权益等要求。

对这类股票多头，FINRA 规则 4210(c)(1) 规定的最低维持比例为 $25\%$。券商可以自行提高要求，例中的 $30\%$ 就是券商设定的比例。[[short-selling|卖空]]股票后，空头持仓的维持保证金要求见规则 4210(c)(2)–(3)。投资组合保证金账户另按规则 4210(g) 计算。

# margin (trading)

You buy stock on margin. The share price falls, and your broker issues a margin call for USD 45,000. Using USD 45,000 from outside the account to pay down the loan would meet the call. Why would selling shares worth the same amount and using the proceeds to pay down the loan leave a shortfall?

Your broker requires you to maintain equity equal to at least a specified percentage of the market value of your shares. Repaying the loan with outside cash increases equity without changing the stock position. Selling shares to repay the loan reduces the value of your holdings and the debt by the same amount. Equity stays the same. To meet the call this way, you have to sell enough stock to bring the equity requirement down to what you already have.

## Definition

::: definition [Margin] {#def-margin}
In a US securities margin account, **margin** is the amount of equity a customer must maintain against a securities position. Shares bought on credit can serve as collateral for the loan. If the account holds only a long stock position and a margin loan, equity equals the market value of the shares less the loan balance.

In futures trading, **margin** is cash or other eligible collateral that longs and shorts must post to secure performance.
:::

::: definition [Initial margin] {#def-initial-margin}
**Initial margin** is the margin required to open a position. It limits the amount that can be borrowed to buy stock and sets the collateral requirement for opening a futures position.
:::

::: definition [Maintenance margin] {#def-maintenance-margin}
**Maintenance margin** is the minimum margin required to keep a position open. For a long stock position with market value $V$ and a maintenance rate of $h$, the required equity is $hV$.
:::

::: definition [Margin call] {#def-margin-call}
A **margin call** is a demand from a broker or clearing house for a customer or clearing member to cover a margin deficiency. The applicable rules and agreement determine the amount required.
:::

## Examples

**Depositing cash or selling shares.**

Suppose you use a US margin account to buy 10,000 shares of a margin-eligible common stock at USD 100 each. You put up USD 500,000 and borrow another USD 500,000 from your broker. There are no other assets or liabilities in the account. The broker requires initial margin of $50\%$ of market value and maintenance margin of $30\%$. Ignore interest and trading costs.

The broker later values the shares at USD 65 each. Their market value has fallen to USD 650,000, but the loan balance is still USD 500,000. Let $E$ be account equity and $R$ the maintenance requirement. In thousands of US dollars,

$$
\begin{aligned}
E&=650-500=150,\\
R&=0.30\times650=195,\\
R-E&=45.
\end{aligned}
$$

Suppose the broker requires only that you restore equity to $30\%$ of market value. The chart compares two ways to meet this requirement, both starting from the same account after the price decline. The price stays at USD 65. Any shares sold fetch that price, and all proceeds go toward the loan.

![The account starts with USD 500,000 in debt and USD 150,000 in equity. A cash deposit cuts debt to USD 455,000 and raises equity to USD 195,000. Selling stock to pay down the loan reduces debt to USD 350,000 and leaves equity at USD 150,000.](#fig-margin)
*Each bar shows the market value of the shares. The percentage on the right is equity as a share of that value. The chart ignores whole-share constraints.*

**Cash deposit.** Paying down the loan with USD 45,000 from outside the account increases equity by USD 45,000. The number of shares stays the same, so the required equity is still USD 195,000. The account now meets that requirement exactly.

**Stock sale.** Each dollar of stock sold to pay down the loan reduces both the value of the shares and the debt by one dollar. Equity stays at USD 150,000, and the equity requirement falls by just USD 0.30. To close the USD 45,000 gap, the sale must raise

$$
\frac{45{,}000}{0.30}=150{,}000\ \text{USD}.
$$

At USD 65 per share, you must sell at least $\lceil150{,}000/65\rceil=2{,}308$ whole shares. Selling 2,307 leaves a shortfall of USD 13.50. Applying all USD 150,020 from the sale of 2,308 shares to the loan leaves USD 6 of excess equity.

## Properties

**The maintenance threshold.**

Consider the account before any deposit or sale. It holds $N>0$ shares valued at $P$ each, has a loan balance of $D>0$ and has no other assets or liabilities. For a fixed maintenance rate $0<h<1$, let $P_*$ be the share price at which equity just meets the requirement. Then

$$
\begin{aligned}
NP_*-D&=hNP_*,\\
P_*&=\frac{D}{N(1-h)}.
\end{aligned}
$$

Equity falls short precisely when

$$
NP-D<hNP\quad\iff\quad P<P_*.
$$

In the example, the threshold is

$$
P_*=\frac{500{,}000}{10{,}000(1-0.30)}
\approx71.43\ \text{USD}.
$$

If interest accrues to the debit balance, $D$ rises and so does the threshold. Raising $h$ has the same effect. A shortfall can therefore arise even at an unchanged share price.

**Liquidation.** The price at which a broker sells shares may be well below the maintenance threshold. Rule 2264(a) of the Financial Industry Regulatory Authority (FINRA) requires brokers to disclose the risks of forced sales to non-institutional customers. A broker may sell shares to cover a margin deficiency without contacting the customer first. Even after giving a deadline to meet a margin call, the broker may sell before that deadline.

Suppose the broker sells 2,308 shares at USD 65, leaving 7,692 in the account. The price then recovers to USD 100 with no further trades. Had you deposited cash and kept all 10,000 shares, your additional gain during the rebound alone would have been

$$
2{,}308(100-65)=80{,}780\ \text{USD}.
$$

A portfolio’s capacity to withstand a [[drawdown-and-holding-capacity|drawdown]] depends in part on access to cash during the decline.

## Connections

**Margin on futures.**

A margin loan used to buy stock must be repaid. When you open a long or short position in a [[futures-contract|futures contract]], you post margin to secure performance. You do not borrow the difference between the contract’s notional amount and the margin posted.

Performance bonds and trading losses make different demands on cash. For example, the clearing house of the Chicago Mercantile Exchange (CME Clearing) applies a $2\%$ haircut to US Treasury notes with more than one year and up to three years remaining to maturity. For a clearing member meeting a US dollar margin requirement, each USD 100 of market value counts for $100(1-0.02)=98$ US dollars. Losses from [[futures-contract|daily marking to market]] must still be settled in cash.

## Supplements

### US margin requirements for stocks

The example assumes a standard US securities margin account holding a long position in one margin-eligible common stock. Under Federal Reserve Regulation T, § 220.12(a), the initial requirement for such a purchase is generally $50\%$ of market value. A higher percentage set by the regulatory authority where the trade occurs takes precedence. The Financial Industry Regulatory Authority (FINRA) also sets minimum equity requirements for new transactions in Rule 4210(b).

For this long position, FINRA Rule 4210(c)(1) sets a maintenance minimum of $25\%$ of market value. A broker may impose a higher house requirement, such as the $30\%$ in the example. Rule 4210(c)(2)–(3) sets the maintenance requirements for stock positions resulting from [[short-selling|short sales]]. Rule 4210(g) covers portfolio margin accounts.

# 图源 / Figure sources

```tikz fig-margin zh
\begin{tikzpicture}[every node/.style={font=\normalsize,inner sep=0pt},line cap=round]
\definecolor{debt}{HTML}{3D5270}
\definecolor{equity}{HTML}{176455}
\definecolor{lack}{HTML}{9A4524}
\node[anchor=west] at (-1.89,3.42){股票市值（万美元）};
\fill[debt] (2.5,3.31) rectangle (2.72,3.53);
\node[anchor=west] at (2.84,3.42){欠款};
\fill[equity] (4.3,3.31) rectangle (4.52,3.53);
\node[anchor=west] at (4.64,3.42){净权益};
\node[anchor=center] at (6.88,3.42){权益占比};
\foreach \y/\edge/\endbar/\D/\E in {2.55/4.5/5.85/50/15,1.53/4.095/5.85/45.5/19.5,.51/3.15/4.5/35/15}{
\fill[debt] (0,\y-.37) rectangle (\edge,\y+.37);
\fill[equity] (\edge,\y-.37) rectangle (\endbar,\y+.37);
\node[white,font=\large] at ({.5*\edge},\y){$\D$};
\node[white,font=\large] at ({.5*(\edge+\endbar)},\y){$\E$};
}
\node[anchor=east] at (-.15,2.55){补足前};
\node[anchor=east] at (-.15,1.53){存入现金};
\node[anchor=east] at (-.15,.51){卖股还款};
\node[lack,font=\large] at (6.88,2.55){$23.1\%$};
\node[font=\large] at (6.88,1.53){$30\%$};
\node[font=\large] at (6.88,.51){$30\%$};
\end{tikzpicture}
```

```tikz fig-margin en
\begin{tikzpicture}[every node/.style={font=\normalsize,inner sep=0pt},line cap=round]
\definecolor{debt}{HTML}{3D5270}
\definecolor{equity}{HTML}{176455}
\definecolor{lack}{HTML}{9A4524}
\node[anchor=west] at (-1.89,3.42){USD thousands};
\fill[debt] (2.5,3.31) rectangle (2.72,3.53);
\node[anchor=west] at (2.84,3.42){Debt};
\fill[equity] (4.3,3.31) rectangle (4.52,3.53);
\node[anchor=west] at (4.64,3.42){Equity};
\node[anchor=center] at (6.88,3.42){Equity \%};
\foreach \y/\edge/\endbar/\D/\E in {2.55/4.5/5.85/500/150,1.53/4.095/5.85/455/195,.51/3.15/4.5/350/150}{
\fill[debt] (0,\y-.37) rectangle (\edge,\y+.37);
\fill[equity] (\edge,\y-.37) rectangle (\endbar,\y+.37);
\node[white,font=\large] at ({.5*\edge},\y){$\D$};
\node[white,font=\large] at ({.5*(\edge+\endbar)},\y){$\E$};
}
\node[anchor=east] at (-.15,2.55){Before};
\node[anchor=east] at (-.15,1.53){Cash deposit};
\node[anchor=east] at (-.15,.51){Stock sale};
\node[lack,font=\large] at (6.88,2.55){$23.1\%$};
\node[font=\large] at (6.88,1.53){$30\%$};
\node[font=\large] at (6.88,.51){$30\%$};
\end{tikzpicture}
```
