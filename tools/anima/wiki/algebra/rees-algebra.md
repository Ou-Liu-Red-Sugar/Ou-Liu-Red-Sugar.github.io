+++
order = 15
catalog_order = 155
related = ["associated-graded-algebra", "blowup", "relative-proj", "deformation-to-the-normal-cone", "derived-rees-algebra"]
glossary = ["I:Rees algebra"]

[[references]]
author = "The Stacks Project Authors"
title = "Blowing up"
url = "https://stacks.math.columbia.edu/tag/01OF"
lang = "en"
locators = [{ locator = "§31.33 (Tag 01OF)" }]
+++

# Rees 代数

若 $x$ 属于理想 $I$，那么 $x^2$ 既在 $I$ 中，又在 $I^2$ 中。添一个变元 $z$，用它的指数标明理想的幂次，就可以把 $I$ 中的 $x^2$ 写成 $x^2z$，把 $I^2$ 中的 $x^2$ 写成 $x^2z^2$。

这种记法与乘法相容。若 $a\in I^m$，$b\in I^n$，则 $ab\in I^{m+n}$，相应地有
$$
(az^m)(bz^n)=(ab)z^{m+n}.
$$
把 $I$ 的各次幂这样放在一起，就得到 $I$ 的 **Rees 代数**。

## 定义

设 $A$ 是交换环，$I\subseteq A$ 是理想，约定 $n\le0$ 时 $I^n=A$。在 $A[z]$ 中，令 $A$ 中的元素为零次，$z$ 为一次。$I$ 的 **Rees 代数**是分次 $A$-代数
$$
\mathcal R_A(I)=\bigoplus_{n\ge0}I^nz^n\subseteq A[z].
$$

令 $t$ 的次数为 $-1$。$I$ 的**扩展 Rees 代数**是 Laurent 多项式环 $A[t,t^{-1}]$ 中的分次子代数
$$
\mathcal R_A^{\mathrm{ext}}(I)
=\bigoplus_{n\in\mathbb Z} I^nt^{-n}
=A[t,I/t].
$$
这里 $I/t$ 指所有 $a/t$（$a\in I$）。将 $z$ 认作 $t^{-1}$，非负次部分就是 $\mathcal R_A(I)$。

## 例子

$I^n$ 由 $I$ 中元素的 $n$ 重乘积生成，因此 $\mathcal R_A(I)$ 作为 $A$-代数由一次分量 $Iz$ 生成。若 $I=(a_1,\ldots,a_r)$，只要取 $a_1z,\ldots,a_rz$ 即可。

**在原点爆破仿射平面.** 取域 $k$，令 $A=k[x,y]$，$I=(x,y)$。记 $u=xz$，$v=yz$。这两个生成元之间有哪些关系？由于 $xv=yu$，有满射
$$
k[x,y,u,v]/(xv-yu)\longrightarrow\mathcal R_A(I).
$$
使 $x$ 可逆后，可以消去 $v$，又有 $z=u/x$，于是两边都得到 $k[x,x^{-1},y,u]$。所以对原映射核中的每个元素 $h$，都存在 $n\ge0$ 使 $x^nh=0$。左边的环是整环，因为 $xv-yu$ 是关于 $v$ 的本原一次多项式，因而不可约。又因 $x\ne0$，核只能是零。

取 $\operatorname{Proj}\mathcal R_A(I)$ 就得到平面在原点的[[blowup|爆破]]。设 $R$ 是 $k$-代数，给定平面的 $R$-点 $(a,b)$。爆破在 $(a,b)$ 上方的 $R$-点与下述商线的同构类一一对应。设商映射为
$$
R^2\twoheadrightarrow L,\qquad e_1\mapsto u,\quad e_2\mapsto v.
$$
这里 $e_1,e_2$ 是标准基，$L$ 是[[line-over-a-ring|环上的线]]。我们仍用 $u,v$ 表示两个一次生成元在 $L$ 中的像。由 $xv=yu$，这两个像须满足 $av=bu$。

若 $(a,b)$ 落在原点的开补集中，即 $aR+bR=R$，则 $D(a),D(b)$ 覆盖 $\operatorname{Spec}R$。在 $D(a)$ 上，$v=(b/a)u$，所以 $u$ 生成 $L$。同理，在 $D(b)$ 上，$u=(a/b)v$，所以 $v$ 生成 $L$。这两处的比值在交集上互为倒数，因而方向唯一确定为 $[u:v]=[a:b]$。若 $a=b=0$，则 $av=bu$ 自动成立，任意商线都可以。

