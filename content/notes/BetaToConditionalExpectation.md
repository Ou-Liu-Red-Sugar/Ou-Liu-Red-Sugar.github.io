---
title: "From Beta to Conditional Expectation"
slug: from-beta-to-conditional-expectation
date: 2026-12-24T03:30:00+08:00
lastmod: 2026-12-24T13:05:00+08:00
isCJKLanguage: false
math: true
draft: false
description: "A short straddle loses money whenever the market drops, yet its market beta is zero. Follow orthogonal projection from the two-dimensional regression plane to the closed subspace L²(σ(X)), pass through zero-probability continuous slices and heavy-tailed L¹ distributions to the Radon–Nikodym definition of conditional expectation, and see why linear beta hedging leaves tail concavity intact."
tags:
  - Beta
  - Conditional expectation
  - Least squares
  - Radon–Nikodym theorem
  - Interactive experiments
categories:
  - Mathematics
ShowToc: true
TocOpen: false
comments: true
---

Suppose a broad market index stands at $100$ and the monthly risk-free rate is zero. At the start of the month we commit our capital to writing an at-the-money straddle on the index (selling both a $100$-strike call and a $100$-strike put), collecting $4\%$ of capital in option premium upfront; at month-end, whichever side finishes in the money requires a payout equal to $1.2$ times the market’s absolute percentage move. Writing $X$ for the market’s monthly excess return, the portfolio’s monthly excess return is fixed deterministically by $Y = 4\% - 1.2|X|$.

If the market is equally likely to fall by $5\%$, finish flat, or rise by $5\%$ (probability $1/3$ each), the portfolio returns $-2\%$, $+4\%$, and $-2\%$ across the three states. Once we observe $X$, no uncertainty remains in $Y$, and every $5\%$ market drop inflicts a $2\%$ loss. Fit a straight line to $Y$ against $X$, however, and the portfolio’s market beta comes out identically zero. Why does a slope built to measure market sensitivity miss a deterministic crash loss, and what mathematical object recovers the full predictive content of observing $X$?

## Least-squares lines and two-dimensional projection {#regression-line}

Fix a probability space $(\Omega,\mathcal F,\mathbb P)$, with expectation defined via the {{< wiki "lebesgue-integral" "Lebesgue integral" >}} $\mathbb E[U]=\int_\Omega U\,\mathrm d\mathbb P$. Let the excess returns $X$ and $Y$ on the benchmark and portfolio have finite second moments ($\mathbb E[X^2]\lt\infty$, $\mathbb E[Y^2]\lt\infty$) with $\operatorname{Var}(X)\gt 0$. Restricting forecasts of $Y$ to affine functions $a+bX$, least squares chooses the intercept $a$ and slope $b$ minimizing the mean squared error $\mathbb E[(Y-a-bX)^2]$.

Split the forecast residual $e=Y-a-bX$ into a zero-mean fluctuation $\bigl(Y-\mathbb E[Y]-b(X-\mathbb E[X])\bigr)$ plus a constant bias $\bigl(\mathbb E[Y]-b\mathbb E[X]-a\bigr)$. Squaring and taking expectations eliminates the cross term:
\[
    \mathbb E\bigl[(Y-a-bX)^2\bigr]
    =\operatorname{Var}(Y-bX)+\bigl(\mathbb E[Y]-b\mathbb E[X]-a\bigr)^2.
\]
For any fixed slope $b$, setting $a=\mathbb E[Y]-b\mathbb E[X]$ zeroes out the second term by shifting the line until the mean residual vanishes. Expanding the remaining variance $\operatorname{Var}(Y)-2b\operatorname{Cov}(X,Y)+b^2\operatorname{Var}(X)$ and completing the square in $b$ yields a unique minimum because $\operatorname{Var}(X)\gt 0$; its slope is the portfolio’s {{< wiki "portfolio-beta" "beta" >}} against the benchmark:[^beta]
\[
    \beta=\frac{\operatorname{Cov}(X,Y)}{\operatorname{Var}(X)},
    \qquad
    a=\mathbb E[Y]-\beta\,\mathbb E[X].
\]

