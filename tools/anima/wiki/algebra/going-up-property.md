+++
order = 26
catalog_order = 85
related = ["going-down-property", "specialization-generalization", "universally-closed", "prime-ideal", "scheme-fiber"]
glossary = ["I:going-up property"]

[[references]]
author = "The Stacks Project Authors"
title = "Going up and going down"
url = "https://stacks.math.columbia.edu/tag/00HU"
lang = "en"
locators = [{ locator = "§10.41 (Tag 00HU)" }]
+++

# 上行性质

设 $k$ 是域。把双曲线 $tu=1$ 投影到 $t$ 轴上。对任意 $k$-代数 $R$，给定 $t\in R$，方程 $tu=1$ 有解当且仅当 $t$ 可逆，此时唯一的解是 $u=t^{-1}$。因此投影把双曲线同构地映到[[principal-open|主开子函子]] $D(t)$ 上。

双曲线的泛点映到 $t$ 轴的泛点。轴的泛点能[[specialization-generalization|特化]]到原点，双曲线上却没有点映到原点。从双曲线的泛点出发，就无法提升这次特化。**上行性质**要求从任意给定的点出发，都能提升它的像的每一次特化。

## 定义

设 $\varphi\colon A\to B$ 是交换环同态，$f\colon\operatorname{Prim}(B)\to\operatorname{Prim}(A)$ 是相应的素谱映射。给定 $B$ 的[[prime-ideal|素理想]] $\mathfrak q$，记 $\mathfrak p=f(\mathfrak q)=\varphi^{-1}(\mathfrak q)$。若对每个这样的 $\mathfrak q$ 和每个包含 $\mathfrak p$ 的素理想 $\mathfrak p'$，都存在 $B$ 的素理想 $\mathfrak q'$ 满足
$$
\mathfrak q\subseteq\mathfrak q',\qquad
\varphi^{-1}(\mathfrak q')=\mathfrak p',
$$
就称 $\varphi$ 满足**上行性质**。

![从左上方给定的素理想出发，把下方的包含关系提升到上方，右侧虚线表示待求的收缩关系。](#fig-1)
*从左向右，素理想变大，对应的点沿箭头方向特化。*

## 等价刻画

包含 $\mathfrak q$ 的素理想正好对应于商环 $B/\mathfrak q$ 的素理想。沿 $\varphi$ 收缩这些素理想，就得到包含 $\mathfrak p$ 的素理想。因此上行性质等价于对每个 $\mathfrak q$，下式的映射都是满射。
$$
\operatorname{Prim}(B/\mathfrak q)\longrightarrow
\operatorname{Prim}(A/\mathfrak p).
$$
这两个素谱分别是点 $\mathfrak q$ 与 $\mathfrak p$ 的闭包。连续性保证点的闭包映入像点的闭包，上行性质要求它映满这个闭包。
$$
f(\overline{\{\mathfrak q\}})=\overline{\{f(\mathfrak q)\}}.
$$

## 例子

**平方映射.** 考虑 $k[t]\to k[w]$，$t\mapsto w^2$。对每个 $k$-代数 $R$，相应的映射在 $R$-点上把 $w$ 送到 $w^2$。从 $w$ 轴的泛点出发，试着提升 $t$ 轴上泛点到 $0$ 和 $1$ 的两次特化。两处[[scheme-fiber|纤维]]的坐标环分别为
$$
k[w]/(w^2),\qquad k[w]/((w-1)(w+1)).
$$
在 $0$ 上方，只有一个素理想 $(w)$ 可作提升。在 $1$ 上方，若 $\operatorname{char}k\ne2$，就有 $(w-1)$ 与 $(w+1)$ 两个提升。若 $\operatorname{char}k=2$，两个因子相同，纤维也只有一个点。

这里数的是素理想。底空间只有一点的非既约纤维也可以有多个 $R$-点。例如取 $R=k[\varepsilon]/(\varepsilon^2)$，在 $0$ 上方，每个 $w=a\varepsilon$（$a\in k$）都满足 $w^2=0$。

**满射仍不够.** 在开头的双曲线旁添上直线 $u=0$，得到
$$
k[t]\longrightarrow B=k[t,u]/\bigl(u(tu-1)\bigr).
$$
现在 $t$ 轴上的每个点都有原像。从双曲线的泛点出发，能提升到原点的那次特化了吗？

![直线的投影覆盖整条轴，双曲线的像缺少原点。](#fig-2)
*实心点表示原点在直线的像中，空心圆表示它不在双曲线的像中。*

双曲线的泛点 $\mathfrak q=(tu-1)$ 的闭包仍是双曲线。由 $B/\mathfrak q\cong k[t,t^{-1}]$ 知，$\mathfrak q$ 收缩到 $(0)$。要提升 $(0)\subset(t)$，所求的素理想就得同时含有 $tu-1$ 和 $t$，但这两者生成单位理想。
$$
tu-(tu-1)=1.
$$

## 性质

**Cohen–Seidenberg 上行定理.** 整同态满足上行性质。沿用定义中的记号，先取商，再对乘性子集 $S=(A/\mathfrak p)\setminus(\mathfrak p'/\mathfrak p)$ 作局部化，得到整扩张
$$
S^{-1}(A/\mathfrak p)\hookrightarrow S^{-1}(B/\mathfrak q).
$$
在右边取一个极大理想 $\mathfrak n$。由整性，$\mathfrak n$ 在左边的原像仍是极大理想，因而是 $S^{-1}(\mathfrak p'/\mathfrak p)$。所以 $\mathfrak n$ 在 $B$ 中的原像就是所求的 $\mathfrak q'$。

**闭映射.** 上行性质等价于 $f$ 是闭映射。若 $f$ 是闭映射，则 $f(\overline{\{\mathfrak q\}})$ 是包含 $f(\mathfrak q)$ 的闭集，因而也包含该点的闭包。连续性给出反向包含，故由闭包判据，$\varphi$ 满足上行性质。

反过来，假设 $\varphi$ 满足上行性质。对理想 $I\subseteq B$，我们证明
$$
f(V(I))=V(\varphi^{-1}(I)).
$$
左边包含于右边。任取右边的素理想 $\mathfrak p'$，则 $A\setminus\mathfrak p'$ 在 $B/I$ 中的像不含零，故相应的局部化非零。取其中一个素理想，它在 $B$ 中的原像 $\mathfrak q$ 满足
$$
I\subseteq\mathfrak q,\qquad \varphi^{-1}(\mathfrak q)\subseteq\mathfrak p'.
$$
由上行性质，存在包含 $\mathfrak q$ 且收缩到 $\mathfrak p'$ 的素理想。它也包含 $I$，故 $\mathfrak p'\in f(V(I))$。

**基变换.** 从仿射直线到 $\operatorname{Spec}k$ 的结构态射是闭映射，因为底空间只有一点。沿另一条仿射直线作[[base-change-schemes|基变换]]，得到平面投影。

![右侧是仿射直线到一点的结构态射，左侧是平面投影，方块是拉回。](#fig-3)
*对任意 $k$-代数 $R$，左上角的 $R$-点就是一对坐标 $(t,u)\in R^2$。*

开头的双曲线是平面中的闭集，它的像 $D(t)$ 含有泛点却不含原点，因而不闭。可见上行性质在基变换后未必保持。

## 关联

若态射在每次基变换后都是闭映射，就称它[[universally-closed|泛闭]]。整态射在基变换后仍是整态射，故由上行定理，整态射泛闭。有限态射还分离且有限型，所以是[[proper-morphism|紧合态射]]。

在母题同伦论的六函子理论中，若 $f$ 紧合，从[[exceptional-pushforward|反常前推]]到普通前推的典范比较 $f_!\to f_*$ 是等价。

# going-up property

Let $k$ be a field. Project the hyperbola $tu=1$ onto the $t$-axis. For any $k$-algebra $R$, a given $t\in R$ admits a solution $u$ precisely when $t$ is a unit, and then $u=t^{-1}$. Thus projection identifies the hyperbola with the [[principal-open|principal open]] $D(t)$.

The generic point of the hyperbola maps to the generic point of the axis. The latter [[specialization-generalization|specializes]] to the origin, yet no point on the hyperbola lies over the origin. This specialization cannot lift from the generic point of the hyperbola. The **going-up property** requires that every specialization of the image lift from any given point.

## Definition

Let $\varphi\colon A\to B$ be a homomorphism of commutative rings and $f\colon\operatorname{Prim}(B)\to\operatorname{Prim}(A)$ the map of prime spectra. For each [[prime-ideal|prime ideal]] $\mathfrak q$ of $B$ put $\mathfrak p=f(\mathfrak q)=\varphi^{-1}(\mathfrak q)$. We say that $\varphi$ satisfies the **going-up property** if for each such $\mathfrak q$ and each prime $\mathfrak p'$ containing $\mathfrak p$ there exists a prime $\mathfrak q'$ of $B$ with
$$
\mathfrak q\subseteq\mathfrak q',\qquad
\varphi^{-1}(\mathfrak q')=\mathfrak p'.
$$

![The lower inclusion is to lift from the given prime at the upper left. The dashed vertical arrow specifies the required contraction.](#fig-1)
*The horizontal inclusions of primes correspond to specializations from left to right.*

## Equivalent characterizations

Primes containing $\mathfrak q$ correspond to primes of $B/\mathfrak q$. Their contractions contain $\mathfrak p$. Thus going up is equivalent to surjectivity of the following map for each $\mathfrak q$.
$$
\operatorname{Prim}(B/\mathfrak q)\longrightarrow
\operatorname{Prim}(A/\mathfrak p).
$$
These spectra are the closures of $\mathfrak q$ and $\mathfrak p$. By continuity, $f$ maps the first closure into the second. Going up requires this restriction to be surjective.
$$
f(\overline{\{\mathfrak q\}})=\overline{\{f(\mathfrak q)\}}.
$$

## Examples

**Squaring.** Consider $k[t]\to k[w]$, $t\mapsto w^2$. On points over any $k$-algebra $R$, the induced map sends $w$ to $w^2$. Starting at the generic point of the $w$-axis, lift the specializations of the generic point of the $t$-axis to $0$ and $1$. The coordinate rings of the two [[scheme-fiber|fibers]] are
$$
k[w]/(w^2),\qquad k[w]/((w-1)(w+1)).
$$
There is only one lift over $0$, the prime $(w)$. Over $1$ there are two lifts $(w-1)$ and $(w+1)$ if $\operatorname{char}k\ne2$. In characteristic $2$ the two factors coincide, so this fiber too has a single point.

This counts prime ideals. A nonreduced fiber with a single underlying point can have several $R$-points. For instance, over $R=k[\varepsilon]/(\varepsilon^2)$, all $w=a\varepsilon$ with $a\in k$ satisfy $w^2=0$.

**Surjectivity does not suffice.** Adjoin the line $u=0$ to the hyperbola of the introduction. The resulting projection corresponds to
$$
k[t]\longrightarrow B=k[t,u]/\bigl(u(tu-1)\bigr).
$$
Now every point on the axis has a preimage. Can we lift the specialization to the origin starting from the generic point of the hyperbola?

![The image of the line is the whole axis. The image of the hyperbola omits the origin.](#fig-2)
*The filled point belongs to the image of the line. The open circle marks the point missing from the image of the hyperbola.*

The closure of the generic point $\mathfrak q=(tu-1)$ of the hyperbola is still the hyperbola. Since $B/\mathfrak q\cong k[t,t^{-1}]$, the prime $\mathfrak q$ contracts to $(0)$. A lift of $(0)\subset(t)$ would have to contain both $tu-1$ and $t$, which generate the unit ideal.
$$
tu-(tu-1)=1.
$$

## Properties

**Cohen–Seidenberg going-up theorem.** Integral maps satisfy going up. With the notation of the definition, pass to quotients and localize at $S=(A/\mathfrak p)\setminus(\mathfrak p'/\mathfrak p)$ to get an integral extension
$$
S^{-1}(A/\mathfrak p)\hookrightarrow S^{-1}(B/\mathfrak q).
$$
Choose a maximal ideal $\mathfrak n$ on the right. By integrality its contraction on the left is maximal, hence equal to $S^{-1}(\mathfrak p'/\mathfrak p)$. The preimage of $\mathfrak n$ in $B$ is the required $\mathfrak q'$.

**Closed maps.** Going up is equivalent to $f$ being closed. If $f$ is closed, $f(\overline{\{\mathfrak q\}})$ is a closed set containing $f(\mathfrak q)$. Together with continuity this gives equality in the closure criterion.

Conversely, suppose $\varphi$ satisfies going up. For an ideal $I\subseteq B$ we claim that
$$
f(V(I))=V(\varphi^{-1}(I)).
$$
The left side is contained in the right. For any $\mathfrak p'$ on the right, the image of $A\setminus\mathfrak p'$ in $B/I$ avoids zero, so the corresponding localization is nonzero. Pull a prime in this localization back to $B$ to get a prime $\mathfrak q$ with
$$
I\subseteq\mathfrak q,\qquad \varphi^{-1}(\mathfrak q)\subseteq\mathfrak p'.
$$
Going up gives a prime containing $\mathfrak q$ and contracting to $\mathfrak p'$. It too contains $I$, so $\mathfrak p'\in f(V(I))$.

**Base change.** The structure map of the affine line over $k$ is closed since the base has just one point. Its [[base-change-schemes|base change]] along a second affine line is a plane projection.

![The plane projection is the pullback of the structure map of the affine line.](#fig-3)
*Over a $k$-algebra $R$, a point at the upper left is a pair $(t,u)\in R^2$.*

The hyperbola from the introduction is closed in the plane. Its image $D(t)$ contains the generic point but omits the origin, so it is not closed. Going up need not survive base change.

## Connections

A morphism that is closed after every base change is [[universally-closed|universally closed]]. Integral morphisms remain integral after base change, so going up makes them universally closed. Finite morphisms are also separated and of finite type, hence [[proper-morphism|proper]].

In the motivic six-functor formalism, when $f$ is proper the canonical comparison $f_!\to f_*$ from [[exceptional-pushforward|exceptional pushforward]] to ordinary pushforward is an equivalence.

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

```tikz fig-3
\begin{tikzcd}[row sep=2.2em,column sep=3em]
\operatorname{Spec}k[t,u]\ar[r,"{\mathrm{pr}_u}"]\ar[d,"{\mathrm{pr}_t}"']\ar[dr,phantom,"\lrcorner",very near start] & \operatorname{Spec}k[u]\ar[d]\\
\operatorname{Spec}k[t]\ar[r] & \operatorname{Spec} k
\end{tikzcd}
```
