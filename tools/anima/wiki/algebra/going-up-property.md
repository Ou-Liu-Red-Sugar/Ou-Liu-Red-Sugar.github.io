+++
order = 26
catalog_order = 85
related = ["going-down-property", "specialization-generalization", "universally-closed", "prime-ideal", "scheme-fiber"]
glossary = ["I:going-up property"]
tags = ["GYMU", "G9DT"]

[[references]]
author = "The Stacks Project Authors"
title = "Going up and going down"
url = "https://stacks.math.columbia.edu/tag/00HU"
lang = "en"
locators = [{ locator = "Definition 10.41.1, Lemmas 10.41.3 and 10.41.6 (Tag 00HU)" }]

[[references]]
author = "The Stacks Project Authors"
title = "Finite and integral ring extensions"
url = "https://stacks.math.columbia.edu/tag/00GH"
lang = "en"
locators = [{ locator = "Lemmas 10.36.13, 10.36.18 and 10.36.22 (Tag 00GH)" }]
+++

# 上行性质

设 $k$ 是域。把双曲线 $tu=1$ 投影到 $t$ 轴上，哪些点落在投影的像里？对每个 $k$-代数 $R$，方程要求 $u$ 是 $t$ 的逆元。因此投影给出双射
$$
\begin{aligned}
\{(t,u)\in R^2\mid tu=1\}&\longrightarrow R^\times,\\
(t,u)&\longmapsto t.
\end{aligned}
$$
逆映射是 $t\mapsto(t,t^{-1})$。环同态保持逆元，故这些双射关于 $R$ 自然。这样，投影就把双曲线同构地映到[[principal-open|主开子函子]] $D(t)$ 上。

双曲线的[[generic-point|泛点]]映到 $t$ 轴的泛点。轴的泛点可以[[specialization-generalization|特化]]到原点，但原点不在 $D(t)$ 中。要从双曲线的泛点出发提升这次特化，就得在双曲线上找到一个映到原点的点，这恰好办不到。

