+++
order = 20
catalog_order = 53
related = ["valuation-ring", "cycle", "weil-divisor", "valuative-criterion", "codimension", "function-field"]
keywords = ["DVR", "一致化子", "素元", "uniformizer", "剩余同态"]
tags = ["GHXQ", "GDES"]
glossary = ["I:discrete valuation ring (DVR)"]

[[references]]
author = "The Stacks Project Authors"
title = "Discrete valuation rings"
url = "https://stacks.math.columbia.edu/tag/00PD"
lang = "en"
locators = [{ locator = "Lemma 10.119.7 (Tag 00PD)" }]

[[references]]
author = "The Stacks Project Authors"
title = "Noetherian valuative criterion"
url = "https://stacks.math.columbia.edu/tag/0CM1"
lang = "en"
locators = [{ locator = "§32.15 (Tag 0CM1)" }]

[[references]]
author = "Fabien Morel"
title = "A¹-Algebraic Topology over a Field"
url = "https://www.math.lmu.de/~morel/Prepublications/A1TopologyLNM.pdf"
lang = "en"
locators = [{ page = 71, locator = "Remarks 2.20–2.21" }]
+++

# 离散赋值环

设 $k$ 是域。要判断有理函数 $f\in k(t)^\times$ 在原点是否正则，只须数一数分子和分母各有多少个因子 $t$。把这些因子都提出来，就有
$$
f=t^n\frac{a(t)}{b(t)},\qquad n\in\mathbb Z,\quad a(0)b(0)\ne0.
$$
这里 $n$ 是分子中因子 $t$ 的个数减去分母中的个数，称为 $f$ 在原点的**阶**。余下的 $a/b$ 和它的倒数在原点都正则。当 $n>0$ 时，$f$ 在原点有 $n$ 阶零点。当 $n<0$ 时，它有 $-n$ 阶极点。若 $n=0$，则 $f$ 是局部环 $k[t]_{(t)}$ 中的单位。

可见，$f$ 在原点正则当且仅当它的阶非负。$f$ 和 $f^{-1}$ 的阶数互为相反数，所以至少有一个属于 $k[t]_{(t)}$。这就说明 $k[t]_{(t)}$ 是[[valuation-ring|赋值环]]。

这里最小的正阶是 $1$，由 $t$ 取得。在每个非零理想中取一个阶数最小的元素，它就整除理想中的所有元素，因而生成这个理想。特别地，$t$ 生成极大理想。在任意**离散赋值环**中，极大理想的生成元都起着与 $t$ 相同的作用。

## 定义

设 $R$ 是赋值环。若 $R$ 是 [[noetherian|Noether 环]]且不是域，则称 $R$ 为**离散赋值环**（DVR）。其极大理想的生成元称为**一致化子**（uniformizer），也叫**素元**。

## 等价刻画

**局部主理想整环.** 整环 $R$ 是离散赋值环，当且仅当它是不为域的局部主理想整环。

**证明.** 赋值环中任意两个非零元都可以比较整除性。因此，在非零理想的有限个生成元中，总能选出一个整除其余各个的。由 Noether 性，每个理想都有限生成，从而都是主理想。

反过来，设 $R$ 是局部主理想整环，极大理想 $\mathfrak m=(\pi)\ne0$。主理想整环中有唯一分解，而这里每个素元生成的理想都是极大理想，因此每个素元都与 $\pi$ 相伴。于是每个非零元都唯一写成单位乘以 $\pi$ 的非负整数次幂。比较指数就能比较整除性，故 $R$ 是赋值环。

