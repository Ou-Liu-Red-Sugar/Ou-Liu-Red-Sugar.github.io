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

[[sources]]
collection = "notebook"
url = "/zh/notebook/segments-shared-costs-consolidation/"
zh = "NB-E04 · 分部、共同成本与合并"
en = "NB-E04 · Segments, Shared Costs and Consolidation"

[[sources]]
collection = "notebook"
url = "/zh/notebook/stocks-company-price/"
zh = "NB-S01 · 股票、公司与股价"
en = "NB-S01 · Stocks, Companies and Share Prices"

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

[[references]]
author = "Aswath Damodaran"
title = "Valuation, Part I · Discounted Cash Flow Valuation"
url = "https://pages.stern.nyu.edu/~adamodar/pdfiles/eqnotes/packet1apg2.pdf"
lang = "en"
locators = [
  { locator = "Slides 187–188 · Cross holdings and consolidation", page = 94 },
  { locator = "Slide 196 · Other potential liabilities", page = 98 },
  { locator = "Slides 203–204 · Exercise proceeds and time value", page = 102 },
]
+++

# 企业价值与权益桥接

母公司持有一家子公司 $55\%$ 的普通股，其余 $45\%$ 由集团外的股东持有。母公司把这家子公司纳入了合并报表。假设我们也按合并范围预测集团的[[free-cash-flow|企业自由现金流]]，那么子公司的全部经营业务都计入了集团的经营价值。要从这个数推算母公司普通股的价值，就得扣掉子公司外部股东的那一份。

假设子公司的普通股同股同权。按持股比例估值时，该用哪个数乘 $45\%$？

## 定义

**企业价值与权益桥接**是从集团的[[enterprise-value|企业价值]]（$\mathrm{EV}$）推算母公司发行在外的[[common-stock|普通股]]总价值 $E$ 的过程。本站投资学笔记也称之为**索取权桥接**。

这里的 $\mathrm{EV}$ 只包括合并范围内的经营业务。若各项价值都按同一估值日计算，则
$$
\begin{aligned}
E={}&\mathrm{EV}+A-D-L\\
&-P-\mathrm{NCI}-X.
\end{aligned}
$$
超额现金等非经营资产的价值 $A$ 未计入经营估值，要另行加回。

接下来要扣除不属于母公司普通股股东的部分。$D$ 是集团对外有息债务的价值，$L$ 是另行列示、未计入 $D$ 的[[lease-accounting|租赁负债]]价值。

$P$ 是母公司[[preferred-stock|优先股]]的价值，$\mathrm{NCI}$ 是子公司外部股东所持[[noncontrolling-interest|非控股权益]]的价值。其余需单独扣除的义务和权益记作 $X$。

已在经营估值中反映的资产或义务，不再单独加减。各项之间也不能重复计算。

## 例子

**合并估值与非控股权益.**

假设集团的全部经营业务都在开头那家子公司。估值日，子公司的经营业务值 240 亿美元，对外债务的市值为 40 亿美元。母公司另有 20 亿美元超额现金，发行在外的普通股有 5 亿股。两家公司各自的普通股同股同权，均无潜在稀释或其他调整项。

开头问到的 $45\%$，应当以子公司全部普通股的价值为计算基础。子公司的经营价值扣除对外债务的价值后，剩下的部分才归普通股股东。以亿美元计，非控股权益的价值为
$$
\mathrm{NCI}=(240-40)\times45\%=90.
$$
母公司持有其余 $55\%$ 的股份。下图把这部分股权的价值和母公司自己的超额现金合起来，算出母公司每股普通股值多少钱。

