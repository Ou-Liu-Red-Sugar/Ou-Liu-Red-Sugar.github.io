+++
order = 36
catalog_order = 187
related = ["square-zero-thickening", "derivation", "dual-numbers", "formal-smoothness", "kahler-differentials", "thickening", "cohesive-morphism"]
tags = ["GXB2", "G3VM", "GT4W", "G4X5", "GSEK", "GTJH"]
glossary = ["I:square-zero extension"]

[[references]]
author = "The Stacks Project Authors"
title = "Deformations of ring maps and the cotangent complex"
url = "https://stacks.math.columbia.edu/tag/08SM"
lang = "en"
locators = [{ locator = "Lemma 92.16.1 (Tag 08SM)" }]
+++

# 平方为零扩张

把交换环 $B'$ 中的 $a,b$ 分别改成 $a+x,b+y$，乘积的增量为
$$
(a+x)(b+y)-ab=ay+bx+xy.
$$
若 $x,y$ 属于理想 $I$，那么 $a,b$ 在商环 $B=B'/I$ 中的像都没有变。我们只是在 $B'$ 中换了代表元。怎样才能让乘积的增量只剩下 $ay+bx$？这恰好要求 $I$ 中任意两个元素的乘积 $xy$ 都为零。满足这个条件时，商映射 $B'\to B$ 就叫作**平方为零扩张**。

## 定义

设 $A$ 是经典交换环，$p\colon B'\twoheadrightarrow B$ 是交换 $A$-代数之间的满同态，核为 $I$。若 $I^2=0$，就称 $p$ 为 $B$ 的**平方为零扩张**。在 $A$-模范畴中有短正合列
$$
0\longrightarrow I\longrightarrow B'\xrightarrow{p} B\longrightarrow0.
$$
取 $A=\mathbb Z$ 就得到交换环的情形。

## 例子

**元素的平方与理想的平方.** 只检验 $I$ 中每个元素的平方够不够？取
$$
B'=\mathbb F_2[x,y]/(x^2,y^2),\qquad I=(x,y).
$$
在特征 $2$ 中，和的平方等于平方的和，故 $I$ 中每个元素的平方都为零。但 $1,x,y,xy$ 构成 $B'$ 的一组 $\mathbb F_2$-基，特别地 $xy\ne0$。因此 $B'\to\mathbb F_2$ 不是平方为零扩张。

**分裂扩张.** 若 $p$ 有 $A$-代数截面，就称这个扩张分裂。例如，给定 $B$-模 $M$，在直和 $B\oplus M$ 上定义乘法
$$
(b,m)(c,n)=(bc,bn+cm).
$$
单位元是 $(1,0)$。沿 $s_0(b)=(b,0)$ 把 $B\oplus M$ 看成 $B$-代数，因而也是 $A$-代数。投影到 $B$ 的核 $0\oplus M$ 的平方为零，$s_0$ 恰好给出投影的一个截面。取 $M=B\varepsilon$ 就得到[[dual-numbers|对偶数环]] $B[\varepsilon]/(\varepsilon^2)$。

更一般地，域 $k$ 上的仿射空间在原点的一阶邻域也给出分裂扩张。令 $P=k[x_1,\ldots,x_n]$，$\mathfrak m=(x_1,\ldots,x_n)$。映射 $P/\mathfrak m^2\twoheadrightarrow k$ 的核是原点的[[cotangent-space|余切空间]] $\mathfrak m/\mathfrak m^2\simeq k^n$，常数多项式给出截面。

**不分裂的扩张.** 取 $A=\mathbb Z$。比较下列两个满射。
$$
\begin{aligned}
\mathbb F_2[\varepsilon]/(\varepsilon^2)&\twoheadrightarrow\mathbb F_2,\\
\mathbb Z/4&\twoheadrightarrow\mathbb F_2.
\end{aligned}
$$
前一个取常数项，后一个模 $2$ 约化。它们的核分别由 $\varepsilon$ 和 $2$ 生成，都是只有两个元素的平方为零理想。前者有常数截面，后者却不分裂。若它有环截面 $\sigma$，在 $\mathbb Z/4$ 中就会有
$$
0=\sigma(1+1)=1+1=2.
$$

