+++
order = 26
catalog_order = 32
related = ["segal-condition", "simplicial-anima", "core", "nerve-category", "category"]
glossary = ["I:complete Segal anima"]

[[references]]
title = "A model for the homotopy theory of homotopy theory"
author = "Charles Rezk"
url = "https://arxiv.org/pdf/math/9811037"
lang = "en"
locators = [
  { page = 14, locator = "§ 6 · Proposition 6.4" },
  { page = 16, locator = "§ 7 · Proposition 7.6" },
  { page = 17, locator = "§ 7 · Theorem 7.7" },
]

[[references]]
title = "Stable Homotopy Theory and Higher Algebra"
author = "Animarium"
url = "https://animarium.org/stable-homotopy-higher-algebra/section/complete-segal-animae/segal-animae-and-univalence/index.html"
lang = "en"
locators = [
  { locator = "§ 25.1 · Segal animae and univalence" },
]

[[references]]
title = "Stable Homotopy Theory and Higher Algebra"
author = "Animarium"
url = "https://animarium.org/stable-homotopy-higher-algebra/section/complete-segal-animae/associated-categories-and-univalent-completion/index.html"
lang = "en"
locators = [
  { locator = "§ 25.2 · Associated categories and univalent completion" },
]
+++

# 完备 Segal 生象

**完备 Segal 生象**是一种描述范畴的方式，它试图使用[[simplicial-anima|单纯生象]]来描述范畴结构。

我们先看经典范畴 $\mathcal C$ 的[[nerve-category|集合值脉]] $X_\bullet$。它的 $n$ 维单形就是函子 $[n]\to\mathcal C$，其中 $[n]$ 是全序集 $0<\cdots<n$ 所对应的范畴。特别地，$X_0$ 是 $\mathcal C$ 的对象集，$X_1$ 是它的态射集。那么，态射的复合又是怎样体现在这个脉中的呢？

给定可复合的态射 $f\colon x\to y$ 和 $g\colon y\to z$，就能唯一地把它们补成交换三角形。这个三角形是 $X_2$ 中的二维单形，第三条边正是复合 $g\circ f$。