![子公司股权价值 200 亿美元，外部股东占 90 亿，母公司占 110 亿。加上母公司的 20 亿超额现金，归母普通股价值为 130 亿美元，每股 26 美元。](#fig-1)
*两个持股比例都以子公司的股权价值为计算基础。子公司的外部股东无权分享母公司单独持有的超额现金。*

从集团的企业价值出发，能否算出同样的每股价值？集团的经营估值涵盖子公司的全部业务，所以除了扣除对外债务，还得扣除图中右侧的非控股权益。以亿美元计，母公司普通股的总价值为
$$
E=240+20-40-90=130.
$$
按母公司发行在外的 5 亿股计算，每股值 26 美元，与图中的结果一致。

假如合并报表上非控股权益的账面金额只有 30 亿美元，用它代替估出的 90 亿美元，就会少扣 60 亿美元。这样一来，母公司每股普通股的估值将偏高，差额为
$$
\frac{90-30}{5}=12\ \text{美元}.
$$

**减免采购义务的费用.** 现在假设供应商同意减少子公司原先承诺的采购量，条件是子公司为此支付一笔费用。估值日这笔钱尚未支付，现值为 10 亿美元。图中的经营价值已按新的采购量估算，尚未扣除这笔费用。假设费用不影响税款，债务价值等其他条件也不变。

这 10 亿美元中，母公司普通股股东承担多少？

先把费用的现值单列为 $X$。子公司承担了这笔费用，股权价值就会下降，非控股权益也要重算。以亿美元计，
$$
\begin{aligned}
\mathrm{NCI}&=(240-40-10)\times45\%\\
&=85.5,\\
E&=240+20-40-85.5-10\\
&=124.5.
\end{aligned}
$$
两个式子都用到了这 10 亿美元。在第一式中，这笔费用使非控股权益从 90 亿美元降到 85.5 亿美元。因此，第二式虽然扣了 10 亿美元的费用，扣除的非控股权益却比原来少了 4.5 亿美元。母公司普通股股东只承担了余下的 5.5 亿美元。

也可以把这笔付款计入子公司的经营现金流预测。按相同的现值计算，经营价值降到 230 亿美元，费用就不用再单列，$X=0$。非控股权益仍值 85.5 亿美元，母公司普通股的总价值也与前一种算法相同。以亿美元计，
$$
E=230+20-40-85.5=124.5.
$$

如果改由母公司独自承担这笔费用，且母公司无权向子公司追偿，子公司的股权价值就不受影响。非控股权益仍值 90 亿美元，母公司普通股的总价值则从图中的 130 亿美元降至 120 亿美元。

## 性质

**估值中的加减项.**

**市场隐含的企业价值.** 若把母公司普通股的[[market-capitalization|总市值]]代入 $E$，其余各项也按当日市场价值计量，便可反推出市场给集团经营业务的估值。
$$
\begin{aligned}
\mathrm{EV}={}&E-A+D+L\\
&+P+\mathrm{NCI}+X.
\end{aligned}
$$

**超额现金.** 图中母公司持有的 20 亿美元为什么能全额加回？这笔钱不用于日常经营，[[discounted-cash-flow|贴现现金流估值]]也没有计入它的收益。

有些平台先向顾客收款，过一段时间再与商家结算。要判断这类平台账上有多少超额现金，就得看结算和退款需要预留多少钱。

例如，Booking Holdings（`BKNG`）在 2025 年末列报了 52.7 亿美元的预收款（Deferred merchant bookings）。其中既有预计要付给旅行服务商的款项，也有平台预期取得的佣金、差价等收入。旅客取消预订时，大部分预收款可以退还。

仅凭这项负债的余额，算不出 `BKNG` 需要预留的现金。预计付给服务商或退给旅客的钱，若已在经营现金流预测中扣过，从经营价值推算普通股价值时就不再另扣。

**租赁和其他调整.** 租金也有类似的问题。若预测现金流已扣除全额租金，就不再扣相应的租赁负债。若把租赁作为融资处理，相应负债可计入 $D$ 或单列为 $L$，不能两处都扣。

养老金缺口、退役支出和诉讼赔款也只扣除预测中尚未反映的部分。未并表联营公司的现金流若未计入经营估值，可把所持股权的价值计入 $A$。

**每股价值.** 设母公司在估值日发行在外的普通股有 $N$ 股。若每股权利相同，且计算 $E$ 时已扣除其他索取权的价值，每股价值为
$$
V_{\mathrm{share}}=\frac{E}{N}.
$$
如果母公司还授予了员工一批期权，现有普通股股东和期权持有人就要分享同一笔权益价值。扣除其他索取权后，把留给这两方的总价值记作 $E_0$。若单独估出这批期权的价值 $Q$，并把它计入 $X$，则现有普通股的每股价值为
$$
V_{\mathrm{share}}=\frac{E_0-Q}{N}.
$$
另一种办法是假设员工立即用现金行权，近似估算稀释后的每股价值。设每股行权价为 $K$，全部行权可认购 $n$ 股新股。只有当这批期权已可行权，且按本次估值有 $E_0/N>K$ 时，才采用这种近似。

公司收到的行权款增加了权益价值，新发股份计入[[share-dilution|稀释后股数]]，此时不再另扣期权价值 $Q$。这样估出的每股价值为
$$
V_{\mathrm{share}}\approx\frac{E_0+nK}{N+n}.
$$
这种近似忽略了期权的时间价值。假设立即行权只是为了估算稀释的影响，并不预测员工何时行权。

对于已经授予的限制性股票单位（RSU），要看员工满足哪些条件才能取得股份。公司今后还可能授予员工新的股份或期权，作为员工提供服务的报酬。若已将这部分[[stock-based-compensation|股份支付]]作为人工成本计入现金流预测，就不再另扣同一批奖励的价值。

## 关联

**债务到期时各方的所得.**

图中扣掉的是估值日的债务价值。为什么不直接用到期应付的本金？即使债权人能按期收足本息，估值时也要把未来每一笔利息和本金折回估值日。公司陷入财务困境时，债权人到期还可能收不回全部本金。

另设一家公司，只靠普通股和一笔零息债融资。债务面值为 $F$，到期日为 $T$。到期前公司不清算，也不向股东或债权人付款。记到期时公司全部资产的价值为 $V_T$。在股东承担有限责任且没有清算费用的情况下，债权人先受偿，余下的归股东。债务到期时，债权人和普通股股东的所得分别为
$$
\begin{aligned}
D_T&=\min(V_T,F),\\
E_T&=\max(V_T-F,0).
\end{aligned}
$$
普通股股东在 $T$ 时能拿到的金额，恰好等于一份[[call-option|看涨期权]]的到期所得。这里的期权以公司全部资产为标的，行权价为 $F$，到期日为 $T$。即使今天的资产价值低于债务面值，只要到期时仍有机会超过面值，普通股今天就可能有价值。

# enterprise-to-equity value bridge

A parent owns $55\%$ of a subsidiary’s common shares. Investors outside the group hold the remaining $45\%$. The parent consolidates the subsidiary. Suppose our forecast of the group’s [[free-cash-flow|free cash flow to the firm]] also includes all of the subsidiary’s operations. To get from the value of the group’s operations to the value of the parent’s common shares, we need to deduct the outside investors’ share of the subsidiary’s equity.

Suppose all the subsidiary’s common shares carry the same rights. If we value the two stakes in proportion to ownership, which amount should we multiply by $45\%$?

## Definition

The **enterprise-to-equity value bridge** takes us from the group’s [[enterprise-value|enterprise value]] ($\mathrm{EV}$) to the total value $E$ of the parent’s outstanding [[common-stock|common shares]]. The investment notebook also calls this calculation the claims bridge.

Here $\mathrm{EV}$ covers only the group’s consolidated operations. With all items valued as of the same date, we have
$$
\begin{aligned}
E={}&\mathrm{EV}+A-D-L\\
&-P-\mathrm{NCI}-X.
\end{aligned}
$$
We add $A$, the value of excess cash and any other nonoperating assets excluded from the operating valuation.

We then subtract the value of claims held by parties other than the parent’s common shareholders. Here $D$ is the value of interest-bearing debt owed to creditors outside the group. We use $L$ for any [[lease-accounting|lease liabilities]] shown separately from $D$.

$P$ denotes the value of the parent’s [[preferred-stock|preferred stock]] and $\mathrm{NCI}$ the value of [[noncontrolling-interest|noncontrolling interests]] in consolidated subsidiaries. Any other claims requiring a separate deduction make up $X$.

Count each asset or claim once. If the operating valuation already reflects it, leave it out of the bridge.

## Examples

**Consolidated valuation and noncontrolling interests.**

Suppose the subsidiary in the opening example runs all the group’s operations. Those operations are worth USD 24 billion. The market value of the subsidiary’s debt to outside creditors is USD 4 billion. The parent holds USD 2 billion in excess cash and has 500 million common shares outstanding. All common shares in each company carry the same rights. Assume no potential dilution or other adjustments.

To find the value of the subsidiary’s common equity, we deduct its debt from the value of its operations. The $45\%$ applies to that equity value. In billions of US dollars, the noncontrolling interest is worth
$$
\mathrm{NCI}=(24-4)\times45\%=9.
$$
The parent holds the other $55\%$. The figure shows how that stake and the parent’s own excess cash contribute to the value of each of its common shares.

![The outside owners hold USD 9 billion of the subsidiary’s equity and the parent holds USD 11 billion. With its own USD 2 billion in excess cash, the parent’s equity comes to USD 13 billion, or USD 26 per share.](#fig-1)
*Both percentages apply to the subsidiary’s equity. Its outside shareholders have no claim on the parent’s excess cash.*

Do we get the same value per share if we start with the group’s enterprise value? That value includes all of the subsidiary’s operations. Besides deducting its debt, we must account for the outside shareholders’ stake shown on the right of the figure. In billions of US dollars, the parent’s common equity is worth
$$
E=24+2-4-9=13.
$$
Dividing by the parent’s 500 million outstanding shares gives USD 26 per share, just as in the figure.

Suppose the consolidated balance sheet shows a book value of USD 3 billion for the noncontrolling interest. Deducting that figure instead of the estimated USD 9 billion would overstate the parent’s common equity by USD 6 billion. The overstatement in dollars per share would be
$$
\frac{9-3}{0.5}=12.
$$

**A fee to reduce a purchase commitment.** Suppose the subsidiary agrees to pay its supplier a fee in exchange for a reduction in the quantity it must buy. The fee is still unpaid on the valuation date and has a present value of USD 1 billion. The operating value in the figure reflects the new purchase volume but excludes the fee. Assume the fee has no tax effect and nothing else changes, including the value of the debt.

How much of the USD 1 billion cost do the parent’s common shareholders bear?

First, treat the present value of the fee as a separate deduction $X$ in the group’s bridge. Since the subsidiary owes the fee, its equity is worth less. We therefore need to revalue the noncontrolling interest. In billions of US dollars,
$$
\begin{aligned}
\mathrm{NCI}&=(24-4-1)\times45\%\\
&=8.55,\\
E&=24+2-4-8.55-1\\
&=12.45.
\end{aligned}
$$
Why does the USD 1 billion fee appear in both calculations? In the first, it reduces the value of the outside shareholders’ stake from USD 9 billion to USD 8.55 billion. In the second, we deduct the entire fee, but we now deduct USD 450 million less for the noncontrolling interest. The parent’s common shareholders therefore bear USD 550 million of the cost.

Alternatively, we can include the payment in the subsidiary’s operating cash flow forecast. Using the same present value for the payment brings the value of operations down to USD 23 billion. We no longer need a separate deduction, so $X=0$. The outside shareholders’ stake is still worth USD 8.55 billion. In billions of US dollars, the two methods give the same result for the parent’s common equity.
$$
E=23+2-4-8.55=12.45.
$$

What if the parent alone owed the fee and had no right to reimbursement from the subsidiary? The subsidiary’s equity would be unaffected. The outside shareholders’ stake would still be worth USD 9 billion, and the parent’s common equity would fall from USD 13 billion to USD 12 billion.

## Properties

**Valuation adjustments.**

**Market-implied enterprise value.** Set $E$ equal to the [[market-capitalization|market capitalization]] of the parent’s common shares and use market values as of the same date for the other items. Solving for $\mathrm{EV}$ gives the value the market assigns to operations.
$$
\begin{aligned}
\mathrm{EV}={}&E-A+D+L\\
&+P+\mathrm{NCI}+X.
\end{aligned}
$$

**Excess cash.** Why can we add back all USD 2 billion of the parent’s cash in the figure? The business does not need it to operate, and the [[discounted-cash-flow|discounted cash flow valuation]] excludes the income it earns.

Consider a platform that collects payments from customers before settling with merchants. To estimate how much of its cash is excess, we first need to know how much it must keep available for settlements and refunds.

At the end of 2025, Booking Holdings (`BKNG`) reported USD 5.27 billion in deferred merchant bookings. This balance included amounts the company expected to pay travel providers as well as commissions, margins and fees it expected to earn. Most of the payments were refundable in the event of cancellation.

The liability alone does not tell us how much cash `BKNG` needs for settlements and refunds. If the operating cash flow forecast already accounts for payments to providers and refunds to travelers, deducting those amounts again in the bridge would count them twice.

**Leases and other adjustments.** The same principle applies to rent. If the cash flow forecast deducts rent in full, omit the corresponding lease liability from the bridge. If leases are treated as financing, include the liability once, either in $D$ or separately in $L$.

Deduct only the portion of pension deficits, asset retirement costs and legal settlements that the forecast omits. Include the value of a stake in an unconsolidated associate in $A$ if the operating valuation excludes the cash flows from that stake.

**Value per share.** Let $N$ be the number of the parent’s common shares outstanding on the valuation date. If all shares carry the same rights and the bridge accounts for all other claims, the value per share is
$$
V_{\mathrm{share}}=\frac{E}{N}.
$$
Suppose the parent has granted options to employees. Let $E_0$ denote the value left for common shareholders and option holders after deducting all other claims. If we value the options separately at $Q$ and include that amount in $X$, the value of each outstanding share is
$$
V_{\mathrm{share}}=\frac{E_0-Q}{N}.
$$
An alternative is to estimate dilution by assuming immediate exercise for cash. Let $K$ be the strike price per share and $n$ the number of new shares the company would issue if employees exercised all the options. We use this approximation only if the options are already exercisable and our valuation gives $E_0/N>K$.

The exercise proceeds increase the value of equity, and the new shares enter the [[share-dilution|diluted share count]]. With no separate deduction for $Q$, the estimated value per share is
$$
V_{\mathrm{share}}\approx\frac{E_0+nK}{N+n}.
$$
This approximation ignores the time value of the options. It makes no prediction about when employees will exercise them.

For outstanding restricted stock units (RSUs), check which conditions employees must meet to receive shares. The company may also plan to grant new shares or options as [[stock-based-compensation|stock-based compensation]] for future services. If the cash flow forecast already includes those awards in labor costs, do not deduct their value again.

## Connections

**Payoffs to creditors and shareholders at debt maturity.**

The diagram deducts what the debt is worth on the valuation date. Why not deduct its face value? Even if creditors are certain of full payment, we need to discount each interest and principal payment to the valuation date. If the company is in financial distress, creditors may also recover less than the full amount.

Consider a different firm financed solely by common shares and one zero-coupon bond with face value $F$ due at time $T$. Assume no liquidation or payments to shareholders or creditors before maturity. Let $V_T$ be the value of all the firm’s assets at maturity. With limited liability and no liquidation costs, creditors are paid first and shareholders receive the residual. Their respective payoffs are
$$
\begin{aligned}
D_T&=\min(V_T,F),\\
E_T&=\max(V_T-F,0).
\end{aligned}
$$
The shareholders’ payoff is that of a [[call-option|call option]] on the firm’s assets with strike $F$ and expiry $T$. Even if the assets are worth less than $F$ today, the shares may still have value because the assets could be worth more than $F$ at maturity.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[>=Stealth, every node/.style={font=\small}, box/.style={draw=black!50,rounded corners=3pt,inner sep=5pt,align=center}, gain/.style={draw=teal!65!black,fill=teal!6}, edge/.style={->,line width=.8pt,black!70}]
  \node[box] (sub) at (0,0) {子公司经营价值 $240$\\[2pt]$-$ 债务价值 $40$};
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
  \node[box] (sub) at (0,0) {Subsidiary operations $24$\\[2pt]$-$ Debt $4$};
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
