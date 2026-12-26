+++
order = 24
keywords = ["滤对象", "上升滤链", "下降滤链", "filtered object", "升滤链", "降滤链"]
catalog_order = 67
related = ["associated-graded-object", "associated-graded-algebra", "derived-rees-filtration", "slice-filtration", "filtered-category"]
glossary = ["I:filtration"]

[[references]]
author = "The Stacks Project Authors"
title = "Spectral sequences: filtered complexes"
url = "https://stacks.math.columbia.edu/tag/012K"
lang = "en"
locators = [{ locator = "§12.24 (Tag 012K)" }]
+++

# 滤链

设 $A=\mathbb Q[x]$，$n\ge0$。把次数不超过 $n$ 的多项式放在一起，得到子空间 $F_nA$。把上限从 $2$ 提高到 $3$，就可以多出一个三次项。这样得到的是一条**升滤链**。

若改取能被 $x^n$ 整除的多项式，$n$ 越大，条件就越强，所得的子空间 $F^nA$ 也就越小。这是一条**降滤链**。

两种情形中，把多项式直接看作 $A$ 的元素，或先放进较大的子空间，再放进 $A$，结果都相同。

![两个三角形分别表示次数上限升高和消失阶下限降低时的包含映射。](#fig-1)
*沿着包含映射，左图的下标增大，右图的上标减小。*

## 定义

设 $X$ 是范畴 $\mathcal C$ 中的对象。$X$ 上的**升滤链**由函子 $F_\bullet X$ 和从它到常值函子 $\operatorname{const}_X$ 的自然变换给出。**降滤链**用相反的指标顺序。两种函子分别写作
$$
\begin{aligned}
F_\bullet X&\colon(\mathbb Z,\leq)\to\mathcal C,\\
F^\bullet X&\colon(\mathbb Z,\geq)\to\mathcal C.
\end{aligned}
$$
自然变换给出各项到 $X$ 的态射。对 $m\le n$，它还指定从 $F_mX$ 直接到 $X$ 的态射与经 $F_nX$ 到 $X$ 的复合之间的同伦，以及这些同伦之间的全部高阶相容数据。降滤链同理。各项间的态射不必是单态射。

单给出这样的函子就称为给出一个**滤对象**。若余极限存在，且自然映射 $\operatorname{colim}_n F_nX\to X$ 是等价，就称 $X$ 上的升滤链**穷竭**。若 $\mathcal C$ 有零对象，且对所有充分小的 $n$ 都有 $F_nX\simeq0$，则称升滤链**有下界**。

若 $\mathcal C$ 有零对象和推出，相邻两项间态射的[[cofiber|余纤维]]给出[[associated-graded-object|相伴分次对象]]的各分量。
$$
\begin{aligned}
\operatorname{gr}_n X&=\operatorname{cofib}(F_{n-1}X\to F_nX),\\
\operatorname{gr}^n X&=\operatorname{cofib}(F^{n+1}X\to F^nX).
\end{aligned}
$$

## 例子

**经典模.** 在经典模范畴中，映射生象是静止的，三角形的相容条件就是直接映入的映射与经另一项的复合相等。通常还要求各项是 $M$ 的子模，滤链中的映射都是包含映射。这时穷竭是指 $\bigcup_n F_n M=M$，相邻两项的余纤维就是它们的商。

**次数与消失阶.** 回到 $A=\mathbb Q[x]$。对 $n<0$，约定 $F_nA=0$，$F^nA=A$。取 $f=2x^3+x+1$，按次数取商便只留下三次项。
$$
[f]=2[x^3]\in F_3A/F_2A.
$$
要看 $f$ 在原点的变化，先减去常数项，使 $f-f(0)$ 落在 $(x)$ 中，再模掉 $(x^2)$。
$$
[f-f(0)]=[x]\in F^1A/F^2A.
$$

多项式相乘时，次数上限可以相加，消失阶下限也可以相加。因此这两条滤链都与乘法和单位相容，即对所有整数 $p,q$ 有
$$
\begin{aligned}
1\in F_0A,\quad &F_pA\cdot F_qA\subseteq F_{p+q}A,\\
1\in F^0A,\quad &F^pA\cdot F^qA\subseteq F^{p+q}A.
\end{aligned}
$$

**相同的商.** 知道各次的商，能否认出原来的模？考虑交换群的两条滤链，两端作常值延拓。
$$
\begin{aligned}
0&\subset 2\mathbb Z/4\mathbb Z\subset\mathbb Z/4\mathbb Z,\\
0&\subset (\mathbb Z/2)\times\{0\}\subset(\mathbb Z/2)^2.
\end{aligned}
$$
两条滤链的两个商都是二阶群，但只有第一个群有四阶元。

## 性质

**逐次检验等价.** 上例只给出各次商之间的同构。如果这些同构都由同一个保滤链态射诱导，情形就不同了。

设 $X,Y$ 在稳定范畴中各带一条有下界且穷竭的升滤链。保滤链态射由 $u\colon X\to Y$、自然变换 $u_\bullet\colon F_\bullet X\to F_\bullet Y$ 和从 $F_\bullet X$ 到 $\operatorname{const}_Y$ 的两条复合之间的同伦给出。若各 $\operatorname{gr}_n(u)$ 都是等价，则 $u$ 也是等价。

当 $n$ 充分小时，两列的第 $n$ 项都为零，因而 $u_n$ 是等价。归纳时，考虑相邻两项所成的余纤维序列。

![两行是余纤维序列，两端的纵箭头是等价，中间的纵箭头由保滤链态射给出。](#fig-2)
*左边的等价来自归纳假设，右边的等价来自对分次分量的假设。*

在稳定范畴中，余纤维序列也是纤维序列。从任意对象映入，得到映射谱的纤维序列。对相应的同伦群长正合列用五引理，就知道中间的映射也诱导映射谱的等价。这对任意对象都成立，故由 Yoneda 引理，$u_n$ 是等价。取余极限，再用穷竭性，就得到 $u$ 是等价。

对经典模的子模滤链，图中两行是短正合列，直接用五引理就得到同一结论。

**分离与完备.** 如果没有下界，归纳从哪里开始？例如，在 $\mathbb Z$ 上取降滤链 $F^n=2^n\mathbb Z$（$n\ge0$），当 $n<0$ 时置 $F^n=\mathbb Z$。改用下标 $F_{-n}=F^n$，所得升滤链穷竭，却没有下界。乘以 $3$ 在每个相邻商上都诱导恒等映射，因为
$$
3a-a=2a\in 2^{n+1}\mathbb Z\qquad(a\in 2^n\mathbb Z,\ n\ge0).
$$
但在 $\mathbb Z$ 中，$1$ 没有原像。模每个 $2^n$ 都有唯一解 $3a_n\equiv1$，这些解相容，给出 $2$ 进整数 $1/3\in\mathbb Z_2$。

一般地，设经典模 $M$ 带有一条由子模组成的降滤链。考虑自然映射
$$
M\longrightarrow\lim_n M/F^nM.
$$
它的核是 $\bigcap_n F^nM$。这映射是单射时称滤链**分离**，是同构时称 $M$ **完备**。上例中交为零，$1/3$ 却不在像中。

在有可数极限的稳定范畴中，令 $X/F^nX=\operatorname{cofib}(F^nX\to X)$。取极限保持纤维序列，故有纤维序列
$$
\lim_n F^nX\longrightarrow X\longrightarrow\lim_n X/F^nX.
$$
因此，右边的态射是等价，即滤链完备，当且仅当 $\lim_n F^nX\simeq0$。

## 关联

**主符号.** 在 $\mathbb Q[x]$ 的微分算子环上按阶数取升滤链。令 $\xi$ 表示 $\partial_x$ 在[[associated-graded-algebra|相伴分次代数]]中的像，则 $x\partial_x^2+\partial_x$ 与 $x\partial_x^2$ 的二阶主符号都是 $x\xi^2$，因为两者只差一阶算子。

**谱序列.** 若复形 $K$ 有一条由子复形组成的有限降滤链，且两端分别为 $K$ 和 $0$，则相伴分次复形给出谱序列的初页。它收敛到 $K$ 的上同调，极限页给出诱导滤链的相伴分次对象。
$$
E_0^{p,q}=\operatorname{gr}^p K^{p+q},\qquad
E_\infty^{p,q}\cong\operatorname{gr}^p H^{p+q}(K).
$$

**切片滤链.** 设 $\iota^j$ 为 $j$-有效母题谱的包含函子，$r^j$ 为其右伴随。伴随的余单位给出 $f_jE=\iota^j r^jE\to E$。每个 $(j+1)$-有效谱也是 $j$-有效谱，故由伴随，$f_{j+1}E\to E$ 经 $f_jE$ 分解。由此得到母题谱 $E$ 的[[slice-filtration|切片滤链]]，相邻两项给出第 $j$ 切片
$$
s^j(E)=\operatorname{cofib}(f_{j+1}E\to f_jE).
$$

# filtration

Let $A=\mathbb Q[x]$ and $n\ge0$. The polynomials of degree at most $n$ form a subspace $F_nA$. Raising the bound from $2$ to $3$ allows an additional cubic term. This gives an **increasing filtration**.

Instead, take the subspace $F^nA$ of polynomials divisible by $x^n$. As $n$ increases, the condition gets stronger and the subspace gets smaller. This gives a **decreasing filtration**.

In either case a polynomial gives the same element of $A$ whether we include it directly or first pass through the larger subspace.

![Two triangles of inclusions into A, one for degree and one for order of vanishing.](#fig-1)
*The lower index increases along the inclusion on the left. The upper index decreases on the right.*

## Definition

Let $X$ be an object of a category $\mathcal C$. An **increasing filtration** on $X$ consists of a functor $F_\bullet X$ and a natural transformation from it to the constant functor $\operatorname{const}_X$. A **decreasing filtration** uses the reverse order. The two indexing conventions are
$$
\begin{aligned}
F_\bullet X&\colon(\mathbb Z,\leq)\to\mathcal C,\\
F^\bullet X&\colon(\mathbb Z,\geq)\to\mathcal C.
\end{aligned}
$$
The natural transformation supplies maps from the terms to $X$. For $m\le n$ it specifies a homotopy between the direct map from $F_mX$ to $X$ and the composite through $F_nX$, together with all higher coherences. The same applies with the order reversed. The transition maps need not be monomorphisms.

The functor alone is called a **filtered object**. An increasing filtration on $X$ is **exhaustive** if the colimit exists and the natural map $\operatorname{colim}_n F_nX\to X$ is an equivalence. In a category with a zero object it is **bounded below** if $F_nX\simeq0$ for all sufficiently small $n$.

In a category with a zero object and pushouts, the [[cofiber|cofibers]] of the transition maps give the pieces of the [[associated-graded-object|associated graded object]].
$$
\begin{aligned}
\operatorname{gr}_n X&=\operatorname{cofib}(F_{n-1}X\to F_nX),\\
\operatorname{gr}^n X&=\operatorname{cofib}(F^{n+1}X\to F^nX).
\end{aligned}
$$

## Examples

**Classical modules.** Mapping animae are discrete, so compatibility amounts to equality of the two maps around each triangle. One usually requires the terms to be submodules of $M$ and the maps to be inclusions. Exhaustiveness then means $\bigcup_n F_nM=M$, and the cofibers are successive quotients.

**Degree and order of vanishing.** Return to $A=\mathbb Q[x]$, setting $F_nA=0$ and $F^nA=A$ for $n<0$. For $f=2x^3+x+1$, passing to the degree-three quotient retains only the cubic term.
$$
[f]=2[x^3]\in F_3A/F_2A.
$$
To study the variation at the origin, subtract the constant term so that $f-f(0)$ lies in $(x)$, then reduce modulo $(x^2)$.
$$
[f-f(0)]=[x]\in F^1A/F^2A.
$$

Degree bounds add under multiplication, as do lower bounds on the order of vanishing. Thus both filtrations respect multiplication and the unit, in the sense that for all integers $p,q$,
$$
\begin{aligned}
1\in F_0A,\quad &F_pA\cdot F_qA\subseteq F_{p+q}A,\\
1\in F^0A,\quad &F^pA\cdot F^qA\subseteq F^{p+q}A.
\end{aligned}
$$

**Identical graded pieces.** Do the successive quotients determine the module? Consider the following filtrations of abelian groups, extended constantly at both ends.
$$
\begin{aligned}
0&\subset 2\mathbb Z/4\mathbb Z\subset\mathbb Z/4\mathbb Z,\\
0&\subset (\mathbb Z/2)\times\{0\}\subset(\mathbb Z/2)^2.
\end{aligned}
$$
All four successive quotients have order two, but only the first group has an element of order four.

## Properties

**Detecting equivalences.** The preceding example gives isomorphisms between the graded pieces. It matters whether they come from a single map of filtrations.

Let $X,Y$ in a stable category carry bounded below, exhaustive increasing filtrations. A map of filtrations consists of $u\colon X\to Y$, a natural transformation $u_\bullet\colon F_\bullet X\to F_\bullet Y$, and a homotopy identifying the two resulting natural transformations from $F_\bullet X$ to $\operatorname{const}_Y$. If every $\operatorname{gr}_n(u)$ is an equivalence, so is $u$.

For sufficiently small $n$ both terms are zero, so $u_n$ is an equivalence. For the induction step use the cofiber sequences of adjacent terms.

![A map of cofiber sequences with equivalences on the left and right.](#fig-2)
*The equivalence on the left is the induction hypothesis. The one on the right is the assumption on graded pieces.*

In a stable category these are also fiber sequences. Mapping out of any object gives fiber sequences of mapping spectra. The five lemma applied to their long exact sequences of homotopy groups gives an equivalence in the middle. This holds for every test object, so the Yoneda lemma shows that $u_n$ is an equivalence. Taking colimits and using exhaustiveness proves the claim.

For filtrations by submodules of classical modules, the rows are short exact sequences, so the five lemma applies directly.

**Separatedness and completeness.** Without a lower bound there may be no starting point for the induction. On $\mathbb Z$ set $F^n=2^n\mathbb Z$ for $n\ge0$ and $F^n=\mathbb Z$ for $n<0$. Reindexing by $F_{-n}=F^n$ gives an exhaustive increasing filtration with no lower bound. Multiplication by $3$ induces the identity on every graded piece since
$$
3a-a=2a\in 2^{n+1}\mathbb Z\qquad(a\in 2^n\mathbb Z,\ n\ge0).
$$
Yet $1$ has no preimage in $\mathbb Z$. The unique solutions of $3a_n\equiv1$ modulo $2^n$ are compatible and define the $2$-adic integer $1/3\in\mathbb Z_2$.

For a classical module $M$ with a decreasing filtration by submodules, consider the natural map
$$
M\longrightarrow\lim_n M/F^nM.
$$
Its kernel is $\bigcap_n F^nM$. The filtration is **separated** if the map is injective, and $M$ is **complete** if it is an isomorphism. In the example the intersection is zero, but $1/3$ is missing from the image.

In a stable category with countable limits, put $X/F^nX=\operatorname{cofib}(F^nX\to X)$. Limits preserve fiber sequences, giving a fiber sequence
$$
\lim_n F^nX\longrightarrow X\longrightarrow\lim_n X/F^nX.
$$
Thus the filtration is complete, meaning the right-hand map is an equivalence, precisely when $\lim_n F^nX\simeq0$.

## Connections

**Principal symbol.** Filter differential operators on $\mathbb Q[x]$ by order and let $\xi$ be the class of $\partial_x$ in the [[associated-graded-algebra|associated graded algebra]]. The operators $x\partial_x^2+\partial_x$ and $x\partial_x^2$ have the same principal symbol $x\xi^2$ since they differ by an operator of order one.

**Spectral sequences.** A finite decreasing filtration of a complex $K$ by subcomplexes, starting at $K$ and ending at $0$, gives a spectral sequence converging to its cohomology. The last page gives the graded pieces for the induced filtration.
$$
E_0^{p,q}=\operatorname{gr}^p K^{p+q},\qquad
E_\infty^{p,q}\cong\operatorname{gr}^p H^{p+q}(K).
$$

**Slice filtration.** Let $\iota^j$ denote the inclusion of $j$-effective motivic spectra and $r^j$ its right adjoint. The counits give maps $f_jE=\iota^jr^jE\to E$. Since every $(j+1)$-effective spectrum is $j$-effective, the adjunction factors $f_{j+1}E\to E$ through $f_jE$. These maps give the [[slice-filtration|slice filtration]] of a motivic spectrum $E$. Its $j$-th slice is
$$
s^j(E)=\operatorname{cofib}(f_{j+1}E\to f_jE).
$$

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[row sep=1.65em,column sep=1.8em]
F_nA \ar[r,hook] \ar[dr,hook] & F_{n+1}A \ar[d,hook] & F^{n+1}A \ar[r,hook] \ar[dr,hook] & F^nA \ar[d,hook]\\
& A && A
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[row sep=2.1em,column sep=2em]
F_{n-1}X \ar[r] \ar[d,"{u_{n-1}}","{\sim}"'] & F_nX \ar[r] \ar[d,"{u_n}"] & \operatorname{gr}_n X \ar[d,"{\operatorname{gr}_n(u)}","{\sim}"']\\
F_{n-1}Y \ar[r] & F_nY \ar[r] & \operatorname{gr}_n Y
\end{tikzcd}
```