在坐标卡 $D_+(u)$ 上，$u$ 生成这条线，因而可以写 $v=su$。方程 $xv=yu$ 就化为 $y=xs$。在这张卡上，爆破态射 $\pi$ 是
$$
(x,s)\longmapsto (x,xs).
$$
直线 $y=cx$ 在这张卡上的原像由 $x(s-c)=0$ 给出。除去原点的原像后，$x$ 可逆，方程就化为 $s=c$。取闭包得到这条直线的[[strict-transform|严格变换]]。下图画出 $k=\mathbb R$ 时的三条直线。

![上图的三条水平线在红线上截出三点。投影到下图后，三点都落到原点。](#fig-1)
*在这张卡上，例外除子 $E$ 由 $x=0$ 给出。三条严格变换在 $E$ 上截出三个不同的点，分别对应三个斜率。*

竖直方向在哪里？它对应的点 $[0:1]$ 落在另一张卡 $D_+(v)$ 上。这张卡用 $r=u/v$ 和 $y$ 作坐标，满足 $x=ry$，竖直方向对应 $r=0$。两张卡在原点上方各给出一条仿射直线，沿 $rs=1$ 粘合起来，就得到整个[[exceptional-divisor|例外除子]] $E\cong\mathbb P^1_k$。

**尖点处的二次关系.** 在平面例中，关系 $xv-yu=0$ 对 $u,v$ 是一次的。现在改取 $B=k[x,y]/(y^2-x^3)$ 和 $I=(x,y)\subset B$。仍记 $u=xz$，$v=yz$。除了两条一次关系
$$
xv-yu=0,\qquad yv-x^2u=0,
$$
还有一条二次关系
$$
v^2-xu^2=(y^2-x^3)z^2=0.
$$

若只对 $u,v$ 加上所有一次关系，就得到对称代数 $\operatorname{Sym}_B(I)$。沿 $B\to B/I=k$ 作基变换，得到
$$
\operatorname{Sym}_B(I)\otimes_B k
\cong\operatorname{Sym}_k(I/I^2)=k[u,v].
$$
这是因为尖点的方程没有一次项，$x,y$ 的类构成 $I/I^2$ 的一组基。在这个多项式环里，$v^2-xu^2$ 的像 $v^2$ 不为零。因此二次关系不能由一次关系推出。

## 性质

**与对称代数的关系.** 对任意理想 $I\subseteq A$，由于 $Iz$ 生成 Rees 代数，有分次满射
$$
\operatorname{Sym}_A(I)\twoheadrightarrow\mathcal R_A(I),
\qquad a\longmapsto az\quad(a\in I).
$$
尖点例说明它的核可以非零。

**相伴分次代数与形变.** 在尖点的例子里，我们把对称代数限制到了尖点上。一般地，沿 $A\to A/I$ 对 Rees 代数作基变换，每个 $I^n$ 就变成 $I^n/I^{n+1}$，从而得到[[associated-graded-algebra|相伴分次代数]]。
$$
\mathcal R_A(I)\otimes_A(A/I)\cong\operatorname{gr}_I A.
$$

在扩展 Rees 代数 $D=\mathcal R_A^{\mathrm{ext}}(I)$ 中，乘以 $t$ 使次数降低一。对 $n\ge0$，它给出
$$
I^{n+1}t^{-n-1}\longrightarrow I^nt^{-n},
\qquad at^{-n-1}\longmapsto at^{-n}.
$$
所以在模去 $t$ 后，第 $n$ 次分量的系数就从 $I^n$ 变为 $I^n/I^{n+1}$。负次分量都在 $tD$ 中。另一方面，若使 $t$ 可逆，就能取 $t^{-1}$ 的任意幂，系数也可任取。于是
$$
D/(t)\cong\operatorname{gr}_I A,\qquad
D[t^{-1}]=A[t,t^{-1}].
$$
设 $X=\operatorname{Spec}A$，$Z=\operatorname{Spec}(A/I)$，记[[normal-cone|法锥]]为 $C_{Z/X}=\operatorname{Spec}(\operatorname{gr}_I A)$。对这两个等式取谱，就得到形变空间 $\mathcal D=\operatorname{Spec}D$ 在 $t=0$ 处的纤维和在 $t$ 可逆处的限制。

![形变空间沿零点和乘法群到参数轴的两个浸入拉回，分别得到法锥和 X 与乘法群的积。](#fig-2)
*两个方块都是拉回方块。左上角的法锥 $C_{Z/X}$ 是零纤维，右上角的 $X\times\mathbb G_m$ 是这个族在 $t$ 可逆处的限制。*

特别地，$t=1$ 处的纤维是 $X$。这族概形称为[[deformation-to-the-normal-cone|形变到法锥]]。

**基变换.** 环同态 $A\to A'$ 给出分次满射
$$
\mathcal R_A(I)\otimes_A A'\twoheadrightarrow\mathcal R_{A'}(IA').
$$
第 $n$ 次分量的映射把 $a\otimes b$ 送到 $ab\in(IA')^n$。为求它的核，对 $0\to I^n\to A\to A/I^n\to0$ 应用 $\operatorname{Tor}$ 长正合列。由于 $\operatorname{Tor}_1^A(A,A')=0$，得到短正合列
$$
0\to\operatorname{Tor}_1^A(A/I^n,A')
\to I^n\otimes_A A'\to(IA')^n\to0.
$$
这里 $(IA')^n$ 正是 $I^n\otimes_A A'\to A'$ 的像。若 $A'$ 在 $A$ 上[[flatness|平坦]]，$\operatorname{Tor}_1$ 项为零，故分次满射是同构。

例如取 $A=k[x]$，$I=(x)$，$A'=A/I=k$。在一次分量 $I/I^2$ 中，$u=(xz)\otimes1$ 对应于 $x$ 的非零类。虽然 $x$ 在 $A'$ 中为零，但 $z$ 本身不属于 Rees 代数，不能在其中把 $xz$ 拆成两个因子 $x$ 和 $z$。另一方面，$IA'=0$，故比较映射是
$$
k[u]\longrightarrow k,\qquad u\longmapsto0.
$$

## 关联

**爆破与例外除子.** 设拟凝聚理想层 $\mathcal I$ 定义闭子概形 $Z\hookrightarrow X$。由于局部化平坦，各仿射开集上的 Rees 代数能粘合成分次代数层 $\mathcal R_X(\mathcal I)$。对它取[[relative-proj|相对 Proj]] 就得到爆破。例外除子 $E$ 是中心 $Z$ 的原像。

![爆破态射沿中心 Z 到 X 的闭浸入拉回，所得概形为例外除子 E。](#fig-e)
*这是拉回方块。爆破的一个 $R$-点 $p$ 落在 $E$ 上，当且仅当 $\pi(p)\in Z(R)$。*

相对 Proj 与基变换相容。把 $\mathcal R_X(\mathcal I)$ 限制到 $Z$ 就得到相伴分次代数，故
$$
E\cong\operatorname{Proj}_Z(\operatorname{gr}_{\mathcal I}\mathcal O_X).
$$
这里先在 $X$ 上构造 Rees 代数，再把所得代数限制到 $Z$。若先把理想扩张到 $Z$，就会得到零理想，它的 Rees 代数只有零次分量。

**导出 Rees 代数.** 从形变空间出发，可以构造与导出基变换相容的 Rees 代数。设 $Z\to X$ 是导出闭浸入。给定 $T\to X\times\mathbb A^1$，记 $T_0$ 为 $T$ 在 $t=0$ 处的导出纤维。把 $T$ 映到[[derived-deformation-to-the-normal-bundle|导出形变空间]]，相当于把 $T_0\to X$ 提升到 $Z$。更精确地，有关于 $T$ 自然的等价
$$
\operatorname{Map}_{X\times\mathbb A^1}
(T,\mathcal D^{\mathrm{der}}_{Z/X})
\simeq \operatorname{Map}_X(T_0,Z).
$$
在 $X$ 的每个仿射开集上，缩放作用使形变空间的坐标环按权分次，$t$ 的权为 $-1$。和经典情形一样，取非负权的部分，就得到[[derived-rees-algebra|导出 Rees 代数]]。

# Rees algebra

If $x$ belongs to an ideal $I$, then $x^2$ belongs to both $I$ and $I^2$. To distinguish these two occurrences, introduce a variable $z$ and write $x^2z$ for the first and $x^2z^2$ for the second.

This notation respects multiplication. For $a\in I^m$ and $b\in I^n$, the product $ab$ belongs to $I^{m+n}$, and we have
$$
(az^m)(bz^n)=(ab)z^{m+n}.
$$
Keeping all the powers of $I$ together in this graded ring gives the **Rees algebra** of $I$.

## Definition

Let $I$ be an ideal in a commutative ring $A$, with $I^n=A$ for $n\le0$. Give $A$ degree zero and $z$ degree one. The **Rees algebra** of $I$ is the graded $A$-algebra
$$
\mathcal R_A(I)=\bigoplus_{n\ge0}I^nz^n\subseteq A[z].
$$

Give $t$ degree $-1$. The **extended Rees algebra** of $I$ is the graded subalgebra of the Laurent polynomial ring $A[t,t^{-1}]$ given by
$$
\mathcal R_A^{\mathrm{ext}}(I)
=\bigoplus_{n\in\mathbb Z} I^nt^{-n}
=A[t,I/t].
$$
Here $I/t$ denotes the set of all $a/t$ with $a\in I$. Identifying $z$ with $t^{-1}$ gives $\mathcal R_A(I)$ as the part in nonnegative degrees.

## Examples

Since $I^n$ is generated by products of $n$ elements of $I$, the degree-one part $Iz$ generates $\mathcal R_A(I)$ as an $A$-algebra. If $I=(a_1,\ldots,a_r)$, we can take $a_1z,\ldots,a_rz$ as generators.

**Blowing up the affine plane at the origin.** Let $k$ be a field and set $A=k[x,y]$, $I=(x,y)$, $u=xz$ and $v=yz$. What relations do $u$ and $v$ satisfy? Since $xv=yu$, there is a surjection
$$
k[x,y,u,v]/(xv-yu)\longrightarrow\mathcal R_A(I).
$$
After inverting $x$ we can eliminate $v$ and recover $z=u/x$, so both sides become $k[x,x^{-1},y,u]$. Each element in the kernel of the original map is therefore killed by a power of $x$. The ring on the left is a domain since $xv-yu$ is primitive and linear in $v$, hence irreducible. As $x\ne0$, the kernel is zero.

The scheme $\operatorname{Proj}\mathcal R_A(I)$ is the [[blowup|blowup]] of the plane at the origin. Let $R$ be a $k$-algebra and fix an $R$-point $(a,b)$ of the plane. An $R$-point of the blowup over $(a,b)$ is an isomorphism class of quotient lines
$$
R^2\twoheadrightarrow L,\qquad e_1\mapsto u,\quad e_2\mapsto v,
$$
satisfying $av=bu$. Here $e_1,e_2$ are the standard basis vectors and $L$ is a [[line-over-a-ring|line over $R$]]. We use $u,v$ also for the images of the degree-one generators in $L$.

The point $(a,b)$ factors through the complement of the origin precisely when $aR+bR=R$. In this case $D(a)$ and $D(b)$ cover $\operatorname{Spec}R$. On $D(a)$ we have $v=(b/a)u$, so $u$ generates $L$. On $D(b)$ we have $u=(a/b)v$, so $v$ generates $L$. The two ratios are reciprocals on the overlap, giving the unique direction $[u:v]=[a:b]$. If $a=b=0$, every quotient line satisfies the relation.

On the chart $D_+(u)$, the section $u$ generates the line, so we can write $v=su$. The relation $xv=yu$ becomes $y=xs$. In these coordinates the blowup map $\pi$ is
$$
(x,s)\longmapsto (x,xs).
$$
The inverse image of the line $y=cx$ is cut out by $x(s-c)=0$. Off the inverse image of the origin, $x$ is invertible on this chart and the equation reduces to $s=c$. Taking the closure gives the [[strict-transform|strict transform]] of the line. The picture shows three such lines over $\mathbb R$.

![The three horizontal lines above meet the red line at three points. All three points map to the origin below.](#fig-1)
*On this chart the exceptional divisor $E$ is given by $x=0$. The three strict transforms meet $E$ at distinct points corresponding to their slopes.*

Where is the vertical direction? The point $[0:1]$ lies on the other chart $D_+(v)$, with coordinates $r=u/v$ and $y$. Here $x=ry$ and the vertical direction corresponds to $r=0$. Each chart contributes an affine line over the origin. Gluing these lines by $rs=1$ gives the full [[exceptional-divisor|exceptional divisor]] $E\cong\mathbb P^1_k$.

**A quadratic relation at a cusp.** In the plane example the relation $xv-yu=0$ is linear in $u,v$. Now take $B=k[x,y]/(y^2-x^3)$ and $I=(x,y)\subset B$, again with $u=xz$ and $v=yz$. In addition to the linear relations
$$
xv-yu=0,\qquad yv-x^2u=0,
$$
there is a quadratic relation
$$
v^2-xu^2=(y^2-x^3)z^2=0.
$$

Imposing all linear relations on $u,v$ gives the symmetric algebra. Reducing its coefficients modulo $I$ gives
$$
\operatorname{Sym}_B(I)\otimes_B k
\cong\operatorname{Sym}_k(I/I^2)=k[u,v].
$$
The classes of $x,y$ form a basis of $I/I^2$ since the cusp equation has no linear term. The image of $v^2-xu^2$ in this polynomial ring is $v^2\ne0$, so the quadratic relation does not follow from the linear ones.

## Properties

**Comparison with the symmetric algebra.** For any ideal $I\subseteq A$, generation in degree one gives a graded surjection
$$
\operatorname{Sym}_A(I)\twoheadrightarrow\mathcal R_A(I),
\qquad a\longmapsto az\quad(a\in I).
$$
The cusp shows that the kernel can be nonzero.

**The associated graded algebra and deformation.** In the cusp example we reduced the symmetric algebra modulo $I$. Doing the same with the Rees algebra replaces each $I^n$ by $I^n/I^{n+1}$, giving the [[associated-graded-algebra|associated graded algebra]]
$$
\mathcal R_A(I)\otimes_A(A/I)\cong\operatorname{gr}_I A.
$$

Multiplication by $t$ lowers degree by one in the extended Rees algebra $D=\mathcal R_A^{\mathrm{ext}}(I)$. For $n\ge0$ it gives the inclusion
$$
I^{n+1}t^{-n-1}\longrightarrow I^nt^{-n},
\qquad at^{-n-1}\longmapsto at^{-n}.
$$
Thus setting $t=0$ replaces the coefficient module $I^n$ by $I^n/I^{n+1}$. Every negative-degree term already lies in $tD$. On the other hand, inverting $t$ allows arbitrary coefficients on all powers of $t^{-1}$. We obtain
$$
D/(t)\cong\operatorname{gr}_I A,\qquad
D[t^{-1}]=A[t,t^{-1}].
$$
Put $X=\operatorname{Spec}A$ and $Z=\operatorname{Spec}(A/I)$, and write $C_{Z/X}=\operatorname{Spec}(\operatorname{gr}_I A)$ for the [[normal-cone|normal cone]]. Taking spectra gives two restrictions of the deformation space $\mathcal D=\operatorname{Spec}D$ over the parameter line.

![Pullback along the origin gives the normal cone. Pullback along the open immersion of the multiplicative group gives its product with X.](#fig-2)
*Both squares are cartesian. The normal cone $C_{Z/X}$ at top left is the zero fiber. At top right, $X\times\mathbb G_m$ is the restriction to the open where $t$ is invertible.*

In particular, the fiber at $t=1$ is $X$. This family is the [[deformation-to-the-normal-cone|deformation to the normal cone]].

**Base change.** A ring map $A\to A'$ induces a graded surjection
$$
\mathcal R_A(I)\otimes_A A'\twoheadrightarrow\mathcal R_{A'}(IA').
$$
In degree $n$, the map sends $a\otimes b$ to $ab\in(IA')^n$. To find its kernel, use the long exact sequence of $\operatorname{Tor}$ for $0\to I^n\to A\to A/I^n\to0$. Since $\operatorname{Tor}_1^A(A,A')=0$, we obtain a short exact sequence
$$
0\to\operatorname{Tor}_1^A(A/I^n,A')
\to I^n\otimes_A A'\to(IA')^n\to0.
$$
Here $(IA')^n$ is the image of $I^n\otimes_A A'\to A'$. If $A'$ is [[flatness|flat]] over $A$, the $\operatorname{Tor}_1$ term vanishes and the graded surjection is an isomorphism.

For a nonflat example take $A=k[x]$, $I=(x)$ and $A'=A/I=k$. The generator $u=(xz)\otimes1$ corresponds to the nonzero class of $x$ in $I/I^2$. Although $x$ vanishes in $A'$, the element $z$ itself is not in the Rees algebra, so $xz$ cannot be factored there as $x$ times $z$. On the other hand, $IA'=0$, and the comparison map is
$$
k[u]\longrightarrow k,\qquad u\longmapsto0.
$$

## Connections

**Blowups and exceptional divisors.** Suppose a quasi-coherent ideal sheaf $\mathcal I$ defines $Z\hookrightarrow X$. Since localization is flat, the Rees algebras on affine opens glue to a graded algebra sheaf $\mathcal R_X(\mathcal I)$. Its [[relative-proj|relative Proj]] is the blowup. The exceptional divisor $E$ is the inverse image of the center $Z$.

![Pulling back the blowup map along the closed immersion of Z into X gives the exceptional divisor E over Z.](#fig-e)
*The square is cartesian. An $R$-point $p$ of the blowup lies on $E$ if and only if $\pi(p)\in Z(R)$.*

Relative Proj commutes with base change. Restricting $\mathcal R_X(\mathcal I)$ to $Z$ gives the associated graded algebra, so
$$
E\cong\operatorname{Proj}_Z(\operatorname{gr}_{\mathcal I}\mathcal O_X).
$$
Here we form the Rees algebra on $X$ before restricting it to $Z$. Extending the ideal to $Z$ first would give the zero ideal, whose Rees algebra is concentrated in degree zero.

**Derived Rees algebras.** The deformation space gives a construction of the Rees algebra compatible with derived base change. Let $Z\to X$ be a derived closed immersion. For $T\to X\times\mathbb A^1$ let $T_0$ be the derived fiber at $t=0$. Giving a map from $T$ to the [[derived-deformation-to-the-normal-bundle|derived deformation space]] amounts to lifting $T_0\to X$ to $Z$. More precisely, there is an equivalence natural in $T$
$$
\operatorname{Map}_{X\times\mathbb A^1}
(T,\mathcal D^{\mathrm{der}}_{Z/X})
\simeq \operatorname{Map}_X(T_0,Z).
$$
Over any affine open of $X$, the scaling action grades the coordinate ring of the deformation space by weight, with $t$ of weight $-1$. As in the classical case, taking the part of nonnegative weight gives the [[derived-rees-algebra|derived Rees algebra]].

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[>=Latex,font=\small]
\fill[teal!6] (-1.45,.42) rectangle (1.45,2.61);
\draw[red!68!black,very thick] (0,.42)--(0,2.61);
\node[above,text=red!68!black] at (0,2.62) {$E\cap D_+(u)\cong\mathbb A^1$};
\foreach \i in {-1,0,1}{
  \draw[teal!65!black,thick] (-1.32,{1.52+.74*\i})--(1.32,{1.52+.74*\i}) node[right] {$s=\i$};
  \fill[red!65!black] (0,{1.52+.74*\i}) circle (2pt);
  \draw[teal!65!black,thick] (-1.2,{-1.57-.83*\i})--(1.2,{-1.57+.83*\i});
}
\node[left] at (-1.5,1.52) {$D_+(u)$};
\draw[->,thick] (-2.06,.54)--node[left] {$\pi$}(-2.06,-.7);
\node[left] at (-1.5,-1.57) {$\mathbb A^2$};
\node[right,teal!65!black] at (1.2,-.74) {$y=x$};
\node[right,teal!65!black] at (1.2,-1.57) {$y=0$};
\node[right,teal!65!black] at (1.2,-2.4) {$y=-x$};
\fill[red!65!black] (0,-1.57) circle (2pt);
\node[below,text=red!65!black] at (0,-1.72) {$(0,0)$};
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzcd}[column sep=2.6em,row sep=2.5em]
C_{Z/X} \arrow[r,hook,"i_0"] \arrow[d] \arrow[dr,phantom,"\lrcorner",very near start] & \mathcal D \arrow[d,"t"] & X\times\mathbb G_m \arrow[l,hook',"j"'] \arrow[d,"\mathrm{pr}_2"] \arrow[dl,phantom,"\llcorner",very near start]\\
\{0\} \arrow[r,hook,"0"'] & \mathbb A^1 & \mathbb G_m \arrow[l,hook',"j_t"]
\end{tikzcd}
```

```tikz fig-e
\begin{tikzcd}[column sep=2em,row sep=2em]
E\arrow[r,hook]\arrow[d]\arrow[dr,phantom,"\lrcorner",very near start] &
 \operatorname{Bl}_ZX=\operatorname{Proj}_X\mathcal R_X(\mathcal I)\arrow[d,"\pi"] \\
Z\arrow[r,hook,"i"'] & X
\end{tikzcd}
```