Inside the space $L^2(\Omega,\mathcal F,\mathbb P)$ equipped with the inner product $\langle U,V\rangle=\mathbb E[UV]$, the optimal pair $(a,\beta)$ is characterized by two **normal equations**:
\[
    \mathbb E[e\cdot 1]=0,
    \qquad
    \mathbb E[e\cdot X]=0.
\]
Together they state that the residual $e=Y-(a+\beta X)$ is orthogonal to the two-dimensional plane $V_{\mathrm{lin}}=\operatorname{span}\{1,X\}$ spanned by the constant $1$ and the benchmark return $X$. The regression line $\widehat Y_{\mathrm{lin}}=a+\beta X$ is therefore the orthogonal projection of $Y$ onto $V_{\mathrm{lin}}$. By the Pythagorean theorem, $\operatorname{Var}(Y)=\beta^2\operatorname{Var}(X)+\operatorname{Var}(e)$, so the familiar $R^2=\beta^2\operatorname{Var}(X)/\operatorname{Var}(Y)$ measures only the share of variance aligned with the single direction $X-\mathbb E[X]$.

Return to the three equiprobable market states $X\in\{-5\%,0\%,+5\%\}$ and write $(y_-,y_0,y_+)$ for the portfolio returns. Because $\mathbb E[X]=0$, the basis vectors $1$ and $X$ are already orthogonal, decoupling intercept and slope:
\[
    a=\frac{y_-+y_0+y_+}{3},
    \qquad
    \beta=\frac{-5\%\cdot y_-+5\%\cdot y_+}{(-5\%)^2+(5\%)^2}=\frac{y_+-y_-}{10\%}.
\]
The flat state $X=0$ contributes nothing to $XY$, so $y_0$ shifts the intercept $a$ without ever entering $\beta$; whenever the two wings satisfy $y_-=y_+$, the numerator cancels to give $\beta=0$. For the short straddle $(-2\%,+4\%,-2\%)$, the absolute move $|X|$ (equal to $X^2/5\%$ on this three-point support) is even in $X$, so $\mathbb E[X|X|]=0$: the centered payoff $|X|-\mathbb E[|X|]$ stands perpendicular to the entire plane $\operatorname{span}\{1,X\}$ and casts zero shadow onto it.

{{< beta-lab "slope" >}}

With “Link ends” checked, drag the left dot down to $-5\%$: losses in a falling market deepen and the flat fitted line drops to $-2\%$, yet both $\beta$ and $R^2$ remain stuck at zero while the down state carries a $-3$ percentage-point residual. Uncheck “Link ends” and raise the right dot alone to break the symmetry and tilt $\beta$ positive.

## Group means and L² subspace projection {#conditional-means}

Real portfolios rarely move as an exact deterministic function of one index. Keep the three market probabilities at $1/3$ each, and split the down-market state $\{X=-5\%\}$ into two equally likely outcomes in which the portfolio loses $1\%$ or $3\%$ (overall probability $1/6$ each), allowing similar intra-slice dispersion elsewhere. Knowing $X$ no longer pins down an individual realization of $Y$; any predictor $g(X)$ depending on $X$ alone must assign a single constant $c_i=g(x_i)$ to every outcome inside the slice $\{X=x_i\}$.

Within the down-market slice $\{X=-5\%\}$, measured in percentage points, predicting $c$ produces a conditional mean squared error of
\[
    \frac{(-1-c)^2+(-3-c)^2}{2}=1+(c+2)^2.
\]
Choosing the slice average $c=-2$ eliminates the quadratic bias term and achieves the minimum slice error of $1$ (the conditional variance within that state). The flat regression line predicts $c=0$ on the same slice, adding $(-2-0)^2=4$ units of squared conditional bias on top of the irreducible variance $1$ for a slice error of $5$.

