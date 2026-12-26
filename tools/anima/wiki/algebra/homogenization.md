+++
order = 28
catalog_order = 91
related = ["projective-closure", "projective-scheme", "homogeneous-localization", "saturation", "irrelevant-ideal"]
glossary = ["I:homogenization"]

[example]
target = "projective-closure"
state = "projective.3"
zh = "抛物线伸向无穷远的两端会汇合在同一点吗？"
en = "Do the two ends of a parabola meet at the same point at infinity?"
+++

# 齐次化

怎样把抛物线 $y=x^2$ 的方程写成射影坐标中的方程？在 $D_+(Z)$ 上代入 $x=X/Z$ 和 $y=Y/Z$，两边的分母分别是 $Z$ 和 $Z^2$。乘以 $Z^2$，便有
$$
YZ=X^2.
$$
补上这个 $Z$，两边的总次数就相同了。将三个坐标同乘一个单位，两边都乘以这个单位的平方，等式仍然成立。用一个新变元把各项补到同一次数，这就是多项式的**齐次化**。

## 定义

设 $R$ 是交换环，$P=R[x_1,\ldots,x_n]$，给 $S=R[X_0,\ldots,X_n]$ 的每个变元赋予次数 $1$。将非零多项式 $f\in P$ 写成各次齐次分量之和 $f=\sum_{i=0}^d f_i$，其中 $d=\deg f$。$f$ 关于 $X_0$ 的**齐次化**为
$$
f^h=\sum_{i=0}^d X_0^{d-i} f_i(X_1,\ldots,X_n)\in S_d.
$$
约定 $0^h=0$。令 $X_0=1$，$X_j=x_j$（$j>0$），就得到**去齐次化**同态 $\pi\colon S\to P$。

理想 $J\subseteq P$ 的**齐次化**由其中所有多项式的齐次化生成。
$$
J^h=(f^h\mid f\in J)\subseteq S.
$$

## 例子

**抛物线与无穷远直线.** 设 $k$ 是域。在 $YZ=X^2$ 中令 $Z=0$，则 $X^2=0$。交集的底空间只有一点 $[0:1:0]$，但两条曲线在这点相切。在坐标卡 $D_+(Y)$ 上取 $u=X/Y$，$v=Z/Y$。交点的坐标环为
$$
k[u,v]/(v-u^2,v)\cong k[u]/(u^2).
$$
这个环的长度为 $2$，所以交数为 $2$。

**三次挠曲线.** 若给出一组生成元，只把它们齐次化够不够？考虑仿射曲线 $(t,t^2,t^3)$，它的理想是 $J=(y-x^2,z-x^3)$。用 $W$ 作辅助变元，两个生成元的齐次化为
$$
YW-X^2,\qquad ZW^2-X^3.
$$
在 $W=0$ 上，两式化为 $X^2=X^3=0$，故交概形由 $X^2=0$ 定义，底空间是直线 $X=W=0$。然而 $J$ 还包含两个二次式。
$$
\begin{aligned}
z-xy&=(z-x^3)-x(y-x^2),\\
y^2-xz&=(y+x^2)(y-x^2)-x(z-x^3).
\end{aligned}
$$
齐次化后得到 $ZW=XY$ 和 $Y^2=XZ$。在那条直线上，第二式迫使 $Y^2=0$，所以无穷远处只剩一个可能的点 $[0:0:1:0]$。

在这点附近，是否还有这几个方程没有给出的关系？在 $D_+(Z)$ 上取 $Z=1$，新方程给出 $X=Y^2$、$W=Y^3$，原来两式随之成立。这张卡上的方程定义了一条以 $Y$ 为坐标的仿射直线。

仿射曲线在这张卡上占据主开集 $D(Y)$，这里 $Y=1/t$。$J^h$ 中的每个方程都在这部分上成立。由于 $k[Y]\to k[Y,Y^{-1}]$ 是单射，它也就在整张卡的这条直线上成立。因此无穷远处的交集确有坐标环 $k[Y]/(Y^3)$，长度为 $3$。

