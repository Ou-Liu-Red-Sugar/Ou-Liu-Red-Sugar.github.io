+++
order = 41
tags = ["GKCL", "GZ9B", "G63X", "G3Z6", "GB7A"]
catalog_order = 314
related = ["multiplicative-group", "nilpotent", "invertible-sheaf", "chern-class", "orientation", "projective-bundle-formula", "motivic-cohomology", "kgl-spectrum", "bott-element", "lazard-ring", "algebraic-cobordism"]
keywords = ["一维交换形式群律", "加法形式群律", "乘法形式群律", "形式对数", "形式群律的高度", "formal logarithm", "additive formal group law", "multiplicative formal group law", "height of a formal group law"]
glossary = ["II:formal group law"]

[[references]]
author = "Ishan Levy"
title = "Lazard’s Ring and Height"
url = "https://math.mit.edu/juvitop/pastseminars/notes_2020_Spring/Levy.pdf#page=3"
lang = "en"
locators = [{ locator = "§3, pp. 3–4" }]

[[references]]
author = "Tom Bachmann and Michael J. Hopkins"
title = "Motivic Eilenberg–Mac Lane spaces at the characteristic"
url = "https://arxiv.org/pdf/2611.02320v1#page=58"
lang = "en"
locators = [{ locator = "Theorem 7.6" }]
+++

# 形式群律

[[multiplicative-group|乘法群]]的单位元是 $1$。取坐标 $x=u-1$，单位元的坐标就成了 $0$。若 $u=1+x$、$v=1+y$，乘积的坐标为
$$
uv-1=(1+x)(1+y)-1=x+y+xy.
$$
乘法在这个坐标下仍能写成多项式。再看逆元，它的坐标要用幂级数来写。
$$
u^{-1}-1=\frac{-x}{1+x}=-x+x^2-x^3+\cdots.
$$
这里可以把 $x$ 当作形式变量，等号表示两边各次的系数都相等。用形式幂级数表示群运算，就得到**形式群律**。只要给出表示乘法的级数，逆元的级数也就随之确定。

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

**加法律与乘法律.** 加法给出 $F_a(x,y)=x+y$。开头的乘法给出 $x+y+xy$。同一个乘法若改用坐标 $x=1-u$、$y=1-v$，就有 $1-uv=x+y-xy$。

给定 $\beta\in R$，考虑带参数 $\beta$ 的乘法律
$$
F_m(x,y)=x+y-\beta xy.
$$
依次取 $\beta=0,-1,1$ 就得到上面的三个例子。要验证结合律，将 $F_m(F_m(x,y),z)$ 和 $F_m(x,F_m(y,z))$ 分别展开，两边都等于
$$
\begin{aligned}
&x+y+z-\beta(xy+xz+yz)\\
&\qquad+\beta^2xyz.
\end{aligned}
$$

**线丛的张量积.** 两个可逆函数的乘法也可以用[[invertible-sheaf|线丛]]来表示。在概形 $X$ 上，平凡线丛 $\mathcal O_X$ 的自同构由截面 $1$ 的像决定，因而都是乘以某个可逆函数。记乘以 $u$ 的自同构为 $m_u$。对两个可逆函数 $u,v$，取 $m_u$ 和 $m_v$ 的张量积。

