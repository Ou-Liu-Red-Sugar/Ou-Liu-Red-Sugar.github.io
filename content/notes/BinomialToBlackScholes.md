---
title: "From Binomial Trees to Black–Scholes and the Volatility Smile"
slug: from-binomial-trees-to-black-scholes
date: 2026-12-16
lastmod: 2026-12-17
isCJKLanguage: false
math: true
draft: false
description: "Start from a formula-free one-step binomial tree to build replication, diffusive scaling and the Black–Scholes curvature balance, then test constant volatility against crash jumps and regime shifts to uncover the volatility smile and Breeden–Litzenberger butterfly arbitrage."
tags:
  - Financial Engineering
  - Black–Scholes
  - Binomial Trees
  - Volatility Smile
  - Interactive
categories:
  - Mathematics
ShowToc: true
TocOpen: false
comments: true
---

A share worth \(\$100\) today can rise to \(\$130\) or fall to \(\$80\) tomorrow. Interest is zero. A call struck at \(\$100\) pays \(\$30\) in the first case and zero in the second. With a $70\%$ chance of a rise, its expected payoff is \(\$21\). How can we obtain exactly the same payoffs for \(\$12\)?

Build a portfolio of $\Delta$ shares and $B$ dollars in cash. First adjust the shares until the two final values differ by \(\$30\). Then adjust cash so the down-state value is zero. Once both payoffs match, change the up-probability $p$. Does the cost of the portfolio move?

{{< bs-geometry-lab "replicate" >}}

Solving $130\Delta+B=30$ and $80\Delta+B=0$ gives $\Delta=0.60$ and $B=-48$. Buying $0.60$ shares for \(\$60\) and borrowing \(\$48\) costs \(\$12\). The portfolio and the option pay the same amount in either state, so they must have the same price today. Expressing the cost as a weighted average of payoffs gives the risk-neutral weight
\[
    V_0 = \Delta S_0 + B = q\,C_u + (1 - q)\,C_d, \qquad q = \frac{S_0 - S_d}{S_u - S_d} = 0.40.
\]
At zero interest, the weight $q$ is risk-neutral because it makes the expected stock price tomorrow equal to today’s price, $0.40\times130+0.60\times80=100$. In tab 2, lower the actual up probability $p$ from $0.70$ to $0.40$. The expected payoff falls from \(\$21\) to \(\$12\), meeting the unchanged replication cost. Now set the market quote to \(\$16\). With no trading costs, selling the option and buying the replicating portfolio leaves \(\$4\) today. Their terminal cash flows cancel.

With just two states and distinct terminal stock prices, the same two equations yield a portfolio for any pair of payoffs. This is market completeness in our one-period model. If the stock can also close at $100$, what will the same portfolio be worth in that third state?

{{< breakable-proof "third" >}}

## Step size and expiry risk {#melting-the-kink}

A one-step tree permits only two outcomes, whereas a real share ticks continuously until expiry. Split the horizon $T$ into $N$ sub-steps of length $\Delta t = T/N$, let $\sigma$ denote annualised volatility so each tick multiplies the price by $u = e^{\sigma(\Delta t)^\alpha}$ or $d = 1/u$, and roll the one-step replication backwards node by node from the expiry payoff $(S_T - K)^+$.

Hold the spot price and maturity fixed and increase the step count from $4$ to $64$. The bars use a common scale, with the Black–Scholes price marked by a blue dashed line. Does the tree price still approach it if we change the exponent $\alpha$?

{{< bs-geometry-lab "melt" >}}

Each log move has magnitude $\sigma(\Delta t)^\alpha$. The squared moves sum to $N\sigma^2(T/N)^{2\alpha}$. For $\alpha=1$ this goes to zero and the price approaches the payoff. For $\alpha=1/4$ it grows like $\sqrt N$. Only $\alpha=1/2$ keeps the sum equal to $\sigma^2T$. This is the scaling in the Cox–Ross–Rubinstein tree, whose prices converge to the **{{< wiki "black-scholes-formula" "Black–Scholes" >}}** price.

Switch to “Near expiry” to zoom in on the strike of $100$. The {{< wiki "option-greeks" "slope" >}} $\Delta$ gives hedge shares per call. Its sensitivity to spot is $\Gamma$. We use $252$ trading days of $390$ minutes each, $r=0$ and $\sigma=25\%$. With ten minutes left, a move from $99.5$ to $100.5$ changes $\Delta$ from about $0.02$ to $0.98$. Repeated crossings of the strike can require large hedge adjustments.

## Curvature, time decay and the Black–Scholes equation {#curvature-and-gamma}

Hold one call with maturity $T = 0.25$ years and short $\Delta=\partial V/\partial S$ shares. This cancels the first-order price move. Move spot in either direction and the call price lies above its tangent. The figure subtracts the two values directly for one call. For small moves the gap is approximately $\frac12\Gamma(\Delta S)^2$, where $\Gamma=\partial^2 V/\partial S^2$.

{{< bs-geometry-lab "curvature" >}}

