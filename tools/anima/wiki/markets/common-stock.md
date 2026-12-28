+++
order = 14
catalog_order = 546
related = ["preferred-stock", "total-shareholder-return", "market-capitalization", "enterprise-value-bridge"]
aliases = ["普通股份", "Ordinary shares"]
keywords = ["GOOGL", "GOOG", "普通股股东", "common shares", "绝对优先原则", "absolute priority rule"]
passages = [
  { url = "/zh/notebook/stocks-company-price/#nb-s01-ownership", order = 297 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/stocks-company-price/"
zh = "NB-S01 · 股票、公司与股价"
en = "NB-S01 · Stocks, Companies and Share Prices"

[[references]]
author = "External Reporting Board"
title = "NZ IAS 33, Earnings per Share"
url = "https://standards.xrb.govt.nz/standards-navigator/nz-ias-33/"
lang = "en"
locators = [{ locator = "paras. 5–7, ordinary shares and potential ordinary shares" }]

[[references]]
author = "Alphabet Inc."
title = "2025 Form 10-K"
url = "https://www.sec.gov/Archives/edgar/data/1652044/000165204426000018/goog-20251231.htm"
lang = "en"
locators = [{ locator = "Item 5, Nasdaq listings and Class B" }, { locator = "Note 11, Stockholders’ Equity, pp. 78–79" }, { locator = "Note 12, Net Income Per Share, p. 79" }]

[[references]]
author = "State of Delaware"
title = "Delaware General Corporation Law, Subchapter V"
url = "https://delcode.delaware.gov/title8/c001/sc05/index.html"
lang = "en"
locators = [{ locator = "§ 151(a), (c)–(d), class rights" }, { locator = "§ 170(a), dividends" }]

[[references]]
author = "State of Delaware"
title = "Delaware General Corporation Law, Subchapter X"
url = "https://delcode.delaware.gov/title8/c001/sc10/index.html"
lang = "en"
locators = [{ locator = "§ 281(a)–(b), obligations and remaining assets" }]

[[references]]
author = "State of Delaware"
title = "Delaware General Corporation Law, Subchapter I"
url = "https://delcode.delaware.gov/title8/c001/sc01/index.html"
lang = "en"
locators = [{ locator = "§ 102(b)(6), stockholder liability" }]

[[references]]
author = "General Motors Company"
title = "Form 8-K, July 10, 2009"
url = "https://www.sec.gov/Archives/edgar/data/1467858/000119312509150199/d8k.htm"
lang = "en"
locators = [{ locator = "Items 1.01 and 2.01, asset purchase under § 363(b)" }, { locator = "Item 3.02, issuance to Old GM" }]

[[references]]
author = "SEC and FINRA"
title = "Investing in a Bankrupt Company: A High Risk Venture"
url = "https://www.sec.gov/investor/alerts/bankruptcygmalert.htm"
lang = "en"
locators = [{ locator = "Motors Liquidation Company and the new GM" }]

[[references]]
author = "United States Code"
title = "Title 11, Bankruptcy"
url = "https://www.govinfo.gov/content/pkg/USCODE-2024-title11/html/USCODE-2024-title11-chap11-subchapII-sec1129.htm"
lang = "en"
locators = [{ locator = "§ 1129(b)(1) and (b)(2)(B), confirmation over dissent" }]

[[references]]
author = "Robert C. Merton"
title = "On the Pricing of Corporate Debt: The Risk Structure of Interest Rates"
url = "https://onlinelibrary.wiley.com/doi/10.1111/j.1540-6261.1974.tb03058.x/full"
lang = "en"
locators = [{ locator = "§ III, equations (9.c) and (11)" }]
+++

# 普通股

在 Alphabet 的一般股东表决中，持有 100 股 A 类普通股（`GOOGL`）就有 100 票。换成 100 股 C 类股（`GOOG`），通常就没有表决权了。公司派发现金股息时，C 类股会少分一些吗？

Alphabet 这两类股票的每股现金股息相同。每股有几票，要看公司怎样规定各类股份的表决权。至于普通股股东能分到多少钱，还得看分配时谁排在前面。

## 定义

**普通股**（common stock，亦称 ordinary shares）是公司各类股权中分配顺位居末的股份。公司决定派发股息时，要先满足其他类别股份的股息优先权，再向普通股股东分配。

公司清算时，须先清偿债务或依法为清偿作出安排。满足[[preferred-stock|优先股]]等股份的清算优先权后，普通股股东才能分得剩余财产。

一家公司可以发行多类普通股。各类股份的表决权和股息权取决于适用法律和公司章程等规定，同一类别的普通股享有相同的每股股息权。

## 例子

**股份类别与持股比例.**

Alphabet 在 2025 年年报中把 A、B 两类股称为 common stock，把 C 类股称为 capital stock。A 类股每股 1 票，未上市的 B 类股每股 10 票，C 类股只有在法律规定的情形下才有表决权。三类股份每股的股息权和清算分配权相同。

2025 年 4 月，Alphabet 董事会把三类股份的季度现金股息都提高到每股 0.21 美元。按这次公布的标准，无论持有哪一类股票，符合分红条件的 100 股都能分到税前 $100\times0.21=21$ 美元。公司也可以留存利润用于经营。下一季是否派息、每股派多少，仍由董事会决定。

**增发后的 100 股.** 要看持股比例怎样变化，先换一家只发行一类普通股的公司。假设发行在外的普通股共有 1 万股，你持有 100 股。公司又向其他人增发 2,500 股，你的股数没有变。增发前后的持股比例分别为

$$
\begin{aligned}
s_0&=\frac{100}{10{,}000}=1\%,\\
s_1&=\frac{100}{12{,}500}=0.8\%.
\end{aligned}
$$

这次增发使你的持股比例下降，[[share-dilution|股权稀释]]已经发生。若公司发行可转债或授予员工限制性股票单位（RSU），将来可能要交付普通股。计算今天的持股比例，只计入今天已经发行在外的股份。

## 性质

**清算分配与有限责任.**

持有 $0.8\%$ 的普通股，公司清算时就能分到全部财产的 $0.8\%$ 吗？假设这家公司还有债务和一类优先股。记扣除清算费用后的资产变现净额为 $V$，债务总额为 $L$。

债权人受偿后，优先股股东有权先分得至多 $F$，不再参与剩余财产的分配。全部普通股股东合计分得

$$
X=\max\{V-L-F,0\}.
$$

设债务总额为 60 M 美元，优先股的清算优先额合计为 25 M 美元。下图比较这家公司在两种变现净额下的分配结果。

![以 M 美元计，变现净额 100 时债权人分得 60、优先股分得 25、普通股分得 15。变现净额为 70 时，债权人仍得 60，优先股只得 10，普通股没有分配。](#fig-allocation)
*两种情形下，债权人都能全额受偿。第二行中，偿债后只剩 10 M 美元，连优先股股东也拿不到全部清算优先额。*

你持有 100 股，能分得 $X$ 的 $0.8\%$。第一行中，普通股股东共分得 1,500 万美元。你的所得为

$$
1{,}500\times0.8\%=12\ \text{万美元}.
$$

第二行中，$X$ 为零，你也分不到钱。

**有限责任.** 如果财产连债务都不够还，普通股股东还要拿自己的钱补足吗？以美国特拉华州公司为例，股款已缴足、公司章程没有另行规定个人责任时，股东通常无须仅因持股而替公司还债。若你自己借钱买股，这笔个人借款仍要由你偿还。

## 关联

**债务到期时的分配与股权价值.**

再看一家只发行普通股和一笔零息债券的公司。设债券面值为 $B$，债务到期日为 $T$。在 Merton 的基本模型中，只有债务到期时才可能发生违约。

若届时公司资产价值 $A_T$ 不足以还债，债权人取得全部资产。若足以还债，多出的部分归普通股股东。不计破产费用，债权人的所得 $D_T$ 和全体普通股股东的所得 $E_T$ 分别为

$$
\begin{aligned}
D_T&=\min\{A_T,B\},\\
E_T&=\max\{A_T-B,0\}.
\end{aligned}
$$

公司资产价值超过债券面值后，每多 1 元，股东就多分 1 元。即使资产不足以还债，股东也无须补足差额。现在考虑一份行权价为 $B$、到期日为 $T$ 的[[call-option|看涨期权]]，标的资产就是这家公司的全部资产。期权的到期所得恰好等于债务到期时全体普通股股东的所得。

上式给出的是未来的分配金额。今天若从集团经营业务的[[enterprise-value-bridge|企业价值推算母公司普通股价值]]，先加上未计入的非经营资产，再扣除有息债务、优先股及其他优先受偿项目的价值。

如果集团经营价值已包含并表子公司的全部业务，还要减去子公司外部股东所持权益的价值。各项均按同一估值日计价，同一项只扣一次。

## 补充

### 破产重整中的原股东

公司仍在营业，原股东就能继续持股吗？2009 年，General Motors Corporation 在美国申请破产保护，后来更名为 Motors Liquidation Company（股票代码一度为 `MTLQQ`）。同年 7 月 10 日，新成立的 General Motors Company 按美国《破产法》第 363 条买下旧公司及部分子公司的绝大部分资产。

作为这笔交易的部分对价，新公司向旧公司发行了 5,000 万股普通股。旧公司由此成了新公司的股东，原股东手里的旧股却不会自动变成新公司的普通股。

资产出售和法院批准重整计划是两件事。在美国《破产法》第 11 章的一般公司重整中，即使有权利受损的组别未接受计划，计划提出人仍可依第 1129(b) 条请求法院批准。

计划须满足第 1129(a) 条除第 (8) 项以外的其他适用要求。对每个权利受损且未接受计划的组别，计划都不得构成不公平歧视，所作安排还须公平合理。上述条件满足时，法院应依请求批准计划。

对权利受损且未接受计划的无担保债权组，**绝对优先原则**是判断安排是否公平合理的一项标准。对该组每一项获确认的债权，先看持有人因这项债权按计划取得或保留了哪些财产。再把这些财产在计划生效日的价值与该项债权获确认的金额相比。若有任何一项未能足额受偿，顺位在后的债权人和股东就不能凭这些后顺位债权或股权，按计划取得或保留任何财产。

# common stock

In an ordinary shareholder vote at Alphabet, 100 shares of Class A common stock (`GOOGL`) give you 100 votes. A holding of 100 Class C shares (`GOOG`) generally gives you none. Does that mean a smaller cash dividend?

Alphabet pays the same cash dividend per share on both classes. The terms of each class determine how many votes it carries. To see how common shareholders participate in a company’s profits and assets, we also need to know who gets paid first.

## Definition

**Common stock**, also called ordinary shares, ranks last among a company’s equity interests in the distribution of dividends and liquidation proceeds. When a company declares a dividend, any dividend preferences take priority over distributions to common shareholders.

In liquidation, common shareholders share in the assets left after creditors’ claims have been paid or provided for and any liquidation preferences, such as those on [[preferred-stock|preferred stock]], have been satisfied.

A company may have more than one class of common stock. Applicable law and the company’s charter govern voting and dividend rights. Shares of the same class carry the same dividend rights.

## Examples

**Share classes and ownership.**

Alphabet’s 2025 annual report calls Classes A and B common stock and Class C capital stock. Each Class A share carries one vote. Each unlisted Class B share carries ten. Class C shares have no voting rights except where required by law. All three classes have the same per-share rights to dividends and liquidation proceeds.

In April 2025, Alphabet’s board raised the quarterly cash dividend to USD 0.21 per share for all three classes. If you held 100 shares eligible for that dividend, you received $100\times0.21=21$ US dollars before tax, regardless of the class. The company can also retain earnings to reinvest in the business. The board decides whether to declare future dividends and how much to pay.

**The same 100 shares after a new issue.** Consider a different company with just one class of common stock. You hold 100 of its 10,000 outstanding common shares. The company issues another 2,500 common shares to other investors. Your share count stays the same, but your stake in the common stock falls from $s_0$ to $s_1$.

$$
\begin{aligned}
s_0&=\frac{100}{10{,}000}=1\%,\\
s_1&=\frac{100}{12{,}500}=0.8\%.
\end{aligned}
$$

Here the [[share-dilution|dilution]] has already occurred. Issuing convertible bonds or granting restricted stock units (RSUs) to employees may require the company to deliver shares in the future. For current ownership, count only shares outstanding today.

## Properties

**Liquidation proceeds and limited liability.**

Does a $0.8\%$ stake in the common stock entitle you to $0.8\%$ of the company’s assets in liquidation? Suppose this company also has debt and one class of preferred stock. Let $V$ be the proceeds from selling its assets after liquidation expenses and let $L$ be the amount owed to creditors.

After creditors are paid, preferred holders receive up to $F$ and do not participate in any remaining proceeds. The common shareholders together receive

$$
X=\max\{V-L-F,0\}.
$$

Suppose creditors are owed USD 60 million and the liquidation preference totals USD 25 million. The chart compares two outcomes for the same company.

![In millions of US dollars, if net proceeds are 100, creditors receive 60, preferred holders 25 and common holders 15. At 70, creditors still receive 60, preferred holders get 10 and common holders get nothing.](#fig-allocation)
*Creditors are paid in full in both cases. In the lower bar, the amount left for shareholders falls short of the liquidation preference.*

Your 100 shares entitle you to $0.8\%$ of $X$. In the upper bar, common shareholders receive USD 15 million in total. Your share, in US dollars, is

$$
15{,}000{,}000\times0.8\%=120{,}000.
$$

In the lower bar, $X$ is zero and you receive nothing.

**Limited liability.** What if the company cannot even pay its debts in full? In a Delaware corporation, holders of fully paid shares generally have no personal liability for corporate debts solely because they hold stock, unless the charter provides otherwise. If you borrowed to buy the shares, you still owe that personal debt.

## Connections

**Equity at debt maturity and its value today.**

Consider a firm financed entirely with common stock and a single zero-coupon bond of face value $B$. In the basic Merton model, the firm can default only when the debt matures at time $T$.

If the value of the firm’s assets $A_T$ falls short of the debt due, creditors take all the assets. Otherwise, common shareholders receive the excess. Ignoring bankruptcy costs, the payoffs to creditors and to all common shareholders together are $D_T$ and $E_T$, respectively.

$$
\begin{aligned}
D_T&=\min\{A_T,B\},\\
E_T&=\max\{A_T-B,0\}.
\end{aligned}
$$

Once asset value exceeds the face value of the debt, each additional dollar of asset value goes to the shareholders. If assets fall short of the amount owed, shareholders need not make up the difference. Their combined payoff when the debt matures matches that of a [[call-option|call option]] on the firm’s assets with strike $B$ and expiration date $T$.

The formula describes a future payoff. To [[enterprise-value-bridge|estimate the value of the parent’s common equity today]] from the value of the group’s operations, add any non-operating assets omitted from that value. Subtract the value of interest-bearing debt, preferred stock and other senior claims.

If the operating value includes all the operations of consolidated subsidiaries, also deduct the value of the noncontrolling interests in those subsidiaries. Use the same valuation date throughout and deduct each claim only once.

## Supplements

### Existing shareholders in a reorganization

If the business survives, do its shareholders keep their stake? In 2009, General Motors Corporation filed for bankruptcy protection in the United States. It later became Motors Liquidation Company, whose stock traded for a time under `MTLQQ`. On July 10, 2009, the new General Motors Company acquired substantially all the assets of the old company and certain subsidiaries under section 363 of the US Bankruptcy Code.

As part of the purchase price, New GM issued 50 million common shares to Old GM. That made Old GM a shareholder in New GM. Investors who held Old GM shares did not automatically become shareholders in New GM.

A court order approving an asset sale does not by itself confirm a reorganization plan. In an ordinary corporate reorganization under Chapter 11, the plan proponent may ask the court to confirm a plan under section 1129(b) even if an impaired class has not accepted it.

The plan must meet all applicable requirements of section 1129(a) except paragraph (8). For each impaired class that has not accepted the plan, the treatment must be fair and equitable and must avoid unfair discrimination. If these conditions are met, the court must grant the request.

For an impaired class of unsecured claims that has not accepted the plan, the **absolute priority rule** is part of the fair and equitable test. For each allowed claim in the class, identify the property its holder receives or retains under the plan on account of that claim. Compare the property’s value on the plan’s effective date with the allowed amount of the claim. If any claim falls short of full recovery, holders of junior claims or interests may not receive or retain any property under the plan on account of those junior claims or interests.

# 图源 / Figure sources

```tikz fig-allocation zh
\begin{tikzpicture}[>=Stealth,every node/.style={font=\footnotesize}]
\definecolor{gov}{HTML}{38546F}
\definecolor{pref}{HTML}{8B4D17}
\definecolor{eq}{HTML}{05634E}
\node[anchor=west] at (-.1,3.82) {清算分配（M 美元）};
\fill[gov!78] (0,3.18) rectangle (.28,3.46);
\node[anchor=west,text=gov] at (.33,3.32) {债权人};
\fill[pref!70] (2.73,3.18) rectangle (3.01,3.46);
\node[anchor=west,text=pref] at (3.06,3.32) {优先股};
\fill[eq!76] (5.33,3.18) rectangle (5.61,3.46);
\node[anchor=west,text=eq] at (5.66,3.32) {普通股};
\node[anchor=west] at (-.10,2.61) {变现净额 $100$};
\fill[gov!17] (0,1.70) rectangle (4.8,2.38);
\fill[pref!20] (4.8,1.70) rectangle (6.8,2.38);
\fill[eq!23] (6.8,1.70) rectangle (8,2.38);
\node[text=gov] at (2.4,2.04) {$60$};
\node[text=pref] at (5.8,2.04) {$25$};
\node[text=eq] at (7.4,2.04) {$15$};
\node[anchor=west] at (-.10,1.13) {变现净额 $70$};
\fill[gov!17] (0,.22) rectangle (4.8,.90);
\fill[pref!20] (4.8,.22) rectangle (5.6,.90);
\node[text=gov] at (2.4,.56) {$60$};
\node[text=pref] at (5.2,.56) {$10$};
\node[anchor=west,text=eq] at (5.82,.56) {普通股 $0$};
\draw[black!36,dashed] (4.8,1.70) -- (4.8,.90);
\end{tikzpicture}
```

```tikz fig-allocation en
\begin{tikzpicture}[>=Stealth,every node/.style={font=\footnotesize}]
\definecolor{gov}{HTML}{38546F}
\definecolor{pref}{HTML}{8B4D17}
\definecolor{eq}{HTML}{05634E}
\node[anchor=west] at (-.1,3.82) {Liquidation proceeds (USD millions)};
\fill[gov!78] (0,3.18) rectangle (.28,3.46);
\node[anchor=west,text=gov] at (.33,3.32) {Creditors};
\fill[pref!70] (2.73,3.18) rectangle (3.01,3.46);
\node[anchor=west,text=pref] at (3.06,3.32) {Preferred};
\fill[eq!76] (5.33,3.18) rectangle (5.61,3.46);
\node[anchor=west,text=eq] at (5.66,3.32) {Common};
\node[anchor=west] at (-.10,2.61) {Net proceeds $100$};
\fill[gov!17] (0,1.70) rectangle (4.8,2.38);
\fill[pref!20] (4.8,1.70) rectangle (6.8,2.38);
\fill[eq!23] (6.8,1.70) rectangle (8,2.38);
\node[text=gov] at (2.4,2.04) {$60$};
\node[text=pref] at (5.8,2.04) {$25$};
\node[text=eq] at (7.4,2.04) {$15$};
\node[anchor=west] at (-.10,1.13) {Net proceeds $70$};
\fill[gov!17] (0,.22) rectangle (4.8,.90);
\fill[pref!20] (4.8,.22) rectangle (5.6,.90);
\node[text=gov] at (2.4,.56) {$60$};
\node[text=pref] at (5.2,.56) {$10$};
\node[anchor=west,text=eq] at (5.82,.56) {Common $0$};
\draw[black!36,dashed] (4.8,1.70) -- (4.8,.90);
\end{tikzpicture}
```
