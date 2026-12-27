+++
order = 26
catalog_order = 32
related = ["segal-condition", "simplicial-anima", "core", "nerve-category", "category"]
aliases = ["单值 Segal 生象", "univalent Segal anima"]
keywords = ["Segal 生象", "Segal anima", "Rezk 完备化", "Rezk completion", "Rezk completeness", "完备 Segal 空间", "complete Segal space"]
glossary = ["I:complete Segal anima"]

[[references]]
title = "A model for the homotopy theory of homotopy theory"
author = "Charles Rezk"
url = "https://arxiv.org/pdf/math/9811037"
lang = "en"
locators = [
  { page = 14, locator = "§ 6 · Theorem 6.2 and Proposition 6.4" },
  { page = 16, locator = "§ 7 · Proposition 7.6" },
  { page = 17, locator = "§ 7 · Theorem 7.7" },
]

[[references]]
title = "Stable Homotopy Theory and Higher Algebra"
author = "Animarium"
url = "https://animarium.org/stable-homotopy-higher-algebra/section/complete-segal-animae/segal-animae-and-univalence/index.html"
lang = "en"
locators = [
  { locator = "§ 25.1 · Definitions 25.1.1–2 and 25.1.4–5, Example 25.1.6" },
]

[[references]]
title = "Stable Homotopy Theory and Higher Algebra"
author = "Animarium"
url = "https://animarium.org/stable-homotopy-higher-algebra/section/complete-segal-animae/associated-categories-and-univalent-completion/index.html"
lang = "en"
locators = [
  { locator = "§ 25.2 · Theorem 25.2.5, Corollaries 25.2.6 and 25.2.8" },
]
+++

# 完备 Segal 生象

**完备 Segal 生象**是一种描述范畴的方式，它试图使用[[simplicial-anima|单纯生象]]来描述范畴结构。

我们先看经典范畴 $\mathcal C$ 的[[nerve-category|集合值脉]] $X_\bullet$。它的 $n$ 维单形就是函子 $[n]\to\mathcal C$，其中 $[n]$ 是全序集 $0<\cdots<n$ 所对应的范畴。特别地，$X_0$ 是 $\mathcal C$ 的对象集，$X_1$ 是它的态射集。那么，态射的复合怎样体现在脉中？

给定可复合的态射 $f\colon x\to y$ 和 $g\colon y\to z$，就能唯一地把它们补成交换三角形。这个三角形是 $X_2$ 中的二维单形，第三条边正是复合 $g\circ f$。