## 性质

**固定次数与去齐次化.** 在 $S_d$ 中，每个单项式的 $X_0$ 次数都由其余变元的次数决定。因此 $\pi$ 将 $S_d$ 同构地映到 $P$ 中总次数不超过 $d$ 的多项式组成的 $R$-模上。于是
$$
F=X_0^{d-\deg\pi(F)}(\pi(F))^h\qquad(0\ne F\in S_d).
$$
由于 $\pi(J^h)=J$，而 $\pi(F)\in J$ 时上式又给出 $F\in J^h$，故
$$
(J^h)_d=\{F\in S_d\mid \pi(F)\in J\}.
$$

**从生成元求齐次化.** 设 $J=(f_1,\ldots,f_r)$，$H=(f_1^h,\ldots,f_r^h)$。要从 $H$ 得到 $J^h$，须对 $X_0$ 求[[saturation|饱和]]。
$$
J^h=(H:X_0^\infty)=\{F\in S\mid \exists\,m\ge0,\ X_0^m F\in H\}.
$$
将非零的 $f\in J$ 写成 $\sum_i g_i f_i$，略去零项，取 $D=\max_i(\deg g_i+\deg f_i)$。下面两边次数相同，去齐次化后都等于 $f$，所以
$$
X_0^{D-\deg f}f^h
=\sum_i X_0^{D-\deg g_i-\deg f_i}g_i^h f_i^h\in H.
$$
反过来，若齐次式 $F$ 满足 $X_0^mF\in H$，令 $X_0=1$ 就得 $\pi(F)\in J$，因而 $F\in J^h$。一般的 $F$ 可以逐次检验，因为 $H$ 齐次。

若 $R$ 是域，且所取的生成元是关于次数相容单项式序的 Gröbner 基，除法过程中次数不会升高。于是可以取 $D=\deg f$，直接得到 $J^h=H$。

**射影闭包.** 用 $X_j/X_0\mapsto x_j$ 识别 $S_{(X_0)}$ 与 $P$。对 $J^h$ 作[[homogeneous-localization|齐次局部化]]就得到 $J$，因而有拉回方块

