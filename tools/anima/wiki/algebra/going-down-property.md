+++
order = 25
catalog_order = 84
related = ["going-up-property", "flatness", "faithfully-flat", "specialization-generalization", "ring-localization"]
glossary = ["I:going-down property"]

[[references]]
author = "The Stacks Project Authors"
title = "Going up and going down"
url = "https://stacks.math.columbia.edu/tag/00HU"
lang = "en"
locators = [{ locator = "§10.41 (Tag 00HU)" }]

[[references]]
author = "The Stacks Project Authors"
title = "Going down for integral over normal"
url = "https://stacks.math.columbia.edu/tag/037E"
lang = "en"
locators = [{ locator = "Proposition 10.38.7 (Tag 037E)" }]
+++

# 下行性质

设 $k$ 是域。平面到直线的投影 $(t,u)\mapsto t$ 把平面原点送到直线的原点。平面上有没有这样的点，既映到直线的[[generic-point|泛点]]，又能特化到平面原点？

取 $u=0$ 这条直线的泛点就可以。它的闭包是整条直线，包含平面原点，而投影把这条直线同构地映到 $t$ 轴上。给定上方一点 $y$，若它的像 $x$ 有泛化 $x'$，**下行性质**就要求 $y$ 也有泛化 $y'$ 映到 $x'$。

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

要找包含在 $\mathfrak q$ 中的素理想，正好可以在 $\mathfrak q$ 处[[ring-localization|局部化]]。下行性质等价于对每个 $\mathfrak q$，下面的[[prime-spectrum|素谱]]映射都是满射。
$$
\operatorname{Prim}(B_{\mathfrak q})\longrightarrow
\operatorname{Prim}(A_{\mathfrak p}).
$$
事实上，两边的素理想分别对应于图中左上、左下两处可取的素理想。这些对应把上式的映射变成沿 $\varphi$ 取收缩。

## 例子

**平面投影.** 开头的投影由 $k[t]\hookrightarrow k[t,u]$ 给出，对每个 $k$-代数 $R$，它在 $R$-点上取第一坐标。平面原点对应于 $\mathfrak q=(t,u)$。要在它里面提升 $(0)\subset(t)$，对任意 $\lambda\in k$ 都可以取
$$
\mathfrak q'=(u-\lambda t),\qquad
k[t,u]/\mathfrak q'\cong k[t].
$$
这个同构由代入 $u=\lambda t$ 给出，在 $k[t]$ 上是恒等映射，故 $\mathfrak q'\cap k[t]=(0)$。过原点的直线中只有 $t=0$ 例外，它的理想收缩到 $(t)$。

**同一纤维里的两个起点.** 如果同一点上方有两个点，从其中一个能提升某个泛化，从另一个也一定能提升吗？取
$$
B=k[t,s],\qquad x=t(t-1),\quad y=ts,\qquad A=k[x,y,s]\subset B.
$$
记包含同态为 $\varphi\colon A\hookrightarrow B$。由于 $t^2-t-x=0$，$B=A[t]$ 是 $A$ 的有限整扩张。$\operatorname{Spec}B$ 中对应于 $(t,s)=(0,0),(1,0)$ 的两点都映到 $\mathfrak p=(x,y,s)$。看看过这两点的直线 $t=0$ 与 $t=1$ 的像。

