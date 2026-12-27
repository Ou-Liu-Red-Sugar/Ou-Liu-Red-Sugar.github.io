+++
order = 22
catalog_order = 60
related = ["homogeneous-localization", "irrelevant-ideal", "projective-scheme", "relative-proj", "base-change-schemes"]
glossary = ["I:eventually surjective"]
tags = ["GA4H", "G7VD", "GAMP"]

[[references]]
author = "The Stacks Project Authors"
title = "Functoriality of Proj"
url = "https://stacks.math.columbia.edu/tag/01MX"
lang = "en"
locators = [{ locator = "Lemmas 27.11.1, 27.11.3 and 27.11.6 (Tag 01MX)" }]
+++

# 幂次满射

设 $k$ 是域。考虑分次环同态
$$
k[u]\longrightarrow k[t],\qquad u\longmapsto t^2,\qquad
\deg u=2,\quad\deg t=1.
$$
$t$ 没有原像，$t^2$ 却有。无论次数多高，$t$ 的奇次幂都没有原像。可是，$k[t]$ 中每个齐次元的平方都能在 $k[u]$ 中找到原像。

把系数从 $k$ 扩张到任意 $k$-代数 $R$ 后，$R[t]$ 中的每个正次齐次元是否仍有某个正次幂来自 $R[u]$？**幂次满射**要求对每个这样的 $R$ 都能办到。指数可以随所取的元素而变。

## 定义

设 $\varphi\colon A\to B$ 是 $\mathbb N$-分次交换环之间的保次数同态。对 $B_0$-代数 $R$，经由 $\varphi_0\colon A_0\to B_0$ 把 $R$ 看成 $A_0$-代数。记
$$
A_{R,d}=A_d\otimes_{A_0}R,\qquad B_{R,d}=B_d\otimes_{B_0}R,
$$
它们之间的映射为
$$
\varphi_{R,d}\colon A_{R,d}\longrightarrow B_{R,d},\qquad
a\otimes r\longmapsto\varphi(a)\otimes r.
$$

若对每个 $B_0$-代数 $R$、每个 $d\ge1$ 及每个 $b\in B_{R,d}$，都存在 $n\ge1$ 使得
$$
b^n\in\operatorname{im}(\varphi_{R,nd}),
$$
就称 $\varphi$ 为**幂次满射**。

## 例子

**平方就够了.** 在开头的例子里，$A=k[u]$，$B=k[t]$。对任意 $k$-代数 $R$，$B_{R,d}$ 的元素都形如 $b=t^d\otimes r$。由于
$$
b^2=t^{2d}\otimes r^2=\varphi_{R,2d}(u^d\otimes r^2),
$$
这个同态是幂次满射。它诱导的态射 $\operatorname{Proj}k[t]\to\operatorname{Proj}k[u]$ 是同构。事实上，左边就是标准开集 $D_+(t)$，右边就是 $D_+(u)$，两边的零次局部化环都是 $k$。

**零次系数的作用.** 定义要求在哪个环里找原像？考虑包含映射 $\mathbb R[x,y]\hookrightarrow\mathbb C[x,y]$，令 $x,y$ 的次数都是 $1$。在 $(x+iy)^n$ 中，$x^{n-1}y$ 的系数为 $ni$，所以 $x+iy$ 的任何正次幂都不属于实多项式环。可是取 $R=\mathbb C$ 时，定义中的映射来自
$$
\mathbb R[x,y]\otimes_{\mathbb R}\mathbb C
\xrightarrow{\sim}\mathbb C[x,y],\qquad
x\otimes1+y\otimes i\longmapsto x+iy.
$$
再对任意 $\mathbb C$-代数作基变换，仍是同构，故总可取 $n=1$。