![射影子概形限制到 X₀ 对应的仿射开子概形后给出原仿射子概形。](#fig-1)
*两条横箭头都是开浸入。要认出右上角是射影闭包，还需证明它包含在每个含有左上角的闭子概形中。*

射影空间的每个闭子概形都可由齐次理想定义。取定义上述闭子概形的齐次理想中的任一齐次式 $F$。把 $P/J$ 上的点 $[1:\bar x_1:\cdots:\bar x_n]$ 代入，就得到 $\pi(F)\in J$。由固定次数的公式，$F\in J^h$。所以 $\operatorname{Proj}(S/J^h)$ 满足每个这样的方程，正是所求的[[projective-closure|射影闭包]]。

**乘积的次数.** 当 $R$ 为整环且 $f,g$ 非零时，$\deg(fg)=\deg f+\deg g$ 保证 $(fg)^h=f^h g^h$。若 $R$ 有零因子，最高次齐次分量的乘积可能为零。例如在 $R=\mathbb{Z}/4\mathbb{Z}$ 上取 $f=2x+1$，有 $f^2=1$，算得
$$
(f^2)^h = 1 \neq X_0^2 = (2X + X_0)^2 = (f^h)^2.
$$
一般地，只要 $fg\ne0$，将 $f^h g^h$ 去齐次化后再补回原次数，就有
$$
f^h g^h=X_0^{\deg f+\deg g-\deg(fg)}(fg)^h.
$$

## 关联

**两种饱和.** 对 $X_0$ 求饱和，保留的是仿射坐标卡 $D_+(X_0)$ 上的方程，再由这些方程决定射影闭包。对[[irrelevant-ideal|无关理想]] $S_+=(X_0,\ldots,X_n)$ 求饱和，保留的则是所有射影坐标卡上的方程。因此后一种操作不能消去三次挠曲线的例子中多出的那条直线。

**[[rees-algebra|Rees 代数]].** 令 $F_d(P/J)$ 是次数不超过 $d$ 的多项式在 $P/J$ 中的像。把 $X_0$ 送到 $t$，把 $X_i$ 送到 $\bar x_i t$，得到分次同构
$$
S/J^h\simeq\bigoplus_{d\ge0}F_d(P/J)t^d.
$$
这是因为 $d$ 次齐次式 $F$ 的像正是 $\overline{\pi(F)}t^d$，而它为零的条件就是 $F\in J^h$。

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

How can we write the equation $y=x^2$ of a parabola in projective coordinates? On $D_+(Z)$ put $x=X/Z$ and $y=Y/Z$. The denominators are $Z$ and $Z^2$. Multiplying by $Z^2$ gives
$$
YZ=X^2.
$$
Both sides now have the same total degree. Scaling all three coordinates by a unit multiplies both sides by its square and preserves the equality. Introducing a variable to bring all terms to the same degree is called **homogenization**.

## Definition

Let $R$ be a commutative ring, put $P=R[x_1,\ldots,x_n]$, and give each variable in $S=R[X_0,\ldots,X_n]$ degree one. Write a nonzero $f\in P$ as the sum $f=\sum_{i=0}^d f_i$ of its homogeneous parts, where $d=\deg f$. The **homogenization** of $f$ with respect to $X_0$ is
$$
f^h=\sum_{i=0}^d X_0^{d-i} f_i(X_1,\ldots,X_n)\in S_d.
$$
Set $0^h=0$. Substituting $X_0=1$ and $X_j=x_j$ for $j>0$ defines the **dehomogenization** map $\pi\colon S\to P$.

The **homogenization** of an ideal $J\subseteq P$ is generated by the homogenizations of all its elements.
$$
J^h=(f^h\mid f\in J)\subseteq S.
$$

## Examples

**The parabola and the line at infinity.** Let $k$ be a field. Setting $Z=0$ in $YZ=X^2$ gives $X^2=0$. The intersection has just one underlying point $[0:1:0]$, where the curves are tangent. On the chart $D_+(Y)$ write $u=X/Y$ and $v=Z/Y$. The intersection has coordinate ring
$$
k[u,v]/(v-u^2,v)\cong k[u]/(u^2).
$$
This ring has length $2$, so the intersection multiplicity is $2$.

**The twisted cubic.** Does it suffice to homogenize a given set of generators? The affine curve parametrized by $(t,t^2,t^3)$ has ideal $J=(y-x^2,z-x^3)$. Homogenizing the two generators using $W$ gives
$$
YW-X^2,\qquad ZW^2-X^3.
$$
On $W=0$ these equations reduce to $X^2=X^3=0$. The intersection is cut out there by $X^2=0$, with underlying line $X=W=0$. But $J$ also contains two quadratics.
$$
\begin{aligned}
z-xy&=(z-x^3)-x(y-x^2),\\
y^2-xz&=(y+x^2)(y-x^2)-x(z-x^3).
\end{aligned}
$$
Homogenizing gives $ZW=XY$ and $Y^2=XZ$. On that line the second equation forces $Y^2=0$, leaving only $[0:0:1:0]$ as a possible point at infinity.

Could further equations impose additional relations near this point? On $D_+(Z)$ set $Z=1$. The new equations give $X=Y^2$ and $W=Y^3$, which imply the first two equations. Together they define an affine line with coordinate $Y$ on this chart.

The original affine curve meets this chart in $D(Y)$, with $Y=1/t$. Every equation in $J^h$ holds on this open. Since $k[Y]\to k[Y,Y^{-1}]$ is injective, it holds on the whole affine line. The intersection with $W=0$ therefore has coordinate ring $k[Y]/(Y^3)$ and length $3$.

## Properties

**Dehomogenization in a fixed degree.** In a monomial of degree $d$ the exponents of $X_1,\ldots,X_n$ determine that of $X_0$. Thus $\pi$ identifies $S_d$ with the $R$-module of polynomials of degree at most $d$ in $P$. Consequently
$$
F=X_0^{d-\deg\pi(F)}(\pi(F))^h\qquad(0\ne F\in S_d).
$$
We have $\pi(J^h)=J$, and the formula shows that $F\in J^h$ whenever $\pi(F)\in J$ and $F$ is homogeneous. Hence
$$
(J^h)_d=\{F\in S_d\mid \pi(F)\in J\}.
$$

**Working from generators.** Let $J=(f_1,\ldots,f_r)$ and $H=(f_1^h,\ldots,f_r^h)$. We recover $J^h$ by [[saturation|saturating]] $H$ with respect to $X_0$.
$$
J^h=(H:X_0^\infty)=\{F\in S\mid \exists\,m\ge0,\ X_0^m F\in H\}.
$$
Write a nonzero $f\in J$ as $\sum_i g_i f_i$, omit zero terms and set $D=\max_i(\deg g_i+\deg f_i)$. Both sides below have degree $D$ and dehomogenize to $f$, hence
$$
X_0^{D-\deg f}f^h
=\sum_i X_0^{D-\deg g_i-\deg f_i}g_i^h f_i^h\in H.
$$
Conversely, for homogeneous $F$ with $X_0^mF\in H$, setting $X_0=1$ gives $\pi(F)\in J$, so $F\in J^h$. Since $H$ is homogeneous this argument applies to each component of an arbitrary $F$.

Over a field, if the generators are a Gröbner basis for a degree-compatible monomial order, division never increases the degree. We can take $D=\deg f$ and obtain $J^h=H$ directly.

**Projective closure.** Identify $S_{(X_0)}$ with $P$ by $X_j/X_0\mapsto x_j$. The [[homogeneous-localization|homogeneous localization]] of $J^h$ is $J$, giving a pullback square.

![Restriction of the projective subscheme to the chart defined by X₀ recovers the affine subscheme.](#fig-1)
*The horizontal arrows are open immersions. To identify the upper right corner as the closure, we must show that it lies in every closed subscheme containing the upper left corner.*

Every closed subscheme of projective space is defined by a homogeneous ideal. Take any homogeneous element $F$ of an ideal defining such a subscheme. Evaluating it at the $P/J$-point $[1:\bar x_1:\cdots:\bar x_n]$ gives $\pi(F)\in J$, whence $F\in J^h$ by the fixed-degree formula. Thus $\operatorname{Proj}(S/J^h)$ satisfies every such equation and is the [[projective-closure|projective closure]].

**Degree of a product.** For nonzero $f,g$ over a domain $R$, $\deg(fg)=\deg f+\deg g$ ensures $(fg)^h=f^h g^h$. When $R$ has zero divisors, leading homogeneous parts can multiply to zero. For instance, $f=2x+1\in(\mathbb{Z}/4\mathbb{Z})[x]$ satisfies $f^2=1$, giving
$$
(f^2)^h = 1 \neq X_0^2 = (2X + X_0)^2 = (f^h)^2.
$$
In general, if $fg\ne0$, dehomogenizing $f^h g^h$ and restoring the original degree gives
$$
f^h g^h=X_0^{\deg f+\deg g-\deg(fg)}(fg)^h.
$$

## Connections

**Two saturations.** Saturating by $X_0$ determines the projective closure from the equations on $D_+(X_0)$. Saturating by the [[irrelevant-ideal|irrelevant ideal]] $S_+=(X_0,\ldots,X_n)$ preserves the equations on every projective chart. The latter operation therefore cannot remove the extra line in the twisted cubic example.

**[[rees-algebra|Rees algebra]].** Let $F_d(P/J)$ be the image in $P/J$ of polynomials of degree at most $d$. Sending $X_0$ to $t$ and $X_i$ to $\bar x_i t$ induces a graded isomorphism
$$
S/J^h\simeq\bigoplus_{d\ge0}F_d(P/J)t^d.
$$
Indeed, a homogeneous $F$ of degree $d$ maps to $\overline{\pi(F)}t^d$, which vanishes exactly when $F\in J^h$.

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