![两个实线箭头分别表示从 x 到 y 的态射 f 和从 y 到 z 的态射 g。虚线箭头表示从 x 到 z 的复合 g ∘ f。](#fig-1)

图中 $f$ 的终点和 $g$ 的起点都是 $y$。若用 $d_0$ 取终点，用 $d_1$ 取起点，那么可复合的态射对就组成集合
$$
X_1\times_{X_0}X_1=\{(f,g)\mid d_0 f=d_1 g\}.
$$

只取交换三角形中实线所示的两条边，得到映射
$$
\sigma_2=(d_2,d_0)\colon X_2\longrightarrow X_1\times_{X_0}X_1.
$$
每对可复合的态射都能唯一地补成交换三角形，正是说 $\sigma_2$ 是双射。

为了把这个描述推广到单纯生象，我们先把右边的集合写成[[pullback-category|拉回]]。等式 $d_0 f=d_1 g$ 恰好是说，$(d_0 f,d_1 g)$ 落在 $X_0\times X_0$ 的对角线上。因此 $X_1\times_{X_0}X_1$ 就是这条对角线在 $d_0\times d_1$ 下的原像。

![沿取终点和起点的映射 d₀ × d₁ 拉回对角映射 Δ。左上角是 X₁ 在 X₀ 上的纤维积，q 把其中的点送到态射对 (f,g)。](#fig-2)

现在设 $X_\bullet$ 是单纯生象，在 $\mathsf{An}$ 中作同样的拉回。固定态射 $f,g$，图中 $q$ 在 $(f,g)$ 处的纤维就等价于对角映射 $\Delta$ 在 $(d_0 f,d_1 g)$ 处的纤维，因而
$$
\operatorname{fib}_{(f,g)}(q)\simeq\operatorname{Map}_{X_0}(d_0 f,d_1 g).
$$
也就是说，$X_1\times_{X_0}X_1$ 中的点可以写成 $(f,g,\gamma)$，其中路径 $\gamma$ 在 $X_0$ 中把 $f$ 的终点与 $g$ 的起点连起来。

固定 $f,g$ 和这条路径以后，我们仍希望能在同伦意义下唯一地补成三角形，也就是要求 $\sigma_2$ 在 $(f,g,\gamma)$ 处的纤维可缩。更一般地，给定 $n$ 个态射和衔接相邻态射的路径，把它们补成 $n$ 维单形的所有方法也应构成可缩生象。对每个 $n\ge 2$ 都作此要求，就得到 **Segal 条件**。

在 Segal 条件下，$X_0$ 中的每条路径都给出对象之间的等价。给定一条从 $x$ 到 $y$ 的路径，我们固定恒等态射 $\mathrm{id}_x$ 的起点，让终点沿这条路径移到 $y$，就得到态射 $x\to y$。路径的拼接对应于态射的复合，因而从 $\mathrm{id}_y$ 出发，沿反向路径便得到这个态射的同伦逆。

不过，等价未必都来自路径。考虑只有两个对象 $a,b$ 的群胚 $J$。对任意 $x,y\in\{a,b\}$，从 $x$ 到 $y$ 恰有一个态射。取 $J$ 的集合值脉 $X_\bullet$，把各层看成静止生象，就得到满足 Segal 条件的单纯生象。从 $a$ 到 $b$ 的同构是 $X_1$ 中的点，$X_0=\{a,b\}$ 中却没有从 $a$ 到 $b$ 的路径。

我们希望 $X_0$ 能描述范畴的[[core|群胚核]]。对任意对象 $x,y$，从 $x$ 到 $y$ 的路径和等价态射各自构成生象。**Rezk 完备条件**要求上述构造在这两个生象之间给出自然等价。特别地，取 $x=y$，以 $x$ 为基点的环路就对应于 $x$ 的自同构。

## 定义

设 $X_\bullet\colon\mathbb{\Delta}^{\mathrm{op}}\to\mathsf{An}$ 是单纯生象。称 $X_0$ 的点为对象，称 $X_1$ 的点为态射。态射 $f$ 的起点是 $d_1 f$，终点是 $d_0 f$。

**Segal 条件.** 把 $n$ 维单形限制到相邻顶点之间的 $n$ 条边上，得到映射
$$
\sigma_n\colon X_n\longrightarrow\underbrace{X_1\times_{X_0}\cdots\times_{X_0}X_1}_{n}.
$$
取纤维积时，相邻两个因子分别用终点映射 $d_0$ 和起点映射 $d_1$。由于纤维积在 $\mathsf{An}$ 中取，右边的点给出了 $n$ 个态射，也给出了衔接相邻态射的路径。

固定这些态射和路径，$\sigma_n$ 在相应点处的纤维正是所有补法构成的生象。若对每个 $n\ge 2$，$\sigma_n$ 都是等价，就称 $X_\bullet$ 为 **Segal 生象**。

**Rezk 完备条件.** 设 $X_\bullet$ 是 Segal 生象。固定起点 $x$ 和终点 $y$，就得到从 $x$ 到 $y$ 的映射生象
$$
\operatorname{Map}_X(x,y)=\operatorname{fib}_{(x,y)}(d_1,d_0).
$$

同伦范畴 $\mathrm hX$ 的对象仍是 $X_0$ 的点，从 $x$ 到 $y$ 的态射集是 $\pi_0\operatorname{Map}_X(x,y)$，复合由三角形给出。若态射 $f$ 在 $\mathrm hX$ 中的像可逆，就称 $f$ 为等价。这些等价所成的子生象 $X_{\mathrm{eq}}\subseteq X_1$ 是若干连通分支的并。

退化映射 $s_0$ 把每个对象映到它的恒等态射。若由此得到的映射
$$
s_0\colon X_0\longrightarrow X_{\mathrm{eq}}
$$
是等价，就称 $X_\bullet$ 为**完备 Segal 生象**，也称**单值 Segal 生象**。

## 等价刻画

为什么只用恒等态射就能表述完备条件？设 $X_\bullet$ 是 Segal 生象，记 $p=(d_1,d_0)\colon X_{\mathrm{eq}}\to X_0\times X_0$。恒等态射 $\mathrm{id}_x$ 的两个端点都是 $x$，因而 $p\circ s_0$ 就是对角映射 $\Delta$。

![s₀ 把对象 x 送到它的恒等态射，p 再取出两个端点 x 和 x。因此 p 与 s₀ 的复合是 X₀ 的对角映射。](#fig-3)

固定对象 $x,y$。在 $(x,y)$ 处取纤维，对角映射 $\Delta$ 给出从 $x$ 到 $y$ 的路径生象，$p$ 则给出从 $x$ 到 $y$ 的等价所成的生象。于是 $s_0$ 在这两个纤维之间诱导自然映射
$$
\operatorname{Map}_{X_0}(x,y)\longrightarrow\operatorname{Eq}_X(x,y).
$$

这正是引言中把路径送到等价态射的映射。在 $\mathsf{An}$ 中，可以逐个纤维检验同一底上的映射是否为等价。对 $s_0$ 来说，底是 $X_0\times X_0$，所以 $X_\bullet$ 完备，当且仅当对任意对象 $x,y$，上述比较映射都是等价。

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

记小范畴所成的范畴为 $\mathsf{Cat}$。取脉给出 $\mathsf{Cat}$ 与完备 Segal 生象所成的范畴之间的等价。完备 Segal 生象之间的映射逐层都是等价，当且仅当相应的函子全忠实且本质满。这里全忠实是指，对任意一对对象，函子在相应的映射生象之间诱导等价。

**完备化.** 完备 Segal 生象到 Segal 生象的包含函子有左伴随，称为 **Rezk 完备化**。记 Segal 生象 $X$ 的完备化为 $\widehat X$。对任意完备 Segal 生象 $Y$，沿 $X\to\widehat X$ 预复合给出等价
$$
\operatorname{Map}(\widehat X,Y)\xrightarrow{\sim}\operatorname{Map}(X,Y).
$$

当 $\mathcal C$ 是经典范畴时，每一层都有从函子范畴的对象集到其群胚核的自然映射。它们合起来给出集合值脉的完备化
$$
N^{\mathrm{set}}(\mathcal C)\longrightarrow N(\mathcal C).
$$
再看前面的群胚 $J$。对象 $a$ 与 $b$ 同构，且各自的自同构群都平凡，所以 $J$ 等价于终范畴。它的集合值脉经完备化后也就等价于一点。

更一般地，对单纯生象所成的范畴按下列两类映射作局部化，就得到完备 Segal 生象所成的范畴
$$
\begin{aligned} I[n]&\hookrightarrow\Delta^n \quad(n\ge 2),\\ N^{\mathrm{set}}(J)&\longrightarrow *.\end{aligned}
$$
这里 $I[n]$ 是标准单形 $\Delta^n$ 中由相邻顶点之间的边生成的单纯子集。这两类映射分别对应于 Segal 条件和 Rezk 完备条件。

## 关联

设 $X_\bullet=N(\mathcal C)$。取第零层与取[[geometric-realization-simplicial|几何实现]]分别得到
$$
X_0\simeq\mathcal C^\simeq,\qquad |X_\bullet|\simeq|\mathcal C|.
$$
第零层只保留 $\mathcal C$ 中的等价，几何实现还把其余态射形式地求逆。

## 补充

### 对单对象范畴 $\mathbf B G$ 的集合值脉作完备化后，怎样从第零层找回群 $G$？

设 $G$ 是离散群，$\mathbf B G$ 是相应的单对象范畴，记 $Y_\bullet=N(\mathbf B G)$。第零层 $Y_0$ 是分类生象 $BG$，第一层 $Y_1$ 是函子范畴 $\operatorname{Fun}([1],\mathbf B G)$ 的群胚核。这个函子范畴的对象就是群元 $g$。从 $g$ 到 $g'$ 的自然同构由一对群元 $(h_0,h_1)$ 给出，它们使下图交换。

![方块的上下两边分别表示 g 和 g′，左右两边分别表示 h₀ 和 h₁。方块交换意味着 h₁g = g′h₀。](#fig-5)

取 $g=e$，$h_0=e$，$h_1=g'$，就得到从单位元 $e$ 到任意群元 $g'$ 的同构。再来看 $e$ 的自同构。当 $g=g'=e$ 时，方块的交换条件就变成 $h_1=h_0$，所以 $e$ 的自同构群正是由所有 $(h,h)$ 组成的对角子群。退化映射 $s_0$ 把唯一的对象送到 $e$，把它的自同构 $h$ 送到 $(h,h)$，因而给出等价 $s_0\colon BG\xrightarrow{\sim}Y_1$。

更一般地，$[n]$ 的几何实现可缩，而 $\mathbf B G$ 是群胚，所以取常值函子给出等价
$$
BG\xrightarrow{\sim}\operatorname{Fun}([n],\mathbf B G)^\simeq.
$$
当 $n=1$ 时，在任一端点求值，都会把常值函子送回原来的对象，把自然同构 $(h,h)$ 送回 $h$。所以两个端点映射各自对应于 $BG$ 上的恒等映射。把它们合在一起，$(d_1,d_0)$ 就对应于对角映射 $\Delta\colon BG\to BG\times BG$。

现在把两个端点都固定在基点 $*$。从 $\mathbf B G$ 的唯一对象到它自身的态射正是 $G$ 的群元，所以 $(d_1,d_0)$ 在 $(*,*)$ 处的纤维是静止生象 $G$。另一方面，$\Delta$ 在同一点处的纤维是以 $*$ 为基点的环路生象。于是
$$
\operatorname{fib}_{(*,*)}(\Delta)\simeq\Omega_*BG\simeq G.
$$

# complete Segal anima

A **complete Segal anima** is a way of describing a category in terms of a [[simplicial-anima|simplicial anima]].

Consider the [[nerve-category|set-valued nerve]] $X_\bullet$ of an ordinary category $\mathcal C$. An $n$-simplex is a functor $[n]\to\mathcal C$, where $[n]$ is the ordered set $0<\cdots<n$ regarded as a category. In particular, $X_0$ is the set of objects of $\mathcal C$ and $X_1$ is its set of morphisms. How does the nerve record composition?

Two composable morphisms $f\colon x\to y$ and $g\colon y\to z$ extend uniquely to a commutative triangle, that is, to an element of $X_2$. Its third edge is the composite $g\circ f$.

![The solid arrows represent the morphisms f from x to y and g from y to z. The dashed arrow represents their composite g ∘ f from x to z.](#fig-1)

In the triangle, the target of $f$ and the source of $g$ are both $y$. Write $d_0$ for the target map and $d_1$ for the source map. The set of composable pairs is then
$$
X_1\times_{X_0}X_1=\{(f,g)\mid d_0 f=d_1 g\}.
$$

Restricting a commutative triangle to the two edges drawn as solid lines gives a map
$$
\sigma_2=(d_2,d_0)\colon X_2\longrightarrow X_1\times_{X_0}X_1.
$$
The fact that every composable pair extends uniquely to a commutative triangle means precisely that $\sigma_2$ is a bijection.

To extend this description to simplicial animae, first express the set on the right as a [[pullback-category|pullback]]. The equation $d_0 f=d_1 g$ says that $(d_0 f,d_1 g)$ lies on the diagonal in $X_0\times X_0$. Thus $X_1\times_{X_0}X_1$ is the inverse image of this diagonal under $d_0\times d_1$.

![Pulling back the diagonal along d₀ × d₁ gives the fiber product in the upper left. The map q remembers the pair of morphisms (f,g).](#fig-2)

Now let $X_\bullet$ be a simplicial anima and take the same pullback in $\mathsf{An}$. For fixed morphisms $f,g$, the fiber of $q$ at $(f,g)$ is equivalent to the fiber of the diagonal $\Delta$ at $(d_0 f,d_1 g)$, so
$$
\operatorname{fib}_{(f,g)}(q)\simeq\operatorname{Map}_{X_0}(d_0 f,d_1 g).
$$
Thus a point of $X_1\times_{X_0}X_1$ consists of $f,g$ together with a path $\gamma$ in $X_0$ from the target of $f$ to the source of $g$.

Given $f,g$ and the path $\gamma$, we still want the extension to a triangle to be unique up to coherent homotopy. This means that the fiber of $\sigma_2$ at $(f,g,\gamma)$ should be contractible. More generally, take $n$ morphisms and paths joining the target of each to the source of the next. For every $n\ge 2$, we impose the same requirement on extensions to an $n$-simplex. This is the **Segal condition**.

Under the Segal condition, every path in $X_0$ gives an equivalence between objects. Given a path from $x$ to $y$, keep the source of $\mathrm{id}_x$ fixed and transport its target along the path. This gives a morphism $x\to y$. Concatenating paths corresponds to composing morphisms, so starting with $\mathrm{id}_y$ and following the reverse path gives a homotopy inverse.

An equivalence need not arise from a path. Consider the groupoid $J$ with two objects $a,b$ and exactly one morphism between each ordered pair of objects. Its set-valued nerve $X_\bullet$ satisfies the Segal condition when we regard each level as a discrete anima. The isomorphism from $a$ to $b$ is a point of $X_1$, yet no path joins $a$ to $b$ in $X_0=\{a,b\}$.

We would like $X_0$ to describe the [[core|core]] of the category. For any objects $x,y$, the paths from $x$ to $y$ form an anima, as do the equivalences from $x$ to $y$. **Rezk completeness** requires that the construction above induce a natural equivalence between these two animae. In particular, taking $x=y$ identifies loops at $x$ with automorphisms of $x$.

## Definition

Let $X_\bullet\colon\mathbb{\Delta}^{\mathrm{op}}\to\mathsf{An}$ be a simplicial anima. We call the points of $X_0$ objects and those of $X_1$ morphisms. A morphism $f$ has source $d_1 f$ and target $d_0 f$.

1. **Segal condition.** Restricting an $n$-simplex to the $n$ edges joining consecutive vertices gives a map
$$
\sigma_n\colon X_n\longrightarrow\underbrace{X_1\times_{X_0}\cdots\times_{X_0}X_1}_{n}.
$$
Each pullback uses the target map $d_0$ on one factor and the source map $d_1$ on the next. Since we take the pullbacks in $\mathsf{An}$, a point on the right specifies $n$ morphisms together with paths joining the target of each morphism to the source of the next. The fiber of $\sigma_n$ at that point is precisely the anima of extensions described above. We call $X_\bullet$ a **Segal anima** if $\sigma_n$ is an equivalence for every $n\ge 2$.

2. **Rezk completeness.** Suppose $X_\bullet$ is a Segal anima. Fixing the source $x$ and the target $y$ gives the mapping anima
$$
\operatorname{Map}_X(x,y)=\operatorname{fib}_{(x,y)}(d_1,d_0).
$$
The homotopy category $\mathrm hX$ has the points of $X_0$ as objects and $\pi_0\operatorname{Map}_X(x,y)$ as the set of morphisms from $x$ to $y$. Triangles determine composition. A morphism is an equivalence if its image in $\mathrm hX$ is invertible. The equivalences form a union of connected components of $X_1$, denoted by $X_{\mathrm{eq}}\subseteq X_1$. The degeneracy map $s_0$ sends each object to its identity morphism. If the resulting map
$$
s_0\colon X_0\longrightarrow X_{\mathrm{eq}}
$$
is an equivalence, we call $X_\bullet$ a **complete Segal anima** or a **univalent Segal anima**.

## Equivalent characterizations

Why do identities suffice to express completeness? For a Segal anima $X_\bullet$, let $p=(d_1,d_0)\colon X_{\mathrm{eq}}\to X_0\times X_0$. Both endpoints of $\mathrm{id}_x$ are $x$, so $p\circ s_0$ is the diagonal $\Delta$.

![The map s₀ sends x to its identity morphism, and p takes that morphism to the pair (x, x). Thus p composed with s₀ is the diagonal of X₀.](#fig-3)

Fix two objects $x,y$. The fiber of $\Delta$ at $(x,y)$ is the anima of paths from $x$ to $y$. The fiber of $p$ at the same point is the anima of equivalences from $x$ to $y$. Thus $s_0$ induces a natural map between these fibers
$$
\operatorname{Map}_{X_0}(x,y)\longrightarrow\operatorname{Eq}_X(x,y).
$$

This is the map from paths to equivalences described in the introduction. A map of animae over a common base is an equivalence if and only if it induces an equivalence on every fiber. Applying this criterion to $s_0$ over $X_0\times X_0$, we see that $X_\bullet$ is complete precisely when the comparison map is an equivalence for every pair of objects $x,y$.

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

For an ordinary category $\mathcal C$, the map from the set of objects of each functor category to its core gives, degree by degree, the Rezk completion of the set-valued nerve
$$
N^{\mathrm{set}}(\mathcal C)\longrightarrow N(\mathcal C).
$$
Consider again the groupoid $J$. Its two objects $a,b$ are isomorphic and have trivial automorphism groups, so $J$ is equivalent to the terminal category. The completion of its set-valued nerve is therefore equivalent to a point.

More generally, we obtain the category of complete Segal animae by localizing the category of simplicial animae at the maps
$$
\begin{aligned} I[n]&\hookrightarrow\Delta^n \quad(n\ge 2),\\ N^{\mathrm{set}}(J)&\longrightarrow *.\end{aligned}
$$
Here $I[n]$ is the simplicial subset of the standard simplex $\Delta^n$ generated by the edges joining consecutive vertices. The two types of maps impose the Segal condition and Rezk completeness, respectively.

## Connections

For $X_\bullet=N(\mathcal C)$, taking degree zero and taking the [[geometric-realization-simplicial|geometric realization]] give
$$
X_0\simeq\mathcal C^\simeq,\qquad |X_\bullet|\simeq|\mathcal C|.
$$
Degree zero retains only the equivalences in $\mathcal C$. The geometric realization formally inverts all remaining morphisms.

## Supplements

### After completing the set-valued nerve of the one-object category $\mathbf B G$, how do we recover $G$ from degree zero?

Let $\mathbf B G$ be the one-object category associated to a discrete group $G$ and put $Y_\bullet=N(\mathbf B G)$. Then $Y_0$ is the classifying anima $BG$, and $Y_1$ is the core of $\operatorname{Fun}([1],\mathbf B G)$. The objects of this functor category are the elements of $G$. A natural isomorphism from $g$ to $g'$ is a pair of group elements $(h_0,h_1)$ making the following square commute.

![The top and bottom morphisms are g and g′, and the left and right morphisms are h₀ and h₁. The square commutes when h₁g = g′h₀.](#fig-5)

Setting $g=e$, $h_0=e$ and $h_1=g'$ gives an isomorphism from the identity element $e$ to any group element $g'$. Now consider the automorphisms of $e$. When $g=g'=e$, the square commutes precisely when $h_1=h_0$, so the automorphism group of $e$ is the diagonal subgroup consisting of all pairs $(h,h)$. The degeneracy map $s_0$ sends the unique object to $e$ and each automorphism $h$ of that object to $(h,h)$. It therefore gives an equivalence $s_0\colon BG\xrightarrow{\sim}Y_1$.

More generally, since $[n]$ has contractible geometric realization and $\mathbf B G$ is a groupoid, the constant functor construction gives an equivalence
$$
BG\xrightarrow{\sim}\operatorname{Fun}([n],\mathbf B G)^\simeq.
$$
For $n=1$, evaluation at either endpoint recovers the original object from the constant functor and sends the natural isomorphism $(h,h)$ back to $h$. Thus each endpoint map corresponds to the identity on $BG$. Together they give the map $(d_1,d_0)$, which corresponds to the diagonal $\Delta\colon BG\to BG\times BG$.

Now fix both endpoints at the base point $*$. The fiber of $(d_1,d_0)$ at $(*,*)$ is the discrete anima $G$ of endomorphisms of the unique object of $\mathbf B G$. The fiber of $\Delta$ at the same point is the anima of loops based at $*$. Thus
$$
\operatorname{fib}_{(*,*)}(\Delta)\simeq\Omega_*BG\simeq G.
$$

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
