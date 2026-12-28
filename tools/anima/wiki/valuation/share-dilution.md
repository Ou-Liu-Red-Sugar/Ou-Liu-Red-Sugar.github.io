+++
order = 20
catalog_order = 534
related = ["share-repurchase", "stock-based-compensation", "earnings-per-share", "common-stock"]
aliases = ["持股比例稀释", "股份稀释", "share dilution", "equity dilution", "stock dilution"]
keywords = ["股权摊薄", "库存股法", "treasury stock method", "无现金行权", "cashless exercise", "客户认股权证", "customer warrant", "GNRC"]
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
  { locator = "Paragraphs 19–20, 36–38, 41–47A and A3" },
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

[[references]]
author = "External Reporting Board"
title = "NZ IAS 32 Financial Instruments: Presentation"
url = "https://standards.xrb.govt.nz/standards-navigator/nz-ias-32/"
lang = "en"
locators = [{ locator = "Paragraphs 33–34, treasury shares" }]

[[references]]
author = "Generac Holdings Inc."
title = "Form 8-K, agreement with Amazon.com, Inc."
url = "https://www.sec.gov/Archives/edgar/data/1474735/000143774926030550/gnrc20260915_8k.htm"
lang = "en"
locators = [{ locator = "Item 1.01, supply agreement and issuance of a customer warrant" }]

[[references]]
author = "Generac Holdings Inc."
title = "Warrant to Purchase Common Stock, September 16, 2026"
url = "https://www.sec.gov/Archives/edgar/data/1474735/000143774926030550/ex_1016888.htm"
lang = "en"
locators = [{ locator = "Exhibit 4.1, §§ 1–2, exercise price, cash and cashless exercise" }, { locator = "§§ 3–5 and 9, issuance, fractional shares and restrictions" }, { locator = "§ 19, 30-Day VWAP, Cashless Exercise Ratio and Vesting Event" }]
+++

# 股权稀释

一家公司发行在外的普通股有 1 亿股，你持有其中的 1,000 万股，占 $10\%$。公司向其他人增发了 2,000 万股。你一股也没卖，持股比例却降到了约 $8.33\%$。这就是**股权稀释**。你手里这些股票的总价值也会跟着下降吗？

## 定义

公司发行在外的普通股增加，某位原股东的持股比例因而下降，就发生了**股权稀释**。

设公司只有一类[[common-stock|普通股]]，同股同权。原来发行在外的普通股有 $N_0$ 股，你持有其中的 $n>0$ 股。若发行在外的普通股增加了 $\Delta N>0$ 股，而你持有的股数不变，变动前后你的持股比例分别为
$$
s_0=\frac n{N_0},\qquad s_1=\frac n{N_0+\Delta N}.
$$

## 例子

**增发后的每股价值.**

开头那次增发，你没有认购新股。你的持股比例下降了，公司却收到了一笔现金。扣除发行费用后，公司每发行一股要净得多少钱，才能让你手里的股票保持原来的价值？

记增发前每股内在价值为 $V_0$ 美元，公司每发行一股新股的净所得为 $P$ 美元。假设原有业务和其他索取权的价值不变，公司每净得 1 美元，普通股总价值也增加 1 美元。由此可以算出增发后的每股内在价值 $V_1$ 及其变化。
$$
\begin{aligned}
V_1&=\frac{N_0V_0+\Delta N\,P}{N_0+\Delta N},\\
V_1-V_0&=\frac{\Delta N}{N_0+\Delta N}(P-V_0).
\end{aligned}
$$
当 $P=V_0$ 时，你的持股比例虽然下降，每股价值却不变。如果公司每股净得的金额高于原来的每股内在价值，增发后每股价值就会上升。若低于原值，每股价值就会下降。

仍用开头的股数。假设增发前每股值 20 美元，原有 1 亿股合计值 20 亿美元。公司增发 2,000 万股，每股净得 30 美元或 8 美元。两种情形下，你手里的股票分别值多少？先算增发后的每股价值。下式中，普通股总价值以亿美元计，股数以亿股计，每股价值以美元计。
$$
\begin{aligned}
\frac{20+0.2\times30}{1.2}&\approx21.67,\\
\frac{20+0.2\times8}{1.2}&=18.
\end{aligned}
$$

