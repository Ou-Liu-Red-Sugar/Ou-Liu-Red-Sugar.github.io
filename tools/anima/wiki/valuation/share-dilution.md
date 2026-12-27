+++
order = 20
catalog_order = 534
related = ["share-repurchase", "stock-based-compensation", "earnings-per-share", "common-stock"]
aliases = ["持股比例稀释", "股份稀释", "share dilution", "equity dilution", "stock dilution"]
keywords = ["股权摊薄", "库存股法", "treasury stock method"]
passages = [
  { url = "/zh/notebook/facts-judgments-price-firewall/#nb-a05-price-channels", order = 211 },
  { url = "/zh/notebook/shareholder-returns-buybacks-issuance/#nb-s02-issuance", order = 291 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/shareholder-returns-buybacks-issuance/"
zh = "NB-S02 · 股东回报：分红、回购与增发"
en = "NB-S02 · Dividends, Buybacks and Issuance"

[[sources]]
collection = "notebook"
url = "/zh/notebook/facts-judgments-price-firewall/"
zh = "NB-A05 · 事实、推算与经营判断"
en = "NB-A05 · Facts, Calculations and Business Judgment"

[[references]]
author = "External Reporting Board"
title = "NZ IAS 33 Earnings per Share"
url = "https://standards.xrb.govt.nz/standards-navigator/nz-ias-33/"
lang = "en"
locators = [
  { locator = "Paragraphs 36, 41–47A and A3" },
]

[[references]]
author = "Financial Reporting Council"
title = "Earnings per Share (IAS 33), September 2022"
url = "https://media.frc.org.uk/documents/Earnings_per_Share_IAS_33.pdf"
lang = "en"
locators = [
  { page = 21, locator = "§ 9, Definition of dilutive and antidilutive, example" },
]

[[references]]
author = "Aswath Damodaran"
title = "Dealing with Warrants, Convertibles and other Equity Securities in Valuation"
url = "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/lectures/eqshare.htm"
lang = "en"
locators = [
  { locator = "Steps 2–4" },
]

[[references]]
author = "IFRS Foundation"
title = "IFRS 2 Share-based Payment"
url = "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-2-share-based-payment/"
lang = "en"
locators = [
  { locator = "About" },
]
+++

# 股权稀释

一家公司发行在外的普通股有 1 亿股，你持有其中的 1,000 万股，占 $10\%$。公司向其他人增发 2,000 万股后，你手里仍是这 1,000 万股，持股比例却降到了约 $8.33\%$。这就是**股权稀释**。持股比例下降，手里这些股票的总价值也会跟着下降吗？

## 定义

公司增发股份，使原股东的持股比例下降，就发生了**股权稀释**。

设公司只发行一类[[common-stock|普通股]]，同股同权。增发前，发行在外的普通股有 $N_0$ 股，你持有其中的 $n>0$ 股。公司向其他人增发 $\Delta N>0$ 股，你持有的股数不变。若没有其他股数变动，你在增发前后的持股比例分别为
$$
s_0=\frac n{N_0},\qquad s_1=\frac n{N_0+\Delta N}.
$$

## 例子

增发后，你在公司所占的份额小了，公司却多了一笔现金。公司每发行一股新股，要净得多少钱，才能让你手里的股票保持原来的价值？

记增发前每股内在价值为 $V_0$ 美元。扣除发行费用后，公司每发行一股新股净得 $P$ 美元。假设原有业务的价值不变，公司每净得 1 美元，普通股总价值也增加 1 美元。由此可以算出增发后的每股内在价值 $V_1$ 和每股价值的变化。
$$
\begin{aligned}
V_1&=\frac{N_0V_0+\Delta N\,P}{N_0+\Delta N},\\
V_1-V_0&=\frac{\Delta N}{N_0+\Delta N}(P-V_0).
\end{aligned}
$$
若公司每股净得的金额恰好等于增发前的每股内在价值，持股比例虽然下降，每股价值却不变。每股净额高于或低于原来的每股内在价值，每股价值就会相应地上升或下降。

仍用开头的股数。假设增发前每股值 20 美元，原有 1 亿股合计值 20 亿美元。同样增发 2,000 万股，若公司每股净得 30 美元或 8 美元，你手里的股票分别值多少？先算增发后的每股价值。下式中，股权总价值以亿美元计，股数以亿股计，每股价值以美元计。
$$
\begin{aligned}
\frac{20+0.2\times30}{1.2}&\approx21.67,\\
\frac{20+0.2\times8}{1.2}&=18.
\end{aligned}
$$

两种情形下，你的持股比例都降到了约 $8.33\%$。你手里的 1,000 万股原来共值 2 亿美元。公司每股净得 30 美元时，这些股票的总价值升至约 2.17 亿美元。公司每股净得 8 美元时，总价值则降至 1.8 亿美元。

## 性质

**股数与持股比例.** 发行在外的股数增加，原股东的持股比例就一定会下降吗？假如上例中你也认购了新股的 $10\%$，就会持有 1,200 万股，占增发后 1.2 亿股的 $10\%$。公司[[stock-split|拆股]]时，各股东持有的股数也随总股数同比例增加，持股比例不变。

如果公司年年向别人增发，你一直持有原来的股数呢？这次仍从最初的 $10\%$ 算起。假设每年末发行在外的股数都比上年末净增 $3\%$，十年后你的持股比例为
$$
\frac{10\%}{1.03^{10}}\approx7.44\%.
$$
这相当于最初持股比例的 $74.4\%$。

股数逐年增加，每股[[free-cash-flow|股权自由现金流]]会怎样变化？假设基年的股权自由现金流为正，每年都按年末股数计算每股金额。要让每股金额保持不变，公司的股权自由现金流总额就得跟股数一样，每年增长 $3\%$。这样一来，第十年的股权自由现金流总额比基年增长了
$$
1.03^{10}-1\approx34.4\%.
$$

**期权与稀释每股收益.** 以上用的都是实际发行在外的股数。期权持有人还没行权，现有股东的持股比例也没变，为什么报表中的稀释[[earnings-per-share|每股收益]]却可能低于基本每股收益？

再看另一家公司。它全年发行在外的普通股一直是 1 亿股。另有 1,000 万份期权在年初已经归属，全年有效且都未行权。每份期权可以按 12 美元买一股，持有人无须再提供服务或支付其他对价。股票全年的平均市价为 20 美元。

按**库存股法**计算稀释每股收益时，先假定这些期权在年初全部行权。公司就要发行 1,000 万股，收到的行权款按全年平均市价只够买回 600 万股。两者的差额就是假定行权带来的净增股数。以万股计，得到
$$
1{,}000-1{,}000\times\frac{12}{20}=400.
$$
这里的行权和[[share-repurchase|回购]]都是计算假设。实际发行在外的股数仍为 1 亿股。

这 400 万股要不要计入稀释每股收益的分母？按新西兰会计准则 NZ IAS 33 第 41–43 段，判断依据是归属于母公司普通股股东的持续经营每股损益。只有当假定行权使持续经营每股收益下降或每股亏损扩大时，才计入这些股份。

假设公司持续经营盈利 1.04 亿美元，终止经营亏损 1.56 亿美元，两项税后损益都归属于母公司普通股股东。公司没有其他潜在普通股，行权也不改变损益。

计算基本每股收益时，全年加权平均股数为 1 亿股。若计入假定行权净增的 400 万股，分母就增至 1.04 亿股。分别按这两个股数计算持续经营每股收益。下式中，利润以亿美元计，股数以亿股计，每股收益以美元计。
$$
\frac{1.04}{1}=1.04,\qquad\frac{1.04}{1.04}=1.00.
$$
假定行权后，持续经营每股收益下降了。这批期权有稀释作用，计算终止经营和全年合计的稀释每股收益时，也要用 1.04 亿股。

![基本每股收益与稀释每股收益的分母分别为 1 亿股和 1.04 亿股。以美元计，持续经营为 1.04 和 1.00，终止经营为负 1.56 和负 1.50，全年合计为负 0.52 和负 0.50。](#fig-1)
*第一行的持续经营每股收益决定是否计入净增的 400 万股。虽然最后一行的每股亏损缩小了，计算时仍沿用第一行的分母。*

公司全年合计亏损 5,200 万美元。把同一笔亏损分摊到更多股份上，全年每股亏损就从 0.52 美元缩小到 0.50 美元。

## 关联

报表中假定期权行权，是为了计算当期的稀释每股收益。要从[[enterprise-value-bridge|企业价值算到今天的每股价值]]，则要看估值时怎样处理未行权的员工期权。如果已从股权总价值中扣除这批期权的估计价值，剩余价值就按估值日实际发行在外的普通股股数分摊。再把假定行权的新增股数算进去，就会把同一批期权的影响计两次。

如果假设一笔可转债在估值日立即全部转股，就要把转股新增的股份计入总股数。这时不再从企业价值中扣除这笔可转债的债权和转股权价值。

开头的公司发行新股，换来的是现金。若公司用[[stock-based-compensation|股权激励]]换取员工服务，即使股份归属当天没有现金入账，员工提供的服务也是对价。

# ownership dilution

You own 10 million of a company’s 100 million outstanding common shares, a $10\%$ stake. The company issues 20 million new shares to other investors. You still hold 10 million shares, but your stake has fallen to about $8.33\%$. This is **ownership dilution**. Are your shares now worth less in total?

## Definition

**Ownership dilution** occurs when an issue of new shares reduces an existing shareholder’s percentage stake in a company.

Suppose the company has a single class of [[common-stock|common stock]] with equal rights per share. You hold $n>0$ of the $N_0$ shares outstanding. The company issues $\Delta N>0$ shares to other investors. If your holding stays at $n$ shares and there are no other changes to the share count, your ownership fractions before and after the issue are
$$
s_0=\frac n{N_0},\qquad s_1=\frac n{N_0+\Delta N}.
$$

## Examples

You own a smaller fraction of the company, but the company has received cash for the new shares. How much must it receive per new share, net of costs, for your shares to retain their original value?

Let $V_0$ be the intrinsic value per share before the issue and $P$ the net proceeds per new share after issuance costs. Assume the value of existing operations stays the same and the net cash proceeds add to the value of common equity dollar for dollar. We can then calculate the intrinsic value per share after the issue, $V_1$, and the change in that value.
$$
\begin{aligned}
V_1&=\frac{N_0V_0+\Delta N\,P}{N_0+\Delta N},\\
V_1-V_0&=\frac{\Delta N}{N_0+\Delta N}(P-V_0).
\end{aligned}
$$
If net proceeds per new share equal the original intrinsic value per share, your ownership percentage falls but the value per share stays the same. Higher net proceeds per share raise that value. Lower proceeds reduce it.

Suppose the original 100 million shares are worth USD 20 each, or USD 2 billion in total. The company issues 20 million new shares. Consider two cases, one with net proceeds of USD 30 per share and the other with USD 8. How much are your shares worth in each case? First calculate the post-issue value per share in US dollars. The equity values and share counts below are both in millions.
$$
\begin{aligned}
\frac{2{,}000+20\times30}{120}&\approx21.67,\\
\frac{2{,}000+20\times8}{120}&=18.
\end{aligned}
$$

In both cases you own about $8.33\%$ of the company. Your 10 million shares were worth USD 200 million before the issue. They are now worth about USD 217 million if net proceeds are USD 30 per new share, or USD 180 million if net proceeds are USD 8.

## Properties

**Share count and ownership.** Does a larger share count always dilute existing shareholders? If you had bought $10\%$ of the new shares in the example, you would own 12 million of the 120 million shares outstanding, still a $10\%$ stake. In a pro rata [[stock-split|stock split]], each holding increases in proportion to the total share count, so ownership percentages stay the same.

What if the company issues shares to other investors every year while you keep the same number of shares? Start again with a $10\%$ stake. If the number of shares outstanding at year-end grows by $3\%$ each year, after ten years your percentage stake is
$$
\frac{10\%}{1.03^{10}}\approx7.44\%.
$$
Your ownership percentage is now about $74.4\%$ of what it was at the start.

What happens to [[free-cash-flow|free cash flow to equity]] per share? Suppose total free cash flow to equity is positive in the base year. Using year-end share counts, the company would have to grow that cash flow by $3\%$ a year to keep the amount per share constant. By year ten the required increase over the base year is
$$
1.03^{10}-1\approx34.4\%.
$$

**Options and diluted EPS.** So far we have used actual shares outstanding. If option holders have yet to exercise and ownership percentages have not changed, why might diluted [[earnings-per-share|earnings per share]] (EPS) already be lower than basic EPS?

Consider another company with 100 million common shares outstanding throughout the year. It has 10 million options that were already vested at the start of the year and remained outstanding and unexercised all year. Each entitles the holder to buy one share for USD 12. No further services or other consideration are due. The average market price for the year is USD 20.

Suppose all the options were exercised at the start of the year. The company would issue 10 million shares and the proceeds would cover the cost of buying back 6 million shares at the average market price. Under the **treasury stock method**, the difference is the incremental share count. In millions of shares, it is
$$
10-10\times\frac{12}{20}=4.
$$
Both the exercise and the [[share-repurchase|repurchase]] are hypothetical. The actual number of shares outstanding remains 100 million.

Do those 4 million shares count toward diluted EPS? Under paragraphs 41–43 of NZ IAS 33, the test uses earnings from continuing operations attributable to ordinary shareholders of the parent. Include the shares only if assumed exercise reduces earnings per share or increases loss per share from continuing operations.

Suppose the company earns USD 104 million from continuing operations and loses USD 156 million from discontinued operations. Both figures are after tax and attributable to ordinary shareholders of the parent. Exercise would not affect earnings, and there are no other potential ordinary shares.

The weighted average share count for basic EPS is 100 million. Adding the 4 million shares brings the count to 104 million. We can now compare EPS from continuing operations in US dollars, using millions of dollars for earnings and millions of shares for the denominator.
$$
\frac{104}{100}=1.04,\qquad\frac{104}{104}=1.00.
$$
Assumed exercise lowers EPS from continuing operations, so the options are dilutive. The company therefore also uses 104 million shares to calculate diluted EPS for discontinued operations and for the year as a whole.

![Basic and diluted EPS use 100 million and 104 million shares respectively. In US dollars, the amounts are 1.04 and 1.00 for continuing operations, negative 1.56 and negative 1.50 for discontinued operations, and negative 0.52 and negative 0.50 overall.](#fig-1)
*The first row, continuing operations, determines whether to include the 4 million shares. The smaller loss per share in the last row does not change that decision.*

The company’s net loss for the year is USD 52 million. Spreading the same loss over more shares reduces the loss per share from USD 0.52 to USD 0.50.

## Connections

The company assumes exercise to calculate diluted EPS for the reporting period. When [[enterprise-value-bridge|converting enterprise value to value per share]] today, check how the valuation treats outstanding employee options. If you have deducted their estimated value from total equity value, divide the remainder by the actual number of common shares outstanding on the valuation date. Adding incremental shares as well would count the same options twice.

Suppose instead that a company has issued convertible bonds. If you assume full conversion on the valuation date, include the shares issued on conversion in the share count. In that case, do not deduct the value of either the debt component or the conversion rights from enterprise value.

In the opening example, the company receives cash for the new shares. With [[stock-based-compensation|employee equity awards]], employees provide services in exchange for shares even if no cash changes hands at vesting.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[x=1cm,y=1cm,every node/.style={font=\large,inner sep=1pt}]
  \definecolor{sea}{HTML}{126453}
  \definecolor{ink}{HTML}{354D61}
  \fill[sea!10] (0,1.46) rectangle (9.2,2.12);
  \draw[black!40] (0,.72)--(9.2,.72);
  \node[anchor=west,text=ink] at (.1,2.9) {每股收益（美元）};
  \node[text=ink] at (4.95,2.9) {基本};
  \node[text=ink] at (7.85,2.9) {稀释};
  \node[text=ink,font=\normalsize] at (4.95,2.4) {1 亿股};
  \node[text=ink,font=\normalsize] at (7.85,2.4) {1.04 亿股};
  \node[anchor=west,text=sea] at (.1,1.79) {持续经营};
  \node[anchor=west] at (.1,1.1) {终止经营};
  \node[anchor=west] at (.1,.32) {全年合计};
  \node[anchor=east,text=sea] at (5.5,1.79) {$1.04$};
  \node[anchor=east,text=sea] at (8.4,1.79) {$1.00$};
  \node[anchor=east] at (5.5,1.1) {$-1.56$};
  \node[anchor=east] at (8.4,1.1) {$-1.50$};
  \node[anchor=east] at (5.5,.32) {$-0.52$};
  \node[anchor=east] at (8.4,.32) {$-0.50$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[x=1cm,y=1cm,every node/.style={font=\large,inner sep=1pt}]
  \definecolor{sea}{HTML}{126453}
  \definecolor{ink}{HTML}{354D61}
  \fill[sea!10] (0,1.46) rectangle (9.2,2.12);
  \draw[black!40] (0,.72)--(9.2,.72);
  \node[anchor=west,text=ink] at (.1,2.9) {USD per share};
  \node[text=ink] at (4.95,2.9) {Basic};
  \node[text=ink] at (7.85,2.9) {Diluted};
  \node[text=ink,font=\normalsize] at (4.95,2.4) {100M shares};
  \node[text=ink,font=\normalsize] at (7.85,2.4) {104M shares};
  \node[anchor=west,text=sea] at (.1,1.79) {Continuing};
  \node[anchor=west] at (.1,1.1) {Discontinued};
  \node[anchor=west] at (.1,.32) {Total};
  \node[anchor=east,text=sea] at (5.5,1.79) {$1.04$};
  \node[anchor=east,text=sea] at (8.4,1.79) {$1.00$};
  \node[anchor=east] at (5.5,1.1) {$-1.56$};
  \node[anchor=east] at (8.4,1.1) {$-1.50$};
  \node[anchor=east] at (5.5,.32) {$-0.52$};
  \node[anchor=east] at (8.4,.32) {$-0.50$};
\end{tikzpicture}
```