![在平凡线丛的张量积上，上边的自同构分别在两个因子上乘以 u 和 v，沿两个竖直同构对应于乘以 uv。](#fig-1)
*两条竖直同构都把 $a\otimes b$ 送到 $ab$。由于 $(ua)(vb)=(uv)(ab)$，方块交换。*

$X$ 上的线丛和同构组成群胚，张量积以 $\mathcal O_X$ 为单位，每条线丛的对偶都是它的张量逆。取单位对象的自同构，就恢复了可逆函数及其乘法。在这个意义下，可以把线丛看成可逆函数的范畴化。

若 $L,M$ 是任意两条线丛，能否由它们的[[chern-class|第一 Chern 类]] $x,y$ 算出 $L\otimes M$ 的第一 Chern 类？计算公式随所选的上同调理论和定向而变。

设 $k$ 是域，$X$ 是拟紧光滑 $k$-概形。整系数[[motivic-cohomology|母题上同调]] $H\mathbb Z$ 给出加法律 $c_1(L\otimes M)=x+y$。

在[[kgl-spectrum|周期代数 $K$-理论]] $\mathrm{KGL}$ 中，[[bott-element|Bott 元]] $\beta$ 可逆，双次数为 $(-2,-1)$。标准定向给出 $\beta x=1-[L^\vee]$。由于 $(L\otimes M)^\vee\simeq L^\vee\otimes M^\vee$，有
$$
\begin{aligned}
1-\beta c_1(L\otimes M)
&=[L^\vee][M^\vee]\\
&=(1-\beta x)(1-\beta y).
\end{aligned}
$$
展开并约去 $\beta$，就得到分次乘法律
$$
c_1(L\otimes M)=x+y-\beta xy.
$$

**射影直线与射影平面.** 怎样才能看出多出的这一项？在 $\mathbb P^n_k$ 上取 $L=M=\mathcal O(1)$，记 $x=c_1(\mathcal O(1))$。这时 $L\otimes M\simeq\mathcal O(2)$。

在 $\mathbb P^1$ 上，$x^2=0$，两种理论都给出 $c_1(\mathcal O(2))=2x$。到了 $\mathbb P^2$ 上，[[projective-bundle-formula|射影丛公式]]给出系数环上的一组基 $1,x,x^2$。此时 $x^2\ne 0$，而 $\mathrm{KGL}$ 中的 $\beta$ 可逆，故
$$
c_1^{\mathrm{KGL}}(\mathcal{O}_{\mathbb{P}^2}(2))=2x-\beta x^2\ne 2x.
$$

## 性质

**形式逆元.** 为什么定义里不必另列逆元的条件？由 $F(x,0)=x$ 和交换律，除了一次项以外，每一项都同时含有 $x$ 和 $y$，即
$$
F(x,y)=x+y+\sum_{i,j\ge1}a_{ij}x^iy^j,\quad a_{ij}=a_{ji}.
$$
要求 $\iota(x)\in xR[[x]]$ 满足 $F(x,\iota(x))=0$。把 $\iota(x)$ 代入 $y$ 后，在 $x^n$ 的系数中，只有一次项 $y$ 用到 $\iota(x)$ 的第 $n$ 次系数。每个混合项都已含有因子 $x$，所以只用到先前求出的系数。这样逐次比较就能唯一确定 $\iota$。对乘法律，直接解一次方程即可。
$$
\begin{aligned}
\iota(x)&=-x+a_{11}x^2+\cdots,\\
\iota_m(x)&=-x/(1-\beta x).
\end{aligned}
$$

例如在交换 $R$-代数 $A$ 中，可把两个[[nilpotent|幂零元]] $a,b$ 代入 $F$。若 $a^m=b^n=0$，总次数至少为 $m+n-1$ 的单项式都为零。因此 $F(a,b)$ 只用到有限项，且仍属于幂零理想 $(a,b)$。由群律的恒等式和刚求出的逆元，$A$ 的幂零元在这个运算下组成交换群。任一 $R$-代数同态都与这个运算相容。

**定向与群律.** 前面两种上同调理论各用一个公式就能处理所有线丛。这样的公式从哪里来？

设 $k$ 是域，$E$ 是同伦范畴 $\mathrm h\mathsf{SH}(k)$ 中带[[orientation|定向]]的交换环对象。在母题同伦范畴中用 $P=\mathbb P^\infty_k$ 分类线丛，取万有商线丛 $\mathcal O(1)$ 的第一 Chern 类
$$
t=c_1^E(\mathcal O(1))\in E^{2,1}(P).
$$
记 $x,y$ 为 $t$ 沿 $P\times P$ 的两个投影的拉回。两条拉回线丛的张量积由映射 $\mu\colon P\times P\to P$ 分类。

记 $B=E^{*,*}(k)$。由射影丛公式，$\mathbb P^n_k$ 上的每个上同调类都能唯一地写成 $1,t,\ldots,t^n$ 的 $B$-线性组合。从 $\mathbb P^{n+1}_k$ 限制到 $\mathbb P^n_k$，只需去掉 $t^{n+1}$ 项。各双次数上的限制映射都是满射，故 $\lim^1$ 项为零。

逐个双次数取逆极限，就得到幂级数环 $B[[t]]$。在两个因子上分别这样做，便能将 $\mu^*t$ 展开为二元幂级数 $F_E(x,y)$。

![上边沿张量积映射拉回，下边用形式群律代入变量 t，两条竖线由射影丛公式给出。](#fig-2)
*从左上角的 $t$ 出发，先拉回再展开，或先展开再代入，都得到 $F_E(x,y)$。*

平凡线丛的第一 Chern 类为零，张量积又在同构意义下满足交换律和结合律，故 $F_E$ 满足定义中的三式。由于 $x,y$ 和 $F_E$ 的双次数都是 $(2,1)$，$x^iy^j$ 的系数属于 $E^{2(1-i-j),1-i-j}(k)$。因此可以取 $E^{-2*,-*}(k)$ 为群律的系数环。

设 $L,M$ 是拟紧光滑 $k$-概形 $X$ 上的线丛，分类映射分别为 $a_L,a_M$。要给 $L\otimes M$ 分类，只需把这两个映射合在一起，再与 $\mu$ 复合。

![从 X 到 P 的分类映射经由 P 的二重积和张量积映射分解。](#fig-3)
*沿斜边拉回 $t$ 就得到 $c_1^E(L\otimes M)$。沿折线拉回，则把 $x,y$ 换成 $L,M$ 的第一 Chern 类。*

两条路径给出同一个上同调类，故
$$
c_1^E(L\otimes M)=F_E(c_1^E(L),c_1^E(M)).
$$

**为何只需算有限项.** 两个第一 Chern 类都是幂零元，所以可以代入幂级数。事实上，由于 $X$ 拟紧，可取有限开覆盖 $U_1,\ldots,U_n$，使 $L$ 在每个 $U_i$ 上都平凡。于是 $c_1^E(L)$ 在每个 $U_i$ 上都为零，可提升为支集在 $X\setminus U_i$ 中的类。

取这 $n$ 个提升的杯积，所得的类支撑在各支集的交中。这个交集为空，因为
$$
\bigcap_{i=1}^n(X\setminus U_i)=\varnothing.
$$
因此杯积为零，从而 $c_1^E(L)^n=0$。同理 $c_1^E(M)$ 也幂零。

**改换定向.** 改换定向后，同一条线丛的第一 Chern 类从 $x$ 变为 $g(x)$。这里 $g$ 保持双次数，且两种定向在射影直线上有相同的归一化，因而
$$
g(x)=x+b_1x^2+\cdots.
$$
记新旧群律分别为 $F'$ 和 $F$。用新定向计算 $L\otimes M$ 的第一 Chern 类，也可以先用旧定向计算，再作坐标变换。因此
$$
F'(g(x),g(y))=g(F(x,y)).
$$
这种一次项为 $x$ 的坐标变换称为**严格坐标变换**。开头从 $u-1$ 改到 $1-u$ 时，一次项是 $-x$。

**形式对数.** 给定交换环 $R$ 上的形式群律 $F$，能否用严格坐标变换把它化为加法律？这样的级数 $\ell(x)=x+\cdots$ 称为 $F$ 的**形式对数**，它满足
$$
\ell(F(x,y))=\ell(x)+\ell(y).
$$
用 $\partial_2$ 表示对第二个变量求偏导，记 $A(t)=\partial_2 F(t,0)$。对上式两边关于 $y$ 求导，再令 $y=0$，得到 $\ell'(x)A(x)=1$。由于 $A(0)=1$，$A$ 有乘法逆元。若 $R$ 是 $\mathbb Q$-代数，就能逐项积分，唯一的候选是
$$
\ell(x)=\int_0^x\frac{\mathrm{d}t}{A(t)}.
$$
还需验证这个级数满足对数恒等式。对结合律 $F(F(x,y),z)=F(x,F(y,z))$ 两边关于 $z$ 求导，再令 $z=0$，得
$$
A(F(x,y))=\partial_2 F(x,y)\,A(y).
$$
因此 $\ell(F(x,y))$ 对 $y$ 的导数是 $1/A(y)$，与 $\ell(x)+\ell(y)$ 的导数相同。在 $y=0$ 处两边都等于 $\ell(x)$。在 $\mathbb Q$-代数上，这就证明了两边相等。

**整数与正特征.** 取 $F_m(x,y)=x+y-xy$，则 $A(t)=1-t$。在 $\mathbb Q$ 上，形式对数的开头是 $x+x^2/2+\cdots$。由于二次项的系数不在 $\mathbb Z$ 中，这条群律在 $\mathbb Z$ 上没有形式对数。

在 $\mathbb F_p$ 上，按群律 $F$ 将 $p$ 个 $x$ 相加，记所得的级数为 $[p]_F(x)$。加法律给出 $px=0$。对上面的乘法律，按 $F_m$ 将 $p$ 个 $x$ 相加，对应于将 $p$ 个 $1-x$ 相乘，故
$$
[p]_{F_m}(x)=1-(1-x)^p=x^p.
$$
若有形式对数 $\ell$，就有 $\ell(x^p)=p\ell(x)=0$，但左边的首项是 $x^p$。

**高度.** 在 $\mathbb F_p$ 上，若 $[p]_F\ne0$，它的首个非零项的次数总是 $p$ 的幂，写成 $p^h$。称 $h$ 为 $F$ 的**高度**。若 $[p]_F=0$，规定高度为 $\infty$。上例中 $\beta=1$ 的乘法律高度为 $1$，加法律高度为 $\infty$。

## 关联

**Lazard 环与代数配边.** 能否把各条群律的系数统一起来？[[lazard-ring|Lazard 环]] $\mathbb L$ 上有一条万有形式群律。给定交换环 $R$ 上的一维交换形式群律 $F$，恰有一个环同态 $\mathbb L\to R$ 把万有群律的各项系数送到 $F$ 的相应系数。选取齐次多项式生成元后，有非典范同构
$$
\mathbb L_*\cong\mathbb Z[t_1,t_2,\ldots],\quad |t_i|=i.
$$
在任意域 $k$ 上，[[algebraic-cobordism|代数配边谱]] $\mathrm{MGL}$ 的定向给出的分类映射是整系数同构（Bachmann–Hopkins，定理 7.6）。
$$
\mathbb L_*\xrightarrow{\sim}\mathrm{MGL}^{-2*,-*}(k).
$$

在 $\mathrm h\mathsf{SH}(k)$ 中，给交换环对象 $E$ 选定一个定向，相当于给出一个交换环态射 $\varphi_E\colon\mathrm{MGL}\to E$。在系数环上，这个态射把万有形式群律送到 $F_E$。

![从代数配边谱按选定的定向分别映到母题上同调谱、E 和周期代数 K 理论谱。](#fig-4)
*对 $H\mathbb Z$ 和 $\mathrm{KGL}$ 取标准定向，就分别得到加法律 $x+y$ 和分次乘法律 $x+y-\beta xy$。*

## 补充

### 为什么 $[p]_F$ 首个非零项的次数一定是 $p$ 的幂？

设 $F$ 是 $\mathbb F_p$ 上的一维交换形式群律，$[p]_F$ 的首项为 $ax^d$。由结合律和交换律，按 $F$ 将 $p$ 个 $F(x,y)$ 相加时，可以先把所有的 $x$ 加在一起，再把所有的 $y$ 加在一起。于是
$$
[p]_F(F(x,y))=F([p]_F(x),[p]_F(y)).
$$
比较两边总次数为 $d$ 的项，约去 $a$，得到
$$
(x+y)^d=x^d+y^d.
$$
写 $d=p^hm$，其中 $p\nmid m$。左边等于 $(x^{p^h}+y^{p^h})^m$。若 $m>1$，混合项 $x^{d-p^h}y^{p^h}$ 的系数为 $m\ne0$，与右边矛盾。因此 $m=1$，即 $d=p^h$。

# formal group law

The identity of the [[multiplicative-group|multiplicative group]] is $1$. The coordinate $x=u-1$ puts the identity at $0$. For $u=1+x$ and $v=1+y$, the coordinate of the product is
$$
uv-1=(1+x)(1+y)-1=x+y+xy.
$$
In this coordinate, multiplication is still given by a polynomial. Inversion, however, leads to a power series.
$$
u^{-1}-1=\frac{-x}{1+x}=-x+x^2-x^3+\cdots.
$$
We can treat $x$ as a formal variable and interpret equality coefficient by coefficient. A **formal group law** expresses a group operation as a formal power series. The series for multiplication already determines the series for inversion.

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

**Additive and multiplicative laws.** Addition gives $F_a(x,y)=x+y$. Multiplication in the opening example gives $x+y+xy$. Writing the same multiplication in the coordinates $x=1-u$ and $y=1-v$ gives $1-uv=x+y-xy$.

For any $\beta\in R$, consider the multiplicative law with parameter $\beta$,
$$
F_m(x,y)=x+y-\beta xy.
$$
The three examples correspond to $\beta=0,-1,1$, respectively. To check associativity, expand $F_m(F_m(x,y),z)$ and $F_m(x,F_m(y,z))$. Both give
$$
\begin{aligned}
&x+y+z-\beta(xy+xz+yz)\\
&\qquad+\beta^2xyz.
\end{aligned}
$$

**Tensor products of line bundles.** Multiplication of invertible functions has an interpretation in terms of [[invertible-sheaf|line bundles]]. On a scheme $X$, an automorphism of the trivial line bundle $\mathcal O_X$ is determined by the image of the section $1$, so it is multiplication by an invertible function. Write $m_u$ for multiplication by $u$. For two invertible functions $u,v$, take the tensor product of $m_u$ and $m_v$.

![Multiplication by u and v on the two tensor factors gives multiplication by uv under the canonical identification with the trivial line bundle.](#fig-1)
*The vertical isomorphisms send $a\otimes b$ to $ab$. The square commutes because $(ua)(vb)=(uv)(ab)$.*

The line bundles on $X$ and their isomorphisms form a groupoid. Under tensor product the unit is $\mathcal O_X$, and every line bundle has its dual as an inverse. Taking automorphisms of the unit recovers the group of invertible functions. In this sense, line bundles categorify invertible functions.

For arbitrary line bundles $L,M$, can we compute the first Chern class of $L\otimes M$ from their [[chern-class|first Chern classes]] $x,y$? The formula depends on the cohomology theory and its orientation.

Let $k$ be a field and $X$ a quasi-compact smooth $k$-scheme. Integral [[motivic-cohomology|motivic cohomology]] $H\mathbb Z$ gives the additive law $c_1(L\otimes M)=x+y$.

In [[kgl-spectrum|periodic algebraic $K$-theory]] $\mathrm{KGL}$ the [[bott-element|Bott element]] $\beta$ is invertible of bidegree $(-2,-1)$. The standard orientation gives $\beta x=1-[L^\vee]$. Since $(L\otimes M)^\vee\simeq L^\vee\otimes M^\vee$, we have
$$
\begin{aligned}
1-\beta c_1(L\otimes M)
&=[L^\vee][M^\vee]\\
&=(1-\beta x)(1-\beta y).
\end{aligned}
$$
Expanding and cancelling $\beta$ gives the graded multiplicative law
$$
c_1(L\otimes M)=x+y-\beta xy.
$$

**The projective line and the projective plane.** Where can we see the extra term? On $\mathbb P^n_k$ take $L=M=\mathcal O(1)$ and put $x=c_1(\mathcal O(1))$. Then $L\otimes M\simeq\mathcal O(2)$.

On $\mathbb P^1$ we have $x^2=0$, so both theories give $c_1(\mathcal O(2))=2x$. On $\mathbb P^2$ the [[projective-bundle-formula|projective bundle formula]] gives a basis $1,x,x^2$ over the coefficient ring. Now $x^2\ne 0$, and $\beta$ is invertible in $\mathrm{KGL}$, so
$$
c_1^{\mathrm{KGL}}(\mathcal{O}_{\mathbb{P}^2}(2))=2x-\beta x^2\ne 2x.
$$

## Properties

**Formal inverse.** Why does the definition require no separate axiom for inverses? By $F(x,0)=x$ and commutativity, every term beyond the linear ones involves both variables. Thus
$$
F(x,y)=x+y+\sum_{i,j\ge1}a_{ij}x^iy^j,\quad a_{ij}=a_{ji}.
$$
We seek $\iota(x)\in xR[[x]]$ satisfying $F(x,\iota(x))=0$. After we substitute $\iota(x)$ for $y$, only the linear term $y$ contributes the degree $n$ coefficient of $\iota$ to the coefficient of $x^n$. Each mixed term already contains a factor of $x$ and so uses only coefficients of lower degree. Comparing coefficients determines $\iota$ uniquely. For the multiplicative law we can solve a linear equation directly.
$$
\begin{aligned}
\iota(x)&=-x+a_{11}x^2+\cdots,\\
\iota_m(x)&=-x/(1-\beta x).
\end{aligned}
$$

For instance, we can evaluate $F$ on two [[nilpotent|nilpotent elements]] $a,b$ of a commutative $R$-algebra $A$. If $a^m=b^n=0$, all monomials of total degree at least $m+n-1$ vanish. Thus only finitely many terms contribute to $F(a,b)$, and the result lies in the nilpotent ideal $(a,b)$. The identities for $F$ and the inverse just constructed make the nilpotent elements of $A$ into an abelian group under this operation. Every $R$-algebra map preserves this operation.

**Orientations and group laws.** In each of our two cohomology theories, a single formula works for all line bundles. Where does such a formula come from?

Let $k$ be a field and let $E$ be a commutative ring object with an [[orientation|orientation]] in the homotopy category $\mathrm h\mathsf{SH}(k)$. In the motivic homotopy category, $P=\mathbb P^\infty_k$ classifies line bundles. Take the first Chern class of the universal quotient line bundle $\mathcal O(1)$,
$$
t=c_1^E(\mathcal O(1))\in E^{2,1}(P).
$$
Write $x,y$ for the pullbacks of $t$ along the two projections from $P\times P$. A map $\mu\colon P\times P\to P$ classifies the tensor product of the two pullbacks of the universal line bundle.

Write $B=E^{*,*}(k)$. By the projective bundle formula, each cohomology class on $\mathbb P^n_k$ has a unique expansion in the $B$-basis $1,t,\ldots,t^n$. Restriction from $\mathbb P^{n+1}_k$ to $\mathbb P^n_k$ drops the $t^{n+1}$ term. The restriction maps are surjective in every bidegree, so the $\lim^1$ term vanishes.

Taking the inverse limit in each bidegree gives the power series ring $B[[t]]$. Applying this to both factors, we can expand $\mu^*t$ as a series $F_E(x,y)$ in two variables.

![Under the projective bundle isomorphisms, pullback along the tensor product map substitutes the formal group law for the coordinate.](#fig-2)
*Starting with $t$ at the upper left, we can either pull back and then expand, or expand and then substitute. Both paths give $F_E(x,y)$.*

The trivial line bundle has first Chern class zero, and tensor product is commutative and associative up to isomorphism. Thus $F_E$ satisfies all three identities. Since $x,y$ and $F_E$ have bidegree $(2,1)$, the coefficient of $x^iy^j$ lies in $E^{2(1-i-j),1-i-j}(k)$. We can thus take $E^{-2*,-*}(k)$ as the coefficient ring of the law.

Let $a_L,a_M$ classify two line bundles $L,M$ on a quasi-compact smooth $k$-scheme $X$. To classify $L\otimes M$, pair these two maps and compose with $\mu$.

![The classifying map for the tensor product factors through the product of two copies of P.](#fig-3)
*Pulling $t$ back along the diagonal arrow gives $c_1^E(L\otimes M)$. Pullback along the other two sides substitutes the first Chern classes of $L,M$ for $x,y$.*

The two pullbacks agree, so
$$
c_1^E(L\otimes M)=F_E(c_1^E(L),c_1^E(M)).
$$

**Why only finitely many terms contribute.** We can make this substitution because both first Chern classes are nilpotent. Since $X$ is quasi-compact, choose a finite open cover $U_1,\ldots,U_n$ trivializing $L$. The class $c_1^E(L)$ vanishes on $U_i$, so it lifts to a class supported on $X\setminus U_i$. The cup product of the $n$ lifts is supported on
$$
\bigcap_{i=1}^n(X\setminus U_i)=\varnothing.
$$
Hence $c_1^E(L)^n=0$. The same argument applies to $M$.

**Changing the orientation.** A change of orientation replaces the first Chern class $x$ of a line bundle by $g(x)$. The series $g$ preserves bidegrees. Both orientations have the same normalization on the projective line, so
$$
g(x)=x+b_1x^2+\cdots.
$$
Write $F$ for the original law and $F'$ for the new one. To find the new first Chern class of $L\otimes M$, we can use the original orientation and then change coordinates. Thus
$$
F'(g(x),g(y))=g(F(x,y)).
$$
A coordinate change with linear term $x$ is called **strict**. In our initial example, passing from $u-1$ to $1-u$ reverses the sign of the linear term.

**Formal logarithms.** Given a formal group law $F$ over a commutative ring $R$, can a strict change of coordinate turn $F$ into the additive law? Such a series $\ell(x)=x+\cdots$ is called a **formal logarithm** of $F$. It satisfies
$$
\ell(F(x,y))=\ell(x)+\ell(y).
$$
Write $\partial_2$ for differentiation in the second variable and put $A(t)=\partial_2 F(t,0)$. Differentiating the identity with respect to $y$ and setting $y=0$ gives $\ell'(x)A(x)=1$. Since $A(0)=1$, the series $A$ has a multiplicative inverse. If $R$ is a $\mathbb Q$-algebra, termwise integration gives the only possible logarithm,
$$
\ell(x)=\int_0^x\frac{\mathrm{d}t}{A(t)}.
$$
We still need to verify the logarithm identity. Differentiate the associativity identity $F(F(x,y),z)=F(x,F(y,z))$ with respect to $z$ and set $z=0$ to get
$$
A(F(x,y))=\partial_2 F(x,y)\,A(y).
$$
Thus the derivative of $\ell(F(x,y))$ with respect to $y$ is $1/A(y)$, the same as that of $\ell(x)+\ell(y)$. At $y=0$ both sides equal $\ell(x)$. Over a $\mathbb Q$-algebra this proves the identity.

**Over the integers and in positive characteristic.** For $F_m(x,y)=x+y-xy$ we have $A(t)=1-t$. Over $\mathbb Q$ the logarithm begins with $x+x^2/2+\cdots$. The quadratic coefficient rules out a logarithm over $\mathbb Z$.

Over $\mathbb F_p$, write $[p]_F(x)$ for the sum of $p$ copies of $x$ under the law $F$. The additive law gives $px=0$. Under the multiplicative law above, adding $p$ copies of $x$ corresponds to multiplying $p$ copies of $1-x$, so
$$
[p]_{F_m}(x)=1-(1-x)^p=x^p.
$$
A logarithm $\ell$ would satisfy $\ell(x^p)=p\ell(x)=0$, yet the leading term on the left is $x^p$.

**Height.** Over $\mathbb F_p$, if $[p]_F\ne0$, its leading term has degree $p^h$ for some $h$. We call $h$ the **height** of $F$. If $[p]_F=0$, the height is $\infty$. In the example above, the multiplicative law with $\beta=1$ has height $1$ and the additive law has infinite height.

## Connections

**The Lazard ring and algebraic cobordism.** Can we describe the coefficients of all these laws at once? The [[lazard-ring|Lazard ring]] $\mathbb L$ carries a universal formal group law. For any one-dimensional commutative formal group law $F$ over a commutative ring $R$, there is a unique ring map $\mathbb L\to R$ sending each coefficient of the universal law to the corresponding coefficient of $F$. A choice of homogeneous polynomial generators gives a noncanonical isomorphism
$$
\mathbb L_*\cong\mathbb Z[t_1,t_2,\ldots],\quad |t_i|=i.
$$
Over any field $k$, the classifying map for the orientation of the [[algebraic-cobordism|algebraic cobordism spectrum]] $\mathrm{MGL}$ is an integral isomorphism (Bachmann–Hopkins, Theorem 7.6).
$$
\mathbb L_*\xrightarrow{\sim}\mathrm{MGL}^{-2*,-*}(k).
$$

In $\mathrm h\mathsf{SH}(k)$, choosing an orientation of a commutative ring object $E$ amounts to giving a map of commutative rings $\varphi_E\colon\mathrm{MGL}\to E$. On coefficients, this map sends the universal formal group law to $F_E$.

![Maps from algebraic cobordism to motivic cohomology, E and periodic algebraic K-theory corresponding to the chosen orientations.](#fig-4)
*The standard orientations of $H\mathbb Z$ and $\mathrm{KGL}$ give the additive law $x+y$ and the graded multiplicative law $x+y-\beta xy$, respectively.*

## Supplements

### Why is the degree of the first nonzero term of $[p]_F$ a power of $p$?

Let $F$ be a one-dimensional commutative formal group law over $\mathbb F_p$, and suppose $[p]_F$ has leading term $ax^d$. By associativity and commutativity, we can add $p$ copies of $F(x,y)$ by grouping all the copies of $x$ together and all the copies of $y$ together. Thus
$$
[p]_F(F(x,y))=F([p]_F(x),[p]_F(y)).
$$
Comparing the terms of total degree $d$ and cancelling $a$ gives
$$
(x+y)^d=x^d+y^d.
$$
Write $d=p^hm$ with $p\nmid m$. The left side is $(x^{p^h}+y^{p^h})^m$. If $m>1$, the mixed term $x^{d-p^h}y^{p^h}$ has coefficient $m\ne0$, contradicting the right side. Thus $m=1$ and $d=p^h$.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=3.8em,row sep=2.4em]
\mathcal O_X\otimes\mathcal O_X\arrow[r,"{m_u\otimes m_v}"]\arrow[d,"\sim"']&\mathcal O_X\otimes\mathcal O_X\arrow[d,"\sim"]\\
\mathcal O_X\arrow[r,"{m_{uv}}"',draw=teal!65!black,text=teal!65!black]&\mathcal O_X
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[column sep=4.4em,row sep=2.6em]
E^{*,*}(P)\arrow[r,"\mu^*"]\arrow[d,"\wr"']&E^{*,*}(P\times P)\arrow[d,"\wr"]\\
B[[t]]\arrow[r,"{t\,\mapsto\,F_E(x,y)}"',draw=teal!65!black,text=teal!65!black]&B[[x,y]]
\end{tikzcd}
```

```tikz fig-3
\begin{tikzcd}[column sep=4.4em,row sep=2.8em]
X\arrow[r,"{(a_L,a_M)}"]\arrow[dr,"{a_{L\otimes M}}"',draw=teal!65!black,text=teal!65!black]&P\times P\arrow[d,"\mu"]\\
&P
\end{tikzcd}
```

```tikz fig-4
\begin{tikzcd}[column sep=2.1em,row sep=2.8em]
&\mathrm{MGL}\arrow[dl,"{\varphi_{H\mathbb Z}}"']\arrow[d,"\varphi_E",draw=teal!65!black,text=teal!65!black]\arrow[dr,"{\varphi_{\mathrm{KGL}}}"]&\\
H\mathbb Z&E&\mathrm{KGL}
\end{tikzcd}
```
