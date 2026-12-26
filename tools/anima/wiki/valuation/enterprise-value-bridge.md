+++
order = 12
catalog_order = 495
related = ["enterprise-value", "noncontrolling-interest", "discounted-cash-flow", "free-cash-flow", "lease-accounting", "stock-based-compensation", "valuation-multiples-and-implied-expectations", "put-call-parity"]
aliases = ["EV to Equity Bridge", "索取权桥接", "Claims bridge", "企业价值到股权价值"]
keywords = ["索取权优先级"]
passages = [
  { url = "/zh/notebook/claims-bridge-minsky-posture/#nb-f04-claims-bridge", order = 159 },
  { url = "/zh/notebook/segments-shared-costs-consolidation/#nb-e04-ownership-consolidation", order = 274 },
  { url = "/zh/notebook/stocks-company-price/#nb-s01-price", order = 295 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/claims-bridge-minsky-posture/"
zh = "NB-F04 · 索取权桥接、Minsky 融资姿态与普通股所得"
en = "NB-F04 · Claims Bridge and Ordinary Equity Value"

[[references]]
author = "Aswath Damodaran"
title = "Applied Corporate Finance, Chapter 12, Valuation: Principles and Practice"
url = "https://pages.stern.nyu.edu/~adamodar/pdfiles/acf2E/Chap12.pdf"
lang = "en"
locators = [
  { page = 44, locator = "Consolidated holdings" },
  { page = 46, locator = "Equity per share and outstanding options" },
]

[[references]]
author = "Booking Holdings"
title = "2025 Form 10-K"
url = "https://www.sec.gov/Archives/edgar/data/1075531/000107553126000009/bkng-20251231.htm"
lang = "en"
locators = [
  { locator = "Item 7, Deferred merchant bookings" },
  { locator = "Item 8, Consolidated Balance Sheets" },
]

[[references]]
author = "Aswath Damodaran"
title = "Option Pricing Applications in Equity Valuation"
url = "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/lectures/opt.html"
lang = "en"
locators = [
  { locator = "Equity as a call option" },
]
+++

# 企业价值与权益桥接

母公司持有一家子公司 $55\%$ 的普通股，并把它纳入合并报表。按合并口径预测[[free-cash-flow|企业自由现金流]]时，算进去的是子公司的全部业务。可是子公司还有 $45\%$ 的股份属于其他股东。估算母公司普通股的价值时，该怎么扣掉他们的那一份？

## 定义

从集团合并口径的[[enterprise-value|企业价值]] $\mathrm{EV}$ 出发，可以推算出母公司已发行在外的[[common-stock|普通股]]总价值 $E$。本站投资学笔记把这一步称为**索取权桥接**。若 $\mathrm{EV}$ 只包括经营业务的价值，则
$$
E=\mathrm{EV}+A-D-L-P-\mathrm{NCI}-X.
$$
$A$ 包括超额现金和其他未计入经营估值的非经营资产。$D$ 是有息债务，$L$ 是单列的[[lease-accounting|租赁负债]]，$P$ 是[[preferred-stock|优先股]]，$\mathrm{NCI}$ 是子公司外部股东持有的[[noncontrolling-interest|非控股权益]]。其余需要单独扣除的义务和权益记作 $X$。

各项均取同一估值日的价值。已在经营估值中反映的资产或义务，不再单独加减。同一项也不能重复列入两处。

## 例子

沿用开头的例子，母公司持有子公司 $55\%$ 的普通股。假设集团的全部经营业务都在这家子公司。子公司经营价值为 240 亿美元，债务价值为 40 亿美元。母公司另外持有 20 亿美元超额现金，已发行在外的普通股有 5 亿股。两家公司各自的普通股同股同权，均无潜在稀释或其他调整项。

扣除子公司的债务后，剩下的 200 亿美元才是子公司的股权价值。若按持股比例估值，母公司和其他股东各占多少？

![子公司股权价值 200 亿美元，外部股东占 90 亿，母公司占 110 亿。加上母公司的 20 亿超额现金，归母普通股价值为 130 亿美元，每股 26 美元。](#fig-1)
*子公司的其他股东无权分享母公司另持的现金。因此图中先分出非控股权益，再加上母公司的超额现金。*

若按定义直接从合并口径的企业价值出发，就要扣掉图中其他股东所持股份的价值。以亿美元为单位，
$$
E=240+20-40-90=130.
$$
假如合并报表上的非控股权益账面金额只有 30 亿美元，用它代替估出的 90 亿美元，就会少扣 60 亿美元，母公司每股价值也会高估 12 美元。

## 性质

**市场隐含的企业价值.** 若把母公司普通股的[[market-capitalization|总市值]]代入 $E$，其余各项也按当日市场价值计量，便可反推出市场给集团经营业务的估值。
$$
\mathrm{EV}=E-A+D+L+P+\mathrm{NCI}+X.
$$

**超额现金.** 例中的 20 亿美元可以全额加回，因为经营用不上这笔钱，[[discounted-cash-flow|贴现现金流估值]]也没有计入它的收益。若一家公司代商家收款，就得查清它要为结算和退款留出多少现金。

Booking Holdings（`BKNG`）在 2025 年末列报了 52.7 亿美元的预收款（Deferred merchant bookings）。其中既有预计要付给旅行服务商的款项，也有平台预期取得的佣金、差价等收入。仅凭这项负债的余额，算不出应预留的现金。若经营现金流预测已计入这些付款，就不再另扣相应的负债。

**租赁和其他调整.** 同样，若预测现金流已扣除全额租金，就不再扣相应的租赁负债。若把租赁作为融资处理，相应负债可计入 $D$ 或单列为 $L$，不能两处都扣。

养老金缺口、退役支出和诉讼赔款也只扣除预测中尚未反映的部分。未并表联营公司的现金流若未计入经营估值，可把所持股权的价值计入 $A$。

**每股价值.** 设估值日发行在外的普通股有 $N$ 股。若每股权利相同，且已扣清其他索取权，每股价值为
$$
V_{\mathrm{share}}=\frac{E}{N}.
$$
假设母公司已授予员工一批期权。先扣除其他索取权，余下的权益价值记为 $E_0$，由普通股股东和期权持有人分享。若单独估出这批期权的价值 $Q$，把它计入 $X$，则现有普通股的每股价值为
$$
V_{\mathrm{share}}=\frac{E_0-Q}{N}.
$$
若这批期权已可行权，且股价高于行权价，也可以假设员工立即行权来近似估计每股价值。设员工每股支付 $K$，共认购 $n$ 股。行权款计入公司资产，新发股份计入[[share-dilution|稀释后股数]]，此时不再扣除 $Q$。
$$
V_{\mathrm{share}}\approx\frac{E_0+nK}{N+n}.
$$
这种近似忽略了期权的时间价值。

限制性股票单位（RSU）的价值还取决于归属条件。至于公司今后为换取员工服务而新授的[[stock-based-compensation|股份支付]]，若已按人工成本计入预测现金流，就不再另扣同一批奖励的价值。

## 关联

图中扣的是估值日的债务价值。公司陷入财务困境时，债权人到期未必能收回全部本金，债务今天的价值就可能远低于到期应付的本金。

设公司的债务只有一笔零息债，面值为 $F$，到期日为 $T$。债务只在到期时清偿，公司此前不会清算。记到期时公司全部资产的价值为 $V_T$。在有限责任下，若无其他优先索取权和清算费用，普通股股东到期所得为
$$
E_T=\max(V_T-F,0).
$$
这与一份以公司资产为标的、行权价为 $F$、到期日为 $T$ 的[[call-option|看涨期权]]有相同的到期收益。即使今天的资产价值低于债务面值，只要到期时仍有机会超过面值，普通股今天就可能有价值。

# enterprise-to-equity value bridge

A parent company owns $55\%$ of a subsidiary’s common shares. Because the parent consolidates the subsidiary, its forecast of consolidated [[free-cash-flow|free cash flow to the firm]] includes all of the subsidiary’s operations. When valuing the parent’s common shares, how much should we deduct for the $45\%$ held by outside shareholders?

## Definition

The **enterprise-to-equity value bridge** starts with the [[enterprise-value|enterprise value]] of the group’s consolidated operations, $\mathrm{EV}$, and arrives at the value $E$ of the parent’s outstanding [[common-stock|common shares]]. The investment notebook also calls this calculation the claims bridge.
$$
E=\mathrm{EV}+A-D-L-P-\mathrm{NCI}-X.
$$
$A$ includes excess cash and other nonoperating assets excluded from the operating valuation. $D$ is interest-bearing debt, $L$ any [[lease-accounting|lease liabilities]] shown separately, $P$ [[preferred-stock|preferred equity]], and $\mathrm{NCI}$ the [[noncontrolling-interest|noncontrolling interests]] held by outside shareholders in consolidated subsidiaries. $X$ covers any remaining claims valued separately.

Value all items as of the same date. Count each asset or claim once, allowing for anything already reflected in the operating cash flows.

## Examples

Return to the parent with a $55\%$ stake in its subsidiary. Suppose the subsidiary runs all the group’s operations. Those operations are worth USD 24 billion, and the subsidiary’s debt is worth USD 4 billion. The parent holds USD 2 billion in excess cash and has 500 million common shares outstanding. Each company has one class of common stock. Assume there is no potential dilution and no other adjustment is necessary.

Deducting the subsidiary’s debt leaves USD 20 billion of equity. How much of that belongs to the parent and how much to outside shareholders if we value both stakes in proportion to ownership?

![The outside owners hold USD 9 billion of the subsidiary's equity and the parent holds USD 11 billion. With its own USD 2 billion in excess cash, the parent's equity comes to USD 13 billion, or USD 26 per share.](#fig-1)
*The subsidiary’s outside shareholders have no claim on the parent’s cash. The diagram therefore adds that cash only after separating the two stakes in the subsidiary.*

Starting from consolidated enterprise value, we deduct the value of the outside shareholders’ stake shown in the diagram. In billions of US dollars,
$$
E=24+2-4-9=13.
$$
Suppose the noncontrolling interest has a book value of USD 3 billion. Deducting that figure in place of USD 9 billion would overstate the parent's common equity by USD 6 billion, or USD 12 per share.

## Properties

**Market-implied enterprise value.** Set $E$ equal to the [[market-capitalization|market capitalization]] of the parent’s common shares and use market values as of the same date for the other items. Solving for $\mathrm{EV}$ gives the value the market assigns to operations.
$$
\mathrm{EV}=E-A+D+L+P+\mathrm{NCI}+X.
$$

**Excess cash.** We can add back the parent’s entire USD 2 billion because operations do not require it and the [[discounted-cash-flow|discounted cash flow valuation]] excludes the income it earns. A company that collects payments on behalf of merchants may need to reserve cash for settlements and refunds.

At the end of 2025, Booking Holdings (`BKNG`) reported USD 5.27 billion in deferred merchant bookings. This balance included amounts the company expected to pay travel providers as well as commissions, markups and other revenue the platform expected to earn. The liability alone does not tell us how much cash the company needs for settlements and refunds. If the operating cash flow forecast already accounts for those payments, deducting the liability as well would count them twice.

**Leases and other adjustments.** The same principle applies to rent. If the cash flow forecast deducts rent in full, omit the corresponding lease liability from the bridge. If leases are treated as financing, include the liability once, either in $D$ or separately in $L$.

Deduct only the portion of pension deficits, asset retirement costs and legal settlements that the forecast omits. Include the value of a stake in an unconsolidated associate in $A$ if the operating valuation excludes the cash flows from that stake.

**Value per share.** Let $N$ be the number of common shares outstanding on the valuation date. If all shares carry the same rights and the bridge accounts for all other claims, the value per share is
$$
V_{\mathrm{share}}=\frac{E}{N}.
$$
Suppose the parent has granted options to employees. Let $E_0$ denote the value left for common shareholders and option holders after deducting all other claims. If we value the options separately at $Q$ and include that amount in $X$, the value of each outstanding share is
$$
V_{\mathrm{share}}=\frac{E_0-Q}{N}.
$$
For options that are exercisable and in the money, we can approximate the value per share by assuming immediate exercise. Suppose the employees buy $n$ new shares at a strike price of $K$ per share. We add the exercise proceeds to equity and include the new shares in the [[share-dilution|diluted share count]], with no separate deduction for $Q$.
$$
V_{\mathrm{share}}\approx\frac{E_0+nK}{N+n}.
$$
This approximation ignores the time value of the options.

The value of restricted stock units (RSUs) also depends on vesting conditions. A company may also plan to grant new awards as [[stock-based-compensation|stock-based compensation]] for future services. If the forecast treats those grants as a labor cost, do not deduct their value again.

## Connections

The diagram deducts what the debt is worth on the valuation date. If the company is in financial distress, creditors may not recover the full principal at maturity. The debt can therefore trade well below face value.

Consider a firm whose only debt is a zero-coupon bond with face value $F$ due at time $T$. Assume no liquidation or repayment before maturity. At maturity the firm’s assets are worth $V_T$. With limited liability, no other senior claims and no liquidation costs, common shareholders receive
$$
E_T=\max(V_T-F,0).
$$
This is the payoff of a [[call-option|call option]] on the firm’s assets with strike $F$ and expiry $T$. Even if the assets are worth less than $F$ today, the shares may still have value because the assets could be worth more than $F$ at maturity.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[>=Stealth, every node/.style={font=\small}, box/.style={draw=black!50,rounded corners=3pt,inner sep=5pt,align=center}, gain/.style={draw=teal!65!black,fill=teal!6}, edge/.style={->,line width=.8pt,black!70}]
  \node[box] (sub) at (0,0) {子公司经营价值 $240$\\[2pt]债务价值 $40$};
  \node[box,gain] (net) at (0,-1.55) {子公司股权价值 $200$};
  \node[box,gain] (held) at (-1.8,-3.3) {母公司持股\\[1pt]价值 $110$};
  \node[box] (out) at (1.8,-3.3) {非控股权益\\[1pt]价值 $90$};
  \node[box,gain] (par) at (-1.8,-5.2) {母公司普通股\\[1pt]总价值 $130$};
  \node[box] (cash) at (1.8,-5.2) {母公司持有的\\[1pt]超额现金 $20$};
  \node[box,gain] (per) at (-1.8,-6.85) {每股 $26$ 美元};
  \draw[edge] (sub) -- (net);
  \draw[edge] (net.south) -- node[above left] {$55\%$} (held.north);
  \draw[edge] (net.south) -- node[above right] {$45\%$} (out.north);
  \draw[edge] (held) -- (par);
  \draw[edge] (cash) -- node[above] {$+$} (par);
  \draw[edge] (par) -- node[right] {$\div$ 5 亿股} (per);
  \node[font=\footnotesize,black!70,align=center] at (1.8,-6.85) {除每股价值外\\金额单位为亿美元};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[>=Stealth, every node/.style={font=\small}, box/.style={draw=black!50,rounded corners=3pt,inner sep=5pt,align=center}, gain/.style={draw=teal!65!black,fill=teal!6}, edge/.style={->,line width=.8pt,black!70}]
  \node[box] (sub) at (0,0) {Subsidiary operations $24$\\[2pt]Debt $4$};
  \node[box,gain] (net) at (0,-1.55) {Subsidiary equity $20$};
  \node[box,gain] (held) at (-1.95,-3.3) {Parent's stake\\[1pt]$11$};
  \node[box] (out) at (1.95,-3.3) {Noncontrolling\\[1pt]interest $9$};
  \node[box,gain] (par) at (-1.95,-5.2) {Parent's common\\[1pt]equity $13$};
  \node[box] (cash) at (1.95,-5.2) {Parent's excess\\[1pt]cash $2$};
  \node[box,gain] (per) at (-1.95,-6.85) {USD $26$ per share};
  \draw[edge] (sub) -- (net);
  \draw[edge] (net.south) -- node[above left] {$55\%$} (held.north);
  \draw[edge] (net.south) -- node[above right] {$45\%$} (out.north);
  \draw[edge] (held) -- (par);
  \draw[edge] (cash) -- node[above] {$+$} (par);
  \draw[edge] (par) -- node[right] {$\div$ 500m shares} (per);
  \node[font=\footnotesize,black!70,align=center] at (1.95,-6.85) {USD billions except\\per-share value};
\end{tikzpicture}
```