设 $f\colon Y\to X$ 是概形态射。**上行性质**要求对每个 $y\in Y$，$f(y)$ 的任一特化 $x'$ 都能提升为 $y$ 的特化 $y'$，即 $f(y')=x'$。

## 定义

设 $\varphi\colon A\to B$ 是交换环同态，$f\colon\operatorname{Prim}(B)\to\operatorname{Prim}(A)$ 是相应的素谱映射。给定 $B$ 的[[prime-ideal|素理想]] $\mathfrak q$，记 $\mathfrak p=f(\mathfrak q)=\varphi^{-1}(\mathfrak q)$。若对每个这样的 $\mathfrak q$ 和每个包含 $\mathfrak p$ 的素理想 $\mathfrak p'$，都存在 $B$ 的素理想 $\mathfrak q'$ 满足
$$
\mathfrak q\subseteq\mathfrak q',\qquad
\varphi^{-1}(\mathfrak q')=\mathfrak p',
$$
就称 $\varphi$ 满足**上行性质**。

![从左上方给定的素理想出发，把下方的包含关系提升到上方，右侧虚线表示待求的收缩关系。](#fig-1)
*从左往右，素理想的包含关系对应于点的特化。左上角的起点已经指定，右上角的点有待选取。*

## 等价刻画

要找包含 $\mathfrak q$ 的素理想，可以先取商。由于 $\varphi^{-1}(\mathfrak q)=\mathfrak p$，$\varphi$ 诱导单射 $A/\mathfrak p\hookrightarrow B/\mathfrak q$。沿这个单射收缩 $\mathfrak q'/\mathfrak q$，得到的就是 $\varphi^{-1}(\mathfrak q')/\mathfrak p$。因此上行性质等价于对每个 $\mathfrak q$，下面的素谱映射都是满射。
$$
\operatorname{Prim}(B/\mathfrak q)\longrightarrow
\operatorname{Prim}(A/\mathfrak p).
$$
这两个素谱分别是点 $\mathfrak q$ 和 $\mathfrak p$ 的闭包。由连续性，第一个闭包的像包含在第二个闭包中。上行性质要求第一个闭包的像恰好是第二个闭包，即
$$
f(\overline{\{\mathfrak q\}})=\overline{\{f(\mathfrak q)\}}.
$$

## 例子

**平方映射.** 起点给定后，同一次特化能有几种提升？考虑从 $w$ 轴到 $t$ 轴的平方映射。它由环同态 $k[t]\to k[w]$，$t\mapsto w^2$ 给出，在每个 $k$-代数 $R$ 上把 $w\in R$ 送到 $w^2$。

从 $w$ 轴的泛点出发，分别提升 $t$ 轴的泛点到 $0$ 和 $1$ 的特化。由于 $w$ 轴的泛点能特化到这条轴上的任意一点，只须数一数两处[[scheme-fiber|纤维]]各有几个点。它们的坐标环分别是
$$
k[w]/(w^2),\qquad k[w]/((w-1)(w+1)).
$$
在 $0$ 上方，只有一个素理想 $(w)$ 可作提升。在 $1$ 上方，若 $\operatorname{char}k\ne2$，就有 $(w-1)$ 与 $(w+1)$ 两个提升。若 $\operatorname{char}k=2$，两个因子相同，纤维也只有一个点。

这里数的是底空间的点。只有一个点的非既约纤维也可以有多个 $R$-点。例如取[[dual-numbers|对偶数环]] $R=k[\varepsilon]/(\varepsilon^2)$，在 $0$ 上方，每个 $w=a\varepsilon$（$a\in k$）都满足 $w^2=0$。

**满射仍不够.** 如果在双曲线旁添一条映满 $t$ 轴的直线，能补上开头缺的提升吗？取直线 $u=0$。并集到 $t$ 轴的投影由下面的环同态给出。
$$
k[t]\longrightarrow B=k[t,u]/\bigl(u(tu-1)\bigr).
$$
映射 $t\mapsto(t,0)$ 给出了这个投影的一个截面。

![直线的投影覆盖整条轴，双曲线的像缺少原点。](#fig-2)
*实心点表示原点在直线的像中，空心圆表示它不在双曲线的像中。*

可是从双曲线的泛点 $\mathfrak q=(tu-1)$ 出发，特化只能落在它的闭包里，也就是双曲线上。用素理想也能看出这一点。由 $B/\mathfrak q\cong k[t,t^{-1}]$ 知，$\mathfrak q$ 收缩到 $(0)$。要从 $\mathfrak q$ 出发提升 $(0)\subset(t)$，所求的素理想就得同时含有 $tu-1$ 和 $t$，但这两者生成单位理想。
$$
tu-(tu-1)=1.
$$

## 性质

**Cohen–Seidenberg 上行定理.** 整同态满足上行性质。平方映射就是一例，因为 $w$ 满足首一方程 $w^2-t=0$。

设 $\varphi$ 是整同态。先取商，保证所求素理想包含 $\mathfrak q$。为使它恰好收缩到 $\mathfrak p'$，取乘性子集
$$
S=(A/\mathfrak p)\setminus(\mathfrak p'/\mathfrak p).
$$
在 $A/\mathfrak p$ 中对 $S$ 作[[ring-localization|局部化]]，在 $B/\mathfrak q$ 中则对 $\bar\varphi(S)$ 作局部化。

![上排是原同态，中排对给定的两个素理想取商，下排分别把 S 中的元素及其像变为可逆元。](#fig-local)
*下排仍是整扩张。左下角的局部环 $C$ 只有一个极大理想 $\mathfrak m=S^{-1}(\mathfrak p'/\mathfrak p)$。*

由于 $C\hookrightarrow D$ 且 $C\ne0$，可以在 $D$ 中取一个极大理想 $\mathfrak n$。域 $D/\mathfrak n$ 整于子环 $C/(\mathfrak n\cap C)$，故这个子环也是域。事实上，对子环中的非零元 $a$，将 $a^{-1}$ 所满足的 $n$ 次首一方程乘以 $a^{n-1}$，就得到
$$
a^{-1}=-\sum_{i=0}^{n-1}c_i a^{n-1-i},
$$
其中 $c_i$ 是首一方程中第 $i$ 次项的系数，因而右边属于这个子环。

因此 $\mathfrak n\cap C$ 是极大理想，只能是 $\mathfrak m$。沿图的右列取原像 $\mathfrak q'=(\ell_B\circ\pi_B)^{-1}(\mathfrak n)$。由方块的交换性，$\mathfrak q'$ 在 $A$ 中的收缩就是 $\mathfrak m$ 在 $A$ 中的原像 $\mathfrak p'$。

**闭映射.** 上行性质等价于 $f$ 是闭映射。若 $f$ 是闭映射，则 $f(\overline{\{\mathfrak q\}})$ 是包含 $f(\mathfrak q)$ 的闭集，因而也包含该点的闭包。连续性给出反向包含，故由闭包判据，$\varphi$ 满足上行性质。

反过来，假设 $\varphi$ 满足上行性质。对理想 $I\subseteq B$，我们证明
$$
f(V(I))=V(\varphi^{-1}(I)).
$$
左边的每个素理想都是某个包含 $I$ 的素理想的收缩，因而包含 $\varphi^{-1}(I)$。反过来，给定右边的素理想 $\mathfrak p'$，先找一个包含 $I$、收缩后包含在 $\mathfrak p'$ 中的素理想 $\mathfrak q$。为此，把 $A\setminus\mathfrak p'$ 中各元素在 $B/I$ 中的像变为可逆元。由于 $\varphi^{-1}(I)\subseteq\mathfrak p'$，这些像都非零，故所得局部化非零。取其中一个素理想，它在 $B$ 中的原像 $\mathfrak q$ 就满足
$$
I\subseteq\mathfrak q,\qquad \varphi^{-1}(\mathfrak q)\subseteq\mathfrak p'.
$$
由上行性质，存在包含 $\mathfrak q$ 且收缩到 $\mathfrak p'$ 的素理想。它也包含 $I$，故 $\mathfrak p'\in f(V(I))$。

**基变换.** 从仿射直线到 $\operatorname{Spec}k$ 的结构态射是闭映射，因为底空间只有一点。沿另一条仿射直线作[[base-change-schemes|基变换]]，得到平面投影。

![右侧是仿射直线到一点的结构态射，左侧是平面投影，方块是拉回。](#fig-3)
*对任意 $k$-代数 $R$，左上角的 $R$-点就是一对坐标 $(t,u)\in R^2$。*

开头的双曲线是平面中的闭集，它的像 $D(t)$ 含有泛点却不含原点，因而不闭。可见上行性质在基变换后未必保持。

## 关联

若态射在每次基变换后都是闭映射，就称它[[universally-closed|泛闭]]。[[integral-and-finite-morphisms|整态射]]在基变换后仍是整态射，因而在底概形的仿射开集上应用上行定理，就知道整态射泛闭。有限态射是整态射，又分离且有限型，所以是[[proper-morphism|紧合态射]]。

在母题同伦论的六函子理论中，若紧合态射 $f$ 属于可作[[exceptional-pushforward|反常前推]]的态射类，则从反常前推到普通前推的典范比较 $f_!\to f_*$ 是等价。

# going-up property

Let $k$ be a field. Which points of the $t$-axis lie in the image of the hyperbola $tu=1$ under projection? Over any $k$-algebra $R$, the equation says that $u$ is the inverse of $t$. Projection therefore gives a bijection
$$
\begin{aligned}
\{(t,u)\in R^2\mid tu=1\}&\longrightarrow R^\times,\\
(t,u)&\longmapsto t.
\end{aligned}
$$
Its inverse sends $t$ to $(t,t^{-1})$. Since ring maps preserve inverses, these bijections are natural in $R$. Thus projection identifies the hyperbola with the [[principal-open|principal open]] $D(t)$.

The [[generic-point|generic point]] of the hyperbola maps to the generic point of the $t$-axis. The latter [[specialization-generalization|specializes]] to the origin, which lies outside $D(t)$. This specialization cannot lift from the generic point of the hyperbola, since no point on the hyperbola lies over the origin.

Let $f\colon Y\to X$ be a morphism of schemes. The **going-up property** requires that for every $y\in Y$, each specialization $x'$ of $f(y)$ lift to a specialization $y'$ of $y$ with $f(y')=x'$.

## Definition

Let $\varphi\colon A\to B$ be a homomorphism of commutative rings and $f\colon\operatorname{Prim}(B)\to\operatorname{Prim}(A)$ the map of prime spectra. For each [[prime-ideal|prime ideal]] $\mathfrak q$ of $B$ put $\mathfrak p=f(\mathfrak q)=\varphi^{-1}(\mathfrak q)$. We say that $\varphi$ satisfies the **going-up property** if for each such $\mathfrak q$ and each prime $\mathfrak p'$ containing $\mathfrak p$ there exists a prime $\mathfrak q'$ of $B$ with
$$
\mathfrak q\subseteq\mathfrak q',\qquad
\varphi^{-1}(\mathfrak q')=\mathfrak p'.
$$

![The lower inclusion is to lift from the given prime at the upper left. The dashed vertical arrow specifies the required contraction.](#fig-1)
*The inclusions of primes correspond to specializations from left to right. The point at the upper left is given. We seek a point at the upper right.*

## Equivalent characterizations

Passing to $B/\mathfrak q$ retains precisely the primes containing $\mathfrak q$. Since $\varphi^{-1}(\mathfrak q)=\mathfrak p$, the induced map $A/\mathfrak p\hookrightarrow B/\mathfrak q$ is injective. The contraction of $\mathfrak q'/\mathfrak q$ along this map is $\varphi^{-1}(\mathfrak q')/\mathfrak p$. Thus going up is equivalent to surjectivity of the following map for every $\mathfrak q$.
$$
\operatorname{Prim}(B/\mathfrak q)\longrightarrow
\operatorname{Prim}(A/\mathfrak p).
$$
These spectra are the closures of $\mathfrak q$ and $\mathfrak p$. By continuity, $f$ maps the first closure into the second. Going up requires this restriction to be surjective.
$$
f(\overline{\{\mathfrak q\}})=\overline{\{f(\mathfrak q)\}}.
$$

## Examples

**Squaring.** From a fixed starting point, how many lifts can one specialization have? Consider the squaring map from the $w$-axis to the $t$-axis, given by $k[t]\to k[w]$, $t\mapsto w^2$. On points over any $k$-algebra $R$, it sends $w\in R$ to $w^2$.

Starting at the generic point of the $w$-axis, lift the specializations of the generic point of the $t$-axis to $0$ and $1$. Since the generic point of the $w$-axis specializes to every point on that axis, it suffices to count the points in the two [[scheme-fiber|fibers]]. Their coordinate rings are
$$
k[w]/(w^2),\qquad k[w]/((w-1)(w+1)).
$$
There is only one lift over $0$, the prime $(w)$. Over $1$ there are two lifts $(w-1)$ and $(w+1)$ if $\operatorname{char}k\ne2$. In characteristic $2$ the two factors coincide, so this fiber too has a single point.

Here we are counting points of the underlying space. A nonreduced fiber with a single underlying point can have several $R$-points. For example, take the [[dual-numbers|dual numbers]] $R=k[\varepsilon]/(\varepsilon^2)$. Over $0$, every $w=a\varepsilon$ with $a\in k$ satisfies $w^2=0$.

**Surjectivity does not suffice.** Could we supply the missing lift by adding a line that maps onto the entire $t$-axis? Take the line $u=0$. Projection of the union onto the axis corresponds to
$$
k[t]\longrightarrow B=k[t,u]/\bigl(u(tu-1)\bigr).
$$
The map $t\mapsto(t,0)$ gives a section of this projection.

![The image of the line is the whole axis. The image of the hyperbola omits the origin.](#fig-2)
*The filled point belongs to the image of the line. The open circle marks the point missing from the image of the hyperbola.*

Yet every specialization of the generic point $\mathfrak q=(tu-1)$ of the hyperbola stays in its closure, the hyperbola itself. We can also see this directly from the ideals. Since $B/\mathfrak q\cong k[t,t^{-1}]$, the prime $\mathfrak q$ contracts to $(0)$. A lift of $(0)\subset(t)$ starting at $\mathfrak q$ would have to contain both $tu-1$ and $t$, which generate the unit ideal.
$$
tu-(tu-1)=1.
$$

## Properties

**Cohen–Seidenberg going-up theorem.** Integral ring maps satisfy going up. Squaring is an example, since $w$ satisfies the monic equation $w^2-t=0$.

Suppose that $\varphi$ is integral. First pass to quotients so that the desired prime contains $\mathfrak q$. To ensure that it contracts to exactly $\mathfrak p'$, take the multiplicative subset
$$
S=(A/\mathfrak p)\setminus(\mathfrak p'/\mathfrak p).
$$
We [[ring-localization|localize]] $A/\mathfrak p$ at $S$ and $B/\mathfrak q$ at its image $\bar\varphi(S)$.

![The top row is the given map. The middle row takes quotients by the two given primes. The bottom row inverts the elements of S on the left and their images on the right.](#fig-local)
*The bottom row is still an integral extension. The local ring $C$ on the left has a unique maximal ideal $\mathfrak m=S^{-1}(\mathfrak p'/\mathfrak p)$.*

Since $C\hookrightarrow D$ and $C\ne0$, we can choose a maximal ideal $\mathfrak n$ of $D$. The field $D/\mathfrak n$ is integral over its subring $C/(\mathfrak n\cap C)$, so this subring is a field too. Indeed, for any nonzero $a$ in the subring, multiply a monic equation of degree $n$ for $a^{-1}$ by $a^{n-1}$ to obtain
$$
a^{-1}=-\sum_{i=0}^{n-1}c_i a^{n-1-i},
$$
where $c_i$ is the coefficient of degree $i$ in the equation. The right side lies in the subring.

Thus $\mathfrak n\cap C$ is maximal and must equal $\mathfrak m$. Take the preimage $\mathfrak q'=(\ell_B\circ\pi_B)^{-1}(\mathfrak n)$ along the right column. By commutativity, its contraction to $A$ is the preimage of $\mathfrak m$ in $A$, namely $\mathfrak p'$.

**Closed maps.** Going up is equivalent to $f$ being closed. If $f$ is closed, $f(\overline{\{\mathfrak q\}})$ is a closed set containing $f(\mathfrak q)$. Together with continuity this gives equality in the closure criterion.

Conversely, suppose $\varphi$ satisfies going up. For an ideal $I\subseteq B$ we claim that
$$
f(V(I))=V(\varphi^{-1}(I)).
$$
Every prime on the left is the contraction of a prime containing $I$, so it contains $\varphi^{-1}(I)$. Conversely, fix $\mathfrak p'$ on the right. First we seek a prime containing $I$ whose contraction is contained in $\mathfrak p'$. In $B/I$, invert the images of all elements of $A\setminus\mathfrak p'$. Since $\varphi^{-1}(I)\subseteq\mathfrak p'$, none of these images is zero, so the localization is nonzero. The preimage $\mathfrak q$ in $B$ of any prime of this localization satisfies
$$
I\subseteq\mathfrak q,\qquad \varphi^{-1}(\mathfrak q)\subseteq\mathfrak p'.
$$
Going up gives a prime containing $\mathfrak q$ and contracting to $\mathfrak p'$. It too contains $I$, so $\mathfrak p'\in f(V(I))$.

**Base change.** The structure map of the affine line over $k$ is closed since the base has just one point. Its [[base-change-schemes|base change]] along a second affine line is a plane projection.

![The plane projection is the pullback of the structure map of the affine line.](#fig-3)
*Over a $k$-algebra $R$, a point at the upper left is a pair $(t,u)\in R^2$.*

The hyperbola from the introduction is closed in the plane. Its image $D(t)$ contains the generic point but omits the origin, so it is not closed. Going up need not survive base change.

## Connections

A morphism that is closed after every base change is [[universally-closed|universally closed]]. Since [[integral-and-finite-morphisms|integral morphisms]] remain integral after base change, applying the going-up theorem over each affine open of the base shows that they are universally closed. Finite morphisms are integral, separated and of finite type, hence [[proper-morphism|proper]].

In the motivic six-functor formalism, if a proper morphism $f$ belongs to the class of morphisms admitting an [[exceptional-pushforward|exceptional pushforward]], the canonical comparison $f_!\to f_*$ with ordinary pushforward is an equivalence.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[row sep=2.8em, column sep=4.4em]
\mathfrak{q} \in \operatorname{Prim}(B) \ar[r, dashed, "{\subseteq}"] \ar[d, mapsto, "{\varphi^{-1}}"'] & \exists\,\mathfrak{q}' \ar[d, dashed, mapsto, "{\varphi^{-1}}"] \\
\mathfrak{p} \in \operatorname{Prim}(A) \ar[r, "{\subseteq}"'] & \mathfrak{p}'
\end{tikzcd}
```


```tikz fig-2
\begin{tikzpicture}[>=stealth,font=\footnotesize]
\node at (-2.65,1) {$V(u)$};\node at (-2.65,0) {$V(tu-1)$};
\draw[->](-1.8,1)--(-1.22,1);\draw[->](-1.8,0)--(-1.22,0);
\draw[teal!65!black,very thick](-1,1)--(2.35,1);
\draw[red!65!black,very thick](-1,0)--(2.35,0);
\draw[black!45,dashed](.675,1.32)--(.675,-.27) node[below] {$t=0$};
\fill[teal!65!black](.675,1) circle(2.7pt);
\draw[red!65!black,fill=white,thick](.675,0) circle(2.7pt);
\node[right] at (2.42,1){$\mathbb A^1_k$};\node[right] at (2.42,0){$D(t)$};
\end{tikzpicture}
```

```tikz fig-local
\begin{tikzcd}[row sep=2.4em,column sep=3em]
A\ar[r,"\varphi"]\ar[d,two heads,"\pi_A"']&B\ar[d,two heads,"\pi_B"]\\
A/\mathfrak p\ar[r,hook,"\bar\varphi"]\ar[d,"{\ell_A}"']&B/\mathfrak q\ar[d,"{\ell_B}"]\\
C=S^{-1}(A/\mathfrak p)\ar[r,hook,"{S^{-1}\bar\varphi}"']&D=S^{-1}(B/\mathfrak q)
\end{tikzcd}
```

```tikz fig-3
\begin{tikzcd}[row sep=2.2em,column sep=3em]
\operatorname{Spec}k[t,u]\ar[r,"{\mathrm{pr}_u}"]\ar[d,"{\mathrm{pr}_t}"']\ar[dr,phantom,"\lrcorner",very near start] & \operatorname{Spec}k[u]\ar[d]\\
\operatorname{Spec}k[t]\ar[r] & \operatorname{Spec} k
\end{tikzcd}
```
