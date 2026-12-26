+++
order = 7
catalog_order = 3
related = ["accessible-category", "filtered-category", "filtered-colimit", "finite-presentation", "finitary-sheaf"]
glossary = ["I:accessible functor"]
keywords = ["有限性函子", "finitary functor"]

[[references]]
author = "Jacob Lurie"
title = "Kerodon"
url = "https://kerodon.net/tag/06KX"
lang = "en"
locators = [{ locator = "§9.4.8" }]

[[references]]
author = "The Stacks Project Authors"
title = "Limits and morphisms of finite presentation"
url = "https://stacks.math.columbia.edu/tag/01ZB"
lang = "en"
locators = [{ locator = "Proposition 32.6.1" }]
+++

# 可达函子

在交换环的滤过余极限里，怎样找出所有幂等元？记
$$
E(R)=\{e\in R\mid e^2=e\}.
$$
环同态把幂等元映到幂等元，所以 $E$ 是从交换环到集合的函子。

设 $R=\operatorname{colim}_i R_i$ 是滤过余极限。给定 $e\in E(R)$，在某一项 $R_i$ 中取代表元 $r$。虽然 $r$ 未必幂等，但 $r^2-r$ 在 $R$ 中等于零，因而在某个后续项中已经等于零。这就给出了代表 $e$ 的幂等元。

若两项中的幂等元在 $R$ 中相等，它们也会在某个共同的后续项中相等。可见先在各项中求幂等元，再取滤过余极限，得到的结果一样。确切地说，下列映射是双射。
$$
\operatorname{colim}_i E(R_i)\longrightarrow E(R).
$$

这里一条方程就能判定元素是否幂等。如果要同时检验无穷多条方程，就得问相应的各项还有没有共同的后续项。例如，可数多条方程分别在不同项上成立时，$\aleph_1$-滤过性保证能把这些项送到同一项。若函子对某个固定的正则基数 $\kappa$ 保持小的 $\kappa$-滤过余极限，就称它为**可达函子**。

## 定义

设 $F\colon\mathcal C\to\mathcal D$ 是[[accessible-category|可达范畴]]之间的函子。若存在小的无穷正则基数 $\kappa$，使 $F$ 保持小的 $\kappa$-滤过余极限，就称 $F$ 为**可达函子**。

固定 $\kappa$。具体地说，对每个小的 $\kappa$-[[filtered-category|滤过范畴]] $I$ 和每个有余极限的图表 $X\colon I\to\mathcal C$，图表 $F\circ X$ 也有余极限，且典范映射
$$
\operatorname{colim}_{i\in I} F(X_i)
\longrightarrow F\Bigl(\operatorname{colim}_{i\in I} X_i\Bigr)
$$
是等价。满足这一条件的 $F$ 称为 **$\kappa$-可达函子**。当 $\kappa=\aleph_0$ 时，也称 $F$ 为**有限性函子**（finitary functor）。

## 等价刻画

以下假设 $\mathcal C$ 是 $\kappa$-可达的，$\mathcal D$ 有所有小的 $\kappa$-滤过余极限。设 $j\colon\mathcal C^\kappa\hookrightarrow\mathcal C$ 是由 $\kappa$-紧对象组成的满子范畴的包含函子。每个 $X\in\mathcal C$ 都是这类对象的 $\kappa$-滤过余极限。若 $F$ 保持这样的余极限，就能从它在 $\mathcal C^\kappa$ 上的限制恢复 $F(X)$。

