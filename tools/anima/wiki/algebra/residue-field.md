+++
order = 1
catalog_order = 342
related = ["prime-ideal", "closed-point", "generic-point", "ring-localization", "scheme-fiber", "nisnevich-cover"]
tags = ["GPED", "GRNN"]
use_order = { GRNN = 36 }
+++

# 剩余域

在实[[affine-line|仿射直线]]上，把实数 $a$ 代入实系数多项式 $f(t)$，就得到实数 $f(a)$。这条直线上还有由 $t^2+1$ 确定的[[closed-point|闭点]] $x$。在 $x$ 处，坐标 $t$ 的值应当满足方程 $t^2+1=0$，可这个方程没有实根。那么，$f$ 在 $x$ 处的值属于哪个域呢？

两个多项式在 $x$ 处取值相同，当且仅当它们的差能被 $t^2+1$ 整除。这也就是说，它们除以 $t^2+1$ 所得的余数相同，因而在商环 $\mathbb R[t]/(t^2+1)$ 中代表同一个剩余类。

由于 $t^2+1$ 在 $\mathbb R$ 上不可约，这个商环是域。这就是 $x$ 处的**剩余域**。

在一般的概形上，正则函数只需在 $x$ 附近有定义，就可以在 $x$ 处取值。于是我们把多项式换成正则函数在 $x$ 处的芽。这些芽组成[[local-ring|局部环]]，其中在 $x$ 处为零的芽恰好组成它的极大理想。跟上面的例子一样，对这个理想取商就得到取值所在的域。

## 定义

设 $x$ 是概形 $X$ 的一点，$\mathfrak m_x$ 是局部环 $\mathcal O_{X,x}$ 的极大理想。$x$ 处的**剩余域**定义为
$$
\kappa(x)=\mathcal O_{X,x}/\mathfrak m_x.
$$

若 $x$ 在仿射开集 $\operatorname{Spec}A$ 中对应于[[prime-ideal|素理想]] $\mathfrak p$，也记这个域为 $\kappa(\mathfrak p)$。正则函数 $f$ 的芽在这个域中的像就是 $f$ 在 $x$ 处的值，记为 $\operatorname{ev}_x(f)$。

## 等价刻画

设 $x\in\operatorname{Spec}A$ 对应于素理想 $\mathfrak p$。局部环 $A_{\mathfrak p}$ 是把 $A\setminus\mathfrak p$ 中的元素都变成可逆元所得的[[ring-localization|局部化]]。若先对 $\mathfrak p$ 取商，这些元素的像恰好是整环 $A/\mathfrak p$ 的所有非零元。把它们都变成可逆元就得到分式域。由于局部化与取商交换，
$$
\kappa(x)=A_{\mathfrak p}/\mathfrak p A_{\mathfrak p}\cong\operatorname{Frac}(A/\mathfrak p).
$$

因而在 $x$ 处取值就是作复合
$$
\operatorname{ev}_x\colon A\twoheadrightarrow A/\mathfrak p\hookrightarrow\kappa(x).
$$
它的核是 $\mathfrak p$。特别地，若 $\mathfrak p$ 是极大理想，商环本身就是域。

## 例子

**同一闭点上方的两个复值点.** 回到实仿射直线上的闭点 $x=(t^2+1)$。记 $\tau$ 为 $t$ 在 $\kappa(x)=\mathbb R[t]/(t^2+1)$ 中的剩余类。由 $\tau^2=-1$ 得
$$
\operatorname{ev}_x(t^3+2t)=\tau^3+2\tau=\tau.
$$

要把这个值写成复数，还得选定 $\mathbb R$-代数嵌入 $\kappa(x)\hookrightarrow\mathbb C$。由于 $\tau$ 的像只能是 $i$ 或 $-i$，这样的嵌入恰有两个。它们分别给出在 $i$ 和 $-i$ 处求值的同态 $\mathbb R[t]\to\mathbb C$。两者的核都是 $(t^2+1)$，所以这两个复值点的像都是 $x$。