幂次满射能否像分次满射一样诱导闭浸入？在这个例子中，$\mathbb P^1_{\mathbb C}$ 上两个不同的闭点 $[1:i]$ 与 $[1:-i]$ 在 $\mathbb P^1_{\mathbb R}$ 中有相同的像，因为 $i$ 和 $-i$ 在 $\mathbb R$ 上的最小多项式都是 $T^2+1$。这个态射在底空间上就不是单射，因而不可能是闭浸入。

**只保留一个坐标.** 对于 $\iota\colon k[x]\hookrightarrow k[x,y]$，令 $\deg x=\deg y=1$。$y$ 的任何正次幂都没有原像。把射影点 $[x:y]$ 的坐标限制到 $k[x]$，就只剩下 $x$。在 $[0:1]$ 处，无论取多少次幂，留下来的坐标都是零，无法生成一条线。

![只有在 x 不为零的开集上，保留 x 才能给出射影坐标。](#fig-1)
*在 $[0:1]$ 处，齐次素理想 $(x)$ 的原像就是 $k[x]$ 的无关理想。*

这样只能在 $D_+(x)$ 上得到态射。它能否延拓到 $[0:1]$ 呢？由于 $\operatorname{Proj}k[x]\cong\operatorname{Spec}k$，射影直线的结构态射恰好给出了一个延拓。

## 性质

**基变换与复合.** 若 $A\otimes_{A_0}B_0\to B$ 满射，张量积的右正合性保证对任意 $R$ 都可取 $n=1$。即使只知道 $\varphi$ 是幂次满射，对任意 $B_0$-代数 $S$，下列映射仍是幂次满射。
$$
A\otimes_{A_0} S\longrightarrow B\otimes_{B_0}S.
$$
事实上，每个 $S$-代数 $R$ 也是 $B_0$-代数。再把系数扩张到 $R$，各次分量上的映射仍是定义中的 $\varphi_{R,d}$。

现在考虑两个幂次满射 $\varphi\colon A\to B$ 和 $\psi\colon B\to C$ 的复合。取 $C_0$-代数 $R$ 和 $c\in C_{R,d}$，其中 $d>0$。先用 $\psi$ 的条件，取 $m\ge1$ 和 $b\in B_{R,md}$ 使 $c^m=\psi_{R,md}(b)$。

这个 $b$ 可能是若干纯张量之和。由于 $R$ 也是 $B_0$-代数，仍可对 $b$ 应用 $\varphi$ 的条件，取 $n\ge1$ 和 $a\in A_{R,mnd}$ 使 $b^n=\varphi_{R,mnd}(a)$。于是
$$
c^{mn}=\psi_{R,mnd}(b^n)=(\psi\circ\varphi)_{R,mnd}(a).
$$

**射影点的像.** 幂次满射 $\varphi\colon A\to B$ 怎样给出态射 $\operatorname{Proj}B\to\operatorname{Proj}A$？开头的例子里，$t$ 能给出射影坐标，$k[u]$ 的一次分量却是零。改用二次分量，$t^2$ 就有了原像 $u$。

一般地，取 $\operatorname{Proj}B$ 的一个 $R$-点。它给出环同态 $B_0\to R$。选一个次数 $d>0$ 来表示这个点，记 $B^{(d)}=\bigoplus_{j\ge0}B_{jd}$，把 $B_{jd}$ 放在第 $j$ 次。这个点在次数 $d$ 上的代表由一条 [[line-over-a-ring|$R$-线]] $L$ 和分次 $R$-代数同态
$$
q\colon B^{(d)}\otimes_{B_0}R\longrightarrow\operatorname{Sym}_R(L)
$$
给出，要求一次分量 $B_{R,d}\to L$ 满射。只保留 $n$ 的倍数次分量，便得到同一个点在次数 $nd$ 上的代表 $(L^{\otimes n},q^{(n)})$。两个代表给出同一点，当且仅当把它们都改写在某个共同次数上后，所得的商线同构且商映射相容。

由于 $L$ 有限生成，可以选有限多个 $b_i\in B_{R,d}$，使 $q(b_i)$ 生成 $L$。对每个 $b_i$ 按定义选一个指数，再取这些指数的公倍数 $n$，则所有 $b_i^n$ 都在 $A_{R,nd}$ 中有原像。于是我们可以在次数 $nd$ 上考察复合
$$
A^{(nd)}\otimes_{A_0}R\xrightarrow{\varphi^{(nd)}_R} B^{(nd)}\otimes_{B_0}R
\xrightarrow{q^{(n)}}\operatorname{Sym}_R(L^{\otimes n}).
$$
为什么这个复合的一次分量仍然满射？在 $\operatorname{Spec}R$ 的每个点附近，总有某个 $q(b_i)$ 是 $L$ 的基。它的 $n$ 次幂是 $L^{\otimes n}$ 的基，而 $b_i^n$ 有原像，所以这个基在复合映射的像中。这样就得到 $\operatorname{Proj}A$ 的一个 $R$-点。

再把次数乘以一个正整数，只需把复合限制到相应的倍数次。若选了不同的代表，它们在某个共同次数上已经相同。再取这个次数和两次构造所用次数的公倍数，所得的复合就会相同。因此结果与代表、生成元和指数的选择无关。

给定环同态 $\alpha\colon R\to S$，将 $q$ 和 $L$ 一起作基变换后，原来的 $n$ 仍然可用。于是取射影点的像与基变换相容。

![两行分别在 R 和 S 上取射影点的像，纵箭头由基变换给出。](#fig-2)
*两侧的 $\alpha_*$ 都表示基变换。两条路径给出的商映射在自然同构 $(L^{\otimes n})\otimes_R S\simeq(L\otimes_R S)^{\otimes n}$ 下相同。*

## 关联

**标准开集上的构造.** 若只假设 $\varphi$ 保持次数，射影点的像在哪里有定义？设齐次素理想 $\mathfrak q$ 对应于 $\operatorname{Proj}B$ 的一点。原像 $\varphi^{-1}(\mathfrak q)$ 给出 $\operatorname{Proj}A$ 的点，当且仅当它不包含[[irrelevant-ideal|无关理想]] $A_+$。记 $J=\varphi(A_+)B$，则取原像的构造定义在开集
$$
G(\varphi)=\operatorname{Proj}B\setminus V_+(J).
$$
对正次齐次元 $a\in A$ 作[[homogeneous-localization|齐次局部化]]，得到
$$
\begin{aligned}
\varphi_{(a)}\colon A_{(a)}&\longrightarrow B_{(\varphi(a))},\\
\frac{c}{a^m}&\longmapsto\frac{\varphi(c)}{\varphi(a)^m}.
\end{aligned}
$$
这些环同态诱导的态射在交集上相容，粘合后得到图中的 $r_\varphi$。

![局部化的环映射反向给出标准开集间的态射，两侧为开浸入。](#fig-3)
*左上角正是右侧标准开集的原像。*

若 $\varphi$ 是幂次满射，商线构造为什么也给出 $r_\varphi$？取 $D_+(\varphi(a))$ 的一个 $R$-点，用次数 $nd$ 上的复合表示它的像。给定 $c\in A_{m\deg a}$，为使分子和分母的共同次数成为 $nd$ 的倍数，选取 $\ell\ge\max(1,m)$ 使 $nd$ 整除 $\ell\deg a$，将分式改写成
$$
\frac{c}{a^m}=\frac{ca^{\ell-m}}{a^\ell}.
$$
这样，分子和分母的值就落在同一条线 $L^{\otimes(\ell\deg a/d)}$ 中。分母的值 $s$ 是 $\varphi(a)^\ell$ 在这个点的值，恰好是这条线的基。把分子的值唯一写成 $rs$，则 $r\in R$ 正是 $\varphi(c)/\varphi(a)^m$ 在该点的值。

**处处有定义的判据.** 闭子概形 $V_+(J)$ 同构于 $\operatorname{Proj}(B/J)$。对每个正次齐次元 $b\in B$，其中的标准开集 $D_+(\bar b)$ 为空，当且仅当零次局部化环中的 $1$ 等于 $0$，也就是 $b$ 的某个正次幂属于 $J$。这些开集覆盖 $V_+(J)$，所以
$$
G(\varphi)=\operatorname{Proj}B\quad\Longleftrightarrow\quad
B_+\subseteq\sqrt J.
$$
若 $\varphi$ 是幂次满射，取 $R=B_0$，每个正次齐次元 $b$ 都有某个幂是 $\varphi(A_+)$ 中元素的 $B_0$-线性组合，因而属于 $J$。

反过来，处处有定义并不保证幂次满射。例如，在特征零的域 $k$ 上考虑
$$
k[x^2,y^2]\hookrightarrow k[x,y],\qquad \deg x=\deg y=1.
$$
$(x^2,y^2)$ 的根是 $(x,y)$，但每个 $(x+y)^n$ 都含有非零项 $nx^{n-1}y$，所以 $x+y$ 没有正次幂落在左边的子环中。

**[[relative-proj|相对 Proj]].** 设 $\varphi\colon\mathcal A\to\mathcal B$ 是概形 $X$ 上拟凝聚分次代数之间的映射。若对每个环 $R$ 和每个 $x\in X(R)$，映射 $\varphi(x)\colon\mathcal A(x)\to\mathcal B(x)$ 都是幂次满射，商线构造与基变换的相容性就给出 $X$ 上的态射
$$
\operatorname{Proj}_X\mathcal B\longrightarrow\operatorname{Proj}_X\mathcal A.
$$

# eventually surjective

Let $k$ be a field. Consider the graded ring map
$$
k[u]\longrightarrow k[t],\qquad u\longmapsto t^2,\qquad
\deg u=2,\quad\deg t=1.
$$
The element $t$ has no preimage, but $t^2$ does. No odd power of $t$ has a preimage, however large the degree. Yet the square of every homogeneous element of $k[t]$ comes from $k[u]$.

If we extend scalars to an arbitrary $k$-algebra $R$, does every homogeneous element of positive degree in $R[t]$ still have a positive power coming from $R[u]$? An **eventually surjective** map has this property for every such $R$. The exponent may depend on the element.

## Definition

Let $\varphi\colon A\to B$ be a degree-preserving homomorphism of $\mathbb N$-graded commutative rings. Regard each $B_0$-algebra $R$ as an $A_0$-algebra via $\varphi_0\colon A_0\to B_0$. Write
$$
A_{R,d}=A_d\otimes_{A_0}R,\qquad B_{R,d}=B_d\otimes_{B_0}R.
$$
The induced map in degree $d$ is
$$
\varphi_{R,d}\colon A_{R,d}\longrightarrow B_{R,d},\qquad
a\otimes r\longmapsto\varphi(a)\otimes r.
$$

We call $\varphi$ **eventually surjective** if for every $B_0$-algebra $R$, every $d\ge1$ and every $b\in B_{R,d}$ there is an $n\ge1$ such that
$$
b^n\in\operatorname{im}(\varphi_{R,nd}).
$$


## Examples

**Squaring suffices.** In the opening example take $A=k[u]$ and $B=k[t]$. For any $k$-algebra $R$, every element of $B_{R,d}$ has the form $b=t^d\otimes r$. Since
$$
b^2=t^{2d}\otimes r^2=\varphi_{R,2d}(u^d\otimes r^2),
$$
the map is eventually surjective. It induces an isomorphism $\operatorname{Proj}k[t]\to\operatorname{Proj}k[u]$. Indeed, each scheme has a single standard open covering it, $D_+(t)$ or $D_+(u)$, and both degree-zero localizations are $k$.

**Coefficients in degree zero.** Where should we look for a preimage? Consider the inclusion $\mathbb R[x,y]\hookrightarrow\mathbb C[x,y]$ with both variables of degree one. The coefficient of $x^{n-1}y$ in $(x+iy)^n$ is $ni$, so no positive power belongs to the real polynomial ring. For $R=\mathbb C$, however, the map in the definition is the corresponding graded piece of
$$
\mathbb R[x,y]\otimes_{\mathbb R}\mathbb C
\xrightarrow{\sim}\mathbb C[x,y],\qquad
x\otimes1+y\otimes i\longmapsto x+iy.
$$
This remains an isomorphism after any further base change to a $\mathbb C$-algebra, so $n=1$ always works.

A surjective graded map induces a closed immersion on $\operatorname{Proj}$. Does eventual surjectivity suffice? In this example, the distinct closed points $[1:i]$ and $[1:-i]$ of $\mathbb P^1_{\mathbb C}$ have the same image in $\mathbb P^1_{\mathbb R}$, since $i$ and $-i$ have the same minimal polynomial $T^2+1$ over $\mathbb R$. The map is not even injective on the underlying spaces.

**Keeping just one coordinate.** Consider $\iota\colon k[x]\hookrightarrow k[x,y]$ with $\deg x=\deg y=1$. No positive power of $y$ has a preimage. Restricting the coordinates of $[x:y]$ along $\iota$ leaves only $x$. At $[0:1]$ all positive powers of this coordinate vanish, so they cannot generate a line.

![Keeping x gives a projective coordinate only on the open where x does not vanish.](#fig-1)
*At $[0:1]$ the homogeneous prime $(x)$ contracts to the irrelevant ideal of $k[x]$.*

This construction gives a morphism only on $D_+(x)$. Can it extend across $[0:1]$? Since $\operatorname{Proj}k[x]\cong\operatorname{Spec}k$, the structure morphism of the projective line gives such an extension.

## Properties

**Base change and composition.** If $A\otimes_{A_0}B_0\to B$ is surjective, right exactness of tensor products gives $n=1$ for every $R$. More generally, if $\varphi$ is eventually surjective, so is the map
$$
A\otimes_{A_0} S\longrightarrow B\otimes_{B_0}S
$$
for any $B_0$-algebra $S$. Indeed, every $S$-algebra $R$ is also a $B_0$-algebra. Extending scalars further to $R$ gives the same maps $\varphi_{R,d}$ as in the definition.

Now consider the composite of two eventually surjective maps $\varphi\colon A\to B$ and $\psi\colon B\to C$. Take a $C_0$-algebra $R$ and $c\in C_{R,d}$ with $d>0$. Applying the definition to $\psi$, choose $m\ge1$ and $b\in B_{R,md}$ with $c^m=\psi_{R,md}(b)$.

This $b$ may be a sum of pure tensors. Since $R$ is also a $B_0$-algebra, we can apply the condition for $\varphi$ to $b$ itself. Choose $n\ge1$ and $a\in A_{R,mnd}$ with $b^n=\varphi_{R,mnd}(a)$. Then
$$
c^{mn}=\psi_{R,mnd}(b^n)=(\psi\circ\varphi)_{R,mnd}(a).
$$

**Images of projective points.** How does an eventually surjective map $\varphi\colon A\to B$ induce a morphism $\operatorname{Proj}B\to\operatorname{Proj}A$? In the opening example, $t$ is a projective coordinate, but $k[u]$ has no nonzero elements in degree one. In degree two, the coordinate $t^2$ has the preimage $u$.

In general, an $R$-point of $\operatorname{Proj}B$ gives a ring map $B_0\to R$. Choose a representative in some degree $d>0$. Write $B^{(d)}=\bigoplus_{j\ge0}B_{jd}$ with $B_{jd}$ in degree $j$. A representative consists of an [[line-over-a-ring|$R$-line]] $L$ and a graded $R$-algebra map
$$
q\colon B^{(d)}\otimes_{B_0}R\longrightarrow\operatorname{Sym}_R(L)
$$
whose degree-one part $B_{R,d}\to L$ is surjective. Keeping only degrees divisible by $n$ gives a representative $(L^{\otimes n},q^{(n)})$ of the same point in degree $nd$. Two representatives define the same point if and only if, after passing to a common multiple of their degrees, an isomorphism of the resulting lines identifies their quotient maps.

Since $L$ is finitely generated, we can choose finitely many $b_i\in B_{R,d}$ whose images generate $L$. Choose an exponent for each $b_i$ as in the definition and let $n$ be a common multiple. Then all the $b_i^n$ have preimages in $A_{R,nd}$. In degree $nd$ consider the composite
$$
A^{(nd)}\otimes_{A_0}R\xrightarrow{\varphi^{(nd)}_R} B^{(nd)}\otimes_{B_0}R
\xrightarrow{q^{(n)}}\operatorname{Sym}_R(L^{\otimes n}).
$$
Why is the composite still surjective in degree one? Near each point of $\operatorname{Spec}R$, some $q(b_i)$ is a basis of $L$. Its $n$th power is a basis of $L^{\otimes n}$ and lies in the image of the composite, since $b_i^n$ has a preimage. This gives an $R$-point of $\operatorname{Proj}A$.

Passing to any further multiple of $nd$ simply restricts the composite to the corresponding degrees. Two representatives of the same point agree in some common degree. Taking a common multiple of this degree and the two degrees used in the construction makes the composites agree. Thus the result is independent of the representatives, generators and exponents chosen.

For a ring map $\alpha\colon R\to S$, the same $n$ works after base change of $q$ and $L$ to $S$. The construction therefore commutes with base change.

![The rows take images of projective points over R and S. The vertical arrows change scalars.](#fig-2)
*Both arrows labelled $\alpha_*$ denote base change. The quotient maps agree under the natural isomorphism $(L^{\otimes n})\otimes_R S\simeq(L\otimes_R S)^{\otimes n}$.*

## Connections

**Construction on standard opens.** If $\varphi$ merely preserves degrees, where is the induced map defined? Let $\mathfrak q$ be the homogeneous prime corresponding to a point of $\operatorname{Proj}B$. Its contraction $\varphi^{-1}(\mathfrak q)$ represents a point of $\operatorname{Proj}A$ exactly when it does not contain the [[irrelevant-ideal|irrelevant ideal]] $A_+$. Put $J=\varphi(A_+)B$. Contraction is then defined on the open
$$
G(\varphi)=\operatorname{Proj}B\setminus V_+(J).
$$
For a homogeneous $a\in A$ of positive degree, [[homogeneous-localization|homogeneous localization]] gives
$$
\begin{aligned}
\varphi_{(a)}\colon A_{(a)}&\longrightarrow B_{(\varphi(a))},\\
\frac{c}{a^m}&\longmapsto\frac{\varphi(c)}{\varphi(a)^m}.
\end{aligned}
$$
The induced morphisms agree on overlaps and glue to give $r_\varphi$ in the diagram.

![The localized ring map induces a morphism of standard opens in the opposite direction. The vertical maps are open immersions.](#fig-3)
*The upper left is the inverse image of the standard open on the right.*

Why does the construction with quotient lines also give $r_\varphi$ when $\varphi$ is eventually surjective? Take an $R$-point of $D_+(\varphi(a))$ and represent its image by the composite in degree $nd$. Let $c\in A_{m\deg a}$. To make the common degree of the numerator and denominator divisible by $nd$, choose $\ell\ge\max(1,m)$ such that $nd$ divides $\ell\deg a$ and write
$$
\frac{c}{a^m}=\frac{ca^{\ell-m}}{a^\ell}.
$$
Both now take values in the line $L^{\otimes(\ell\deg a/d)}$. The denominator has the same value $s$ as $\varphi(a)^\ell$ at the chosen point, so $s$ is a basis of this line. Write the numerator’s value uniquely as $rs$. Then $r\in R$ is the value of $\varphi(c)/\varphi(a)^m$ at this point.

**Criterion for a global map.** The closed subscheme $V_+(J)$ is isomorphic to $\operatorname{Proj}(B/J)$. For a homogeneous $b\in B$ of positive degree, the standard open $D_+(\bar b)$ in this scheme is empty precisely when $1=0$ in its degree-zero localization, that is, when some positive power of $b$ belongs to $J$. These opens cover $V_+(J)$, so
$$
G(\varphi)=\operatorname{Proj}B\quad\Longleftrightarrow\quad
B_+\subseteq\sqrt J.
$$
If $\varphi$ is eventually surjective, take $R=B_0$. Some power of each positive-degree homogeneous $b$ is a $B_0$-linear combination of elements of $\varphi(A_+)$ and hence belongs to $J$.

The converse fails. For instance, over a field $k$ of characteristic zero consider
$$
k[x^2,y^2]\hookrightarrow k[x,y],\qquad \deg x=\deg y=1.
$$
The radical of $(x^2,y^2)$ is $(x,y)$, yet $(x+y)^n$ contains the nonzero term $nx^{n-1}y$ for every $n\ge1$. No positive power of $x+y$ lies in the subring.

**[[relative-proj|Relative Proj]].** Let $\varphi\colon\mathcal A\to\mathcal B$ be a map of quasi-coherent graded algebras on a scheme $X$. Suppose that for each ring $R$ and each $x\in X(R)$ the map $\varphi(x)\colon\mathcal A(x)\to\mathcal B(x)$ is eventually surjective. Since the construction with quotient lines commutes with base change, it gives a morphism over $X$
$$
\operatorname{Proj}_X\mathcal B\longrightarrow\operatorname{Proj}_X\mathcal A.
$$

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[>=Latex]
  \fill[teal!8,rounded corners=3pt] (-2.35,1.52) rectangle (1.30,2.10);
  \draw[teal!65!black,very thick] (-2.18,1.81)--(1.52,1.81);
  \node[teal!65!black] at (-.55,2.44) {$D_+(x)\subset\mathbb P^1_k$};
  \draw[red!65!black,very thick,fill=white] (1.68,1.81) circle (3.3pt);
  \node[red!65!black] at (1.68,2.44) {$[0:1]$};
  \foreach \x in {-1.9,-.72,.46}{\draw[->,teal!65!black,thick] (\x,1.44)--(-.72,0.13);}
  \fill[teal!65!black] (-.72,0) circle (2.6pt);
  \node[below] at (-.72,-.10) {$\operatorname{Proj} k[x]$};
  \draw[red!65!black,thick,dashed] (1.68,1.55)--(1.68,0.38);
  \node[red!65!black,fill=white] at (1.68,.87) {$\times$};
  \node[red!65!black] at (1.68,-.12) {$(x)=k[x]_+$};
\end{tikzpicture}
```


```tikz fig-2
\begin{tikzcd}[column sep=4.25em,row sep=2.6em]
(\operatorname{Proj}B)(R)\arrow[r,"{(\operatorname{Proj}\varphi)_R}"]\arrow[d,"{\alpha_*}"'] & (\operatorname{Proj}A)(R)\arrow[d,"{\alpha_*}"]\\
(\operatorname{Proj}B)(S)\arrow[r,"{(\operatorname{Proj}\varphi)_S}"'] & (\operatorname{Proj}A)(S)
\end{tikzcd}
```

```tikz fig-3
\begin{tikzcd}[column sep=3.8em,row sep=2.2em]
D_+(\varphi(a))\arrow[r,"{\operatorname{Spec}\varphi_{(a)}}"]\arrow[d,hook]\arrow[dr,phantom,"\lrcorner",very near start] & D_+(a)\arrow[d,hook]\\
G(\varphi)\arrow[r,"{r_\varphi}"'] & \operatorname{Proj}A
\end{tikzcd}
```
