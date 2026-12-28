+++
order = 39
catalog_order = 598
related = ["net-income", "share-dilution", "stock-based-compensation", "share-repurchase", "price-earnings-ratio", "preferred-stock", "stock-split", "accounting-standards"]
aliases = ["EPS"]
keywords = ["基本每股收益", "稀释每股收益", "加权平均股数", "库存股法", "反稀释", "假设转换法", "Basic EPS", "Diluted EPS", "treasury stock method", "if-converted method", "MSFT"]

passages = [
  { url = "/zh/notebook/counterparty-analysis-firewall/#nb-f06-steelman", order = 182 },
  { url = "/zh/notebook/earnings-quality-comparability/#nb-e06-gaap-nongaap", order = 206 },
  { url = "/zh/notebook/shareholder-returns-buybacks-issuance/#nb-s02-buybacks", order = 288 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/shareholder-returns-buybacks-issuance/"
zh = "NB-S02 · 股东回报：分红、回购与增发"
en = "NB-S02 · Dividends, Buybacks and Issuance"

[[sources]]
collection = "notebook"
url = "/zh/notebook/earnings-quality-comparability/"
zh = "NB-E06 · 盈利质量与可比口径"
en = "NB-E06 · Earnings Quality and Comparability"

[[references]]
author = "财政部"
title = "企业会计准则第 34 号——每股收益"
url = "https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46247.htm"
lang = "zh"
locators = [{ locator = "第三至五条，合并报表、基本每股收益和时间权数" }, { locator = "第七至十条、第十二条，假定转换、行权与当期平均市价" }, { locator = "第十三、十四条，拆股等调整与列报" }]

[[references]]
author = "HKICPA"
title = "HKAS 33 Earnings per Share"
url = "https://www.hkicpa.org.hk/hksaebk/HKSA_Members_Handbook_Master/volumeII/hkas33.pdf"
lang = "en"
locators = [{ locator = "Paragraphs 10–13, earnings attributable to ordinary equity holders of the parent", page = 8 }, { locator = "Paragraphs 19–20, weighted average shares", page = 9 }, { locator = "Paragraph 33, earnings adjustments on assumed conversion", page = 12 }, { locator = "Paragraphs 37–38 and 41–43, independent reporting periods, assumed conversion and the dilution test for continuing operations", page = 13 }, { locator = "Paragraphs 45–47, assumed exercise and average market price", page = 14 }, { locator = "Paragraph 64, retrospective adjustments", page = 18 }]

[[references]]
author = "IFRS Foundation"
title = "IAS 33 Earnings per Share"
url = "https://www.ifrs.org/issued-standards/list-of-standards/ias-33-earnings-per-share/"
lang = "en"
locators = [{ locator = "Paragraphs 10, 19–20, 33–38, 41–47 and 64, basic and diluted EPS, annual and interim computations, share splits" }]

[[references]]
author = "European Commission"
title = "Regulation (EU) 2023/1803, Annex, IAS 33 Earnings per Share"
url = "https://eur-lex.europa.eu/eli/reg/2023/1803/oj/eng"
lang = "en"
locators = [{ locator = "IAS 33, paragraphs 37 and 45–47, calculation by period and the effect of options. Public text of the EU-adopted standard" }]

[[references]]
author = "FASB"
title = "ASU 2020-06 · Convertible instruments and contracts in an entity’s own equity"
url = "https://storage.fasb.org/ASU%202020-06.pdf"
lang = "en"
locators = [{ locator = "ASC 260-10-55-3 through 55-3B, quarterly incremental shares and the year-to-date dilution test", page = 25 }]

[[references]]
author = "FASB"
title = "ASU 2018-07 · Improvements to Nonemployee Share-Based Payment Accounting"
url = "https://storage.fasb.org/ASU%202018-07.pdf"
lang = "en"
locators = [{ locator = "ASC 260-10-45-28A through 45-29A, awards and assumed proceeds", page = 18 }, { locator = "ASC 718-10-45-1, awards actually outstanding in the computation of diluted EPS", page = 50 }]

[[references]]
author = "KPMG"
title = "Handbook · Earnings per share"
url = "https://kpmg.com/kpmg-us/content/dam/kpmg/frv/pdf/2023/handbook-earnings-per-share.pdf"
lang = "en"
locators = [{ locator = "ASC 260-10-45-18 through 45-20, income from continuing operations and the dilution test", page = 121 }, { locator = "Service conditions and average unrecognized compensation cost", page = 283 }, { locator = "Unvested shares, zero exercise price and assumed proceeds", page = 291 }]

[[references]]
author = "Microsoft Corporation"
title = "Form 10-K for the fiscal year ended June 30, 2025"
url = "https://www.sec.gov/Archives/edgar/data/789019/000095017025100235/msft-20250630.htm"
lang = "en"
locators = [{ locator = "Note 2, Earnings Per Share, weighted average shares and effect of stock-based awards" }, { locator = "Note 15, Stockholders’ Equity, shares issued, repurchased and outstanding" }]
+++

# 每股收益

一家公司年初有 1 亿股普通股发行在外，年中买回 2,000 万股，到年底只剩 8,000 万股。把公司全年的利润折算成每股收益，股数该怎么算？

## 定义

**基本每股收益与加权平均股数.**

**每股收益**（earnings per share，EPS）表示每股普通股对应的利润。在合并报表中，设当期归属于母公司普通股股东的[[net-income|净利润]]为 $E$，同期发行在外普通股的加权平均股数为 $\bar N$。**基本每股收益**为

$$
\text{基本 EPS}=\frac{E}{\bar N}.
$$

股数按发行在外的时间加权。算全年每股收益时，全年都在外的一股普通股计作一股，恰好只在外半年的就计作半股。

## 例子

**年中买回的股份.**

公司年中才[[share-repurchase|回购]]这 2,000 万股，计算上半年的股数时还得把它们算进去。假设全年没有其他股数变化，上下半年权重相同。以亿股计，全年加权平均股数为

$$
\bar N=\frac{1+0.8}{2}=0.9.
$$

如果改在年初回购，全年就只有 8,000 万股。如果不回购，全年都有 1 亿股。假设三种情形下归属于普通股股东的全年净利润都是 12 亿美元。以美元计，基本每股收益分别为

$$
\begin{aligned}
\text{年中回购}&:12/0.9\approx13.33,\\
\text{年初回购}&:12/0.8=15,\\
\text{不回购}&:12/1=12.
\end{aligned}
$$

同一批股份，回购得越早，分摊这笔利润的加权平均股数就越少，每股收益也就越高。

## 性质

**未行权的期权与稀释每股收益.**

回到年中回购的情形。假设员工还持有 500 万份股票期权，全年都可以行权，每份允许员工按 120 美元买一股。员工一份也没行权，这些期权怎么会影响每股收益？

员工一旦行权，公司就要交付股票，发行在外的股数会增加。计算**稀释每股收益**时，要考虑这类合约可能带来的额外股份。如果假设行权会使持续经营业务的每股收益降低或每股亏损扩大，就要计入这批期权的影响。

假设公司只有持续经营业务，全年和每一季归属于普通股股东的净利润都为正。公司唯一的潜在普通股来自这批期权，期权按权益工具核算。

行权时，公司还会收到一笔钱。为了算出期权带来的净增股数，**库存股法**假设员工在年初全部行权，公司用行权款按当期平均市价买回股份。这次回购只是计算上的假设。年中那笔实际回购已反映在基本每股收益的分母里。

假设股价全年都是 200 美元，计算时只用行权款回购。500 万份期权全部行权，公司会收到 6 亿美元，足够买回 300 万股。这样分母只增加 200 万股。下式的利润以亿美元计，股数以亿股计。

$$
\text{稀释 EPS}=\frac{12}{0.90+0.02}\approx13.04.
$$

每股收益从 13.33 美元降到 13.04 美元，这批期权确实有稀释作用。换成可转换债券，假设转股后利润也可能改变，这时分子就要相应调整。

现在只改变股价。前两季的平均股价各为 150 美元，后两季各为 250 美元。四季权重相同，全年平均股价仍是 200 美元。这批期权全年还会净增 200 万股吗？这要看适用的准则要求按全年均价计算，还是先按各季均价计算净增股数再取平均。

## 关联

**年报里的两行股数.**

Microsoft（`MSFT`）截至 2025 年 6 月 30 日的年报附注 15 以百万股为单位。按报表列示的精度，年初和年末发行在外的普通股都是 74.34 亿股。公司当年发行和回购的股份各为 3,100 万股，但两者发生的时间不同。附注 2 列出的全年加权平均股数为 74.33 亿股。

计入股份奖励的稀释作用后，分母增至 74.65 亿股。用附注 2 中归属于普通股股东的净利润 1,018.32 亿美元，就能核对两项每股收益。结果以美元计。

$$
\begin{aligned}
\text{基本}&:\frac{1{,}018.32}{74.33}\approx13.70,\\
\text{稀释}&:\frac{1{,}018.32}{74.65}\approx13.64.
\end{aligned}
$$

两行股数相差的 3,200 万股，是股份奖励在计算稀释每股收益时带来的净增股数。当年实际发行的 3,100 万股已经按时间加权，计入了基本每股收益的分母。用股价除以每股收益计算[[price-earnings-ratio|市盈率]]时，要注明采用哪一期间的基本或稀释每股收益。

## 补充

### 归母净利润与优先股股利

如果母公司发行了归类为权益的[[preferred-stock|优先股]]，计算基本每股收益时，要从归母净利润中扣除适用的税后优先股股利。若优先股归类为负债，相关费用已计入损益，无须重复扣除。

### 拆股和回购

一股[[stock-split|拆成两股]]后，股东的持股比例不变。为了让前后期间可比，报表中列出的比较期股数也要加倍，原来的每股收益相应减半。回购则从买回之日起减少发行在外的股数。

### 借款回购对每股收益的影响

如果公司靠借款回购股份，利息费用也会改变净利润。假设不回购时，全年归属于普通股股东的净利润为 $E$，发行在外的股数始终为 $N$。

公司改在年初以每股 $P$ 美元买回 $n$ 股，其中 $P>0$，$0<n<N$。全部价款靠借款支付，借期一整年，年利率为 $r$。设所得税税率为 $t$，利息能全额税前扣除。若回购只通过税后利息影响净利润，回购后的基本每股收益为

$$
\frac{E-nPr(1-t)}{N-n}.
$$

这个数高于不回购时的 $E/N$，当且仅当

$$
\frac{E/N}{P}>r(1-t).
$$

左边是按回购价算出的盈利收益率，右边是税后借款利率。只要满足这个条件，即使买价高于每股内在价值，基本 EPS 也能上升。

### 中国内地 · 按全年平均股价计算

按《企业会计准则第 34 号》第九、十条，计算期权带来的净增股数要用当期普通股的平均市价。这批期权全年都在外，算年度稀释每股收益时采用全年均价 200 美元。以万股计，净增股数为

$$
500-500\times120/200=200.
$$

稀释每股收益仍为 13.04 美元。

### 香港 · 年度与中期分开计算

`HKAS 33` 第 37、45 至 47 段规定，每个列报期间独立计算稀释性潜在普通股。本例全年均价为 200 美元，500 万份期权的行权款按这个价格折合 300 万股。全年净增 200 万股，稀释每股收益仍为 13.04 美元。

### 美国 · 加权平均各季净增股数

按 `ASC 260-10-55-3` 至 `55-3B`，先用各季的平均股价计算当季净增股数，再按全年持续经营损益判断是否有稀释作用。500 万份期权的行权价都是 120 美元。以万股计，每季净增股数为

$$
\begin{aligned}
\text{一、二季度}&:500-\frac{500\times120}{150}=100,\\
\text{三、四季度}&:500-\frac{500\times120}{250}=260.
\end{aligned}
$$

四季等权，全年加权平均净增 180 万股。以亿美元、亿股计，

$$
\text{稀释 EPS}=\frac{12}{0.90+0.018}\approx13.07.
$$

同样一笔行权款，低价时能买回的股份多，高价时能买回的股份少。先分别算出能买回多少股再取平均，与直接按全年均价计算，结果会有差别。

### 国际准则 · 按全年单独计算

`IAS 33` 第 37、45 至 47 段要求每个列报期间独立计算。这里取全年平均市价 200 美元，6 亿美元的行权款可折合 300 万股。全年净增 200 万股，稀释每股收益仍为 13.04 美元。

### 亏损时的反稀释

假设另一家公司只有持续经营业务，归属于普通股股东的亏损为 1.8 亿美元，加权平均股数为 6,000 万股，基本每股收益为 −3 美元。若假设行权使分母增加 1,500 万股，分子不变，每股亏损反而会缩小到 2.40 美元。这批期权有**反稀释**作用，计算时要排除。没有其他潜在普通股时，稀释每股收益仍为 −3 美元。

### 可转换债券的税后利息

假设公司有一笔全年发行在外的可转换债券，转股时以普通股结算。按**假设转换法**，假定债券在年初已经转股。这样在外的普通股多了，公司也不再承担这笔债券的利息费用。

转股新增的普通股要加进分母。若转股只通过利息费用影响利润，就把当期确认的利息费用扣除相应的所得税影响后，加回分子。实际支付的票息可能与当期确认的利息费用不同。最后比较调整前后持续经营业务的每股损益，判断转股是否有稀释作用。

### 尚未归属的限制性股票单位

假设一家按美国准则编报的公司授予员工一批限制性股票单位（restricted stock units，RSU），以股份结算。员工只要再服务两年就能取得股票，无须交款。归属前，员工不享有股利或其他参与利润分配的权利。

计算稀释每股收益时，先看公司实际授予、尚未失效的 RSU 对应多少股。不能按预计离职率预先扣减股数。每份 RSU 从授予日起算，期内实际失效的只计到失效日。

员工无须交款，按库存股法又该假设公司用多少钱回购股票？员工还要提供服务，这部分服务对应的薪酬成本尚未确认。计算时用这项成本的平均数，取平均的范围限于本期内这批 RSU 实际在外的那段时间。从 RSU 对应的股数中扣除这笔金额按平均市价能买回的股数，就得到净增股数。净增股数按在外时间加权一次，有稀释作用才计入分母。

查[[stock-based-compensation|股份支付]]附注时，先看归属条件。只知道期末尚未确认的薪酬成本，推不出期间平均数。至于原有股东的持股比例会不会因交付股份而[[share-dilution|稀释]]，还要看届时实际发行在外的股数。

# earnings per share

A company starts the year with 100 million common shares outstanding. Halfway through the year it buys back 20 million, leaving 80 million at year-end. What share count should it use to calculate earnings per share for the year?

## Definition

**Basic earnings per share.**

**Earnings per share** (EPS) measures profit per common share. In consolidated financial statements, let $E$ be earnings attributable to the parent’s common shareholders and $\bar N$ the weighted average number of common shares outstanding during the same period. Then **basic EPS** is

$$
\text{Basic EPS}=\frac{E}{\bar N}.
$$

A share outstanding all year counts as one. A share outstanding for half the year counts as half.

## Examples

**A midyear repurchase.**

The company did not [[share-repurchase|repurchase]] the 20 million shares until midyear, so they count for the first half. Suppose the two halves carry equal weight and there are no other changes in shares outstanding. In millions of shares,

$$
\bar N=\frac{100+80}{2}=90.
$$

If the company had bought the shares back at the start of the year, it would have had 80 million shares outstanding all year. With no buyback, it would have had 100 million. Suppose earnings available to common shareholders are USD 1.2 billion in all three cases. Using millions of dollars and millions of shares, we get basic EPS in dollars.

$$
\begin{aligned}
\text{Midyear}&:1{,}200/90\approx13.33,\\
\text{Year start}&:1{,}200/80=15,\\
\text{No buyback}&:1{,}200/100=12.
\end{aligned}
$$

An earlier buyback spreads the same earnings over a smaller weighted average share count, raising basic EPS.

## Properties

**Unexercised options and diluted EPS.**

Return to the midyear buyback. Suppose employees hold five million stock options, each giving the holder the right to buy one share for USD 120 at any time during the year. The employees exercise none of them. Why might the options still affect EPS?

If employees exercised the options, the company would deliver shares and increase the number outstanding. **Diluted EPS** takes account of potential common shares when including them would reduce earnings per share or increase the loss per share from continuing operations.

Suppose the company has only continuing operations and reports positive earnings attributable to common shareholders for the full year and each quarter. The options are classified as equity and are the only source of potential common shares.

Exercising the options would also bring in cash. To calculate the net increase in shares, the **treasury stock method** assumes that employees exercise all the options at the start of the year and that the company uses the proceeds to buy back shares at the average market price. That purchase is hypothetical. The actual midyear buyback is already reflected in basic EPS.

Suppose the shares trade at USD 200 throughout the year and the only assumed proceeds are the exercise payments. Exercising five million options would bring in USD 600 million, enough to buy three million shares. That leaves two million incremental shares. In millions of dollars and millions of shares,

$$
\text{Diluted EPS}=\frac{1{,}200}{90+2}\approx13.04.
$$

The options are dilutive because they reduce EPS from USD 13.33 to USD 13.04. With other instruments, such as convertible bonds, assumed conversion can also change earnings. In that case we adjust the numerator as well.

Now change only the stock price. Suppose the average is USD 150 in each of the first two quarters and USD 250 in each of the last two. The quarters carry equal weight, so the annual average is still USD 200. Do the options still add two million shares for the year? That depends on whether the applicable standard uses the annual average price or averages the quarterly share increments.

## Connections

**Finding the two share counts in the annual report.**

Microsoft (`MSFT`) reports share counts in millions in Note 15 of its annual report for the year ended June 30, 2025. At that precision, it had 7,434 million shares outstanding at both the start and the end of the year. The company issued 31 million shares and repurchased 31 million at different dates. Note 2 gives a weighted average of 7,433 million shares outstanding.

Stock-based awards brought the diluted share count to 7,465 million. Note 2 reports USD 101,832 million in earnings available to common shareholders. Using those earnings for both calculations gives the following amounts in dollars per share.

$$
\begin{aligned}
\text{Basic}&:\frac{101{,}832}{7{,}433}\approx13.70,\\
\text{Diluted}&:\frac{101{,}832}{7{,}465}\approx13.64.
\end{aligned}
$$

The difference of 32 million shares is the number of incremental shares from stock-based awards. The 31 million shares actually issued during the year are already included in basic EPS, weighted by time outstanding. When computing a [[price-earnings-ratio|price/earnings ratio]], specify the period and whether the calculation uses basic or diluted EPS.

## Supplements

### Earnings available to common shareholders

If the parent has [[preferred-stock|preferred shares]] classified as equity, deduct the applicable after-tax preferred dividends from [[net-income|net income]] attributable to the parent. Preferred shares classified as liabilities have already affected earnings through the related expenses.

### Stock splits and repurchases

A two-for-one [[stock-split|stock split]] doubles the number of shares representing the same interest. Restate the comparative share counts and halve the earlier per-share amounts to put the two periods on the same basis. A repurchase reduces shares outstanding from the repurchase date.

### Borrowing to buy back shares

If the company borrows to buy back shares, interest expense also affects earnings. Without the buyback, suppose earnings available to common shareholders would be $E$ and the company would have $N$ shares outstanding throughout the year.

Suppose instead that it buys back $n$ shares at the start of the year at $P$ dollars per share, where $P>0$ and $0<n<N$. It borrows the full purchase price for one year at an annual rate $r$. Let $t$ be the tax rate. If interest is fully deductible and the only change to earnings is the after-tax interest expense, basic EPS after the buyback is

$$
\frac{E-nPr(1-t)}{N-n}.
$$

This exceeds the original $E/N$ precisely when

$$
\frac{E/N}{P}>r(1-t).
$$

The earnings yield at the buyback price exceeds the after-tax borrowing rate. EPS can rise on these terms even if the company pays more than the shares are worth.

### Mainland China · Average price for the year

Articles 9–10 of China Accounting Standard for Business Enterprises No. 34 use the average market price for the reporting period. The options were outstanding all year, so the annual calculation uses USD 200. In millions of shares,

$$
5-5\times120/200=2.
$$

Diluted EPS remains USD 13.04.

### Hong Kong · Annual and interim calculations

HKAS 33 paragraphs 37 and 45–47 require a separate calculation for each period presented. The proceeds from the five million options buy three million shares at the annual average of USD 200. The two million incremental shares leave diluted EPS at USD 13.04.

### United States · Weighting the quarterly increments

Under ASC 260-10-55-3 through 55-3B, use each quarter’s average share price to calculate the incremental shares for that quarter. For the annual calculation, test for dilution using income from continuing operations for the full year. The assumed proceeds are USD 600 million. In millions of shares, the quarterly increments are

$$
\begin{aligned}
\text{Q1, Q2}&:5-600/150=1,\\
\text{Q3, Q4}&:5-600/250=2.6.
\end{aligned}
$$

With equal weights, the annual increment is 1.8 million shares. In millions of dollars and millions of shares,

$$
\text{Diluted EPS}=\frac{1{,}200}{90+1.8}\approx13.07.
$$

A fixed sum buys more shares when the price is low and fewer when it is high. Averaging those purchases need not give the share count we get by dividing the same sum by the annual average price.

### IFRS · An independent calculation for the year

IAS 33 paragraphs 37 and 45–47 require a separate calculation for each period presented. At the annual average of USD 200, exercise proceeds of USD 600 million buy three million shares. That leaves two million incremental shares and diluted EPS of USD 13.04.

### Options that reduce a loss per share

Consider another company with continuing operations only. A loss attributable to common shareholders of USD 180 million on 60 million weighted average shares gives basic EPS of −USD 3. If the options added 15 million shares without changing earnings, the loss per share would shrink to USD 2.40. The options are antidilutive and are excluded. With no other potential common shares, diluted EPS remains −USD 3.

### After-tax interest on convertible debt

Suppose a convertible bond is outstanding throughout the year and would be settled in common shares on conversion. Under the **if-converted method**, assume conversion at the start of the year. The company would have more common shares outstanding and would no longer incur interest expense on the bond.

Add the shares issuable on conversion to the denominator. If interest expense is the only effect on earnings, add back the year’s recognized interest expense, net of its tax effect, to the numerator. The cash coupon may differ from that interest expense. Compare earnings or loss per share from continuing operations before and after the adjustments to determine whether conversion is dilutive.

### Unvested restricted stock units

Suppose a company reporting under US GAAP grants restricted stock units (RSUs) that settle in shares. The only vesting condition is two more years of service. Employees pay nothing for the shares and have no dividend or other participation rights before vesting.

For diluted EPS, start with the shares underlying the RSUs actually outstanding. Do not reduce the share count for expected employee departures. Count each award from its grant date. If an award is forfeited during the period, count it only up to the forfeiture date.

With no cash payment, what proceeds does the treasury stock method assume? The company has yet to recognize the compensation cost of the remaining service. Use the average unrecognized cost over the part of the reporting period when the RSUs were outstanding. From the shares underlying the RSUs, subtract the shares that amount could buy at the average market price. Weight the incremental shares once for time outstanding and include them in the denominator only if they are dilutive.

Check the vesting conditions in the [[stock-based-compensation|share-based compensation]] note. The unrecognized cost at period-end alone cannot tell us the average. Whether delivery of the shares later dilutes an investor’s [[share-dilution|ownership interest]] depends on the shares actually outstanding at that time.
