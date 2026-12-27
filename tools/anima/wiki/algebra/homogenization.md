+++
order = 28
catalog_order = 91
related = ["projective-closure", "projective-scheme", "homogeneous-localization", "saturation", "irrelevant-ideal"]
glossary = ["I:homogenization"]
tags = ["G7QG", "G8JY"]
keywords = ["去齐次化", "dehomogenization"]

[[references]]
author = "Tim Netzer"
title = "Introduction to Classical Algebraic Geometry"
url = "https://www.uibk.ac.at/media/filer_public/d1/08/d108fff3-bc75-4cd4-a9a1-aa19b5c10da5/agen.pdf"
lang = "en"
locators = [{ locator = "Theorem 2.4.16", page = 53 }]

[example]
target = "projective-closure"
state = "projective.3"
zh = "抛物线伸向无穷远的两端会汇合在同一点吗？"
en = "Do the two ends of a parabola meet at the same point at infinity?"
+++

# 齐次化

怎样用射影坐标表示抛物线 $y=x^2$？在坐标卡 $D_+(Z)$ 上代入 $x=X/Z$ 和 $y=Y/Z$，再消去分母，得到
$$
\frac YZ=\left(\frac XZ\right)^2
\quad\Longleftrightarrow\quad YZ=X^2.
$$
等式两边现在都是二次的。像这样引入一个新变元，把多项式的各项补到同一次数，就称为**齐次化**。

为什么要让各项的次数相同？将三个坐标同乘一个单位，$YZ$ 和 $X^2$ 就同乘这个单位的平方，等式仍然成立。

在交换环 $R$ 上，用[[quotient-line|商线]] $R^3\twoheadrightarrow L$ 表示射影平面的 $R$-点时，齐次坐标 $X,Y,Z$ 是三个标准基向量在 $L$ 中的像。由于次数相同，$YZ$ 和 $X^2$ 都属于 $L^{\otimes2}$，不用选基就可以比较。

## 定义

设 $R$ 是交换环，$P=R[x_1,\ldots,x_n]$，$S=R[X_0,\ldots,X_n]$，各变元的次数都是 $1$。

将非零多项式 $f\in P$ 写成各次齐次分量之和 $f=\sum_{i=0}^d f_i$，其中 $d=\deg f$。$f$ 关于 $X_0$ 的**齐次化**为
$$
f^h=\sum_{i=0}^d X_0^{d-i} f_i(X_1,\ldots,X_n)\in S_d.
$$
约定 $0^h=0$。令 $X_0=1$，$X_j=x_j$（$j>0$），就得到**去齐次化**同态 $\pi\colon S\to P$。

理想 $J\subseteq P$ 的**齐次化**由其中所有多项式的齐次化生成。
$$
J^h=(f^h\mid f\in J)\subseteq S.
$$

## 例子

**抛物线与无穷远直线.** 回到 $YZ=X^2$。令 $Z=1$ 就能恢复原方程。令 $Z=0$，会得到什么？

先在实数上看。对于 $t\ne0$，抛物线上的点在坐标卡 $D_+(Y)$ 中写成
$$
[t:t^2:1]=[1/t:1:1/t^2].
$$
当 $t$ 分别趋于正无穷和负无穷时，抛物线的两端趋向同一个射影点 $[0:1:0]$。

不用取极限，也能从方程看出交点的位置。在任意域 $k$ 上，令 $Z=0$ 就得到 $X^2=0$，所以交集的底空间只有 $[0:1:0]$ 这一点。

要看出平方的作用，在同一张卡上取 $u=X/Y$，$v=Z/Y$。抛物线的方程为 $v=u^2$，它在原点的切线 $v=0$ 就是无穷远直线。交概形的坐标环为
$$
k[u,v]/(v-u^2,v)\cong k[u]/(u^2).
$$
这个环的长度为 $2$，故交点的重数为 $2$。

