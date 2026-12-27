+++
order = 32
catalog_order = 105
related = ["quotient-line", "vector-bundle", "picard-group", "projective-line", "invertible-object"]
aliases = ["R-线", "R-line"]
glossary = ["I:line over a ring", "I:R-line"]
tags = ["GEL8", "G4TP", "GR8E"]
keywords = ["可逆模", "invertible module"]

[[references]]
author = "The Stacks Project Authors"
title = "Picard groups of rings"
url = "https://stacks.math.columbia.edu/tag/0AFW"
lang = "en"
locators = [{ locator = "Lemma 15.121.2" }]

[[references]]
author = "The Stacks Project Authors"
title = "Finite projective modules"
url = "https://stacks.math.columbia.edu/tag/00NV"
lang = "en"
locators = [{ locator = "Lemma 10.78.2" }]

[[references]]
author = "The Stacks Project Authors"
title = "Projective bundles"
url = "https://stacks.math.columbia.edu/tag/01OA"
lang = "en"
locators = [{ locator = "Section 27.21" }]
+++

# 环上的线

**环上的线**是域上一维向量空间的推广。设 $L$ 是域 $k$ 上的一维向量空间。选定基向量 $e$，就能把每个向量 $v$ 唯一地写成 $ae$。对任意 $u\in k^\times$，把基向量换成 $ue$ 后，同一向量的坐标就从 $a$ 变成了 $u^{-1}a$。

给定线性函数 $\ell\colon L\to k$，它在基向量上的值却从 $\ell(e)$ 变成了 $u\ell(e)$。计算 $\ell(v)$ 时，两个因子 $u^{-1}$ 和 $u$ 正好抵消。
$$
\ell(v)=a\ell(e)=(u^{-1}a)\ell(ue).
$$
记 $L^\vee=\operatorname{Hom}_k(L,k)$。求值给出线性映射
$$
L\otimes_k L^\vee\longrightarrow k,\qquad
v\otimes\ell\longmapsto\ell(v).
$$
对偶基向量 $e^\vee$ 满足 $e^\vee(e)=1$。求值把左边的基向量 $e\otimes e^\vee$ 送到右边的基向量 $1$，所以是同构。我们称 $L^\vee$ 为 $L$ 的张量逆。

把域换成交换环，有些模在开覆盖的每一片上都有基，却没有全局基。我们仍然可以问，这样的模有没有张量逆？

## 定义

设 $R$ 为交换环，$L$ 是经典 $R$-模。若存在 $R$-模 $M$ 使得
$$
L\otimes_R M\simeq R,
$$
则称 $L$ 为 **$R$ 上的线**，也叫**可逆 $R$-模**。这样的 $M$ 称为 $L$ 的张量逆，它同构于 $L$ 的对偶模 $L^\vee=\operatorname{Hom}_R(L,R)$。换言之，$L$ 是对称幺半范畴 $(\mathsf{Mod}_R,\otimes_R,R)$ 中的[[invertible-object|可逆对象]]。

## 等价刻画

交换环 $R$ 上的经典模 $L$ 是一条线，当且仅当它是秩一的[[finite-locally-free-module|有限局部自由模]]。这一条件有两种常用的表述。

1. $L$ 是有限生成投射模，且对每个素理想 $\mathfrak p$，都有 $L_{\mathfrak p}\cong R_{\mathfrak p}$。
2. 存在生成单位理想的 $f_1,\ldots,f_n\in R$，使得每个 $L_{f_i}$ 都是秩一自由 $R_{f_i}$-模。

**由张量逆选局部基.** 取同构 $\mu\colon L\otimes_R M\xrightarrow{\sim}R$，将 $1$ 的原像写成纯张量之和，记各项的像为 $f_i$。
$$
\begin{aligned}
\mu^{-1}(1)&=\sum_{i=1}^n e_i\otimes m_i,\\
f_i&=\mu(e_i\otimes m_i).
\end{aligned}
$$
由于 $\sum_i f_i=1$，对每个素理想 $\mathfrak p$，总有某个 $f_i\notin\mathfrak p$。因此主开集 $D(f_i)$ 覆盖 $\operatorname{Spec}R$。