**算术曲面上的点.** 在 $\operatorname{Spec}\mathbb Z[t]$ 上，[[generic-point|泛点]] $(0)$ 的剩余域为 $\mathbb Q(t)$。现在把同一个方程 $t^2+1=0$ 分别模 $3$ 和模 $5$ 化简。它在 $3$ 和 $5$ 上方分别给出
$$
\mathbb Z[t]/(3,t^2+1)\cong\mathbb F_9,\qquad \mathbb Z[t]/(5,t^2+1)\cong\mathbb F_5\times\mathbb F_5.
$$
这是因为 $t^2+1$ 模 $3$ 不可约，模 $5$ 则分解为 $(t-2)(t+2)$。所以前一个商环给出一个闭点，后一个给出两个闭点。

## 性质

**域值点.** 设 $x\in\operatorname{Spec}A$ 对应于 $\mathfrak p$，$K$ 是域。给定核为 $\mathfrak p$ 的同态 $\varphi\colon A\to K$，能否像实直线的例子那样，先在 $x$ 处取值，再把剩余域嵌入 $K$？

因为 $\ker\varphi=\mathfrak p$，它诱导嵌入 $A/\mathfrak p\hookrightarrow K$。又因为 $\mathfrak p$ 外的元素在 $K$ 中的像都可逆，$\varphi$ 也诱导同态 $A_{\mathfrak p}\to K$。

