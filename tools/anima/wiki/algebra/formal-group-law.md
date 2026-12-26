+++
order = 41
tags = ["GKCL", "GZ9B", "G63X", "G3Z6", "GB7A"]
catalog_order = 314
related = ["orientation", "projective-bundle-formula", "picard-group", "algebraic-cobordism", "motivic-cohomology", "connective-k-theory", "bott-element", "lazard-ring"]
glossary = ["II:formal group law"]

[[references]]
author = "Tom Bachmann and Michael J. Hopkins"
title = "Motivic Eilenberg–Mac Lane spaces at the characteristic"
url = "https://arxiv.org/pdf/2611.02320v1#page=58"
lang = "en"
locators = [{ locator = "Theorem 7.6" }]
+++

# 形式群律

在乘法群的单位元 $1$ 附近，取坐标 $x=u-1$。要把 $u=1+x$ 和 $v=1+y$ 相乘，先算出 $uv$，再减去 $1$，就得到乘积的坐标。
$$
uv-1=(1+x)(1+y)-1=x+y+xy.
$$
多了 $xy$ 这一项，运算仍然以 $0$ 为单位元，也仍满足交换律和结合律。把这样的运算写成形式幂级数，就得到**形式群律**。

## 定义

设 $R$ 是交换环。$R$ 上的**一维交换形式群律**是满足下列恒等式的幂级数 $F\in R[[x,y]]$。
$$
\begin{aligned}
F(x,0)&=x,\\
F(x,y)&=F(y,x),\\
F(F(x,y),z)&=F(x,F(y,z)).
\end{aligned}
$$

## 例子

**加法律与乘法律.** 加法本身给出 $F_a(x,y)=x+y$。在开头的例子里，若改用 $x=1-u$ 和 $y=1-v$，则 $1-uv=x+y-xy$。更一般地，给定 $\beta\in R$，有乘法律
$$
F_m(x,y)=x+y-\beta xy.
$$
先合并前两项或先合并后两项，展开后都得到同一个多项式，因而结合律对任意 $\beta$ 都成立。
$$
x+y+z-\beta(xy+xz+yz)+\beta^2xyz.
$$

**线丛的张量积.** 已知两条线丛 $L,M$ 的第一 Chern 类 $x,y$，怎样求 $L\otimes M$ 的第一 Chern 类？整系数[[motivic-cohomology|母题上同调]] $H\mathbb Z$ 给出加法律。在周期代数 $K$-理论 $\mathrm{KGL}$ 中，[[bott-element|Bott 元]] $\beta$ 可逆，双次数为 $(-2,-1)$。标准定向给出 $\beta x=1-[L^\vee]$，所以
$$
\begin{aligned}
1-\beta c_1(L\otimes M)
&=[L^\vee][M^\vee]\\
&=(1-\beta x)(1-\beta y).
\end{aligned}
$$
展开并约去 $\beta$，得到分次乘法律 $c_1(L\otimes M)=x+y-\beta xy$。

**射影直线与射影平面.** 取 $x=c_1(\mathcal O(1))$。在 $\mathbb{P}^1$ 上，$x^2=0$，两种理论都给出 $c_1(\mathcal O(2))=2x$。到了 $\mathbb{P}^2$ 上，射影丛公式给出系数环上的一组基 $1,x,x^2$。这时 $\mathrm{KGL}$ 中的二次项就不能略去，
$$
c_1^{\mathrm{KGL}}(\mathcal{O}_{\mathbb{P}^2}(2))=2x-\beta x^2\ne 2x.
$$

## 性质

**形式逆元.** 定义的前两式给出
$$
F(x,y)=x+y+\sum_{i,j\ge1}a_{ij}x^iy^j,\quad a_{ij}=a_{ji}.
$$
要解 $F(x,\iota(x))=0$，取 $\iota(x)\in xR[[x]]$。它的第 $n$ 次系数在一次项 $y$ 中出现一次，在所有混合项中都只会影响更高的次数。因此逐次比较系数就能唯一确定逆元。对乘法律，直接解一次方程即可。
$$
\begin{aligned}
\iota(x)&=-x+a_{11}x^2+\cdots,\\
\iota_m(x)&=-x/(1-\beta x).
\end{aligned}
$$

**定向与群律.** 设 $k$ 为域，$E$ 是同伦范畴 $\mathrm h\mathsf{SH}(k)$ 中带[[orientation|定向]]的交换环对象。在 $\mathbb P^\infty$ 上取 $t=c_1^E(\mathcal O(1))$，它沿两个投影的拉回记作 $x,y$。线丛的张量积给出分类映射 $\mu\colon\mathbb P^\infty\times\mathbb P^\infty\to\mathbb P^\infty$。由[[projective-bundle-formula|射影丛公式]]，沿 $\mu$ 拉回的类能唯一地展开成幂级数。图中的幂级数环按双次数分别完备化，即固定双次数后，对各次截断取逆极限。

