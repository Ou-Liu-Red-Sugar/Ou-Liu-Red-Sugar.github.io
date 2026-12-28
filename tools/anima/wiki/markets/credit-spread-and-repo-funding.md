+++
order = 13
catalog_order = 509
related = ["risk-neutral-measure", "yield-curve-and-duration", "drawdown-and-holding-capacity", "wacc-and-discount-rate", "filtration-and-stopping-time"]
keywords = ["信用利差、违约互换与回购融资", "credit spread, CDS and repo funding", "CDS", "信用违约互换", "回购协议", "回购利率", "CDS 利差", "repo haircut", "CDS–bond basis", "Repo 回购利率", "SOFR", "抵押品折扣率", "Haircut"]
passages = [
  { url = "/learning/stochastic.pdf#page=178", order = 137 },
  { url = "/learning/stochastic.pdf#page=182", order = 138 },
  { url = "/zh/notebook/credit-tail-risk-hedging/#nb-p05-cds", order = 185 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/credit-tail-risk-hedging/"
zh = "NB-P05 · 信用与尾部风险对冲"
en = "NB-P05 · Credit and Tail-Risk Hedging"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=178"
zh = "随机过程与金融市场 PDF · CDS 利差"
en = "Stochastic Processes and Financial Markets PDF · CDS spreads"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=182"
zh = "随机过程与金融市场 PDF · 回购协议"
en = "Stochastic Processes and Financial Markets PDF · Repurchase agreements"

[[references]]
author = "Antulio N. Bomfim"
title = "Credit Default Swaps, FEDS 2022-023"
url = "https://www.federalreserve.gov/econres/feds/files/2022023pap.pdf"
lang = "en"
locators = [{ locator = "pp. 7–8, settlement and credit events", page = 9 }, { locator = "p. 19, standardized coupons and upfront payments", page = 21 }]

[[references]]
author = "International Swaps and Derivatives Association"
title = "2019 Narrowly Tailored Credit Event Supplement to the 2014 ISDA Credit Derivatives Definitions"
url = "https://www.isda.org/a/KDqME/Final-NTCE-Supplement.pdf"
lang = "en"
locators = [{ locator = "§ 2, Failure to Pay, amended § 4.5", page = 3 }]

[[references]]
author = "Nina Boyarchenko, Pooja Gupta, Nick Steele and Jacqueline Yen"
title = "Trends in Arbitrage-Based Measures of Bond Liquidity"
url = "https://libertystreeteconomics.newyorkfed.org/2017/01/trends-in-arbitrage-based-measures-of-bond-liquidity/"
lang = "en"
locators = [{ locator = "The CDS–bond basis" }]

[[references]]
author = "Nina Boyarchenko, Pooja Gupta, Nick Steele and Jacqueline Yen"
title = "Credit Market Arbitrage and Regulatory Leverage"
url = "https://libertystreeteconomics.newyorkfed.org/2017/01/credit-market-arbitrage-and-regulatory-leverage/"
lang = "en"
locators = [{ locator = "The Mechanics of the Spread Trade" }]

[[references]]
author = "ICMA"
title = "What is a repo?"
url = "https://www.icmagroup.org/market-practice-and-regulatory-policy/repo-and-collateral-markets/icma-ercc-publications/frequently-asked-questions-on-repo/1-what-is-a-repo/"
lang = "en"
locators = [{ locator = "Sale, repurchase and repo rate" }]

[[references]]
author = "ICMA European Repo Council"
title = "Haircuts and initial margins in the repo market"
url = "https://www.icmagroup.org/assets/documents/Maket-Practice/Regulatory-Policy/Repo-Markets/Haircuts%20and%20initial%20margins%20in%20the%20repo%20market_8%20Feb%202012.pdf"
lang = "en"
locators = [{ locator = "§§ 2.1–2.6, definitions and financing", page = 4 }]

[[references]]
author = "Federal Reserve Bank of New York"
title = "Secured Overnight Financing Rate Data"
url = "https://www.newyorkfed.org/markets/reference-rates/sofr"
lang = "en"
locators = [{ locator = "Transaction types and volume-weighted median" }]

[[references]]
author = "Markus K. Brunnermeier and Lasse Heje Pedersen"
title = "Market Liquidity and Funding Liquidity"
url = "https://markus.scholar.princeton.edu/publications/market-liquidity-and-funding-liquidity"
lang = "en"
locators = [{ locator = "Abstract, interaction between market and funding liquidity" }]

[[references]]
author = "Burkhard Raunig and Martin Scheicher"
title = "A Value at Risk Analysis of Credit Default Swaps, ECB Working Paper No. 968"
url = "https://www.ecb.europa.eu/pub/pdf/scpwps/ecbwp968.pdf"
lang = "en"
locators = [{ locator = "p. 20, Appendix 2, valuation of both legs", page = 21 }]

[[references]]
author = "Fitch Ratings"
title = "CLOs and Corporate CDOs Rating Criteria, October 2017"
url = "https://www.sec.gov/Archives/edgar/data/1652282/000114420418017899/tv489885_ex99-e2.pdf"
lang = "en"
locators = [{ locator = "p. 14, Covenant-Lite Loans", page = 34 }]

[[references]]
author = "Robert C. Merton"
title = "On the Pricing of Corporate Debt: The Risk Structure of Interest Rates"
url = "https://onlinelibrary.wiley.com/doi/10.1111/j.1540-6261.1974.tb03058.x/full"
lang = "en"
locators = [{ locator = "§ III, equations (9) and (14)" }]

[[references]]
author = "Chunsheng Zhou"
title = "A Jump-Diffusion Approach to Modeling Credit Risk and Valuing Defaultable Securities"
url = "https://www.federalreserve.gov/pubs/feds/1997/199715/199715pap.pdf"
lang = "en"
locators = [{ locator = "p. 1, footnote 2", page = 3 }, { locator = "p. 8, Assumption 5′", page = 10 }]
+++

# 信用利差、CDS 与回购融资

一家交易商买入公司债。为防备发行人违约，交易商又通过信用违约互换（CDS）买入信用保护。如果债券的信用利差高于保护费率，交易商就能赚到两者的差额吗？

这还得看买债的钱从哪里来。交易商可以把债券卖给另一家机构取得现金，同时约定短期内再买回来。这笔回购融资要付利息，而且可能早于债券到期。到时若借不到原来那么多钱，即使发行人仍按时付息，交易商也可能得卖债还款。

## 定义

::: definition [信用利差] {#def-credit-spread}
债券的**信用利差**是相对某一基准衡量的收益率差。对不含期权的公司债，一种常用口径是从其[[yield-curve-and-duration|到期收益率]] $y_B$ 中减去同币种、期限相近、计息口径一致的基准国债到期收益率 $y_G$。

$$
s_G=y_B-y_G.
$$
:::

::: definition [信用违约互换] {#def-cds}
**信用违约互换**（CDS）是买卖信用保护的合约。单名 CDS 指定一个参考实体。保护买方向卖方付费，合约期内若参考实体发生约定的信用事件，双方按合约结算。以现金结算为例，设合约名义本金为 $N$，每单位面值的结算价为 $q$，卖方向买方支付

$$
N(1-q).
$$
:::

::: definition [平价 CDS 利差] {#def-par-cds}
**平价 CDS 利差**是以信用违约互换的名义本金为基数计算的年费率。给定参考实体、期限和结算等条款，这一费率使保费和信用事件赔付在定价测度下的预期现值相等，签约时无须另付期初款。
:::

::: definition [CDS 与现券的基差] {#def-cds-bond-basis}
比较同一发行人、相同期限和受偿顺序的债务，记平价 CDS 利差为 $s$，按可比的利率基准和回收假设从债券价格反推的信用利差为 $s_B$。本文定义 **CDS 与现券的基差**为

$$
b=s-s_B.
$$
:::

::: definition [回购融资] {#def-repo}
在一笔定期**回购融资**（repo）中，资金融入方卖出证券，取得现金 $C_0>0$，同时约定在到期日支付 $C_1$ 买回同种、同量证券。若期间证券不付息，计息天数按约定折合为 $\delta>0$ 年，按单利计算的年化**回购利率**为

$$
r_{\mathrm{repo}}=\frac{C_1-C_0}{C_0\,\delta}.
$$
:::

::: definition [回购折扣率] {#def-haircut}
设回购开始时交付的证券市值为 $V>0$，融入现金为 $C_0>0$。**回购折扣率**（haircut）是证券市值减去融入金额后，差额占市值的比例。

$$
h=1-\frac{C_0}{V}.
$$
:::

假设交易商按市价 $V$ 买入一批证券，随即将这批证券全部用于回购融资。若折扣率为正（$0<h<1$），交易商还需另筹 $hV$ 才能付清买价。

## 例子

**持有债券的融资需求.**

假设这只五年期公司债的可比信用利差 $s_B$ 为 450 个基点，同一发行人的五年期平价 CDS 利差为 420 个基点。按上面的约定，基差为 $420-450=-30$ 个基点。

这 30 个基点并非交易商可以直接收下的利息。现券利差已经扣除了一个基准利率，交易商实际的融资利率却可能高于这个基准。交易还有费用，CDS 结算金额也未必恰好补足债券损失。

现券的信用利差除了反映预期违约损失和承担风险所需的补偿，也受流动性影响。若直接用公司债与国债的到期收益率之差 $s_G$ 代替 $s_B$，算出的基差还可能受两边利率基准不同的影响。

**回购利率与融资金额.** 交易商借钱的成本取决于回购利率。纽约联储发布的有担保隔夜融资利率（SOFR）是符合条件的美国国债隔夜回购利率按成交金额加权的中位数。拿公司债融资，交易商要另向对手方询价。

给定债券市值，能借多少钱还取决于折扣率。假设交易商买入市值为 $V$ 的债券，投入自有资金 $E>0$，余款全部通过回购借入，回购折扣率 $h$ 为正。即使全部债券都能用于回购，交易商最多也只能借到 $(1-h)V$，所以

$$
E\ge hV,\qquad \frac VE\le\frac1h.
$$

**回购到期.** 交易商买入市值 25 亿美元的债券，其中 1 亿美元是自有资金，另 24 亿美元通过回购借入，折扣率为 $4\%$。原回购到期时，利息和费用已另行支付，交易商还要归还本金 24 亿美元。此时债价不变，续作的折扣率却升至 $25\%$。

假设原回购到期、新回购和卖债这几笔交易能衔接交收，交易商来得及用新借款和卖债所得归还原借款。没有其他现金收支，因此只需计算净缺口。

要保留全部债券，交易商需要补足的金额为

$$
24-(1-0.25)\times25=5.25\ \text{亿美元}.
$$

交易商若不追加资金，就要卖债还款。卖掉一部分债券后，能用来续借的债券也少了。设卖出金额为 $x$ 亿美元，卖债所得和新借款合起来至少要够还清原借款。以亿美元计，

$$
\begin{aligned}
x+0.75(25-x)&\ge24,\\
0.25x&\ge5.25.
\end{aligned}
$$

因此，交易商至少要卖出 21 亿美元的债券，剩下的债券市值最多为 4 亿美元。

![以亿美元计，原持仓 25 由 1 的自有资金和 24 的借款支持。续作时保留全部债券只能借 18.75，需补 5.25。若卖出 21，剩余 4 中借款为 3。](#fig-funds)
*中间和下方是同一次续作的两种选择。下方的虚线框表示卖掉的债券，实色部分表示卖出后留下的持仓。*

为什么卖债金额是缺口的四倍？按新的折扣率，每卖掉 1 美元债券，可借金额就减少 0.75 美元。卖债所得中只有 0.25 美元能填补缺口。

**卖债时的价格.** 上面的计算假定所有债券都能按原价卖出。若这个价位的买盘不够，交易商可能要降价才能卖足。剩余债券若也按较低的价格重估，即使折扣率不再上调，交易商也借不到原先预计的金额。

![债价下跌或折扣率上调都可能使可借金额下降。如果到期时无力补足现金，持有人可能卖债还款。原价位买盘不足时，卖出又会压低债价。](#fig-liquidity)
*Brunnermeier 和 Pedersen 分析了融资流动性与市场流动性的相互影响。图中折扣率上调会加大融资缺口，债价下跌本身也能使这一过程持续。*

## 性质

**平价 CDS 利差与违约概率.**

如果交易商还不上回购借款，买入的 CDS 会赔付吗？这份合约的参考实体是发债公司。交易商自身的违约不会触发对发债公司的信用保护。

哪些事件会触发赔付，取决于合约条款。例如，若合约采用 ISDA 2019 年补充条款，判断发债公司未按期付款是否构成信用事件，还要看未付金额、适用的宽限期等条件。

实际合约的固定费率可能与平价 CDS 利差不同。这时双方可用一笔期初款补足按两种费率计算的保费现值之差。以下从平价 CDS 利差出发，看看在什么假设下可以反推出违约概率。

**存续与违约.** 设参考实体在期初尚未违约，合约期限为 $T>0$ 年，名义本金为 1。以 $\tau$ 表示参考实体的违约时刻，假设它是一个[[filtration-and-stopping-time|停时]]。在[[risk-neutral-measure|风险中性测度]] $Q$ 下，年化违约强度 $\lambda>0$ 为常数。经过 $t$ 年仍未违约的概率和违约时刻的密度分别为

$$
\begin{aligned}
S(t)&=Q(\tau>t)=e^{-\lambda t},\\
f(t)&=-S'(t)=\lambda S(t).
\end{aligned}
$$

**保费与赔付.** 设从时刻 $t$ 折回今天的折现因子 $D(t)$ 确定且为正，忽略交易对手违约。保护买方按年费率 $s$ 连续付费，到参考实体违约或合约到期为止，以先到者为准。合约期内，买方在时刻 $t$ 仍需付费的概率为 $S(t)$。在 $Q$ 下，保费的预期现值为

$$
V_{\mathrm{prem}}=s\int_0^T D(t) S(t)\,\mathrm dt.
$$

这个模型只考虑参考实体在合约期内违约这一种信用事件。设回收率 $0\le R<1$ 固定，违约时卖方立即赔付 $1-R$。按违约时刻的密度计算，赔付的预期现值为

$$
V_{\mathrm{prot}}=(1-R)\int_0^T D(t) f(t)\,\mathrm dt.
$$

在平价下两者相等。代入 $f(t)=\lambda S(t)$，两式含有相同的正积分，约去后得到

$$
s=\lambda(1-R).
$$

**五年内违约的概率.** 例中的 420 个基点相当于年费率 $4.2\%$。若回收率为 $40\%$，则

$$
\begin{aligned}
\lambda&=\frac{0.042}{1-0.40}=0.07,\\
Q(\tau\le 5)&=1-e^{-0.07\times5}\approx29.5\%.
\end{aligned}
$$

这个概率是用市场价格和回收率假设反推的风险中性概率，不能直接用作现实中同类企业的预期违约频率。

## 关联

**回收率与违约时点.**

**回收率假设.** 回收率越高，违约时的赔付就越少。要使平价利差仍为 420 个基点，模型中的违约强度便要提高。把回收率从 $40\%$ 调到 $50\%$，同一报价对应的五年风险中性违约概率也随之上升。

$$
\begin{aligned}
\lambda&=\frac{0.042}{1-0.50}=0.084,\\
Q(\tau\le5)&=1-e^{-0.084\times5}\approx34.3\%.
\end{aligned}
$$

要估计一项债权在违约后能收回多少，还得查抵押物和受偿顺序。以贷款为例，covenant-lite 贷款较少要求借款人定期满足某些财务指标，合同仍可能限制新增借款。新增债务若能优先受偿，原债权人可分到的资产就可能减少。

**到期违约与提前违约.** 上面的强度模型允许参考实体在合约到期前违约。若 $\lambda>0$ 和 $R<1$ 保持不变，即使期限很短，平价 CDS 利差也保持在 $\lambda(1-R)$。如果公司只在到期时才可能违约，短期债券的信用利差又会怎样？

在 Merton 的基本模型中，公司的债务只有一笔面值为 $F>0$ 的零息债券。到期时债权人收到 $\min(A_T,F)$，其中 $A_T$ 是公司的资产价值。只有 $A_T<F$ 时公司才违约。

设无风险利率为常数，在风险中性测度 $Q$ 下，资产价值 $A_t$ 服从波动率为 $\sigma>0$ 的几何 Brown 运动。固定 $A_0>F$，公司到期违约就意味着对数收益率低于 $-\log(A_0/F)$。随着期限 $T$ 缩短，对数收益率的均值和标准差 $\sigma\sqrt T$ 都趋于零，而违约对应的临界值不变。由正态分布的尾部估计，违约概率比 $T$ 更快地趋于零。

每单位面值的损失至多为 1，而且只有违约才有损失。因此预期损失率 $\ell_T$ 满足

$$
\ell_T=\frac{E_Q[(F-A_T)^+]}{F}
\le Q(A_T<F)=o(T).
$$

把这只债券在 $Q$ 下的预期偿付额按无风险利率折现，得到它今天的价格。它与同面值、同期限的无风险零息债券的价格之比为 $1-\ell_T$。按连续复利计算，两者的年化收益率之差为

$$
s_M(T)=-\frac{\log(1-\ell_T)}{T}.
$$

当 $\ell_T$ 趋于零时，$-\log(1-\ell_T)$ 与 $\ell_T$ 之比趋于 1。由于 $\ell_T/T\to0$，年化信用利差也趋于零。

这里趋于零的是 Merton 模型中的债券收益率差。强度模型中保持不变的是买入信用保护的年费率。

# credit spreads, credit default swaps and repo funding

A dealer buys a corporate bond and takes out credit protection on the issuer through a credit default swap (CDS). If the bond’s credit spread exceeds the annual premium rate on the CDS, does the dealer earn the difference?

That depends in part on how the dealer pays for the bond. It can raise cash by selling the bond and agreeing to buy it back a short time later. This repo financing costs interest and may mature well before the bond does. If the dealer cannot borrow as much when the repo comes due, it may have to sell the bond even if the issuer is still making every payment.

## Definition

::: definition [Credit spread] {#def-credit-spread}
A bond’s **credit spread** measures its yield relative to a specified benchmark. For an option-free corporate bond, a common measure subtracts the [[yield-curve-and-duration|yield to maturity]] $y_G$ on a government bond of similar maturity from the corporate bond yield $y_B$, using the same currency and yield convention.

$$
s_G=y_B-y_G.
$$
:::

::: definition [Credit default swap] {#def-cds}
A **credit default swap** (CDS) is a contract for credit protection. A single-name CDS specifies one reference entity. The protection buyer pays the seller a premium. If a covered credit event occurs with respect to that entity during the contract term, the parties settle as agreed. In a cash settlement with notional $N$ and a final price of $q$ per unit of face value, the seller pays the buyer

$$
N(1-q).
$$
:::

::: definition [Par CDS spread] {#def-par-cds}
For a given reference entity, maturity and contract terms, the **par CDS spread** is the annual premium rate on the notional amount that makes the expected present values of premiums and protection payments equal under the pricing measure. No upfront payment is needed at inception.
:::

::: definition [CDS–bond basis] {#def-cds-bond-basis}
For debt of the same issuer, maturity and seniority, let $s$ denote the par CDS spread and $s_B$ the credit spread implied by the bond price using comparable interest rate benchmarks and recovery assumptions. We define the **CDS–bond basis** as

$$
b=s-s_B.
$$
:::

::: definition [Repo funding] {#def-repo}
In a term **repurchase agreement** (repo), the cash borrower sells securities for $C_0>0$ and agrees to buy back equivalent securities in the same quantity for $C_1$ at maturity. If no coupon is paid in the interim and the agreed day count gives a year fraction $\delta>0$, the annualized **repo rate** on a simple interest basis is

$$
r_{\mathrm{repo}}=\frac{C_1-C_0}{C_0\,\delta}.
$$
:::

::: definition [Repo haircut] {#def-haircut}
Let $V>0$ be the market value of the securities delivered at the start of a repo and $C_0>0$ the cash received. The **repo haircut** is the difference between the collateral value and cash received as a fraction of the collateral value.

$$
h=1-\frac{C_0}{V}.
$$
:::

Suppose a dealer buys securities at their market value $V$ and immediately uses all of them as collateral in a repo. With a positive haircut ($0<h<1$), the dealer must fund $hV$ of the purchase price from other sources.

## Examples

**Financing the position.**

Suppose the five-year bond has a comparable credit spread $s_B$ of 450 basis points and the five-year par CDS spread is 420 basis points. The basis is $420-450=-30$ basis points.

The dealer’s actual return can differ from that 30-basis-point gap. The bond spread is measured relative to a benchmark rate, and the dealer may pay more than that rate for funding. Trading costs also matter, and the CDS settlement may not fully cover the loss on the bond.

A bond’s credit spread reflects expected default losses, compensation for bearing risk and the bond’s liquidity. Substituting the simple yield spread over government debt $s_G$ for $s_B$ may introduce a difference in rate benchmarks.

**Rate and amount.** The repo rate determines the cost of borrowing. The New York Fed’s Secured Overnight Financing Rate (SOFR) is the volume-weighted median rate on eligible overnight US Treasury repo transactions. A dealer financing corporate bonds needs a quote for that collateral.

How much can the dealer borrow? Suppose the dealer buys bonds worth $V$ using $E>0$ of its own funds and finances the rest through repo at a positive haircut $h$. Even if all the bonds are eligible as collateral, the dealer can borrow at most $(1-h)V$, so

$$
E\ge hV,\qquad \frac VE\le\frac1h.
$$

**At renewal.** The dealer buys USD 2.5 billion of bonds using USD 100 million of equity and USD 2.4 billion of repo funding at a $4\%$ haircut. When the repo matures, the dealer owes USD 2.4 billion of principal. Interest and fees are paid separately. Bond prices are unchanged, but the haircut on the new repo rises to $25\%$.

Assume the repurchase, any bond sale and the new repo settle in time for the dealer to use the sale and borrowing proceeds to repay the old repo. There are no other cash flows, so we need only calculate the net cash shortfall.

If the dealer keeps all the bonds, the shortfall in millions of US dollars is

$$
2{,}400-(1-0.25)\times2{,}500=525.
$$

Without fresh cash, the dealer must sell bonds. Each sale also reduces the collateral available for the new repo. Let $x$ be the amount sold in millions of US dollars. Sale proceeds and new borrowing together must cover the principal due.

$$
\begin{aligned}
x+0.75(2{,}500-x)&\ge2{,}400,\\
0.25x&\ge525.
\end{aligned}
$$

The dealer must sell at least USD 2.1 billion of bonds and can keep at most USD 400 million.

![Amounts in millions of US dollars. Equity of 100 and repo of 2,400 finance 2,500 in bonds. Keeping all the bonds requires 525 of new cash and 1,875 of repo. Selling 2,100 leaves 400 of bonds financed by 100 of equity and 300 of repo.](#fig-funds)
*The lower two bars show alternatives at the same renewal date. In the bottom bar, the dashed outline marks the bonds sold and the solid fills show how the remaining position is funded.*

Why must the dealer sell four times the cash shortfall? At the new haircut, each dollar of bonds sold also cuts borrowing capacity by USD 0.75. Only USD 0.25 closes the gap.

**Selling into a falling market.** So far we have assumed that every bond can be sold at the original price. If demand at that price is insufficient, the dealer may have to accept a lower price. Marking the remaining collateral to the lower price reduces borrowing capacity even if the haircut stays the same.

![A lower price or a higher haircut reduces borrowing capacity. If cash runs short at maturity, the dealer may sell bonds. Too few buyers at the old price can lead to a further price decline.](#fig-liquidity)
*Brunnermeier and Pedersen study the interaction between funding and market liquidity. Here a higher haircut widens the gap, but falling prices alone can keep the process going.*

## Properties

**From the par CDS spread to a default probability.**

Would the CDS pay out if the dealer could not repay the repo? The reference entity is the bond issuer. A default by the dealer itself would not trigger a payment on the protection it bought against the issuer’s default.

The CDS specifies which credit events trigger settlement. For example, if the contract incorporates the 2019 ISDA supplement on narrowly tailored credit events, a missed payment must meet conditions that include a payment threshold and any applicable grace period.

The contract’s fixed coupon may differ from the par spread. An upfront payment can offset the difference between the present values of the premiums at the two rates. What can the par spread tell us about the probability of default?

**Survival and default.** Assume the reference entity has not defaulted at inception. The contract has a maturity of $T>0$ years and unit notional. Let $\tau$ be the reference entity’s time of default, assumed to be a [[filtration-and-stopping-time|stopping time]]. Under the [[risk-neutral-measure|risk-neutral measure]] $Q$, the annual default intensity $\lambda>0$ is constant. The probability of survival to time $t$ and the density of the default time are

$$
\begin{aligned}
S(t)&=Q(\tau>t)=e^{-\lambda t},\\
f(t)&=-S'(t)=\lambda S(t).
\end{aligned}
$$

**Premium and protection payments.** Let $D(t)>0$ be the deterministic discount factor from $t$ to today. Ignore counterparty default. The buyer pays premiums continuously at annual rate $s$ until default or maturity, whichever comes first. At any time $t$ before maturity, the probability that the buyer is still paying premiums is $S(t)$. Their expected present value under $Q$ is

$$
V_{\mathrm{prem}}=s\int_0^T D(t) S(t)\,\mathrm dt.
$$

In this model, only a default by the reference entity during the contract term triggers a payment. With fixed recovery $0\le R<1$, the seller pays $1-R$ immediately upon default. Weighting by the density of the default time gives the expected present value of protection

$$
V_{\mathrm{prot}}=(1-R)\int_0^T D(t) f(t)\,\mathrm dt.
$$

At par the two values are equal. Substituting $f(t)=\lambda S(t)$ and cancelling the common positive integral gives

$$
s=\lambda(1-R).
$$

**Five-year default probability.** The quoted 420 basis points correspond to an annual rate of $4.2\%$. Assuming $40\%$ recovery gives

$$
\begin{aligned}
\lambda&=\frac{0.042}{1-0.40}=0.07,\\
Q(\tau\le 5)&=1-e^{-0.07\times5}\approx29.5\%.
\end{aligned}
$$

This is a risk-neutral probability inferred from a price and a recovery assumption. It does not directly estimate how frequently comparable firms will default.

## Connections

**Recovery and the timing of default.**

**Recovery assumptions.** Higher recovery reduces the payout on default. To keep the par spread at 420 basis points, the model then needs a higher default intensity. Raising assumed recovery from $40\%$ to $50\%$ increases the five-year risk-neutral default probability.

$$
\begin{aligned}
\lambda&=\frac{0.042}{1-0.50}=0.084,\\
Q(\tau\le5)&=1-e^{-0.084\times5}\approx34.3\%.
\end{aligned}
$$

Estimating how much a creditor might recover requires information about collateral and seniority. A covenant-lite loan, for example, may have few financial maintenance tests yet still restrict new borrowing. If new debt ranks ahead of the existing loan, less may be available for the original creditors.

**Default at or before maturity.** In the intensity model, the reference entity can default before maturity. With $\lambda>0$ and $R<1$ held fixed, the par CDS spread stays at $\lambda(1-R)$ even at very short maturities. What happens to a bond’s credit spread if default is possible only at maturity?

In the basic Merton model, the firm’s only debt is a zero-coupon bond with face value $F>0$. At maturity, bondholders receive $\min(A_T,F)$, where $A_T$ is the value of the firm’s assets. The firm defaults only if $A_T<F$.

Assume a constant risk-free rate. Under the risk-neutral measure $Q$, asset value $A_t$ follows geometric Brownian motion with volatility $\sigma>0$. For fixed $A_0>F$, default requires a fall in log asset value of more than $\log(A_0/F)$. As maturity $T$ shrinks, the mean log return and its standard deviation $\sigma\sqrt T$ both tend to zero while the required drop stays fixed. The normal tail bound then implies that the default probability vanishes faster than $T$.

Bondholders lose at most one unit per unit of face value and lose nothing unless the firm defaults. The expected loss as a fraction of face value therefore satisfies

$$
\ell_T=\frac{E_Q[(F-A_T)^+]}{F}
\le Q(A_T<F)=o(T).
$$

Discount the expected payoff under $Q$ at the risk-free rate. The resulting price is $1-\ell_T$ times the price of a risk-free zero-coupon bond with the same face value and maturity. Their annualized yield spread under continuous compounding is

$$
s_M(T)=-\frac{\log(1-\ell_T)}{T}.
$$

As $\ell_T$ tends to zero, the ratio of $-\log(1-\ell_T)$ to $\ell_T$ tends to one. Since $\ell_T/T\to0$, the annualized spread also tends to zero.

The spread that tends to zero in the Merton model is a yield spread over risk-free debt. The spread that stays constant in the intensity model is the annual premium rate for credit protection.

# 图源 / Figure sources

```tikz fig-funds zh
\begin{tikzpicture}[>=Stealth,every node/.style={font=\footnotesize}]
\definecolor{sea}{HTML}{176455}
\definecolor{rust}{HTML}{893C20}
\definecolor{navy}{HTML}{2C4966}
\node[anchor=west] at (-.1,4.65) {持仓市值与资金来源（亿美元）};
\fill[navy!78] (0,4.09) rectangle (.27,4.36);
\node[anchor=west,text=navy] at (.32,4.22) {原有资金};
\fill[sea!65] (2.6,4.09) rectangle (2.87,4.36);
\node[anchor=west,text=sea] at (2.92,4.22) {回购融资};
\fill[rust!70] (5.35,4.09) rectangle (5.62,4.36);
\node[anchor=west,text=rust] at (5.67,4.22) {追加资金};
\node[anchor=west] at (-.11,3.57) {续作前，折扣率 4\%};
\node[anchor=east] at (8.1,3.57) {$25$};
\fill[navy!78] (0,2.81) rectangle (.32,3.39);
\fill[sea!17] (.32,2.81) rectangle (8,3.39);
\node[text=sea] at (4.16,3.10) {$24$};
\node[anchor=west] at (-.11,2.30) {补钱保留全部债券，折扣率 25\%};
\node[anchor=east] at (8.1,2.30) {$25$};
\fill[navy!78] (0,1.54) rectangle (.32,2.12);
\fill[rust!16] (.32,1.54) rectangle (2,2.12);
\fill[sea!17] (2,1.54) rectangle (8,2.12);
\node[text=rust] at (1.16,1.83) {$5.25$};
\node[text=sea] at (5,1.83) {$18.75$};
\node[anchor=west] at (-.11,1.03) {卖债还款，折扣率 25\%};
\node[anchor=east] at (8.1,1.03) {$4$};
\fill[navy!78] (0,.27) rectangle (.32,.85);
\fill[sea!17] (.32,.27) rectangle (1.28,.85);
\node[text=sea] at (.8,.56) {$3$};
\draw[dashed,draw=black!42] (1.28,.27) rectangle (8,.85);
\node at (4.64,.56) {卖出 $21$};
\node[anchor=west,text=navy] at (-.1,-.12) {三种情况下原有资金均为 1 亿美元};
\end{tikzpicture}
```

```tikz fig-funds en
\begin{tikzpicture}[>=Stealth,every node/.style={font=\footnotesize}]
\definecolor{sea}{HTML}{176455}
\definecolor{rust}{HTML}{893C20}
\definecolor{navy}{HTML}{2C4966}
\node[anchor=west] at (-.1,4.65) {Bond position and funding (USD millions)};
\fill[navy!78] (0,4.09) rectangle (.27,4.36);
\node[anchor=west,text=navy] at (.32,4.22) {Equity};
\fill[sea!65] (2.6,4.09) rectangle (2.87,4.36);
\node[anchor=west,text=sea] at (2.92,4.22) {Repo};
\fill[rust!70] (5.35,4.09) rectangle (5.62,4.36);
\node[anchor=west,text=rust] at (5.67,4.22) {New cash};
\node[anchor=west] at (-.11,3.57) {Original position, 4\% haircut};
\node[anchor=east] at (8.1,3.57) {$2{,}500$};
\fill[navy!78] (0,2.81) rectangle (.32,3.39);
\fill[sea!17] (.32,2.81) rectangle (8,3.39);
\node[text=sea] at (4.16,3.10) {$2{,}400$};
\node[anchor=west] at (-.11,2.30) {Hold all bonds, 25\% haircut};
\node[anchor=east] at (8.1,2.30) {$2{,}500$};
\fill[navy!78] (0,1.54) rectangle (.32,2.12);
\fill[rust!16] (.32,1.54) rectangle (2,2.12);
\fill[sea!17] (2,1.54) rectangle (8,2.12);
\node[text=rust] at (1.16,1.83) {$525$};
\node[text=sea] at (5,1.83) {$1{,}875$};
\node[anchor=west] at (-.11,1.03) {Sell bonds, 25\% haircut};
\node[anchor=east] at (8.1,1.03) {$400$};
\fill[navy!78] (0,.27) rectangle (.32,.85);
\fill[sea!17] (.32,.27) rectangle (1.28,.85);
\node[text=sea] at (.8,.56) {$300$};
\draw[dashed,draw=black!42] (1.28,.27) rectangle (8,.85);
\node at (4.64,.56) {Sold $2{,}100$};
\node[anchor=west,text=navy] at (-.1,-.12) {Initial equity of USD 100 million in each case};
\end{tikzpicture}
```

```tikz fig-liquidity zh
\begin{tikzpicture}[>=Stealth,every node/.style={font=\footnotesize},line width=.65pt]
\definecolor{sea}{HTML}{176455}
\definecolor{rust}{HTML}{893C20}
\tikzset{box/.style={minimum height=.87cm,minimum width=3.25cm,rounded corners=2pt,fill=black!5,align=center}, sub/.style={align=left,text=rust}}
\node[box] (a) at (1.92,4.4) {债价下跌};
\node[box] (b) at (6.34,4.4) {折扣率上调};
\node[box,text=sea,fill=sea!10] (c) at (4.13,2.74) {可借金额减少};
\node[box,text=rust,fill=rust!9] (d) at (4.13,.48) {卖债还款};
\draw[->,sea] (a.south)--(3.42,3.19);
\draw[->,sea] (b.south)--(4.84,3.19);
\draw[->,rust] (c.south)--(d.north) node[midway,right,sub] {到期无钱补足};
\draw[->,rust,rounded corners=4pt] (d.west)--(.23,.48)--(.23,3.46)--(1.12,3.46)--(1.12,3.95);
\node[sub,anchor=west] at (.34,1.65) {卖盘超出原价位\\的买盘};
\end{tikzpicture}
```

```tikz fig-liquidity en
\begin{tikzpicture}[>=Stealth,every node/.style={font=\footnotesize},line width=.65pt]
\definecolor{sea}{HTML}{176455}
\definecolor{rust}{HTML}{893C20}
\tikzset{box/.style={minimum height=.87cm,minimum width=3.25cm,rounded corners=2pt,fill=black!5,align=center}, sub/.style={align=left,text=rust}}
\node[box] (a) at (1.92,4.4) {Bond price falls};
\node[box] (b) at (6.34,4.4) {Haircut rises};
\node[box,text=sea,fill=sea!10] (c) at (4.13,2.74) {Less cash available};
\node[box,text=rust,fill=rust!9] (d) at (4.13,.48) {Sell to repay};
\draw[->,sea] (a.south)--(3.42,3.19);
\draw[->,sea] (b.south)--(4.84,3.19);
\draw[->,rust] (c.south)--(d.north) node[midway,right,sub] {No cash to cover\\the shortfall};
\draw[->,rust,rounded corners=4pt] (d.west)--(.23,.48)--(.23,3.46)--(1.12,3.46)--(1.12,3.95);
\node[sub,anchor=west] at (.34,1.65) {Too few buyers\\at the old price};
\end{tikzpicture}
```