![先取商再取分式域与先局部化再取商给出同一剩余域。两条通往 K 的实线确定虚线所示的嵌入。](#fig-1)
*左上方块中的 $q$ 是商映射，$\iota$ 是局部化映射。虚线表示待求的域嵌入。*

从 $A/\mathfrak p$ 和 $A_{\mathfrak p}$ 到 $K$ 的两个同态在 $A$ 上都等于 $\varphi$。图中的方块是[[pushout|推出]]，因而有唯一的嵌入 $\bar\varphi\colon\kappa(x)\hookrightarrow K$ 使图交换。用分式写出这个嵌入，就是
$$
\bar\varphi\left(\frac{\bar a}{\bar s}\right)=\frac{\varphi(a)}{\varphi(s)}\qquad(s\notin\mathfrak p).
$$
反过来，任一这样的嵌入与 $\operatorname{ev}_x$ 复合，都给出核为 $\mathfrak p$ 的同态。

若把域 $K$ 换成一般交换环 $R$，非零元未必可逆。例如 $\mathbb Z\to\mathbb Z$ 的恒等同态的核为 $(0)$，却不能经由 $\kappa((0))=\mathbb Q$ 分解，因为 $2$ 在 $\mathbb Z$ 中没有逆元。

**从仿射开集到概形.** 对任意概形 $X$，局部环到剩余域的商映射给出典范态射
$$
\iota_x\colon\operatorname{Spec}\kappa(x)\longrightarrow X.
$$
若 $p\colon\operatorname{Spec}K\to X$ 的像为 $x$，则 $p$ 经由包含 $x$ 的任一仿射开集分解。于是仿射情形的结论给出唯一的域嵌入 $\kappa(x)\hookrightarrow K$，使得 $p$ 是以下复合
$$
\operatorname{Spec}K\longrightarrow\operatorname{Spec}\kappa(x)\xrightarrow{\iota_x}X.
$$

**闭点判别法.** 若 $X$ 在域 $k$ 上局部有限型，则 $x$ 为闭点当且仅当 $[\kappa(x):k]<\infty$。

闭性可以在开覆盖上检验。取包含 $x$ 的有限型仿射开集 $\operatorname{Spec}A$，设 $x$ 对应于素理想 $\mathfrak p$。在这个开集里，$x$ 是闭点当且仅当 $\mathfrak p$ 是极大理想。若 $\mathfrak p$ 极大，则由 Zariski 引理，域 $A/\mathfrak p$ 在 $k$ 上有限。反过来，若 $\kappa(x)$ 在 $k$ 上有限，则其子代数 $A/\mathfrak p$ 是有限维整环，因而是域。

局部有限型的假设不能省去。例如 $\operatorname{Spec}k(t)$ 的唯一一点是闭点，它的剩余域却是超越扩张 $k(t)$。

**在纤维上取有理点.** 给定概形态射 $f\colon Y\to X$，沿 $\iota_x$ 作[[pullback-category|拉回]]，就得到 $x$ 处的[[scheme-fiber|概形纤维]] $Y_x$。要把 $\iota_x$ 提升到 $Y$，就是要找 $\tilde y\colon\operatorname{Spec}\kappa(x)\to Y$ 使 $f\circ\tilde y=\iota_x$。

![右下方是沿剩余域点拉回 Y 的方块。给定到 Y 的提升，就有唯一的截面与 j 复合后等于这个提升。](#fig-2)
*右下方块定义纤维 $Y_x$。虚线表示满足 $f_x\circ s=\mathrm{id}$ 和 $j\circ s=\tilde y$ 的唯一态射。*

由拉回的泛性质，每个提升都给出唯一的截面 $s$，也就是 $Y_x$ 的一个 $\kappa(x)$-有理点。反过来，截面 $s$ 给出提升 $j\circ s$。

设 $y$ 是这个提升的像。由域值点的分解，提升恰好给出一个与 $\kappa(x)\to\kappa(y)$ 相容的域嵌入 $\kappa(y)\hookrightarrow\kappa(x)$，使复合为恒等映射。这个嵌入因而也是满射。所以 $Y_x$ 的 $\kappa(x)$-有理点一一对应于 $x$ 上方使自然映射 $\kappa(x)\to\kappa(y)$ 成为同构的点 $y$。

## 关联

**Nisnevich 覆盖.** 对平展态射族 $(f_i\colon U_i\to X)_{i\in I}$，若每个点 $x$ 都有一个不扩张剩余域的提升，就称这族态射为 [[nisnevich-cover|Nisnevich 覆盖]]。换用点函子的语言，这恰好要求对每个域 $K$，映射
$$
\coprod_{i\in I}U_i(K)\longrightarrow X(K)
$$
都是满射。

事实上，给定像为 $x$ 的 $K$-值点，先提升 $\iota_x$，再沿 $\operatorname{Spec}K\to\operatorname{Spec}\kappa(x)$ 预复合，就能提升原来的点。反过来，取 $K=\kappa(x)$，对 $\iota_x$ 用满射条件即可。

## 补充

### 怎样从纤维的坐标环看出哪些点是有理点？

**计算纤维的坐标环.** 设 $\varphi\colon A\to B$ 是环同态，取素理想 $\mathfrak p\subset A$，记 $S=A\setminus\mathfrak p$。由于局部化与取商交换，纤维的坐标环为
$$
F=B\otimes_A\kappa(\mathfrak p)\cong S^{-1}B/\mathfrak p S^{-1}B.
$$
局部化保留与 $\varphi(S)$ 不相交的素理想，取商又要求这些素理想包含 $\varphi(\mathfrak p)$。合起来，$\operatorname{Spec}F$ 的点恰好对应于满足 $\varphi^{-1}(\mathfrak q)=\mathfrak p$ 的素理想 $\mathfrak q\subset B$。从 $B/\mathfrak q$ 到它的局部化只倒置了非零元，因而分式域没有改变。这个点在纤维中的剩余域仍为 $\kappa(\mathfrak q)$。

**有理点的判别.** 一个有理点给出 $\kappa(\mathfrak p)$-代数同态 $s\colon F\to\kappa(\mathfrak p)$。设 $\mathfrak q$ 是 $\ker s$ 在 $B$ 中的原像。由剩余域的泛性质，$s$ 诱导的域同态 $\bar s$ 满足
$$
\kappa(\mathfrak p)\xrightarrow{i}\kappa(\mathfrak q)\xrightarrow{\bar s}\kappa(\mathfrak p),\qquad \bar s\circ i=\mathrm{id}.
$$
因此 $\bar s$ 是满射，又因它是域同态，必为单射。于是 $i$ 是同构。反过来，若 $i$ 是同构，则复合 $F\to\kappa(\mathfrak q)\xrightarrow{i^{-1}}\kappa(\mathfrak p)$ 给出对应的有理点。

**二次平展覆盖的两个纤维.** 取 $A=\mathbb{Q}[t,t^{-1}]$ 上的二次平展扩张 $B=A[u]/(u^2-t)$。这里 $u$ 可逆，因而导数 $2u$ 也可逆。对 $a\in\mathbb Q^\times$，记 $F_a=B\otimes_A\kappa((t-a))$。对 $a=2,4$ 分别得到
$$
\begin{aligned} F_2&\cong\mathbb Q[u]/(u^2-2)\\&\cong\mathbb Q(\sqrt 2),\\ F_4&\cong\mathbb Q[u]/(u^2-4)\\&\cong\mathbb Q\times\mathbb Q.\end{aligned}
$$

![在 t 等于 2 的纤维中，根号 2 与负根号 2 同属一个闭点。在 t 等于 4 的纤维中，正负 2 属于两个闭点。](#fig-3)
*左边的两个根互为共轭，给出同一个闭点。右边的两个根都在 $\mathbb Q$ 中，分别给出一个有理点。*

在 $t=2$ 上方只有一个点，它的剩余域是 $\mathbb Q$ 的二次扩张，因而没有 $\mathbb Q$-有理点。在 $t=4$ 上方，两个点的剩余域都是 $\mathbb Q$，所以有两个 $\mathbb Q$-有理点。

## 书中用法

### GRNN

设 $U\to X$ 平展，$x\in X$。若 $\operatorname{Spec}\kappa(x)\to X$ 提升到 $U$，记提升的像为 $u$。取剩余域得到两个域同态
$$
\kappa(x)\xrightarrow{i}\kappa(u)\xrightarrow{s}\kappa(x),\qquad s\circ i=\mathrm{id}.
$$
因此 $s$ 是满射，又因它是域同态，必为单射。于是 $s$ 和 $i$ 互逆。

# residue field

Evaluating a real polynomial $f(t)$ at a real number $a$ gives a real number $f(a)$. But the real [[affine-line]] also has a [[closed-point]] $x$ defined by $t^2+1$. The value of $t$ at $x$ must satisfy $t^2+1=0$, an equation with no real root. In what field, then, does $f$ take its value at $x$?

Two polynomials have the same value at $x$ if and only if their difference is divisible by $t^2+1$. Equivalently, they have the same remainder on division by $t^2+1$ and hence represent the same class in $\mathbb R[t]/(t^2+1)$.

Since $t^2+1$ is irreducible over $\mathbb R$, this quotient ring is a field. This is the **residue field** of $x$.

On a general scheme a regular function need only be defined near $x$ to have a value there. We therefore replace polynomials by germs of regular functions at $x$. These form a [[local-ring]] whose maximal ideal consists of the germs vanishing at $x$. As in the example, taking the quotient by this ideal gives the field in which the values lie.

## Definition

Let $x$ be a point of a scheme $X$ and let $\mathfrak m_x$ be the maximal ideal of its local ring $\mathcal O_{X,x}$. The **residue field** at $x$ is
$$
\kappa(x)=\mathcal O_{X,x}/\mathfrak m_x.
$$

If $x$ corresponds to a [[prime-ideal]] $\mathfrak p$ in an affine open $\operatorname{Spec}A$, we also write $\kappa(\mathfrak p)$ for this field. The value $\operatorname{ev}_x(f)$ of a regular function $f$ at $x$ is the image of its germ in this field.

## Equivalent characterizations

Suppose $x\in\operatorname{Spec}A$ corresponds to a prime ideal $\mathfrak p$. The local ring $A_{\mathfrak p}$ is the [[ring-localization|localization]] obtained by inverting the elements of $A\setminus\mathfrak p$. If we first pass to the quotient by $\mathfrak p$, the images of these elements are exactly the nonzero elements of the domain $A/\mathfrak p$. Inverting them gives its fraction field. Since localization commutes with taking quotients,
$$
\kappa(x)=A_{\mathfrak p}/\mathfrak p A_{\mathfrak p}\cong\operatorname{Frac}(A/\mathfrak p).
$$

Evaluation at $x$ is therefore the composite
$$
\operatorname{ev}_x\colon A\twoheadrightarrow A/\mathfrak p\hookrightarrow\kappa(x).
$$
Its kernel is $\mathfrak p$. In particular, if $\mathfrak p$ is maximal, the quotient itself is already a field.

## Examples

**Two complex points over one closed point.** At the closed point $x=(t^2+1)$ of the real affine line, write $\tau$ for the class of $t$ in $\kappa(x)=\mathbb R[t]/(t^2+1)$. Since $\tau^2=-1$, we have
$$
\operatorname{ev}_x(t^3+2t)=\tau^3+2\tau=\tau.
$$

To express this value as a complex number, we need an $\mathbb R$-algebra embedding $\kappa(x)\hookrightarrow\mathbb C$. There are exactly two, sending $\tau$ to $i$ or $-i$. The resulting maps $\mathbb R[t]\to\mathbb C$ evaluate polynomials at $i$ and $-i$, respectively. Both have kernel $(t^2+1)$, so both complex points have image $x$.

**Points on an arithmetic surface.** The [[generic-point]] $(0)$ of $\operatorname{Spec}\mathbb Z[t]$ has residue field $\mathbb Q(t)$. The fibers of $t^2+1=0$ over $3$ and $5$ have coordinate rings
$$
\mathbb Z[t]/(3,t^2+1)\cong\mathbb F_9,\qquad \mathbb Z[t]/(5,t^2+1)\cong\mathbb F_5\times\mathbb F_5.
$$
The polynomial is irreducible modulo $3$ but factors as $(t-2)(t+2)$ modulo $5$. The first fiber therefore has one closed point and the second has two.

## Properties

**Field-valued points.** Let $x\in\operatorname{Spec}A$ correspond to $\mathfrak p$ and let $K$ be a field. Given a homomorphism $\varphi\colon A\to K$ with kernel $\mathfrak p$, can we first evaluate at $x$ and then embed the residue field in $K$, as we did on the real line?

Since $\ker\varphi=\mathfrak p$, it induces an embedding $A/\mathfrak p\hookrightarrow K$. It also induces a map $A_{\mathfrak p}\to K$, since the elements outside $\mathfrak p$ have invertible images in $K$.

![The quotient and localization maps lead to the same residue field. The two solid maps to K determine the dashed embedding.](#fig-1)
*In the upper left square $q$ is the quotient map and $\iota$ is the localization map. The dashed arrow denotes the desired field embedding.*

Both maps to $K$ restrict to $\varphi$ on $A$. The square is a [[pushout]], so a unique embedding $\bar\varphi\colon\kappa(x)\hookrightarrow K$ makes the diagram commute. On fractions it is given by
$$
\bar\varphi\left(\frac{\bar a}{\bar s}\right)=\frac{\varphi(a)}{\varphi(s)}\qquad(s\notin\mathfrak p).
$$
Conversely, composing evaluation at $x$ with any embedding into $K$ gives a homomorphism with kernel $\mathfrak p$.

Over a general ring $R$, a nonzero element need not be a unit. For example, the identity map on $\mathbb Z$ has kernel $(0)$ but cannot factor through $\kappa((0))=\mathbb Q$, since $2$ has no inverse in $\mathbb Z$.

**From affine opens to schemes.** On any scheme $X$, the quotient map from the local ring to the residue field defines a canonical morphism
$$
\iota_x\colon\operatorname{Spec}\kappa(x)\longrightarrow X.
$$
A morphism $p\colon\operatorname{Spec}K\to X$ with image $x$ factors through every affine open containing $x$. The affine case therefore gives a unique field embedding $\kappa(x)\hookrightarrow K$ for which $p$ is the composite
$$
\operatorname{Spec}K\longrightarrow\operatorname{Spec}\kappa(x)\xrightarrow{\iota_x}X.
$$

**Closed points.** If $X$ is locally of finite type over a field $k$, a point $x$ is closed if and only if $[\kappa(x):k]<\infty$.

Closedness can be checked on an open cover. In any affine neighborhood $\operatorname{Spec}A$ of $x$ of finite type over $k$, the point $x$ is closed if and only if the corresponding prime ideal $\mathfrak p$ is maximal. If $\mathfrak p$ is maximal, Zariski's lemma makes $A/\mathfrak p$ a finite extension of $k$. Conversely, if $\kappa(x)$ is finite over $k$, its subalgebra $A/\mathfrak p$ is a finite-dimensional domain over $k$ and hence a field.

The hypothesis on $X$ matters. The unique point of $\operatorname{Spec}k(t)$ is closed, yet its residue field $k(t)$ is transcendental over $k$.

**Rational points of a fiber.** Given a morphism $f\colon Y\to X$, the [[pullback-category|pullback]] along $\iota_x$ gives the [[scheme-fiber|scheme-theoretic fiber]] $Y_x$. A lift of $\iota_x$ to $Y$ is a map $\tilde y\colon\operatorname{Spec}\kappa(x)\to Y$ with $f\circ\tilde y=\iota_x$.

![The square pulls Y back to the residue field of x. The given point determines a unique section of the projection of the fiber.](#fig-2)
*The lower right square defines $Y_x$. The dashed arrow is the unique morphism with $f_x\circ s=\mathrm{id}$ and $j\circ s=\tilde y$.*

The pullback gives a unique section $s$ for each lift. Such a section is a $\kappa(x)$-rational point of $Y_x$. Conversely, a section $s$ gives the lift $j\circ s$.

Let $y$ be the image of the lift. By the factorization of field-valued points, specifying such a lift with image $y$ amounts to giving a field embedding $\kappa(y)\hookrightarrow\kappa(x)$ whose composite with $\kappa(x)\to\kappa(y)$ is the identity on $\kappa(x)$. This makes the embedding surjective as well. Thus $\kappa(x)$-rational points of $Y_x$ correspond bijectively to points $y$ over $x$ for which the natural map $\kappa(x)\to\kappa(y)$ is an isomorphism.

## Connections

**Nisnevich covers.** A family of étale morphisms $(f_i\colon U_i\to X)_{i\in I}$ is a [[nisnevich-cover]] if every point $x$ lifts without extending its residue field. In terms of the functors of points, this means precisely that for every field $K$ the map
$$
\coprod_{i\in I}U_i(K)\longrightarrow X(K)
$$
is surjective.

Indeed, given a $K$-point with image $x$, lift $\iota_x$ and precompose the lift with $\operatorname{Spec}K\to\operatorname{Spec}\kappa(x)$. Conversely, take $K=\kappa(x)$ and apply surjectivity to $\iota_x$.

## Supplements

### How can we recognize rational points from the coordinate ring of the fiber?

**The coordinate ring of the fiber.** Given a ring map $\varphi\colon A\to B$ and a prime $\mathfrak p\subset A$, put $S=A\setminus\mathfrak p$. Since localization commutes with quotients, the fiber has coordinate ring
$$
F=B\otimes_A\kappa(\mathfrak p)\cong S^{-1}B/\mathfrak p S^{-1}B.
$$
Localization keeps primes disjoint from $\varphi(S)$ and the quotient requires them to contain $\varphi(\mathfrak p)$. Thus points of $\operatorname{Spec}F$ correspond to primes $\mathfrak q\subset B$ with $\varphi^{-1}(\mathfrak q)=\mathfrak p$. Localizing $B/\mathfrak q$ inverts only nonzero elements, so its fraction field stays the same. Thus the residue field in the fiber is still $\kappa(\mathfrak q)$.

**A criterion for rational points.** A rational point gives a $\kappa(\mathfrak p)$-algebra map $s\colon F\to\kappa(\mathfrak p)$. Let $\mathfrak q$ be the preimage of $\ker s$ in $B$. The induced field map $\bar s$ satisfies
$$
\kappa(\mathfrak p)\xrightarrow{i}\kappa(\mathfrak q)\xrightarrow{\bar s}\kappa(\mathfrak p),\qquad \bar s\circ i=\mathrm{id}.
$$
Thus $\bar s$ is surjective. As a field map it is also injective, so $i$ is an isomorphism. Conversely, if $i$ is invertible, the composite $F\to\kappa(\mathfrak q)\xrightarrow{i^{-1}}\kappa(\mathfrak p)$ gives the corresponding rational point.

**Two fibers of a quadratic étale cover.** Let $A=\mathbb Q[t,t^{-1}]$ and $B=A[u]/(u^2-t)$. This extension is étale since $u$ and hence the derivative $2u$ are units. For $a\in\mathbb Q^\times$, write $F_a=B\otimes_A\kappa((t-a))$. At $a=2,4$ we get
$$
\begin{aligned} F_2&\cong\mathbb Q[u]/(u^2-2)\\&\cong\mathbb Q(\sqrt 2),\\ F_4&\cong\mathbb Q[u]/(u^2-4)\\&\cong\mathbb Q\times\mathbb Q.\end{aligned}
$$

![Over 2 the two square roots form one conjugate pair. Over 4 the roots minus 2 and 2 each give a separate point.](#fig-3)
*On the left the two conjugate roots give a single closed point. On the right both roots lie in $\mathbb Q$ and give distinct rational points.*

The only point over $t=2$ has residue field quadratic over $\mathbb Q$, so this fiber has no $\mathbb Q$-rational points. Both points over $t=4$ have residue field $\mathbb Q$, so both are rational.

## Uses in the book

### GRNN

Let $U\to X$ be étale and let $x\in X$. Suppose the map $\operatorname{Spec}\kappa(x)\to X$ lifts to $U$ with image $u$. Passing to residue fields gives
$$
\kappa(x)\xrightarrow{i}\kappa(u)\xrightarrow{s}\kappa(x),\qquad s\circ i=\mathrm{id}.
$$
Thus $s$ is surjective and, as a field map, injective. Hence $s$ and $i$ are inverses.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=3.5em, row sep=2.5em]
A \arrow[r, two heads, "q"] \arrow[d, "\iota"'] \arrow[dr, phantom, "\ulcorner", very near end] & A/\mathfrak{p} \arrow[d, hook] \arrow[ddr, bend left=18, hook] & \\
A_{\mathfrak{p}} \arrow[r, two heads] \arrow[drr, bend right=18] & \kappa(\mathfrak{p}) \arrow[dr, dashed, hook, draw=teal!65!black, text=teal!65!black, "{\exists!\,\bar{\varphi}}" description] & \\
& & K
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[column sep=1.7em,row sep=1.5em]
\operatorname{Spec}\kappa(x) \arrow[dr,dashed,"s" description] \arrow[drr,bend left=16,"\tilde y"] \arrow[ddr,bend right=16,"\mathrm{id}"'] & & \\
& Y_x \arrow[r,"j"] \arrow[d,"f_x"'] \arrow[dr,phantom,"\lrcorner",very near start] & Y \arrow[d,"f"] \\
& \operatorname{Spec}\kappa(x) \arrow[r,"\iota_x"'] & X
\end{tikzcd}
```

```tikz fig-3
\begin{tikzpicture}[>=Latex]
\draw[red!65!black,thick,rounded corners=5pt,dashed] (-1.33,.65) rectangle (1.33,1.73);
\draw[teal!70!black,thick,rounded corners=5pt] (2,.65) rectangle (2.98,1.73);
\draw[teal!70!black,thick,rounded corners=5pt] (3.37,.65) rectangle (4.35,1.73);
\foreach \x/\lab in {-.69/{-\sqrt2},.69/{\sqrt2},2.49/{-2},3.86/{2}} {
\fill (\x,.93) circle (2pt) node[above=3pt] {$\lab$};
}
\draw[->] (0,.5)--(0,-.18) node[below] {$t=2$};
\draw[->] (2.49,.5)--(3.1,-.18);
\draw[->] (3.86,.5)--(3.25,-.18);
\node[below] at (3.17,-.18) {$t=4$};
\node at (0,2.06) {$\mathbb Q(\sqrt2)$};
\node at (2.49,2.06) {$\mathbb Q$};
\node at (3.86,2.06) {$\mathbb Q$};
\end{tikzpicture}
```
