+++
order = 20
catalog_order = 534
related = ["share-repurchase", "stock-based-compensation", "earnings-per-share", "common-stock"]
aliases = ["持股比例稀释", "股份稀释", "share dilution"]
keywords = ["库存股法", "treasury stock method"]
passages = [
  { url = "/zh/notebook/facts-judgments-price-firewall/#nb-a05-price-channels", order = 211 },
  { url = "/zh/notebook/shareholder-returns-buybacks-issuance/#nb-s02-issuance", order = 291 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/shareholder-returns-buybacks-issuance/"
zh = "NB-S02 · 股东回报：分红、回购与增发"
en = "NB-S02 · Dividends, Buybacks and Issuance"

[[references]]
author = "External Reporting Board"
title = "NZ IAS 33 Earnings per Share"
url = "https://standards.xrb.govt.nz/standards-navigator/nz-ias-33/"
lang = "en"
locators = [
  { locator = "Paragraphs 41–47A and A3" },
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

一家公司有 1 亿股，你持有其中的 1,000 万股，占 $10\%$。公司向其他人增发 2,000 万股后，你手里仍是这 1,000 万股，占比却降到了约 $8.33\%$。这就是**股权稀释**。持股比例下降，手里这些股票的价值也会跟着下降吗？

## 定义

设公司只有一类[[common-stock|普通股]]，原有 $N_0$ 股发行在外。某股东持有其中的 $n$ 股。公司向其他人增发 $\Delta N>0$ 股，这名股东持有的股数不变。若没有其他股数变动，他在增发前后的持股比例分别为
$$
s_0=\frac n{N_0},\qquad s_1=\frac n{N_0+\Delta N}.
$$
原股东的持股比例因增发而下降，就发生了**股权稀释**。

## 例子

在开头的例子里，新股东出钱买下了这 2,000 万股。你手里的股票值多少，还得看增发给公司带来了多少现金。

设增发前每股内在价值为 $V_0$。扣除发行费用后，公司每发行一股净得 $P$ 美元。假定原有业务的价值不变，增发所得的现金按面值计入普通股总价值，增发后的每股内在价值为
$$
V_1=\frac{N_0V_0+\Delta N\,P}{N_0+\Delta N}.
$$

假设增发前每股值 20 美元，原有 1 亿股合计就值 20 亿美元。同样增发 2,000 万股，公司每股净得 30 美元或 8 美元，结果有什么不同？用亿股和亿美元分别表示股数和总金额，算出的每股价值以美元计。
$$
\begin{aligned}
\frac{20+0.2\times30}{1.2}&\approx21.67,\\
\frac{20+0.2\times8}{1.2}&=18.
\end{aligned}
$$

两种情形下，你的持股比例都降到了约 $8.33\%$。若公司每股净得 30 美元，超过原来的每股内在价值，你手里的 1,000 万股就从 2 亿美元升值到约 2.17 亿美元。若公司每股只净得 8 美元，你的持股价值就会降到 1.8 亿美元。

## 性质

**股数与持股比例.** 公司[[stock-split|拆股]]时，每名股东的股数与总股数同比例增加，持股比例不变。

若公司每年向其他人增发新股，发行在外的股数每年净增 $3\%$，而你持有的股数不变，十年后你的持股比例就只剩原来的 $1/1.03^{10}\approx74.4\%$。

股数持续增加，每股能分摊到的现金流会怎样？按年末股数计算，要让每股股权自由现金流保持不变，公司的年度股权自由现金流在这十年中就得累计增长
$$
1.03^{10}-1\approx34.4\%.
$$

**期权与稀释每股收益.** 期权持有人还没行权，现有股东的持股比例也没变。为什么报表中的稀释[[earnings-per-share|每股收益]]却可能低于基本每股收益？

再看一家全年有 1 亿股普通股发行在外的公司。它另有 1,000 万份期权在年初已归属，全年有效且都未行权。每份期权可以按 12 美元买一股，行权人无需再提供服务或支付其他对价。股票全年的平均市价为 20 美元。

计算稀释每股收益时，库存股法先假设期初全部行权，再假设公司用行权款按全年平均市价[[share-repurchase|回购股份]]。这样可以购回 600 万股。以万股计，假设行权带来的净增股数为
$$
1{,}000-1{,}000\times\frac{12}{20}=400.
$$

这 400 万股要计入稀释每股收益的分母吗？按 IAS 33 第 41–43 段，要看假设行权对归属于母公司普通股股东的持续经营每股损益有什么影响。只有当持续经营每股收益下降或每股亏损扩大时，才计入这部分股份。

假设归属于母公司普通股股东的持续经营利润为 1.04 亿美元，终止经营亏损为 1.56 亿美元。公司没有其他潜在普通股，行权也不改变损益。

计算基本每股收益时，分母是全年实际发行在外的 1 亿股。若计入这 400 万股，分母就增至 1.04 亿股。按实际股数和假设行权后的股数分别计算持续经营每股收益。利润以亿美元计，股数以亿股计，每股收益以美元计。
$$
\frac{1.04}{1}=1.04,\qquad\frac{1.04}{1.04}=1.00.
$$

假设行权会降低持续经营每股收益，因此计算终止经营和全年合计的稀释每股收益时也要用 1.04 亿股。公司全年合计亏损 5,200 万美元。以美元计，全年基本每股收益和稀释每股收益分别为
$$
\begin{aligned}
\frac{-0.52}{1}&=-0.52,\\
\frac{-0.52}{1.04}&=-0.50.
\end{aligned}
$$
虽然计入期权后全年合计的每股亏损变小了，决定是否计入这些股份的仍是持续经营的结果。

## 关联

报表中的假设行权用于计算当期每股收益。从[[enterprise-value-bridge|企业价值算到今天的每股价值]]时，若已扣除现有员工期权的估计价值，就按实际发行在外的普通股股数分摊剩余价值。

处理可转债时，若假设它立即全部转股，就把转股新增的股份计入总股数。这时不再从企业价值中扣除这笔可转债的债权和转股权价值。

现金增发时，公司收到的是股款。若公司用[[stock-based-compensation|股权激励]]换取员工服务，即使股份归属当天没有现金入账，员工提供的服务也是对价。

# ownership dilution

You own 10 million of a company's 100 million shares, a $10\%$ stake. The company issues 20 million new shares to other investors. You still hold 10 million shares, but your stake has fallen to about $8.33\%$. This is **ownership dilution**. Has the value of your holding fallen too?

## Definition

Suppose a company has a single class of [[common-stock|common stock]] with $N_0$ shares outstanding. It issues $\Delta N>0$ new shares to other investors. Assume no other changes in the share count. For someone who holds $n$ shares throughout, the ownership fractions before and after the issue are
$$
s_0=\frac n{N_0},\qquad s_1=\frac n{N_0+\Delta N}.
$$
The reduction in that fraction as a result of the issue is **ownership dilution**.

## Examples

In the opening example, the company receives cash for the 20 million new shares. How much it receives affects the value of your holding.

Let $V_0$ be the intrinsic value per share before the issue and $P$ the net proceeds per new share after issuance costs. Assume the value of existing operations stays the same and the net cash proceeds add to common equity value dollar for dollar. The intrinsic value per share after the issue is
$$
V_1=\frac{N_0V_0+\Delta N\,P}{N_0+\Delta N}.
$$

At USD 20 per share, the original 100 million shares are worth USD 2 billion. Suppose the company receives either USD 30 or USD 8 net per new share. In both cases it issues 20 million shares. With equity value in millions of US dollars and share counts in millions, the two values per share in dollars are
$$
\begin{aligned}
\frac{2{,}000+20\times30}{120}&\approx21.67,\\
\frac{2{,}000+20\times8}{120}&=18.
\end{aligned}
$$

In either case you own about $8.33\%$ of the company. In the first, net proceeds per share exceed the original value per share, so the value of your 10 million shares rises from USD 200 million to about USD 217 million. In the second, it falls to USD 180 million.

## Properties

**Share count and ownership.** A pro rata [[stock-split|stock split]] increases each holding and the total share count in the same proportion. Ownership percentages stay the same.

Suppose instead that net issuance to other investors increases the number of shares outstanding by $3\%$ each year. If you hold the same number of shares for ten years, your stake falls to $1/1.03^{10}\approx74.4\%$ of its original size.

How much must the company's annual free cash flow to equity grow to keep the amount per share constant? Using year-end share counts, the required growth over the decade is
$$
1.03^{10}-1\approx34.4\%.
$$

**Options and diluted EPS.** Option holders have yet to exercise their rights, so existing shareholders still own the same percentages. Why might diluted [[earnings-per-share|earnings per share]] (EPS) already be lower than basic EPS?

Consider another company with 100 million common shares outstanding throughout the year. It also has 10 million options that were already vested at the beginning of the year and remained outstanding and unexercised all year. Each option entitles the holder to buy one share for USD 12. No further services or other consideration are due. The average market price for the year is USD 20.

The treasury stock method assumes that all options are exercised at the beginning of the year and that the company uses the proceeds to [[share-repurchase|buy back shares]] at the average market price. The proceeds would cover 6 million shares. In millions of shares, the net increase is
$$
10-10\times\frac{12}{20}=4.
$$

Should those 4 million shares enter the denominator of diluted EPS? Under paragraphs 41–43 of IAS 33, the test uses earnings from continuing operations attributable to ordinary shareholders of the parent. Include the shares only if assumed exercise reduces earnings per share or increases loss per share from continuing operations.

Suppose the company reports earnings of USD 104 million from continuing operations and a loss of USD 156 million from discontinued operations, both attributable to ordinary shareholders of the parent. Assume exercise affects only the share count and the company has no other potential ordinary shares.

The denominator for basic EPS is the 100 million shares actually outstanding. Adding the 4 million incremental shares raises it to 104 million. Compare EPS from continuing operations using the actual share count and the count after assumed exercise. Earnings and shares are in millions, and EPS is in US dollars.
$$
\frac{104}{100}=1.04,\qquad\frac{104}{104}=1.00.
$$

Assumed exercise reduces EPS from continuing operations, so we also use 104 million shares to calculate diluted EPS for discontinued operations and for the company as a whole. The net loss for the year is USD 52 million. Basic and diluted EPS, in US dollars, are
$$
\begin{aligned}
\frac{-52}{100}&=-0.52,\\
\frac{-52}{104}&=-0.50.
\end{aligned}
$$
The overall loss per share is smaller after including the options. The test for inclusion still depends on their effect on EPS from continuing operations.

## Connections

Financial statements assume exercise to calculate diluted EPS for the reporting period. When [[enterprise-value-bridge|converting enterprise value to value per share]] today, an analyst who has deducted the estimated value of outstanding employee options divides the remainder by the actual number of common shares outstanding.

If the analyst assumes immediate conversion of all convertible bonds, the share count includes the new shares issued on conversion. The analyst then makes no deduction from enterprise value for either the debt component or the conversion rights of those bonds.

In the opening example, the company receives cash for the new shares. With [[stock-based-compensation|employee equity awards]], employees provide services in exchange for shares even if no cash changes hands at vesting.