![上边沿张量积映射拉回，下边将坐标代成形式群律，两条竖线由射影丛公式给出。](#fig-1)
*映射 $\mu$ 分类 $\mathcal O(1)\boxtimes\mathcal O(1)$。右下角的 $F_E(x,y)$ 是 $\mu^*t$ 的展开式。*

平凡线丛的第一 Chern 类为零，张量积又满足交换律和结合律，故 $F_E$ 满足定义中的三式。设 $L,M$ 是拟紧光滑 $k$-概形 $X$ 上的线丛。沿它们的分类映射拉回，便得
$$
c_1^E(L\otimes M)=F_E(c_1^E(L),c_1^E(M)).
$$
由于 $x,y$ 和 $F_E$ 的双次数都是 $(2,1)$，系数 $a_{ij}$ 属于 $E^{2(1-i-j),1-i-j}(k)$。因此系数环可取 $E^{-2*,-*}(k)$。

**何时只需算有限项.** 由于 $X$ 拟紧，可取有限开覆盖 $U_1,\ldots,U_n$，使 $L$ 在每个 $U_i$ 上都平凡。于是 $c_1^E(L)$ 在每个 $U_i$ 上都为零，可以提升为支集在 $X\setminus U_i$ 中的类。这 $n$ 个提升的杯积支集为空，故 $c_1^E(L)^n=0$。同理 $c_1^E(M)$ 也幂零，所以代入 $F_E$ 后只有有限项要算。

**改换定向.** 若用保持双次数的幂级数 $x'=g(x)=x+b_1x^2+\cdots$ 改换定向，新坐标下的形式群律为
$$
F'(x',y')=g(F(g^{-1}(x'),g^{-1}(y'))).
$$

**形式对数.** 能否选取坐标使群律变成加法？由 $F(0,y)=y$ 可知，$(\partial F/\partial y)(t,0)$ 的常数项为 $1$，所以它有乘法逆元。若 $R$ 是 $\mathbb Q$-代数，就能对这个逆元逐项积分，得到
$$
\log_F(x)=\int_0^x\frac{dt}{(\partial F/\partial y)(t,0)}.
$$
这是满足 $\log_F'(0)=1$ 和 $\log_F(F(x,y))=\log_F(x)+\log_F(y)$ 的唯一幂级数。

**正特征下的例子.** 在 $\mathbb{Z}$ 上或正特征下，形式对数未必存在。加法律总有对数 $x$。但在 $\mathbb{F}_p$ 上取 $\beta=1$，按乘法律把 $p$ 个 $x$ 相加，得到
$$
[p]_{F_m}(x)=1-(1-x)^p=x^p.
$$
首个非零项的次数为 $p^1$，所以这个形式群律的高度为 $1$。加法律的 $p$ 倍级数恒为零，高度为 $\infty$。可逆的坐标变换不可能把非零级数变成零，故这里的乘法律没有形式对数。

## 关联

**Lazard 环与代数配边.** 一维交换形式群律由 [[lazard-ring|Lazard 环]] $\mathbb L$ 分类。选取多项式生成元后，有非典范同构 $\mathbb L\simeq\mathbb Z[t_1,t_2,\ldots]$。在任意域 $k$ 上，[[algebraic-cobordism|代数配边谱]] $\mathrm{MGL}$ 的定向所给出的分类映射是整系数同构（Bachmann–Hopkins，定理 7.6）。
$$
\mathbb L_*\xrightarrow{\sim}\mathrm{MGL}^{-2*,-*}(k).
$$

在 $\mathrm h\mathsf{SH}(k)$ 中，给交换环对象 $E$ 选定一个定向，相当于给出一个交换环态射 $\mathrm{MGL}\to E$。

![代数配边谱分别映到整系数母题上同调、给定的定向环谱和周期代数 K 理论。](#fig-2)
*在系数环上，中间的态射把万有形式群律送到 $F_E$。两侧的态射分别给出加法律和分次乘法律。*

# formal group law

Near the identity of the multiplicative group, use the coordinate $x=u-1$. To multiply $u=1+x$ and $v=1+y$ in this coordinate, compute $uv$ and subtract $1$.
$$
uv-1=(1+x)(1+y)-1=x+y+xy.
$$
Despite the extra term $xy$, the operation still has identity $0$ and is commutative and associative. Expressing such an operation by a formal power series gives a **formal group law**.

## Definition

Let $R$ be a commutative ring. A **one-dimensional commutative formal group law** over $R$ is a power series $F\in R[[x,y]]$ satisfying
$$
\begin{aligned}
F(x,0)&=x,\\
F(x,y)&=F(y,x),\\
F(F(x,y),z)&=F(x,F(y,z)).
\end{aligned}
$$

## Examples

**Additive and multiplicative laws.** Addition gives $F_a(x,y)=x+y$. In the opening example, using $x=1-u$ and $y=1-v$ gives $1-uv=x+y-xy$. More generally, for $\beta\in R$ the multiplicative law is
$$
F_m(x,y)=x+y-\beta xy.
$$
Both ways of parenthesizing a triple product give the following expression, so associativity holds for any $\beta$.
$$
x+y+z-\beta(xy+xz+yz)+\beta^2xyz.
$$

**Tensor products of line bundles.** Given the first Chern classes $x,y$ of two line bundles $L,M$, how do we find the first Chern class of $L\otimes M$? Integral [[motivic-cohomology|motivic cohomology]] $H\mathbb Z$ gives the additive law. In periodic algebraic $K$-theory $\mathrm{KGL}$, the [[bott-element|Bott element]] $\beta$ is invertible of bidegree $(-2,-1)$. The standard orientation gives $\beta x=1-[L^\vee]$, so
$$
\begin{aligned}
1-\beta c_1(L\otimes M)
&=[L^\vee][M^\vee]\\
&=(1-\beta x)(1-\beta y).
\end{aligned}
$$
Expanding and cancelling $\beta$ gives the graded multiplicative law $c_1(L\otimes M)=x+y-\beta xy$.

**The projective line and the projective plane.** Put $x=c_1(\mathcal O(1))$. On $\mathbb{P}^1$ we have $x^2=0$, so both theories give $c_1(\mathcal O(2))=2x$. On $\mathbb{P}^2$ the projective bundle formula gives a basis $1,x,x^2$ over the coefficient ring. In $\mathrm{KGL}$ the quadratic term now survives, giving
$$
c_1^{\mathrm{KGL}}(\mathcal{O}_{\mathbb{P}^2}(2))=2x-\beta x^2\ne 2x.
$$

## Properties

**Formal inverse.** The first two identities in the definition give
$$
F(x,y)=x+y+\sum_{i,j\ge1}a_{ij}x^iy^j,\quad a_{ij}=a_{ji}.
$$
To solve $F(x,\iota(x))=0$, take $\iota(x)\in xR[[x]]$. Its degree $n$ coefficient appears once in the linear term $y$ and affects only higher degrees in the mixed terms. Coefficient comparison therefore determines a unique inverse. For the multiplicative law we can solve a linear equation directly.
$$
\begin{aligned}
\iota(x)&=-x+a_{11}x^2+\cdots,\\
\iota_m(x)&=-x/(1-\beta x).
\end{aligned}
$$

**Orientations and group laws.** Let $k$ be a field and let $E$ be a commutative ring object with an [[orientation|orientation]] in the homotopy category $\mathrm h\mathsf{SH}(k)$. Take $t=c_1^E(\mathcal O(1))$ on $\mathbb P^\infty$ and write $x,y$ for its pullbacks along the two projections. Tensor product of line bundles gives a classifying map $\mu\colon\mathbb P^\infty\times\mathbb P^\infty\to\mathbb P^\infty$. The [[projective-bundle-formula|projective bundle formula]] gives a unique power series expansion for the pullback of $t$. The power series rings in the diagram are completed separately in each bidegree by taking the inverse limit of the truncations.

![Under the projective bundle isomorphisms, pullback along the tensor product map substitutes the formal group law for the coordinate.](#fig-1)
*The map $\mu$ classifies $\mathcal O(1)\boxtimes\mathcal O(1)$. The series $F_E(x,y)$ at bottom right represents $\mu^*t$.*

The trivial line bundle has first Chern class zero, and tensor product is commutative and associative up to isomorphism. Thus $F_E$ satisfies all three identities. For line bundles $L,M$ on a quasi-compact smooth $k$-scheme $X$, pullback along their classifying maps gives
$$
c_1^E(L\otimes M)=F_E(c_1^E(L),c_1^E(M)).
$$
Since $x,y$ and $F_E$ have bidegree $(2,1)$, the coefficients $a_{ij}$ lie in $E^{2(1-i-j),1-i-j}(k)$. We can thus use the diagonal coefficient ring $E^{-2*,-*}(k)$.

**When the series truncates.** Since $X$ is quasi-compact, choose a finite open cover $U_1,\ldots,U_n$ trivializing $L$. On each $U_i$ the class $c_1^E(L)$ vanishes, so it lifts to a class supported on $X\setminus U_i$. The cup product of these lifts has empty support, so $c_1^E(L)^n=0$. Likewise $c_1^E(M)$ is nilpotent, leaving only finitely many terms to evaluate in $F_E$.

**Changing the orientation.** A change of orientation by a bidegree-preserving series $x'=g(x)=x+b_1x^2+\cdots$ gives the law
$$
F'(x',y')=g(F(g^{-1}(x'),g^{-1}(y'))).
$$

**Formal logarithms.** Can a change of coordinate turn the law into addition? Since $F(0,y)=y$, the series $(\partial F/\partial y)(t,0)$ has constant term $1$ and hence a multiplicative inverse. Over a $\mathbb Q$-algebra $R$ we can integrate this inverse term by term to obtain
$$
\log_F(x)=\int_0^x\frac{dt}{(\partial F/\partial y)(t,0)}.
$$
This is the unique series with $\log_F'(0)=1$ and $\log_F(F(x,y))=\log_F(x)+\log_F(y)$.

**An example in positive characteristic.** A formal logarithm need not exist over $\mathbb{Z}$ or in positive characteristic. The additive law always has logarithm $x$. Over $\mathbb{F}_p$, adding $p$ copies of $x$ under the multiplicative law with $\beta=1$ gives
$$
[p]_{F_m}(x)=1-(1-x)^p=x^p.
$$
The leading term has degree $p^1$, so the height is $1$. The additive law has zero $p$-series and infinite height. An invertible coordinate change cannot turn a nonzero series into zero, so this multiplicative law has no formal logarithm.

## Connections

**The Lazard ring and algebraic cobordism.** The [[lazard-ring|Lazard ring]] $\mathbb L$ classifies one-dimensional commutative formal group laws. Choosing polynomial generators gives a noncanonical isomorphism $\mathbb L\simeq\mathbb Z[t_1,t_2,\ldots]$. Over any field $k$, the classifying map for the orientation of the [[algebraic-cobordism|algebraic cobordism spectrum]] $\mathrm{MGL}$ is an integral isomorphism (Bachmann–Hopkins, Theorem 7.6).
$$
\mathbb L_*\xrightarrow{\sim}\mathrm{MGL}^{-2*,-*}(k).
$$

In $\mathrm h\mathsf{SH}(k)$, choosing an orientation of a commutative ring object $E$ amounts to giving a map of commutative rings $\mathrm{MGL}\to E$.

![Maps from algebraic cobordism to integral motivic cohomology, the chosen oriented theory and periodic algebraic K-theory.](#fig-2)
*On coefficients, the middle map sends the universal law to $F_E$. The outer maps give the additive and graded multiplicative laws.*

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=4.0em, row sep=2.5em]
E^{*,*}(\mathbb{P}^\infty) \arrow[r, "\mu^*"] \arrow[d, "\wr"'] & E^{*,*}(\mathbb{P}^\infty \times \mathbb{P}^\infty) \arrow[d, "\wr"] \\
E^{*,*}(k)[[t]] \arrow[r, draw=teal!65!black, text=teal!65!black, "{t \,\mapsto\, F_E(x,y)}"'] & E^{*,*}(k)[[x,y]]
\end{tikzcd}
```

```tikz fig-2 zh
\begin{tikzcd}[column sep=2.4em, row sep=2.7em]
& (\mathrm{MGL},\, F_{\mathrm{univ}}) \arrow[dl, "{\text{加法律}}"'] \arrow[d, dashed, draw=teal!65!black, text=teal!65!black, "{\text{定向}}" description] \arrow[dr, "{\text{分次乘法律}}"] & \\
(H\mathbb{Z},\, x+y) & (E,\, F_E(x,y)) & (\mathrm{KGL},\, x+y-\beta xy)
\end{tikzcd}
```

```tikz fig-2 en
\begin{tikzcd}[column sep=2.4em, row sep=2.7em]
& (\mathrm{MGL},\, F_{\mathrm{univ}}) \arrow[dl, "{\text{additive}}"'] \arrow[d, dashed, draw=teal!65!black, text=teal!65!black, "{\text{orientation}}" description] \arrow[dr, "{\text{graded multiplicative}}"] & \\
(H\mathbb{Z},\, x+y) & (E,\, F_E(x,y)) & (\mathrm{KGL},\, x+y-\beta xy)
\end{tikzcd}
```
