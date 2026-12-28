+++
order = 17
catalog_order = 549
related = ["common-stock", "market-capitalization", "dividend-yield", "etf-creation-redemption-and-arbitrage"]
aliases = ["ADR", "美国预托证券"]
keywords = ["ADS", "美国存托股份", "美国存托股", "American depositary shares", "TSM", "2330", "存托比例", "ADR ratio"]
passages = [
  { url = "/zh/notebook/stock-types-issuance-trading/#nb-b01-adr", order = 293 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/stock-types-issuance-trading/"
zh = "NB-B01 · 股票的类型、发行与交易形式"
en = "NB-B01 · Share Classes, Issuance and Trading"

[[references]]
author = "U.S. Securities and Exchange Commission"
title = "Investor Bulletin: American Depositary Receipts"
url = "https://www.sec.gov/files/adr-bulletin.pdf"
lang = "en"
locators = [{ locator = "ADRs, ADSs and the role of the depositary", page = 1 }, { locator = "Levels of ADR programs and fees", page = 2 }]

[[references]]
author = "Taiwan Semiconductor Manufacturing Company Limited and Citibank, N.A."
title = "Amended and Restated Deposit Agreement"
url = "https://www.sec.gov/Archives/edgar/data/1046179/000119380507002923/e602705_ex99-a.txt"
lang = "en"
locators = [{ locator = "§§ 1.03 and 1.05, ADRs and ADSs" }, { locator = "§ 2.13, uncertificated ADSs" }, { locator = "§§ 4.01 and 4.05, cash distributions and currency conversion" }]

[[references]]
author = "Taiwan Semiconductor Manufacturing Company Limited"
title = "2025 Form 20-F"
url = "https://www.sec.gov/Archives/edgar/data/1046179/000162828026025362/tsm-20251231.htm"
lang = "en"
locators = [{ locator = "Cover and Note 21(a), Capital Stock, p. F-52" }, { locator = "Earnings per Equivalent ADS, p. F-8, and Note 27, basic EPS calculation, p. F-64" }, { locator = "Item 9, The Offer and Listing" }, { locator = "Item 10, Depositary Receipts, pp. 63–64" }, { locator = "Item 8, Dividends, and Item 10, Taxation" }, { locator = "Item 12D, Depositary Fees and Charges" }]
+++

# 美国存托凭证

Taiwan Semiconductor Manufacturing Company Limited（TSMC）的[[common-stock|普通股]]在台湾上市，代码是 `2330`。在纽约交易的则是美国存托股（ADS），代码是 `TSM`。年报列出了发行在外的普通股股数和 ADS 份数。把 ADS 换算成普通股后，还要加到普通股总数里吗？

不用。美国存托凭证（ADR）证明持有人拥有多少份 ADS，而这些 ADS 所代表的普通股已经计入总数。

## 定义

::: definition [美国存托凭证] {#def-adr}
**美国存托凭证**（American depositary receipt，ADR）是存托银行签发的可转让凭证，证明持有人拥有一份或多份美国存托股（ADS）。
:::

::: definition [美国存托股] {#def-ads}
**美国存托股**（American depositary share，ADS）是存托银行依存托协议发行的证券。非美国公司的股份存放在存托银行或其托管机构，每份 ADS 代表持有人对这些股份享有的约定权益。依协议，一份 ADS 可对应一股、多股或不足一股。
:::

## 例子

**存托股与普通股的数量.**

市场上常把 ADR 和 ADS 混称。按 TSMC 与 Citibank 的存托协议，一张 ADR 可以记载多份 ADS。ADS 也可以直接登记在存托银行的账簿上，不另发凭证。核对股数时，要看发行在外的 ADS 有多少份。

每份 `TSM` 代表 5 股 `2330`。2025 年末，TSMC 发行在外的普通股中有多大比例已用于存托？

![2025 年末 TSMC 约 259.33 亿股普通股中，约 53.14 亿股对应纽约发行在外的约 10.63 亿份 ADS，占总股数约 20.49%。](#fig-deposited-shares)
*深色部分表示 ADS 所代表的普通股。股数和份数取自 TSMC 2025 年 Form 20-F 封面及附注 21(a)，图中各数分别四舍五入。*

若把全部普通股折合成 ADS，得到 $259.33/5\approx51.87$ 亿份。这个数已经包括实际发行在外的约 10.63 亿份 ADS。若把两者相加，图中的深色部分就会计入两次。

用纽约报价估算市值，要看估的是哪些股份。沿用上述年末股数，设每份 ADS 报价为 $P$ 美元。以亿美元计，发行在外的 ADS 合计市值 $M_{\rm ADS}$ 和按同一报价推算的普通股[[market-capitalization|总市值]] $M_{\rm all}$ 分别为

$$
\begin{aligned}
M_{\rm ADS}&\approx10.63P,\\
M_{\rm all}&\approx51.87P.
\end{aligned}
$$

## 性质

**两地报价与汇率.**

如果改用台湾市场的股价来算，一份 ADS 所代表的普通股值多少美元？设每份 ADS 在纽约报价为 $P$ 美元，对应 $r$ 股普通股。普通股每股报价为 $p$ 元新台币，1 美元可兑换 $S$ 元新台币。记这 $r$ 股普通股的美元价值为 $V$，ADS 相对于这笔价值的折溢价率为 $d$，则

$$
V=\frac{rp}{S},\qquad d=\frac{P}{V}-1.
$$

沿用 `TSM` 的存托比例，另设两组行情来比较汇率的影响。价格和汇率均为假设，未采用年末成交价。第一组中，普通股每股 1,280 元新台币，ADS 每份 210 美元，1 美元可兑换 32 元新台币。于是

$$
\begin{aligned}
V&=\frac{5\times1{,}280}{32}=200,\\
d&=\frac{210}{200}-1=5\%.
\end{aligned}
$$

第一组行情下，ADS 比对应的普通股贵 $5\%$。第二组中，两地股价都不变，1 美元能兑换的金额增至 33.6 元新台币。此时 5 股普通股只值约 190.48 美元，溢价率升到 $10.25\%$。

## 关联

**价差与转换限制.**

按第一组报价，买入 5 股普通股只需折合 200 美元。能不能把它们存入银行，再以 210 美元卖出一份 ADS？这要看存托银行能不能据此增发 ADS，还要看两笔交易能否按预期价格成交。换汇、存托和交易都有成本。

据 TSMC 的 2025 年 Form 20-F，凭存入的普通股增发存托凭证，通常须经台湾金融监督管理委员会核准。一种例外是，先前发行的凭证已经注销，对应的普通股也已提走。若存托协议和托管协议都允许，就可以在腾出的额度内重新发行。

即使有额度，纽约交易时台湾市场可能早已收盘。假如收盘后公司发布了新消息，纽约的报价可能已反映这条消息，台湾的收盘价却还没有。用两个价格算出的溢价就未必能通过交易取得。比较跨市场 ETF 的[[etf-creation-redemption-and-arbitrage|折溢价率]]时，也要看基金持仓和基金份额的定价时点。

## 补充

### 存托计划的级别

美国证券交易委员会（SEC）的投资者公告把 ADR 计划分为三级。一级限于场外交易，二级可以在美国全国性证券交易所挂牌。这两级都不能用于筹资，三级则允许非美国公司公开发行证券筹资。采用二级或三级计划的公司通常向 SEC 提交 Form 20-F 年报。

### 每份收益与股息

假设整个报告期内每份 ADS 对应的普通股数 $r$ 不变。以基本收益为例，记普通股的基本每股收益为 $\mathrm{EPS}$。按相同币种和期间计算，每份 ADS 的基本收益为

$$
E_{\rm ADS}=r\,\mathrm{EPS}.
$$

先把普通股的每股收益四舍五入，可能会影响换算结果。TSMC 的 2025 年报列示普通股基本每股收益为 65.47 元新台币。按这个数换算，每份 ADS 的基本收益为 $65.47\times5=327.35$ 元新台币，年报列的却是 327.37 元。

年报附注 27 列出了计算基本每股收益用的两个数。归属于母公司普通股股东的净利润为 16,976.04 亿元新台币，全年发行在外的普通股加权平均为 259.283 亿股。据此复算，每份 ADS 的基本收益约为

$$
\frac{16{,}976.04}{259.283}\times5
\approx327.36508\ \text{元新台币}.
$$

附注中的两个数也经过舍入，但保留的精度足以复算。把结果四舍五入到小数点后两位，得到的就是年报列示的 327.37 元。若要核对美元列，还要用年报采用的折算汇率。

**现金股息.** 公司派发现金股息后，存托银行按协议办理换汇，再按各持有人在登记日持有的 ADS 份数分配。实际到账金额还受适用的预扣税和费用影响，到账日也可能晚于普通股的股息支付日。

# American depositary receipt

Taiwan Semiconductor Manufacturing Company Limited (TSMC) lists its [[common-stock|common shares]] in Taiwan under `2330` and its American depositary shares (ADSs) in New York under `TSM`. Its annual report gives the number of common shares outstanding and the number of ADSs outstanding. Should you convert the ADSs into common shares and add them to the total?

No. An American depositary receipt (ADR) certifies ownership of ADSs. The common shares backing those ADSs already count toward the total.

## Definition

::: definition [American depositary receipt] {#def-adr}
An **American depositary receipt** (ADR) is a negotiable certificate issued by a depositary bank that evidences ownership of one or more American depositary shares (ADSs).
:::

::: definition [American depositary share] {#def-ads}
An **American depositary share** (ADS) is a security issued by a depositary bank under a deposit agreement. Each ADS represents an interest in shares of a non-U.S. company deposited with the bank or its custodian. The agreement specifies how many shares each ADS represents. This can be one share, several shares or a fraction of a share.
:::

## Examples

**ADSs outstanding and common shares.**

Market participants often use ADR and ADS interchangeably. Under TSMC’s deposit agreement with Citibank, a single ADR may cover several ADSs. The bank can also register ADSs on its books without issuing a certificate. To count the underlying shares, start with the number of ADSs outstanding.

Each `TSM` ADS represents five `2330` shares. What proportion of TSMC’s common shares backed ADSs at the end of 2025?

![At the end of 2025, about 5.314 billion of TSMC’s 25.933 billion common shares backed 1.063 billion ADSs. This was about 20.49% of the total share count.](#fig-deposited-shares)
*The dark segment shows the common shares backing ADSs. The figures are rounded independently, using the cover and Note 21(a) of TSMC’s 2025 Form 20-F.*

Expressing all the common shares in ADS units gives $25.933/5\approx5.187$ billion ADS equivalents. Adding the ADSs actually outstanding to that figure would count the dark segment twice.

What you count depends on what you want to value. Let $P$ be the New York price in U.S. dollars per ADS. Using the year-end counts, we can estimate both the value of the ADSs outstanding ($M_{\rm ADS}$) and the [[market-capitalization|market capitalization]] implied by that price for all common shares ($M_{\rm all}$). In billions of U.S. dollars, these estimates are

$$
\begin{aligned}
M_{\rm ADS}&\approx1.063P,\\
M_{\rm all}&\approx5.187P.
\end{aligned}
$$

## Properties

**Local prices and exchange rates.**

How much are the shares backing one ADS worth in U.S. dollars at the Taiwan price? Suppose each ADS trades at $P$ U.S. dollars in New York and represents $r$ common shares priced at $p$ New Taiwan dollars each. If one U.S. dollar buys $S$ New Taiwan dollars, the dollar value $V$ of the underlying shares and the premium or discount $d$ on the ADS are

$$
V=\frac{rp}{S},\qquad d=\frac{P}{V}-1.
$$

Consider two hypothetical sets of quotes using the five-to-one ratio for `TSM`. Neither set represents year-end market prices. In the first, a common share trades at TWD 1,280, an ADS trades at USD 210 and one U.S. dollar buys TWD 32. Then

$$
\begin{aligned}
V&=\frac{5\times1{,}280}{32}=200,\\
d&=\frac{210}{200}-1=5\%.
\end{aligned}
$$

The ADS trades at a 5% premium in the first scenario. In the second, both stock prices stay the same, but one U.S. dollar buys TWD 33.6. The five shares now cost the equivalent of about USD 190.48, so the premium rises to 10.25%.

## Connections

**Price gaps and conversion limits.**

At the first set of prices, five common shares cost the equivalent of USD 200. Could a trader deposit those shares and sell one ADS for USD 210? That depends on whether the bank can issue an ADS against the deposit and whether the trader can obtain both prices. Currency conversion, issuance and trading also carry costs.

According to TSMC’s 2025 Form 20-F, issuing additional receipts against deposited common shares generally requires specific approval from Taiwan’s Financial Supervisory Commission. One exception applies when existing receipts have been cancelled and the underlying shares withdrawn. If both the deposit and custody agreements allow it, the bank may reissue receipts up to the amount released by those cancellations.

Even if the bank can issue the ADSs, Taiwan’s market may have closed hours before the New York quote. News released since that close may already be reflected in the ADS price. A trader might therefore have no way to capture the apparent premium. A similar timing issue arises when comparing the price of an ETF with the value of its foreign holdings to measure its [[etf-creation-redemption-and-arbitrage|premium or discount]].

## Supplements

### Levels of ADR programs

The U.S. Securities and Exchange Commission (SEC) describes three levels of ADR programs. Level I permits only over-the-counter trading. Level II allows listing on a U.S. national securities exchange. Neither can be used to raise capital. Level III allows a non-U.S. company to raise capital through a public offering. Companies with Level II or III programs generally file annual reports on Form 20-F with the SEC.

### Earnings and dividends per ADS

Suppose each ADS represents $r$ common shares throughout the reporting period. Let $\mathrm{EPS}$ denote basic earnings per common share. For the same period and in the same currency, basic earnings per ADS are

$$
E_{\rm ADS}=r\,\mathrm{EPS}.
$$

Rounding before the conversion can change the result. For 2025, TSMC reported basic EPS of TWD 65.47. On that basis, basic earnings per ADS would be $65.47\times5=327.35$ New Taiwan dollars. The annual report shows TWD 327.37.

According to Note 27, net income available to common shareholders of the parent was TWD 1,697,604 million. The weighted average number of common shares outstanding was 25,928.3 million. Using these figures gives basic earnings per ADS of

$$
\frac{1{,}697{,}604}{25{,}928.3}\times5
\approx327.36508\ \text{TWD}.
$$

The inputs in the note are also rounded, but they retain enough precision for this calculation. Rounding the result to two decimal places gives the reported TWD 327.37. To check the U.S. dollar amount, use the exchange rate in the annual report.

**Cash dividends.** After the company pays a cash dividend on its common shares, the depositary converts the proceeds and distributes them under the agreement in proportion to the number of ADSs each holder owned on the record date. Applicable withholding taxes and fees can reduce the amount received. ADS holders may receive payment later than common shareholders.

# 图源 / Figure sources

```tikz fig-deposited-shares zh
\begin{tikzpicture}[every node/.style={font=\footnotesize,inner sep=0pt}]
\definecolor{adr}{HTML}{005C52}
\definecolor{ord}{HTML}{D7E5EF}
\node at (3.5,2.87) {发行在外的普通股约 259.33 亿股};
\draw[gray] (0,2.36)--(0,2.57)--(7,2.57)--(7,2.36);
\fill[adr] (0,1.55) rectangle (1.4343,2.26);
\fill[ord] (1.4343,1.55) rectangle (7,2.26);
\node[text=white] at (.71715,1.905) {$20.49\%$};
\node at (4.21715,1.905) {其余普通股};
\draw[adr] (.71715,1.55) -- (.71715,1.12) -- (1.03,1.12);
\node[text=adr,anchor=west] at (1.15,1.12) {已存托的普通股约 53.14 亿股};
\draw[adr,->,>=Stealth] (.71715,1.12)--(.71715,.36)--(1.03,.36);
\node[text=adr,anchor=west] at (1.15,.36) {对应约 10.63 亿份 ADS};
\end{tikzpicture}
```

```tikz fig-deposited-shares en
\begin{tikzpicture}[every node/.style={font=\footnotesize,inner sep=0pt}]
\definecolor{adr}{HTML}{005C52}
\definecolor{ord}{HTML}{D7E5EF}
\node at (3.5,2.87) {25.933 billion common shares outstanding};
\draw[gray] (0,2.36)--(0,2.57)--(7,2.57)--(7,2.36);
\fill[adr] (0,1.55) rectangle (1.4343,2.26);
\fill[ord] (1.4343,1.55) rectangle (7,2.26);
\node[text=white] at (.71715,1.905) {$20.49\%$};
\node at (4.21715,1.905) {Other common shares};
\draw[adr] (.71715,1.55) -- (.71715,1.12) -- (1.03,1.12);
\node[text=adr,anchor=west] at (1.15,1.12) {5.314 billion shares on deposit};
\draw[adr,->,>=Stealth] (.71715,1.12)--(.71715,.36)--(1.03,.36);
\node[text=adr,anchor=west] at (1.15,.36) {1.063 billion ADSs outstanding};
\end{tikzpicture}
```
