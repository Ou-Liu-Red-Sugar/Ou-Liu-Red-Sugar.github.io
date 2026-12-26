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

若 $x$ 属于理想 $I$，那么 $x^2$ 既在 $I$ 中，又在 $I^2$ 中。要记下我们把 $x^2$ 看作哪一次幂里的元素，可以添一个变元 $z$，分别写成 $x^2z$ 和 $x^2z^2$。

这样记还有一个好处。若 $a\in I^m$，$b\in I^n$，则 $ab\in I^{m+n}$，恰好有
$$
(az^m)(bz^n)=(ab)z^{m+n}.
$$
把 $I$ 的各次幂这样放在一起，就得到 $I$ 的 **Rees 代数**。

## 定义

设 $A$ 是交换环，$I\subseteq A$ 是理想，约定 $n\le0$ 时 $I^n=A$。令 $A$ 中的元素为零次，$z$ 为一次。$I$ 的 **Rees 代数**是分次 $A$-代数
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

$I^n$ 由 $I$ 中元素的 $n$ 重乘积生成，因此 $\mathcal R_A(I)$ 作为 $A$-代数由一次分量 $Iz$ 生成。若 $I=(a_1,\ldots,a_r)$，只要取 $a_1z,\ldots,a_rz$ 即可。这些生成元之间有哪些关系？

**在原点爆破仿射平面.** 取域 $k$，令 $A=k[x,y]$，$I=(x,y)$。记 $u=xz$，$v=yz$。由于 $xv=yu$，有满射
$$
k[x,y,u,v]/(xv-yu)\longrightarrow\mathcal R_A(I).
$$
使 $x$ 可逆后，可以消去 $v$，又有 $z=u/x$，于是两边都得到 $k[x,x^{-1},y,u]$。左边原来就是整环，因为 $xv-yu$ 是关于 $v$ 的本原一次多项式，不可约。因此原来的满射也是单射。

取 $\operatorname{Proj}\mathcal R_A(I)$ 就得到平面在原点的[[blowup|爆破]]。在原点外，方程 $xv=yu$ 确定了方向 $[u:v]=[x:y]$。在原点上方，方程对 $[u:v]$ 没有任何限制。

在坐标卡 $D_+(u)$ 上取 $s=v/u$，就有 $y=xs$。爆破态射 $\pi$ 在这张卡上由下式给出。
$$
(x,s)\longmapsto (x,xs).
$$
当 $k=\mathbb R$ 时，可以画出三条过原点的直线及其[[strict-transform|严格变换]]。