![上面两条不相交的直线在下面分别映到 y 等于零和 y 等于 s 两条相交的直线。](#fig-2)
*图中只画出 $x=0$ 上方的两条直线及其像。两条直线上的标记点都有 $s=0$，因而映到同一个交点。*

现在试着提升下方直线 $y=0$ 的泛点 $\mathfrak p'=(x,y)$。代入 $t=0$ 时，$x,y$ 都变为零，$s$ 不变。因此 $(t)\cap A=(x,y)=\mathfrak p'$。从第一点 $(t,s)$ 出发，$(t)$ 就是 $\mathfrak p'$ 的提升。

若从第二点 $\mathfrak q=(t-1,s)$ 出发，任何收缩到 $\mathfrak p'$ 的素理想 $\mathfrak q'$ 都满足
$$
ts=y\in\mathfrak q',\qquad s\notin\mathfrak q',
\qquad\Longrightarrow\qquad t\in\mathfrak q'.
$$
可是 $t\notin\mathfrak q$。这样的 $\mathfrak q'$ 就不可能包含在 $\mathfrak q$ 中。

这里 $t=y/s$ 属于 $A$ 的分式域，且整于 $A$。然而 $A$ 的每个元素在两点的取值都相同，$t$ 的取值却不同，故 $t\notin A$。如果要求 $A$ 整闭，还会有这样的反例吗？

## 性质

**Cohen–Seidenberg 下行定理.** 若 $A\subseteq B$ 是整环之间的整扩张，且 $A$ 是[[integrally-closed-domain|整闭整环]]，则 $A\hookrightarrow B$ 满足下行性质。

**平坦同态.** 若 $\varphi$ 平坦，则 $A_{\mathfrak p}\to B_{\mathfrak q}$ 是平坦局部同态，因而[[faithfully-flat|忠实平坦]]。相应的素谱映射是满射，故 $\varphi$ 满足下行性质。开头的投影就是一例，因为 $k[t,u]$ 是自由 $k[t]$-模。

**开映射.** 设 $\varphi$ 满足下行性质，记 $f\colon\operatorname{Prim}(B)\to\operatorname{Prim}(A)$ 为收缩映射。若 $U$ 是开集，$f(U)$ 就对泛化封闭。事实上，从 $U$ 中的点出发提升它的像的泛化，所得的点仍在 $U$ 中，因为开集包含其中每一点的所有泛化。

若再假设 $\varphi$ 有限表现，则由 Chevalley 定理，每个主开集 $D(b)$ 的像都是[[constructible-sheaf|可构造集]]。对泛化封闭的可构造集是开集，主开集又构成拓扑的一组基，故 $f$ 是开映射。

## 关联

**上行与下行.** 局部化保留含在 $\mathfrak q$ 中的素理想，取商 $B/\mathfrak q$ 则保留包含 $\mathfrak q$ 的素理想。因此下行提升[[specialization-generalization|泛化]]，[[going-up-property|上行]]提升特化。

**平坦覆盖.** fppf 覆盖中的态射平坦且[[locally-of-finite-presentation|局部有限表现]]，在仿射开集上应用上述结论可知它们是开映射。一般的 [[fpqc-covering|fpqc 覆盖]]未必如此。取 $A=k[t]$，$K=k(t)$，考虑
$$
A\longrightarrow A\times K,\qquad a\longmapsto(a,a).
$$
$K$ 是 $A$ 的局部化，故平坦。直和项 $A$ 又保证忠实性，所以这给出仿射的 fpqc 覆盖。但开闭分支 $\operatorname{Spec}K$ 的像只有泛点。每个包含泛点的主开集都还含有闭点，所以这个像不开。

# going-down property

Over a field $k$, the projection $(t,u)\mapsto t$ sends the origin of the plane to the origin of the line. Is there a point of the plane that maps to the [[generic-point|generic point]] of the line and specializes to the origin of the plane?

Take the generic point of the line $u=0$. Its closure is the entire line, which contains the origin, and projection maps this line isomorphically onto the $t$-axis. Given any point $y$ upstairs with image $x$ and any generalization $x'$ of $x$, the **going-down property** asks for a generalization of $y$ mapping to $x'$.

## Definition

Let $\varphi\colon A\to B$ be a homomorphism of commutative rings. For each prime $\mathfrak q$ of $B$, let $\mathfrak p=\varphi^{-1}(\mathfrak q)$ be its contraction. We say that $\varphi$ satisfies the **going-down property** if for every such $\mathfrak q$ and every prime $\mathfrak p'\subseteq\mathfrak p$ there is a prime $\mathfrak q'$ of $B$ with
$$
\mathfrak q'\subseteq\mathfrak q,\qquad
\varphi^{-1}(\mathfrak q')=\mathfrak p'.
$$

![The prime at the upper right and the inclusion below are given. The dashed arrows indicate the required lift.](#fig-1)
*Passing to a smaller prime amounts to taking a generalization of the corresponding point.*

## Equivalent characterizations

To find primes contained in $\mathfrak q$, [[ring-localization|localize]] at $\mathfrak q$. Going down is equivalent to surjectivity of the following map of [[prime-spectrum|prime spectra]] for every $\mathfrak q$.
$$
\operatorname{Prim}(B_{\mathfrak q})\longrightarrow
\operatorname{Prim}(A_{\mathfrak p}).
$$
Indeed, the primes on the two sides correspond to the possible entries at the upper left and lower left of the diagram, respectively. Under these correspondences the map is contraction along $\varphi$.

## Examples

**Projection of the plane.** The inclusion $k[t]\hookrightarrow k[t,u]$ induces the projection in the introduction. On points over any $k$-algebra $R$ it takes the first coordinate. At the origin $\mathfrak q=(t,u)$ we can lift $(0)\subset(t)$ by taking, for any $\lambda\in k$,
$$
\mathfrak q'=(u-\lambda t),\qquad
k[t,u]/\mathfrak q'\cong k[t].
$$
Substitution of $u=\lambda t$ fixes $k[t]$, so $\mathfrak q'\cap k[t]=(0)$. The only line through the origin that fails to give such a lift is $t=0$, whose ideal contracts to $(t)$.

**Two starting points in one fiber.** If a generalization lifts from one point in a fiber, must it lift from another? Set
$$
B=k[t,s],\qquad x=t(t-1),\quad y=ts,\qquad A=k[x,y,s]\subset B.
$$
Write $\varphi\colon A\hookrightarrow B$ for the inclusion. Since $t^2-t-x=0$, the extension $A\subset B=A[t]$ is finite and integral. The points $(t,s)=(0,0),(1,0)$ both map to $\mathfrak p=(x,y,s)$. Consider the images of the lines $t=0$ and $t=1$ through these points.

![The two disjoint lines above map to the intersecting lines y equals zero and y equals s below.](#fig-2)
*Only the two lines over $x=0$ and their images are shown. The marked points both have $s=0$ and map to the intersection.*

Try to lift the generic point $\mathfrak p'=(x,y)$ of the line $y=0$ in the diagram. Setting $t=0$ kills $x,y$ and fixes $s$. Thus $(t)\cap A=(x,y)=\mathfrak p'$. Starting from the first point $(t,s)$, we can lift $\mathfrak p'$ to $(t)$.

Now start from the second point $\mathfrak q=(t-1,s)$. Any prime $\mathfrak q'$ contracting to $\mathfrak p'$ satisfies
$$
ts=y\in\mathfrak q',\qquad s\notin\mathfrak q',
\qquad\Longrightarrow\qquad t\in\mathfrak q'.
$$
But $t\notin\mathfrak q$, so no such $\mathfrak q'$ can be contained in $\mathfrak q$.

Here $t=y/s$ belongs to the fraction field of $A$ and is integral over $A$. Yet $t\notin A$ because it distinguishes the two points whereas every element of $A$ takes the same value at both. Can this happen with an integrally closed base?

## Properties

**Cohen–Seidenberg going-down theorem.** If $A\subseteq B$ is an integral extension of domains and $A$ is an [[integrally-closed-domain|integrally closed domain]], then $A\hookrightarrow B$ satisfies going down.

**Flat maps.** If $\varphi$ is flat, the local map $A_{\mathfrak p}\to B_{\mathfrak q}$ is flat and hence [[faithfully-flat|faithfully flat]]. The induced map of prime spectra is surjective, proving going down. This applies to the projection above since $k[t,u]$ is free over $k[t]$.

**Open maps.** Suppose $\varphi$ satisfies going down and let $f\colon\operatorname{Prim}(B)\to\operatorname{Prim}(A)$ be contraction. For an open set $U$, its image $f(U)$ is stable under generalization. Indeed, a lift starting at a point of $U$ stays in $U$ because open sets contain all generalizations of their points.

If $\varphi$ is also of finite presentation, Chevalley's theorem makes the image of each principal open $D(b)$ a [[constructible-sheaf|constructible set]]. A constructible set stable under generalization is open. Since the principal opens form a basis, $f$ is open.

## Connections

**Going up and going down.** Localization at $\mathfrak q$ retains primes contained in $\mathfrak q$, whereas the quotient $B/\mathfrak q$ retains primes containing it. Going down lifts [[specialization-generalization|generalizations]], and [[going-up-property|going up]] lifts specializations.

**Flat coverings.** The maps of an fppf covering are flat and [[locally-of-finite-presentation|locally of finite presentation]], hence open by the affine result. This can fail for an [[fpqc-covering|fpqc covering]]. Set $A=k[t]$ and $K=k(t)$ and consider
$$
A\longrightarrow A\times K,\qquad a\longmapsto(a,a).
$$
The localization $K$ is flat over $A$, and the direct summand $A$ ensures faithfulness. This gives an affine fpqc cover. Yet the open and closed component $\operatorname{Spec}K$ maps to the generic point alone. Every principal open containing that point also contains closed points, so the image is not open.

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