Taking the slice average $m(x_i)=\mathbb E[Y\mathbf 1_{\{X=x_i\}}]/\mathbb P(X=x_i)$ on each positive-probability state and evaluating it at the observed $X$ forms the {{< wiki "conditional-expectation" "conditional expectation" >}} $m(X)=\mathbb E[Y\mid X]$. Once we drop the affine restriction, all square-integrable forecasts determined by $X$ form an infinite-dimensional closed subspace of {{< wiki "lp-spaces" "L² space" >}}:
\[
    L^2(\sigma(X))=\bigl\{g(X)\in L^2(\mathbb P):g\colon\mathbb R\to\mathbb R\text{ Borel measurable}\bigr\},
\]
containing the regression plane $V_{\mathrm{lin}}=\operatorname{span}\{1,X\}$ as a two-dimensional slice.

{{< proposition id="prop-l2-projection" title="L² optimal prediction and three-way variance decomposition" >}}
Let $Y\in L^2(\Omega,\mathcal F,\mathbb P)$ and write $\mathcal G=\sigma(X)$. There exists an almost surely unique orthogonal projection $M\in L^2(\mathcal G)$ of $Y$ onto the closed subspace $L^2(\mathcal G)$, satisfying:
1. **Equivalence of local integrals and orthogonality**: $M\in L^2(\mathcal G)$ satisfies $\mathbb E[(Y-M)Z]=0$ for all $Z\in L^2(\mathcal G)$ if and only if $\mathbb E[M\mathbf 1_B]=\mathbb E[Y\mathbf 1_B]$ for every measurable event $B\in\mathcal G$. For every forecast $Z\in L^2(\mathcal G)$,
\[
    \mathbb E\bigl[(Y-Z)^2\bigr]=\mathbb E\bigl[(Y-M)^2\bigr]+\mathbb E\bigl[(M-Z)^2\bigr].
\]
2. **Iterated projection and three-way variance split**: If also $X\in L^2(\mathbb P)$ with $\operatorname{Var}(X)\gt 0$, the regression line $\widehat Y_{\mathrm{lin}}=a+\beta X$ is the orthogonal projection onto $V_{\mathrm{lin}}$ both of $Y$ and of $M$; the linear residual $e=Y-\widehat Y_{\mathrm{lin}}$ satisfies $\mathbb E[e\mid X]=M-(a+\beta X)$, and total variance splits orthogonally into three nonnegative parts:
\[
    \operatorname{Var}(Y)
    =\beta^2\operatorname{Var}(X)
    +\mathbb E\bigl[(M-a-\beta X)^2\bigr]
    +\mathbb E\bigl[(Y-M)^2\bigr].
\]
{{< /proposition >}}

{{< proof >}}
The space $L^2(\mathcal G)=L^2(\Omega,\mathcal G,\mathbb P|_{\mathcal G})$ is itself a complete Hilbert space and embeds isometrically into $L^2(\Omega,\mathcal F,\mathbb P)$, so it is a closed subspace. By the Hilbert-space projection theorem, a minimizer $M\in L^2(\mathcal G)$ of $\|Y-Z\|_2$ exists, is almost surely unique, and is characterized by $\mathbb E[(Y-M)Z]=0$ for all $Z\in L^2(\mathcal G)$.

Setting $Z=\mathbf 1_B$ ($B\in\mathcal G$) gives $\mathbb E[M\mathbf 1_B]=\mathbb E[Y\mathbf 1_B]$. Conversely, if $\mathbb E[(Y-M)\mathbf 1_B]=0$ holds for every $B\in\mathcal G$, linearity extends the identity to all $\mathcal G$-measurable simple functions. For arbitrary $Z\in L^2(\mathcal G)$, approximate $Z$ in $L^2$ by bounded truncations $Z_n=Z\mathbf 1_{\{|Z|\le n\}}$, and each $Z_n$ uniformly (hence in $L^2$) by $\mathcal G$-measurable simple functions; the Cauchy–Schwarz bound $|\mathbb E[(Y-M)(Z-S)]|\le\|Y-M\|_2\|Z-S\|_2\to 0$ yields $\mathbb E[(Y-M)Z]=0$. Expanding $(Y-Z)^2=\bigl((Y-M)+(M-Z)\bigr)^2$ and noting $M-Z\in L^2(\mathcal G)$ proves the Pythagorean identity.

