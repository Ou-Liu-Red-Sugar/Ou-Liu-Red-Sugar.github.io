+++
order = 20
catalog_order = 53
related = ["valuation-ring", "cycle", "weil-divisor", "valuative-criterion", "codimension", "function-field"]
keywords = ["DVR", "一致化子", "素元", "uniformizer", "剩余同态"]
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

在仿射直线上，怎样看出非零有理函数 $f$ 在原点有没有极点？从分子、分母里提出所有的 $t$ 因子，把 $f$ 写成
$$
f=t^n\frac{a(t)}{b(t)},\qquad n\in\mathbb Z,\quad a(0)b(0)\ne0.
$$
余下的因子 $a/b$ 及其倒数在原点都正则，因而 $a/b$ 是局部环 $k[t]_{(t)}$ 中的单位。这样，只看 $n$ 就能知道 $f$ 是否属于这个环。若 $n\ge0$，$f$ 在原点正则。若 $n<0$，它在原点有 $-n$ 阶极点。

这里的 $t$ 生成极大理想。在任意**离散赋值环**中，选定极大理想的生成元后，都可以这样给分式域里的非零元定出一个整数阶数。

## 定义

不为域的 Noether [[valuation-ring|赋值环]]称为**离散赋值环**（DVR）。其极大理想的生成元称为**一致化子**（uniformizer），也叫**素元**。

## 等价刻画

**局部主理想整环.** 整环 $R$ 是离散赋值环，当且仅当它是不为域的局部主理想整环。

**证明.** 赋值环中任意两个非零元都可以比较整除性。因此，在非零理想的有限个生成元中，总能选出一个整除其余各个的。由 Noether 性，每个理想都有限生成，从而都是主理想。

反过来，设 $R$ 是局部主理想整环，极大理想 $\mathfrak m=(\pi)\ne0$。主理想整环中有唯一分解，而这里每个素元生成的理想都是极大理想，因此每个素元都与 $\pi$ 相伴。于是每个非零元都唯一写成单位乘以 $\pi$ 的非负整数次幂。比较指数就能比较整除性，故 $R$ 是赋值环。

**离散赋值.** 把分子、分母的指数相减，就得到分式域 $K$ 上的规范化离散赋值
$$
v\colon K^\times\twoheadrightarrow\mathbb Z,\qquad
v(u\pi^n)=n\quad (u\in R^\times).
$$
换一个一致化子，只差一个单位因子，指数不变。约定 $v(0)=+\infty$。

