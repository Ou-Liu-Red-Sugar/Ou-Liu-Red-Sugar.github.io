---
title: "From Binomial Trees to Brownian Motion"
slug: from-binomial-trees-to-brownian-motion
date: 2026-12-16
lastmod: 2026-12-17
isCJKLanguage: false
math: true
draft: false
description: "Starting from the unique √Δt diffusive scaling on a symmetric recombining binomial tree, a uniform fourth-moment bound and Prokhorov tightness establish existence of Wiener measure and Donsker's invariance principle in one stroke; quadratic variation [B]ₜ = t, infinite total variation, nowhere differentiability and the discrete germ of Itô's formula follow directly."
tags:
  - Stochastic Processes
  - Stochastic Analysis
  - Brownian Motion
  - Donsker Invariance Principle
  - Quadratic Variation
categories:
  - Mathematics
ShowToc: true
TocOpen: false
comments: true
---

Divide $[0,1]$ into $n$ ticks of length $\Delta t=1/n$, toss an independent fair coin $\xi_k=\pm 1$ at each tick, and step vertically by $\pm\Delta x$. Test $n=100$ ($\Delta t=0.01$): the classical linear step $\Delta x=\Delta t=0.01$ collapses the terminal variance at $t=1$ to $n(\Delta t)^2=0.01\to 0$; a coarser step $\Delta x=(\Delta t)^{1/4}\approx 0.316$ inflates it to $\sqrt{n}=10\to\infty$. Holding the terminal variance at $n(\Delta x)^2=1$ locks the spatial step to $\Delta x=1/\sqrt{n}=\sqrt{\Delta t}$—at $n=100$, the path already jumps $\pm 0.1$ at every $0.01$-second tick with slope $\pm 10=\pm\sqrt{n}$.