When $X\in L^2(\mathbb P)$ with $\operatorname{Var}(X)\gt 0$, both $1$ and $X$ lie in $L^2(\mathcal G)$, so $\mathbb E[M]=\mathbb E[Y]$ and $\mathbb E[MX]=\mathbb E[YX]$, implying $\operatorname{Cov}(X,M)=\operatorname{Cov}(X,Y)$; thus $M$ and $Y$ project onto the same line $\widehat Y_{\mathrm{lin}}=a+\beta X\in V_{\mathrm{lin}}$. Since $\widehat Y_{\mathrm{lin}}\in L^2(\mathcal G)$, every $B\in\mathcal G$ satisfies $\mathbb E[(e-(M-\widehat Y_{\mathrm{lin}}))\mathbf 1_B]=\mathbb E[(Y-M)\mathbf 1_B]=0$, identifying $\mathbb E[e\mid X]=M-\widehat Y_{\mathrm{lin}}$. Finally, write
\[
    Y-\mathbb E[Y]=\bigl(\widehat Y_{\mathrm{lin}}-\mathbb E[Y]\bigr)+\bigl(M-\widehat Y_{\mathrm{lin}}\bigr)+\bigl(Y-M\bigr).
\]
The third summand is orthogonal to all of $L^2(\mathcal G)$ (including the first two), while $M-\widehat Y_{\mathrm{lin}}$ is orthogonal to $V_{\mathrm{lin}}$ (containing $\widehat Y_{\mathrm{lin}}-\mathbb E[Y]=\beta(X-\mathbb E[X])$). Squaring and taking expectations yields the three-way variance decomposition.
{{< /proof >}}

This decomposition pries apart the linear regression residual $\operatorname{Var}(e)$ into two distinct mechanisms: $\mathbb E[(Y-M)^2]$ is genuine idiosyncratic noise left after knowing $X$ in full, whereas $\mathbb E[(M-a-\beta X)^2]$ is predictable structure determined by $X$ that linear regression discards because $m(X)$ is curved.

When does the middle nonlinear gap vanish identically so that the regression line equals the conditional expectation? The canonical case is when $(X,Y)$ is **jointly Gauss** with $\operatorname{Var}(X)\gt 0$. Because $(X,e)=(X,\,Y-a-\beta X)$ is a linear image of $(X,Y)$, it remains jointly Gauss, while the normal equations force $\operatorname{Cov}(X,e)=0$. For jointly Gauss pairs, zero covariance implies full stochastic independence, so $e$ is independent of $X$: for every Borel set $A\subseteq\mathbb R$, $\mathbb E[e\mathbf 1_{\{X\in A\}}]=\mathbb E[e]\mathbb P(X\in A)=0$, and {{< thmref "prop-l2-projection" >}} (1) yields $\mathbb E[Y\mid X]=a+\beta X$ almost surely. Once option convexity or stress-driven deleveraging enters, orthogonality no longer implies independence, and $m(X)$ bends away from $a+\beta X$.

{{< beta-lab "projection" >}}

Switch among the three regimes above: under “Jointly Gauss”, the mint conditional-expectation curve lies directly on the blue regression line and the gold nonlinear share in the variance bar vanishes; under “Short straddle” or “Crash skew”, dragging curvature $\kappa$ and the slice cursor $X$ shifts variance into the nonlinear gap and exposes the negative conditional residual $\mathbb E[e\mid X]$ in the left tail.

## Continuous observations, σ-algebras and the Radon–Nikodym theorem {#radon-nikodym}

Defining conditional expectation purely as an $L^2$ projection looks tempting until continuous data and heavy tails break two of its premises in turn:

First, **continuous observations have zero-probability slices**. Whenever the market return $X$ follows a continuous density, every individual point event $\{X=x\}$ satisfies $\mathbb P(X=x)=0$. The elementary slice ratio $\mathbb E[Y\mathbf 1_{\{X=x\}}]/\mathbb P(X=x)$ collapses to $0/0$.

Second, **heavy-tailed payoffs can lack second moments**. Financial crash losses, credit defaults, and catastrophe claims frequently exhibit Pareto power-law tails $\mathbb P(|Y|\gt y)\sim c\,y^{-\alpha}$. When $1\lt\alpha\le 2$, the first absolute moment $\mathbb E[|Y|]\lt\infty$ is finite—so the average return given market conditions remains well posed—yet $\mathbb E[Y^2]=+\infty$. Variance, covariance, $\beta$, and the Hilbert-space inner product on $L^2$ all cease to exist.

Look back at {{< thmref "prop-l2-projection" >}} (1): the local integral identity $\mathbb E[M\mathbf 1_B]=\mathbb E[Y\mathbf 1_B]$ bypasses both obstacles at once. It performs no division by state probabilities (matching integrals across all observable positive-measure events $B=\{X\in A\}$ instead), and it requires only first-moment integrability $Y\in L^1(\mathbb P)$. Replacing the event family $\sigma(X)$ generated by one index with an arbitrary {{< wiki "sigma-algebra-and-measurable-space" "sub-σ-algebra" >}} $\mathcal G\subseteq\mathcal F$ handles a single benchmark, a vector of factors, or a continuous-time price filtration $(\mathcal F_t)_{t\ge 0}$ under one definition.

{{< definition id="def-cond-exp" title="Conditional expectation given a sub-σ-algebra" >}}
Let $Y\in L^1(\Omega,\mathcal F,\mathbb P)$ and let $\mathcal G\subseteq\mathcal F$ be a sub-$\sigma$-algebra. A random variable $M\in L^1(\Omega,\mathcal F,\mathbb P)$ is a version of the **conditional expectation** of $Y$ given $\mathcal G$, written $M=\mathbb E[Y\mid\mathcal G]$, if:
1. **Measurability**: $M$ is $\mathcal G$-measurable;
2. **Local integral preservation**: for every event $B\in\mathcal G$,
\[
    \int_B M\,\mathrm d\mathbb P=\int_B Y\,\mathrm d\mathbb P.
\]
{{< /definition >}}

Dropping either requirement breaks the concept immediately. Without $\mathcal G$-measurability, $M=Y$ itself satisfies every integral identity while peeking at unrevealed information outside $\mathcal G$; keeping $\mathcal G$-measurability while testing the integral only on $B=\Omega$ (or only against $1$ and $X$) admits both the constant $\mathbb E[Y]$ and the regression line $a+\beta X$, which misstate the local average on crash sets such as $B=\{X\le -4\%\}\in\sigma(X)$. For general $Y\in L^1(\mathbb P)$, existence comes directly from the {{< wiki "radon-nikodym-and-lebesgue-decomposition" "Radon–Nikodym theorem" >}}.[^mean]

{{< theorem id="thm-rn-cond-exp" title="Existence, uniqueness and calculus of conditional expectation" >}}
For every $Y\in L^1(\Omega,\mathcal F,\mathbb P)$ and every sub-$\sigma$-algebra $\mathcal G\subseteq\mathcal F$:
1. **Existence and uniqueness**: a random variable $\mathbb E[Y\mid\mathcal G]$ satisfying {{< thmref "def-cond-exp" >}} exists, and any two versions are equal almost surely.
2. **Tower property and pulling out known factors**: if $\mathcal H\subseteq\mathcal G\subseteq\mathcal F$, then almost surely
\[
    \mathbb E\bigl[\mathbb E[Y\mid\mathcal G]\,\big|\,\mathcal H\bigr]=\mathbb E[Y\mid\mathcal H];
\]
if $Z$ is $\mathcal G$-measurable with $ZY\in L^1(\mathbb P)$, then $\mathbb E[ZY\mid\mathcal G]=Z\,\mathbb E[Y\mid\mathcal G]$ almost surely.
3. **Conditional Jensen contraction and L² recovery**: for any convex $\varphi\colon\mathbb R\to\mathbb R$ with $\varphi(Y)\in L^1(\mathbb P)$, $\varphi(\mathbb E[Y\mid\mathcal G])\le\mathbb E[\varphi(Y)\mid\mathcal G]$ a.s.; in particular, $\|\mathbb E[Y\mid\mathcal G]\|_p\le\|Y\|_p$ for all $1\le p\le\infty$, recovering the orthogonal projection of {{< thmref "prop-l2-projection" >}} when $p=2$.
{{< /theorem >}}