![上图的三条水平线在红线上截出三点。投影到下图后，三点都落到原点。](#fig-1)
*在第一张卡上，直线 $y=cx$ 的严格变换是 $s=c$。不同的斜率给出 $x=0$ 上不同的点。*

竖直线没有有限斜率。它的方向 $[0:1]$ 落在另一张卡 $D_+(v)$ 上。这张卡用 $r=u/v$ 和 $y$ 作坐标，满足 $x=ry$，竖直方向对应 $r=0$。两张卡在原点上方各给出一条仿射直线，沿 $rs=1$ 粘合起来，就得到整个[[exceptional-divisor|例外除子]] $E\cong\mathbb P^1_k$。

**尖点处的二次关系.** 在平面例中，关系 $xv-yu=0$ 对 $u,v$ 是一次的。现在改取 $B=k[x,y]/(x^2-y^3)$ 和 $I=(x,y)\subset B$。仍记 $u=xz$，$v=yz$。除了两条一次关系
$$
xv-yu=0,\qquad xu-y^2v=0,
$$
还有一条二次关系
$$
u^2-yv^2=(x^2-y^3)z^2=0.
$$

只对 $u,v$ 加上所有一次关系得到的是对称代数。把系数模去 $I$，有
$$
\operatorname{Sym}_B(I)\otimes_B k
\cong\operatorname{Sym}_k(I/I^2)=k[u,v].
$$
这是因为尖点的方程没有一次项，$x,y$ 的类构成 $I/I^2$ 的一组基。在这个多项式环里，$u^2-yv^2$ 的像 $u^2$ 不为零。因此二次关系不能由一次关系推出。

## 性质

**与对称代数的关系.** 对任意理想 $I\subseteq A$，由一次生成性有分次满射
$$
\operatorname{Sym}_A(I)\twoheadrightarrow\mathcal R_A(I),
\qquad a\longmapsto az\quad(a\in I).
$$
尖点例说明它的核可以非零。

**相伴分次代数与形变.** 上例中把对称代数的系数模去了 $I$。对 Rees 代数作同样的运算，每个 $I^n$ 就变成 $I^n/I^{n+1}$，得到[[associated-graded-algebra|相伴分次代数]]。
$$
\mathcal R_A(I)\otimes_A(A/I)\cong\operatorname{gr}_I A.
$$

在扩展 Rees 代数 $D=\mathcal R_A^{\mathrm{ext}}(I)$ 中，乘以 $t$ 使次数降低一。对 $n\ge0$，它给出
$$
I^{n+1}t^{-n-1}\longrightarrow I^nt^{-n},
\qquad at^{-n-1}\longmapsto at^{-n}.
$$
负次分量都在 $tD$ 中。因此令 $t=0$ 也得到相伴分次代数。若使 $t$ 可逆，则 $1/t$ 本身就属于所得的环。
$$
D/(t)\cong\operatorname{gr}_I A,\qquad
D[t^{-1}]=A[t,t^{-1}].
$$
设 $X=\operatorname{Spec}A$，$Z=\operatorname{Spec}(A/I)$，记[[normal-cone|法锥]]为 $C_{Z/X}=\operatorname{Spec}(\operatorname{gr}_I A)$。对这两个等式取谱，就得到形变空间 $\mathcal D=\operatorname{Spec}D$ 在参数轴上两处的限制。

![形变空间沿零点和乘法群到参数轴的两个浸入拉回，分别得到法锥和 X 与乘法群的积。](#fig-2)
*两个方块都是拉回方块。左上角的法锥 $C_{Z/X}$ 是零纤维，右上角的 $X\times\mathbb G_m$ 是这个族在 $t$ 可逆处的限制。*

特别地，$t=1$ 处的纤维是 $X$。这族概形称为[[deformation-to-the-normal-cone|形变到法锥]]。

**基变换.** 环同态 $A\to A'$ 给出分次满射
$$
\mathcal R_A(I)\otimes_A A'\twoheadrightarrow\mathcal R_{A'}(IA').
$$
第 $n$ 次分量的映射是 $I^n\otimes_A A'\to (IA')^n$。对短正合列 $0\to I^n\to A\to A/I^n\to0$ 用 $\operatorname{Tor}$ 长正合列，得到
$$
\ker\!\left(I^n\otimes_A A'\to(IA')^n\right)
\cong\operatorname{Tor}_1^A(A/I^n,A').
$$
若 $A'$ 在 $A$ 上[[flatness|平坦]]，右边为零，故满射是同构。

例如取 $A=k[x]$，$I=(x)$，$A'=A/I=k$。在一次分量 $I/I^2$ 中，$u=(xz)\otimes1$ 对应于 $x$ 的非零类。虽然 $x$ 在 $A'$ 中为零，但 $z$ 本身不属于 Rees 代数，不能在其中把 $xz$ 拆成两个因子 $x$ 和 $z$。另一方面，$IA'=0$，故比较映射是
$$
k[u]\longrightarrow k,\qquad u\longmapsto0.
$$

## 关联

**爆破与例外除子.** 设拟凝聚理想层 $\mathcal I$ 定义闭子概形 $Z\hookrightarrow X$。平面例中的构造可以在各个仿射开集上做。由于局部化平坦，这些代数在交叠处相容，粘合得到 Rees 代数层。取[[relative-proj|相对 Proj]]，再限制到 $Z$，分别得到
$$
\begin{aligned}
\operatorname{Bl}_Z X&=\operatorname{Proj}_X\mathcal R_X(\mathcal I),\\
E&=\operatorname{Proj}_Z(\operatorname{gr}_{\mathcal I}\mathcal O_X).
\end{aligned}
$$

**导出 Rees 代数.** 从形变空间出发，可以构造与导出基变换相容的 Rees 代数。设 $Z\to X$ 是导出闭浸入。给定 $T\to X\times\mathbb A^1$，记 $T_0$ 为 $T$ 在 $t=0$ 处的导出纤维。[[derived-deformation-to-the-normal-bundle|导出形变空间]]由下式刻画。
$$
\operatorname{Map}_{X\times\mathbb A^1}
(T,\mathcal D^{\mathrm{der}}_{Z/X})
\simeq \operatorname{Map}_X(T_0,Z).
$$
在仿射坐标卡上，缩放作用使形变空间的坐标环按权分次，$t$ 的权为 $-1$。和经典情形一样，取非负权的部分，就得到[[derived-rees-algebra|导出 Rees 代数]]。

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

Since $I^n$ is generated by products of $n$ elements of $I$, the degree-one part $Iz$ generates $\mathcal R_A(I)$ as an $A$-algebra. If $I=(a_1,\ldots,a_r)$, we can take $a_1z,\ldots,a_rz$ as generators. What relations do they satisfy?

**Blowing up the affine plane at the origin.** Let $k$ be a field and set $A=k[x,y]$, $I=(x,y)$, $u=xz$ and $v=yz$. Since $xv=yu$, there is a surjection
$$
k[x,y,u,v]/(xv-yu)\longrightarrow\mathcal R_A(I).
$$
After inverting $x$ we can eliminate $v$ and recover $z=u/x$, so both sides become $k[x,x^{-1},y,u]$. The ring on the left is a domain since $xv-yu$ is primitive and linear in $v$, hence irreducible. It follows that the original map is injective as well.

The scheme $\operatorname{Proj}\mathcal R_A(I)$ is the [[blowup|blowup]] of the plane at the origin. Away from the origin the equation $xv=yu$ determines the direction $[u:v]=[x:y]$. Over the origin it puts no restriction on $[u:v]$.

On the chart $D_+(u)$ set $s=v/u$, so $y=xs$. In these coordinates the blowup map $\pi$ is
$$
(x,s)\longmapsto (x,xs).
$$
For $k=\mathbb R$, we can draw three lines through the origin and their [[strict-transform|strict transforms]].

![The three horizontal lines above meet the red line at three points. All three points map to the origin below.](#fig-1)
*On the first chart the strict transform of $y=cx$ is $s=c$. Different slopes give different points on $x=0$.*

The vertical line has no finite slope. Its direction $[0:1]$ appears on the other chart $D_+(v)$, with coordinates $r=u/v$ and $y$. Here $x=ry$ and the vertical direction corresponds to $r=0$. Each chart contributes an affine line over the origin. Gluing these lines by $rs=1$ gives the full [[exceptional-divisor|exceptional divisor]] $E\cong\mathbb P^1_k$.

**A quadratic relation at a cusp.** In the plane example the relation $xv-yu=0$ is linear in $u,v$. Now take $B=k[x,y]/(x^2-y^3)$ and $I=(x,y)\subset B$, again with $u=xz$ and $v=yz$. In addition to the linear relations
$$
xv-yu=0,\qquad xu-y^2v=0,
$$
there is a quadratic relation
$$
u^2-yv^2=(x^2-y^3)z^2=0.
$$

Imposing all linear relations on $u,v$ gives the symmetric algebra. Reducing its coefficients modulo $I$ gives
$$
\operatorname{Sym}_B(I)\otimes_B k
\cong\operatorname{Sym}_k(I/I^2)=k[u,v].
$$
The classes of $x,y$ form a basis of $I/I^2$ since the cusp equation has no linear term. The image of $u^2-yv^2$ in this polynomial ring is $u^2\ne0$, so the quadratic relation does not follow from the linear ones.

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
All negative degrees lie in $tD$. Thus setting $t=0$ again gives the associated graded algebra. Inverting $t$ instead makes $1/t$ available without any restriction on its coefficient.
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
The map in degree $n$ is $I^n\otimes_A A'\to (IA')^n$. The long exact sequence of $\operatorname{Tor}$ for $0\to I^n\to A\to A/I^n\to0$ gives
$$
\ker\!\left(I^n\otimes_A A'\to(IA')^n\right)
\cong\operatorname{Tor}_1^A(A/I^n,A').
$$
If $A'$ is [[flatness|flat]] over $A$, the right side vanishes and the surjection is an isomorphism.

For a nonflat example take $A=k[x]$, $I=(x)$ and $A'=A/I=k$. The generator $u=(xz)\otimes1$ corresponds to the nonzero class of $x$ in $I/I^2$. Although $x$ vanishes in $A'$, the element $z$ itself is not in the Rees algebra, so $xz$ cannot be factored there as $x$ times $z$. On the other hand, $IA'=0$, and the comparison map is
$$
k[u]\longrightarrow k,\qquad u\longmapsto0.
$$

## Connections

**Blowups and exceptional divisors.** Suppose a quasi-coherent ideal sheaf $\mathcal I$ defines $Z\hookrightarrow X$. We can repeat the construction in the plane example on each affine open. Flatness of localization ensures that the algebras agree on overlaps, so they glue to a sheaf of Rees algebras. Taking [[relative-proj|relative Proj]] and then restricting to $Z$ gives
$$
\begin{aligned}
\operatorname{Bl}_Z X&=\operatorname{Proj}_X\mathcal R_X(\mathcal I),\\
E&=\operatorname{Proj}_Z(\operatorname{gr}_{\mathcal I}\mathcal O_X).
\end{aligned}
$$

**Derived Rees algebras.** The deformation space gives a construction of the Rees algebra compatible with derived base change. Let $Z\to X$ be a derived closed immersion. For $T\to X\times\mathbb A^1$ let $T_0$ be the derived fiber at $t=0$. The [[derived-deformation-to-the-normal-bundle|derived deformation space]] is characterized by
$$
\operatorname{Map}_{X\times\mathbb A^1}
(T,\mathcal D^{\mathrm{der}}_{Z/X})
\simeq \operatorname{Map}_X(T_0,Z).
$$
On an affine chart the scaling action grades the coordinate ring of the deformation space by weight, with $t$ of weight $-1$. As in the classical case, taking the part of nonnegative weight gives the [[derived-rees-algebra|derived Rees algebra]].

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
