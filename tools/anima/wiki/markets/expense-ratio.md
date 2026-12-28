+++
order = 34
catalog_order = 566
related = ["net-asset-value", "compound-interest", "etf-creation-redemption-and-arbitrage", "total-shareholder-return"]
aliases = ["总费用率", "净费用率", "Expense ratio", "Gross expense ratio", "Net expense ratio"]
keywords = ["AFFE", "Acquired Fund Fees and Expenses", "IVV", "费用减免", "费用补偿", "12b-1"]
passages = [
  { url = "/zh/notebook/indices-funds-etfs/#nb-v01-fees", order = 220 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/indices-funds-etfs/"
zh = "NB-V01 · 指数、基金与 ETF"
en = "NB-V01 · Indices, Funds and ETFs"

[[references]]
author = "U.S. Securities and Exchange Commission"
title = "Mutual Fund and ETF Fees and Expenses – Investor Bulletin"
url = "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/mutual-fund-and-etf-fees-and-expenses-investor-bulletin"
lang = "en"
locators = [{ locator = "Annual Fund Operating Expenses" }, { locator = "More About Operating Expenses" }]

[[references]]
author = "U.S. Securities and Exchange Commission"
title = "Form N-1A"
url = "https://www.sec.gov/about/forms/form-n-1a.pdf"
lang = "en"
locators = [{ locator = "Item 3, instruction 3(a)–(d)", page = 15 }, { locator = "Item 3, instruction 3(d)–(f)", page = 16 }, { locator = "Item 3, instruction 3(f)(v)", page = 18 }]

[[references]]
author = "iShares Trust"
title = "iShares Core S&P 500 ETF (IVV) · Summary Prospectus, July 31, 2026"
url = "https://www.sec.gov/Archives/edgar/data/1100663/000119312526327930/d113852d497k.htm"
lang = "en"
locators = [{ locator = "Fees and Expenses" }, { locator = "Portfolio Turnover" }]

[[references]]
author = "iShares Trust"
title = "Semi-Annual Financial Statements and Additional Information · September 30, 2026"
url = "https://www.ishares.com/us/literature/semi-annual-financial-statements/safs-j-ishares-domestic-etfs-09-30-en.pdf"
lang = "en"
locators = [{ locator = "Statements of Operations, iShares Core S&P 500 ETF", page = 74 }, { locator = "Note 6, Investment Advisory Fees", page = 94 }, { locator = "Note 6, Securities Lending", page = 95 }]

[[references]]
author = "William F. Sharpe"
title = "The Arithmetic of Active Management (1991)"
url = "https://web.stanford.edu/~wfsharpe/art/active/active.htm"
lang = "en"
locators = [{ locator = "Financial Analysts Journal 47(1), 7–9, notes 2–4" }]
+++

# 基金费用率

假设你持有某只基金的 A 类份额。去年，这类份额按[[net-asset-value|基金份额净值]]计算的总回报率为 $7\%$，净费用率为 $0.40\%$。算回报时，还要从这 $7\%$ 里扣掉 0.40 个百分点吗？

基金计提管理费等运营费用时，每份净值就已相应降低。公布的总回报率已经反映了这些费用，再扣一次就重复了。**基金费用率**衡量的是基金一年的运营费用占同期平均净资产的比例。

## 定义

::: definition [总费用率] {#def-gross-expense-ratio}
考虑一只直接持股、不投资其他基金的美国开放式基金。记某一类份额在一个完整会计年度的平均净资产为 $\bar A>0$，减免和补偿前应由该类份额承担的全年运营费用为 $E$。这类份额的**总费用率**为
$$
\mathrm{ER}_{\rm gross}=\frac{E}{\bar A}.
$$
$E$ 包括管理费、托管费、行政和审计费用等。若该类份额按美国证券交易委员会（SEC）规则 12b-1 支付分销或持有人服务费，这些费用也计入 $E$。
:::

::: definition [净费用率] {#def-net-expense-ratio}
考虑一只直接持股、不投资其他基金的美国开放式基金。记某一类份额在一个完整会计年度的平均净资产为 $\bar A>0$，减免和补偿前应由该类份额承担的全年运营费用为 $E$。

管理人可以少收管理费，也可以补偿基金已支付的开支。记当年归属于这类份额的费用减免和补偿合计为 $W$。若管理人当年未收回往年减免或补偿的款项，这类份额的**净费用率**为
$$
\mathrm{ER}_{\rm net}=\frac{E-W}{\bar A}.
$$
:::

## 例子

**管理费减免前后.**

假设开头的 A 类份额全年平均净资产为 1 亿美元。按合同，这类份额应承担 30 万美元管理费，另有 20 万美元其他运营费用。管理人同意当年少收 10 万美元管理费。金额以万美元计，总费用率和净费用率分别为
$$
\begin{aligned}
\mathrm{ER}_{\rm gross}&=\frac{30+20}{10\,000}=0.50\%,\\
\mathrm{ER}_{\rm net}&=\frac{30+20-10}{10\,000}=0.40\%.
\end{aligned}
$$
假设你持有的份额按每日净值计价，全年平均持仓金额为 1 万美元。用净费用率估算，你分摊的费用约为 $10{,}000\times0.40\%=40$ 美元。开头的 $7\%$ 总回报率已经反映了这笔费用。

若减免在年末到期，管理人下一年既不续期，也不收回以前减免的款项，其他条件不变，净费用率就回到 $0.50\%$。

**交易成本.** 即使两只基金的净费用率相同，买卖持仓股票的成本也可能相差很大。基金若频繁买卖[[liquidity|流动性]]较差的小盘股，既要考虑佣金，也要考虑自己的交易对股价的影响。这些成本会拖累基金回报，通常却不计入费用率。投资者自己买卖 [[etf-creation-redemption-and-arbitrage|ETF]] 份额时承担的佣金和[[market-microstructure-orders|买卖价差]]也要另算。

## 性质

**费用与复利.**

基金今年多收 1 美元费用，明年能继续投资的本金就少 1 美元。如果两只基金年年收取不同的费用，30 年后，两笔投资的余额会相差多少？

假设你在两只基金中各投 100 万美元。两只基金每年的费前总回报率都是 $8\%$，所有分配都用于再投资，期间没有其他资金进出，忽略税收和交易成本。

低费率取 iShares Core S&P 500 ETF（`IVV`）2026 年 7 月招募说明书摘要列出的 $0.03\%$，高费率假设为 $1.20\%$。

`IVV` 按日均净资产计收管理费，每天计提，按月支付。这里仅借用它的费率数值。为便于逐年计算，假设两只基金每年只扣费一次，以年末扣费前的余额为基数，扣款比例记为 $f$。

第一年扣费前，两笔投资都增至 108 万美元。低费率基金扣去 324 美元，高费率基金扣去 12,960 美元。扣费后的余额 $V_1$ 就是第二年的本金。以美元计，经过 $T$ 年，余额 $V_T$ 和历年累计扣款 $F_T$ 分别为
$$
\begin{aligned}
V_0&=1\,000\,000,\\
V_T&=V_0[1.08(1-f)]^T,\\
F_T&=\sum_{t=1}^T 1.08 fV_{t-1}.
\end{aligned}
$$
30 年后，两笔投资分别剩下约 997.25 万和 700.52 万美元。两者相差约 296.73 万美元，其中有多少是高费率基金多收的费用？

![第 10、20、30 年末的余额差分别为 23.91 万、97.20 万和 296.73 万美元。到第 30 年，其中 112.44 万美元是多付的费用，184.29 万美元是少赚的回报。](#fig-fee-gap)
*到第 20 年，少赚的回报已接近多付的费用。再过 10 年，少赚的回报占了差额的大半。*

30 年间，低费率基金累计扣去约 3.65 万美元，高费率基金扣去约 116.09 万美元，相差约 112.44 万美元。

其余约 184.29 万美元来自[[compound-interest|复利]]。从第二年起，高费率基金每年年初能继续投资的本金都少一些，当年赚到的费前收益也随之减少。记第 $t$ 年末低费率基金比高费率基金多出的余额为 $D_t$，期初两笔本金相等，$D_0=0$。第 $t$ 年的本金差是 $D_{t-1}$，所以 30 年累计少赚的费前收益（美元）为
$$
0.08\sum_{t=1}^{30}D_{t-1}\approx1{,}842{,}900.
$$

## 关联

**主动管理的算术.**

前面的复利算例假定两只基金的费前回报率相同。William F. Sharpe 在《主动管理的算术》中把一个市场的所有投资者分为主动和被动两组。对这两组人，费前回报率相等可以从持仓推出来。

选定一个股票市场，抵销上市公司之间的交叉持股，只计投资者投在这个市场的资金。假设考察期内各只股票的股数不变，两组都没有外部资金进出。

被动投资者始终按市值权重持有市场中每一只股票。假如期初被动组持仓的市值占市场总市值的比例为 $p$（$0<p<1$），那么对每只股票，被动组持有的股数也占该股总股数的 $p$。其余投资者归入主动组。对每只股票，他们合计持有的比例都是 $1-p$，所以主动投资者合在一起也持有市场组合。

在每组内，按各人期初投入的金额加权，记被动组和主动组的费前回报率分别为 $R_P$ 和 $R_A$，市场回报率为 $R_M$。于是
$$
R_M=pR_P+(1-p)R_A,\qquad R_P=R_M,
$$
从而 $R_A=R_M$。若管理、研究、交易等全部成本使被动组和主动组的回报率分别降低 $c_P$ 和 $c_A$，则
$$
R_A^{\rm net}-R_P^{\rm net}=c_P-c_A.
$$
每投入一美元，总成本较高的那一组平均获得的净回报就较低。基金费用率通常不包括组合交易成本，单凭费用率无法比较两组的全部成本。只抽取一批主动基金，或给每只基金同样的权重，也不能套用这个结论。

## 补充

### 与不扣费时的比较

沿用年末扣费的假设。对同一笔本金，记按比例 $f$ 扣费和完全不扣费时的期末余额分别为 $V_T(f)$ 和 $V_T(0)$。两者的初始本金和费前增长倍数相同，求比值时可以约去。因此与完全不扣费相比，期末余额减少的比例为
$$
1-\frac{V_T(f)}{V_T(0)}=1-(1-f)^T.
$$
以 30 年计，按 $0.03\%$ 扣费的余额比免收费用时少约 $0.90\%$，按 $1.20\%$ 扣费则少约 $30.38\%$。

### 底层基金的费用

美国一般开放式基金按 SEC 的 N-1A 表披露费用时，如果持有其他基金的份额，通常也要在招募说明书的费用表中列入间接承担的底层基金费用（Acquired Fund Fees and Expenses，AFFE）。

例如，基金自身的运营费用占平均净资产的 $0.20\%$，底层基金费用占 $0.10\%$，费用表中的年度运营费用合计就是 $0.30\%$。财务摘要里的费用率只计基金自身的运营费用，两处的数字因此可以不同。

### 证券出借收入

基金把股票借出去，扣除出借代理人的报酬后，余下的收入归基金所有。`IVV` 截至 2026 年 9 月 30 日的半年报把约 148 万美元的证券出借净收入列在经营成果表（Statements of Operations）的投资收益项下，约 1.27 亿美元的投资顾问费则列在费用项下。出借收入抵消了部分费用对回报的影响，费用率本身并未因此下降。

# fund expense ratio

Suppose you hold Class A shares in a fund. Last year the fund reported a total return of $7\%$ for that class based on [[net-asset-value|net asset value per share]] (NAV). The net expense ratio for the same year was $0.40\%$. Should you subtract another 0.40 percentage points from the reported return?

The fund pays management fees and other operating expenses out of its assets. NAV per share already reflects those expenses as they accrue, so deducting them again would count them twice. The **expense ratio** measures annual operating expenses as a percentage of average net assets over the same period.

## Definition

::: definition [Gross expense ratio] {#def-gross-expense-ratio}
Consider a US open-end fund that holds stocks directly and does not invest in other funds. For a given share class, let $\bar A>0$ be its average net assets over a full fiscal year and $E$ its operating expenses for the year before fee waivers and expense reimbursements. The class’s **gross expense ratio** is
$$
\mathrm{ER}_{\rm gross}=\frac{E}{\bar A}.
$$
Operating expenses include management, custody, administration and audit fees, as well as any distribution or shareholder service fees charged under Rule 12b-1 of the US Securities and Exchange Commission (SEC).
:::

::: definition [Net expense ratio] {#def-net-expense-ratio}
Consider a US open-end fund that holds stocks directly and does not invest in other funds. For a given share class, let $\bar A>0$ be its average net assets over a full fiscal year and $E$ its operating expenses for that year before fee waivers and expense reimbursements.

Let $W$ be the sum of the fees the adviser waives and the expenses it reimburses for that class during the year. If the adviser recoups no amounts waived or reimbursed in prior years, the class’s **net expense ratio** is
$$
\mathrm{ER}_{\rm net}=\frac{E-W}{\bar A}.
$$
:::

## Examples

**A management fee waiver.**

Suppose Class A had average net assets of USD 100 million for the year. The management fee under the contract was USD 300,000 and other operating expenses totaled USD 200,000. The adviser waived USD 100,000 of its fee. With amounts in thousands of dollars, the two ratios are
$$
\begin{aligned}
\mathrm{ER}_{\rm gross}&=\frac{300+200}{100\,000}=0.50\%,\\
\mathrm{ER}_{\rm net}&=\frac{300+200-100}{100\,000}=0.40\%.
\end{aligned}
$$
Suppose your holding, valued at each day’s NAV, averaged USD 10,000 over the year. At the net expense ratio, your share of expenses was about $10{,}000\times0.40\%=40$ dollars. The reported $7\%$ return already reflects that cost.

Now suppose the waiver expires at year-end. If the adviser neither renews it nor recoups past waivers, the net expense ratio returns to $0.50\%$ the next year, all else equal.

**Trading costs.** Two funds with the same net expense ratio can incur very different trading costs. A fund that frequently trades [[liquidity|illiquid]] small-cap stocks may pay more in commissions and move prices against itself. These costs reduce the return on the fund’s portfolio but generally fall outside its expense ratio. Investors who trade [[etf-creation-redemption-and-arbitrage|ETF]] shares also face the [[market-microstructure-orders|bid–ask spread]] and any commissions their broker charges.

## Properties

**Fees and compounding.**

Every extra dollar a fund charges this year leaves one less dollar invested next year. How much of a difference can that make over 30 years?

Suppose you invest USD 1 million in each of two funds. Both earn $8\%$ a year before fees. You reinvest all distributions and make no further contributions or withdrawals. Ignore taxes and trading costs.

For the lower rate, use the $0.03\%$ shown in the July 2026 summary prospectus for the iShares Core S&P 500 ETF (`IVV`). Assume a higher rate of $1.20\%$ for the second fund.

The management fee for `IVV` is based on average daily net assets, accrues daily and is paid monthly. Our lower-cost fund uses the same rate but a different calculation. Both hypothetical funds charge a fee once a year, equal to a fraction $f$ of the year-end balance before fees.

Before the first deduction, both investments grow to USD 1.08 million. The lower-cost fund charges USD 324 and the higher-cost fund USD 12,960. The balance after fees, $V_1$, becomes the starting balance for year two. After $T$ years, the balance $V_T$ and cumulative fees $F_T$ in dollars are
$$
\begin{aligned}
V_0&=1\,000\,000,\\
V_T&=V_0[1.08(1-f)]^T,\\
F_T&=\sum_{t=1}^T 1.08 fV_{t-1}.
\end{aligned}
$$
After 30 years the balances are about USD 9.9725 million and USD 7.0052 million. How much of the USD 2.9673 million gap did the higher-cost fund collect in extra fees?

![The balances differ by USD 0.2391 million after 10 years, 0.9720 million after 20 years and 2.9673 million after 30 years. The final gap consists of USD 1.1244 million in extra fees and 1.8429 million in lost earnings.](#fig-fee-gap)
*By year 20, lost earnings nearly match the extra fees. A decade later they account for more than half the gap.*

Over 30 years, the lower-cost fund charges about USD 36,500 and the higher-cost fund about USD 1,160,900. The difference is about USD 1,124,400.

The remaining USD 1,842,900 reflects [[compound-interest|compounding]]. From year two onward, the higher-cost fund starts each year with less money invested and therefore earns less before fees. Let $D_t$ be the balance in the lower-cost fund minus the balance in the higher-cost fund at the end of year $t$, with $D_0=0$. The opening gap in year $t$ is $D_{t-1}$, so the cumulative shortfall in earnings before fees, in dollars, is
$$
0.08\sum_{t=1}^{30}D_{t-1}\approx1{,}842{,}900.
$$

## Connections

**The arithmetic of active management.**

In the compounding example we assumed that the two funds earned the same return before costs. In his 1991 article “The Arithmetic of Active Management,” William F. Sharpe divides all investors in a market into two groups, active and passive. For these groups, equal returns before costs follow from what they own.

Choose a stock market, net out cross-holdings among listed companies and count only the money invested in that market. Assume the number of shares outstanding in each company stays fixed and neither group has external cash inflows or outflows during the period.

Passive investors hold every stock at its market weight throughout the period. If they own a fraction $p$ of the market by value at the start, with $0<p<1$, they also own a fraction $p$ of the outstanding shares of each company. All other investors form the active group. They own the remaining fraction $1-p$ of each stock, so together they too hold the market portfolio.

Within each group, weight each investor’s return by the amount invested at the start of the period. Let $R_P$ and $R_A$ denote the resulting returns before costs for the passive and active groups, respectively. The market return $R_M$ satisfies
$$
R_M=pR_P+(1-p)R_A,\qquad R_P=R_M,
$$
so $R_A=R_M$. If management, research, trading and other costs reduce the groups’ returns by $c_P$ and $c_A$, respectively, then
$$
R_A^{\rm net}-R_P^{\rm net}=c_P-c_A.
$$
The group with higher total costs per dollar invested earns the lower net return. Expense ratios alone cannot settle that comparison because they generally exclude portfolio trading costs. The result also need not hold for a sample of active funds or for an average that gives every fund equal weight.

## Supplements

### A comparison with no fees

In the year-end model let $V_T(f)$ and $V_T(0)$ denote the final balances with and without fees. Dividing the first by the second cancels the initial investment and the common growth factor before fees. The shortfall as a fraction of the fee-free balance is
$$
1-\frac{V_T(f)}{V_T(0)}=1-(1-f)^T.
$$
After 30 years, the shortfall is about $0.90\%$ at the $0.03\%$ rate and $30.38\%$ at the $1.20\%$ rate.

### Acquired fund fees and expenses

Consider a conventional US open-end fund that reports expenses on SEC Form N-1A. If it invests in other funds, its prospectus fee table generally includes the costs it bears indirectly as acquired fund fees and expenses (AFFE).

If the fund’s own operating expenses are $0.20\%$ of average net assets and AFFE are $0.10\%$, total annual fund operating expenses in the table are $0.30\%$. The expense ratio in the financial highlights can differ because it covers only the fund’s own operating expenses.

### Securities lending income

When a fund lends out stocks, the income left after paying the lending agent accrues to the fund. In its statement of operations for the six months ended September 30, 2026, `IVV` reported about USD 1.48 million in net securities lending income under investment income and USD 126.82 million in advisory fees under expenses. Lending income offset part of the drag on returns without reducing the expense ratio.

# 图源 / Figure sources

```tikz fig-fee-gap zh
\begin{tikzpicture}[every node/.style={font=\normalsize,inner sep=1pt},line cap=round]
\definecolor{fees}{HTML}{00634D}
\definecolor{gains}{HTML}{B65928}
\fill[fees] (-.88,5.94) rectangle (-.53,6.28);
\node[anchor=west] at (-.4,6.11) {多付的费用};
\fill[gains] (2.96,5.94) rectangle (3.31,6.28);
\node[anchor=west] at (3.44,6.11) {少赚的回报};
\node[anchor=west] at (-.92,5.47) {两笔投资的余额差（万美元）};
\foreach \p/\v in {0/0,1/100,2/200,3/300}{
 \node[anchor=east] at (-.15,{1.48*\p}) {$\v$};
 \draw[black!28] (0,{1.48*\p}) -- (6.84,{1.48*\p});
}
\foreach \x/\t/\f/\g/\v in {1.14/10/.17189075/.23905153/23.91,3.42/20/.49966715/.97195064/97.20,5.7/30/1.12442489/2.96727836/296.73}{
 \fill[fees] ({\x-.67},0) rectangle ({\x+.67},{1.48*\f});
 \fill[gains] ({\x-.67},{1.48*\f}) rectangle ({\x+.67},{1.48*\g});
 \node[anchor=south,fill=white] at (\x,{1.48*\g+.065}) {$\v$};
 \node at (\x,-.4) {第 $\t$ 年};
}
\draw[black!55] (0,0) -- (6.84,0);
\node[white] at (5.7,.83) {$112.44$};
\node[white] at (5.7,3.03) {$184.29$};
\end{tikzpicture}
```

```tikz fig-fee-gap en
\begin{tikzpicture}[every node/.style={font=\normalsize,inner sep=1pt},line cap=round]
\definecolor{fees}{HTML}{00634D}
\definecolor{gains}{HTML}{B65928}
\fill[fees] (-.88,5.94) rectangle (-.53,6.28);
\node[anchor=west] at (-.4,6.11) {Extra fees};
\fill[gains] (2.96,5.94) rectangle (3.31,6.28);
\node[anchor=west] at (3.44,6.11) {Lost earnings};
\node[anchor=west] at (-.92,5.47) {Gap in wealth (USD millions)};
\foreach \p/\v in {0/0,1/1,2/2,3/3}{
 \node[anchor=east] at (-.15,{1.48*\p}) {$\v$};
 \draw[black!28] (0,{1.48*\p}) -- (6.84,{1.48*\p});
}
\foreach \x/\t/\f/\g/\v in {1.14/10/.17189075/.23905153/0.2391,3.42/20/.49966715/.97195064/0.9720,5.7/30/1.12442489/2.96727836/2.9673}{
 \fill[fees] ({\x-.67},0) rectangle ({\x+.67},{1.48*\f});
 \fill[gains] ({\x-.67},{1.48*\f}) rectangle ({\x+.67},{1.48*\g});
 \node[anchor=south,fill=white] at (\x,{1.48*\g+.065}) {$\v$};
 \node at (\x,-.4) {Year $\t$};
}
\draw[black!55] (0,0) -- (6.84,0);
\node[white] at (5.7,.83) {$1.1244$};
\node[white] at (5.7,3.03) {$1.8429$};
\end{tikzpicture}
```