**离散赋值.** 固定一致化子 $\pi$。把分子、分母分别作上述分解，分式域 $K$ 中的每个非零元就唯一地写成 $u\pi^n$，其中 $u\in R^\times$，$n\in\mathbb Z$。取出指数便得到映射
$$
v\colon K^\times\twoheadrightarrow\mathbb Z,\qquad
v(u\pi^n)=n\quad (u\in R^\times).
$$
约定 $v(0)=+\infty$。换一个一致化子只会改变单位因子，指数不变。两个分式相乘，指数相加。把两个分式相加时，先提出较低次的幂。设 $a=u\pi^m$、$b=w\pi^n$，其中 $u,w$ 都是单位，$m\le n$。则
$$
a+b=\pi^m(u+w\pi^{n-m}).
$$
当 $m<n$ 时，括号内仍是单位，故 $v(a+b)=m$。当 $m=n$ 时，$v(a+b)>m$ 当且仅当 $u$ 和 $w$ 在剩余域中的像相加为零。

这样得到的 $v$ 是规范化离散赋值，即 $v$ 在 $K^\times$ 上取遍整数，并且满足
$$
\begin{aligned}
v(xy)&=v(x)+v(y),\\
v(x+y)&\ge\min\{v(x),v(y)\}.
\end{aligned}
$$