As $n\to\infty$, the law of the walk on this refining recombining binomial tree does more than turn a binomial histogram into a normal bell curve: it converges on the path space $C([0,1])$ to **Wiener measure**, whose coordinate process is standard **{{< wiki "brownian-motion" "Brownian motion" >}}**. Three structural milestones organise the journey: why finite-dimensional central limit convergence fails to govern global path functionals until path-space tightness tames oscillation (Donsker's invariance principle); why the limiting path is continuous yet nowhere differentiable, with diverging total variation paired against deterministic {{< wiki "quadratic-variation" "quadratic variation" >}} $[B]_t=t$; and how that surviving square term breaks Riemann–Stieltjes integration while already exposing the second-order term $\frac{1}{2}f''(B_t)\,\mathrm dt$ of Itô's formula on the tree.

Throughout, fix a probability space $(\Omega,\mathcal F,\mathbb P)$. Equip $C([0,1])$ with the uniform norm $\|f\|_\infty\coloneqq\sup_{t\in[0,1]}|f(t)|$ and its Borel $\sigma$-algebra; write $\Rightarrow$ for weak convergence, $s\wedge t\coloneqq\min(s,t)$, and $|\Pi|\coloneqq\max_{1\le i\le N}(t_i-t_{i-1})$ for the mesh of a partition $\Pi=\{0=t_0\lt t_1\lt\cdots\lt t_N=t\}$ of $[0,t]$.

## The $\sqrt{\Delta t}$ scaling and discrete variation on binomial trees {#binomial-scaling}

Let $\xi_1,\xi_2,\dots$ be i.i.d. Rademacher random variables ($\mathbb P(\xi_k=\pm 1)=\frac{1}{2}$), with partial sums $S_0=0$ and $S_k=\sum_{j=1}^k\xi_j$. For $n\ge 1$ and any scaling exponent $\alpha\gt 0$, linearly interpolating $n^{-\alpha}S_k$ between grid points $t_k=k/n$ yields a continuous piecewise-linear process in $C([0,1])$:
\[
    W^{(n,\alpha)}_t\;\coloneqq\;n^{-\alpha}\Bigl(S_{\lfloor nt\rfloor}+(nt-\lfloor nt\rfloor)\xi_{\lfloor nt\rfloor+1}\Bigr),\qquad t\in[0,1].
\]
At $\alpha=1/2$ we write $W^{(n)}\coloneqq W^{(n,1/2)}$, with grid increments $\Delta W^{(n)}_k\coloneqq W^{(n)}_{k/n}-W^{(n)}_{(k-1)/n}=\xi_k/\sqrt{n}$.

{{< proposition id="prop-scaling-dichotomy" title="Uniqueness of the diffusive scaling and discrete variation dichotomy" >}}
1. **Unique non-degenerate exponent $\alpha=1/2$**: if $\alpha\gt 1/2$, then $\mathbb E\bigl[\sup_{0\le t\le 1}|W^{(n,\alpha)}_t|^2\bigr]\le 4n^{1-2\alpha}\to 0$ (uniform $L^2$ collapse to zero); if $\alpha\lt 1/2$, then for every $t\in(0,1]$ and every $M\gt 0$, $\mathbb P(|W^{(n,\alpha)}_t|\le M)\to 0$ (mass escapes to infinity); only $\alpha=1/2$ gives $\operatorname{Var}(W^{(n)}_t)=\bigl(\lfloor nt\rfloor+(nt-\lfloor nt\rfloor)^2\bigr)/n\to t$ and $W^{(n)}_t\Rightarrow\mathcal N(0,t)$.
2. **Variation dichotomy on the tree**: at $\alpha=1/2$, along the tree mesh $\Pi_n=\{k/n\}_{k=0}^n$ **every sample path** satisfies identically
\[
    V_1\!\left(W^{(n)};[0,1]\right)=\sum_{k=1}^n\bigl|\Delta W^{(n)}_k\bigr|=\sqrt{n}\to+\infty,\qquad
    \sum_{k=1}^n\bigl(\Delta W^{(n)}_k\bigr)^2\equiv 1,\qquad
    \sum_{k=1}^n\bigl|\Delta W^{(n)}_k\bigr|^p=n^{1-p/2}\to 0\;\;(p\gt 2).
\]
{{< /proposition >}}

{{< proof >}}
For $\alpha\gt 1/2$, piecewise linearity gives $\sup_{0\le t\le 1}|W^{(n,\alpha)}_t|=\max_{0\le k\le n}n^{-\alpha}|S_k|$; since $(S_k)$ is a martingale, Doob's $L^2$ maximal inequality yields $\mathbb E\bigl[\max_{0\le k\le n}n^{-2\alpha}S_k^2\bigr]\le 4n^{-2\alpha}\mathbb E[S_n^2]=4n^{1-2\alpha}\to 0$. For $\alpha\lt 1/2$ and $n\ge 1/t$, write $W^{(n,\alpha)}_t=\bigl(n^{-\alpha}\sqrt{\lfloor nt\rfloor}\bigr)\cdot\bigl(S_{\lfloor nt\rfloor}+(nt-\lfloor nt\rfloor)\xi_{\lfloor nt\rfloor+1}\bigr)/\sqrt{\lfloor nt\rfloor}$; the second factor converges in distribution to $\mathcal N(0,1)$ by the central limit theorem and Slutsky's lemma (the interpolation error is bounded by $\lfloor nt\rfloor^{-1/2}\to 0$), while $Mn^\alpha/\sqrt{\lfloor nt\rfloor}\sim Mt^{-1/2}n^{\alpha-1/2}\to 0$; since $\mathcal N(0,1)$ has no atom at $0$, we obtain $\mathbb P(|W^{(n,\alpha)}_t|\le M)\to 0$. At $\alpha=1/2$, independence of $\xi_{\lfloor nt\rfloor+1}$ from $S_{\lfloor nt\rfloor}$ gives the exact variance formula, and the central limit theorem with Slutsky's lemma gives $W^{(n)}_t\Rightarrow\mathcal N(0,t)$.

For variation, because $W^{(n)}$ is monotone on each grid cell $[(k-1)/n,k/n]$, its total variation over **all** partitions equals the mesh sum $\sum_{k=1}^n|\Delta W^{(n)}_k|=n\cdot n^{-1/2}=\sqrt{n}$. Along $\Pi_n$, every increment satisfies $|\Delta W^{(n)}_k|^p\equiv n^{-p/2}$ regardless of sign, summing to $n^{1-p/2}$ (note that for $p=2$ it is the mesh sum—not the supremum over all partitions, which already equals $n$ on the all-up path for $\Pi=\{0,1\}$—that stays identically $1$).
{{< /proof >}}

Contrast a $C^1$ curve $x$ with $|x'|\le M$: its total variation stays bounded ($V_1(x;[0,1])\le M\lt\infty$) while its mesh squared sum vanishes ($\sum(\Delta x_k)^2\le M^2/n\to 0$). Keep the coin flips fixed and vary $\alpha$ to see how the step size affects both the path and the distribution of its endpoint.

{{< brownian-figure "scaling" >}}

## Path-space tightness and Donsker's invariance principle {#existence-and-donsker}

Distilling the properties that survive the binomial limit gives the axiomatic definition of continuous-time Brownian motion.

{{< definition id="def-bm" title="Standard Brownian motion and Wiener measure" >}}
A real-valued stochastic process $B=(B_t)_{t\ge 0}$ is a **standard Brownian motion** if:
1. $B_0=0$ almost surely;
2. for all $0=t_0\lt t_1\lt\cdots\lt t_m$, the increments $B_{t_1}-B_{t_0},\dots,B_{t_m}-B_{t_{m-1}}$ are mutually independent;
3. for all $0\le s\lt t$, the increment is Gaussian: $B_t-B_s\sim\mathcal N(0,t-s)$;
4. the sample paths $t\mapsto B_t(\omega)$ are almost surely continuous on $[0,\infty)$.

Equivalently, $B$ is a continuous centred Gaussian process with covariance $\operatorname{Cov}(B_s,B_t)=s\wedge t$; the law of $(B_t)_{t\in[0,1]}$ on $C([0,1])$ is called **Wiener measure** $\mu_W$ {{< cite Wie23 >}}.
{{< /definition >}}

On any finite grid of times $0=t_0\lt t_1\lt\cdots\lt t_m\le 1$, convergence is straightforward. Introduce the step process $\widetilde W^{(n)}_t\coloneqq n^{-1/2}S_{\lfloor nt\rfloor}$: its increments across consecutive intervals $[t_{j-1},t_j]$ sum disjoint blocks of coin flips, hence are strictly independent and converge jointly by the one-dimensional central limit theorem to independent $\mathcal N(0,t_j-t_{j-1})$ variables. Because $\|W^{(n)}-\widetilde W^{(n)}\|_\infty\le n^{-1/2}\to 0$ pathwise, Slutsky's lemma yields convergence in distribution of $(W^{(n)}_{t_1},\dots,W^{(n)}_{t_m})$ to the Gaussian finite-dimensional distributions of {{< thmref "def-bm" >}}.

Two issues separate finite-dimensional convergence from convergence on continuous paths. Kolmogorov’s extension theorem gives a measure on the product $\sigma$-algebra of $\mathbb R^{[0,1]}$, where $C([0,1])$ is not measurable. Even if all paths are continuous to begin with, finitely many fixed observations can miss a maximum.

Take the tent $h_n(t)=\max(0,1-|2nt-1|)$ on $[0,1/n]$. It starts at zero and peaks at $1/(2n)$. Once $1/n$ is smaller than every positive observation time, $X^{(n)}=W^{(n)}+3h_n$ and the original walk agree at every observation. Thus they have the same finite-dimensional limits.

{{< brownian-figure "tightness" >}}

Now take the maximum over the entire path. The maximum absolute value of the piecewise linear walk occurs on the grid. Kolmogorov’s maximal inequality for the discrete martingale gives
\[
  \mathbb P\!\left(\max_t |W^{(n)}_t|\ge 2\right)
  \le \tfrac14\mathbb E[(W^{(n)}_1)^2]=\tfrac14.
\]
The original maximum stays below $2$ with probability at least $3/4$. At the tip of the tent the walk is halfway through its first step, so $X^{(n)}_{1/(2n)}=3\pm 1/(2\sqrt n)$ exceeds $2$ for either sign.

Suppose the peak is now placed at random. How much does it matter whether we take the expectation before or after maximising over time?

{{< breakable-proof "spike" >}}

To exclude narrow spikes we need to control oscillations over short intervals. Write $\omega(h,\delta)=\sup_{|t-s|\le\delta}|h(t)-h(s)|$ for the modulus of continuity. Since $\omega(h_n,1/(2n))=1$, the tents fail to be equicontinuous.

For random walks we can allow a small fraction of paths to oscillate wildly. The family of laws is **tight** if for every $\varepsilon>0$ we can find a single compact set that contains the walk with probability at least $1-\varepsilon$ for every $n$.

$(C([0,1]),\|\cdot\|_\infty)$ is a Polish space whose Borel $\sigma$-algebra is generated by coordinate projections, so finite-dimensional distributions uniquely determine a Borel probability measure. By **Prokhorov's theorem**, weak relative compactness of a family of probability measures $\{\mu_n\}$ on $C([0,1])$ is equivalent to tightness, which by **Arzelà–Ascoli** (together with $W^{(n)}_0=0$) amounts to uniform control of local oscillations ({{< cite Bil99 "Thm. 7.3" >}}). We bound the largest step on each dyadic grid by a fourth-moment estimate and then sum over the grids.

{{< lemma id="lem-kc-tightness" title="Uniform fourth-moment bound and Kolmogorov–Chentsov tightness" >}}
1. For every $n\ge 1$ and every $0\le s\le t\le 1$, the rescaled binomial walk $W^{(n)}$ satisfies
\[
    \mathbb E\!\left[\bigl|W^{(n)}_t-W^{(n)}_s\bigr|^4\right]\;\le\;3\,|t-s|^2.
\]
2. Let $X$ be a continuous process on $[0,1]$ satisfying $\mathbb E[|X_t-X_s|^\alpha]\le C|t-s|^{1+\beta}$ for constants $C\gt 0$, $\alpha\ge 1$ and $\beta\gt 0$. Then for every $\gamma\in(0,\beta/\alpha)$, the $\gamma$-Hölder seminorm $\|X\|_{C^\gamma}\coloneqq\sup_{0\le s\lt t\le 1}|X_t-X_s|/|t-s|^\gamma$ obeys
\[
    \bigl\|\,\|X\|_{C^\gamma}\,\bigr\|_{L^\alpha}\;\le\;\frac{2\,C^{1/\alpha}}{2^{\beta/\alpha-\gamma}-1}.
\]
In particular (with $\alpha=4,\beta=1,C=3$ and any $\gamma\in(0,1/4)$), the laws $\{\mu_n\}$ of $\{W^{(n)}\}$ are tight in $C([0,1])$ {{< cite KS91 "§2.4" >}} {{< cite RY99 "Ch. XIII, §1" >}}.
{{< /lemma >}}

{{< proof >}}
(1) Integrating the slope $(W^{(n)})'=\sqrt{n}\,\xi_i$ on $((i-1)/n,i/n)$ gives $W^{(n)}_t-W^{(n)}_s=n^{-1/2}\sum_{i=1}^n\alpha_i\xi_i$, where the overlap weights $\alpha_i\coloneqq n\cdot\operatorname{len}\bigl([s,t]\cap[(i-1)/n,i/n]\bigr)\in[0,1]$ satisfy $\sum_{i=1}^n\alpha_i=n(t-s)$ and hence $\sum_{i=1}^n\alpha_i^2\le\sum_{i=1}^n\alpha_i=n(t-s)$. Independence and vanishing odd moments leave only fourth powers and products of two squares after taking expectations. For $i\lt j$, there are $\binom{4}{2}=6$ ways to arrange $i,i,j,j$. Clearing the denominator gives
\[
    n^2\mathbb E\!\left[\bigl|W^{(n)}_t-W^{(n)}_s\bigr|^4\right]
    =\sum_i\alpha_i^4+6\sum_{i\lt j}\alpha_i^2\alpha_j^2
    =3\Bigl(\sum_i\alpha_i^2\Bigr)^2-2\sum_i\alpha_i^4
    \le 3n^2(t-s)^2.
\]
(Second moments only achieve $1+\beta=1$, i.e. $\beta=0$, which cannot overcome the $2^m$ dyadic blocks at scale $m$; stepping up to fourth moments supplies $\beta=1\gt 0$ with the sharp Gaussian constant $3$.)

(2) Put $M_m\coloneqq\max_{0\le j\lt 2^m}|X_{(j+1)2^{-m}}-X_{j2^{-m}}|$. Bounding the maximum by the sum yields $\mathbb E[M_m^\alpha]\le 2^m\cdot C 2^{-m(1+\beta)}=C 2^{-m\beta}$, so $\|M_m\|_{L^\alpha}\le C^{1/\alpha}2^{-m\beta/\alpha}$. For dyadic rationals $s\lt t$, choose $k\ge 0$ with $2^{-(k+1)}\lt t-s\le 2^{-k}$, and set $u_1\coloneqq\lceil 2^{k+1}s\rceil 2^{-(k+1)}\le u_2\coloneqq\lfloor 2^{k+1}t\rfloor 2^{-(k+1)}$. Since $0\le u_2-u_1\le 2\cdot 2^{-(k+1)}$, we have $|X_{u_2}-X_{u_1}|\le 2M_{k+1}$; expanding $u_1-s\lt 2^{-(k+1)}$ and $t-u_2\lt 2^{-(k+1)}$ in binary gives $|X_{u_1}-X_s|\le\sum_{m\ge k+2}M_m$ and $|X_t-X_{u_2}|\le\sum_{m\ge k+2}M_m$, whence $|X_t-X_s|\le 2\sum_{m\ge k+1}M_m$. Dividing by $(t-s)^\gamma\gt 2^{-(k+1)\gamma}$ and invoking continuity of $X$ gives $\|X\|_{C^\gamma}\le 2\sum_{m=1}^\infty 2^{m\gamma}M_m$; Minkowski's inequality in $L^\alpha$ sums the geometric series to the stated bound.

Finally, for $W^{(n)}$, the Hölder ball $K_R\coloneqq\{f\in C([0,1]):f(0)=0,\,\|f\|_{C^\gamma}\le R\}$ is compact in $C([0,1])$ by Arzelà–Ascoli; setting $C_\gamma\coloneqq\bigl(2\cdot 3^{1/4}/(2^{1/4-\gamma}-1)\bigr)^4$, Markov's inequality yields $\sup_n\mathbb P(W^{(n)}\notin K_R)\le C_\gamma R^{-4}\to 0$.
{{< /proof >}}

Without presupposing that Brownian motion exists, tightness and finite-dimensional convergence combine to deliver **existence** and **Donsker's invariance principle** in one stroke.

{{< theorem id="thm-donsker" title="Existence of Wiener measure and Donsker's invariance principle" >}}
There exists a unique Borel probability measure $\mu_W$ on $(C([0,1]),\|\cdot\|_\infty)$ whose coordinate process is a standard Brownian motion on $[0,1]$ (gluing i.i.d. copies produces standard Brownian motion on $[0,\infty)$), and we have weak convergence in $C([0,1])$:
\[
    W^{(n)}\;\Longrightarrow\;B
\]
{{< cite Wie23 >}} {{< cite Don51 >}} {{< cite Bil99 "Thm. 8.2" >}} {{< cite KS91 "§2.4" >}}.
{{< /theorem >}}

{{< proof >}}
By {{< thmref "lem-kc-tightness" >}} and Prokhorov's theorem, every subsequence of $\{\mu_n\}$ admits a weakly convergent subsequence $\mu_{n_j}\Rightarrow\mu$. Continuity of coordinate projections identifies the finite-dimensional distributions of $\mu$ with the Gaussian central-limit target, while the support of $\mu$ inside $C([0,1])$ guarantees continuous paths automatically—establishing existence of Wiener measure on $[0,1]$ (and setting $B_t\coloneqq\sum_{k=0}^{\lfloor t\rfloor-1}B^{(k)}_1+B^{(\lfloor t\rfloor)}_{t-\lfloor t\rfloor}$ for i.i.d. copies extends it to $[0,\infty)$). Because finite-dimensional distributions uniquely determine a Borel measure on $C([0,1])$, every subsequential limit equals $\mu_W$, so the entire sequence satisfies $\mu_n\Rightarrow\mu_W$.
{{< /proof >}}

<span id="proof-tightness">Return to the walk with the added spike.</span> Between $0$ and $1/(2n)$, $X^{(n)}$ rises by at least $3-1/(2\sqrt n)>2$. Along every subsequence the time interval shrinks to zero, yet the probability of a rise greater than $2$ stays at $1$. No subsequence is tight, so the extraction of a weakly convergent subsequence in the proof fails.

By the continuous mapping theorem, every functional $\Phi\colon C([0,1])\to\mathbb R$ continuous in $\|\cdot\|_\infty$ satisfies $\Phi(W^{(n)})\Rightarrow\Phi(B)$—in particular $\max_{0\le t\le 1}W^{(n)}_t\Rightarrow\max_{0\le t\le 1}B_t$, which turns the discrete reflection principle into the law of the Brownian maximum below.

<details class="bm-aside" id="aside-levy-ciesielski">
<summary>Dyadic midpoint construction (Lévy–Ciesielski), reflection principle and general finite-variance steps</summary>

To refine a binary tree pathwise on a **single** probability space without passing through weak convergence, Lévy and Ciesielski introduced dyadic midpoint interpolation ({{< cite Lev48 >}} {{< cite KS91 "§2.3" >}} {{< cite MP10 "§1.2" >}}): start with $B_0=0$ and $B_1=Z_0\sim\mathcal N(0,1)$ linearly interpolated, and at generation $k\ge 0$ add an independent $\mathcal N(0,2^{-(k+2)})$ displacement at each dyadic midpoint $(2j-1)2^{-(k+1)}$ ($j=1,\dots,2^k$). Equivalently, $B_t=Z_0 t+\sum_{k=0}^\infty\sum_{j=1}^{2^k}Z_{k,j}s_{k,j}(t)$ with i.i.d. $Z_{k,j}\sim\mathcal N(0,1)$ and Schauder tent functions of peak height $2^{-(k+2)/2}$. Gaussian tail bounds and Borel–Cantelli yield almost sure uniform convergence on $[0,1]$, while Parseval's identity for the Haar basis in $L^2([0,1])$ gives $\operatorname{Cov}(B_s,B_t)=\langle\mathbf 1_{[0,s]},\mathbf 1_{[0,t]}\rangle_{L^2}=s\wedge t$.

Donsker's theorem has two immediate extensions. First, reflecting a simple symmetric random walk after its first visit to an integer $a\ge 1$ yields the exact identity $\mathbb P(\max_{0\le k\le n}S_k\ge a)=2\mathbb P(S_n\gt a)+\mathbb P(S_n=a)$; setting $a=\lceil x\sqrt{n}\rceil$ (for $x\gt 0$) and passing to the limit via {{< thmref "thm-donsker" >}} yields $\max_{0\le t\le 1}B_t\stackrel{d}{=}|B_1|$ without invoking the strong Markov property. Second, the theorem is an *invariance* principle because the step law need not be $\pm 1$: our fourth-moment proof works unchanged for any i.i.d. centred increments with $\operatorname{Var}(\xi_1)=1$ and $\mathbb E[\xi_1^4]\lt\infty$ (replacing $3$ by $\max(3,\mathbb E[\xi_1^4])$), and via truncation plus maximal inequalities the full Donsker theorem requires only finite positive variance $0\lt\operatorname{Var}(\xi_1)=\sigma^2\lt\infty$ to give $W^{(n)}/\sigma\Rightarrow B$ ({{< cite Bil99 "Thm. 8.2" >}}).

</details>

## Quadratic variation and sample-path roughness {#qv-and-roughness}

Returning to the tree-level split from the first section—$V_1(W^{(n)};[0,1])=\sqrt{n}\to\infty$ versus mesh squared sum identically $1$—standard Brownian motion inherits both behaviours cleanly, directly from independent Gaussian increments and sample-path continuity.

{{< theorem id="thm-qv" title="Quadratic variation and infinite total variation of Brownian motion" >}}
Fix $t\gt 0$ and any deterministic sequence of partitions $\Pi_m=\{0=t_0^{(m)}\lt\cdots\lt t_{N_m}^{(m)}=t\}$ of $[0,t]$ with $|\Pi_m|\to 0$, and set $Q_{\Pi_m}(B;[0,t])\coloneqq\sum_{i=1}^{N_m}(B_{t_i^{(m)}}-B_{t_{i-1}^{(m)}})^2$. Then:
1. $Q_{\Pi_m}(B;[0,t])\xrightarrow{L^2} t$, with the explicit bound $\mathbb E\bigl[(Q_{\Pi_m}(B;[0,t])-t)^2\bigr]\le 2t\,|\Pi_m|$; the limit $[B]_t\coloneqq t$ is the **quadratic variation** of $B$.
2. If in addition $\sum_{m=1}^\infty|\Pi_m|\lt\infty$ (for instance dyadic partitions $|\Pi_m|=2^{-m}t$), then $Q_{\Pi_m}(B;[0,t])\to t$ almost surely.
3. Almost surely, $V_1(B;[a,b])=+\infty$ on **every** non-degenerate interval $[a,b]\subset[0,\infty)$ {{< cite LG16 "Ch. 2" >}} {{< cite MP10 "Thm. 1.35" >}}.
{{< /theorem >}}

{{< proof >}}
(1) Write $\Delta B_i\coloneqq B_{t_i^{(m)}}-B_{t_{i-1}^{(m)}}\sim\mathcal N(0,\Delta t_i)$. These increments are mutually independent with $\mathbb E[(\Delta B_i)^2]=\Delta t_i$ and $\operatorname{Var}((\Delta B_i)^2)=3(\Delta t_i)^2-(\Delta t_i)^2=2(\Delta t_i)^2$, so
\[
    \mathbb E\!\left[\bigl(Q_{\Pi_m}(B;[0,t])-t\bigr)^2\right]
    =\sum_{i=1}^{N_m}\operatorname{Var}\!\left((\Delta B_i)^2\right)
    =2\sum_{i=1}^{N_m}(\Delta t_i)^2
    \le 2t\,|\Pi_m|\longrightarrow 0.
\]
(2) Chebyshev's inequality gives $\sum_{m=1}^\infty\mathbb P(|Q_{\Pi_m}-t|\gt\varepsilon)\le 2t\varepsilon^{-2}\sum_{m=1}^\infty|\Pi_m|\lt\infty$, and Borel–Cantelli yields almost sure convergence.

(3) On any rational interval $[q_1,q_2]$ with dyadic partitions $\Pi_m$, we have $Q_{\Pi_m}(B;[q_1,q_2])\le\omega\bigl(B,2^{-m}(q_2-q_1)\bigr)\,V_1(B;[q_1,q_2])$. By (2) the left-hand side converges almost surely to $q_2-q_1\gt 0$ while uniform continuity sends the modulus of continuity to $0$, forcing $V_1(B;[q_1,q_2])=+\infty$ almost surely. Intersecting over all countable rational pairs $q_1\lt q_2$ covers every interval $[a,b]$ simultaneously.
{{< /proof >}}

One distinction must be kept sharp: $[B]_t=t$ is a limit along **deterministic** refining partitions, not a supremum over all (possibly path-dependent) partitions. While $\gamma$-Hölder continuity with $\gamma\gt 1/p$ implies $\sup_\Pi\sum|\Delta B_i|^p\lt\infty$ almost surely for every $p\gt 2$, at the critical index $p=2$ path-dependent partitions yield $\sup_\Pi Q_\Pi(B;[0,t])=+\infty$ almost surely (proved in the aside below).

Quadratic variation pins down $1/2$ as the exact roughness scale; we now establish both the sharp Hölder threshold and nowhere differentiability.

{{< theorem id="thm-regularity" title="Critical Hölder regularity and nowhere differentiability" >}}
Almost surely, a Brownian sample path $t\mapsto B_t$ is:
1. locally $\gamma$-Hölder continuous on $[0,\infty)$ for **every** $\gamma\in(0,1/2)$;
2. **not** $1/2$-Hölder continuous on any non-degenerate interval $[a,b]\subset[0,\infty)$;
3. **nowhere differentiable** on $[0,\infty)$ {{< cite DEK61 >}} {{< cite MP10 "Thm. 1.30" >}} {{< cite KS91 "§2.9" >}}.
{{< /theorem >}}

{{< proof >}}
(1) For every integer $k\ge 2$, Gaussian even moments give $\mathbb E[|B_t-B_s|^{2k}]=(2k-1)!!\,|t-s|^k$. Rescaling $u\mapsto B_{Tu}$ to $[0,1]$ and applying {{< thmref "lem-kc-tightness" >}} (2) with $\alpha=2k$ and $\beta=k-1\ge 1$ gives $\|B\|_{C^{\gamma_k}([0,T])}\lt\infty$ almost surely along the increasing sequence $\gamma_k\coloneqq\frac{1}{2}-\frac{1}{k}\lt\frac{k-1}{2k}$ ($k\ge 3$); intersecting over countable $k\ge 3, T\in\mathbb N$ and using the inclusion $C^{\gamma_k}([0,T])\subset C^\gamma([0,T])$ for $\gamma\le\gamma_k$ covers all $\gamma\in(0,1/2)$.

(2) On $[0,1]$, the rescaled increments $Z_j\coloneqq\sqrt{n}(B_{j/n}-B_{(j-1)/n})$ ($j=1,\dots,n$) are i.i.d. $\mathcal N(0,1)$, so $\mathbb P(\|B\|_{C^{1/2}([0,1])}\le M)\le\mathbb P(\max_{1\le j\le n}|Z_j|\le M)=\mathbb P(|Z_1|\le M)^n\to 0$ as $n\to\infty$. Taking the countable union over $M\in\mathbb N$ gives $\|B\|_{C^{1/2}([0,1])}=+\infty$ almost surely, and intersecting over all rational intervals $[q_1,q_2]$ covers every $[a,b]$.

(3) Following Dvoretzky–Erdős–Kakutani, test differentiability on $s\in[0,1]$ using $B|_{[0,2]}$. If $B$ is differentiable at some $s\in[0,1]$, there exist integers $M,N\ge 1$ such that $|B_t-B_s|\le M|t-s|$ whenever $n\ge\max(N,4)$ and $0\le t-s\le 4/n$. Setting $k\coloneqq\lfloor ns\rfloor+1\in\{1,\dots,n+1\}$, for $j=1,2,3$ both $(k+j-1)/n$ and $(k+j)/n$ lie in $[s,s+4/n]\subset[0,2]$, so the triangle inequality gives
\[
    \bigl|B_{(k+j)/n}-B_{(k+j-1)/n}\bigr|\;\le\;M\frac{j+1}{n}+M\frac{j}{n}\;\le\;\frac{7M}{n}\qquad(j=1,2,3).
\]
These three increments are i.i.d. $\mathcal N(0,1/n)$, and a standard Gaussian satisfies $\mathbb P(|Z|\le a)\le\frac{2a}{\sqrt{2\pi}}\lt a$. Letting $A_{M,N}$ be the event that for every $n\ge\max(N,4)$ there exists $k\in\{1,\dots,n+1\}$ satisfying the three-step bound above, a union bound gives
\[
    \mathbb P(A_{M,N})\;\le\;(n+1)\Bigl(\frac{7M}{\sqrt{n}}\Bigr)^3=(7M)^3\frac{n+1}{n^{3/2}}\xrightarrow{\;n\to\infty\;}0.
\]
Hence $\mathbb P(\bigcup_{M,N}A_{M,N})=0$; shifting to $[m,m+1]$ ($m\ge 0$) and taking the countable union completes the proof.
{{< /proof >}}

Keep the grid point $t$ fixed and draw another path. Which quantities change? Under “Zoom”, the right panel follows the same $4096$-step walk on $[0,1/c]$. Magnifying both axes by $c$ brings the smooth curve closer to its tangent but increases the standard deviation of the walk’s endpoint to $\sqrt c$. A vertical factor of $\sqrt c$ instead illustrates Brownian scaling on the discrete model.

{{< brownian-figure "roughness" >}}

<details class="bm-aside" id="aside-modulus-partitions">
<summary>Lévy's modulus of continuity, the law of the iterated logarithm and why $\sup_\Pi Q_\Pi(B)=+\infty$</summary>

{{< thmref "thm-regularity" >}} pins down $1/2$ as the sharp Hölder threshold, while two classical theorems measure the exact logarithmic overshoot: globally on $[0,1]$, **Lévy's modulus of continuity** ({{< cite MP10 "Thm. 1.14" >}}) gives $\lim_{h\downarrow 0}\sup_{0\le s\lt t\le 1,\,t-s\le h}|B_t-B_s|/\sqrt{2h\log(1/h)}=1$ almost surely; at a single fixed point $t_0$, **Khintchine's law of the iterated logarithm** ({{< cite KS91 "§2.9" >}}) yields the milder oscillation $\limsup_{h\downarrow 0}(B_{t_0+h}-B_{t_0})/\sqrt{2h\log\log(1/h)}=1$ almost surely.

On partition subtleties: along nested refining partitions, backward martingale convergence yields $Q_{\Pi_m}\to t$ almost surely without requiring $\sum|\Pi_m|\lt\infty$ ({{< cite MP10 "Thm. 1.35" >}}). Once partitions may depend on the path, however, the supremum diverges: fix $t\in[0,1)$ and $M\in\mathbb N$; the independent dyadic events $\{(B_{t+2^{-k}}-B_{t+2^{-k-1}})^2\gt 4M\cdot 2^{-k}\}$ have constant positive probability $\mathbb P(Z^2\gt 8M)\gt 0$ (since $(a-b)^2\le 2a^2+2b^2$, at least one of $h\in\{2^{-k},2^{-k-1}\}$ satisfies $(B_{t+h}-B_t)^2\gt Mh$), so Borel–Cantelli, intersecting over $M\in\mathbb N$ and Fubini yield $\limsup_{h\downarrow 0}(B_{t+h}-B_t)^2/h=+\infty$ for Lebesgue-almost every $t\in[0,1)$ almost surely. Applying the Vitali covering theorem to $\{[t,t+h]\subset[0,1]:(B_{t+h}-B_t)^2\gt Mh\}$ extracts finitely many disjoint intervals of total length exceeding $1/2$; completing their endpoints into a partition $\Pi$ yields $Q_\Pi(B;[0,1])\gt M/2$. Letting $M\to\infty$ proves $\sup_\Pi Q_\Pi(B;[0,1])=+\infty$ almost surely ({{< cite RY99 "Ch. I, §2" >}}), showing why stochastic quadratic variation cannot be defined as a Jordan supremum.

</details>

## Failure of Riemann–Stieltjes integration and the discrete germ of Itô's formula {#rs-failure-and-ito-germ}

Infinite total variation implies that $t\mapsto B_t$ almost surely induces no finite signed Borel measure; by the Banach–Steinhaus uniform boundedness principle, the pathwise Riemann–Stieltjes integral $\int_0^t f\,\mathrm dB$ cannot exist for all $f\in C([0,t])$. Even without functional analysis, computing $\int_0^t B_s\,\mathrm dB_s$ exposes the breakdown immediately.

Take any deterministic sequence of partitions $\Pi_m$ of $[0,t]$ with $|\Pi_m|\to 0$ and any interpolation parameter $\theta\in[0,1]$, weighting each increment $\Delta B_i\coloneqq B_{t_i}-B_{t_{i-1}}$ by $(1-\theta)B_{t_{i-1}}+\theta B_{t_i}$. Summing the algebraic identity $\bigl((1-\theta)a+\theta b\bigr)(b-a)=\frac{1}{2}(b^2-a^2)+(\theta-\frac{1}{2})(b-a)^2$ and applying {{< thmref "thm-qv" >}} (1) gives
\[
    I^{(m)}_\theta(t)\;\coloneqq\;\sum_{i=1}^{N_m}\Bigl((1-\theta)B_{t_{i-1}}+\theta B_{t_i}\Bigr)\Delta B_i
    \;=\;\frac{1}{2}B_t^2+\Bigl(\theta-\frac{1}{2}\Bigr)Q_{\Pi_m}(B;[0,t])
    \;\xrightarrow{\;L^2\;}\;\frac{1}{2}B_t^2+\Bigl(\theta-\frac{1}{2}\Bigr)t.
\]
As $\theta$ slides from $0$ to $1$, the limit shifts continuously by $(\theta-\frac{1}{2})[B]_t$, so no Riemann–Stieltjes limit exists. Choosing $\theta$ selects a calculus: the left endpoint $\theta=0$ (**{{< wiki "ito-integral" "Itô integral" >}}**) produces $\frac{1}{2}B_t^2-\frac{1}{2}t$, departing from the classical chain rule by $-\frac{1}{2}t$ while remaining non-anticipating (zero mean, preserving the martingale property) and yielding the orthogonal discrete **Itô isometry** for any square-integrable predictable step process $H$:
\[
    \mathbb E\!\left[\biggl(\sum_{i=1}^{N_m} H_{t_{i-1}}\Delta B_i\biggr)^2\right]
    \;=\;\sum_{i=1}^{N_m}\mathbb E\!\left[H_{t_{i-1}}^2\right]\Delta t_i.
\]
By contrast, the midpoint $\theta=1/2$ (**Stratonovich integral**) recovers $\frac{1}{2}B_t^2$ and preserves the classical chain rule at the cost of peeking at $B_{t_i}$ and introducing drift ($\mathbb E[\frac{1}{2}B_t^2]=\frac{1}{2}t\neq 0$), while the right endpoint $\theta=1$ exceeds the left-endpoint sum by an entire quadratic variation $+t$.

{{< brownian-figure "ito" >}}

The square term also affects the mean. If the coefficient can depend on the sign of the current step, can we still pull it out of the conditional expectation?

{{< breakable-proof "predictable" >}}

Finally, returning to the recombining binomial tree shows Itô's formula already emerging at finite $n$. For any $f\in C^3_b(\mathbb R)$ (bounded with bounded continuous derivatives up to order $3$) and $t\in[0,1]$, set $m\coloneqq\lfloor nt\rfloor$ and $t_k\coloneqq k/n$. Expanding each step of $W^{(n)}$ to second order and substituting the exact tree identity $(\Delta W^{(n)}_k)^2\equiv 1/n$ gives
\[
    f\!\left(W^{(n)}_{m/n}\right)-f(0)
    \;=\;\sum_{k=1}^{m}f'\!\left(W^{(n)}_{t_{k-1}}\right)\Delta W^{(n)}_k
        +\frac{1}{2}\sum_{k=1}^{m}f''\!\left(W^{(n)}_{t_{k-1}}\right)\frac{1}{n}
        +\sum_{k=1}^{m}R^{(n)}_k,
\]
where the cubic remainder obeys $\bigl|\sum_{k=1}^{m}R^{(n)}_k\bigr|\le\frac{1}{6}\|f'''\|_\infty\sum_{k=1}^m|\Delta W^{(n)}_k|^3\le\frac{t\|f'''\|_\infty}{6\sqrt{n}}\to 0$. Since $|W^{(n)}_s-W^{(n)}_{t_{k-1}}|\le n^{-1/2}$ on $[(k-1)/n,k/n]$, the endpoint discrepancy obeys $\bigl|f(W^{(n)}_{m/n})-f(W^{(n)}_t)\bigr|\le\|f'\|_\infty n^{-1/2}\to 0$ and the Riemann sum differs from $\frac{1}{2}\int_0^t f''(W^{(n)}_s)\,\mathrm ds$ by at most $\frac{t}{2}\|f'''\|_\infty n^{-1/2}+\frac{1}{2n}\|f''\|_\infty\to 0$. Rearranging and combining {{< thmref "thm-donsker" >}}, the continuous mapping theorem for the uniformly continuous functional $w\mapsto f(w(t))-f(w(0))-\frac{1}{2}\int_0^t f''(w(s))\,\mathrm ds$, and Slutsky's lemma yields—purely from the binomial tree—the weak limit for gradient integrands:
\[
    \sum_{k=1}^{\lfloor nt\rfloor}f'\!\left(W^{(n)}_{t_{k-1}}\right)\Delta W^{(n)}_k
    \;\Longrightarrow\;
    f(B_t)-f(0)-\frac{1}{2}\int_0^t f''(B_s)\,\mathrm ds.
\]
Weak convergence applies here because Taylor’s identity rewrites the sum as a continuous functional of the path. For general adapted integrands we cannot count on continuity in the uniform norm. The Itô isometry instead extends the integral from step processes to square-integrable predictable processes by taking $L^2$ limits. For the continuous-time **Itô formula** $\mathrm df(B_t)=f'(B_t)\,\mathrm dB_t+\frac12 f''(B_t)\,\mathrm dt$, see {{< cite LG16 "Ch. 4–5" >}}.