![两个实线箭头分别表示从 x 到 y 的态射 f 和从 y 到 z 的态射 g。虚线箭头表示从 x 到 z 的复合 g ∘ f。](#fig-1)

记 $d_i$ 为删去顶点 $i$ 的面映射。把三角形限制到图中的两条实线上，$d_2$ 取出 $f$，$d_0$ 取出 $g$。由于每对可复合的态射都能唯一地补成交换三角形，限制映射
$$
\sigma_2=(d_2,d_0)\colon X_2\longrightarrow X_1\times_{X_0}X_1
$$
是双射。

这里取纤维积，是因为 $f$ 的终点要与 $g$ 的起点相同。用 $d_0$ 取终点，用 $d_1$ 取起点，就有
$$
X_1\times_{X_0}X_1=\{(f,g)\mid d_0 f=d_1 g\}.
$$
换句话说，$(d_0 f,d_1 g)$ 要落在 $X_0\times X_0$ 的对角线上。把这条对角线的原像写成[[pullback-category|拉回]]，就得到下图。

![沿取终点和起点的映射 d₀ × d₁ 拉回对角映射 Δ。左上角是 X₁ 在 X₀ 上的纤维积，q 把其中的点送到态射对 (f,g)。](#fig-2)

现在设 $X_\bullet$ 是单纯生象，在 $\mathsf{An}$ 中作同样的拉回。先固定任意两个态射 $f,g\in X_1$。要在图的左上角给出位于 $(f,g)$ 上方的点，还需指定什么？

由拉回的泛性质，$q$ 在 $(f,g)$ 处的纤维等价于对角映射 $\Delta$ 在 $(d_0 f,d_1 g)$ 处的纤维。后者正是从 $d_0 f$ 到 $d_1 g$ 的路径生象，因而
$$
\operatorname{fib}_{(f,g)}(q)\simeq\operatorname{Map}_{X_0}(d_0 f,d_1 g).
$$
也就是说，还需选定 $X_0$ 中从 $f$ 的终点到 $g$ 的起点的路径 $\gamma$。这样的路径未必存在。

选定 $\gamma$ 后，就得到纤维积中的点 $(f,g,\gamma)$。现在固定这个点，考察 $\sigma_2$ 在这里的纤维。这个纤维描述了把 $(f,g,\gamma)$ 补成三角形的所有方法。每种补法都要给出三角形 $\tau$ 以及 $\sigma_2(\tau)$ 与 $(f,g,\gamma)$ 的认同。长边 $d_1\tau$ 随之确定。

在经典范畴的集合值脉中，补法是唯一的。换成生象后，我们要求补法在同伦意义下唯一，也就是说，$\sigma_2$ 的这个纤维应当可缩。一般地，给定 $n$ 个态射和衔接相邻态射的路径，所有把它们补成 $n$ 维单形的方法也应构成可缩的生象。对每个 $n\ge 2$ 都作这一要求，就是 **Segal 条件**。

刚才我们用 $X_0$ 中的路径衔接相邻的态射。在 Segal 条件下，路径本身还给出等价态射。给定从 $x$ 到 $y$ 的路径，固定恒等态射 $\mathrm{id}_x$ 的起点，让终点沿这条路径移到 $y$，就得到态射 $x\to y$。由于路径的拼接对应于态射的复合，反向路径给出的态射 $y\to x$ 就是它的同伦逆。

反过来，对象间的等价都来自路径吗？考虑只有两个对象 $a,b$ 的群胚 $J$。对任意 $x,y\in\{a,b\}$，从 $x$ 到 $y$ 恰有一个态射。取 $J$ 的集合值脉 $X_\bullet$，把各层看成静止生象，就得到满足 Segal 条件的单纯生象。从 $a$ 到 $b$ 的同构是 $X_1$ 中的点，$X_0=\{a,b\}$ 中却没有从 $a$ 到 $b$ 的路径。

要让 $X_0$ 描述范畴的[[core|群胚核]]，仅有 Segal 条件还不够。对任意对象 $x,y$，从 $x$ 到 $y$ 的路径和等价态射各自构成生象。**Rezk 完备条件**要求从路径到等价态射的自然映射是这两个生象之间的等价。特别地，当 $x=y$ 时，以 $x$ 为基点的环路就对应于 $x$ 的自同构。

## 定义

::: definition [Segal 条件] {#def-segal}
设 $X_\bullet\colon\mathbb{\Delta}^{\mathrm{op}}\to\mathsf{An}$ 是单纯生象。称 $X_0$ 的点为对象，称 $X_1$ 的点为态射。态射 $f$ 的起点是 $d_1 f$，终点是 $d_0 f$。

把 $n$ 维单形限制到相邻顶点之间的 $n$ 条边上，得到映射
$$
\sigma_n\colon X_n\longrightarrow\underbrace{X_1\times_{X_0}\cdots\times_{X_0}X_1}_{n}.
$$
纤维积在 $\mathsf{An}$ 中取。对相邻的两个因子，前一个用终点映射 $d_0$，后一个用起点映射 $d_1$。

若对每个 $n\ge 2$，$\sigma_n$ 都是等价，就称 $X_\bullet$ 满足 **Segal 条件**，也称 $X_\bullet$ 为 **Segal 生象**。
:::

在 Segal 生象 $X_\bullet$ 中，态射的复合由下面两个映射给出
$$
X_1\times_{X_0}X_1
\xleftarrow{\;\sigma_2\;} X_2
\xrightarrow{\;d_1\;}X_1.
$$
先取等价 $\sigma_2$ 的逆，把两条相邻的边连同衔接它们的路径补成三角形，再用 $d_1$ 取出从顶点 $0$ 到顶点 $2$ 的长边。复合三个态射时，两种加括号的方式都给出同一四面体中从顶点 $0$ 到顶点 $3$ 的边，因此两种复合同伦。

要说明哪些态射是等价，先固定起点 $x$ 和终点 $y$。从 $x$ 到 $y$ 的映射生象是
$$
\operatorname{Map}_X(x,y)=\operatorname{fib}_{(x,y)}(d_1,d_0).
$$
在同伦范畴 $\mathrm hX$ 中，对象仍是 $X_0$ 的点，从 $x$ 到 $y$ 的态射集是 $\pi_0\operatorname{Map}_X(x,y)$。

::: definition [Rezk 完备条件] {#def-rezk}
设 $X_\bullet$ 是 Segal 生象。若态射 $f$ 在同伦范畴 $\mathrm hX$ 中的像可逆，就称 $f$ 为**等价**。记 $X_1$ 中由等价态射组成的子生象为 $X_{\mathrm{eq}}$。退化映射 $s_0$ 把对象送到它的恒等态射，因而给出映射
$$
s_0\colon X_0\longrightarrow X_{\mathrm{eq}}.
$$
若 $s_0$ 是等价，就称 $X_\bullet$ 满足 **Rezk 完备条件**。此时也称 $X_\bullet$ 为**完备 Segal 生象**或**单值 Segal 生象**。
:::

## 等价刻画

为什么只用恒等态射就能表述完备条件？设 $X_\bullet$ 是 Segal 生象，记 $p=(d_1,d_0)\colon X_{\mathrm{eq}}\to X_0\times X_0$。恒等态射 $\mathrm{id}_x$ 的两个端点都是 $x$，因而 $p\circ s_0$ 就是对角映射 $\Delta$。

![s₀ 把对象 x 送到它的恒等态射，p 再取出两个端点 x 和 x。因此 p 与 s₀ 的复合是 X₀ 的对角映射。](#fig-3)

固定对象 $x,y$。在 $(x,y)$ 处，$\Delta$ 的纤维是从 $x$ 到 $y$ 的路径生象，$p$ 的纤维是从 $x$ 到 $y$ 的等价态射所成的生象。于是 $s_0$ 在这两个纤维之间诱导自然映射
$$
\operatorname{Map}_{X_0}(x,y)\longrightarrow\operatorname{Eq}_X(x,y).
$$

具体地说，从 $x$ 到 $y$ 的路径 $\gamma$ 在 $\Delta$ 的纤维中由 $(x,\mathrm{const}_x,\gamma)$ 表示。这里选取了点 $x$，从它到两个端点 $x,y$ 的路径分别取常路径和 $\gamma$。应用 $s_0$，就得到 $\mathrm{id}_x$ 连同这两条路径。固定起点，让终点沿 $\gamma$ 移到 $y$，就得到了引言中由路径确定的等价态射。

在 $\mathsf{An}$ 中，同一底上的映射是否为等价，可以逐个纤维检验。对底 $X_0\times X_0$ 上的映射 $s_0$ 应用这一判据可知，$X_\bullet$ 完备当且仅当对任意对象 $x,y$，上述比较映射都是等价。

## 例子

- **偏序集.** 把偏序集 $P$ 看作经典范畴。它的集合值脉满足 Segal 条件。如果从 $p$ 到 $q$ 的态射可逆，就有 $p\le q$ 且 $q\le p$，由反对称性得到 $p=q$。因此可逆的态射只有恒等态射，$s_0$ 是双射，这个脉已经完备。

- **群.** 即使只有一个对象，集合值脉也未必完备。把非平凡离散群 $G$ 看作单对象范畴 $\mathbf B G$。它的集合值脉在第 $n$ 层是 $X_n=G^n$。由于每个群元都可逆，完备条件中的映射是
$$
s_0\colon *\longrightarrow G,\qquad *\longmapsto e.
$$
它只选出单位元，因而这个脉不完备。对它作 Rezk 完备化后，第零层就成了分类生象 $BG$。这时在基点处取环路，就能找回原来的群 $G$。

![分类生象 BG 的对角映射在一对基点处的纤维等价于群 G。](#fig-4 "preview")
*把两个端点都固定在基点，就得到环路生象 $\Omega_*BG$。*

## 性质

**范畴的脉.** 设 $\mathcal C$ 是小范畴。它的脉 $N(\mathcal C)$ 在第 $n$ 层取函子范畴的群胚核
$$
N(\mathcal C)_n=\operatorname{Fun}([n],\mathcal C)^\simeq.
$$
当 $\mathcal C$ 是经典范畴时，集合值脉 $N^{\mathrm{set}}(\mathcal C)$ 在这一层只取函子范畴的对象集，$N(\mathcal C)_n$ 还保留了函子之间的自然同构。特别地，$N(\mathcal C)_0=\mathcal C^\simeq$。

记小范畴所成的范畴为 $\mathsf{Cat}$。取脉给出 $\mathsf{Cat}$ 与完备 Segal 生象所成的范畴之间的等价。完备 Segal 生象之间的映射逐层都是等价，当且仅当相应的函子全忠实且本质满。这里全忠实的意思是，任取两个对象，函子在相应的映射生象之间都诱导等价。

**完备化.** 完备 Segal 生象到 Segal 生象的包含函子有左伴随，称为 **Rezk 完备化**。记 Segal 生象 $X$ 的完备化为 $\widehat X$。对任意完备 Segal 生象 $Y$，沿 $X\to\widehat X$ 预复合给出等价
$$
\operatorname{Map}(\widehat X,Y)\xrightarrow{\sim}\operatorname{Map}(X,Y).
$$

当 $\mathcal C$ 是经典范畴时，每一层都有从函子范畴的对象集到其群胚核的自然映射。它们合起来给出集合值脉的完备化
$$
N^{\mathrm{set}}(\mathcal C)\longrightarrow N(\mathcal C).
$$
再看前面的群胚 $J$。对象 $a$ 与 $b$ 同构，且各自的自同构群都平凡，所以 $J$ 等价于终范畴。经过完备化，第零层从静止生象 $\{a,b\}$ 变成可缩的群胚核 $J^\simeq$。此时从 $a$ 到 $b$ 的路径生象可缩，正好对应于 $J$ 中唯一的同构 $a\to b$。

从任意单纯生象出发，也可以同时施加 Segal 条件和 Rezk 完备条件。为此，在单纯生象所成的范畴中对下列两类映射作局部化
$$
\begin{aligned} I[n]&\hookrightarrow\Delta^n \quad(n\ge 2),\\ N^{\mathrm{set}}(J)&\longrightarrow *.\end{aligned}
$$
这里 $I[n]$ 是标准单形 $\Delta^n$ 中由相邻顶点之间的边生成的单纯子集。沿第一类映射预复合，就得到 Segal 映射 $\sigma_n$。若 $X$ 已满足 Segal 条件，在 $J$ 中的同构 $a\to b$ 处求值便给出等价
$$
\operatorname{Map}(N^{\mathrm{set}}(J),X)\simeq X_{\mathrm{eq}}.
$$
在此等价下，沿第二个映射预复合就得到 $s_0\colon X_0\to X_{\mathrm{eq}}$。因此，完备 Segal 生象恰好是对这两类映射都局部的单纯生象，它们组成单纯生象范畴的满子范畴。

## 关联

设 $X_\bullet=N(\mathcal C)$。取第零层与取[[geometric-realization-simplicial|几何实现]]分别得到
$$
X_0\simeq\mathcal C^\simeq,\qquad |X_\bullet|\simeq|\mathcal C|.
$$
第零层只保留 $\mathcal C$ 中的等价，几何实现还把其余态射形式地求逆。

## 补充

### 把群 $G$ 看作单对象范畴。将它的集合值脉完备化后，怎样从第零层找回 $G$？

设 $G$ 是离散群，$\mathbf B G$ 是相应的单对象范畴。它的集合值脉经完备化得到 $Y_\bullet=N(\mathbf B G)$。第零层 $Y_0$ 是分类生象 $BG$，第一层 $Y_1$ 是函子范畴 $\operatorname{Fun}([1],\mathbf B G)$ 的群胚核。这个函子范畴的对象就是群元 $g$。从 $g$ 到 $g'$ 的自然同构由一对群元 $(h_0,h_1)$ 给出，它们使下图交换。

![方块的上下两边分别表示 g 和 g′，左右两边分别表示 h₀ 和 h₁。方块交换意味着 h₁g = g′h₀。](#fig-5)

取 $g=e$，$h_0=e$，$h_1=g'$，就得到从单位元 $e$ 到任意群元 $g'$ 的同构。再来看 $e$ 的自同构。当 $g=g'=e$ 时，方块的交换条件就变成 $h_1=h_0$，所以 $e$ 的自同构群正是由所有 $(h,h)$ 组成的对角子群。退化映射 $s_0$ 把唯一的对象送到 $e$，把它的自同构 $h$ 送到 $(h,h)$，因而给出等价 $s_0\colon BG\xrightarrow{\sim}Y_1$。

更一般地，$[n]$ 的几何实现可缩，而 $\mathbf B G$ 是群胚，所以取常值函子给出等价
$$
BG\xrightarrow{\sim}\operatorname{Fun}([n],\mathbf B G)^\simeq.
$$
当 $n=1$ 时，在任一端点求值，都会把常值函子送回原来的对象，把自然同构 $(h,h)$ 送回 $h$。所以两个端点映射各自对应于 $BG$ 上的恒等映射。把它们合在一起，$(d_1,d_0)$ 就对应于对角映射 $\Delta\colon BG\to BG\times BG$。

现在把两个端点都固定在基点 $*$。在 $(d_1,d_0)$ 的纤维中，除了给出态射，还要分别指定两个端点到基点的同构。沿这两个同构把态射的两端移到基点后，端点处指定的同构就都成了恒等态射。此时，保持这两项认同的交换方块须满足 $h_0=h_1=e$，从而 $g=g'$。所以这个纤维等价于静止生象 $G$。另一方面，$\Delta$ 在同一点处的纤维是以 $*$ 为基点的环路生象。于是
$$
\operatorname{fib}_{(*,*)}(\Delta)\simeq\Omega_*BG\simeq G.
$$

环路的拼接与态射的复合次序一致。先走 $g$ 对应的环路，再走 $h$ 对应的环路，所得的环路对应于 $h\circ g=hg$。

# complete Segal anima

A **complete Segal anima** is a way of describing a category in terms of a [[simplicial-anima|simplicial anima]].

Consider the [[nerve-category|set-valued nerve]] $X_\bullet$ of an ordinary category $\mathcal C$. An $n$-simplex is a functor $[n]\to\mathcal C$, where $[n]$ is the ordered set $0<\cdots<n$ regarded as a category. In particular, $X_0$ is the set of objects of $\mathcal C$ and $X_1$ is its set of morphisms. How does the nerve record composition?

Two composable morphisms $f\colon x\to y$ and $g\colon y\to z$ extend uniquely to a commutative triangle, that is, to an element of $X_2$. Its third edge is the composite $g\circ f$.

![The solid arrows represent the morphisms f from x to y and g from y to z. The dashed arrow represents their composite g ∘ f from x to z.](#fig-1)

Write $d_i$ for the face map that deletes vertex $i$. Restricting the triangle to its two solid edges recovers $f$ via $d_2$ and $g$ via $d_0$. Since every composable pair extends uniquely to a commutative triangle, the restriction map
$$
\sigma_2=(d_2,d_0)\colon X_2\longrightarrow X_1\times_{X_0}X_1
$$
is a bijection.

The fiber product records the condition that the target of $f$ must be the source of $g$. Writing $d_0$ for the target map and $d_1$ for the source map, we have
$$
X_1\times_{X_0}X_1=\{(f,g)\mid d_0 f=d_1 g\}.
$$
In other words, $(d_0f,d_1g)$ must lie on the diagonal in $X_0\times X_0$. We can express the inverse image of the diagonal as a [[pullback-category|pullback]].

![Pulling back the diagonal along d₀ × d₁ gives the fiber product in the upper left. The map q remembers the pair of morphisms (f,g).](#fig-2)

Now let $X_\bullet$ be a simplicial anima and form the same pullback in $\mathsf{An}$. First fix any pair of morphisms $f,g\in X_1$. What else do we need to specify a point in the upper left corner over $(f,g)$?

Since the square is a pullback, the fiber of $q$ over $(f,g)$ is equivalent to the fiber of the diagonal $\Delta$ over $(d_0 f,d_1 g)$. The latter is the anima of paths from $d_0 f$ to $d_1 g$, so
$$
\operatorname{fib}_{(f,g)}(q)\simeq\operatorname{Map}_{X_0}(d_0 f,d_1 g).
$$
We must therefore choose a path $\gamma$ in $X_0$ from the target of $f$ to the source of $g$. Such a path need not exist.

Once we choose $\gamma$, we have a point $(f,g,\gamma)$ of the fiber product. Over this fixed point, the fiber of $\sigma_2$ is the anima of all ways to extend $(f,g,\gamma)$ to a triangle. An extension consists of a triangle $\tau$ together with an identification of $\sigma_2(\tau)$ with $(f,g,\gamma)$. The triangle determines the long edge $d_1\tau$.

In the set-valued nerve of an ordinary category, the extension is unique. For animae, we ask for uniqueness up to coherent homotopy, meaning that this fiber of $\sigma_2$ is contractible. More generally, fix a string of $n$ morphisms together with paths joining consecutive endpoints. The **Segal condition** requires the anima of extensions to an $n$-simplex to be contractible for every such string and every $n\ge 2$.

We used paths in $X_0$ to join consecutive morphisms. Under the Segal condition, each path also determines an equivalence. Given a path from $x$ to $y$, keep the source of $\mathrm{id}_x$ fixed and transport its target along the path. This gives a morphism $x\to y$. Reversing the path gives a homotopy inverse, since concatenation of paths corresponds to composition of morphisms.

Does every equivalence arise from a path? Consider the groupoid $J$ with two objects $a,b$ and exactly one morphism between each ordered pair of objects. Its set-valued nerve $X_\bullet$ satisfies the Segal condition when we regard each level as a discrete anima. The isomorphism from $a$ to $b$ is a point of $X_1$, yet no path joins $a$ to $b$ in $X_0=\{a,b\}$.

The Segal condition alone therefore does not ensure that $X_0$ describes the [[core|core]] of the category. Fix objects $x,y$. The construction above sends paths from $x$ to $y$ to equivalences from $x$ to $y$. **Rezk completeness** requires the resulting map of animae to be an equivalence for every pair $x,y$. In particular, taking $x=y$ identifies loops at $x$ with automorphisms of $x$.

## Definition

::: definition [Segal condition] {#def-segal}
Let $X_\bullet\colon\mathbb{\Delta}^{\mathrm{op}}\to\mathsf{An}$ be a simplicial anima. We call the points of $X_0$ objects and those of $X_1$ morphisms. A morphism $f$ has source $d_1 f$ and target $d_0 f$.

Restricting an $n$-simplex to the $n$ edges joining consecutive vertices gives a map
$$
\sigma_n\colon X_n\longrightarrow\underbrace{X_1\times_{X_0}\cdots\times_{X_0}X_1}_{n}.
$$
We take each fiber product in $\mathsf{An}$ using the target map $d_0$ on one factor and the source map $d_1$ on the next.

If $\sigma_n$ is an equivalence for every $n\ge 2$, we say that $X_\bullet$ satisfies the **Segal condition** and call it a **Segal anima**.
:::

In a Segal anima $X_\bullet$, the following maps determine composition
$$
X_1\times_{X_0}X_1
\xleftarrow{\;\sigma_2\;} X_2
\xrightarrow{\;d_1\;}X_1.
$$
First use an inverse of $\sigma_2$ to extend the two edges and the path joining them to a triangle. Then use $d_1$ to select the long edge from vertex $0$ to vertex $2$. For three composable morphisms, both ways of parenthesizing the composite give the edge from vertex $0$ to vertex $3$ of the same tetrahedron. The two composites are therefore homotopic.

To describe which morphisms are equivalences, first fix a source $x$ and a target $y$. The mapping anima from $x$ to $y$ is
$$
\operatorname{Map}_X(x,y)=\operatorname{fib}_{(x,y)}(d_1,d_0).
$$
The homotopy category $\mathrm hX$ has the points of $X_0$ as objects and $\pi_0\operatorname{Map}_X(x,y)$ as the set of morphisms from $x$ to $y$.

::: definition [Rezk completeness] {#def-rezk}
Let $X_\bullet$ be a Segal anima. A morphism is an **equivalence** if its image in the homotopy category $\mathrm hX$ is invertible. Write $X_{\mathrm{eq}}\subseteq X_1$ for the subanima of equivalences. The degeneracy map sends each object to its identity morphism, giving a map
$$
s_0\colon X_0\longrightarrow X_{\mathrm{eq}}.
$$
If $s_0$ is an equivalence, we say that $X_\bullet$ satisfies the **Rezk completeness condition** and call it a **complete Segal anima** or a **univalent Segal anima**.
:::

## Equivalent characterizations

Why do identities suffice to express completeness? For a Segal anima $X_\bullet$, let $p=(d_1,d_0)\colon X_{\mathrm{eq}}\to X_0\times X_0$. Both endpoints of $\mathrm{id}_x$ are $x$, so $p\circ s_0$ is the diagonal $\Delta$.

![The map s₀ sends x to its identity morphism, and p takes that morphism to the pair (x, x). Thus p composed with s₀ is the diagonal of X₀.](#fig-3)

Fix two objects $x,y$. The fiber of $\Delta$ at $(x,y)$ is the anima of paths from $x$ to $y$. The fiber of $p$ at the same point is the anima of equivalences from $x$ to $y$. Thus $s_0$ induces a natural map between these fibers
$$
\operatorname{Map}_{X_0}(x,y)\longrightarrow\operatorname{Eq}_X(x,y).
$$

A path $\gamma$ from $x$ to $y$ is represented in the fiber of $\Delta$ by $(x,\mathrm{const}_x,\gamma)$. We have chosen the point $x$ and paths from it to the two endpoints, namely the constant path at $x$ and $\gamma$. Applying $s_0$ gives $\mathrm{id}_x$ with these same endpoint identifications. Keeping the source fixed and transporting the target along $\gamma$ recovers the construction in the introduction.

A map of animae over a common base is an equivalence if and only if it induces an equivalence on every fiber. Applying this criterion to $s_0$ over $X_0\times X_0$ shows that $X_\bullet$ is complete precisely when the comparison map is an equivalence for every pair of objects $x,y$.

## Examples

- **A poset.** Regard a poset $P$ as an ordinary category. Its set-valued nerve satisfies the Segal condition. If a morphism from $p$ to $q$ is invertible, then $p\le q$ and $q\le p$, so $p=q$ by antisymmetry. Only identities are invertible. Hence $s_0$ is a bijection and the nerve is already complete.

- **A group.** Even a category with just one object can have a set-valued nerve that fails to be complete. Regard a nontrivial discrete group $G$ as a one-object category $\mathbf B G$. Its set-valued nerve has $X_n=G^n$. Every group element is invertible, so the map in the completeness condition is
$$
s_0\colon *\longrightarrow G,\qquad *\longmapsto e.
$$
It picks out only the identity element, so the nerve is not complete. Its Rezk completion has the classifying anima $BG$ in degree zero. Taking loops at the base point recovers the group $G$.

![The fiber of the diagonal of the classifying anima BG at the pair of base points is equivalent to G.](#fig-4 "preview")
*Fixing both endpoints at the base point gives the loop anima $\Omega_*BG$.*

## Properties

**The nerve of a category.** For a small $\infty$-category $\mathcal C$, the nerve $N(\mathcal C)$ takes the core of the functor category in each degree
$$
N(\mathcal C)_n=\operatorname{Fun}([n],\mathcal C)^\simeq.
$$
When $\mathcal C$ is an ordinary category, its set-valued nerve $N^{\mathrm{set}}(\mathcal C)$ records only the objects of the functor category in each degree. The anima $N(\mathcal C)_n$ also retains the natural isomorphisms between functors. In particular, $N(\mathcal C)_0=\mathcal C^\simeq$.

Let $\mathsf{Cat}$ denote the category of small $\infty$-categories. The nerve defines an equivalence between $\mathsf{Cat}$ and the category of complete Segal animae. A map between two complete Segal animae is a levelwise equivalence if and only if the corresponding functor is fully faithful and essentially surjective. Here full faithfulness means that the functor induces an equivalence of mapping animae for each pair of objects.

**Completion.** The inclusion of complete Segal animae into Segal animae has a left adjoint called **Rezk completion**. Write $\widehat X$ for the completion of a Segal anima $X$. For every complete Segal anima $Y$, precomposition with $X\to\widehat X$ induces an equivalence
$$
\operatorname{Map}(\widehat X,Y)\xrightarrow{\sim}\operatorname{Map}(X,Y).
$$

For an ordinary category $\mathcal C$, each functor category $\operatorname{Fun}([n],\mathcal C)$ has a natural map from its set of objects to its core. Together these maps give a map of simplicial animae
$$
N^{\mathrm{set}}(\mathcal C)\longrightarrow N(\mathcal C).
$$
This map exhibits $N(\mathcal C)$ as the Rezk completion of $N^{\mathrm{set}}(\mathcal C)$. Consider again the groupoid $J$. Its two objects $a,b$ are isomorphic and have trivial automorphism groups, so $J$ is equivalent to the terminal category. Completion replaces the discrete pair $\{a,b\}$ in degree zero with the contractible anima $J^\simeq$. The anima of paths from $a$ to $b$ is now contractible, reflecting the fact that $J$ has exactly one isomorphism from $a$ to $b$.

We can also impose the Segal condition and Rezk completeness simultaneously by localizing the category of simplicial animae at the following maps
$$
\begin{aligned} I[n]&\hookrightarrow\Delta^n \quad(n\ge 2),\\ N^{\mathrm{set}}(J)&\longrightarrow *.\end{aligned}
$$
Here $I[n]$ is the simplicial subset of $\Delta^n$ generated by the edges joining consecutive vertices. Precomposition with the first family gives the Segal maps $\sigma_n$. For a Segal anima $X$, evaluation at the isomorphism $a\to b$ gives an equivalence
$$
\operatorname{Map}(N^{\mathrm{set}}(J),X)\simeq X_{\mathrm{eq}}.
$$
Under this identification, precomposition with the second map gives $s_0\colon X_0\to X_{\mathrm{eq}}$. The complete Segal animae thus form the full subcategory of simplicial animae that are local with respect to both families of maps.

## Connections

For $X_\bullet=N(\mathcal C)$, taking degree zero and taking the [[geometric-realization-simplicial|geometric realization]] give
$$
X_0\simeq\mathcal C^\simeq,\qquad |X_\bullet|\simeq|\mathcal C|.
$$
Degree zero retains only the equivalences in $\mathcal C$. The geometric realization formally inverts all remaining morphisms.

## Supplements

### How do we recover a group $G$ from degree zero after completing the set-valued nerve of its one-object category?

Let $\mathbf B G$ be the one-object category associated to a discrete group $G$. Completing its set-valued nerve gives $Y_\bullet=N(\mathbf B G)$. Then $Y_0$ is the classifying anima $BG$, and $Y_1$ is the core of $\operatorname{Fun}([1],\mathbf B G)$. The objects of this functor category are the elements of $G$. A natural isomorphism from $g$ to $g'$ is a pair of group elements $(h_0,h_1)$ making the following square commute.

![The top and bottom morphisms are g and g′, and the left and right morphisms are h₀ and h₁. The square commutes when h₁g = g′h₀.](#fig-5)

Setting $g=e$, $h_0=e$ and $h_1=g'$ gives an isomorphism from the identity element $e$ to any group element $g'$. Now consider the automorphisms of $e$. When $g=g'=e$, the square commutes precisely when $h_1=h_0$, so the automorphism group of $e$ is the diagonal subgroup consisting of all pairs $(h,h)$. The degeneracy map $s_0$ sends the unique object to $e$ and each automorphism $h$ of that object to $(h,h)$. It therefore gives an equivalence $s_0\colon BG\xrightarrow{\sim}Y_1$.

More generally, since $[n]$ has contractible geometric realization and $\mathbf B G$ is a groupoid, the constant functor construction gives an equivalence
$$
BG\xrightarrow{\sim}\operatorname{Fun}([n],\mathbf B G)^\simeq.
$$
For $n=1$, evaluation at either endpoint recovers the original object from the constant functor and sends the natural isomorphism $(h,h)$ back to $h$. Thus each endpoint map corresponds to the identity on $BG$. Together they give the map $(d_1,d_0)$, which corresponds to the diagonal $\Delta\colon BG\to BG\times BG$.

Now fix both endpoints at the base point $*$. A point of the fiber of $(d_1,d_0)$ over $(*,*)$ consists of a morphism and a chosen isomorphism from each endpoint to the base point. Transporting the morphism along these isomorphisms gives a representative in which both endpoint identifications are identities. A commutative square preserving these identifications must have $h_0=h_1=e$, so $g=g'$. The fiber is therefore equivalent to the discrete anima $G$. The fiber of $\Delta$ at the same point is the anima of loops based at $*$. Thus
$$
\operatorname{fib}_{(*,*)}(\Delta)\simeq\Omega_*BG\simeq G.
$$

We use the order of composition in $\mathbf B G$. Following the loop for $g$ and then the loop for $h$ gives the loop for $h\circ g=hg$.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=2.5em, row sep=2.45em]
& y \arrow[dr, "g"] & \\
x \arrow[ur, "f"] \arrow[rr, "g\circ f"', dashed] & & z
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[column sep=2.6em, row sep=2.55em]
X_1\times_{X_0}X_1 \arrow[r,"q"] \arrow[d] \arrow[dr, phantom, "\lrcorner", very near start] & X_1\times X_1 \arrow[d,"{d_0\times d_1}"] \\
X_0 \arrow[r,"\Delta"'] & X_0\times X_0
\end{tikzcd}
```

```tikz fig-3
\begin{tikzcd}[column sep=2.9em, row sep=2.6em]
X_0 \arrow[rr, "s_0"] \arrow[dr, "\Delta"'] & & X_{\mathrm{eq}} \arrow[dl, "{p=(d_1,d_0)}"] \\
& X_0 \times X_0 &
\end{tikzcd}
```

```tikz fig-4
\begin{tikzcd}[column sep=2.8em, row sep=2.4em]
G \simeq \Omega_* BG \arrow[r] \arrow[d] \arrow[dr, phantom, "\lrcorner", very near start] & BG \arrow[d, "\Delta"] \\
* \arrow[r, "{(*,*)}"'] & BG \times BG
\end{tikzcd}
```

```tikz fig-5
\begin{tikzcd}[column sep=3.5em, row sep=2.5em]
* \arrow[r, "g"] \arrow[d,"h_0"'] & * \arrow[d,"h_1"] \\
* \arrow[r, "g'"'] & *
\end{tikzcd}
```