固定一片 $D(f_i)$，令 $A=R_{f_i}$。记 $L_A=A\otimes_R L\cong L_{f_i}$，对 $M$ 也用同样的记号，并把局部化后的配对记为 $\mu_A$。由于 $f_i$ 在 $A$ 中可逆，可以把 $e_i\otimes m_i$ 的第二个因子除以 $f_i$。取
$$
e=e_i/1\in L_A,\qquad m=m_i/f_i\in M_A,
$$
就有 $\mu_A(e\otimes m)=1$。下面验证 $e$ 是 $L_A$ 的基。

取 $A$-线性映射 $s\colon A\to M_A$ 和 $b\colon M_A\to A$，令 $s(a)=am$，$b(y)=\mu_A(e\otimes y)$。因为 $b(m)=1$，所以 $b$ 是 $s$ 的左逆。与 $L_A$ 作张量积后，这个关系仍然成立。

![先将局部化后的模中的元素与 m 作张量积，再沿横箭头取回原来的元素，或向下经配对取它在 A 中的坐标。](#fig-1)
*上方两条箭头的复合为 $\mathrm{id}_{L_A}$。沿第一条横箭头再向下，就得到斜边所示的 $c(x)=\mu_A(x\otimes m)$。*

由于 $1\otimes s$ 有左逆 $1\otimes b$，它是单射。再与同构 $\mu_A$ 复合，得到的 $c$ 也是单射。又因为 $c(e)=1$，$c$ 还是满射。它的逆映射把 $a\in A$ 送到 $ae$，所以 $e$ 确实是基。

**由局部基找张量逆.** 反过来，若 $L$ 在上述开覆盖的每一片上都自由且秩为一，则 $L$ 是有限生成投射模。它是有限秩自由模的直和项，因而取对偶与局部化交换。在每一片上，我们都可以像开头那样，用基和对偶基验证求值是同构。由于这些开集覆盖了整个谱，求值也就给出了 $R$-模的同构
$$
L\otimes_R L^\vee\xrightarrow{\sim}R,\qquad
x\otimes\ell\longmapsto\ell(x).
$$
若已给定配对同构 $\mu\colon L\otimes_R M\xrightarrow{\sim}R$，则 $y\mapsto\mu(-\otimes y)$ 给出同构 $M\cong L^\vee$，这也可以逐片验证。

## 例子

**平凡线.** $R$ 本身是线，$1$ 是它的基。与 $R$ 同构的线称为平凡线。若 $e$ 生成 $R$-模 $L$，则 $r\mapsto re$ 是满射。要使 $e$ 成为基，还须从 $re=0$ 推出 $r=0$。若已知 $L$ 是线，这个条件自动成立，因为在每一片上，生成元与局部基只相差一个单位。

一般的模就未必如此。例如，设 $k$ 是域。在 $S=k[x,y]/(xy)$ 中，理想 $(x)$ 由 $x$ 生成，非零元 $y$ 却满足 $yx=0$。在 $\mathfrak m=(x,y)$ 处局部化后，$y/1$ 仍非零，因为消去 $y$ 的元素都在 $(x)\subseteq\mathfrak m$ 中。于是 $y/1$ 消去整个 $(x)_{\mathfrak m}$，这个模不可能同构于 $S_{\mathfrak m}$。因此主理想 $(x)$ 不是线。

**秩随分支而变.** 在 $R=k\times k$ 上，$L=k\times k^2$ 是有限生成投射模，但在两个连通分支上的秩分别为 $1$ 和 $2$。这时 $L\otimes_R L^\vee\simeq k\times k^4\not\simeq R$。

**没有全局基的线.** 令 $\alpha=\sqrt{-5}$，在 $R=\mathbb Z[\alpha]$ 中取理想 $I=(2,1+\alpha)$。由于 $2$ 和 $3$ 生成单位理想，$D(2)$ 与 $D(3)$ 覆盖 $\operatorname{Spec}R$。在 $D(2)$ 上，$2$ 可逆，所以它生成 $I_2$。在 $D(3)$ 上，我们有
$$
2=\frac{1-\alpha}{3}(1+\alpha),
$$
所以 $1+\alpha$ 生成 $I_3$。由于 $R$ 是整环，$2$ 是 $I_2$ 的基，$1+\alpha$ 是 $I_3$ 的基。这就证明了 $I$ 是一条线。

把这两片上选定的基分别记为 $e_2=2$ 和 $e_3=1+\alpha$。在交集 $D(6)$ 上，有 $e_3=ue_2$，其中 $u$ 是 $R_6$ 的单位。像开头一样，同一元素 $z=a_2e_2=a_3e_3\in I_6$ 的坐标满足 $a_3=u^{-1}a_2$。

![在 D(2) 和 D(3) 的交集 D(6) 上，基从 2 换成 1+α 时乘以 u，同一元素的坐标则乘以 u 的逆元。](#fig-2)
*在 $D(6)$ 上，上方的箭头表示基向量乘以 $u=(1+\alpha)/2$，下方的箭头表示坐标乘以 $u^{-1}=(1-\alpha)/3$。*

若 $I$ 有全局基，它就是主理想。先算 $I$ 在 $R$ 中的指数。在 $R/I$ 中，$2=0$ 且 $\alpha=-1$。把 $\alpha$ 换成 $-1$ 再模去 $2$，就得到同构 $R/I\cong\mathbb F_2$，所以指数是 $2$。

假设 $I=(a+b\alpha)$，其中 $a,b\in\mathbb Z$。乘以 $a+b\alpha$ 的映射把 $R$ 映到 $I$ 上。在 $\mathbb Z$-基 $1,\alpha$ 下，它的矩阵和行列式分别为
$$
\begin{pmatrix}a&-5b\\ b&a\end{pmatrix},\qquad a^2+5b^2.
$$
行列式的绝对值等于这个指数。但 $a^2+5b^2=2$ 没有整数解，所以 $I$ 没有全局基。

这条线的张量平方却有全局基。先算理想的平方。由于 $4$、$2(1+\alpha)$ 和 $(1+\alpha)^2=2(\alpha-2)$ 都是 $2$ 的倍数，$I^2\subseteq(2)$。又有 $1-\alpha=2-(1+\alpha)\in I$，所以
$$
2=(1+\alpha)(1-\alpha)-4\in I^2.
$$
因此 $I^2=(2)$。在 $D(i)$ 上（$i=2,3$），乘法 $I\otimes_R I\to I^2$ 把基 $e_i\otimes e_i$ 送到基 $e_i^2$，所以乘法是同构。上面的等式还给出了 $I\otimes_R I$ 的全局基
$$
(1+\alpha)\otimes(1-\alpha)-2\otimes 2.
$$
它恰好映到 $(2)$ 的基 $2$。

## 性质

**自同态.** 对一条线 $L$，每个自同态都是乘以唯一的纯量。下面的第一个同构来自 $L$ 的有限投射性，第二个同构由求值给出。
$$
\operatorname{End}_R(L)\simeq L^\vee\otimes_R L\simeq R.
$$
其中可逆的自同态恰好对应单位，故 $\operatorname{Aut}_R(L)\cong R^\times$。

**[[extension-of-scalars|纯量扩张]].** 若 $L,M$ 互为张量逆，则沿任意交换环同态 $R\to S$ 扩张纯量后，它们仍互为张量逆。
$$
\begin{aligned}
&(S\otimes_R L)\otimes_S(S\otimes_R M)\\
&\quad\simeq S\otimes_R(L\otimes_R M)
\simeq S.
\end{aligned}
$$

## 关联

**线的分类.** 线的同构类在张量积下构成 [[picard-group|Picard 群]] $\operatorname{Pic}(R)$。前例中 $I$ 没有全局基，$I\otimes_R I$ 却有，所以 $[I]$ 的阶恰为 $2$。

若还保留线之间的同构，就得到线的群胚。在 $L$ 处取环路，得到自同构群 $R^\times$。每条线的局部基组成 $\mathbb G_m$-主丛，反过来可以沿这样的主丛粘合平凡线。由忠实平坦下降，线的群胚随 $R$ 变化给出分类叠 $B\mathbb G_m$。

对 $\mathbb E_\infty$-环谱，相应的 Picard 生象由全体张量可逆模和它们之间的等价组成。

**[[projective-line|射影直线]]上的点.** 回到 $R=\mathbb Z[\alpha]$ 中的理想 $I=(2,1+\alpha)$，其中 $\alpha=\sqrt{-5}$。这两个生成元给出满射
$$
p\colon R^2\twoheadrightarrow I,\qquad
(a,b)\longmapsto 2a+(1+\alpha)b.
$$
这条[[quotient-line|商线]]代表射影直线的 $R$-点。选定局部基后，两个生成元在这组基下的坐标就给出这个点的齐次坐标。
$$
\begin{array}{c|c|c}
 & D(2) & D(3)\\ \hline
e & 2 & 1+\alpha\\
{[x:y]} &
[1:\frac{1+\alpha}{2}] & [\frac{1-\alpha}{3}:1]
\end{array}
$$
在 $D(6)$ 上，第一对坐标同乘 $u^{-1}$ 就得到第二对。若有一对生成单位理想的全局坐标，它们就给出满射 $R^2\to R$。要与 $p$ 代表同一点，必须有同构 $I\cong R$ 使两条商映射相容，但 $I$ 没有全局基。

把 $2$ 和 $1+\alpha$ 看成 $R$ 中的元素，模 $I$ 后两者都为零。这个射影点又怎样限制到剩余域 $\kappa=R/I$ 上？沿 $R\to\kappa$ 扩张纯量，就是对每个模 $N$ 取 $N/IN$。由于 $p$ 的目标是 $I$，扩张纯量后它的目标就变成了
$$
I\otimes_R\kappa\cong I/I^2.
$$

![将商线限制到剩余域上，得到从二维向量空间到商空间 I/I² 的满射。](#fig-3)
*左边把两个坐标分别模去 $I$，右边把 $x\in I$ 送到 $x+I^2$。下方的映射仍是满射。*

由于 $I^2=(2)$，$2$ 在 $I/I^2$ 中的类为零，$1+\alpha$ 的类却非零。取 $1+\alpha$ 的类作基，得到的点就是 $[0:1]$。因为 $3\notin I$，还可以用 $D(3)$ 上的坐标核对。把 $\alpha=-1$ 代入后再模去 $2$，第一项 $(1-\alpha)/3$ 恰好变成零。

# line over a ring

A **line over a ring** generalizes a one-dimensional vector space over a field. Let $L$ be a one-dimensional vector space over a field $k$ and choose a basis vector $e$. Each $v\in L$ has a unique expression $v=ae$. Replacing $e$ by $ue$ for some $u\in k^\times$ changes the coordinate of $v$ from $a$ to $u^{-1}a$.

A linear functional $\ell\colon L\to k$ takes the value $u\ell(e)$ on the new basis vector. The factors $u^{-1}$ and $u$ cancel when we evaluate $\ell$ at $v$.
$$
\ell(v)=a\ell(e)=(u^{-1}a)\ell(ue).
$$
Write $L^\vee=\operatorname{Hom}_k(L,k)$. Evaluation gives a linear map
$$
L\otimes_k L^\vee\longrightarrow k,\qquad
v\otimes\ell\longmapsto\ell(v).
$$
The dual basis vector $e^\vee$ satisfies $e^\vee(e)=1$, so evaluation sends the basis vector $e\otimes e^\vee$ to $1$. Hence evaluation is an isomorphism, and $L^\vee$ is a tensor inverse of $L$.

Over a commutative ring, a module can have a basis on each member of an open cover without having a global basis. We can still ask whether the module has a tensor inverse.

## Definition

Let $R$ be a commutative ring and $L$ a classical $R$-module. If there is an $R$-module $M$ with
$$
L\otimes_R M\simeq R,
$$
we call $L$ a **line over $R$** or an **invertible $R$-module**. Such an $M$ is a tensor inverse of $L$ and is isomorphic to the dual of $L$, namely $L^\vee=\operatorname{Hom}_R(L,R)$. Equivalently, $L$ is an [[invertible-object|invertible object]] in the symmetric monoidal category $(\mathsf{Mod}_R,\otimes_R,R)$.

## Equivalent characterizations

A classical module $L$ over a commutative ring $R$ is a line if and only if it is a [[finite-locally-free-module|finite locally free module]] of rank one. There are two useful ways to state this condition.

1. $L$ is finitely generated projective and $L_{\mathfrak p}\cong R_{\mathfrak p}$ for every prime $\mathfrak p$.
2. There are $f_1,\ldots,f_n\in R$ generating the unit ideal such that each $L_{f_i}$ is free of rank one over $R_{f_i}$.

**From a tensor inverse to local bases.** Choose an isomorphism $\mu\colon L\otimes_R M\xrightarrow{\sim}R$. Write the preimage of $1$ as a sum of pure tensors and let $f_i$ be the image of the $i$th term.
$$
\begin{aligned}
\mu^{-1}(1)&=\sum_{i=1}^n e_i\otimes m_i,\\
f_i&=\mu(e_i\otimes m_i).
\end{aligned}
$$
Since the $f_i$ sum to $1$, each prime ideal omits at least one of them. Hence the principal opens $D(f_i)$ cover $\operatorname{Spec}R$.

Fix one open $D(f_i)$ and put $A=R_{f_i}$. Write $L_A=A\otimes_R L\cong L_{f_i}$ and similarly for $M_A$. Denote the localized pairing by $\mu_A$. Since $f_i$ is a unit in $A$, we can divide the second factor of $e_i\otimes m_i$ by $f_i$. Set
$$
e=e_i/1\in L_A,\qquad m=m_i/f_i\in M_A.
$$
Then $\mu_A(e\otimes m)=1$. We will show that $e$ is a basis of $L_A$.

Define $A$-linear maps $s\colon A\to M_A$ and $b\colon M_A\to A$ by $s(a)=am$ and $b(y)=\mu_A(e\otimes y)$. Since $b(m)=1$, the map $b$ is a left inverse of $s$. This remains true after tensoring with $L_A$.

![The first horizontal map tensors an element with m. The second recovers that element, while the downward map gives its coordinate in A.](#fig-1)
*The composite along the top row is $\mathrm{id}_{L_A}$. Going right and then down gives the diagonal map $c(x)=\mu_A(x\otimes m)$.*

The map $1\otimes s$ is injective because it has a left inverse $1\otimes b$. Its composite $c$ with the isomorphism $\mu_A$ is therefore injective as well. Since $c(e)=1$, the map $c$ is also surjective. Its inverse sends $a$ to $ae$, so $e$ is a basis of $L_A$.

**From local bases to a tensor inverse.** Conversely, if $L$ is free of rank one on each open in such a cover, it is finitely generated projective. As $L$ is a direct summand of a finite free module, taking its dual commutes with localization. On each open, the calculation with a basis and its dual shows that evaluation is an isomorphism. Since the opens cover the spectrum, evaluation gives an isomorphism over $R$
$$
L\otimes_R L^\vee\xrightarrow{\sim}R,\qquad
x\otimes\ell\longmapsto\ell(x).
$$
Given a pairing $\mu\colon L\otimes_R M\xrightarrow{\sim}R$, the same local calculation shows that $y\mapsto\mu(-\otimes y)$ gives an isomorphism $M\cong L^\vee$.

## Examples

**The trivial line.** The module $R$ has basis $1$. A line is trivial if it is isomorphic to $R$. If $e$ generates an $R$-module $L$, the map $r\mapsto re$ is surjective. For $e$ to be a basis we also need $re=0$ to imply $r=0$. This holds automatically for a line, since on each open a generator differs from a local basis by a unit.

For a general module, a generator need not be a basis. Let $k$ be a field and take $S=k[x,y]/(xy)$. The element $x$ generates the ideal $(x)$, yet $yx=0$ with $y\ne0$. Localizing at $\mathfrak m=(x,y)$ leaves $y/1$ nonzero since the annihilator of $y$ is $(x)\subseteq\mathfrak m$. Thus the nonzero element $y/1$ annihilates all of $(x)_{\mathfrak m}$, which cannot be isomorphic to $S_{\mathfrak m}$. The principal ideal $(x)$ is therefore not a line.

**Rank can vary across components.** Over $R=k\times k$, the finitely generated projective module $L=k\times k^2$ has ranks $1$ and $2$ on the two components. Here $L\otimes_R L^\vee\simeq k\times k^4\not\simeq R$.

**A line without a global basis.** Put $\alpha=\sqrt{-5}$ and take the ideal $I=(2,1+\alpha)$ of $R=\mathbb Z[\alpha]$. Since $2$ and $3$ generate the unit ideal, the opens $D(2)$ and $D(3)$ cover $\operatorname{Spec}R$. On $D(2)$ the element $2$ is a unit, so it generates $I_2$. On $D(3)$ we have
$$
2=\frac{1-\alpha}{3}(1+\alpha),
$$
so $1+\alpha$ generates $I_3$. Since $R$ is a domain, each of these nonzero generators is a basis on its open set. Thus $I$ is a line.

Write $e_2=2$ and $e_3=1+\alpha$ for these local bases. On the overlap $D(6)$ we have $e_3=ue_2$ for a unit $u\in R_6$. As in the opening example, the coordinates of the same element $z=a_2e_2=a_3e_3\in I_6$ satisfy $a_3=u^{-1}a_2$.

![Changing the local basis by a unit on the overlap changes the coordinate by the inverse unit.](#fig-2)
*On $D(6)$ the upper arrow multiplies the basis vector by $u=(1+\alpha)/2$. The lower arrow multiplies the coordinate by $u^{-1}=(1-\alpha)/3$.*

A global basis of $I$ would make it principal. In $R/I$ we have $2=0$ and $\alpha=-1$, so evaluation at $-1$ modulo $2$ identifies $R/I$ with $\mathbb F_2$. Hence $I$ has index $2$ in $R$.

Suppose $I=(a+b\alpha)$ for integers $a,b$. Multiplication by $a+b\alpha$ maps $R$ onto $I$. In the $\mathbb Z$-basis $1,\alpha$ its matrix and determinant are
$$
\begin{pmatrix}a&-5b\\ b&a\end{pmatrix},\qquad a^2+5b^2.
$$
The absolute value of the determinant equals the index of $I$ in $R$. But $a^2+5b^2=2$ has no integer solutions, so $I$ has no global basis.

Its tensor square does have a global basis. To see this, first compute $I^2$. Its generators $4$, $2(1+\alpha)$ and $(1+\alpha)^2=2(\alpha-2)$ are all multiples of $2$, so $I^2\subseteq(2)$. Also $1-\alpha=2-(1+\alpha)\in I$, so
$$
2=(1+\alpha)(1-\alpha)-4\in I^2.
$$
Thus $I^2=(2)$. On each $D(i)$ for $i=2,3$, multiplication $I\otimes_R I\to I^2$ takes the basis vector $e_i\otimes e_i$ to the basis vector $e_i^2$. Hence multiplication is an isomorphism. The identity above gives a global basis vector for $I\otimes_R I$,
$$
(1+\alpha)\otimes(1-\alpha)-2\otimes 2.
$$
Its image is the basis vector $2$ of $(2)$.

## Properties

**Endomorphisms.** Every endomorphism of a line $L$ is multiplication by a unique scalar. The first isomorphism below holds because $L$ is finitely generated projective. The second is evaluation.
$$
\operatorname{End}_R(L)\simeq L^\vee\otimes_R L\simeq R.
$$
The invertible endomorphisms correspond to units, so $\operatorname{Aut}_R(L)\cong R^\times$.

**[[extension-of-scalars|Extension of scalars]].** Extending scalars along any homomorphism of commutative rings $R\to S$ preserves tensor inverses. If $L$ and $M$ are inverse to one another, then
$$
\begin{aligned}
&(S\otimes_R L)\otimes_S(S\otimes_R M)\\
&\quad\simeq S\otimes_R(L\otimes_R M)
\simeq S.
\end{aligned}
$$

## Connections

**Classifying lines.** Isomorphism classes of lines form the [[picard-group|Picard group]] $\operatorname{Pic}(R)$ under tensor product. In the example above $I$ has no global basis but $I\otimes_R I$ does. Thus $[I]$ has order two.

Keeping the isomorphisms between lines gives a groupoid. The loop space at $L$ is its automorphism group $R^\times$. Local bases of a line form a $\mathbb G_m$-torsor. Conversely, one can descend the trivial line along such a torsor. By faithfully flat descent these groupoids define the classifying stack $B\mathbb G_m$ as $R$ varies.

For an $\mathbb E_\infty$-ring spectrum the analogous Picard anima consists of all tensor-invertible modules and the equivalences between them.

**Points of the [[projective-line|projective line]].** Return to the ideal $I=(2,1+\alpha)$ in $R=\mathbb Z[\alpha]$, where $\alpha=\sqrt{-5}$. Its two generators give a surjection
$$
p\colon R^2\twoheadrightarrow I,\qquad
(a,b)\longmapsto 2a+(1+\alpha)b.
$$
This [[quotient-line|quotient line]] represents an $R$-point of the projective line. In each local basis the coordinates of the two generators form a pair of homogeneous coordinates for the point.
$$
\begin{array}{c|c|c}
 & D(2) & D(3)\\ \hline
e & 2 & 1+\alpha\\
{[x:y]} & [1:\frac{1+\alpha}{2}] & [\frac{1-\alpha}{3}:1]
\end{array}
$$
On $D(6)$, multiplying the first pair by $u^{-1}$ gives the second. A single pair of global coordinates generating the unit ideal would give a surjection $R^2\to R$. For this surjection and $p$ to represent the same point, an isomorphism $I\cong R$ would have to identify the two quotient maps. But $I$ has no global basis.

As elements of $R$, both $2$ and $1+\alpha$ vanish modulo $I$. What happens to the projective point over the residue field $\kappa=R/I$? Extending scalars along $R\to\kappa$ takes a module $N$ to $N/IN$. Since the target of $p$ is $I$, its new target is
$$
I\otimes_R\kappa\cong I/I^2.
$$

![Extending scalars to the residue field gives a surjection onto the ideal modulo its square.](#fig-3)
*The map on the left reduces both coordinates modulo $I$. The one on the right sends $x\in I$ to $x+I^2$. The bottom map is still surjective.*

Since $I^2=(2)$, the class of $2$ in $I/I^2$ vanishes while that of $1+\alpha$ does not. Taking the class of $1+\alpha$ as a basis gives the point $[0:1]$. Since $3\notin I$, we can also check this in the coordinates on $D(3)$. Substituting $\alpha=-1$ and reducing modulo $2$ makes the first coordinate $(1-\alpha)/3$ vanish.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=3em,row sep=2.4em]
L_A\arrow[r,"{1\otimes s}"]\arrow[dr,"c"',teal!70!black] &
L_A\otimes_A M_A \arrow[r,"{1\otimes b}"]\arrow[d,"\mu_A","\sim"'] & L_A \\
& A &
\end{tikzcd}
```

```tikz fig-2
\begin{tikzpicture}[>=Latex]
  \fill[teal!7,rounded corners=5pt] (-3,0.3) rectangle (0.75,1.1);
  \fill[teal!7,rounded corners=5pt] (-0.75,0.3) rectangle (3,1.1);
  \fill[red!9] (-0.75,0.3) rectangle (0.75,1.1);
  \draw[teal!65!black,rounded corners=5pt] (-3,0.3) rectangle (0.75,1.1);
  \draw[teal!65!black,rounded corners=5pt] (-0.75,0.3) rectangle (3,1.1);
  \node at (-1.88,0.7) {$D(2)$};
  \node[text=red!60!black] at (0,0.7) {$D(6)$};
  \node at (1.88,0.7) {$D(3)$};
  \node (a) at (-1.88,-0.3) {$e_2=2$};
  \node (b) at (1.88,-0.3) {$e_3=1+\alpha$};
  \node (c) at (-1.88,-1.25) {$a_2$};
  \node (d) at (1.88,-1.25) {$a_3$};
  \draw[->,thick,teal!65!black] (a.east) -- node[above] {$\cdot\,u$} (b.west);
  \draw[->,thick,red!65!black] (c.east) -- node[above] {$\cdot\,u^{-1}$} (d.west);
  \node at (0,-2.0) {$z=a_2e_2=a_3e_3\in I_6$};
\end{tikzpicture}
```

```tikz fig-3
\begin{tikzcd}[column sep=4.5em,row sep=2.7em]
R^2\arrow[r,two heads,"p"]\arrow[d,two heads,"\bmod I"']&I\arrow[d,two heads,"{\bmod I^2}"]\\
\kappa^2\arrow[r,two heads,"{p\otimes_R\kappa}"']&I/I^2
\end{tikzcd}
```