<span id="proof-zero">Suppose a coefficient can read the sign of the current step.</span> On the symmetric tree with $n$ steps, take $H_i=\Delta W_i$. Then
\[
   \max_i |H_i|=\frac1{\sqrt n}\longrightarrow 0,
   \qquad
   \sum_{i=1}^n H_i\Delta W_i=\sum_{i=1}^n \frac1n=1.
\]
These are the $n$ corners in the area diagram. In the square of the stochastic sum the diagonal terms contribute just $1/n$. The other $1-1/n$ comes from cross terms whose expectations would vanish under predictability.

## References {#references}

<ul class="refs">
  <li id="ref-Bil99">
    <span class="ref-label">[Bil99]</span>
    <strong>Patrick&nbsp;Billingsley</strong>.
    <em>Convergence of Probability Measures</em>, 2nd ed.
    Wiley Series in Probability and Statistics, John Wiley &amp; Sons, New York, 1999.
  </li>

  <li id="ref-Don51">
    <span class="ref-label">[Don51]</span>
    <strong>Monroe&nbsp;D.&nbsp;Donsker</strong>.
    <em>An invariance principle for certain probability limit theorems</em>.
    Memoirs of the American Mathematical Society, No. 6, 1951, 1–12.
  </li>

  <li id="ref-DEK61">
    <span class="ref-label">[DEK61]</span>
    <strong>Aryeh&nbsp;Dvoretzky</strong>,
    <strong>Paul&nbsp;Erdős</strong>,
    and <strong>Shizuo&nbsp;Kakutani</strong>.
    <em>Nonincrease everywhere of the Brownian motion process</em>.
    In <em>Proceedings of the Fourth Berkeley Symposium on Mathematical Statistics and Probability</em>, Vol. II, University of California Press, 1961, 103–116.
  </li>

  <li id="ref-KS91">
    <span class="ref-label">[KS91]</span>
    <strong>Ioannis&nbsp;Karatzas</strong>
    and <strong>Steven&nbsp;E.&nbsp;Shreve</strong>.
    <em>Brownian Motion and Stochastic Calculus</em>, 2nd ed.
    Graduate Texts in Mathematics 113, Springer, New York, 1991.
  </li>

  <li id="ref-LG16">
    <span class="ref-label">[LG16]</span>
    <strong>Jean-François&nbsp;Le&nbsp;Gall</strong>.
    <em>Brownian Motion, Martingales, and Stochastic Calculus</em>.
    Graduate Texts in Mathematics 274, Springer, Cham, 2016.
  </li>

  <li id="ref-Lev48">
    <span class="ref-label">[Lev48]</span>
    <strong>Paul&nbsp;Lévy</strong>.
    <em>Processus Stochastiques et Mouvement Brownien</em>.
    Gauthier-Villars, Paris, 1948.
  </li>

  <li id="ref-MP10">
    <span class="ref-label">[MP10]</span>
    <strong>Peter&nbsp;Mörters</strong>
    and <strong>Yuval&nbsp;Peres</strong>.
    <em>Brownian Motion</em>.
    Cambridge Series in Statistical and Probabilistic Mathematics 30, Cambridge University Press, 2010.
  </li>

  <li id="ref-RY99">
    <span class="ref-label">[RY99]</span>
    <strong>Daniel&nbsp;Revuz</strong>
    and <strong>Marc&nbsp;Yor</strong>.
    <em>Continuous Martingales and Brownian Motion</em>, 3rd ed.
    Grundlehren der mathematischen Wissenschaften 293, Springer, Berlin, 1999.
  </li>

  <li id="ref-Wie23">
    <span class="ref-label">[Wie23]</span>
    <strong>Norbert&nbsp;Wiener</strong>.
    <em>Differential-space</em>.
    Journal of Mathematics and Physics 2, 1923, 131–174.
  </li>
</ul>
