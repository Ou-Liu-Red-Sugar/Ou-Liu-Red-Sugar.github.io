+++
order = 33
catalog_order = 118
related = ["noetherian-scheme", "exact-sequence", "perfect-complex", "dual-numbers", "compact-object", "finite-presentation", "ring-localization", "filtration"]
keywords = ["Noether 环", "Noether 模", "升链条件", "ACC", "Noetherian ring", "Noetherian module", "ascending chain condition", "诺特环"]
tags = ["GEGL"]
glossary = ["I:Noetherian"]

[[references]]
author = "The Stacks Project Authors"
title = "Completion for Noetherian rings"
url = "https://stacks.math.columbia.edu/tag/05GH"
lang = "en"
locators = [{ locator = "Lemma 10.97.5 (Tag 05GH)" }]

[[references]]
author = "The Stacks Project Authors"
title = "Characterizing perfect complexes"
url = "https://stacks.math.columbia.edu/tag/07LQ"
lang = "en"
locators = [{ locator = "Proposition 15.81.3 (Tag 07LQ)" }]

[[references]]
author = "Jacob Lurie"
title = "Higher Algebra"
url = "https://www.math.ias.edu/~lurie/papers/HA.pdf#page=1273"
lang = "en"
locators = [{ locator = "Definition 7.2.4.30" }]
+++

# Noether

把交换环 $R$ 看作自身上的模，只需一个元素 $1$ 就能生成它。它的子模，也就是 $R$ 的理想，是否都能由有限个元素生成？

设 $k$ 是域。在 $R=k[x_1,x_2,\ldots]$ 中考虑理想
$$
I=(x_1,x_2,\ldots).
$$
从 $I$ 中任取有限多个多项式，只会用到有限多个变元。把这些变元都置零，所选的多项式就全变成了零，其余无穷多个变元却原封不动。因此这几个多项式生成不了 $I$。即使模本身只需一个生成元，它的子模也可能需要无穷多个。

## 定义

设 $R$ 是交换环。若 $R$-模 $M$ 的每个子模都有限生成，就称 $M$ 为 **Noether 模**。若 $R$ 作为自身上的模是 Noether 模，就称 $R$ 为 **Noether 环**。

## 等价刻画

**升链条件（ACC）.** 模 $M$ 是 Noether 模当且仅当它的每条子模升链都最终稳定。具体说，给定
$$
M_1\subseteq M_2\subseteq\cdots\subseteq M,
$$
要有某个 $N$ 使得对所有 $n\ge N$ 都有 $M_n=M_N$。

设 $M$ 是 Noether 模。并集 $U=\bigcup_n M_n$ 也是子模，取它的一组有限生成元 $x_1,\ldots,x_k$。每个生成元都属于链中的某一项，取这些下标的最大值 $N$，就有 $U=M_N$。若 $U=0$，取 $N=1$ 即可。