**三次挠曲线.** 理想若由几个多项式生成，只把它们齐次化够吗？设 $k$ 是域。仿射曲线 $(x,y,z)=(t,t^2,t^3)$ 的理想为 $J=(y-x^2,z-x^3)$。用射影坐标 $[X:Y:Z:W]$，把这两个生成元关于 $W$ 齐次化，得到
$$
YW-X^2,\qquad ZW^2-X^3.
$$
在无穷远平面 $W=0$ 上，两式化为 $X^2=X^3=0$，定义了一条重直线。它的底空间是直线 $X=W=0$。

这条直线上的点都属于原曲线的射影闭包吗？将两个生成元适当组合，消去高次项，还能在 $J$ 中找到两个二次式。
$$
\begin{aligned}
z-xy&=(z-x^3)-x(y-x^2),\\
y^2-xz&=(y+x^2)(y-x^2)-x(z-x^3).
\end{aligned}
$$
齐次化后得到 $ZW=XY$ 和 $Y^2=XZ$。在那条直线上，第二式迫使 $Y^2=0$，所以无穷远处只剩一个可能的点 $[0:0:1:0]$。

在剩下的无穷远点附近，别的方程还会给出新的限制吗？这点的 $Z$ 坐标非零。在 $D_+(Z)$ 上令 $Z=1$，新方程给出
$$
X=Y^2,\qquad W=XY=Y^3.
$$
代回原来两式，等式都成立。所以目前的方程在这张卡上定义了一条以 $Y$ 为坐标的仿射直线。

原仿射曲线与这张卡相交的部分恰好是直线上的主开集 $D(Y)$，在这里 $t$ 可逆，且
$$
[t:t^2:t^3:1]=[1/t^2:1/t:1:1/t^3].
$$
$J^h$ 中的每个齐次方程都在这个主开集上成立。由于 $k[Y]\to k[Y,Y^{-1}]$ 是单射，这些方程也在整条直线上成立。现在令 $W=0$ 就是令 $Y^3=0$，因此无穷远处的交概形有坐标环 $k[Y]/(Y^3)$，长度为 $3$。

## 性质

**固定次数与去齐次化.** 在 $S_d$ 中，每个单项式的 $X_0$ 次数都由其余变元的次数决定。因此 $\pi$ 将 $S_d$ 同构地映到 $P$ 中总次数不超过 $d$ 的多项式组成的 $R$-模上。于是
$$
F=X_0^{d-\deg\pi(F)}(\pi(F))^h\qquad(0\ne F\in S_d).
$$
由于 $\pi(J^h)=J$，而 $\pi(F)\in J$ 时上式又给出 $F\in J^h$，故
$$
(J^h)_d=\{F\in S_d\mid \pi(F)\in J\}.
$$

**从生成元求齐次化.** 回到三次挠曲线的例子。用最初两个齐次式作线性组合，得到
$$
(ZW^2-X^3)-X(YW-X^2)=W(ZW-XY).
$$
这比所需的 $ZW-XY$ 多了一个因子 $W$。在 $W$ 可逆的坐标卡上能约去它，到了 $W=0$ 的平面上就不能这样做了。

一般地，设 $J=(f_1,\ldots,f_r)$，$H=(f_1^h,\ldots,f_r^h)$。把乘上 $X_0$ 的某次幂后属于 $H$ 的多项式也收进来，就得到 $J^h$。这个操作叫作对 $X_0$ 求[[saturation|饱和]]。
$$
\begin{aligned}
J^h&=(H:X_0^\infty)\\
   &=\{F\in S\mid \exists\,m\ge0,\ X_0^m F\in H\}.
\end{aligned}
$$
将非零的 $f\in J$ 写成 $\sum_i g_i f_i$，略去零项，取 $D=\max_i(\deg g_i+\deg f_i)$。下面两边次数相同，去齐次化后都等于 $f$，所以
$$
\begin{aligned}
X_0^{D-\deg f}f^h
 &=\sum_i X_0^{D-\deg g_i-\deg f_i}g_i^h f_i^h\\
 &\in H.
\end{aligned}
$$
反过来，若齐次式 $F$ 满足 $X_0^mF\in H$，令 $X_0=1$ 就得 $\pi(F)\in J$，因而 $F\in J^h$。一般的 $F$ 可以逐次检验，因为 $H$ 齐次。