![左边是包含函子 j，斜边是 F 在紧对象上的限制，虚线沿 j 作左 Kan 延拓。](#fig-1)
*若 $F$ 是 $\kappa$-可达的，沿 $j$ 作左 Kan 延拓就能从斜边恢复 $F$。*

具体地，$F$ 是 $\kappa$-可达的，当且仅当沿 $j$ 作左 [[kan-extension|Kan 延拓]]所得的典范态射
$$
\operatorname{Lan}_j(F\circ j)\longrightarrow F
$$
是等价。由归纳完备化的泛性质，限制函子给出等价
$$
\operatorname{Fun}^{\kappa\text{-}\mathrm{acc}}(\mathcal C,\mathcal D)
\simeq\operatorname{Fun}(\mathcal C^\kappa,\mathcal D).
$$
左边是 $\kappa$-可达函子组成的满子范畴，逆函子就是沿 $j$ 的左 Kan 延拓。

## 例子

**有限多个生成元和关系.** 设 $k$ 是交换环。交换 $k$-代数组成经典范畴，映射生象都是静止的。因此图表和余锥都经由指标范畴的同伦范畴分解，可以用经典的滤过余极限来计算。对取值于集合的函子，比较映射是等价就表示它是双射。

在 $k$-代数 $R$ 中选定幂等元 $e$，就等于指定一个代数同态
$$
k[x]/(x^2-x)\longrightarrow R,\qquad x\longmapsto e.
$$
把一个变量换成有限多个变量，把幂等方程换成有限多条关系，仍能用滤过性找到共同的一项，同时选定生成元的像并使关系成立。因此，若 $A$ 是[[finite-presentation|有限表现]]的 $k$-代数，则 $\operatorname{Hom}_{k\text{-alg}}(A,-)$ 是 $\aleph_0$-可达的。

**可数多个变量.** 设 $k\ne 0$，取
$$
B_n=k[x_1,\ldots,x_n],\qquad B=\bigcup_{n\geq 1}B_n.
$$
从 $B$ 到 $R$ 的 $k$-代数同态由一列元素 $(r_1,r_2,\ldots)$ 决定。在 $R=B$ 时，取 $r_m=x_m$ 就得到恒等态射。它不可能经任何包含映射 $B_n\hookrightarrow B$ 分解，因为 $x_{n+1}\notin B_n$。所以 $\operatorname{Hom}_{k\text{-alg}}(B,-)$ 不保持这个[[filtered-colimit|滤过余极限]]。

若图表是 $\aleph_1$-滤过的，可数多个代表就能移到同一项，也能在同一项上同时检验可数多个等式。因此这个函子是 $\aleph_1$-可达的。

**幂集.** 协变幂集函子 $\mathcal P$ 沿映射取子集的直接像。给定任意小的无穷正则基数 $\kappa$，取 $|X|=\kappa$。记 $I$ 为 $X$ 的所有基数小于 $\kappa$ 的子集按包含关系组成的偏序集。由正则性，少于 $\kappa$ 个这样的子集的并仍属于 $I$，所以 $I$ 是 $\kappa$-滤过的。

虽然这些子集的并是 $X$，比较映射
$$
\operatorname{colim}_{A\in I}\mathcal P(A)
\simeq\mathcal P_{<\kappa}(X)\hookrightarrow\mathcal P(X)
$$
却漏掉了 $X$ 自身。每个 $\kappa$ 都有这样的反例，所以 $\mathcal P$ 不可达。

## 性质

**复合.** 对可达函子 $F\colon\mathcal C\to\mathcal D$ 和 $G\colon\mathcal D\to\mathcal E$，可以选一个共同的正则基数 $\lambda$，使三个范畴都 $\lambda$-可达，且 $F,G$ 都保持小 $\lambda$-滤过余极限。依次应用两个函子就知道 $G\circ F$ 也可达。

**左伴随.** 可达范畴之间的左伴随保持一切已有的小余极限，因而可达。

## 关联

**局部有限表现.** 设 $X$ 是 $k$ 上的概形，$R$ 遍历交换 $k$-代数。态射 $X\to\operatorname{Spec}k$ 局部有限表现，当且仅当它的点函子 $R\mapsto X(R)$ 是有限性函子。取 $X=\operatorname{Spec}A$，就回到有限表现代数的例子。

**右伴随.** 在[[presentable-category|可表现范畴]]之间，函子 $G$ 有左伴随，当且仅当 $G$ 可达并且保持所有小极限。

# accessible functor

How can we find all idempotents in a filtered colimit of commutative rings? Write
$$
E(R)=\{e\in R\mid e^2=e\}.
$$
Ring homomorphisms send idempotents to idempotents, making $E$ a functor from commutative rings to sets.

Let $R=\operatorname{colim}_i R_i$ be a filtered colimit. Represent $e\in E(R)$ by some $r\in R_i$. Although $r$ need not be idempotent, $r^2-r$ vanishes in $R$ and hence already at some later stage. We have found an idempotent representing $e$.

If idempotents at two stages agree in $R$, they also agree at some common later stage. We can therefore find the idempotents at each stage first and then take the colimit. More precisely, the following map is bijective.
$$
\operatorname{colim}_i E(R_i)\longrightarrow E(R).
$$

One equation suffices to test idempotence. With infinitely many equations we would have to find a common stage where all of them hold. For countably many equations, $\aleph_1$-filteredness gives a common stage. An **accessible functor** preserves small $\kappa$-filtered colimits for some fixed regular cardinal $\kappa$.

## Definition

A functor $F\colon\mathcal C\to\mathcal D$ between [[accessible-category|accessible categories]] is **accessible** if it preserves small $\kappa$-filtered colimits for some small infinite regular cardinal $\kappa$.

For fixed $\kappa$ we call such a functor **$\kappa$-accessible**. Explicitly, for every small $\kappa$-[[filtered-category|filtered category]] $I$ and every diagram $X\colon I\to\mathcal C$ admitting a colimit, the diagram $F\circ X$ must also admit a colimit and the canonical map
$$
\operatorname{colim}_{i\in I} F(X_i)
\longrightarrow F\Bigl(\operatorname{colim}_{i\in I} X_i\Bigr)
$$
must be an equivalence. For $\kappa=\aleph_0$ we also say that $F$ is **finitary**.

## Equivalent characterizations

Suppose $\mathcal C$ is $\kappa$-accessible and $\mathcal D$ admits all small $\kappa$-filtered colimits. Let $j\colon\mathcal C^\kappa\hookrightarrow\mathcal C$ be the inclusion of the full subcategory of $\kappa$-compact objects. Every $X\in\mathcal C$ is a $\kappa$-filtered colimit of such objects. If $F$ preserves these colimits, we can recover $F(X)$ from the restriction of $F$ to $\mathcal C^\kappa$.

![The vertical arrow is the inclusion j. The diagonal is the restriction of F to the compact objects. The dashed arrow is its left Kan extension along j.](#fig-1)
*If $F$ is $\kappa$-accessible, left Kan extension along $j$ recovers $F$ from the diagonal.*

Precisely, $F$ is $\kappa$-accessible if and only if the canonical map from the left [[kan-extension|Kan extension]]
$$
\operatorname{Lan}_j(F\circ j)\longrightarrow F
$$
is an equivalence. By the universal property of the Ind-completion, restriction gives an equivalence
$$
\operatorname{Fun}^{\kappa\text{-}\mathrm{acc}}(\mathcal C,\mathcal D)
\simeq\operatorname{Fun}(\mathcal C^\kappa,\mathcal D).
$$
The left side is the full subcategory of $\kappa$-accessible functors. The inverse is left Kan extension along $j$.

## Examples

**Finitely many generators and relations.** Fix a commutative ring $k$. Commutative $k$-algebras form an ordinary category, so the mapping animae are static. Diagrams and cocones thus factor through the homotopy category of the indexing category, so we can compute ordinary filtered colimits. For a set-valued functor the comparison map is an equivalence precisely when it is bijective.

Choosing an idempotent $e$ in a $k$-algebra $R$ amounts to specifying an algebra map
$$
k[x]/(x^2-x)\longrightarrow R,\qquad x\longmapsto e.
$$
With finitely many variables and relations, filteredness still gives a common stage at which we can choose all the images of the generators and impose all the relations. Thus $\operatorname{Hom}_{k\text{-alg}}(A,-)$ is $\aleph_0$-accessible for every [[finite-presentation|finitely presented]] $k$-algebra $A$.

**Countably many variables.** Suppose $k\ne 0$ and take
$$
B_n=k[x_1,\ldots,x_n],\qquad B=\bigcup_{n\geq 1}B_n.
$$
A $k$-algebra map from $B$ to $R$ amounts to a sequence $(r_1,r_2,\ldots)$ in $R$. For $R=B$, the choice $r_m=x_m$ gives the identity. This map cannot factor through any inclusion $B_n\hookrightarrow B$ since $x_{n+1}\notin B_n$. Thus $\operatorname{Hom}_{k\text{-alg}}(B,-)$ does not preserve this [[filtered-colimit|filtered colimit]].

In an $\aleph_1$-filtered diagram we can move countably many representatives to a common stage and check countably many equalities simultaneously. This makes the functor $\aleph_1$-accessible.

**Power sets.** The covariant power-set functor $\mathcal P$ acts by direct image. For any small infinite regular cardinal $\kappa$, take a set $X$ of size $\kappa$. Let $I$ be the poset of subsets of $X$ of size less than $\kappa$, ordered by inclusion. By regularity, the union of fewer than $\kappa$ members of $I$ still belongs to $I$, so $I$ is $\kappa$-filtered.

Although these subsets cover $X$, the comparison map
$$
\operatorname{colim}_{A\in I}\mathcal P(A)
\simeq\mathcal P_{<\kappa}(X)\hookrightarrow\mathcal P(X)
$$
misses $X$ itself. There is such a counterexample for every $\kappa$, so $\mathcal P$ is not accessible.

## Properties

**Composition.** Given accessible functors $F\colon\mathcal C\to\mathcal D$ and $G\colon\mathcal D\to\mathcal E$, we can choose a common regular cardinal $\lambda$ for which all three categories are $\lambda$-accessible and both functors preserve small $\lambda$-filtered colimits. Applying the functors in turn shows that $G\circ F$ is accessible.

**Left adjoints.** A left adjoint between accessible categories preserves all existing small colimits and is therefore accessible.

## Connections

**Local finite presentation.** For a scheme $X$ over $k$, the morphism $X\to\operatorname{Spec}k$ is locally of finite presentation if and only if its functor of points $R\mapsto X(R)$ on commutative $k$-algebras is finitary. Taking $X=\operatorname{Spec} A$ recovers the example of finitely presented algebras.

**Right adjoints.** A functor $G$ between [[presentable-category|presentable categories]] admits a left adjoint if and only if $G$ is accessible and preserves all small limits.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=4.8em, row sep=2.7em]
\mathcal{C}^\kappa \arrow[d, hook, "j"'] \arrow[dr, "{F|_{\mathcal{C}^\kappa}}"] & \\
\mathcal{C} \simeq \operatorname{Ind}_\kappa(\mathcal{C}^\kappa) \arrow[r, dashed, draw=teal!65!black, text=teal!65!black, "{\operatorname{Lan}_j(F|_{\mathcal{C}^\kappa}) \simeq F}"'] & \mathcal{D}
\end{tikzcd}
```