两种情形下，你的持股比例都降到了约 $8.33\%$。你手里的 1,000 万股原来共值 2 亿美元。公司每股净得 30 美元时，这些股票的总价值升至约 2.17 亿美元。若每股只净得 8 美元，总价值则降至 1.8 亿美元。

公司也可以用股票换取员工提供的服务。这类[[stock-based-compensation|股份支付]]既可以用新股，也可以用公司以前[[share-repurchase|回购]]的库存股。库存股由公司持有时不计入发行在外的股数，转给员工后才重新计入。

## 性质

**持股比例与稀释每股收益.**

回到开头那次增发。假如你认购了这批新股的 $10\%$，就会持有 1,200 万股，占增发后 1.2 亿股的 $10\%$。公司[[stock-split|拆股]]时，各股东持有的股数也随总股数同比例增加，持股比例不变。

如果公司年年向别人增发，你一直持有原来的股数呢？仍从最初的 $10\%$ 算起。假设每年末发行在外的股数都比上年末净增 $3\%$，十年后你的持股比例为
$$
\frac{10\%}{1.03^{10}}\approx7.44\%.
$$
这相当于最初持股比例的 $74.4\%$。

假设基年的[[free-cash-flow|股权自由现金流]]为正，每年都按年末股数计算每股金额。股数年年增加，总额若不变，每股对应的金额就会逐年减少。要让每股金额保持不变，公司的股权自由现金流总额就得跟股数一样，每年增长 $3\%$。到第十年，总额需比基年增长
$$
1.03^{10}-1\approx34.4\%.
$$

**尚未行权的期权.** 以上用的都是实际发行在外的股数。期权持有人还没行权，现有股东的持股比例也没变，为什么报表中的稀释[[earnings-per-share|每股收益]]却可能低于基本每股收益？

再看另一家公司。它全年发行在外的普通股一直是 1 亿股。另有 1,000 万份期权在年初就已归属，全年有效且都未行权。每份期权可以按 12 美元买一股，持有人无须再提供服务或支付其他对价。股票全年的平均市价为 20 美元。

按**库存股法**计算稀释每股收益时，先假定持有人在年初全部行权，公司为此发行 1,000 万股。再假定公司用收到的全部行权款按全年平均市价回购股票，就能买回 600 万股。以万股计，假定行权带来的净增股数为
$$
1{,}000-1{,}000\times\frac{12}{20}=400.
$$
这里的行权和回购都是计算假设。实际发行在外的股数仍为 1 亿股。

这 400 万股要不要计入稀释每股收益的分母？按新西兰会计准则 NZ IAS 33 第 41–43 段，判断依据是归属于母公司普通股股东的持续经营每股损益。只有当假定行权使持续经营每股收益下降或每股亏损扩大时，才计入这些股份。

假设公司持续经营盈利 1.04 亿美元，终止经营亏损 1.56 亿美元，两项税后损益都归属于母公司普通股股东。公司没有其他潜在普通股，行权也不改变损益。

计算基本每股收益时，全年加权平均股数为 1 亿股。若计入假定行权净增的 400 万股，分母就增至 1.04 亿股。用这两个分母分别计算持续经营每股收益。下式中，利润以亿美元计，股数以亿股计，每股收益以美元计。
$$
\frac{1.04}{1}=1.04,\qquad\frac{1.04}{1.04}=1.00.
$$
假定行权后，持续经营每股收益下降了。这批期权有稀释作用，所以计算终止经营和全年合计的稀释每股收益时，也要用 1.04 亿股。