{{< proof >}}
**Uniqueness**: If $M_1,M_2\in L^1(\Omega,\mathcal G,\mathbb P)$ both satisfy {{< thmref "def-cond-exp" >}}, the event $B_+=\{M_1-M_2\gt 0\}$ belongs to $\mathcal G$ and satisfies $\int_{B_+}(M_1-M_2)\,\mathrm d\mathbb P=0$; strict positivity on $B_+$ forces $\mathbb P(B_+)=0$, and symmetrically $\mathbb P(M_1-M_2\lt 0)=0$.

**Existence**: Decompose $Y=Y_+-Y_-$ into nonnegative parts and define $\nu_\pm(B)=\int_B Y_\pm\,\mathrm d\mathbb P$ ($B\in\mathcal G$) on $(\Omega,\mathcal G)$. Because $Y\in L^1(\mathbb P)$, $\nu_+$ and $\nu_-$ are finite measures on $(\Omega,\mathcal G)$ with $\nu_\pm\ll\mathbb P|_{\mathcal G}$. By the Radon–Nikodym theorem on $(\Omega,\mathcal G)$, there exist nonnegative $\mathcal G$-measurable densities $U,V$ satisfying $\nu_+(B)=\int_B U\,\mathrm d\mathbb P$ and $\nu_-(B)=\int_B V\,\mathrm d\mathbb P$ for all $B\in\mathcal G$. Finiteness on $B=\Omega$ ensures that $N=\{U=\infty\}\cup\{V=\infty\}\in\mathcal G$ has $\mathbb P(N)=0$; setting $M=(U-V)\mathbf 1_{N^c}$ produces a real-valued $\mathcal G$-measurable $M\in L^1(\mathbb P)$ whose integral over every $B\in\mathcal G$ equals $\nu_+(B)-\nu_-(B)=\int_B Y\,\mathrm d\mathbb P$.

**Tower property and known factors**: Write $M=\mathbb E[Y\mid\mathcal G]$. Since $\mathcal H\subseteq\mathcal G$, every $B\in\mathcal H$ also lies in $\mathcal G$, so
\[
    \int_B \mathbb E[M\mid\mathcal H]\,\mathrm d\mathbb P
    =\int_B M\,\mathrm d\mathbb P
    =\int_B Y\,\mathrm d\mathbb P,
\]
giving the tower property by uniqueness. For $\mathcal G$-measurable $Z$: when $Z=\mathbf 1_A$ ($A\in\mathcal G$), every $B\in\mathcal G$ satisfies $A\cap B\in\mathcal G$, so $\int_B\mathbf 1_A M\,\mathrm d\mathbb P=\int_{A\cap B}M\,\mathrm d\mathbb P=\int_{A\cap B}Y\,\mathrm d\mathbb P=\int_B\mathbf 1_A Y\,\mathrm d\mathbb P$, extending by linearity to nonnegative $\mathcal G$-measurable simple functions; for $Y\ge 0$ and $Z\ge 0$ (where $M\ge 0$ a.s.), choosing simple $\mathcal G$-measurable $0\le Z_n\uparrow Z$ and applying monotone convergence on each $B\in\mathcal G$ yields $\int_B ZM\,\mathrm d\mathbb P=\int_B ZY\,\mathrm d\mathbb P$ (with $B=\Omega$ confirming $ZM\in L^1$); general signed $Y,Z$ with $ZY\in L^1$ follow by splitting $Z=Z_+-Z_-$ and $Y=Y_+-Y_-$ into four nonnegative products dominated by $|ZY|$.