## 性质

**核上的作用.** 对平方为零扩张 $p\colon B'\to B$，核 $I$ 自然是 $B$-模。给定 $b\in B$ 和 $x\in I$，任取 $b$ 的原像 $b'$，令 $b\cdot x=b'x$。换成另一个原像 $b''$，乘积的差 $(b''-b')x$ 属于 $I^2$，所以为零。

**提升之差.** 给定 $A$-代数同态 $f\colon C\to B$，沿 $f$ 把 $I$ 看作 $C$-模。把 $f$ 提升到 $B'$，就是找一个使下图交换的 $A$-代数同态 $\tilde f$。

![虚线从 C 到扩张环，随后取商应等于 f。](#fig-1)
*取 $C=B$ 和 $f=\mathrm{id}_B$ 就是在求截面。模 $2$ 约化的例子说明提升未必存在。*

已知一个提升 $\tilde f_2$，另一个提升 $\tilde f_1$ 与它的差能取哪些形式？两者与 $p$ 复合都得到 $f$，所以差取值于 $I$。下图画的是底层 $A$-模之间的映射。

![两份提升之差从 C 映到扩张环，唯一地经核 I 分解。](#fig-2)
*虚线给出 $A$-线性映射 $D$。它在 $A$ 的像上为零，因为两份提升都是 $A$-代数同态。*

把 $\tilde f_1=\tilde f_2+D$ 代入开头的乘法公式。二次项 $D(c)D(c')$ 为零。在一次项里，$\tilde f_2(c)$ 乘以 $D(c')$，正是 $f(c)$ 对 $D(c')$ 的作用。于是
$$
D(cc')=f(c)D(c')+f(c')D(c).
$$
这正是 Leibniz 法则。反过来，把任意 [[derivation|$A$-导子]] $D\colon C\to I$ 加到 $\tilde f_2$ 上，同一计算表明 $\tilde f_2+D$ 保持乘法。它在 $A$ 上与 $\tilde f_2$ 一致，投影到 $B$ 后仍为 $f$。因此只要提升存在，全体提升就构成 $\operatorname{Der}_A(C,I)$ 下的[[torsor|挠子]]。

**截面与导子.** 对分裂扩张 $p\colon B\oplus M\to B$，取 $f=\mathrm{id}_B$。以 $s_0$ 为选定的提升，每个 $A$-代数截面都唯一地写成 $s(b)=(b,D(b))$。记这些截面组成的集合为 $\operatorname{Sec}_A(p)$。由 [[kahler-differentials|Kähler 微分模]]的泛性质，有自然双射
$$
\begin{aligned}
\operatorname{Sec}_A(p)&\simeq\operatorname{Der}_A(B,M)\\
&\simeq\operatorname{Hom}_B(\Omega^1_{B/A},M).
\end{aligned}
$$

例如，设 $k$ 是域，取 $A=k$、$B=k[t]$ 和 $M=B\varepsilon$。给出一个截面，只需指定 $t$ 的像。它可以是任意 $t+g(t)\varepsilon$，对应的导子满足 $D(t)=g(t)\varepsilon$。

**逐阶提升.** 如果核的平方不为零，两个提升之差还会是导子吗？考虑 $f\colon k[t]\to k$，$t\mapsto0$。沿 $k[\varepsilon]/(\varepsilon^3)\twoheadrightarrow k$ 提升 $f$，可以分别取 $t\mapsto\varepsilon$ 和 $t\mapsto0$。这两个提升之差把 $t^2$ 送到 $\varepsilon^2\ne0$，而沿 $f$ 的导子都满足
$$
D(t^2)=2f(t)D(t)=0.
$$

不过，若 $I^n=0$，可以从 $B'/I$ 出发，沿下列满射逐步尝试提升。
$$
B'/I^{j+1}\twoheadrightarrow B'/I^j
\quad(1\le j<n).
$$
每一步的核 $I^j/I^{j+1}$ 都平方为零，因为 $2j\ge j+1$。

## 关联

**形式光滑.** 环同态 $f\colon C\to B$ 给出 $\operatorname{Spec}C$ 的一个 $B$-点。对平方为零扩张 $p\colon B'\to B$ 取谱，则得到[[square-zero-thickening|平方为零加厚]] $i\colon\operatorname{Spec}B\hookrightarrow\operatorname{Spec}B'$。于是，提升 $f$ 就是把这个点沿 $i$ 延拓成 $B'$-点。

更一般地，设 $h\colon Y\to X$ 是交换环上的集合值点函子之间的态射。给定 $y\in Y(B)$，并指定 $h_B(y)$ 的一个提升 $x'\in X(B')$，能否把 $y$ 提升到 $x'$ 上方？

![左边是平方为零加厚，虚线从 Spec B′ 到 Y，限制到 Spec B 得 y，与 h 复合得 x′。](#fig-lift)
*取 $Y=\operatorname{Spec}C$、$X=\operatorname{Spec}A$，底边由 $B'$ 的 $A$-代数结构给出，虚线就对应前面的 $A$-代数提升。*

若对每个这样的方块都存在虚线所示的提升，就称 $h$ [[formal-smoothness|形式光滑]]。换句话说，对每个平方为零扩张，下面的映射都是满射。
$$
Y(B')\longrightarrow Y(B)\times_{X(B)}X(B').
$$

**合聚.** 若有两份提升，它们在 $B$ 上给出同一点。能不能把这两份提升合成一个点？更一般地，给定两个满射 $B'\to B$ 和 $B''\to B$，令 $P=B'\times_B B''$。沿两个投影限制 $P$-点，得到下图。

![左边是 P 上的点，右边是在 B 上相合的两点，纵箭头来自 h。](#fig-3)
*方块是拉回，当且仅当对每个 $x\in X(P)$，位于它的两个限制上方且在 $B$ 上相合的两点，都能唯一地粘合成 $x$ 上方的点。*

若对任意这样的两个满射，上图都是拉回方块，就称 $h$ 为[[cohesive-morphism|合聚态射]]。若只要求两者的核都平方为零时成立，则称 $h$ 无穷小合聚。

## 补充

### 余切复形与扩张的分类

固定 $A$-代数 $B$ 和 $B$-模 $I$，并指定每个扩张的核与 $I$ 的 $B$-模同构。扩张之间的 $A$-代数同构须在核 $I$ 和商 $B$ 上都诱导恒等映射。以分裂扩张为零元，这些扩张的同构类由下列群分类，其中 $L_{B/A}$ 是[[cotangent-complex|余切复形]]。
$$
\operatorname{Ext}^1_B(L_{B/A},I).
$$
给定一个扩张类，选取代表它的态射
$$
L_{B/A}\longrightarrow I[1].
$$
在分裂扩张的例子中，取值于 $I$ 的导子给出 $B\oplus I\to B$ 的一个截面。现在把 $I$ 换成 $I[1]$。由余切复形的泛性质，上面的态射给出一个 $A$-导子，写成截面就是 $\mathrm{d}\colon B\to B\oplus I[1]$。在[[animated-commutative-ring|生象 $A$-代数]]中，沿 $\mathrm{d}$ 拉回零截面 $s_0$，就得到相应的扩张。

![下边是导子给出的截面，右边是零截面。沿下边拉回右边，得到左边的扩张 p。](#fig-4)
*方块给出同伦 $\mathrm{d}\circ p\simeq s_0\circ q$。再接上投影到 $B$ 的映射，就得到 $p\simeq q$。*

为什么要把 $I$ 移一次？在底层导出 $A$-模上，$p$ 的纤维等价于 $s_0$ 的纤维，而 $s_0$ 是第一个直和项的包含。因此
$$
\operatorname{fib}(p)\simeq I[1][-1]\simeq I.
$$
由于 $B$ 与 $I$ 都是静止的，同伦群长正合列说明 $B'$ 也是静止的，且 $p$ 是核为 $I$ 的满射。

还要说明核上的乘法为零。对右边的两个代数取到 $B$ 的增广映射，零截面 $s_0$ 在增广理想上诱导 $0\to I[1]$。在无单位的生象代数中取纤维，得到
$$
0\times_{I[1]}0\simeq I.
$$
给模赋予零乘法的函子保持极限，因此这个拉回上的乘法也为零。取 $\mathrm{d}=s_0$ 就得到分裂扩张。

# square-zero extension

When we change $a,b$ in a commutative ring $B'$ to $a+x,b+y$, the product changes by
$$
(a+x)(b+y)-ab=ay+bx+xy.
$$
If $x,y$ belong to an ideal $I$, the images of $a,b$ in $B=B'/I$ have not changed. We have only chosen new representatives in $B'$. When does the change in the product reduce to $ay+bx$? Precisely when the product $xy$ of any two elements of $I$ is zero. In that case the quotient map $B'\to B$ is called a **square-zero extension**.

## Definition

Let $A$ be a classical commutative ring and let $p\colon B'\twoheadrightarrow B$ be a surjection of commutative $A$-algebras with kernel $I$. If $I^2=0$, we call $p$ a **square-zero extension** of $B$ by $I$. We have a short exact sequence of $A$-modules
$$
0\longrightarrow I\longrightarrow B'\xrightarrow{p} B\longrightarrow0.
$$
Taking $A=\mathbb Z$ recovers the case of commutative rings.

## Examples

**Squares of elements and the square of an ideal.** Does it suffice to check that each element of $I$ has square zero? Take
$$
B'=\mathbb F_2[x,y]/(x^2,y^2),\qquad I=(x,y).
$$
In characteristic $2$ the square of a sum is the sum of the squares, so every element of $I$ squares to zero. But $1,x,y,xy$ form an $\mathbb F_2$-basis of $B'$. In particular $xy\ne0$, so the quotient map $B'\to\mathbb F_2$ is not a square-zero extension.

**Split extensions.** An extension splits if $p$ admits an $A$-algebra section. For example, given a $B$-module $M$, define multiplication on $B\oplus M$ by
$$
(b,m)(c,n)=(bc,bn+cm).
$$
The unit is $(1,0)$. The map $s_0(b)=(b,0)$ makes $B\oplus M$ a $B$-algebra and hence an $A$-algebra. The projection to $B$ has square-zero kernel $0\oplus M$ and admits $s_0$ as a section. For $M=B\varepsilon$ we recover the [[dual-numbers|ring of dual numbers]] $B[\varepsilon]/(\varepsilon^2)$.

More generally, the first infinitesimal neighborhood of the origin in affine space over a field $k$ gives a split extension. Put $P=k[x_1,\ldots,x_n]$ and $\mathfrak m=(x_1,\ldots,x_n)$. The kernel of $P/\mathfrak m^2\twoheadrightarrow k$ is the [[cotangent-space|cotangent space]] $\mathfrak m/\mathfrak m^2\simeq k^n$ at the origin. Constant polynomials give a section.

**A nonsplit extension.** Take $A=\mathbb Z$ and compare the following two surjections.
$$
\begin{aligned}
\mathbb F_2[\varepsilon]/(\varepsilon^2)&\twoheadrightarrow\mathbb F_2,\\
\mathbb Z/4&\twoheadrightarrow\mathbb F_2.
\end{aligned}
$$
The first takes the constant term and the second reduces modulo $2$. Their kernels, generated by $\varepsilon$ and $2$ respectively, are both square-zero ideals with two elements. The first map has a section given by constants. A ring section $\sigma$ of the second map would give a contradiction in $\mathbb Z/4$,
$$
0=\sigma(1+1)=1+1=2.
$$

## Properties

**Action on the kernel.** The kernel $I$ of a square-zero extension $p\colon B'\to B$ is naturally a $B$-module. For $b\in B$ and $x\in I$, choose a lift $b'$ and set $b\cdot x=b'x$. Replacing $b'$ by another lift $b''$ changes the product by $(b''-b')x$, which vanishes since it belongs to $I^2$.

**Differences of lifts.** Given an $A$-algebra map $f\colon C\to B$, view $I$ as a $C$-module via $f$. A lift of $f$ to $B'$ is an $A$-algebra map making the triangle commute.

![The dashed lift from C to the extension ring must give f after projection.](#fig-1)
*For $C=B$ and $f=\mathrm{id}_B$, a lift is a section. Reduction modulo $2$ shows that lifts need not exist.*

Suppose we have found a lift $\tilde f_2$. How can another lift $\tilde f_1$ differ from it? Both maps give $f$ after composition with $p$, so their difference takes values in $I$. The next diagram is one of $A$-modules.

![The difference of the lifts factors uniquely through the kernel I.](#fig-2)
*The dashed arrow gives an $A$-linear map $D$. It vanishes on the image of $A$ because both lifts are $A$-algebra maps.*

Substitute $\tilde f_1=\tilde f_2+D$ into the opening product formula. The quadratic term $D(c)D(c')$ vanishes. In the linear terms, multiplying $D(c')$ by $\tilde f_2(c)$ gives precisely the action of $f(c)$ on $D(c')$. Thus
$$
D(cc')=f(c)D(c')+f(c')D(c).
$$
This is the Leibniz rule. Conversely, for any [[derivation|$A$-derivation]] $D\colon C\to I$, the same calculation shows that $\tilde f_2+D$ preserves multiplication. It agrees with $\tilde f_2$ on $A$ and still projects to $f$. Thus the set of lifts, if nonempty, is a [[torsor|torsor]] under $\operatorname{Der}_A(C,I)$.

**Sections and derivations.** Take $p\colon B\oplus M\to B$ and $f=\mathrm{id}_B$. With $s_0$ as the chosen lift, every $A$-algebra section is uniquely of the form $s(b)=(b,D(b))$. Write $\operatorname{Sec}_A(p)$ for the set of these sections. The universal property of [[kahler-differentials|Kähler differentials]] gives natural bijections
$$
\begin{aligned}
\operatorname{Sec}_A(p)&\simeq\operatorname{Der}_A(B,M)\\
&\simeq\operatorname{Hom}_B(\Omega^1_{B/A},M).
\end{aligned}
$$

For example, let $k$ be a field and take $A=k$, $B=k[t]$ and $M=B\varepsilon$. To specify a section it suffices to choose the image of $t$. Any $t+g(t)\varepsilon$ will do, with corresponding derivation given by $D(t)=g(t)\varepsilon$.

**Successive lifts.** Is the difference of two lifts still a derivation if the kernel has nonzero square? Consider $f\colon k[t]\to k$ sending $t$ to $0$. We can lift $f$ along $k[\varepsilon]/(\varepsilon^3)\twoheadrightarrow k$ by sending $t$ to $\varepsilon$ or to $0$. The difference sends $t^2$ to $\varepsilon^2\ne0$, whereas every derivation along $f$ satisfies
$$
D(t^2)=2f(t)D(t)=0.
$$

If $I^n=0$, we can start with $B'/I$ and try to lift one step at a time along the surjections
$$
B'/I^{j+1}\twoheadrightarrow B'/I^j
\quad(1\le j<n).
$$
Each kernel $I^j/I^{j+1}$ has square zero since $2j\ge j+1$.

## Connections

**Formal smoothness.** A ring map $f\colon C\to B$ gives a $B$-point of $\operatorname{Spec}C$. Taking spectra turns the square-zero extension $p\colon B'\to B$ into a [[square-zero-thickening|square-zero thickening]] $i\colon\operatorname{Spec}B\hookrightarrow\operatorname{Spec}B'$. Lifting $f$ amounts to extending this point along $i$ to a $B'$-point.

More generally, let $h\colon Y\to X$ be a map of set-valued functors on commutative rings. Given $y\in Y(B)$ and a lift $x'\in X(B')$ of $h_B(y)$, can we lift $y$ to a point over $x'$?

![The dashed map from Spec B′ to Y must restrict to y on Spec B and compose with h to give x′.](#fig-lift)
*For $Y=\operatorname{Spec}C$ and $X=\operatorname{Spec}A$, take the bottom map to be the one given by the $A$-algebra structure of $B'$. The dashed arrow then corresponds to the $A$-algebra lift above.*

We call $h$ [[formal-smoothness|formally smooth]] if every such square admits a lift. Equivalently, for every square-zero extension the following map is surjective.
$$
Y(B')\longrightarrow Y(B)\times_{X(B)}X(B').
$$

**Cohesiveness.** Two lifts agree over $B$. Can we combine them into a single point? More generally, take two surjections $B'\to B$ and $B''\to B$ and put $P=B'\times_B B''$. Restriction along the two projections gives the following square.

![Points over P on the left give compatible pairs on the right. The vertical maps come from h.](#fig-3)
*The square is a pullback when, for each $x\in X(P)$, any compatible pair over the restrictions of $x$ glues uniquely to a point over $x$.*

If the square is a pullback for every pair of surjections, $h$ is [[cohesive-morphism|cohesive]]. Requiring this only when both kernels have square zero gives infinitesimal cohesiveness.

## Supplements

### The cotangent complex and the classification of extensions

Fix an $A$-algebra $B$ and a $B$-module $I$. For each extension, fix a $B$-linear identification of its kernel with $I$. An isomorphism of extensions must induce the identity on both $I$ and $B$. With the split extension as zero, the group classifying these extensions up to isomorphism is
$$
\operatorname{Ext}^1_B(L_{B/A},I),
$$
where $L_{B/A}$ is the [[cotangent-complex|cotangent complex]]. Choose a morphism representing a given extension class,
$$
L_{B/A}\longrightarrow I[1].
$$
For a split extension, derivations with values in $I$ give sections of $B\oplus I\to B$. Now replace $I$ by $I[1]$. By the universal property of the cotangent complex, the morphism above gives an $A$-derivation, written as a section $\mathrm{d}\colon B\to B\oplus I[1]$. To obtain the corresponding extension, pull back the zero section $s_0$ along $\mathrm{d}$ in [[animated-commutative-ring|animated $A$-algebras]].

![Pulling the zero section on the right back along the lower map gives the square-zero extension p on the left.](#fig-4)
*The square supplies a homotopy $\mathrm{d}\circ p\simeq s_0\circ q$. Composing with projection to $B$ gives $p\simeq q$.*

Why shift $I$ by one? On underlying derived $A$-modules the fiber of $p$ is the fiber of $s_0$, the inclusion of the first summand. Hence
$$
\operatorname{fib}(p)\simeq I[1][-1]\simeq I.
$$
Since $B$ and $I$ are discrete, the long exact sequence of homotopy groups shows that $B'$ is discrete and that $p$ is surjective with kernel $I$.

It remains to check that multiplication on the kernel is zero. Both algebras on the right are augmented over $B$. On augmentation ideals $s_0$ induces $0\to I[1]$. Its fiber in nonunital animated algebras is
$$
0\times_{I[1]}0\simeq I.
$$
The functor equipping a module with zero multiplication preserves limits, so multiplication on this pullback is zero. Taking $\mathrm{d}=s_0$ gives the split extension.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=large,row sep=large]
& B'\arrow[d,two heads,"p"]\\
C\arrow[ur,dashed,"\tilde f"]\arrow[r,"f"']&B
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[column sep=huge,row sep=large]
C\arrow[r,"\tilde f_1-\tilde f_2"]\arrow[d,dashed,"D"']&B'\\
I\arrow[ur,hook,"\iota"']&
\end{tikzcd}
```

```tikz fig-3
\begin{tikzcd}[column sep=large,row sep=large]
Y(P)\arrow[r,"\mathrm{res}"]\arrow[d,"h_P"']& Y(B')\times_{Y(B)}Y(B'')\arrow[d,"{h_{B'}\times h_{B''}}"]\\
X(P)\arrow[r,"\mathrm{res}"']&X(B')\times_{X(B)}X(B'')
\end{tikzcd}
```

```tikz fig-4
\begin{tikzcd}[column sep=3.6em, row sep=2.5em]
B' \arrow[r, "q"] \arrow[d, "p"'] \arrow[dr, phantom, "\lrcorner", very near start] & B \arrow[d, "s_0"] \\
B \arrow[r, "\mathrm{d}"'] & {B \oplus I[1]}
\end{tikzcd}
```

```tikz fig-lift
\begin{tikzcd}[column sep=huge,row sep=large]
\operatorname{Spec} B\arrow[r,"y"]\arrow[d,hook,"i"']&Y\arrow[d,"h"]\\
\operatorname{Spec} B'\arrow[r,"x'"']\arrow[ur,dashed,"\tilde y" description]&X
\end{tikzcd}
```