若 $R$ 是域，且这组生成元是关于次数相容单项式序的 Gröbner 基，用它们除 $f$ 所得的余式为零。每一步减去的多项式与当时要消去的首项同次，所以各步的总次数都不超过 $\deg f$。因而可以取 $D=\deg f$，直接得到 $J^h=H$。

**射影闭包.** 用 $X_j/X_0\mapsto x_j$ 识别 $S_{(X_0)}$ 与 $P$。对 $J^h$ 作[[homogeneous-localization|齐次局部化]]就得到 $J$，因而有拉回方块

![射影子概形限制到 X₀ 对应的仿射开子概形后给出原仿射子概形。](#fig-1)
*两条横箭头都是开浸入。要认出右上角是射影闭包，还需证明它包含在每个含有左上角的闭子概形中。*

设 $T\subseteq\mathbb P^n_R$ 是任意包含 $\operatorname{Spec}(P/J)$ 的闭子概形，取定义 $T$ 的齐次理想 $K\subseteq S$。在商环 $P/J$ 中，变元的像给出原方程组的泛解。由假设，它也是 $T$ 的一个点，即
$$
[1:\bar x_1:\cdots:\bar x_n]\in T(P/J).
$$
任取 $K$ 中的齐次式 $F$，在这个点上代入，得到 $\overline{\pi(F)}=0$。于是 $\pi(F)\in J$，由固定次数的公式知 $F\in J^h$。因此 $K\subseteq J^h$，从而 $\operatorname{Proj}(S/J^h)\subseteq T$。这就证明了右上角是所求的[[projective-closure|射影闭包]]。

**乘积的次数.** 当 $R$ 为整环且 $f,g$ 非零时，$\deg(fg)=\deg f+\deg g$ 保证 $(fg)^h=f^h g^h$。若 $R$ 有零因子，两个最高次齐次分量的乘积可能为零。例如在 $R=\mathbb{Z}/4\mathbb{Z}$ 上取 $f=2x+1$，有 $f^2=1$。用 $X$ 表示与 $x$ 对应的变元，算得
$$
(f^2)^h = 1 \neq X_0^2 = (2X + X_0)^2 = (f^h)^2.
$$
一般地，只要 $fg\ne0$，将 $f^h g^h$ 去齐次化后再补回原次数，就有
$$
f^h g^h=X_0^{\deg f+\deg g-\deg(fg)}(fg)^h.
$$

## 关联

**两种饱和.** 对 $X_0$ 求饱和，保留的是仿射坐标卡 $D_+(X_0)$ 上的方程，再由这些方程决定射影闭包。对[[irrelevant-ideal|无关理想]] $S_+=(X_0,\ldots,X_n)$ 求饱和，保留的则是所有射影坐标卡上的方程。因此后一种操作不能消去三次挠曲线的例子中多出的那条直线。

**次数滤链的 [[rees-algebra|Rees 代数]].** 令 $F_d(P/J)$ 是总次数不超过 $d$ 的多项式在 $P/J$ 中的像。这条[[filtration|升滤链]]与乘法相容。引入一个变元 $t$ 来记录次数，把 $X_0$ 送到 $t$，把 $X_i$ 送到 $\bar x_i t$，得到分次同构
$$
S/J^h\simeq\bigoplus_{d\ge0}F_d(P/J)t^d.
$$
右边就是这条滤链的 Rees 代数。要验证这个同构，只需逐次考察映射
$$
S_d\longrightarrow F_d(P/J)t^d,\qquad
F\longmapsto\overline{\pi(F)}t^d.
$$
由固定次数的去齐次化公式，这个映射是满射，核恰为 $(J^h)_d$。

在 Rees 代数中模去 $t-1$ 相当于令 $X_0=1$，因而恢复了 $P/J$。若模去 $t$，第 $d$ 次分量中要除去的是 $t$ 乘上第 $d-1$ 次分量所得的子模。令 $F_{-1}=0$，所得的商模就是 $F_d(P/J)/F_{d-1}(P/J)$。各次合在一起，得到次数滤链的[[associated-graded-algebra|相伴分次代数]]
$$
S/(J^h,X_0)\cong\operatorname{gr}_F(P/J).
$$

## 补充

### 逐个齐次化 $x$ 和 $xy+y$ 后，为什么多出一个无穷远点？怎样去掉它？

1. **同一理想的两组生成元.** 设 $k$ 是域。在 $k[x,y]$ 中，$I=(x,xy+y)=(x,y)$，因为 $y=(xy+y)-yx$。这两组生成元都只定义原点。用 $Z$ 作辅助坐标，第一组齐次化后生成
$$
H=(X,XY+YZ)=(X,YZ)\subset k[X,Y,Z].
$$
因此 $V_+(H)$ 除了原点 $[0:0:1]$，还多出无穷远点 $[0:1:0]$。

2. **对 $Z$ 求饱和.** 在 $Z$ 可逆的坐标卡上，$YZ=0$ 就意味着 $Y=0$。代数上，$YZ\in H$ 给出 $Y\in(H:Z^\infty)$，所以 $(X,Y)\subseteq(H:Z^\infty)$。反过来，模去 $(X,Y)$ 得到 $k[Z]$，乘以 $Z$ 是单射。因而 $Z^m F\in H\subseteq(X,Y)$ 蕴含 $F\in(X,Y)$，由此得到
$$
(H:Z^\infty)=(X,Y)=I^h.
$$

3. **对无关理想求饱和.** 记 $S_+=(X,Y,Z)$。由于 $H=(X,Y)\cap(X,Z)$，且两个素理想都不包含 $S_+$，所以 $(H:S_+^\infty)=H$。多出来的点位于坐标卡 $D_+(Y)$ 上。对无关理想求饱和不会改变这张坐标卡上的闭子概形，因而也不会去掉这个点。

![对 Z 饱和后只剩仿射原点，对无关理想饱和后仍有两个点。](#fig-2)
*两种饱和都保留 $[0:0:1]$。只有对 $Z$ 求饱和才会去掉 $[0:1:0]$。*

# homogenization

How can we express the parabola $y=x^2$ in projective coordinates? On the chart $D_+(Z)$, substitute $x=X/Z$ and $y=Y/Z$ and clear the denominators.
$$
\frac YZ=\left(\frac XZ\right)^2
\quad\Longleftrightarrow\quad YZ=X^2.
$$
Both sides now have degree two. Introducing a new variable to bring all the terms of a polynomial to the same degree is called **homogenization**.

Why do we want all terms to have the same degree? Multiplying all three coordinates by a unit multiplies both $YZ$ and $X^2$ by its square, so the equality is preserved.

Let $R$ be a commutative ring. When we represent an $R$-point of the projective plane by a [[quotient-line|quotient line]] $R^3\twoheadrightarrow L$, the homogeneous coordinates $X,Y,Z$ are the images of the standard basis vectors in $L$. Since $YZ$ and $X^2$ have the same degree, both belong to $L^{\otimes2}$ and we can compare them without choosing a basis.

## Definition

Let $R$ be a commutative ring and set $P=R[x_1,\ldots,x_n]$ and $S=R[X_0,\ldots,X_n]$, with all variables of degree one.

Write a nonzero $f\in P$ as the sum $f=\sum_{i=0}^d f_i$ of its homogeneous parts, where $d=\deg f$. The **homogenization** of $f$ with respect to $X_0$ is
$$
f^h=\sum_{i=0}^d X_0^{d-i} f_i(X_1,\ldots,X_n)\in S_d.
$$
Set $0^h=0$. Substituting $X_0=1$ and $X_j=x_j$ for $j>0$ defines the **dehomogenization** map $\pi\colon S\to P$.

The **homogenization** of an ideal $J\subseteq P$ is generated by the homogenizations of all its elements.
$$
J^h=(f^h\mid f\in J)\subseteq S.
$$

## Examples

**The parabola and the line at infinity.** Setting $Z=1$ in $YZ=X^2$ recovers the original parabola. What happens at $Z=0$?

First work over the real numbers. For $t\ne0$ we can write a point of the parabola in the chart $D_+(Y)$ as
$$
[t:t^2:1]=[1/t:1:1/t^2].
$$
As $t$ tends to positive or negative infinity, both ends of the parabola approach the same projective point $[0:1:0]$.

We can also locate the intersection without taking limits. Over any field $k$, setting $Z=0$ gives $X^2=0$, so $[0:1:0]$ is the only point of the underlying space.

To see what the exponent tells us, take $u=X/Y$ and $v=Z/Y$ on the same chart. The parabola has equation $v=u^2$ and its tangent at the origin is the line at infinity $v=0$. The scheme-theoretic intersection has coordinate ring
$$
k[u,v]/(v-u^2,v)\cong k[u]/(u^2).
$$
This ring has length $2$, so the intersection multiplicity is $2$.

**The twisted cubic.** Does it suffice to homogenize a set of generators of an ideal? Let $k$ be a field. The affine curve parametrized by $(x,y,z)=(t,t^2,t^3)$ has ideal $J=(y-x^2,z-x^3)$. In projective coordinates $[X:Y:Z:W]$, homogenizing these two generators with respect to $W$ gives
$$
YW-X^2,\qquad ZW^2-X^3.
$$
On the plane at infinity $W=0$, the equations become $X^2=X^3=0$. They cut out a double line with underlying line $X=W=0$.

Does every point on this line belong to the projective closure of the curve? By combining the generators to cancel higher-degree terms, we obtain two quadratics in $J$.
$$
\begin{aligned}
z-xy&=(z-x^3)-x(y-x^2),\\
y^2-xz&=(y+x^2)(y-x^2)-x(z-x^3).
\end{aligned}
$$
Homogenizing gives $ZW=XY$ and $Y^2=XZ$. On that line the second equation forces $Y^2=0$, leaving only $[0:0:1:0]$ as a possible point at infinity.

Could further equations impose additional relations near the remaining point at infinity? Its $Z$-coordinate is nonzero. On the chart $D_+(Z)$ set $Z=1$. The new equations give
$$
X=Y^2,\qquad W=XY=Y^3.
$$
Substitution shows that the original equations follow. Thus the equations found so far cut out an affine line with coordinate $Y$ on this chart.

The part of the original affine curve in this chart is precisely the principal open $D(Y)$ of that line. Here $t$ is invertible, and
$$
[t:t^2:t^3:1]=[1/t^2:1/t:1:1/t^3].
$$
Every homogeneous equation in $J^h$ holds on this open. Since $k[Y]\to k[Y,Y^{-1}]$ is injective, all these equations hold on the whole line. Setting $W=0$ now amounts to setting $Y^3=0$, so the intersection at infinity has coordinate ring $k[Y]/(Y^3)$ and length $3$.

## Properties

**Dehomogenization in a fixed degree.** In a monomial of degree $d$ the exponents of $X_1,\ldots,X_n$ determine that of $X_0$. Thus $\pi$ identifies $S_d$ with the $R$-module of polynomials of degree at most $d$ in $P$. Consequently
$$
F=X_0^{d-\deg\pi(F)}(\pi(F))^h\qquad(0\ne F\in S_d).
$$
We have $\pi(J^h)=J$, and the formula shows that $F\in J^h$ whenever $\pi(F)\in J$ and $F$ is homogeneous. Hence
$$
(J^h)_d=\{F\in S_d\mid \pi(F)\in J\}.
$$

**Working from generators.** In the example of the twisted cubic, combining the first two homogenized equations gives
$$
(ZW^2-X^3)-X(YW-X^2)=W(ZW-XY).
$$
The right side has an extra factor of $W$. We can cancel it on the chart where $W$ is invertible, but not on the plane $W=0$.

In general, let $J=(f_1,\ldots,f_r)$ and $H=(f_1^h,\ldots,f_r^h)$. We obtain $J^h$ by including every polynomial that belongs to $H$ after multiplication by some power of $X_0$. This operation is called [[saturation|saturation]] with respect to $X_0$.
$$
\begin{aligned}
J^h&=(H:X_0^\infty)\\
   &=\{F\in S\mid \exists\,m\ge0,\ X_0^m F\in H\}.
\end{aligned}
$$
Write a nonzero $f\in J$ as $\sum_i g_i f_i$, omit zero terms and set $D=\max_i(\deg g_i+\deg f_i)$. Both sides below have degree $D$ and dehomogenize to $f$, hence
$$
\begin{aligned}
X_0^{D-\deg f}f^h
 &=\sum_i X_0^{D-\deg g_i-\deg f_i}g_i^h f_i^h\\
 &\in H.
\end{aligned}
$$
Conversely, for homogeneous $F$ with $X_0^mF\in H$, setting $X_0=1$ gives $\pi(F)\in J$, so $F\in J^h$. Since $H$ is homogeneous this argument applies to each component of an arbitrary $F$.

Over a field, suppose the generators form a Gröbner basis for a degree-compatible monomial order. Dividing $f$ by this basis gives zero remainder. At each step the polynomial subtracted has the same degree as the leading term it cancels. The degree therefore never exceeds $\deg f$, so we may take $D=\deg f$ and obtain $J^h=H$ directly.

**Projective closure.** Identify $S_{(X_0)}$ with $P$ by $X_j/X_0\mapsto x_j$. The [[homogeneous-localization|homogeneous localization]] of $J^h$ is $J$, giving a pullback square.

![Restriction of the projective subscheme to the chart defined by X₀ recovers the affine subscheme.](#fig-1)
*The horizontal arrows are open immersions. To identify the upper right corner as the closure, we must show that it lies in every closed subscheme containing the upper left corner.*

Let $T\subseteq\mathbb P^n_R$ be any closed subscheme containing $\operatorname{Spec}(P/J)$ and let $K\subseteq S$ be a homogeneous ideal defining $T$. The images of the variables in $P/J$ give the universal solution of the original affine equations. By hypothesis this gives a point of $T$,
$$
[1:\bar x_1:\cdots:\bar x_n]\in T(P/J).
$$
Evaluating any homogeneous $F\in K$ at this point gives $\overline{\pi(F)}=0$. Thus $\pi(F)\in J$, so the fixed-degree formula gives $F\in J^h$. Hence $K\subseteq J^h$, which implies $\operatorname{Proj}(S/J^h)\subseteq T$. This proves that the upper right corner is the [[projective-closure|projective closure]].

**Degree of a product.** For nonzero $f,g$ over a domain $R$, $\deg(fg)=\deg f+\deg g$ ensures $(fg)^h=f^h g^h$. When $R$ has zero divisors, leading homogeneous parts can multiply to zero. For instance, $f=2x+1\in(\mathbb{Z}/4\mathbb{Z})[x]$ satisfies $f^2=1$. Writing $X$ for the variable corresponding to $x$, we obtain
$$
(f^2)^h = 1 \neq X_0^2 = (2X + X_0)^2 = (f^h)^2.
$$
In general, if $fg\ne0$, dehomogenizing $f^h g^h$ and restoring the original degree gives
$$
f^h g^h=X_0^{\deg f+\deg g-\deg(fg)}(fg)^h.
$$

## Connections

**Two saturations.** Saturating by $X_0$ determines the projective closure from the equations on $D_+(X_0)$. Saturating by the [[irrelevant-ideal|irrelevant ideal]] $S_+=(X_0,\ldots,X_n)$ preserves the equations on every projective chart. The latter operation therefore cannot remove the extra line in the twisted cubic example.

**The [[rees-algebra|Rees algebra]] of the degree filtration.** Let $F_d(P/J)$ be the image in $P/J$ of the polynomials of total degree at most $d$. This [[filtration|increasing filtration]] is compatible with multiplication. Introduce a variable $t$ to record the degree. Sending $X_0$ to $t$ and $X_i$ to $\bar x_i t$ induces a graded isomorphism
$$
S/J^h\simeq\bigoplus_{d\ge0}F_d(P/J)t^d.
$$
The right-hand side is the Rees algebra of this filtration. To verify the isomorphism, consider the map in each degree
$$
S_d\longrightarrow F_d(P/J)t^d,\qquad
F\longmapsto\overline{\pi(F)}t^d.
$$
By the formula for dehomogenization in a fixed degree, this map is surjective with kernel $(J^h)_d$.

Taking the quotient of the Rees algebra by $(t-1)$ amounts to setting $X_0=1$, so we recover $P/J$. To take the quotient by $(t)$ in degree $d$, we divide out by $t$ times the piece of degree $d-1$. The resulting quotient is $F_d(P/J)/F_{d-1}(P/J)$, where $F_{-1}=0$. Together these pieces form the [[associated-graded-algebra|associated graded algebra]] of the degree filtration.
$$
S/(J^h,X_0)\cong\operatorname{gr}_F(P/J).
$$

## Supplements

### Why does homogenizing $x$ and $xy+y$ separately introduce an extra point at infinity, and how can we remove it?

1. **Two generating sets for the same ideal.** Let $k$ be a field. In $k[x,y]$ we have $I=(x,xy+y)=(x,y)$ since $y=(xy+y)-yx$. Both pairs cut out the origin. Homogenizing the first pair with respect to $Z$ gives
$$
H=(X,XY+YZ)=(X,YZ)\subset k[X,Y,Z].
$$
Thus $V_+(H)$ contains both the origin $[0:0:1]$ and an extra point $[0:1:0]$ at infinity.

2. **Saturation by $Z$.** On the chart where $Z$ is invertible, $YZ=0$ implies $Y=0$. Algebraically, $YZ\in H$ gives $Y\in(H:Z^\infty)$, so $(X,Y)\subseteq(H:Z^\infty)$. Conversely, the quotient by $(X,Y)$ is $k[Z]$, where multiplication by $Z$ is injective. Hence $Z^m F\in H\subseteq(X,Y)$ implies $F\in(X,Y)$, proving
$$
(H:Z^\infty)=(X,Y)=I^h.
$$

3. **Saturation by the irrelevant ideal.** Write $S_+=(X,Y,Z)$. Since $H=(X,Y)\cap(X,Z)$ and neither prime contains $S_+$, we have $(H:S_+^\infty)=H$. The extra point lies in the chart $D_+(Y)$. Saturation by the irrelevant ideal preserves the closed subscheme on this chart, so it cannot remove that point.

![Saturation by Z retains the origin alone, while saturation by the irrelevant ideal retains both points.](#fig-2)
*Both saturations retain $[0:0:1]$. Only saturation by $Z$ removes $[0:1:0]$.*

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzcd}[column sep=4.4em, row sep=2.5em]
\operatorname{Spec}(P/J) \arrow[r, hook, "{\text{开浸入}}"] \arrow[d, hook, "{\text{闭浸入}}"'] \arrow[dr, phantom, "\lrcorner", very near start] & \operatorname{Proj}(S/J^h) \arrow[d, hook, "{\text{闭浸入}}"] \\
D_+(X_0) \simeq \mathbb{A}^n_R \arrow[r, hook, "j"'] & \mathbb{P}^n_R = \operatorname{Proj} S
\end{tikzcd}
```

```tikz fig-1 en
\begin{tikzcd}[column sep=4.4em, row sep=2.5em]
\operatorname{Spec}(P/J) \arrow[r, hook, "{\text{open}}"] \arrow[d, hook, "{\text{closed}}"'] \arrow[dr, phantom, "\lrcorner", very near start] & \operatorname{Proj}(S/J^h) \arrow[d, hook, "{\text{closed}}"] \\
D_+(X_0) \simeq \mathbb{A}^n_R \arrow[r, hook, "j"'] & \mathbb{P}^n_R = \operatorname{Proj} S
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[row sep=2.25em,column sep=1.6em]
& H=(X,YZ)\ar[dl,"{:\,Z^\infty}"']\ar[dr,"{:\,S_+^\infty}"] &\\
(X,Y)\ar[d,rightsquigarrow] && (X,YZ)\ar[d,rightsquigarrow]\\
{[0:0:1]} && {\substack{[0:0:1]\\{}[0:1:0]}}
\end{tikzcd}
```