Along a smooth path each $\Delta S$ is of order $\Delta t$, so the sum of squares vanishes as the grid is refined. On the tree, log moves of size $\sigma\sqrt{\Delta t}$ give relative changes $\Delta S/S\approx\pm\sigma\sqrt{\Delta t}$ and squared moves $(\Delta S)^2\approx\sigma^2 S^2\Delta t$ of order $\Delta t$, leaving a curvature term in the limit. See [quadratic variation](../from-binomial-trees-to-brownian-motion/#qv-and-roughness) for the Brownian counterpart.

The right panel estimates one day’s P&amp;L on 100 calls. Hedging cancels the linear term in the stock move. Since $(\pm\sigma\sqrt{\Delta t})^2=\sigma^2\Delta t$, both moves leave the same curvature gain $\frac12\sigma^2 S^2\Gamma\,\Delta t$ and time term $\Theta\,\Delta t$ ($\Theta=\partial V/\partial t$). To this order the hedge $V-\Delta S$ is locally riskless, so no-arbitrage requires it to earn $r(V-\Delta S)\Delta t$. Dividing by $\Delta t$ gives
\[
    \Theta + \frac{1}{2}\sigma^2 S^2 \Gamma = r(V - \Delta S).
\]
This is the Black–Scholes equation. In the chart $r=0$, so at the pricing volatility the expected curvature gain offsets time decay. With hedge volatility $\sigma_0$ the approximate hedged gain over a short interval is
\[
    \Delta\Pi \approx \frac{1}{2}\Gamma S^2 \left[\left(\frac{\Delta S}{S}\right)^2 - \sigma_0^2\,\Delta t\right].
\]
Now switch to the dealer example (with $T=0.15$ years and $\sigma=22\%$). For each call sold at strike $92$, the dealer buys about $0.86$ calls at strike $108$. The exact quantity is the ratio of the two gammas at $S=100$, so net gamma vanishes there. The share hedge is $-\Delta$, so a small price move calls for a trade of approximately $-\Gamma\,\Delta S$ shares. Compare spot prices $90$ and $108$. Net gamma has opposite signs, so the same small rally calls for opposite trades.

<details>
<summary>The heat equation and the payoff kink</summary>

The price curves also admit a heat equation interpretation. In the Black–Scholes equation just derived, set $\tau=T-t$, $x=\ln(S/K)+(r-\sigma^2/2)\tau$ and $u(x,\tau)=e^{r\tau}C(S,\tau)$. This gives
\[
    \frac{\partial u}{\partial\tau} = \frac{1}{2}\sigma^2 \frac{\partial^2 u}{\partial x^2}, \qquad u(x, 0) = K(e^x - 1)^+.
\]
As time to expiry $\tau\gt 0$ increases, diffusion rounds off the sharp initial kink at the strike—matching how the option curve rises smoothly above the payoff hockey stick.

</details>

## The volatility smile and the butterfly spread {#volatility-smile}

Fix a maturity. For each strike $K$, solve the Black–Scholes formula for the volatility $\sigma_{\mathrm{imp}}(K)$ that matches the call quote. If the quotes come from the same constant-volatility model, the resulting curve is flat.

The experiment below uses $r=3\%$ and $T=0.5$ years. Compare “Flat BS”, “Crash jump” and “Two regimes”. Move the shared guide to $K=70$ and compare {{< wiki "implied-volatility" "implied volatility" >}} and risk-neutral density at that strike. Then choose “Break convexity”. Can the average of the two neighbouring quotes fall below the middle quote?

{{< bs-geometry-lab "smile" >}}

The jump model allows large downward moves and raises implied volatility at low strikes. The two-regime model mixes prices computed at $16\%$ and $42\%$ volatility with weights of $75\%$ and $25\%$. Its implied volatilities rise in both wings.

Assume a continuous {{< wiki "risk-neutral-measure" "risk-neutral density" >}} $q$ for the terminal price. The call price is $C(K)=e^{-rT}\int_K^\infty(s-K)q(s)\,ds$. The integrand vanishes at the lower limit, so $\partial_K C=-e^{-rT}\int_K^\infty q(s)\,ds$. A second derivative gives the **Breeden–Litzenberger identity**
\[
    q(K) = e^{rT}\,\frac{\partial^2 C}{\partial K^2}.
\]
The chart uses three quotes spaced by $h=0.5$. Buying one call on each wing and selling two at the centre costs $C(K-h)-2C(K)+C(K+h)$. This **butterfly spread** pays $(h-|S_T-K|)^+$ at expiry, always nonnegative. A negative cost identifies three inconsistent quotes. Passing the finite grid test alone cannot establish consistency at every strike.

## Black–Scholes as a quoting coordinate system {#quoting-coordinates}

Real markets violate constant volatility without retiring the Black–Scholes model. Across the no-arbitrage price band, the Black–Scholes call price increases strictly with $\sigma$ ($\operatorname{Vega} = \partial C/\partial\sigma \gt 0$), establishing a smooth bijection between dollar option quotes and implied volatilities.

Raw dollar prices mix spot level, moneyness and maturity together; converting quotes through the Black–Scholes map factors out baseline log-normal diffusion, displaying any remaining tilt, wing lift and twist as geometry driven by jump risk, regime shifts and hedging friction.