![基本每股收益与稀释每股收益的分母分别为 1 亿股和 1.04 亿股。以美元计，持续经营为 1.04 和 1.00，终止经营为负 1.56 和负 1.50，全年合计为负 0.52 和负 0.50。](#fig-1)
*是否计入这 400 万股，取决于第一行持续经营每股收益的变化。最后一行的每股亏损虽然缩小了，计算时仍沿用第一行的分母。*

公司全年合计亏损 5,200 万美元。把同一笔亏损分摊到更多股份上，全年每股亏损就从 0.52 美元缩小到 0.50 美元。

## 关联

**估值中的股数.**

报表中的稀释每股收益用的是报告期的加权平均股数，其中可能包含假定行权带来的增量。要从[[enterprise-value-bridge|企业价值算到今天的每股价值]]，该用哪个股数？

以尚未行权的认股权证或员工期权为例。若已从股权总价值中扣除这些权利的估计价值，就按估值日实际发行在外的普通股股数分摊余额。若再把假定行权的新增股数计入分母，就把同一批权利的影响算了两次。

再看可转债。假设这笔可转债在估值日全部转为普通股，债务就此结清，公司无须另付现金。分母要加上转股新增的股数。债权和转股权都已消灭，计算普通股总价值时也就无须再从企业价值中扣除这两项。

## 补充

### 客户行权与实际发行的股数

上例中的 400 万股是计算稀释每股收益时假定增加的股数。再看另一家公司发给客户的认股权证。持有人实际行权时，公司要发行多少股？

2026 年 9 月 16 日，Generac Holdings Inc.（`GNRC`）与 Amazon.com, Inc.（`AMZN`）签订长期供货协议，约定由 `GNRC` 为 Amazon 的数据中心供应备用发电机。当天，`GNRC` 向 Amazon 的全资子公司 Amazon.com NV Investment Holdings LLC 签发了一份认股权证。按最初的条款，这家子公司有权以每股 200.9266 美元认购至多 1,693,745 股 `GNRC` 普通股。

认购其中 307,954 股的权利在签约时就已归属。其余认股权通常按 `GNRC` 及其关联公司的收款进度分批归属。这里只计算 Amazon 及其关联公司自行支付或由他人代付的相关发电机货款，还要按约扣除税费、运费、退款等。

按权证第 19 条，计入归属进度的累计收款以 80 亿美元为限。公开合同没有披露每档的收款门槛和对应股数，无法根据预计供货额按比例推算会有多少认股权归属。

认股权归属时，持有人取得的是买股的权利。只要还没行权，`GNRC` 就没有为此发行股票，原股东的持股比例也不会因归属而下降。

假设持有人一次行使部分已归属的认股权，这部分权利对应 1 万股。其他行权条件都已满足，行权价和股数均未调整。若选择**现金行权**，持有人须向 `GNRC` 支付行权款。以美元计，金额为
$$
10{,}000\times200.9266=2{,}009{,}266.
$$
`GNRC` 据此发行 1 万股。

持有人也可以选择**无现金行权**，少拿一部分股份来抵付行权款。按这份权证的约定，折算用的是行权日前 30 个交易日的成交量加权平均价。计算时不含行权当日，均价四舍五入到美分。假设均价为每股 250 美元，从 1 万股中扣除行权款折合的股数后，还剩
$$
10{,}000-\frac{2{,}009{,}266}{250}=1{,}962.936.
$$
按合同舍去不足一股的部分，`GNRC` 只需发行 1,962 股。

按合同约定，持有人办妥行权手续，`GNRC` 收到行权款或无现金行权通知，股份就视为在当日营业结束时发行。登记可以稍后完成。

无现金行权的算法看起来像库存股法，但这里用合同约定的均价确定实际发行的股数。两种方式行使的都是同一部分认股权。假设没有其他股数变动，持股比例公式中的 $\Delta N$ 在现金行权时为 1 万股，在无现金行权时为 1,962 股。

# ownership dilution

You own 10 million of a company’s 100 million outstanding common shares, a $10\%$ stake. The company issues 20 million new shares to other investors. You have not sold a single share, yet your stake has fallen to about $8.33\%$. This is **ownership dilution**. Are your shares now worth less in total?

## Definition

**Ownership dilution** occurs when an increase in the number of common shares outstanding reduces an existing shareholder’s percentage stake in the company.

Suppose the company has a single class of [[common-stock|common stock]] with equal rights per share. You own $n>0$ of the $N_0$ shares outstanding. If the number of shares outstanding increases by $\Delta N>0$ and your holding stays at $n$ shares, your ownership fractions before and after the increase are
$$
s_0=\frac n{N_0},\qquad s_1=\frac n{N_0+\Delta N}.
$$

## Examples

**Value per share after a new issue.**

In the opening example, you bought none of the new shares. Your stake fell, but the company raised cash. How much must the company receive per new share after expenses for your holding to retain its value?

Let $V_0$ be the intrinsic value per share before the issue and $P$ the net proceeds per new share after issuance costs. Assume the values of existing operations and other claims remain unchanged. Each dollar of net proceeds then adds a dollar to the value of common equity. The intrinsic value per share after the issue, $V_1$, and the change in value per share are
$$
\begin{aligned}
V_1&=\frac{N_0V_0+\Delta N\,P}{N_0+\Delta N},\\
V_1-V_0&=\frac{\Delta N}{N_0+\Delta N}(P-V_0).
\end{aligned}
$$
At $P=V_0$, your ownership percentage falls but the value per share stays the same. If net proceeds per new share exceed the original intrinsic value per share, the value per share rises. If they fall short, it declines.

Suppose the original 100 million shares are worth USD 20 each, or USD 2 billion in total. The company issues 20 million new shares. How much are your shares worth if the company nets USD 30 per new share or only USD 8? First calculate the post-issue value per share in US dollars. The equity values and share counts below are both in millions.
$$
\begin{aligned}
\frac{2{,}000+20\times30}{120}&\approx21.67,\\
\frac{2{,}000+20\times8}{120}&=18.
\end{aligned}
$$

In both cases you own about $8.33\%$ of the company. Your 10 million shares were worth USD 200 million before the issue. They are now worth about USD 217 million if net proceeds are USD 30 per new share, or USD 180 million if net proceeds are USD 8.

A company can also give employees shares in exchange for their services. To settle these [[stock-based-compensation|share-based awards]], it can issue new shares or transfer shares it previously [[share-repurchase|repurchased]] and held in treasury. Treasury shares do not count as outstanding while the company holds them. They become outstanding again when transferred to employees.

## Properties

**Ownership and diluted earnings per share.**

Suppose you had subscribed for $10\%$ of the new shares in the opening example. You would own 12 million of the 120 million shares outstanding, still a $10\%$ stake. A [[stock-split|stock split]] also leaves ownership percentages unchanged because each investor’s share count rises in proportion to the total.

What if the company issues shares to other investors every year while you keep the same number of shares? Start again with a $10\%$ stake. If the number of shares outstanding at year-end grows by $3\%$ each year, your stake after ten years is
$$
\frac{10\%}{1.03^{10}}\approx7.44\%.
$$
Your ownership percentage is now about $74.4\%$ of what it was at the start.

Suppose the company’s [[free-cash-flow|free cash flow to equity]] is positive in the base year. Use the year-end share count to calculate the amount per share each year. As the share count rises, a constant total would mean less cash flow per share. To keep the amount per share unchanged, total free cash flow to equity must grow at the same $3\%$ annual rate as the share count. By year ten the required increase over the base year is
$$
1.03^{10}-1\approx34.4\%.
$$

**Unexercised options.** So far we have used actual shares outstanding. If option holders have yet to exercise and ownership percentages have not changed, why might diluted [[earnings-per-share|earnings per share]] (EPS) already be lower than basic EPS?

Consider another company with 100 million common shares and 10 million options outstanding throughout the year. The options are fully vested at the start of the year and remain unexercised. Each option gives the holder the right to buy one share for USD 12. No further services or other consideration are due. The average market price of the stock for the year is USD 20.

Under the **treasury stock method**, assume the holders exercise all their options at the start of the year. The company would issue 10 million shares. If it used all the proceeds to buy back stock at the average market price for the year, it could repurchase 6 million shares. The net increase, in millions of shares, would be
$$
10-10\times\frac{12}{20}=4.
$$
Both the exercise and the repurchase are hypothetical. The actual number of shares outstanding remains 100 million.

Do those 4 million shares count toward diluted EPS? Under paragraphs 41–43 of NZ IAS 33, the test uses profit or loss from continuing operations attributable to ordinary shareholders of the parent. Include the shares only if assumed exercise reduces earnings per share or increases loss per share from continuing operations.

Suppose the company earns USD 104 million from continuing operations and loses USD 156 million from discontinued operations. Both figures are after tax and attributable to ordinary shareholders of the parent. Exercise would not affect earnings, and there are no other potential ordinary shares.

The weighted average share count for basic EPS is 100 million. Including the additional 4 million shares would bring the denominator to 104 million. Compare EPS from continuing operations under both assumptions. Earnings and share counts are in millions, and EPS is in US dollars.
$$
\frac{104}{100}=1.04,\qquad\frac{104}{104}=1.00.
$$
Assumed exercise lowers EPS from continuing operations, so the options are dilutive. The company therefore also uses 104 million shares to calculate diluted EPS for discontinued operations and for the year as a whole.

![Basic and diluted EPS use 100 million and 104 million shares respectively. In US dollars, the amounts are 1.04 and 1.00 for continuing operations, negative 1.56 and negative 1.50 for discontinued operations, and negative 0.52 and negative 0.50 overall.](#fig-1)
*The first row, continuing operations, determines whether to include the 4 million shares. The smaller loss per share in the last row does not change that decision.*

The company’s net loss for the year is USD 52 million. Spreading the same loss over more shares reduces the loss per share from USD 0.52 to USD 0.50.

## Connections

**Share counts in valuation.**

The weighted average share count used for diluted EPS covers the reporting period and may include shares from assumed exercise. Which share count should you use to [[enterprise-value-bridge|convert enterprise value to value per share]] today?

Consider outstanding warrants or employee options. If you have deducted their estimated value from total equity value, divide the remainder by the actual number of common shares outstanding on the valuation date. Adding incremental shares as well would count the same rights twice.

Now suppose a convertible bond is settled in full on the valuation date by issuing common shares, with no cash payment. Include the new shares in the denominator. Conversion extinguishes both the debt and the conversion right, so deduct neither from enterprise value when calculating the value of common equity.

## Supplements

### Shares issued when a customer exercises a warrant

The 4 million incremental shares in the diluted EPS example were hypothetical. Consider a different company that issued a warrant to a customer. How many shares would it actually issue if the holder exercised the warrant?

On September 16, 2026, Generac Holdings Inc. (`GNRC`) agreed to supply backup generators for the data centers of Amazon.com, Inc. (`AMZN`) under a long-term contract. The same day, `GNRC` issued a warrant to Amazon.com NV Investment Holdings LLC, a wholly owned subsidiary of Amazon. Under the original terms, the warrant entitled the holder to buy up to 1,693,745 shares of `GNRC` common stock at USD 200.9266 per share.

The right to buy 307,954 shares vested at signing. The remaining rights generally vest in tranches based on payments that `GNRC` and its affiliates receive for the generators. Only payments made by or on behalf of Amazon and its affiliates count, net of taxes, shipping charges, refunds and other specified deductions.

Under Section 19 of the warrant, up to USD 8 billion in cumulative qualifying payments count toward vesting. The public version omits the payment threshold and share count for each tranche. We cannot simply divide projected sales by USD 8 billion to find the fraction of the warrant that will vest.

What vests is the right to buy shares. Vesting alone does not increase the number of shares outstanding or reduce existing shareholders’ stakes.

Suppose the holder exercises vested rights to buy 10,000 shares in a single transaction. Assume all other exercise conditions are met and neither the share count nor the exercise price has been adjusted. With **cash exercise**, the amount payable to `GNRC` in US dollars is
$$
10{,}000\times200.9266=2{,}009{,}266.
$$
In return, `GNRC` issues 10,000 shares.

With **cashless exercise**, the holder accepts fewer shares in lieu of paying the exercise price. The warrant uses the volume-weighted average price over the 30 trading days immediately preceding the exercise date, excluding that day. The average is rounded to the nearest cent. Suppose the average is USD 250 per share. After deducting the shares needed to cover the exercise price, the holder is left with
$$
10{,}000-\frac{2{,}009{,}266}{250}=1{,}962.936.
$$
The warrant requires rounding down to a whole number of shares, so `GNRC` would issue 1,962 shares.

Provided the holder has complied with the exercise procedures, the shares are deemed issued at the close of business on the day `GNRC` receives the exercise payment or the notice of cashless exercise. Registration may follow later.

The cashless exercise calculation resembles the treasury stock method, but the contract here uses a specified average price to determine how many shares are actually issued. The holder exercises the same portion of the warrant either way. Assuming no other changes in shares outstanding, $\Delta N$ in the ownership formula is 10,000 shares for cash exercise and 1,962 for cashless exercise.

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