![数轴上负值对应环外的分式，零值对应单位，正值对应极大理想中的非零元。](#fig-1)
*图中只画非零元的赋值。对 $r\ge0$，从整数 $r$ 往右看，所有满足 $v(x)\ge r$ 的元素恰好组成 $\mathfrak m^r=(\pi^r)$。*

反过来，设 $K$ 是域，满射 $v\colon K^\times\to\mathbb Z$ 满足
$$
v(xy)=v(x)+v(y),\qquad v(x+y)\ge\min\{v(x),v(y)\},
$$
其中仍约定 $v(0)=+\infty$。则
$$
R=\{x\in K\mid v(x)\ge0\},\qquad
\mathfrak m=\{x\in K\mid v(x)>0\}
$$
分别是离散赋值环和它的极大理想。事实上，$x$ 与 $x^{-1}$ 的赋值互为相反数，故 $R$ 为赋值环。每个非零理想中都有赋值最小的非零元，它整除该理想中的每个元素。因此所有理想都是主理想，赋值为 $1$ 的元素就是一致化子。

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

**尖点.** 一维 Noether 局部整环 $k[t^2,t^3]_{(t^2,t^3)}$ 的分式域含有 $t=t^3/t^2$。它满足首一方程 $T^2-t^2=0$，却不属于这个环。事实上，把 $t$ 乘以常数项非零的分母，所得多项式仍有非零的一次项。因此该环不整闭。

**没有最小正值的赋值环.** 取相容的各次根，令
$$
B=\bigcup_{n\ge1} k[[t^{1/n}]].
$$
任取非零分式 $a/b$，取两个根指数的公倍数 $N$，便可在同一个环 $k[[t^{1/N}]]$ 中比较 $a,b$ 的整除性。因此 $a/b$ 与 $b/a$ 至少有一个属于 $B$。

以最低次项的指数为赋值，$B$ 的值群为 $\mathbb Q$。极大理想中任取有限多个非零元，都能找到赋值更小的正次数单项式。这个单项式不在它们生成的理想中，故 $B$ 不是 Noether 环。

## 性质

**理想的幂.** 在离散赋值环中，每个非零理想都由赋值最小的元素生成，所以全部非零理想排成一条链
$$
R\supsetneq\mathfrak m\supsetneq\mathfrak m^2\supsetneq\cdots,\qquad
\bigcap_{r\ge0}\mathfrak m^r=(0).
$$
相邻两项的商是[[residue-field|剩余域]]上的一维向量空间，$\pi^r$ 的类给出 $\mathfrak m^r/\mathfrak m^{r+1}$ 的一组基。

**和的赋值.** 若 $a=u\pi^m$，$b=w\pi^n$，其中 $u,w$ 是单位且 $m\le n$，则
$$
a+b=\pi^m(u+w\pi^{n-m}).
$$
当 $m<n$ 时，括号内仍是单位，故 $v(a+b)=m$。当 $m=n$ 时，$v(a+b)>m$ 当且仅当 $u$ 和 $w$ 在剩余域中的像相加为零。

**泛点与闭点.** $\operatorname{Spec}R$ 的底空间只有泛点 $(0)$ 和闭点 $\mathfrak m$。对应的开子概形和闭子概形分别是
$$
D(\pi)=\operatorname{Spec}K,\qquad V(\pi)=\operatorname{Spec}(R/\mathfrak m).
$$
对任意测试环 $B$，环同态 $\varphi\colon R\to B$ 给出的点落在[[principal-open|主开集]] $D(\pi)$ 中，当且仅当 $\varphi(\pi)$ 可逆。它经由 $V(\pi)$ 分解，当且仅当 $\varphi(\pi)=0$。例如取 $\varphi=\operatorname{id}_R$，两个条件都不满足。

## 关联

**主 Weil 除子.** 二维正则局部环 $k[x,y]_{(x,y)}$ 不是赋值环，因为 $x/y$ 和 $y/x$ 都不在环里。若要知道有理函数沿一条不可约曲线的阶数，就在那条曲线对应的高度一素理想处局部化。

一般地，Noether 正规整概形 $X$ 在每个[[codimension|余维数]]为 $1$ 的点 $\xi$ 处的局部环都是一维 Noether 整闭局部整环。记相应的赋值为 $v_\xi$，则非零有理函数 $g$ 的主 [[weil-divisor|Weil 除子]]为
$$
\operatorname{div}(g)=\sum_{\operatorname{codim}_X\xi=1}v_\xi(g)[\overline{\{\xi\}}].
$$

**赋值判别法.** 设 $f\colon X\to S$ 是有限型且拟分离的态射。给定赋值环 $R$ 及其分式域 $K$，考虑下图中实线所成的交换方块。定义在泛点上的态射 $u$ 能否在 $S$ 上延拓到整个 $\operatorname{Spec}R$？

![左边是泛点的包含，虚线从 Spec R 指向 X，表示要找的延拓。](#fig-2)
*虚线要同时满足 $\widetilde u\circ j=u$ 和 $f\circ\widetilde u=a$。*

由[[valuative-criterion|赋值判别法]]，$f$ 分离当且仅当在所有这样的方块中，延拓至多有一个。$f$ 紧合当且仅当每次都恰有一个延拓。若 $S$ 局部 Noether，只需检验离散赋值环。

**Milnor–Witt $K$ 理论的剩余同态.** 计算球谱的同伦层时会用到 Milnor–Witt $K$ 理论。设 $v$ 是 $K$ 上的离散赋值，剩余域为 $\kappa(v)$。选定一致化子 $\pi$ 后，有剩余同态
$$
\partial_v^\pi\colon K_n^{\mathrm{MW}}(K)\longrightarrow
K_{n-1}^{\mathrm{MW}}(\kappa(v)).
$$
改变一致化子不会改变 $v$，却可能改变这个不带扭转的同态。取单位 $u$，记 $\bar u$ 为它的剩余类。用 $\pi$ 和 $u\pi$ 分别计算同一个一次符号的像，得
$$
\partial_v^\pi([u\pi])=\langle\bar u\rangle,\qquad \partial_v^{u\pi}([u\pi])=1.
$$
这里 $\langle\bar u\rangle$ 是一维对称双线性型的类，未必等于 $1$。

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

How can we tell whether a nonzero rational function $f$ on the affine line has a pole at the origin? Extracting all factors of $t$ from the numerator and denominator gives
$$
f=t^n\frac{a(t)}{b(t)},\qquad n\in\mathbb Z,\quad a(0)b(0)\ne0.
$$
Both $a/b$ and its reciprocal are regular at the origin, so $a/b$ is a unit of the local ring $k[t]_{(t)}$. The integer $n$ alone tells us whether $f$ belongs to this ring. If $n\ge0$, then $f$ is regular at the origin. If $n<0$, it has a pole of order $-n$ there.

Here $t$ generates the maximal ideal. In any **discrete valuation ring**, a generator of the maximal ideal plays the same role, assigning an integer order to every nonzero element of the fraction field.

## Definition

A **discrete valuation ring** (DVR) is a Noetherian [[valuation-ring|valuation ring]] that is not a field. A generator of its maximal ideal is called a **uniformizer**.

## Equivalent characterizations

**Local principal ideal domains.** A domain $R$ is a DVR if and only if it is a local principal ideal domain other than a field.

**Proof.** In a valuation ring any two nonzero elements are comparable under divisibility. Among finitely many generators of a nonzero ideal we can therefore choose one that divides all the others. The Noetherian hypothesis makes every ideal finitely generated, hence principal.

Conversely, suppose $R$ is a local principal ideal domain with maximal ideal $\mathfrak m=(\pi)\ne0$. In a principal ideal domain every prime element generates a maximal ideal. Here all prime elements are therefore associates of $\pi$. By unique factorization every nonzero element is uniquely a unit times a nonnegative power of $\pi$. Comparing exponents gives comparability under divisibility, so $R$ is a valuation ring.

**Discrete valuations.** Subtracting the exponent in the denominator from that in the numerator gives the normalized discrete valuation on the fraction field $K$,
$$
v\colon K^\times\twoheadrightarrow\mathbb Z,\qquad
v(u\pi^n)=n\quad (u\in R^\times).
$$
Changing the uniformizer by a unit does not change the exponent. Set $v(0)=+\infty$.

![Negative values correspond to fractions outside the ring, zero to units and positive values to nonzero elements of the maximal ideal.](#fig-1)
*The axis shows values of nonzero elements. For $r\ge0$, the condition $v(x)\ge r$ cuts out the ideal $\mathfrak m^r=(\pi^r)$.*

Conversely, let $K$ be a field with a surjection $v\colon K^\times\to\mathbb Z$ satisfying
$$
v(xy)=v(x)+v(y),\qquad v(x+y)\ge\min\{v(x),v(y)\},
$$
where again $v(0)=+\infty$. Then
$$
R=\{x\in K\mid v(x)\ge0\},\qquad
\mathfrak m=\{x\in K\mid v(x)>0\}
$$
are a DVR and its maximal ideal. Indeed, the values of $x$ and $x^{-1}$ are negatives of each other, so $R$ is a valuation ring. In any nonzero ideal an element of least finite value divides every element of the ideal. Thus all ideals are principal, and the uniformizers are exactly the elements of value $1$.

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

**A cusp.** The fraction field of the one-dimensional Noetherian local domain $k[t^2,t^3]_{(t^2,t^3)}$ contains $t=t^3/t^2$. It satisfies the monic equation $T^2-t^2=0$ but lies outside the ring. Multiplying $t$ by any denominator with nonzero constant term still leaves a nonzero linear term. Thus the ring is not integrally closed.

**A valuation ring without a least positive value.** Choose compatible roots of $t$ and put
$$
B=\bigcup_{n\ge1} k[[t^{1/n}]].
$$
For any nonzero fraction $a/b$, both $a$ and $b$ lie in $k[[t^{1/N}]]$ for some common multiple $N$ of the two root indices. In this ring one divides the other, so at least one of $a/b$ and $b/a$ belongs to $B$.

The least exponent of a nonzero series defines a valuation with value group $\mathbb Q$. Given finitely many nonzero elements of the maximal ideal, there is a monomial of positive order smaller than all their orders. It lies outside the ideal they generate, so $B$ is not Noetherian.

## Properties

**Powers of the maximal ideal.** Since an element of least value generates a nonzero ideal, all the nonzero ideals of a DVR form a chain
$$
R\supsetneq\mathfrak m\supsetneq\mathfrak m^2\supsetneq\cdots,\qquad
\bigcap_{r\ge0}\mathfrak m^r=(0).
$$
Successive quotients are one-dimensional over the [[residue-field|residue field]]. The class of $\pi^r$ is a basis of $\mathfrak m^r/\mathfrak m^{r+1}$.

**The value of a sum.** If $a=u\pi^m$ and $b=w\pi^n$ with $u,w$ units and $m\le n$, then
$$
a+b=\pi^m(u+w\pi^{n-m}).
$$
If $m<n$, the term in parentheses is a unit, so $v(a+b)=m$. If $m=n$, then $v(a+b)>m$ precisely when the residues of $u$ and $w$ sum to zero.

**The generic and closed points.** The underlying space of $\operatorname{Spec}R$ consists of the generic point $(0)$ and the closed point $\mathfrak m$. Their open and closed subschemes are
$$
D(\pi)=\operatorname{Spec}K,\qquad V(\pi)=\operatorname{Spec}(R/\mathfrak m).
$$
For any test ring $B$, the point given by $\varphi\colon R\to B$ factors through the [[principal-open|principal open]] $D(\pi)$ precisely when $\varphi(\pi)$ is invertible, and through $V(\pi)$ precisely when $\varphi(\pi)=0$. The identity of $R$, for instance, meets neither condition.

## Connections

**Principal Weil divisors.** The two-dimensional regular local ring $k[x,y]_{(x,y)}$ is not a valuation ring since it contains neither $x/y$ nor $y/x$. To measure the order of a rational function along an irreducible curve, localize at the corresponding height-one prime.

More generally, on a Noetherian normal integral scheme $X$, the local ring at each [[codimension|codimension-one]] point $\xi$ is a one-dimensional Noetherian integrally closed local domain. Writing $v_\xi$ for its valuation, we obtain the principal [[weil-divisor|Weil divisor]] of a nonzero rational function $g$,
$$
\operatorname{div}(g)=\sum_{\operatorname{codim}_X\xi=1}v_\xi(g)[\overline{\{\xi\}}].
$$

**Valuative criteria.** Let $f\colon X\to S$ be of finite type and quasi-separated. For a valuation ring $R$ with fraction field $K$, suppose the solid square below commutes. Does the map $u$ on the generic point extend over $S$ to all of $\operatorname{Spec}R$?

![The generic point is included on the left. The dashed arrow goes from Spec R to X and denotes the desired extension.](#fig-2)
*The dashed arrow must satisfy both $\widetilde u\circ j=u$ and $f\circ\widetilde u=a$.*

By the [[valuative-criterion|valuative criteria]], $f$ is separated if and only if there is at most one extension in every such square. It is proper if and only if there is exactly one in each case. If $S$ is locally Noetherian, it suffices to test DVRs.

**Residue homomorphisms in Milnor–Witt $K$-theory.** Milnor–Witt $K$-theory enters the computation of the homotopy sheaves of the sphere spectrum. Although the valuation $v$ is independent of the uniformizer $\pi$, the following untwisted residue homomorphism with target over the residue field $\kappa(v)$ generally depends on that choice.
$$
\partial_v^\pi\colon K_n^{\mathrm{MW}}(K)\longrightarrow
K_{n-1}^{\mathrm{MW}}(\kappa(v)).
$$
For instance, let $u$ be a unit with residue $\bar u$. Evaluating on the same degree-one symbol using $\pi$ and $u\pi$ gives
$$
\partial_v^\pi([u\pi])=\langle\bar u\rangle,\qquad \partial_v^{u\pi}([u\pi])=1.
$$
Here $\langle\bar u\rangle$ is the class of a one-dimensional symmetric bilinear form and need not equal $1$.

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