**Conditional Jensen contraction**: Any real-valued convex $\varphi$ on $\mathbb R$ equals the supremum of countably many supporting lines $\varphi(x)=\sup_{j\ge 1}(a_j x+b_j)$. Order preservation and linearity give $a_j\mathbb E[Y\mid\mathcal G]+b_j\le\mathbb E[\varphi(Y)\mid\mathcal G]$ a.s. for each $j$, and taking the supremum outside the countable union of null sets proves conditional Jensen’s inequality. Taking $\varphi(x)=|x|^p$ ($1\le p\lt\infty$) and integrating yields $\|\mathbb E[Y\mid\mathcal G]\|_p^p\le\|Y\|_p^p$, while $p=\infty$ follows from order preservation; at $p=2$, $\mathbb E[Y\mid\mathcal G]\in L^2(\mathcal G)$ satisfies local integral preservation and recovers {{< thmref "prop-l2-projection" >}}.
{{< /proof >}}

When $(X,Y)$ possesses a joint Lebesgue density $f_{X,Y}(x,y)$ with marginal density $f_X(x)=\int_{\mathbb R}f_{X,Y}(x,y)\,\mathrm dy$, {{< thmref "def-cond-exp" >}} produces an explicit slice formula without dividing by zero-probability events. Set
\[
    m(x)=\int_{\mathbb R}y\,\frac{f_{X,Y}(x,y)}{f_X(x)}\,\mathrm dy
\]
where $0\lt f_X(x)\lt\infty$ (which holds for $X$ almost surely) and zero elsewhere. For every Borel set $A\in\mathcal B(\mathbb R)$, Tonelli’s and Fubini’s theorems give
\[
    \int_{\{X\in A\}}m(X)\,\mathrm d\mathbb P
    =\int_A m(x)f_X(x)\,\mathrm dx
    =\int_A\int_{\mathbb R}y\,f_{X,Y}(x,y)\,\mathrm dy\,\mathrm dx
    =\int_{\{X\in A\}}Y\,\mathrm d\mathbb P,
\]
confirming directly that $m(X)$ is a version of $\mathbb E[Y\mid X]$.

## Portfolio beta hedging and conditional tail exposure {#portfolio-hedge}

Return now to portfolio risk control: when we {{< wiki "hedging" "hedge" >}} an account’s market beta down to zero, what exposure disappears and what remains?

Against a fixed benchmark $X$ with $\operatorname{Var}(X)\gt 0$, bilinearity of covariance makes portfolio beta linear in fixed beginning-of-period weights $w_1,\dots,w_n$:[^portfolio]
\[
    \beta\!\left(\sum_{i=1}^n w_i Y_i\right)=\sum_{i=1}^n w_i\beta(Y_i).
\]
By {{< thmref "thm-rn-cond-exp" >}}, conditional expectation given the same $X$ aggregates linearly with the exact same weights: $\mathbb E[\sum_{i=1}^n w_i Y_i\mid X]=\sum_{i=1}^n w_i\mathbb E[Y_i\mid X]$. Both operators are linear in **portfolio weights $w_i$**; the difference is that $a+\beta X$ is forced to be affine in **the market return $X$**, whereas $m(X)$ can bend with $X$.

Consider a classic asymmetric long strategy—a covered-call portfolio (or a levered corporate-credit book with capped par upside): hold $1.8$ units of benchmark exposure while writing an at-the-money call for $3\%$ premium, capping upside at $3\%$. Its conditional mean given $X$ is
\[
    m(X)=\min(3\%,\;3\%+1.8X)=3\%+0.9X-0.9|X|.
\]
Across our three equiprobable benchmark states $X\in\{-5\%,0\%,+5\%\}$, its conditional means are $(-6\%,+3\%,+3\%)$, with overall mean $0\%$ and full-sample $\beta=(3\%-(-6\%))/10\%=0.90$—outwardly resembling an ordinary $\beta=0.90$ equity position.