![数轴上负值对应环外的分式，零值对应单位，正值对应极大理想中的非零元。](#fig-1)
*图中只画非零元的赋值。对 $r\ge0$，从整数 $r$ 往右看，所有满足 $v(x)\ge r$ 的元素恰好组成 $\mathfrak m^r=(\pi^r)$。*

反过来，若域 $K$ 上给定了这样的赋值 $v$，就可以按图中的条件定义
$$
R=\{x\in K\mid v(x)\ge0\},\qquad
\mathfrak m=\{x\in K\mid v(x)>0\}.
$$
对任意 $x\in K^\times$，$v(x^{-1})=-v(x)$，所以 $R$ 是赋值环。其中赋值为零的元素恰好是单位，故 $\mathfrak m$ 是极大理想。又因为 $v$ 取遍整数，$\mathfrak m\ne0$。

在非零理想 $I$ 中取赋值最小的元素 $x$。对每个非零元 $y\in I$，都有 $v(y/x)=v(y)-v(x)\ge0$，所以 $x\mid y$。因此 $I=(x)$，$R$ 是离散赋值环。它的一致化子正是赋值为 $1$ 的元素。

**一维局部环.** 对局部整环 $R$，下列条件也各自等价于 $R$ 是离散赋值环。第二条怎样推出极大理想是主理想，见补充中的证明。

1. $R$ 是一维[[regular-local-ring|正则局部环]]。
2. $R$ 是一维 Noether [[integrally-closed-domain|整闭整环]]。
3. $R$ 是恰有一个非零素理想的 Dedekind 整环。

## 例子

**零点与极点.** 在开头的局部环 $k[t]_{(t)}$ 中，$1+t$ 和 $1-t$ 都是单位。因此
$$
f=\frac{t^3(1+t)}{1-t},\qquad v(f)=3,\qquad v(f^{-1})=-3.
$$
$f$ 在原点有三阶零点，$f^{-1}$ 在原点有三阶极点。

**素因子的次数.** 在 $\mathbb Z_{(p)}$ 和它的完备化 $\mathbb Z_p$ 中，素数 $p$ 都是一致化子。同一个有理数在不同素数处的赋值可以一正一负。例如
$$
\frac{36}{35}=\frac{2^2\cdot3^2}{5\cdot7},\qquad v_3(36/35)=2,\qquad v_5(36/35)=-1.
$$

**尖点.** 一维 Noether 局部整环 $k[t^2,t^3]_{(t^2,t^3)}$ 的分式域含有 $t=t^3/t^2$。它满足首一方程 $T^2-t^2=0$，却不属于这个环。事实上，把 $t$ 乘以常数项非零的分母，所得多项式仍有非零的一次项。而 $k[t^2,t^3]$ 中的多项式都没有一次项。因此这个局部环不整闭，也就不是离散赋值环。

**没有最小正值的赋值环.** 取相容的各次根，令
$$
B=\bigcup_{n\ge1} k[[t^{1/n}]].
$$
给定 $a,b\in B\setminus\{0\}$，取一个正整数 $N$，使 $a,b$ 都属于 $k[[t^{1/N}]]$。例如，若 $a$ 用 $t^{1/m}$ 展开，$b$ 用 $t^{1/n}$ 展开，就取 $N=mn$。在同一个幂级数环里，二者中必有一个整除另一个，故 $B$ 是赋值环。

以最低次项的指数为赋值，$B$ 的值群为 $\mathbb Q$。从极大理想里任取有限多个非零元，设其中最小的赋值为 $q$。它们生成的理想中，每个元素的赋值都至少为 $q$，因而不含 $t^{q/2}$。所以极大理想不可能有限生成，$B$ 也就不是 Noether 环。

## 性质

**极大理想的幂.** 在离散赋值环中，若非零理想 $I$ 中最小的赋值是 $r$，则 $I=(\pi^r)=\mathfrak m^r$。每个非零元的赋值都是有限的，故
$$
R\supsetneq\mathfrak m\supsetneq\mathfrak m^2\supsetneq\cdots,\qquad
\bigcap_{r\ge0}\mathfrak m^r=(0).
$$
相邻两项的商是[[residue-field|剩余域]]上的一维向量空间，$\pi^r$ 的类给出 $\mathfrak m^r/\mathfrak m^{r+1}$ 的一组基。

**泛点与闭点.** 在这些非零理想中，只有 $\mathfrak m$ 是素理想。因此 $\operatorname{Spec}R$ 的底空间只有泛点 $(0)$ 和闭点 $\mathfrak m$。前者构成[[principal-open|主开集]] $D(\pi)$，后者带上既约结构就得到闭子概形 $V(\pi)$。具体地，
$$
D(\pi)=\operatorname{Spec}K,\qquad V(\pi)=\operatorname{Spec}(R/\mathfrak m).
$$
这两个子概形包含了底空间的所有点。若看任意测试环 $B$ 上的点，情形就不同了。对环同态 $\varphi\colon R\to B$，有
$$
\begin{aligned}
\varphi\in D(\pi)(B)&\iff \varphi(\pi)\in B^\times,\\
\varphi\in V(\pi)(B)&\iff \varphi(\pi)=0.
\end{aligned}
$$
例如，$\operatorname{id}_R$ 给出 $\operatorname{Spec}R$ 的一个 $R$-点。由于 $\pi$ 非零且不可逆，这个点既不属于 $D(\pi)(R)$，也不属于 $V(\pi)(R)$。

## 关联

**主 Weil 除子.** 二维正则局部环 $k[x,y]_{(x,y)}$ 不是赋值环，因为 $x/y$ 和 $y/x$ 都不在环里。若要知道有理函数沿一条不可约曲线的阶数，就在那条曲线对应的高度一素理想处局部化。例如沿曲线 $x=0$ 考察 $x/y$ 时，$y$ 在局部化后可逆，$x$ 则是一致化子，故 $x/y$ 的阶为 $1$。

一般地，Noether 正规整概形 $X$ 在每个[[codimension|余维数]]为 $1$ 的点 $\xi$ 处的局部环都是一维 Noether 整闭局部整环。记相应的赋值为 $v_\xi$，则非零有理函数 $g$ 的主 [[weil-divisor|Weil 除子]]为
$$
\operatorname{div}(g)=\sum_{\operatorname{codim}_X\xi=1}v_\xi(g)[\overline{\{\xi\}}].
$$

**赋值判别法.** 设 $f\colon X\to S$ 是有限型且拟分离的态射。给定赋值环 $R$ 及其分式域 $K$，考虑下图中实线所成的交换方块。定义在泛点上的态射 $u$ 能否在 $S$ 上延拓到整个 $\operatorname{Spec}R$？

![左边是泛点的包含，虚线从 Spec R 指向 X，表示要找的延拓。](#fig-2)
*虚线要同时满足 $\widetilde u\circ j=u$ 和 $f\circ\widetilde u=a$。*

由[[valuative-criterion|赋值判别法]]，$f$ 分离当且仅当在所有这样的方块中，延拓至多有一个。$f$ 紧合当且仅当每次都恰有一个延拓。若 $S$ 局部 Noether，只需检验离散赋值环。

**Milnor–Witt $K$ 理论的剩余同态.** 一个元素的阶与一致化子的选择无关。在计算母题球谱的同伦层时，我们还会遇到一个依赖于这种选择的同态。设 $v$ 是域 $K$ 上的规范化离散赋值，剩余域为 $\kappa(v)$。选定一致化子 $\pi$ 后，Milnor–Witt $K$ 理论有剩余同态
$$
\partial_v^\pi\colon K_n^{\mathrm{MW}}(K)\longrightarrow
K_{n-1}^{\mathrm{MW}}(\kappa(v)).
$$
取单位 $u$，记 $\bar u$ 为它的剩余类。用 $\pi$ 和 $u\pi$ 分别计算同一个一次符号的像，得
$$
\partial_v^\pi([u\pi])=\langle\bar u\rangle,\qquad \partial_v^{u\pi}([u\pi])=1.
$$
这里 $\langle\bar u\rangle$ 是一维对称双线性型的类。例如在 $\mathbb R[t]_{(t)}$ 中取 $\pi=t$、$u=-1$，用 $t$ 和 $-t$ 计算同一符号 $[-t]$ 的剩余，所得两个型的符号差分别为 $-1$ 和 $1$，故它们在 $\mathrm{GW}(\mathbb R)$ 中的类不同。

## 补充

### 一维 Noether 整闭局部整环为何必定是离散赋值环？

设 $(A,\mathfrak m)$ 为这样的局部整环，分式域为 $K$。如果 $\mathfrak m=(\pi)$，乘以 $t=1/\pi$ 就会把 $\mathfrak m$ 变成 $A$。先把要求放宽，找一个 $t\notin A$ 使 $t\mathfrak m\subseteq A$。

**构造分式.** 任取非零元 $x\in\mathfrak m$。$A$ 是一维局部整环，故 $A/(x)$ 的唯一素理想 $\mathfrak m/(x)$ 就是幂零根。它有限生成，因此某个幂为零。取使 $\mathfrak m^n\subseteq xA$ 的最小正整数 $n$，再取 $y\in\mathfrak m^{n-1}\setminus xA$，则
$$
t=\frac{y}{x}\notin A,\qquad t\mathfrak m\subseteq A.
$$

**极大理想的生成元.** 如果 $t\mathfrak m$ 是真理想，它就包含在 $\mathfrak m$ 中。把 $\mathfrak m$ 的一组有限生成元排成列向量 $e$，就有 $te=Ce$，其中 $C$ 是 $A$ 上的方阵。由于 $e\ne0$，在 $K$ 中有
$$
\det(tI-C)=0.
$$
这就给出了 $t$ 满足的首一方程。由整闭性，$t\in A$，矛盾。因此 $t\mathfrak m=A$。取 $\pi\in\mathfrak m$ 使 $t\pi=1$，则对任意 $z\in\mathfrak m$ 都有 $z=(tz)\pi\in\pi A$，从而 $\mathfrak m=\pi A$。

**非零元的分解.** 取 $I=\bigcap_{r\ge1}\pi^r A$。若 $w=\pi w'\in I$，从 $w\in\pi^{r+1}A$ 消去 $\pi$ 得 $w'\in\pi^r A$，对每个 $r$ 都成立。因此 $I=\pi I$。理想 $I$ 有限生成，由 [[nakayama-lemma|Nakayama 引理]]得 $I=0$。

所以每个非零元只能被 $\pi$ 整除有限次，除到最后留下一个单位。每个非零理想都由其中指数最小的元素生成，这就证明了 $A$ 是离散赋值环。

**尖点处的区别.** 在 $A=k[s^2,s^3]_{(s^2,s^3)}$ 中，取 $x=s^2$、$y=s^3$，所得的 $t=s$ 正是一个不属于 $A$ 的整元。此时 $t\mathfrak m=(s^3,s^4)\subseteq\mathfrak m$。若 $\mathfrak m$ 是主理想，消去它的生成元就会得到 $t\in A$，矛盾。

# discrete valuation ring (DVR)

Let $k$ be a field. To tell whether a rational function $f\in k(t)^\times$ is regular at the origin, count the factors of $t$ in the numerator and denominator. Factoring them out gives
$$
f=t^n\frac{a(t)}{b(t)},\qquad n\in\mathbb Z,\quad a(0)b(0)\ne0.
$$
The number of factors of $t$ in the numerator minus the number in the denominator is the **order** $n$ of $f$ at the origin. Both $a/b$ and its reciprocal are regular there. If $n>0$, $f$ has a zero of order $n$. If $n<0$, it has a pole of order $-n$. If $n=0$, it is a unit in the local ring $k[t]_{(t)}$.

Thus a nonzero rational function lies in $k[t]_{(t)}$ precisely when its order is nonnegative. The orders of $f$ and $f^{-1}$ are negatives of each other, so at least one of them lies in this ring. This makes $k[t]_{(t)}$ a [[valuation-ring|valuation ring]].

The least positive order is $1$, attained by $t$. In any nonzero ideal, an element of least order divides every element of the ideal and hence generates it. In particular, $t$ generates the maximal ideal. In any **discrete valuation ring**, a generator of the maximal ideal plays the role of $t$.

## Definition

A **discrete valuation ring** (DVR) is a [[noetherian|Noetherian]] valuation ring that is not a field. A generator of its maximal ideal is called a **uniformizer**.

## Equivalent characterizations

**Local principal ideal domains.** A domain $R$ is a DVR if and only if it is a local principal ideal domain other than a field.

**Proof.** In a valuation ring any two nonzero elements are comparable under divisibility. Among finitely many generators of a nonzero ideal we can therefore choose one that divides all the others. The Noetherian hypothesis makes every ideal finitely generated, hence principal.

Conversely, suppose $R$ is a local principal ideal domain with maximal ideal $\mathfrak m=(\pi)\ne0$. In a principal ideal domain every prime element generates a maximal ideal. Here all prime elements are therefore associates of $\pi$. By unique factorization every nonzero element is uniquely a unit times a nonnegative power of $\pi$. Comparing exponents gives comparability under divisibility, so $R$ is a valuation ring.

**Discrete valuations.** Fix a uniformizer $\pi$. Factoring the numerator and denominator as above gives a unique expression $u\pi^n$ for each nonzero element of the fraction field $K$, with $u\in R^\times$ and $n\in\mathbb Z$. Taking the exponent gives a map
$$
v\colon K^\times\twoheadrightarrow\mathbb Z,\qquad
v(u\pi^n)=n\quad (u\in R^\times).
$$
Set $v(0)=+\infty$. A different uniformizer changes only the unit factor. When we multiply two fractions, their exponents add. To study their sum, factor out the smaller power of $\pi$. Write $a=u\pi^m$ and $b=w\pi^n$ with $u,w$ units and $m\le n$. Then
$$
a+b=\pi^m(u+w\pi^{n-m}).
$$
If $m<n$, the term in parentheses is a unit, so $v(a+b)=m$. If $m=n$, then $v(a+b)>m$ precisely when the residues of $u$ and $w$ sum to zero.

Thus $v$ is a normalized discrete valuation. It takes every integer value on $K^\times$ and satisfies
$$
\begin{aligned}
v(xy)&=v(x)+v(y),\\
v(x+y)&\ge\min\{v(x),v(y)\}.
\end{aligned}
$$

![Negative values correspond to fractions outside the ring, zero to units and positive values to nonzero elements of the maximal ideal.](#fig-1)
*The axis shows values of nonzero elements. For $r\ge0$, the condition $v(x)\ge r$ cuts out the ideal $\mathfrak m^r=(\pi^r)$.*

Conversely, given such a valuation on a field $K$, use the two regions in the diagram to define
$$
R=\{x\in K\mid v(x)\ge0\},\qquad
\mathfrak m=\{x\in K\mid v(x)>0\}.
$$
For $x\in K^\times$, we have $v(x^{-1})=-v(x)$, so $R$ is a valuation ring. Its units are precisely the elements of value zero, so $\mathfrak m$ is its maximal ideal. Surjectivity gives an element of value $1$, so $\mathfrak m\ne0$.

In a nonzero ideal $I$, choose an element $x$ of least value. For every nonzero $y\in I$ we have $v(y/x)=v(y)-v(x)\ge0$, so $x$ divides $y$. Thus $I=(x)$. It follows that $R$ is a DVR, and its uniformizers are exactly the elements of value $1$.

**One-dimensional local rings.** For a local domain $R$ each condition below also characterizes DVRs. The supplement shows how the second condition forces the maximal ideal to be principal.

1. $R$ is a one-dimensional [[regular-local-ring|regular local ring]].
2. $R$ is a one-dimensional Noetherian [[integrally-closed-domain|integrally closed domain]].
3. $R$ is a Dedekind domain with exactly one nonzero prime ideal.

## Examples

**Zeros and poles.** In the local ring $k[t]_{(t)}$ of the opening example, $1+t$ and $1-t$ are units. Thus
$$
f=\frac{t^3(1+t)}{1-t},\qquad v(f)=3,\qquad v(f^{-1})=-3.
$$
The function $f$ has a triple zero at the origin and $f^{-1}$ a triple pole.

**Prime factors.** A prime $p$ is a uniformizer in both $\mathbb Z_{(p)}$ and its completion $\mathbb Z_p$. A rational number can have positive value at one prime and negative value at another. For instance,
$$
\frac{36}{35}=\frac{2^2\cdot3^2}{5\cdot7},\qquad v_3(36/35)=2,\qquad v_5(36/35)=-1.
$$

**A cusp.** The fraction field of the one-dimensional Noetherian local domain $k[t^2,t^3]_{(t^2,t^3)}$ contains $t=t^3/t^2$. It satisfies the monic equation $T^2-t^2=0$ but lies outside the ring. Multiplying $t$ by any denominator with nonzero constant term still leaves a nonzero linear term. No element of $k[t^2,t^3]$ has such a term. Hence the local ring is not integrally closed and cannot be a DVR.

**A valuation ring without a least positive value.** Choose compatible roots of $t$ and put
$$
B=\bigcup_{n\ge1} k[[t^{1/n}]].
$$
Suppose $a$ is a nonzero series in $t^{1/m}$ and $b$ a nonzero series in $t^{1/n}$. Both lie in $k[[t^{1/(mn)}]]$, where one divides the other. Thus $B$ is a valuation ring.

The lowest exponent defines a valuation with value group $\mathbb Q$. Given finitely many nonzero elements of the maximal ideal, let $q$ be the smallest of their values. Every element of the ideal they generate has value at least $q$, so this ideal misses $t^{q/2}$. The maximal ideal is therefore not finitely generated, and $B$ is not Noetherian.

## Properties

**Powers of the maximal ideal.** If $r$ is the least value in a nonzero ideal $I$ of a DVR, then $I=(\pi^r)=\mathfrak m^r$. Every nonzero element has finite value, so
$$
R\supsetneq\mathfrak m\supsetneq\mathfrak m^2\supsetneq\cdots,\qquad
\bigcap_{r\ge0}\mathfrak m^r=(0).
$$
Successive quotients are one-dimensional over the [[residue-field|residue field]]. The class of $\pi^r$ is a basis of $\mathfrak m^r/\mathfrak m^{r+1}$.

**The generic and closed points.** Of these nonzero ideals only $\mathfrak m$ is prime. Hence the underlying space of $\operatorname{Spec}R$ consists of the generic point $(0)$ and the closed point $\mathfrak m$. The generic point forms the [[principal-open|principal open]] $D(\pi)$, and the closed point with its reduced structure gives the closed subscheme $V(\pi)$. In fact,
$$
D(\pi)=\operatorname{Spec}K,\qquad V(\pi)=\operatorname{Spec}(R/\mathfrak m).
$$
These two subschemes account for every point of the underlying space. The picture changes when we consider points over a test ring $B$. For a ring map $\varphi\colon R\to B$ we have
$$
\begin{aligned}
\varphi\in D(\pi)(B)&\iff \varphi(\pi)\in B^\times,\\
\varphi\in V(\pi)(B)&\iff \varphi(\pi)=0.
\end{aligned}
$$
For instance, $\operatorname{id}_R$ gives an $R$-point of $\operatorname{Spec}R$. Since $\pi$ is neither zero nor a unit, this point belongs to neither $D(\pi)(R)$ nor $V(\pi)(R)$.

## Connections

**Principal Weil divisors.** The two-dimensional regular local ring $k[x,y]_{(x,y)}$ is not a valuation ring since it contains neither $x/y$ nor $y/x$. To measure the order of a rational function along an irreducible curve, localize at the corresponding height-one prime. For instance, along the curve $x=0$, the element $y$ becomes a unit and $x$ a uniformizer, so $x/y$ has order $1$.

More generally, on a Noetherian normal integral scheme $X$, the local ring at each [[codimension|codimension-one]] point $\xi$ is a one-dimensional Noetherian integrally closed local domain. Writing $v_\xi$ for its valuation, we obtain the principal [[weil-divisor|Weil divisor]] of a nonzero rational function $g$,
$$
\operatorname{div}(g)=\sum_{\operatorname{codim}_X\xi=1}v_\xi(g)[\overline{\{\xi\}}].
$$

**Valuative criteria.** Let $f\colon X\to S$ be of finite type and quasi-separated. For a valuation ring $R$ with fraction field $K$, suppose the solid square below commutes. Does the map $u$ on the generic point extend over $S$ to all of $\operatorname{Spec}R$?

![The generic point is included on the left. The dashed arrow goes from Spec R to X and denotes the desired extension.](#fig-2)
*The dashed arrow must satisfy both $\widetilde u\circ j=u$ and $f\circ\widetilde u=a$.*

By the [[valuative-criterion|valuative criteria]], $f$ is separated if and only if there is at most one extension in every such square. It is proper if and only if there is exactly one in each case. If $S$ is locally Noetherian, it suffices to test DVRs.

**Residue homomorphisms in Milnor–Witt $K$-theory.** The order of an element is independent of the choice of uniformizer. In computing the homotopy sheaves of the motivic sphere spectrum, we also encounter a homomorphism that can depend on this choice. Let $v$ be a normalized discrete valuation on a field $K$ with residue field $\kappa(v)$. A choice of uniformizer $\pi$ gives a residue homomorphism in Milnor–Witt $K$-theory
$$
\partial_v^\pi\colon K_n^{\mathrm{MW}}(K)\longrightarrow
K_{n-1}^{\mathrm{MW}}(\kappa(v)).
$$
For instance, let $u$ be a unit with residue $\bar u$. Evaluating on the same degree-one symbol using $\pi$ and $u\pi$ gives
$$
\partial_v^\pi([u\pi])=\langle\bar u\rangle,\qquad \partial_v^{u\pi}([u\pi])=1.
$$
Here $\langle\bar u\rangle$ denotes the class of a one-dimensional symmetric bilinear form. For instance, take $\pi=t$ and $u=-1$ in $\mathbb R[t]_{(t)}$. The residues of $[-t]$ computed with $t$ and $-t$ are represented by forms of signatures $-1$ and $1$, respectively. Their classes in $\mathrm{GW}(\mathbb R)$ are therefore distinct.

## Supplements

### Why is every one-dimensional Noetherian integrally closed local domain a DVR?

Let $(A,\mathfrak m)$ be such a local domain with fraction field $K$. If $\mathfrak m=(\pi)$, multiplying by $t=1/\pi$ sends $\mathfrak m$ onto $A$. Let us first look for a fraction $t\notin A$ with the weaker property $t\mathfrak m\subseteq A$.

**Constructing the fraction.** Take $0\ne x\in\mathfrak m$. Since $A$ is a one-dimensional local domain, the sole prime $\mathfrak m/(x)$ of $A/(x)$ is its nilradical. Being finitely generated, this ideal is nilpotent. Take the least $n\ge1$ with $\mathfrak m^n\subseteq xA$ and choose $y\in\mathfrak m^{n-1}\setminus xA$. Then
$$
t=\frac{y}{x}\notin A,\qquad t\mathfrak m\subseteq A.
$$

**A generator of the maximal ideal.** If $t\mathfrak m$ were a proper ideal, it would lie in $\mathfrak m$. Arrange a finite set of generators of $\mathfrak m$ in a column $e$. Then $te=Ce$ for some square matrix $C$ over $A$. Since $e\ne0$, we would have
$$
\det(tI-C)=0.
$$
This monic equation would make $t$ integral over $A$, contradicting $t\notin A$ because $A$ is integrally closed. Thus $t\mathfrak m=A$. Take $\pi\in\mathfrak m$ with $t\pi=1$. Every $z\in\mathfrak m$ satisfies $z=(tz)\pi\in\pi A$, so $\mathfrak m=\pi A$.

**Factoring nonzero elements.** Put $I=\bigcap_{r\ge1}\pi^r A$. If $w=\pi w'\in I$, cancelling $\pi$ in $w\in\pi^{r+1}A$ gives $w'\in\pi^r A$ for every $r$. Thus $I=\pi I$. Since $I$ is finitely generated, [[nakayama-lemma|Nakayama’s lemma]] gives $I=0$.

Thus each nonzero element is divisible by only finitely many powers of $\pi$, and removing the largest such power leaves a unit. Each nonzero ideal is generated by an element of least exponent, proving that $A$ is a DVR.

**What fails at a cusp.** In $A=k[s^2,s^3]_{(s^2,s^3)}$, taking $x=s^2$ and $y=s^3$ gives $t=s$, an integral element outside $A$. Now $t\mathfrak m=(s^3,s^4)\subseteq\mathfrak m$. If $\mathfrak m$ were principal, cancelling its generator would give $t\in A$, a contradiction.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[x=0.89cm,y=0.94cm,>=Latex]
\fill[teal!7,rounded corners=2pt] (-0.44,-0.62) rectangle (3.54,1.54);
\draw[teal!70!black,rounded corners=2pt] (-0.44,-0.62) rectangle (3.54,1.54);
\draw[teal!70!black,dashed,rounded corners=2pt] (0.55,-0.50) rectangle (3.38,0.93);
\draw[->,thick] (-2.50,0) -- (3.92,0) node[right] {$\mathbb Z$};
\foreach \p in {-2,-1} {\fill[red!64!black] (\p,0) circle(1.9pt) node[below=1pt] {$\p$};}
\foreach \p in {0,1,2,3} {\fill[teal!70!black] (\p,0) circle(1.9pt) node[below=1pt] {$\p$};}
\node[red!64!black] at (-1.55,.54) {$x\notin R$};
\node[teal!70!black] at (0,.54) {$R^\times$};
\node[teal!70!black] at (2,.54) {$\mathfrak m=(\pi)$};
\node[teal!70!black] at (1.55,1.25) {$R\colon v(x)\ge0$};
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzcd}[column sep=3.6em, row sep=2.6em]
\operatorname{Spec} K \arrow[r, "u"] \arrow[d, hook, "j"'] & X \arrow[d, "f"] \\
\operatorname{Spec} R \arrow[r, "a"'] \arrow[ur, dashed, "{\widetilde u}" description] & S
\end{tikzcd}
```