![子模升链的两种情形，实线在第 N 项后保持水平，虚线逐项上升。](#fig-1)
*实线所示的升链从 $M_N$ 起就包含了并集的全部生成元。虚线所示的严格升链在 Noether 模中不可能出现。*

**极大元条件.** 升链条件又等价于每个非空子模族按包含关系都有极大元。若某个非空子模族没有极大元，从任一成员出发，总能再选出严格包含它的成员。这样就得到一条无限严格升链。

最后，从极大元条件可以回到定义。给定子模 $L\subseteq M$，它的有限生成子模构成非空族，因为零模就在其中。取其中的极大元 $L_0$。对任意 $x\in L$，$L_0+Rx$ 仍有限生成，只能等于 $L_0$。故 $L=L_0$。

## 例子

**主理想与有限生成理想.** 在域 $k$ 上的一元多项式环 $k[x]$ 中，取非零理想 $I$ 中次数最小的非零多项式 $f$。用 $f$ 除 $I$ 的任意元素，余式仍在 $I$ 中，只能为零。所以 $I=(f)$。换成 $\mathbb Z[x]$，理想 $(2,x)$ 就不能由一个元素生成，因为 $2$ 和 $x$ 只有单位作公因子，而商环是 $\mathbb F_2$。不过，Hilbert 基定理仍保证 $\mathbb Z[x]$ 的每个理想都有限生成。

**子环.** 同一定理说明 $k[x,y]$ 是 Noether 环。它的子环是否也都是 Noether 环？取
$$
A=k+xk[x,y]\subseteq k[x,y].
$$
在 $A$ 中，每多取一个 $xy^j$，下列理想就严格增大。
$$
(xy)_A\subsetneq(xy,xy^2)_A\subsetneq\cdots.
$$
在 $k[x,y]$ 中模去 $x^2$，$A$ 的元素乘以 $xy^j$ 只留下常数项乘以 $xy^j$。由于 $xy^{m+1}$ 不能写成 $xy,\ldots,xy^m$ 的 $k$-线性组合，这条链每一步都严格增大。

## 性质

**短正合列.** 考虑 $R$-模的[[exact-sequence|短正合列]]
$$
0\longrightarrow M'\longrightarrow M\xrightarrow{p}M''\longrightarrow 0.
$$
$M$ 是 Noether 模当且仅当 $M'$ 和 $M''$ 都是 Noether 模。由中间推两端，只需把 $M'$ 中的升链看作 $M$ 中的升链，对 $M''$ 中的升链则沿 $p$ 取原像。

反过来，设 $M'$ 和 $M''$ 都是 Noether 模。给定 $M$ 中的升链 $(M_n)$，取 $N$ 足够大，使交与像这两条升链从第 $N$ 项起都稳定。对 $n\ge N$，比较下面两行。

![两行短正合列以交为左端、以像为右端。中间是从第 N 项到第 n 项的包含映射。](#fig-2)
*右端的等式让我们在 $M_N$ 中找到同像的元素，左端的等式说明两者之差也在 $M_N$ 中。*

给定 $x\in M_n$，取 $y\in M_N$ 使 $p(y)=p(x)$，则
$$
x-y\in M_n\cap M'=M_N\cap M'.
$$
所以 $x\in M_N$，这就证明了 $M_n=M_N$。

**有限表现.** 设 $R$ 是 Noether 环。由短正合列归纳可知 $R^m$ 是 Noether 模，因而它的商模也都是 Noether 模。若 $M$ 由 $m$ 个元素生成，满射 $R^m\to M$ 的核给出这些生成元之间的全部关系。核也有限生成，选取 $n$ 个生成元就得到有限表现
$$
R^n\longrightarrow R^m\longrightarrow M\longrightarrow 0.
$$
同样的论证适用于 $M$ 的每个子模，故 $M$ 是凝聚模。

反过来，若每个有限生成 $R$-模都有有限表现，取任意理想 $I$，则 $R/I$ 有限表现。有限表现模的任一组有限生成元之间的关系模都有限生成。对生成元 $\bar 1$ 应用这一点，便知 $I$ 有限生成。

**Hilbert 基定理.** 若 $R$ 是 Noether 环，则 $R[x]$ 也是 Noether 环。反复添加变元再取商，就知道每个有限生成 $R$-代数都是 Noether 环。特别地，有限生成交换环的每个理想都有限生成，因为这样的环是某个 $\mathbb Z[x_1,\ldots,x_r]$ 的商。

Noether 环的[[ring-localization|局部化]]和沿任意理想 $I$ 的 $I$-进完备化也都是 Noether 环。

## 关联

**Noether 概形.** 若概形有有限仿射开覆盖，且覆盖中各仿射开集的坐标环都是 Noether 环，就称它为 [[noetherian-scheme|Noether 概形]]。它的每个开集都拟紧。

**Noether 逼近.** 任意交换环 $R$ 都是其有限生成 $\mathbb Z$-子代数的[[filtered-colimit|滤过余极限]]。若 $B$ 是[[finite-presentation|有限表现的 $R$-代数]]，就给它选定一个有限表现。方程的系数只有有限多个，故可取一个包含全部系数的有限生成 $\mathbb Z$-子代数 $R_\alpha$。在这个 Noether 环上写出同一组方程，得到 $B_\alpha$。沿 $R_\alpha\to R$ 作[[extension-of-scalars|纯量扩张]]便得到
$$
B_\alpha\otimes_{R_\alpha}R\simeq B.
$$

## 补充

### 非 Noether 环上的关系模

设 $p$ 是素数，令 $A=\bigcup_{n\ge0}\mathbb F_p[t^{1/p^n}]$。考察理想升链
$$
(t)\subsetneq(t^{1/p})\subsetneq(t^{1/p^2})\subsetneq\cdots.
$$
每一步都严格增大，因为 $t^{1/p^{n+1}}$ 的指数比 $t^{1/p^n}$ 的小，而 $A$ 中没有负指数。这些理想的并 $\mathfrak m$ 不能有限生成，否则这条链就会稳定。因此 $A/\mathfrak m$ 虽然由 $\bar 1$ 生成，却没有有限表现。

取 $v(t)=1$。每个非零分式都属于某个 $\mathbb F_p(t^{1/p^n})$，在这一层只需把它在原点的阶除以 $p^n$ 就得到 $v$。各层的赋值相容。各层在原点的局部环恰由赋值非负的元素组成，它们的并就是 $A_{\mathfrak m}$。因此 $A_{\mathfrak m}$ 是值群为 $\mathbb Z[1/p]$ 的非离散[[valuation-ring|赋值环]]。

### 有限表现与完美复形

在经典 $R$-模范畴中，$M$ 有限表现当且仅当 $\operatorname{Hom}_R(M,-)$ 保持滤过余极限。在[[derived-category|导出范畴]] $\mathcal D(R)$ 中，[[compact-object|紧对象]]恰好是[[perfect-complex|完美复形]]。对有限生成模作消解时，Noether 条件保证每一步只需选有限多个生成元。能否在有限步内得到有限生成投射模的消解？

取域 $k$ 上的[[dual-numbers|对偶数环]] $R=k[\varepsilon]/(\varepsilon^2)$。乘以 $\varepsilon$ 的核与像都是 $(\varepsilon)$，故 $k=R/(\varepsilon)$ 有自由消解
$$
\cdots\xrightarrow{\varepsilon}R\xrightarrow{\varepsilon}R
\xrightarrow{\varepsilon}R\longrightarrow k\longrightarrow0.
$$
去掉增广映射 $R\to k$，再将余下的自由模复形逐项与 $k$ 作张量积。所得复形的微分都为零，故
$$
\operatorname{Tor}_i^R(k,k)\simeq k\qquad(i\ge0).
$$
若 $k$ 有有限长投射消解，高次的 $\operatorname{Tor}$ 就会消失。所以 $k$ 虽有限表现，在 $\mathcal D(R)$ 中却不紧。

### 连合环谱

称连合 $\mathbb E_\infty$-环谱 $A$ 为 **Noether 环谱**，若 $\pi_0(A)$ 是 Noether 环，且每个 $\pi_i(A)$（$i>0$）都是有限生成的 $\pi_0(A)$-模。在这个条件下，每个 $\pi_i(A)$ 也都有有限表现。

# Noetherian

A commutative ring $R$ is generated by $1$ as a module over itself. Are all its submodules, that is, all its ideals, finitely generated?

For a field $k$, consider the following ideal in $R=k[x_1,x_2,\ldots]$.
$$
I=(x_1,x_2,\ldots).
$$
Any finite list of polynomials in $I$ involves only finitely many variables. Setting those variables to zero kills every polynomial on the list but leaves infinitely many other variables unchanged. So the list cannot generate $I$. Even a cyclic module can have a submodule that needs infinitely many generators.

## Definition

Let $R$ be a commutative ring. An $R$-module $M$ is **Noetherian** if every submodule of $M$ is finitely generated. The ring $R$ is **Noetherian** if it is Noetherian as a module over itself.

## Equivalent characterizations

**Ascending chain condition (ACC).** A module $M$ is Noetherian if and only if every ascending chain of submodules stabilizes. Given a chain
$$
M_1\subseteq M_2\subseteq\cdots\subseteq M,
$$
there must be an index $N$ such that $M_n=M_N$ for all $n\ge N$.

Suppose $M$ is Noetherian. The union $U=\bigcup_n M_n$ is a submodule, so it has a finite set of generators $x_1,\ldots,x_k$. Each generator belongs to some term of the chain. Taking $N$ to be the largest of these indices gives $U=M_N$. If $U=0$, take $N=1$.

![The solid staircase levels off at N. The dashed one increases at every step.](#fig-1)
*On the solid chain, $M_N$ already contains the chosen generators of the union. The strictly increasing dashed chain cannot occur in a Noetherian module.*

**Maximal condition.** The ACC is also equivalent to requiring every nonempty family of submodules to have a maximal member under inclusion. If some nonempty family had none, we could start with any member and repeatedly choose a strictly larger one, obtaining an infinite strictly increasing chain.

Finally, the maximal condition implies the definition. For any submodule $L\subseteq M$, the family of its finitely generated submodules contains zero. Take a maximal member $L_0$. For any $x\in L$, the submodule $L_0+Rx$ is still finitely generated, so it equals $L_0$. Thus $L=L_0$.

## Examples

**Principal and finitely generated ideals.** In $k[x]$ over a field $k$, choose a nonzero polynomial $f$ of least degree in a nonzero ideal $I$. Dividing any element of $I$ by $f$ leaves a remainder in $I$, which must be zero. Thus $I=(f)$. In $\mathbb Z[x]$, the ideal $(2,x)$ is not principal, since the only common divisors of $2$ and $x$ are units while the quotient is $\mathbb F_2$. Still, the Hilbert basis theorem ensures that every ideal in $\mathbb Z[x]$ is finitely generated.

**Subrings.** By the same theorem $k[x,y]$ is Noetherian. Is every subring Noetherian? Consider
$$
A=k+xk[x,y]\subseteq k[x,y].
$$
Each new monomial $xy^j$ strictly enlarges the ideal in this chain in $A$.
$$
(xy)_A\subsetneq(xy,xy^2)_A\subsetneq\cdots.
$$
Modulo $x^2$ in $k[x,y]$, multiplying $xy^j$ by an element of $A$ amounts to multiplying by its constant term. Since $xy^{m+1}$ is outside the $k$-span of $xy,\ldots,xy^m$, every inclusion is strict.

## Properties

**Short exact sequences.** Consider a [[exact-sequence|short exact sequence]] of $R$-modules
$$
0\longrightarrow M'\longrightarrow M\xrightarrow{p}M''\longrightarrow 0.
$$
Then $M$ is Noetherian if and only if $M'$ and $M''$ are. For the forward implication, view a chain in $M'$ as a chain in $M$, and lift a chain in $M''$ by taking inverse images under $p$.

Conversely, suppose $M'$ and $M''$ are Noetherian. For a chain $(M_n)$ in $M$, choose $N$ large enough for both the intersections and the images to have stabilized. Compare the two rows for $n\ge N$.

![The inclusion of the Nth term into the nth term induces equalities on intersections and images.](#fig-2)
*Equality on the right gives an element of $M_N$ with the same image. Equality on the left puts the difference in $M_N$ as well.*

Indeed, given $x\in M_n$, choose $y\in M_N$ with $p(y)=p(x)$. Then
$$
x-y\in M_n\cap M'=M_N\cap M'.
$$
Hence $x\in M_N$, proving $M_n=M_N$.

**Finite presentations.** Suppose $R$ is Noetherian. Induction using short exact sequences shows that $R^m$ and hence all its quotients are Noetherian. Given $m$ generators of $M$, the kernel of the surjection $R^m\to M$ records all relations among them. Choosing $n$ generators of this kernel gives a finite presentation
$$
R^n\longrightarrow R^m\longrightarrow M\longrightarrow 0.
$$
The same argument applies to every submodule of $M$, so $M$ is coherent.

Conversely, suppose every finitely generated $R$-module is finitely presented. For any ideal $I$, the module $R/I$ is then finitely presented. For a finitely presented module the relations on any finite generating set are finitely generated. Applying this to the single generator $\bar 1$ shows that $I$ is finitely generated.

**Hilbert basis theorem.** If $R$ is Noetherian, so is $R[x]$. Adjoining finitely many variables and taking a quotient gives the result for every finitely generated $R$-algebra. In particular, every ideal in a finitely generated commutative ring is finitely generated, since the ring is a quotient of some $\mathbb Z[x_1,\ldots,x_r]$.

[[ring-localization|Localizations]] and $I$-adic completions of Noetherian rings are also Noetherian.

## Connections

**Noetherian schemes.** A [[noetherian-scheme|Noetherian scheme]] admits a finite cover by affine opens with Noetherian coordinate rings. Every open subset is quasi-compact.

**Noetherian approximation.** Any commutative ring $R$ is a [[filtered-colimit|filtered colimit]] of its finitely generated $\mathbb Z$-subalgebras. Choose a finite presentation of a [[finite-presentation|finitely presented $R$-algebra]] $B$. A single such subalgebra $R_\alpha$ contains all the coefficients of the equations. Writing the same equations over this Noetherian ring gives an algebra $B_\alpha$ such that [[extension-of-scalars|extension of scalars]] recovers $B$.
$$
B_\alpha\otimes_{R_\alpha}R\simeq B.
$$

## Supplements

### Relations over a non-Noetherian ring

For a prime $p$, let $A=\bigcup_{n\ge0}\mathbb F_p[t^{1/p^n}]$. Consider the chain
$$
(t)\subsetneq(t^{1/p})\subsetneq(t^{1/p^2})\subsetneq\cdots.
$$
Each inclusion is strict because the exponent of $t^{1/p^{n+1}}$ is smaller than that of $t^{1/p^n}$ and $A$ has no negative exponents. The union $\mathfrak m$ cannot be finitely generated, or the chain would stabilize. Thus $A/\mathfrak m$ is cyclic but not finitely presented.

Normalize the valuation by $v(t)=1$. Each nonzero fraction lies in some $\mathbb F_p(t^{1/p^n})$. Its order at the origin divided by $p^n$ gives $v$. These valuations agree on overlaps. In each field, the elements of nonnegative valuation form the local ring at the origin. The union of these local rings is $A_{\mathfrak m}$, making $A_{\mathfrak m}$ a nondiscrete [[valuation-ring|valuation ring]] with value group $\mathbb Z[1/p]$.

### Finite presentations and perfect complexes

In the classical category of $R$-modules, $M$ is finitely presented precisely when $\operatorname{Hom}_R(M,-)$ preserves filtered colimits. In the [[derived-category|derived category]] $\mathcal D(R)$ the [[compact-object|compact objects]] are exactly the [[perfect-complex|perfect complexes]]. Over a Noetherian ring, each step in resolving a finitely generated module requires only finitely many generators. Can we finish in finitely many steps using finitely generated projectives?

Take the [[dual-numbers|dual numbers]] $R=k[\varepsilon]/(\varepsilon^2)$ over a field $k$. Multiplication by $\varepsilon$ has kernel and image both equal to $(\varepsilon)$, giving a free resolution of $k=R/(\varepsilon)$.
$$
\cdots\xrightarrow{\varepsilon}R\xrightarrow{\varepsilon}R
\xrightarrow{\varepsilon}R\longrightarrow k\longrightarrow0.
$$
Remove the augmentation $R\to k$ and tensor the remaining complex of free modules with $k$. Every differential becomes zero. Hence
$$
\operatorname{Tor}_i^R(k,k)\simeq k\qquad(i\ge0).
$$
A finite projective resolution would force these groups to vanish in high degrees. Thus $k$ is finitely presented but is not compact in $\mathcal D(R)$.

### Connective ring spectra

A connective $\mathbb E_\infty$-ring $A$ is **Noetherian** if $\pi_0(A)$ is Noetherian and each $\pi_i(A)$ for $i>0$ is a finitely generated $\pi_0(A)$-module. These modules are then also finitely presented.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[scale=0.95, >=Latex]
  % Axes
  \draw[->, thick] (0,0) -- (6.65,0) node[right, font=\small] {$n$};
  \draw[->, thick] (0,0) -- (0,3.65) node[above, font=\small] {$\operatorname{Sub}_R(M)$};
  % Stabilization plateau shading
  \fill[teal!8] (3.15,0.02) rectangle (6.35,1.72);
  \draw[teal!65!black!45, dashed, line width=0.75pt] (3.15,0) -- (3.15,1.72);
  % Non-Noetherian diverging dashed staircase kept well above plateau label
  \draw[red!62!black!70, dashed, thick] (0.6,0.58) -- (1.45,0.58) -- (1.45,1.22) -- (2.3,1.22) -- (2.3,1.92) -- (3.15,1.92) -- (3.15,2.55) -- (4.15,2.55) -- (4.15,3.02) -- (5.15,3.02) -- (5.15,3.42) -- (6.05,3.42);
  \node[above left, font=\footnotesize, text=red!62!black] at (6.05,3.44) {$\text{无限严格升链}$};
  % Noetherian stabilizing solid staircase
  \draw[teal!65!black, very thick] (0.6,0.40) -- (1.45,0.40) -- (1.45,0.86) -- (2.3,0.86) -- (2.3,1.30) -- (3.15,1.30) -- (3.15,1.72) -- (6.35,1.72);
  \fill[teal!65!black] (0.6,0.40) circle (1.9pt) node[below right, font=\footnotesize] {$M_1$};
  \fill[teal!65!black] (1.45,0.86) circle (1.9pt) node[below right, font=\footnotesize] {$M_2$};
  \fill[teal!65!black] (2.3,1.30) circle (1.9pt);
  \fill[red!62!black] (3.15,1.72) circle (2.4pt);
  \fill[teal!65!black] (4.35,1.72) circle (1.9pt);
  \fill[teal!65!black] (5.55,1.72) circle (1.9pt);
  \node[below, font=\small, text=red!62!black] at (3.15,-0.04) {$N$};
  \node[below, font=\footnotesize] at (0.6,-0.04) {$1$};
  \node[below, font=\footnotesize] at (1.45,-0.04) {$2$};
  \node[below, font=\footnotesize] at (4.35,-0.04) {$N{+}1$};
  \node[below, font=\footnotesize] at (5.55,-0.04) {$N{+}2$};
  \node[below right, font=\footnotesize, text=teal!65!black] at (3.25,1.62) {$M_N = M_{N+1} = \cdots = \sum_{i=1}^k R x_i$};
  \node[above right, font=\footnotesize, text=red!62!black] at (3.22,1.76) {$\text{从此稳定}$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[scale=0.95, >=Latex]
  % Axes
  \draw[->, thick] (0,0) -- (6.65,0) node[right, font=\small] {$n$};
  \draw[->, thick] (0,0) -- (0,3.65) node[above, font=\small] {$\operatorname{Sub}_R(M)$};
  % Stabilization plateau shading
  \fill[teal!8] (3.15,0.02) rectangle (6.35,1.72);
  \draw[teal!65!black!45, dashed, line width=0.75pt] (3.15,0) -- (3.15,1.72);
  % Non-Noetherian diverging dashed staircase kept well above plateau label
  \draw[red!62!black!70, dashed, thick] (0.6,0.58) -- (1.45,0.58) -- (1.45,1.22) -- (2.3,1.22) -- (2.3,1.92) -- (3.15,1.92) -- (3.15,2.55) -- (4.15,2.55) -- (4.15,3.02) -- (5.15,3.02) -- (5.15,3.42) -- (6.05,3.42);
  \node[above left, font=\footnotesize, text=red!62!black] at (6.05,3.44) {$\text{strictly increasing chain}$};
  % Noetherian stabilizing solid staircase
  \draw[teal!65!black, very thick] (0.6,0.40) -- (1.45,0.40) -- (1.45,0.86) -- (2.3,0.86) -- (2.3,1.30) -- (3.15,1.30) -- (3.15,1.72) -- (6.35,1.72);
  \fill[teal!65!black] (0.6,0.40) circle (1.9pt) node[below right, font=\footnotesize] {$M_1$};
  \fill[teal!65!black] (1.45,0.86) circle (1.9pt) node[below right, font=\footnotesize] {$M_2$};
  \fill[teal!65!black] (2.3,1.30) circle (1.9pt);
  \fill[red!62!black] (3.15,1.72) circle (2.4pt);
  \fill[teal!65!black] (4.35,1.72) circle (1.9pt);
  \fill[teal!65!black] (5.55,1.72) circle (1.9pt);
  \node[below, font=\small, text=red!62!black] at (3.15,-0.04) {$N$};
  \node[below, font=\footnotesize] at (0.6,-0.04) {$1$};
  \node[below, font=\footnotesize] at (1.45,-0.04) {$2$};
  \node[below, font=\footnotesize] at (4.35,-0.04) {$N{+}1$};
  \node[below, font=\footnotesize] at (5.55,-0.04) {$N{+}2$};
  \node[below right, font=\footnotesize, text=teal!65!black] at (3.25,1.62) {$M_N = M_{N+1} = \cdots = \sum_{i=1}^k R x_i$};
  \node[above right, font=\footnotesize, text=red!62!black] at (3.22,1.76) {$\text{stable from here on}$};
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzcd}[column sep=small,row sep=large]
0\arrow[r]&M_N\cap M'\arrow[r,hook]\arrow[d,equal]&M_N\arrow[r,two heads,"p"]\arrow[d,hook]&p(M_N)\arrow[r]\arrow[d,equal]&0\\
0\arrow[r]&M_n\cap M'\arrow[r,hook]&M_n\arrow[r,two heads,"p"]&p(M_n)\arrow[r]&0
\end{tikzcd}
```
