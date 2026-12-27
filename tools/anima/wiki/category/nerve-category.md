+++
order = 44
catalog_order = 117
related = ["ordinary-category", "simplicial-set", "simplex", "segal-condition", "cech-nerve"]
glossary = ["I:nerve"]
keywords = ["nerve (categories)", "经典脉", "集合值脉", "set-valued nerve", "ordinary nerve", "生象值脉"]

[[references]]
author = "Animarium"
title = "Stable Homotopy Theory and Higher Algebra"
url = "https://animarium.org/stable-homotopy-higher-algebra/section/complete-segal-animae/segal-animae-and-univalence/index.html"
lang = "en"
locators = [{locator = "Definitions 25.1.1–2, 25.1.5 and Example 25.1.6"}]

[[references]]
author = "Animarium"
title = "Stable Homotopy Theory and Higher Algebra"
url = "https://animarium.org/stable-homotopy-higher-algebra/section/complete-segal-animae/associated-categories-and-univalent-completion/index.html"
lang = "en"
locators = [{locator = "Theorem 25.2.5"}]
+++

# 脉（范畴）

在经典范畴中，给定两条首尾相接的态射 $f,g$，就可以把它们补成一个交换三角形。

![从 X₀ 经 X₁ 到 X₂ 的两条边是 f 和 g，底边是它们的复合。](#fig-1)
*从三角形 $\sigma$ 中删去顶点 $X_i$ 和连到它的两条边，剩下的面记作 $d_i(\sigma)$。删去中间的 $X_1$，留下的边正是复合 $g\circ f$。*

范畴的**脉**把对象记作顶点，把态射记作边，把交换三角形记作二维单形。三条可复合的态射给出一个四面体，它的四个面说明各段复合怎样彼此相容。

在一般范畴中，若把第三条边记作 $h$，还要给出同伦 $g\circ f\simeq h$。两个这样的三角形之间也可以有等价。因此，在每一维上，我们要把单形连同它们之间的等价一起记下来。

## 定义

记[[simplex|单形范畴]]为 $\mathbb{\Delta}$。把 $[n]=\{0<1<\cdots<n\}$ 看作经典范畴，恰在 $i\le j$ 时有唯一的态射 $i\to j$。小范畴 $\mathcal C$ 的**脉**是单纯生象

$$
\begin{aligned}
N(\mathcal C)&\colon\mathbb{\Delta}^{\mathrm{op}}\to\mathsf{An},\\
N(\mathcal C)_n&=\operatorname{Fun}([n],\mathcal C)^\simeq.
\end{aligned}
$$

这里取函子范畴的[[core|群胚核]]。保序映射 $\alpha\colon[m]\to[n]$ 通过预复合作用，将 $\sigma\colon[n]\to\mathcal C$ 送到 $\sigma\circ\alpha$。

## 例子

**经典范畴的集合值脉.** 对经典小范畴 $C$，若在每一层只取函子范畴的对象集，就得到[[simplicial-set|单纯集合]]

$$
N^{\mathrm{set}}(C)_n=\operatorname{Ob}\operatorname{Fun}([n],C).
$$

第零层是对象集，第一层是态射集。当 $n\ge1$ 时，函子 $[n]\to C$ 由相邻顶点之间的态射唯一确定，因为从 $i$ 到 $j$ 的箭头必须映到沿途各态射的复合。

$$
X_0\xrightarrow{f_1}X_1\longrightarrow\cdots\xrightarrow{f_n}X_n.
$$

**面映射.** 沿跳过 $i$ 的保序单射 $\delta^i\colon [n-1]\hookrightarrow [n]$ 预复合，得到 $d_i\colon N^{\mathrm{set}}(C)_n\to N^{\mathrm{set}}(C)_{n-1}$。两端的面映射 $d_0,d_n$ 分别删去首、末顶点和相应的边。特别地，对一条边，$d_0$ 取终点，$d_1$ 取起点。当 $0<i<n$ 时，$d_i$ 删去 $X_i$，把相邻两步合成为 $f_{i+1}\circ f_i$。

**退化映射.** 沿把 $i$ 和 $i+1$ 都送到 $i$ 的保序满射 $\sigma^i\colon [n+1]\twoheadrightarrow [n]$ 预复合，得到 $s_i\colon N^{\mathrm{set}}(C)_n\to N^{\mathrm{set}}(C)_{n+1}$。它在 $X_i$ 处插入恒等态射 $\operatorname{id}_{X_i}$。

**群的杠构造.** 把群 $G$ 看成单对象群胚 $\mathbf B G$。集合值脉的第零层只有一个顶点，生象值脉的第零层却保留了这个对象的所有自同构。

$$
N^{\mathrm{set}}(\mathbf B G)_0=*,\qquad N(\mathbf B G)_0\simeq BG.
$$

集合值脉的第 $n$ 层是 $G^n$。内部面映射按复合的次序将相邻两个群元相乘。对 $0<i<n$，

$$
d_i(g_1,\ldots,g_n)=(g_1,\ldots,g_{i+1}g_i,\ldots,g_n).
$$

把这些集合看作静止生象，再取[[geometric-realization-simplicial|几何实现]]，也得到分类生象 $BG$。

## 性质

**Segal 条件.** 给定两条边，再选一条从前一条边的终点到后一条边的起点的路径，怎样把它们补成三角形？记 $X=N(\mathcal C)$。两条边连同这条路径给出拉回 $X_1\times_{X_0}X_1$ 中的一点。

![从 X₂ 取前一条边或后一条边，再取前者的终点或后者的起点。](#fig-2)
*这是生象的拉回方块，右侧 $d_0$ 取终点，下方 $d_1$ 取起点。固定两条边和连接它们的路径以后，补成三角形的所有选择组成可缩生象。*

一般地，沿相邻顶点之间的 $n$ 条边取限制，得到 [[segal-condition|Segal 映射]]。当 $n\ge2$ 时，这些映射都是等价。

$$
\operatorname{sp}_n\colon X_n\xrightarrow{\ \sim\ }
\underbrace{X_1\times_{X_0}\cdots\times_{X_0} X_1}_{n}.
$$

脉函子 $N\colon\mathsf{Cat}\to\operatorname{Fun}(\mathbb{\Delta}^{\mathrm{op}},\mathsf{An})$ 全忠实，本质像恰好由[[complete-segal-anima|完备 Segal 生象]]组成。除了上述等价，还要求恒等态射给出等价 $s_0\colon X_0\to X_1^{\mathrm{eq}}$，其中 $X_1^{\mathrm{eq}}$ 由等价组成。

**怎样认出集合值脉.** 对单纯集合 $X$，在集合中作上面的拉回。此时 $X$ 同构于某个经典范畴的集合值脉，当且仅当所有 $\operatorname{sp}_n$ 都是双射。开头的三角形说明了必要性在 $n=2$ 时的含义。

反过来，取 $X_0$ 为对象集、$X_1$ 为态射集。$s_0$ 给出恒等态射，$\operatorname{sp}_2$ 的逆把每对可复合态射补成唯一的三角形，取中间的面就定义了复合。退化三角形表明，和恒等态射复合不改变态射。

三条首尾相接的态射 $f,g,h$ 由 $\operatorname{sp}_3$ 的逆确定一个三维单形 $\tau$。按两种次序删去中间两个顶点，留下同一条边。单纯恒等式就给出结合律。

$$
\begin{aligned}
h\circ(g\circ f)&=d_1d_1(\tau)\\
&=d_1d_2(\tau)=(h\circ g)\circ f.
\end{aligned}
$$

更高维的双射把每个单形与这个范畴中的一串可复合态射一一对应。取面和退化分别对应于删去顶点和重复顶点，所以这些双射合成单纯集合的同构。

**集合值脉函子.** 以小经典范畴为对象、函子为态射，组成经典范畴 $\mathsf{Cat}_1$。集合值脉函子 $N^{\mathrm{set}}\colon\mathsf{Cat}_1\hookrightarrow\mathsf{sSet}$ 全忠实，因为顶点和边上的映射给出函子在对象和态射上的取值，退化边和三角形保证它保持恒等态射与复合。

它的左伴随 $\tau_1\colon\mathsf{sSet}\to\mathsf{Cat}_1$ 以顶点为对象，以边生成态射，令退化边为恒等态射，并按每个三角形规定复合关系。于是 $N^{\mathrm{set}}$ 保持所有小极限，例如 $N^{\mathrm{set}}(C\times D)\cong N^{\mathrm{set}}(C)\times N^{\mathrm{set}}(D)$。

**推出.** 在 $\mathsf{Cat}_1$ 中把两份 $[1]$ 首尾相接，再与单纯集合中的推出比较。记 $\Delta^m=N^{\mathrm{set}}([m])$。

![左图在经典范畴中粘接，右图在单纯集合中粘接。两边都将第一段的终点与第二段的起点粘合。](#fig-glue)
*两个方块都把第一段的终点与第二段的起点粘在一起。左边的推出 $[2]$ 包含复合箭头 $0\to 2$。右边的推出 $K$ 只有两条非退化边，缺少这条复合边。*

所以集合值脉一般不保持推出。若沿 $K$ 粘上两个三角形，得到的 $\Delta^2\amalg_K\Delta^2$ 保留了两条不同的第三边，又会有两种补法。前一种情形的 $\operatorname{sp}_2$ 不是满射，后一种情形的 $\operatorname{sp}_2$ 不是单射。

## 关联

**Čech 脉与下降.** 设覆盖 $U\to X$ 的各重纤维积都存在。它的 [[cech-nerve|Čech 脉]]来自群胚对象 $U\times_X U\rightrightarrows U$。它的第 $n$ 层是 $U_n=U^{\times_X(n+1)}$。卷一讨论平展下降、卷二讨论 Nisnevich 下降时，层 $F$ 将这个单纯对象送到余单纯图表，粘合条件写成
$$
F(X)\simeq\lim_{[n]\in\mathbb{\Delta}}F(U_n).
$$

# nerve (category theory)

In an ordinary category two composable arrows $f,g$ determine a commutative triangle.

![The edges from X₀ through X₁ to X₂ are f and g. Their composite forms the base.](#fig-1)
*Omitting the vertex $X_i$ and its two incident edges gives the face $d_i(\sigma)$ of the triangle $\sigma$. Omitting the middle vertex $X_1$ leaves the composite $g\circ f$.*

The **nerve** of a category records objects as vertices, morphisms as edges and commutative triangles as $2$-simplices. Three composable arrows give a tetrahedron whose four faces describe how the different composites fit together.

In a general category, once we name the third edge $h$, we must also specify a homotopy $g\circ f\simeq h$. Two such triangles can themselves be equivalent. In each dimension we therefore keep track of equivalences between simplices as well as the simplices themselves.

## Definition

Write $\mathbb{\Delta}$ for the [[simplex|simplex category]]. Regard $[n]=\{0<1<\cdots<n\}$ as an ordinary category, with a unique arrow $i\to j$ when $i\le j$ and none otherwise. The **nerve** of a small category $\mathcal C$ is the simplicial anima

$$
\begin{aligned}
N(\mathcal C)&\colon\mathbb{\Delta}^{\mathrm{op}}\to\mathsf{An},\\
N(\mathcal C)_n&=\operatorname{Fun}([n],\mathcal C)^\simeq.
\end{aligned}
$$

The superscript denotes the [[core|core]] of the functor category. An order-preserving map $\alpha\colon[m]\to[n]$ acts by precomposition, sending $\sigma\colon[n]\to\mathcal C$ to $\sigma\circ\alpha$.

## Examples

**The set-valued nerve.** For a small ordinary category $C$, taking just the set of objects of the functor category in each degree gives a [[simplicial-set|simplicial set]]

$$
N^{\mathrm{set}}(C)_n=\operatorname{Ob}\operatorname{Fun}([n],C).
$$

Degree zero is the set of objects and degree one the set of morphisms. For $n\ge1$, a functor $[n]\to C$ is determined by the arrows between consecutive vertices, since it must send each arrow $i\to j$ with $i<j$ to the corresponding composite.

$$
X_0\xrightarrow{f_1}X_1\longrightarrow\cdots\xrightarrow{f_n}X_n.
$$

**Face maps.** Precomposing with the $i$-th coface injection $\delta^i\colon [n-1]\hookrightarrow [n]$ skipping $i$ defines $d_i\colon N^{\mathrm{set}}(C)_n\to N^{\mathrm{set}}(C)_{n-1}$. The outer faces $d_0,d_n$ omit the first and last vertex, respectively, along with the incident edge. In particular, $d_0$ takes an edge to its end and $d_1$ to its start. The inner faces $d_i$ ($0<i<n$) omit $X_i$ and compose consecutive morphisms into $f_{i+1}\circ f_i$.

**Degeneracy maps.** Precomposing with the $i$-th codegeneracy surjection $\sigma^i\colon [n+1]\twoheadrightarrow [n]$ repeating $i$ defines $s_i\colon N^{\mathrm{set}}(C)_n\to N^{\mathrm{set}}(C)_{n+1}$, inserting $\operatorname{id}_{X_i}$ at $X_i$.

**The bar construction of a group.** Regard a group $G$ as a one-object groupoid $\mathbf B G$. Its set-valued nerve has just one vertex, whereas degree zero of its anima-valued nerve retains all the automorphisms of that object.

$$
N^{\mathrm{set}}(\mathbf B G)_0=*,\qquad N(\mathbf B G)_0\simeq BG.
$$

The set-valued nerve has $G^n$ in degree $n$. Each inner face multiplies two adjacent elements in the order of composition. For $0<i<n$,

$$
d_i(g_1,\ldots,g_n)=(g_1,\ldots,g_{i+1}g_i,\ldots,g_n).
$$

Viewing these sets as static animae and taking the [[geometric-realization-simplicial|geometric realization]] also gives the classifying anima $BG$.

## Properties

**The Segal condition.** Given two edges and a path from the end of the first to the start of the second, how can we complete them to a triangle? Write $X=N(\mathcal C)$. The two edges and the path specify a point in the pullback $X_1\times_{X_0}X_1$.

![The maps from X₂ select the first and second edges. The next maps select the end of the first and the start of the second.](#fig-2)
*In this pullback of animae, $d_0$ on the right takes the end of an edge and $d_1$ below takes its start. Once the two edges and the connecting path are fixed, the choices of a triangle form a contractible anima.*

Restriction to the $n$ consecutive edges gives the [[segal-condition|Segal map]]. For $n\ge 2$ these maps are equivalences.

$$
\operatorname{sp}_n\colon X_n\xrightarrow{\ \sim\ }
\underbrace{X_1\times_{X_0}\cdots\times_{X_0} X_1}_{n}.
$$

The nerve functor $N\colon\mathsf{Cat}\to\operatorname{Fun}(\mathbb{\Delta}^{\mathrm{op}},\mathsf{An})$ is fully faithful. Its essential image consists of the [[complete-segal-anima|complete Segal animae]]. In addition to the Segal equivalences, completeness requires the identity map assignment $s_0\colon X_0\to X_1^{\mathrm{eq}}$ to be an equivalence, where $X_1^{\mathrm{eq}}$ consists of the invertible arrows.

**Recognizing a set-valued nerve.** For a simplicial set $X$, form the pullbacks above in sets. Then $X$ is isomorphic to the set-valued nerve of an ordinary category if and only if every $\operatorname{sp}_n$ is a bijection. The opening triangle illustrates necessity for $n=2$.

Conversely, take $X_0$ as the set of objects and $X_1$ as the set of arrows. The map $s_0$ supplies the identities. The inverse of $\operatorname{sp}_2$ completes a composable pair to a unique triangle whose middle face defines the composite. Degenerate triangles give the unit laws.

For three composable arrows $f,g,h$, the inverse of $\operatorname{sp}_3$ gives a $3$-simplex $\tau$. Removing the two middle vertices in either order leaves the same edge. The simplicial identity gives associativity.

$$
\begin{aligned}
h\circ(g\circ f)&=d_1d_1(\tau)\\
&=d_1d_2(\tau)=(h\circ g)\circ f.
\end{aligned}
$$

The higher bijections identify each simplex with a string of composable arrows in this category. Faces omit vertices and degeneracies repeat them, so the bijections give an isomorphism of simplicial sets.

**The set-valued nerve.** Write $\mathsf{Cat}_1$ for the ordinary category of small ordinary categories and functors. The nerve $N^{\mathrm{set}}\colon\mathsf{Cat}_1\hookrightarrow\mathsf{sSet}$ is fully faithful. A map of nerves specifies what a functor does on objects and arrows. Degenerate edges and triangles ensure it preserves identities and composition.

Its left adjoint $\tau_1\colon\mathsf{sSet}\to\mathsf{Cat}_1$ takes vertices as objects and edges as generators, sets degenerate edges equal to identities and imposes the composition relations given by triangles. Thus $N^{\mathrm{set}}$ preserves all small limits, including products $N^{\mathrm{set}}(C\times D)\cong N^{\mathrm{set}}(C)\times N^{\mathrm{set}}(D)$.

**Pushouts.** Glue two copies of $[1]$ end to end in $\mathsf{Cat}_1$ and compare the result with the pushout in simplicial sets. Write $\Delta^m=N^{\mathrm{set}}([m])$.

![Two pushouts identify the final vertex of the first edge with the initial vertex of the second.](#fig-glue)
*Both pushouts identify the end of the first edge with the start of the second. On the left $[2]$ contains the composite $0\to2$. On the right $K$ has only two nondegenerate edges and lacks that composite.*

Thus the set-valued nerve need not preserve pushouts. In $\Delta^2\amalg_K\Delta^2$, the two triangles have distinct third edges, giving two completions of the same pair. The first example fails surjectivity of $\operatorname{sp}_2$, the second injectivity.

## Connections

**Čech nerves and descent.** Suppose all iterated fiber products of a cover $U\to X$ exist. Its [[cech-nerve|Čech nerve]] comes from the internal groupoid $U\times_X U\rightrightarrows U$. Its $n$th level is $U_n=U^{\times_X(n+1)}$. In étale descent in Volume I and Nisnevich descent in Volume II, a sheaf $F$ sends this simplicial object to a cosimplicial diagram with
$$
F(X)\simeq\lim_{[n]\in\mathbb{\Delta}}F(U_n).
$$

# 图源 / Figure sources

```tikz fig-glue
\begin{tikzcd}[column sep=1.8em,row sep=2.2em]
{[0]}\arrow[r,"1"]\arrow[d,"0"'] &{[1]}\arrow[d,"01"] &\Delta^0\arrow[r,"1"]\arrow[d,"0"']&\Delta^1\arrow[d]\\
{[1]}\arrow[r,"12"']&{[2]}&\Delta^1\arrow[r]&K
\end{tikzcd}
```

```tikz fig-1
\begin{tikzpicture}[scale=1.05, >=Stealth]
\coordinate (X0) at (0,0);
\coordinate (X1) at (2.1,1.65);
\coordinate (X2) at (4.2,0);
\fill[teal!8] (X0) -- (X1) -- (X2) -- cycle;
\draw[->, thick, teal!65!black, shorten <=5pt, shorten >=5pt] (X0) -- node[above left, font=\small] {$d_2(\sigma)=f$} (X1);
\draw[->, thick, teal!65!black, shorten <=5pt, shorten >=5pt] (X1) -- node[above right, font=\small] {$d_0(\sigma)=g$} (X2);
\draw[->, thick, red!62!black, shorten <=5pt, shorten >=5pt] (X0) -- node[below, font=\small] {$d_1(\sigma)=g\circ f$} (X2);
\node[font=\small] at (2.1,0.62) {$\sigma$};
\fill[teal!65!black] (X0) circle (1.7pt) node[left, black, font=\small] {$X_0$};
\fill[teal!65!black] (X1) circle (1.7pt) node[above, black, font=\small] {$X_1$};
\fill[teal!65!black] (X2) circle (1.7pt) node[right, black, font=\small] {$X_2$};
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzcd}[column sep=3.4em, row sep=2.4em]
X_2 \arrow[r,"d_2"] \arrow[d,"d_0"'] & X_1 \arrow[d,"d_0"] \\
X_1 \arrow[r,"d_1"'] & X_0
\end{tikzcd}
```
