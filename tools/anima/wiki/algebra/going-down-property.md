+++
order = 25
catalog_order = 84
related = ["going-up-property", "flatness", "faithfully-flat", "specialization-generalization", "ring-localization"]
glossary = ["I:going-down property"]
tags = ["GF4Y"]

[[references]]
author = "The Stacks Project Authors"
title = "Going up and going down"
url = "https://stacks.math.columbia.edu/tag/00HU"
lang = "en"
locators = [{ locator = "Definition 10.41.1, Lemmas 10.41.3 and 10.41.7, Proposition 10.41.8 (Tag 00HU)" }]

[[references]]
author = "The Stacks Project Authors"
title = "Going down for integral over normal"
url = "https://stacks.math.columbia.edu/tag/037E"
lang = "en"
locators = [{ locator = "Proposition 10.38.7 (Tag 037E)" }]
+++

# 下行性质

设 $k$ 是域。从仿射平面到直线的投影 $(t,u)\mapsto t$ 把平面原点送到 $t$ 轴的原点。平面里能否找到一点，既映到 $t$ 轴的[[generic-point|泛点]]，又能特化到平面原点？

取直线 $u=0$ 的泛点就可以。这条直线在投影下同构地映到 $t$ 轴上。它的泛点的闭包是整条直线，包含平面原点。这样，我们就把直线上原点的一个[[specialization-generalization|泛化]]提升成了平面原点的一个泛化。

