+++
order = 15
catalog_order = 547
related = ["common-stock", "enterprise-value-bridge", "earnings-per-share", "dividend-yield"]
aliases = ["Preference shares"]
keywords = ["非参与型优先股", "可转换优先股", "non-participating preferred", "Series OO", "优先股股息", "liquidation preference", "其他一级资本"]
passages = [
  { url = "/zh/notebook/stock-types-issuance-trading/#nb-b01-rights", order = 294 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/stock-types-issuance-trading/"
zh = "NB-B01 · 股票的类型、发行与交易形式"
en = "NB-B01 · Share Classes, Issuance and Trading"

[[references]]
author = "State of Delaware"
title = "Delaware General Corporation Law, Subchapter V"
url = "https://delcode.delaware.gov/title8/c001/sc05/index.html"
lang = "en"
locators = [{ locator = "§ 151(c)–(e), dividends, asset distributions and conversion" }]

[[references]]
author = "Morrison Foerster"
title = "Ask a MoFo: Common Provisions in Venture Capital Term Sheets: Liquidation Preference"
url = "https://scaleup.mofo.com/guidance/ask-a-mofo-common-provisions-in-venture-capital-term-sheets-liquidation-preference"
lang = "en"
locators = [{ locator = "Non-participating liquidation preference" }]

[[references]]
author = "JPMorgan Chase & Co."
title = "Prospectus Supplement, Series OO Depositary Shares, 2025"
url = "https://www.sec.gov/Archives/edgar/data/19617/000119312525016271/d887833d424b2.htm"
lang = "en"
locators = [{ locator = "Cover, depositary interest and dividend dates" }, { locator = "Risk Factors, perpetual term and restrictions on redemption" }]

[[references]]
author = "JPMorgan Chase & Co."
title = "Form 8-K, February 4, 2025"
url = "https://www.sec.gov/Archives/edgar/data/19617/000119312525020070/d876756d8k.htm"
lang = "en"
locators = [{ locator = "Items 3.03 and 8.01, Series OO issuance and depositary shares" }]
[[references]]
author = "JPMorgan Chase & Co."
title = "Certificate of Designations, Series OO Preferred Stock, 2025"
url = "https://www.sec.gov/Archives/edgar/data/19617/000119312525020070/d876756dex31.htm"
lang = "en"
locators = [{ locator = "§ 2(a)–(d), dividends, reset and restrictions" }, { locator = "§§ 3–4, liquidation and conversion" }, { locator = "§§ 5–6, voting rights and redemption" }]

[[references]]
author = "Board of Governors of the Federal Reserve System"
title = "Regulation Q, 12 CFR § 217.20"
url = "https://www.federalreserve.gov/frrs/regulations/section-21720-capital-components-and-eligibility-criteria-for-regulatory-capital-instruments.htm"
lang = "en"
locators = [{ locator = "§ 217.20(c)(1)(v)–(vii), additional tier 1 capital" }]

[[references]]
author = "External Reporting Board"
title = "NZ IAS 32, Financial Instruments: Presentation"
url = "https://standards.xrb.govt.nz/standards-navigator/nz-ias-32/"
lang = "en"
locators = [{ locator = "paras. 18(a), 35, AG25–AG26, obligations and distributions" }, { locator = "AG37, mandatory redemption with discretionary dividends" }]

[[references]]
author = "External Reporting Board"
title = "NZ IAS 33, Earnings per Share"
url = "https://standards.xrb.govt.nz/standards-navigator/nz-ias-33/"
lang = "en"
locators = [{ locator = "paras. 10–14, 19–20, basic earnings per share" }]
+++

# 优先股

一位投资人出资 3 亿美元，认购了一家初创公司的全部优先股。后来公司出售，扣除债务和交易费用，留给全体股东的只有 2.8 亿美元。协议约定这次出售按清算处理，投资人有权在普通股股东之前分得至多 3 亿美元。

这位投资人可以分到全部 2.8 亿美元，仍比当初的投入少了 2,000 万美元。优先权规定了谁先分，实际所得还受可分配金额的限制。

## 定义

::: definition [优先股] {#def-preferred}
**优先股**（preferred stock）是依照发行条款享有优先分配权的股份。与[[common-stock|普通股]]相比，优先股可以优先分得股息、清算后的剩余财产或两者。公司清算时，债权人的受偿顺位仍在优先股股东之前。
:::

::: definition [清算优先额] {#def-liquidation-preference}
**清算优先额**是清算时优先股股东有权先于普通股股东分得的约定金额。条款可以规定每股的定额，也可以约定按投资额的倍数计算。未付股息能否另计，取决于发行条款。
:::

::: definition [累积优先股与非累积优先股] {#def-cumulative}
**累积优先股**当期未付的约定股息会结转到以后期间，通常要在普通股分红前补足。**非累积优先股**当期未宣告的股息不结转。已宣告而尚未支付的股息另依条款处理。
:::

## 例子

**股东分得的出售款.**

开头的协议把清算优先额定为初始投资的 1 倍，投资人持有的是非参与型优先股。这意味着投资人若保留优先股，分足约定金额后就不再参与分配，剩下的款项全归普通股股东。

设扣除交易费用后的出售款为 $V$，需先清偿的债务为 $L$，全部优先股的清算优先额为 $F$。若条款允许另计未付股息，记这部分股息为 $A$，假设它既未计入 $F$，也未在 $L$ 中扣除。可供全体股东分配的金额 $S$ 和投资人保留优先股时的所得 $P$ 分别为

$$
\begin{aligned}
S&=\max\{V-L,0\},\\
P&=\min\{S,F+A\}.
\end{aligned}
$$

**保留优先权或转股.** 本例没有未付股息。假设投资人还可以在出售前将优先股全部转为普通股。转股后，投资人放弃清算优先权，持有 $25\%$ 的普通股。以亿美元计，保留优先股的所得 $P$ 与转股所得 $C$ 分别为

$$
P=\min\{S,3\},\qquad C=0.25S.
$$

![横轴为股东可分的金额，纵轴为投资人所得，单位均为亿美元。不转股时所得随可分金额增加，达到 3 后不再增加。转股后分到四分之一，可分金额为 12 时两种选择都得 3。](#fig-conversion)
*实线和虚线代表两种选择，投资人只能选其一。在同一个可分配金额下，哪条线更高，哪种选择就更有利。*

可分的款项达到 3 亿美元，才够付足清算优先额。这时若转股，投资人只能分到 7,500 万美元。要让转股所得也达到 3 亿美元，全体股东可分的金额得达到 $3/0.25=12$ 亿美元。超过这个数，转股更有利。

## 性质

**股息与赎回条款.**

公司出售是否按清算处理，要看具体条款。JPMorgan Chase & Co.（`JPM`）发行的 Series OO 优先股就规定，出售全部或绝大部分资产、合并等交易不视为清算。这个系列也不能转换成普通股。

**整股与存托股.** 2025 年 2 月 4 日，JPM 发行了 30 万股 Series OO 非累积永续优先股，对应 300 万份存托股（depositary shares）。每份存托股代表十分之一股优先股的权益。

每股优先股面值 1 美元，清算优先额为 1 万美元，清算时另计已宣告而未支付的股息。每份存托股对应的清算优先额为 1,000 美元。

**每季股息.** 首次重设前，年派息率为 $6.5\%$，以清算优先额为基数。计算股息时，每月按 30 天、每年按 360 天算。若董事会或获授权的委员会宣告足额派息，一个完整季度每份存托股的税前股息为

$$
1{,}000\times 6.5\%\times\frac{90}{360}
=16.25\ \text{美元}.
$$

首个股息期从 2025 年 2 月 4 日发行当天算起，到 4 月 1 日前结束，不足一个季度。某一期未宣告的股息以后也不补发。

存托股的[[dividend-yield|股息率]]以每份存托股的市价为分母。即使每年的股息金额不变，市价下跌，股息率也会升高。

若尚未赎回，年派息率从 2030 年 4 月 1 日起每五年重设一次，按条款确定的五年期美国国债收益率加 2.152 个百分点计算。

**赎回选择权.** 持有人无权要求 JPM 赎回。按常规条款，JPM 可在 2030 年 4 月 1 日及以后的股息支付日赎回全部或部分优先股，前提是满足适用的监管要求。每股优先股的赎回价为 1 万美元，另加截至赎回日前已宣告而未支付的股息。若发生约定的监管资本事件，JPM 还可能在首次重设前赎回全部优先股。

**利率敏感性.** 为了单看利率的影响，另取一只不能赎回的永续优先股。假设每年末都能收到固定股息 $D>0$，要求回报率为 $y>0$，按年复利折现。每股现值 $P_0$ 和[[yield-curve-and-duration|修正久期]]分别为

$$
\begin{aligned}
P_0(y)&=\sum_{t=1}^\infty\frac{D}{(1+y)^t}
       =\frac{D}{y},\\
-\frac{P_0'(y)}{P_0(y)}&=\frac{1}{y}\ \text{年}.
\end{aligned}
$$

若每年股息为 5 美元，要求回报率为 $5\%$，每股现值是 100 美元，修正久期为 20 年。当要求回报率降到 $4\%$ 时，现值升到 125 美元。

如果发行人有权按约定价格赎回优先股，利率下降时，发行人可能以较低的成本重新融资，赎回旧股。持有人收到赎回款后就不再享有股息，因而赎回条款可能限制股价的上涨空间。

## 关联

**负债、权益与每股收益.**

发行人能否自行决定赎回，会影响优先股在财报中的列示。按 IAS 32，发行人单方面享有的赎回选择权本身不产生现时付款义务。如果发行人必须在指定日期按固定金额用现金赎回，赎回义务就属于金融负债。至于这只优先股是否还含有权益成分，要看股息条款。

按 IAS 33 计算普通股基本[[earnings-per-share|每股收益]]时，已经计入损益的融资费用不再扣除。假设母公司只发行一类普通股，归属于母公司股东的净利润 $I$ 只需扣除列为权益的非参与型优先股股息。记应扣的税后金额为 $D_p$，当期发行在外的普通股加权平均股数为 $\bar N$，则

$$
\mathrm{EPS}_{\mathrm{basic}}=\frac{I-D_p}{\bar N}.
$$

对累积优先股，无论是否宣告，$D_p$ 都包括本期应计的股息。若本期补发以前年度的股息，不重复扣除。对非累积优先股，只扣为本期宣告的股息。

[[enterprise-value-bridge|从企业价值推算普通股价值]]时，也要核对同一项权利是否已扣除。若赎回义务的价值已计入债务，就不能再把这部分金额作为优先股价值扣一次。

## 补充

### 停发股息与银行资本

**派息限制.** 对于最近一个已结束的股息期，如果 JPM 既未足额宣告并支付 Series OO 的股息，也未留足派息款项，那么向普通股股东派发现金股息、回购普通股等就会受到限制。发行条款为某些员工激励计划下的回购等另设了例外。

**特别表决权.** Series OO 股东通常没有表决权。若 JPM 累计至少六个股息期未派息，不论这些期间是否连续，Series OO 股东都可以从下一次股东年会起参与董事选举。他们与当时有权行使同类表决权的其他同顺位优先股股东一起，每年合计选出两名董事。存托股持有人通过存托人行使表决权。

JPM 连续至少四个股息期足额派息后，这项特别表决权终止，以后仍可能再次触发。若 JPM 已赎回全部 Series OO，或已发出全部赎回通知并将足额资金不可撤销地存入信托，表决条款不再适用。

**银行资本.** 按美国联储的资本规则，受其监管的机构要将一项工具计入其他一级资本（AT1），须始终有权取消派息，且不因此构成违约或承担实物支付义务。规则允许限制普通股及同顺位工具的分配。取消派息的自主权只是条件之一，行使这类工具的赎回权还须事先获得联储批准。

**特别赎回.** 按 Series OO 的条款，若发行后发生指定的法规变化等事项，JPM 可能面临无法将清算优先额全额计入 AT1 的风险。一旦 JPM 善意认定这种风险超过轻微程度，就可以在作出认定后 90 天内发出赎回通知，随后整批赎回。此时不能只赎回一部分。

**派息率重设.** 重设时通常采用利率确定日前五个营业日的五年期美国国债恒定期限收益率均值，再加 2.152 个百分点。若优先股仍未赎回且当期股息获宣告，按新派息率计算的首笔股息应于 2030 年 7 月 1 日支付。

### 强制赎回与股息

IAS 32 的应用指南 AG37 另举了一只非累积优先股。发行人必须在五年后用现金赎回，此前是否派息由发行人决定，未付股息不计入赎回额。

这是一项复合金融工具。赎回额的现值构成负债成分，随着赎回日临近，这项负债因折现期缩短而增加，增加额计入利息费用。派发的股息归属于权益成分。若改为未付股息必须计入赎回额，则整项工具都列为金融负债。

# preferred stock

An investor pays USD 300 million for all the preferred shares in a startup. When the company is sold, only USD 280 million is left for shareholders after debt and transaction costs. The agreement treats the sale as a liquidation and entitles the investor to receive up to USD 300 million before common shareholders get anything.

The investor can take the entire USD 280 million and still lose USD 20 million. The preference determines who gets paid first. The proceeds available to shareholders limit what the investor can collect.

## Definition

::: definition [Preferred stock] {#def-preferred}
**Preferred stock** (also called preference shares) gives its holders priority over [[common-stock|common shareholders]] in the distribution of dividends, liquidation proceeds or both, as specified in the terms of issue. Preferred shareholders still rank behind creditors in liquidation.
:::

::: definition [Liquidation preference] {#def-liquidation-preference}
A **liquidation preference** sets the amount that preferred shareholders are entitled to receive ahead of common shareholders in liquidation. It can be a fixed amount per share or a multiple of the amount invested. The terms specify which unpaid dividends, if any, are added.
:::

::: definition [Cumulative and non-cumulative preferred stock] {#def-cumulative}
On **cumulative preferred stock**, missed dividends carry forward under the terms and generally must be made up before the company can pay common dividends. On **non-cumulative preferred stock**, an undeclared dividend does not carry forward. The terms govern the treatment of dividends declared but not yet paid.
:::

## Examples

**Distribution of sale proceeds.**

In the opening example, the agreement grants a preference equal to the original investment, known as a 1× preference. The shares are non-participating. If the investor keeps them and receives the full preference, common shareholders get the rest.

Let $V$ be the sale proceeds after transaction costs, $L$ the amount owed to creditors and $F$ the aggregate liquidation preference. Write $A$ for any unpaid dividends added under the terms. Assume these are neither included in $F$ nor deducted as part of $L$. The total available to shareholders, $S$, and the investor’s proceeds from keeping the preferred shares, $P$, are

$$
\begin{aligned}
S&=\max\{V-L,0\},\\
P&=\min\{S,F+A\}.
\end{aligned}
$$

**Keeping the preference or converting.** Assume there are no unpaid dividends. The investor can instead convert the entire holding into common shares before the sale, giving up the preference in exchange for a $25\%$ common equity stake. In millions of US dollars, the proceeds from keeping the preferred shares ($P$) and from converting ($C$) are

$$
P=\min\{S,300\},\qquad C=0.25S.
$$

![Both axes are in millions of US dollars. The horizontal axis shows proceeds available to all shareholders. The vertical axis shows the investor’s share. Keeping the preferred stock pays up to 300. Converting pays one quarter of the total. Both choices pay 300 when 1,200 is available.](#fig-conversion)
*The solid and dashed lines show mutually exclusive choices. At any given amount available to shareholders, the higher line gives the investor more.*

When shareholders have USD 300 million to divide, there is just enough to pay the preference in full. Converting would yield only USD 75 million. For the investor’s quarter share to reach USD 300 million, the total must reach $300/0.25=1{,}200$ million US dollars. Above USD 1.2 billion, the investor does better by converting.

## Properties

**Dividends and calls.**

A sale need not trigger a liquidation preference. Under the terms of Series OO preferred stock issued by JPMorgan Chase & Co. (`JPM`), neither a merger nor a sale of all or substantially all of the company’s assets counts as a liquidation. Series OO also carries no conversion rights.

**Preferred shares and depositary shares.** On February 4, 2025, JPM issued 300,000 shares of Series OO non-cumulative perpetual preferred stock. Those shares back 3 million depositary shares, each representing a one-tenth interest in a preferred share.

Each preferred share has a par value of USD 1 and a liquidation preference of USD 10,000. Declared but unpaid dividends are added in liquidation. Each depositary share therefore represents USD 1,000 of the preference before any such adjustment.

**Quarterly dividends.** Before the first reset, the annual dividend rate is $6.5\%$ of the liquidation preference. The terms use a 360-day year of twelve 30-day months. If the board or an authorized committee declares a full dividend, the gross payment per depositary share for a full quarter is

$$
1{,}000\times6.5\%\times\frac{90}{360}
=16.25\ \text{USD}.
$$

The first dividend period ran from February 4, 2025, up to but excluding April 1, so it was shorter than a full quarter. Dividends that JPM does not declare for a period do not carry forward.

The [[dividend-yield|dividend yield]] on a depositary share uses its market price as the denominator. For a given annual dividend, a lower market price means a higher yield.

If the shares remain outstanding, the rate resets every five years starting April 1, 2030, to the five-year US Treasury rate defined in the terms plus 2.152 percentage points.

**Issuer call.** Holders cannot demand redemption. Under the regular call provision, JPM may redeem all or part of Series OO on any dividend payment date on or after April 1, 2030, subject to applicable regulatory requirements. The price per preferred share is USD 10,000 plus any declared but unpaid dividends up to but excluding the redemption date. A specified capital treatment event can allow JPM to call the entire series even before the first reset.

**Interest rate sensitivity.** Consider a different perpetual preferred share with no call provision. Assume it pays a fixed dividend $D>0$ at the end of each year without interruption. With an annual effective required return $y>0$, its value $P_0$ and [[yield-curve-and-duration|modified duration]] are

$$
\begin{aligned}
P_0(y)&=\sum_{t=1}^\infty\frac{D}{(1+y)^t}
       =\frac{D}{y},\\
-\frac{P_0'(y)}{P_0(y)}&=\frac{1}{y}\ \text{years}.
\end{aligned}
$$

At a required return of $5\%$, a perpetual preferred share paying USD 5 a year is worth USD 100 and has a modified duration of 20 years. Its value rises to USD 125 if the required return falls to $4\%$.

Now suppose the issuer can call the shares at a specified price. Falling rates may allow it to refinance more cheaply and exercise the call. The holder receives the redemption payment and gives up the remaining stream of dividends. The call provision can therefore limit price appreciation.

## Connections

**Classification and earnings per share.**

Whether the issuer can choose to redeem or must do so affects how it classifies the shares. Under IAS 32, a call option exercisable at the issuer’s discretion does not by itself create a present obligation to pay. Mandatory cash redemption for a fixed amount on a specified date creates a financial liability. The dividend terms help determine whether the instrument also has an equity component.

Under IAS 33, finance costs already recognized in profit or loss are not deducted again in calculating basic [[earnings-per-share|earnings per share]]. Suppose the parent has one class of common stock. The only adjustment to profit attributable to owners of the parent, $I$, is for dividends on non-participating preferred stock classified as equity. Let $D_p$ be the after-tax deduction and $\bar N$ the weighted average number of common shares outstanding during the period. Then

$$
\mathrm{EPS}_{\mathrm{basic}}=\frac{I-D_p}{\bar N}.
$$

For cumulative preferred stock, $D_p$ includes the dividends required for the current period whether declared or not. Paying dividends in arrears for earlier periods does not give rise to a second deduction. For non-cumulative preferred stock, deduct only dividends declared for the current period.

When [[enterprise-value-bridge|deriving the value of common equity from enterprise value]], also check which claims have already been deducted. If the value of a redemption obligation is included in debt, exclude that component from any separate deduction for preferred stock.

## Supplements

### Skipped dividends and bank capital

**Restrictions on distributions.** If JPM has neither declared and paid the full Series OO dividend for the most recently completed dividend period nor set aside enough to pay it, restrictions apply to common cash dividends and share repurchases. The terms contain exceptions, including certain repurchases under employee incentive plans.

**Special voting rights.** Series OO generally carries no voting rights. If JPM misses dividends for at least six periods, consecutive or not, Series OO holders can vote together with holders of equally ranked preferred stock who can exercise similar rights. Together they elect two directors at the next annual meeting and each annual meeting thereafter while the right remains in effect. Depositary shareholders exercise their rights through the depositary.

This right lapses after at least four consecutive periods of full dividend payments and can arise again. The voting provisions cease to apply if JPM redeems the entire series or gives notice of a full call and irrevocably deposits sufficient funds in trust to complete the redemption.

**Bank capital.** Under the Federal Reserve’s capital rules, a regulated institution must have full discretion to cancel dividends on an instrument eligible for additional tier 1 capital (AT1) without triggering default or an obligation to pay in kind. The rules allow restrictions on distributions on common stock and equally ranked instruments. Dividend discretion is only one eligibility condition. Exercising a call on an AT1 instrument requires prior Federal Reserve approval.

**Special call.** Under the Series OO terms, a specified change in law or regulation after issuance, among other events, may put JPM’s ability to count the full liquidation preference toward AT1 at risk. If JPM determines in good faith that the risk is more than insubstantial, it may give notice within 90 days of that determination and subsequently redeem the entire series. A partial call is not available under this provision.

**Rate resets.** The reference rate is normally the average five-year US Treasury constant maturity yield over the five business days preceding the rate determination date. The spread is 2.152 percentage points. If the shares remain outstanding and a dividend is declared, the first scheduled payment date at the new rate is July 1, 2030.

### Mandatory redemption and dividends

IAS 32, paragraph AG37, gives a separate example of a non-cumulative preference share that the issuer must redeem for cash in five years. Until then, the issuer can decide whether to pay dividends. Unpaid dividends do not increase the redemption amount.

The share is a compound financial instrument. The liability component is the present value of the redemption amount, and the unwinding of the discount is recognized as interest expense. Dividends relate to the equity component. If the terms instead require the issuer to add unpaid dividends to the redemption amount, the entire instrument is a financial liability.

# 图源 / Figure sources

```tikz fig-conversion zh
\begin{tikzpicture}[>=Stealth,every node/.style={font=\footnotesize}]
\definecolor{hold}{HTML}{006352}
\definecolor{convertline}{HTML}{A14321}
\draw[hold,line width=1.1pt] (.06,5.52) -- (.75,5.52);
\node[anchor=west,text=hold] at (.78,5.52) {保留优先股};
\draw[draw=convertline,dashed,line width=1.1pt] (3.90,5.52) -- (4.57,5.52);
\node[anchor=west,text=convertline] at (4.6,5.52) {转为普通股};
\node[anchor=west] at (-.33,4.90) {投资人所得（亿美元）};
\draw[gray!52,densely dashed] (.45,3) -- (1.80,3) -- (1.80,0);
\draw[gray!52,densely dashed] (5.85,3) -- (5.85,0);
\draw[gray!40] (.45,4) -- (7.65,4) -- (7.65,0);
\draw[gray!85,->] (.45,0) -- (.45,4.45);
\draw[gray!85,->] (.45,0) -- (8.08,0);
\draw[hold,line width=1.15pt] (.45,0) -- (1.80,3) -- (7.65,3);
\draw[draw=convertline,line width=1.15pt,dashed] (.45,0) -- (7.65,4);
\fill[hold] (1.8,3) circle (1.65pt);
\fill[black!75] (5.85,3) circle (1.65pt);
\node[anchor=south west,text=hold] at (1.69,3.07) {优先额付足};
\node[anchor=north west] at (5.86,2.82) {两者相等};
\node[anchor=east] at (.44,3) {$3$};
\node[anchor=east] at (.44,4) {$4$};
\node[anchor=north] at (.45,0) {$0$};
\node[anchor=north] at (1.8,0) {$3$};
\node[anchor=north] at (5.85,0) {$12$};
\node[anchor=north] at (7.65,0) {$16$};
\node[anchor=north] at (4.1,-.48) {可供全体股东分配的金额（亿美元）};
\end{tikzpicture}
```

```tikz fig-conversion en
\begin{tikzpicture}[>=Stealth,every node/.style={font=\footnotesize}]
\definecolor{hold}{HTML}{006352}
\definecolor{convertline}{HTML}{A14321}
\draw[hold,line width=1.1pt] (.06,5.52) -- (.75,5.52);
\node[anchor=west,text=hold] at (.78,5.52) {Keep preferred};
\draw[draw=convertline,dashed,line width=1.1pt] (3.90,5.52) -- (4.57,5.52);
\node[anchor=west,text=convertline] at (4.6,5.52) {Convert to common};
\node[anchor=west] at (-.33,4.90) {Investor proceeds (USD millions)};
\draw[gray!52,densely dashed] (.45,3) -- (1.80,3) -- (1.80,0);
\draw[gray!52,densely dashed] (5.85,3) -- (5.85,0);
\draw[gray!40] (.45,4) -- (7.65,4) -- (7.65,0);
\draw[gray!85,->] (.45,0) -- (.45,4.45);
\draw[gray!85,->] (.45,0) -- (8.08,0);
\draw[hold,line width=1.15pt] (.45,0) -- (1.80,3) -- (7.65,3);
\draw[draw=convertline,line width=1.15pt,dashed] (.45,0) -- (7.65,4);
\fill[hold] (1.8,3) circle (1.65pt);
\fill[black!75] (5.85,3) circle (1.65pt);
\node[anchor=south west,text=hold] at (1.69,3.07) {Preference paid in full};
\node[anchor=north west] at (5.86,2.82) {Equal};
\node[anchor=east] at (.44,3) {$300$};
\node[anchor=east] at (.44,4) {$400$};
\node[anchor=north] at (.45,0) {$0$};
\node[anchor=north] at (1.8,0) {$300$};
\node[anchor=north] at (5.85,0) {$1{,}200$};
\node[anchor=north] at (7.65,0) {$1{,}600$};
\node[anchor=north] at (4.1,-.48) {Proceeds for all shareholders (USD millions)};
\end{tikzpicture}
```