Now short $h$ units of the market index (via index futures or zero-rate borrowing), yielding hedged excess return $Y_h=Y-hX$ with $\beta(Y_h)=0.90-h$ and conditional mean $m_h(X)=m(X)-hX$:

{{< beta-lab "hedge" >}}

Setting $h=0.90$ to make the book “$\beta$-neutral” cancels the linear term $0.9X$ and flattens the regression line onto the horizontal axis ($\beta(Y_{0.9})=0$), yet transforms the conditional expectation into
\[
    m_{0.9}(X)=\bigl(3\%+0.9X-0.9|X|\bigr)-0.9X=3\%-0.9|X|,
\]
recovering the exact concave short-straddle shape from our opening! In a $5\%$ market decline, the $+4.5\%$ gain on the index short offsets only the linear share of the portfolio’s $6\%$ average drop, leaving an expected loss of $1.5\%$; in a deeper $X=-8\%$ selloff, expected loss widens to $4.2\%$.

Dragging $h$ further right exposes the geometric limit of linear hedging: subtracting $hX$ rotates the entire curve rigidly around the origin without ever unbending its kink at $X=0$. Raising $h$ to $1.20$ breaks even at $X=-5\%$ while still losing $1.8\%$ at $X=-8\%$; pushing $h$ all the way to $1.80$ flattens the downside slope completely, at the price of driving full-sample $\beta$ to $-0.90$ and losing $6.0\%$ in a $5\%$ market rally.

In continuous markets, whenever funding squeezes, forced deleveraging, or embedded short options make $m(X)$ steeper in crash events $B=\{X\le -c\}\in\sigma(X)$ than its calm-regime average slope $\beta$, a $\beta$-neutral book retains a negative tail integral
\[
    \mathbb E\bigl[Y-\beta X\;\big|\;X\le -c\bigr]
    =\frac{1}{\mathbb P(X\le -c)}\int_{\{X\le -c\}}\bigl(m(X)-\beta X\bigr)\,\mathrm d\mathbb P.
\]
Neutralizing that nonlinear component in $L^2(\sigma(X))\ominus\operatorname{span}\{1,X\}$ cannot be achieved by adding or subtracting index futures; it requires either sizing positions directly against conditional stress losses or adding convex payoffs outside $\operatorname{span}\{1,X\}$—such as long out-of-the-money puts—whose own conditional mean bends upward in the left tail.

[^beta]: [MIT 15.414, Class 11, p. 8](https://ocw.mit.edu/courses/15-414-financial-management-summer-2003/73c891e18e10fbb48a44424e81f0222f_lec11_capm.pdf#page=8) interprets beta as a least-squares excess-return regression slope; for the normal equations with an intercept, see [Pishro-Nik, §9.1.6](https://www.probabilitycourse.com/chapter9/9_1_6_linear_MMSE_estimat_of_random_vars.php).

[^mean]: For the Radon–Nikodym construction of conditional expectation given a sub-$\sigma$-algebra, conditional Jensen’s inequality, and $L^2$ orthogonal projection, see [§2.4.2 of Stochastic Processes and Financial Markets](/learning/stochastic.pdf#page=61) and [Proposition 2.48](/learning/stochastic.pdf#page=66) (in Chinese).

[^portfolio]: Linearity of portfolio beta against a fixed benchmark appears in [MIT 15.414, Class 11, p. 22](https://ocw.mit.edu/courses/15-414-financial-management-summer-2003/73c891e18e10fbb48a44424e81f0222f_lec11_capm.pdf#page=22); see also the multi-stock benchmark scatterplot and margin cash ledger in [Margin, Hedging and Interim Cash](/zh/notebook/settlement-margin-cash/#nb-b03-beta) (in Chinese).