设 $f\colon Y\to X$ 是概形态射。**下行性质**要求对每个 $y\in Y$，$f(y)$ 的任一泛化 $x'$ 都能提升为 $y$ 的泛化 $y'$，即 $f(y')=x'$。

## 定义

设 $\varphi\colon A\to B$ 是交换环同态。对 $B$ 的每个素理想 $\mathfrak q$，记它在 $A$ 中的收缩为 $\mathfrak p=\varphi^{-1}(\mathfrak q)$。若对每个素理想 $\mathfrak p'\subseteq\mathfrak p$，都存在 $B$ 的素理想 $\mathfrak q'$ 满足
$$
\mathfrak q'\subseteq\mathfrak q,\qquad
\varphi^{-1}(\mathfrak q')=\mathfrak p',
$$
就称 $\varphi$ 满足**下行性质**。

![右上方的素理想和下方的包含关系已经给定，虚线标出待求的提升。](#fig-1)
*在素谱上，往更小的素理想走，就是取点的泛化。*

## 等价刻画

要找包含在 $\mathfrak q$ 中的素理想，正好可以在 $\mathfrak q$ 处[[ring-localization|局部化]]。同样，$A_{\mathfrak p}$ 的素理想对应于包含在 $\mathfrak p$ 中的素理想。下行性质因此等价于对每个 $\mathfrak q$，下面的[[prime-spectrum|素谱]]映射都是满射。
$$
\operatorname{Prim}(B_{\mathfrak q})\longrightarrow
\operatorname{Prim}(A_{\mathfrak p}).
$$
事实上，沿局部同态 $A_{\mathfrak p}\to B_{\mathfrak q}$ 取收缩，就对应于图中左边的竖箭头。

## 例子

**平面投影.** 开头的投影由 $k[t]\hookrightarrow k[t,u]$ 给出。对任意 $k$-代数 $R$，它在 $R$-点上的作用为
$$
R^2\longrightarrow R,\qquad (t,u)\longmapsto t.
$$
平面原点对应于 $\mathfrak q=(t,u)$，它在 $k[t]$ 中的收缩是 $(t)$。要从 $\mathfrak q$ 出发提升 $(0)\subset(t)$，对任意 $\lambda\in k$ 都可以取
$$
\mathfrak q'=(u-\lambda t),\qquad
k[t,u]/\mathfrak q'\cong k[t].
$$
这个同构由代入 $u=\lambda t$ 给出，在 $k[t]$ 上是恒等映射，故 $\mathfrak q'\cap k[t]=(0)$。过原点的直线中只有 $t=0$ 例外，它的理想收缩到 $(t)$。

**同一纤维里的两个起点.** 刚才固定了平面原点，还有多种提升可选。换一个映射，同一纤维里的两个起点，会不会只有一个能作这样的提升？

在 $B=k[t,s]$ 中取
$$
x=t(t-1),\qquad y=ts,\qquad A=k[x,y,s]\subset B.
$$
这里 $A$ 是由 $x,y,s$ 生成的子代数，三者满足 $y(y-s)=xs^2$。由于 $t^2-t-x=0$，$B=A[t]$ 是 $A$ 的有限整扩张。包含映射 $\varphi\colon A\hookrightarrow B$ 在几何上给出
$$
(t,s)\longmapsto\big(t(t-1),ts,s\big).
$$
特别地，$(0,0)$ 与 $(1,0)$ 都映到 $\mathfrak p=(x,y,s)$ 对应的点。$x=0$ 的原像由 $t(t-1)=0$ 给出，是两条不相交的直线。

![上面两条不相交的直线在下面分别映到 y 等于零和 y 等于 s 两条相交的直线。](#fig-2)
*图中只画出 $x=0$ 上方的两条直线及其像。两条直线上的标记点都有 $s=0$，因而映到同一个交点。*

试着提升图中下方直线 $x=y=0$ 的泛点 $\mathfrak p'=(x,y)$。代入 $t=0$ 时，$x,y$ 都变为零，$s$ 不变。因此 $(t)\cap A=(x,y)=\mathfrak p'$。从第一点对应的素理想 $(t,s)$ 出发，取 $(t)$ 就得到了提升。

若从第二点对应的素理想 $\mathfrak q=(t-1,s)$ 出发，还能找到提升吗？任何收缩到 $\mathfrak p'$ 的素理想 $\mathfrak q'$ 都满足
$$
ts=y\in\mathfrak q',\qquad s\notin\mathfrak q',
\qquad\Longrightarrow\qquad t\in\mathfrak q'.
$$
可是 $t\notin\mathfrak q$。这样的 $\mathfrak q'$ 就不可能包含在 $\mathfrak q$ 中。

这个例子中，$t=y/s$ 属于 $A$ 的分式域，且整于 $A$。然而 $A$ 的每个元素在两点的取值都相同，$t$ 的取值却不同，故 $t\notin A$。这说明 $A$ 并不整闭。

## 性质

**Cohen–Seidenberg 下行定理.** 若 $A\subseteq B$ 是整环之间的整扩张，且 $A$ 是[[integrally-closed-domain|整闭整环]]，则 $A\hookrightarrow B$ 满足下行性质。

**平坦同态.** 若 $\varphi$ 平坦，则 $A_{\mathfrak p}\to B_{\mathfrak q}$ 是平坦局部同态，因而[[faithfully-flat|忠实平坦]]。相应的素谱映射是满射，故 $\varphi$ 满足下行性质。开头的投影就是一例，因为 $k[t,u]$ 是自由 $k[t]$-模。

**提升素理想链.** 若 $\varphi$ 满足下行性质，给定 $A$ 中一条有限素理想链和末项 $\mathfrak p_r$ 上方的素理想 $\mathfrak q_r$，就能从右往左逐项提升整条链。下图取原链的最后两处严格包含，画出提升的前两步。

![下排的严格递增链与上排最右边的素理想已给定，先找中间项的提升，再找最左项的提升。](#fig-chain)
*刚找到的素理想就是下一步指定的起点。下排的包含都是严格的，所以上排的包含也都是严格的。否则相邻两项的收缩就会相等。*

**开映射.** 记 $f\colon\operatorname{Prim}(B)\to\operatorname{Prim}(A)$ 为收缩映射。若 $\varphi$ 满足下行性质，则对任意开集 $U\subseteq\operatorname{Prim}(B)$，$f(U)$ 都对泛化封闭。事实上，给定 $x=f(y)$，其中 $y\in U$，$x$ 的每个泛化都能提升为 $y$ 的泛化，而开集 $U$ 包含 $y$ 的所有泛化。

若再假设 $\varphi$ 有限表现，则由 Chevalley 定理，每个主开集 $D(b)$ 的像都是[[constructible-sheaf|可构造集]]。对泛化封闭的可构造集是开集，主开集又构成拓扑的一组基，故 $f$ 是开映射。

## 关联

**上行与下行.** 在 $\mathfrak q$ 处局部化，保留的是含在 $\mathfrak q$ 中的素理想。取商 $B/\mathfrak q$，保留的则是包含 $\mathfrak q$ 的素理想。因此下行提升泛化，[[going-up-property|上行]]提升特化。

**平坦覆盖.** fppf 覆盖中的态射平坦且[[locally-of-finite-presentation|局部有限表现]]，在仿射开集上应用上述结论可知它们是开映射。一般的 [[fpqc-covering|fpqc 覆盖]]未必如此。取 $A=k[t]$，$K=k(t)$，考虑
$$
A\longrightarrow A\times K,\qquad a\longmapsto(a,a).
$$
$K$ 是 $A$ 的局部化，故平坦。直和项 $A$ 又保证忠实性，所以这给出仿射的 fpqc 覆盖。但开闭分支 $\operatorname{Spec}K$ 的像只有泛点。这个单点集为什么不开？若主开集 $D(f)$ 包含泛点，则 $f\ne0$。取 $1+tf$ 的一个不可约因子 $g$，它与 $f$ 互素，故 $D(f)$ 还含有闭点 $(g)$。

# going-down property

Let $k$ be a field. The projection $(t,u)\mapsto t$ sends the origin of the affine plane to the origin of the $t$-axis. Is there a point of the plane that maps to the [[generic-point|generic point]] of the $t$-axis and specializes to the origin of the plane?

Take the generic point of the line $u=0$. Projection maps this line isomorphically onto the $t$-axis. The closure of its generic point is the entire line, which contains the origin. This lifts a [[specialization-generalization|generalization]] of the origin on the axis to a generalization of the origin in the plane.

Let $f\colon Y\to X$ be a morphism of schemes. The **going-down property** requires that for every $y\in Y$, each generalization $x'$ of $f(y)$ lift to a generalization $y'$ of $y$ with $f(y')=x'$.

## Definition

Let $\varphi\colon A\to B$ be a homomorphism of commutative rings. For each prime $\mathfrak q$ of $B$, let $\mathfrak p=\varphi^{-1}(\mathfrak q)$ be its contraction. We say that $\varphi$ satisfies the **going-down property** if for every such $\mathfrak q$ and every prime $\mathfrak p'\subseteq\mathfrak p$ there is a prime $\mathfrak q'$ of $B$ with
$$
\mathfrak q'\subseteq\mathfrak q,\qquad
\varphi^{-1}(\mathfrak q')=\mathfrak p'.
$$

![The prime at the upper right and the inclusion below are given. The dashed arrows indicate the required lift.](#fig-1)
*Passing to a smaller prime amounts to taking a generalization of the corresponding point.*

## Equivalent characterizations

To find primes contained in $\mathfrak q$, [[ring-localization|localize]] at $\mathfrak q$. Likewise, the primes of $A_{\mathfrak p}$ correspond to the primes contained in $\mathfrak p$. Going down is therefore equivalent to surjectivity of the following map of [[prime-spectrum|prime spectra]] for every $\mathfrak q$.
$$
\operatorname{Prim}(B_{\mathfrak q})\longrightarrow
\operatorname{Prim}(A_{\mathfrak p}).
$$
Indeed, contraction along the local map $A_{\mathfrak p}\to B_{\mathfrak q}$ corresponds to the left vertical arrow in the diagram.

## Examples

**Projection of the plane.** The inclusion $k[t]\hookrightarrow k[t,u]$ induces the projection in the introduction. For any $k$-algebra $R$ the map on $R$-points is
$$
R^2\longrightarrow R,\qquad (t,u)\longmapsto t.
$$
The prime $\mathfrak q=(t,u)$ at the origin contracts to $(t)$ in $k[t]$. To lift $(0)\subset(t)$ starting at $\mathfrak q$, we may take any $\lambda\in k$ and set
$$
\mathfrak q'=(u-\lambda t),\qquad
k[t,u]/\mathfrak q'\cong k[t].
$$
Substitution of $u=\lambda t$ fixes $k[t]$, so $\mathfrak q'\cap k[t]=(0)$. The only line through the origin that fails to give such a lift is $t=0$, whose ideal contracts to $(t)$.

**Two starting points in one fiber.** In the projection example, one starting point admits several lifts of the same generalization. For a different map, could a generalization lift from just one of two points in the same fiber?

In $B=k[t,s]$, put
$$
x=t(t-1),\qquad y=ts,\qquad A=k[x,y,s]\subset B.
$$
Here $A$ is the subalgebra generated by $x,y,s$, which satisfy $y(y-s)=xs^2$. Since $t^2-t-x=0$, the extension $A\subset B=A[t]$ is finite and integral. The inclusion $\varphi\colon A\hookrightarrow B$ induces the map
$$
(t,s)\longmapsto\big(t(t-1),ts,s\big).
$$
In particular, $(0,0)$ and $(1,0)$ both map to the point corresponding to $\mathfrak p=(x,y,s)$. The preimage of $x=0$ consists of the two disjoint lines cut out by $t(t-1)=0$.

![The two disjoint lines above map to the intersecting lines y equals zero and y equals s below.](#fig-2)
*Only the two lines over $x=0$ and their images are shown. The marked points both have $s=0$ and map to the intersection.*

Try to lift the generic point $\mathfrak p'=(x,y)$ of the line $x=y=0$ in the diagram. Setting $t=0$ kills $x,y$ and fixes $s$. Thus $(t)\cap A=(x,y)=\mathfrak p'$. Starting from the prime $(t,s)$ of the first point, we can lift $\mathfrak p'$ to $(t)$.

Now start from the second point $\mathfrak q=(t-1,s)$. Any prime $\mathfrak q'$ contracting to $\mathfrak p'$ satisfies
$$
ts=y\in\mathfrak q',\qquad s\notin\mathfrak q',
\qquad\Longrightarrow\qquad t\in\mathfrak q'.
$$
But $t\notin\mathfrak q$, so no such $\mathfrak q'$ can be contained in $\mathfrak q$.

Here $t=y/s$ belongs to the fraction field of $A$ and is integral over $A$. Yet $t\notin A$ because it distinguishes the two points whereas every element of $A$ takes the same value at both. Thus $A$ is not integrally closed.

## Properties

**Cohen–Seidenberg going-down theorem.** If $A\subseteq B$ is an integral extension of domains and $A$ is an [[integrally-closed-domain|integrally closed domain]], then $A\hookrightarrow B$ satisfies going down.

**Flat maps.** If $\varphi$ is flat, the local map $A_{\mathfrak p}\to B_{\mathfrak q}$ is flat and hence [[faithfully-flat|faithfully flat]]. The induced map of prime spectra is surjective, proving going down. This applies to the projection above since $k[t,u]$ is free over $k[t]$.

**Lifting chains of primes.** Suppose $\varphi$ satisfies going down. Given a finite chain of primes in $A$ and a prime $\mathfrak q_r$ over its last term $\mathfrak p_r$, we can lift the chain from right to left. The diagram shows the first two steps of the lift, starting with the last two strict inclusions in the original chain.

![The lower chain and the prime at the upper right are given. Lift the middle term first and then the term on the left.](#fig-chain)
*Each new prime is the starting point for the next lift. If adjacent primes in the top row were equal, so would be their contractions.*

**Open maps.** Let $f\colon\operatorname{Prim}(B)\to\operatorname{Prim}(A)$ be the contraction map. If $\varphi$ satisfies going down, then $f(U)$ is stable under generalization for every open $U\subseteq\operatorname{Prim}(B)$. Indeed, if $x=f(y)$ with $y\in U$, every generalization of $x$ lifts to a generalization of $y$, and all such generalizations lie in $U$.

If $\varphi$ is also of finite presentation, Chevalley's theorem makes the image of each principal open $D(b)$ a [[constructible-sheaf|constructible set]]. A constructible set stable under generalization is open. Since the principal opens form a basis, $f$ is open.

## Connections

**Going up and going down.** Localization at $\mathfrak q$ retains primes contained in $\mathfrak q$, whereas the quotient $B/\mathfrak q$ retains primes containing it. Going down lifts generalizations, and [[going-up-property|going up]] lifts specializations.

**Flat coverings.** The maps of an fppf covering are flat and [[locally-of-finite-presentation|locally of finite presentation]], hence open by the affine result. This can fail for an [[fpqc-covering|fpqc covering]]. Set $A=k[t]$ and $K=k(t)$ and consider
$$
A\longrightarrow A\times K,\qquad a\longmapsto(a,a).
$$
The localization $K$ is flat over $A$, and the direct summand $A$ ensures faithfulness. This gives an affine fpqc cover. Yet the open and closed component $\operatorname{Spec}K$ maps to the generic point alone. Why is this singleton not open? If a principal open $D(f)$ contains the generic point, then $f\ne0$. Any irreducible factor $g$ of $1+tf$ is coprime to $f$, so the closed point $(g)$ also lies in $D(f)$.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[row sep=2.8em, column sep=4.4em]
\exists\,\mathfrak{q}' \ar[r, dashed, "{\subseteq}"] \ar[d, dashed, mapsto, "{\varphi^{-1}}"'] & \mathfrak{q} \in \operatorname{Prim}(B) \ar[d, mapsto, "{\varphi^{-1}}"] \\
\mathfrak{p}' \ar[r, "{\subseteq}"'] & \mathfrak{p} \in \operatorname{Prim}(A)
\end{tikzcd}
```


```tikz fig-2
\begin{tikzpicture}[>=stealth,font=\footnotesize]
\draw[teal!65!black,very thick](-1.7,1.9)--(-1.7,3.45) node[above] {$t=0$};
\draw[black!65,very thick](1.7,1.9)--(1.7,3.45) node[above] {$t=1$};
\fill[red!62!black](-1.7,2.6) circle(2pt) node[left] {$(0,0)$};
\fill[red!62!black](1.7,2.6) circle(2pt) node[right] {$(1,0)$};
\draw[->,thick](0,2.55)--(0,1.35) node[midway,right] {$\operatorname{Spec}\varphi$};
\draw[teal!65!black,very thick](-1.7,0.98) node[left] {$y=0$} --(1.7,-0.28);
\draw[black!65,very thick](1.7,0.98) node[right] {$y=s$} --(-1.7,-0.28);
\fill[red!62!black](0,0.35) circle(2pt);
\draw[red!62!black,dotted](0,0.35)--(0,-0.25) node[below] {$\mathfrak p=(x,y,s)$};
\end{tikzpicture}
```

```tikz fig-chain
\begin{tikzcd}[column sep=3.5em,row sep=2em]
\mathfrak q_{r-2}\ar[r,dashed,"{\subsetneq}"]\ar[d,dashed,mapsto,"{\varphi^{-1}}"'] & \mathfrak q_{r-1}\ar[r,dashed,"{\subsetneq}"]\ar[d,dashed,mapsto,"{\varphi^{-1}}"'] & \mathfrak q_r\ar[d,mapsto,"{\varphi^{-1}}"]\\
\mathfrak p_{r-2}\ar[r,"{\subsetneq}"'] & \mathfrak p_{r-1}\ar[r,"{\subsetneq}"'] & \mathfrak p_r
\end{tikzcd}
```
