+++
order = 6
catalog_order = 2
related = ["accessible-functor", "filtered-category", "filtered-colimit", "presentable-category", "finite-presentation", "compact-object", "adjoint-functor-theorem", "limit", "colimit", "infinity-topos", "stable-motivic-homotopy-category"]
glossary = ["I:accessible category"]

[[references]]
author = "Jacob Lurie"
title = "Kerodon"
url = "https://kerodon.net/tag/06K5"
lang = "en"
locators = [{ locator = "Propositions 9.4.7.2, 9.4.7.5, 9.4.7.15, Corollary 9.4.7.6 and Example 9.4.7.13" }]

[[references]]
author = "Jacob Lurie"
title = "Kerodon, Stability Properties of Accessible ∞-Categories"
url = "https://kerodon.net/tag/06LD"
lang = "en"
locators = [{ locator = "Proposition 9.4.9.1 and Remark 9.4.9.2" }]

[[references]]
author = "Jacob Lurie"
title = "Kerodon, Presentable ∞-Categories"
url = "https://kerodon.net/tag/06NE"
lang = "en"
locators = [{ locator = "Theorem 9.5.1.1" }]

[[references]]
author = "Hoang Kim Nguyen, George Raptis and Christoph Schrade"
title = "Adjoint functor theorems for ∞-categories"
url = "https://arxiv.org/pdf/1803.01664"
lang = "en"
locators = [{ locator = "Theorem 3.2.5 and §§4.1–4.2" }]

[[references]]
author = "Jacob Lurie"
title = "Kerodon, The Adjoint Functor Theorem"
url = "https://kerodon.net/tag/06Q4"
lang = "en"
locators = [{ locator = "Proposition 9.5.2.2" }]
+++

# 可达范畴

每个集合都是它的有限子集的并。例如，把自然数集写成
$$
\mathbb N=\bigcup_{n\geq 0}F_n,\qquad F_n=\{0,\ldots,n\}.
$$
若 $K$ 是有限集，映射 $f\colon K\to\mathbb N$ 只取有限多个值。只要选一个不小于这些值的自然数 $n$，$f$ 就能经 $F_n$ 分解。

![从 K 到自然数集的映射 f 经虚线所示的映射进入有限集 Fₙ，再沿包含映射进入自然数集。](#fig-1)
*虚线映射把每个 $x\in K$ 送到 $F_n$ 中的 $f(x)$。*

若 $X$ 不可数，一列有限子集就不足以覆盖 $X$。不过，无论 $X$ 是否可数，都可以把它的全体有限子集按包含关系排序。任意两个有限子集的并是它们的共同上界，因而这些子集组成[[filtered-category|滤过范畴]]。它们的[[filtered-colimit|滤过余极限]]就是它们的并，也就是 $X$。

因此，从有限集范畴 $\mathsf{Fin}$ 出发，添入滤过余极限，就得到集合范畴 $\mathsf{Set}$。

**可达范畴**推广了这种生成方式。选定无穷正则基数 $\kappa$ 后，用一小族 $\kappa$-紧对象代替有限集，用 $\kappa$-滤过余极限代替滤过余极限。

## 定义

固定小的无穷正则基数 $\kappa$。设 $\mathcal C$ 是局部小范畴，$K\in\mathcal C$。给定小的 $\kappa$-滤过图表 $X\colon I\to\mathcal C$，若该图表有余极限，相应的余锥诱导比较映射
$$
\operatorname{colim}_{i\in I}\operatorname{Map}_{\mathcal C}(K,X_i)
\longrightarrow
\operatorname{Map}_{\mathcal C}\Bigl(K,\operatorname{colim}_{i\in I}X_i\Bigr).
$$
若对每个这样的图表，此映射都是生象的等价，就称 $K$ 为 **$\kappa$-[[compact-object|紧对象]]**。

满足下列条件的 $\mathcal C$ 称为 **$\kappa$-可达范畴**。

1. $\mathcal C$ 有所有小的 $\kappa$-滤过余极限。

2. 存在一小族 $\kappa$-紧对象，使得每个对象都是某个小 $\kappa$-滤过图表的余极限，且图表中的每一项都取自这一族。

只要有一个这样的 $\kappa$，就称 $\mathcal C$ 为**可达范畴**。取 $\kappa=\aleph_0$ 时，$\kappa$-滤过就是滤过。

## 等价刻画

能不能把全体 $\kappa$-紧对象都用作生成元？设 $\mathcal C$ 是 $\kappa$-可达的。我们先来说明，它的 $\kappa$-紧对象在等价意义下只构成一个小集。

任取 $\kappa$-紧对象 $K$，把它写成生成族中对象的 $\kappa$-滤过余极限 $K\simeq\operatorname{colim}_i X_i$。将紧性的定义用于恒等态射，就得到了与开头相似的分解。

![从 K 到自身的恒等态射经 Xᵢ 分解。从 Xᵢ 到 K 的态射是余极限余锥的一个分量。](#fig-2)
*比较映射在连通分支上是满射，故存在 $s\colon K\to X_i$，使 $\iota_i s\simeq\mathrm{id}_K$。*

这说明 $K$ 是生成元 $X_i$ 的[[retract|收缩核]]。在同伦范畴中，$s\iota_i$ 是 $X_i$ 的幂等自态射。同一幂等态射的任意两个分裂给出同构的对象。由于 $\mathcal C$ 局部小，每个 $X_i$ 的幂等自态射构成小集。生成元也只有一小族，因此 $\kappa$-紧对象组成的满子范畴 $\mathcal C^\kappa$ 本质小。

**归纳完备化.** 设 $\mathcal C^\kappa$ 本质小。将 Yoneda 嵌入给出的预层限制到 $\mathcal C^\kappa$ 上，得到函子 $j$。记 $\operatorname{Ind}_\kappa(\mathcal C^\kappa)$ 为可表预层在小 $\kappa$-滤过余极限下生成的预层满子范畴。则 $\mathcal C$ 是 $\kappa$-可达的，当且仅当 $j$ 给出等价
$$
\begin{aligned}
j\colon\mathcal C&\xrightarrow{\;\sim\;}\operatorname{Ind}_\kappa(\mathcal C^\kappa),\\
X&\longmapsto\operatorname{Map}_{\mathcal C}(-,X)|_{\mathcal C^\kappa}.
\end{aligned}
$$
事实上，若 $\mathcal C$ 是 $\kappa$-可达的，写 $X\simeq\operatorname{colim}_{i\in I}K_i$，其中图表是小的、$\kappa$-滤过的，各 $K_i$ 都是 $\kappa$-紧对象。由紧性，$j$ 保持这种余极限，所以 $j(X)$ 是可表预层 $j(K_i)$ 的余极限。由余极限的泛性质和 Yoneda 引理，
$$
\begin{aligned}
\operatorname{Map}(j(X),j(Y))
&\simeq\lim_{i\in I^{\mathrm{op}}} j(Y)(K_i)\\
&\simeq\operatorname{Map}_{\mathcal C}(X,Y).
\end{aligned}
$$
故 $j$ 全忠实。它的本质像含有可表预层，又对小 $\kappa$-滤过余极限封闭，因而恰是上述归纳完备化。反过来，归纳完备化中的可表预层是 $\kappa$-紧的，且每个对象都能写成它们的小 $\kappa$-滤过余极限。

## 例子

**集合.** 有限集的同构类由元素个数决定，因而只需可数多个代表。任取集合 $X$，它的全体有限子集按包含关系组成的图表同构于由这些代表组成的图表，余极限仍是 $X$。

在有限子集组成的图表中，过渡映射都是包含映射。要证明 $\mathsf{Set}$ 是 $\aleph_0$-可达的，还要验证有限集 $K$ 对任意小滤过图表 $X\colon I\to\mathsf{Set}$ 都满足紧性条件。

集合之间的映射生象是静止的，滤过余极限又保持静止生象。因此只需检验比较映射在连通分支集上是双射。取 $\pi_0$ 保持余极限，而集合值图表及其余锥都经同伦范畴 $\mathrm hI$ 分解，所以可以在经典滤过范畴 $\mathrm hI$ 上按集合计算。

这时过渡映射未必是单射，同一项中不同的元素也可能在余极限中相等。给定 $K\to\operatorname{colim}_i X_i$，为每个像点选一个代表。代表只有有限多个，滤过性让我们把它们都送到某一项 $X_j$。这就给出所需的分解。

若两项上的映射 $K\to X_i$ 和 $K\to X_j$ 在余极限中给出同一映射，对每个 $x\in K$，两个像就能在某一项相等。由于 $K$ 有限，这些等式只涉及有限多个对象和过渡映射。给这个有限图表取一个余锥，就能让所有等式在同一项同时成立。这就证明了单射性。

反过来，若 $X$ 是无限集，它的恒等映射就不能经任何有限子集分解。因此集合范畴中的紧对象恰是有限集。由上面的等价刻画，
$$
\operatorname{Ind}_{\aleph_0}(\mathsf{Fin})\simeq\mathsf{Set}.
$$

**生象.** 生象范畴 $\mathsf{An}$ 也是 $\aleph_0$-可达的。从点出发，反复取有限余极限和收缩核，恰好得到全部紧生象。用映到 $X$ 的紧生象作指标，就有
$$
X\simeq\operatorname{colim}_{(K\to X)\in(\mathsf{An}^{\aleph_0})_{/X}}K.
$$

**集合的反范畴.** $\mathsf{Set}^{\mathrm{op}}$ 有所有小余极限，却没有足够的紧对象。固定 $\kappa$，把它看作序数，取尾段
$$
Y_\alpha=[\alpha,\kappa),\qquad \alpha<\kappa.
$$
由正则性，少于 $\kappa$ 个指标总有共同上界。当 $\alpha\leq\beta$ 时，包含映射 $Y_\beta\hookrightarrow Y_\alpha$ 在反范畴中给出 $Y_\alpha\to Y_\beta$。所得 $\kappa$-滤过图表的余极限就是所有尾段的交，即空集。

若 $K$ 有两个不同的元素 $a,b$，考虑分别取值 $a,b$ 的常值映射 $Y_\alpha\to K$。每个尾段都非空，所以它们在任何一项都不同，限制到空集后却相等。比较映射因而不是单射，$K$ 在反范畴中不可能是 $\kappa$-紧的。余下的集合至多有一个元素，它们在 $\mathsf{Set}$ 中的极限也至多有一个元素，生成不了两点集。故 $\mathsf{Set}^{\mathrm{op}}$ 不可达。

**紧对象的积.** 紧对象的无穷积未必紧。例如在 Abel 群中，$\mathbb Z$ 是紧对象，$\prod_{\mathbb N}\mathbb Z$ 却不可数，因而不是有限生成群。把它写成有限生成子群的滤过并，恒等映射不可能经其中一项分解。

**域与域同态.** 域与域同态的经典范畴是 $\aleph_0$-可达的。域同态都是单射，所以计算滤过余极限时，可以把各项看成余极限的子域，再取它们的并。每个域都是其有限生成子域的滤过并，这里的有限生成是指在素域上有限生成。这样的子域是紧的。事实上，只要有限个生成元的像都落在同一项中，整个子域的像就落在这一项中。

有限生成域至多可数。因此只需在每个有限基数的代表集和 $\mathbb N$ 上考虑所有可能的域结构，再从中选出一小族有限生成域作生成元。

不过，可达性并不保证所有[[pushout|推出]]都存在。考虑下面两个余锥，它们都从同一个[[span|伸展]]出发。若这个伸展有推出，两个余锥就都得经它分解。

![两方块的上边和左边都是从有理数域到 Q(i) 的包含。左图另两边都是恒等，右图下边是复共轭。](#fig-3)
*两次都用 $\mathbb Q(i)$ 作余锥顶点。左图中 $i$ 的两个像相等，右图中它们互为相反数。*

在任一余锥的顶点域里，两个像都是 $t^2+1$ 的根，因而要么相等，要么互为相反数。域同态是单射，必定保留这种区别。于是没有哪个余锥能同时映到图中的两个余锥，这个伸展也就没有推出。

## 性质

**推论（极限与余极限）.** 可达范畴 $\mathcal C$ 有所有小[[limit|极限]]，当且仅当它有所有小[[colimit|余极限]]。

**证明.** 给定小范畴 $I$，记 $\mathcal D=\operatorname{Fun}(I,\mathcal C)$。对角函子把每个对象送到相应的常值图表。

$$
\Delta_I\colon\mathcal C\longrightarrow\mathcal D,
\qquad X\longmapsto (i\mapsto X).
$$

设 $D\in\mathcal D$。从 $D$ 到 $\Delta_I X$ 的态射就是以 $X$ 为顶点的余锥。若 $\Delta_I$ 有左伴随 $L$，则 $LD$ 是 $D$ 的余极限，因为有自然等价

$$
\operatorname{Map}_{\mathcal C}(LD,X)
\simeq\operatorname{Map}_{\mathcal D}(D,\Delta_I X).
$$

反过来，从 $\Delta_I X$ 到 $D$ 的态射是以 $X$ 为顶点的锥。若 $\Delta_I$ 有右伴随 $R$，则 $RD$ 是 $D$ 的极限，因为

$$
\operatorname{Map}_{\mathcal C}(X,RD)
\simeq\operatorname{Map}_{\mathcal D}(\Delta_I X,D).
$$

假设 $\mathcal C$ 有所有小极限。取 $\kappa$ 使 $\mathcal C$ 为 $\kappa$-可达范畴。由于 $I$ 小，图表范畴 $\mathcal D$ 也可达。小极限和小 $\kappa$-滤过余极限在 $\mathcal D$ 中都逐点计算，故 $\Delta_I$ 保持这两种运算。

因此 $\Delta_I$ 是可达范畴之间的[[accessible-functor|可达函子]]，从而满足解集条件。它又保持所有小极限，由[[adjoint-functor-theorem|一般伴随函子定理]]，$\Delta_I$ 有左伴随。由于 $I$ 任意，$\mathcal C$ 有所有小余极限。

反过来，若 $\mathcal C$ 有所有小余极限，由可达性知它是[[presentable-category|可表现范畴]]。从可表现范畴到局部小范畴的函子只要保持小余极限，就有右伴随。这里 $I$ 小而 $\mathcal C$ 局部小，所以 $\mathcal D$ 也局部小。又因为 $\mathcal D$ 中的余极限逐点计算，$\Delta_I$ 保持小余极限，因而有右伴随。这就给出了 $\mathcal C$ 中的所有小极限。

上例中，域范畴缺少某些推出。由推论，它也缺少某些极限。例如 $\mathbb F_2$ 和 $\mathbb F_3$ 没有积，因为域同态保持特征，没有一个域能同时映到这两个域。

**紧对象.** 可达范畴中，同伦相容的幂等态射都能分裂。$\kappa$-紧对象的收缩核仍是 $\kappa$-紧的。若由 $\kappa$-紧对象组成的 $\kappa$-小图表有余极限，这个余极限也 $\kappa$-紧，因为在生象中，$\kappa$-滤过余极限与 $\kappa$-小极限交换。

## 关联

**有限表现的代数.** 设 $k$ 是交换环。交换 $k$-代数的经典范畴是 $\aleph_0$-可达的，紧对象恰好是[[finite-presentation|有限表现]]的代数。把任意代数写成多项式环的商，每次取有限多个变量和只涉及这些变量的有限多条关系。把这些有限表现的代数作滤过余极限，就得到原代数。后面加入的关系可能使先前不同的元素相等。

**可表现范畴.** 由上述推论，判断可达范畴是否可表现，也可以检验它是否有所有小极限。例如生象范畴、[[infinity-topos|意象]]和拟紧拟分离概形 $S$ 上的[[stable-motivic-homotopy-category|稳定母题同伦范畴]] $\mathsf{SH}(S)$ 都可表现。

## 补充

### 什么时候可以增大基数？

设 $\mathcal C$ 是 $\kappa$-可达的，$\lambda>\kappa$ 也是小的正则基数。每个 $\lambda$-滤过图表都是 $\kappa$-滤过的，所以相应的余极限仍存在，原来的 $\kappa$-紧对象也都 $\lambda$-紧。问题是原先用来生成对象的图表未必 $\lambda$-滤过。

---

一个充分条件是 $\kappa\triangleleft\lambda$。这表示对每个 $|S|<\lambda$ 的集合 $S$，按包含排序的偏序集
$$
\mathcal P_{<\kappa}(S)=\{T\subseteq S\mid |T|<\kappa\}
$$
都有基数小于 $\lambda$ 的共尾子集。在这个条件下，$\mathcal C$ 也是 $\lambda$-可达的。特别地，若 $\kappa=\aleph_0$，全体有限子集就符合要求。

---

这样的 $\lambda$ 可以任意大。任取小基数 $\mu\geq\kappa$，令 $\lambda=(2^\mu)^+$。若 $|S|<\lambda$，则 $|S|\leq 2^\mu$。每个基数小于 $\kappa$ 的非空子集都可以列成长度为 $\kappa$ 的序列，允许重复。因此
$$
|\mathcal P_{<\kappa}(S)|\leq 1+(2^\mu)^\kappa=2^\mu<\lambda.
$$
这里取整个偏序集作共尾子集就够了。

# accessible category

Every set is the union of its finite subsets. For example, write
$$
\mathbb N=\bigcup_{n\geq 0}F_n,\qquad F_n=\{0,\ldots,n\}.
$$
A map $f\colon K\to\mathbb N$ from a finite set takes only finitely many values. Choosing an upper bound $n$ for these values gives the following factorization.

![The map f factors through the finite set Fₙ via the dashed arrow, followed by the inclusion into the natural numbers.](#fig-1)
*The dashed arrow sends $x\in K$ to $f(x)$ viewed as an element of $F_n$.*

If $X$ is uncountable, no sequence of finite subsets covers it. For any set $X$, we can instead order all its finite subsets by inclusion. They form a [[filtered-category|filtered category]] since the union of any two is finite and contains both. Their [[filtered-colimit|filtered colimit]] is their union, namely $X$.

Thus we obtain the category $\mathsf{Set}$ of sets by adjoining filtered colimits to the category $\mathsf{Fin}$ of finite sets.

An **accessible category** generalizes this construction. For a suitable infinite regular cardinal $\kappa$, we replace finite sets by a small family of $\kappa$-compact objects and filtered colimits by $\kappa$-filtered colimits.

## Definition

Fix a small infinite regular cardinal $\kappa$ and a locally small category $\mathcal C$ with an object $K$. For a small $\kappa$-filtered diagram $X\colon I\to\mathcal C$ admitting a colimit, the colimit cocone induces the comparison map
$$
\operatorname{colim}_{i\in I}\operatorname{Map}_{\mathcal C}(K,X_i)
\longrightarrow
\operatorname{Map}_{\mathcal C}\Bigl(K,\operatorname{colim}_{i\in I}X_i\Bigr).
$$
We say $K$ is **$\kappa$-[[compact-object|compact]]** if this map is an equivalence of animae for every such diagram.

The category $\mathcal C$ is **$\kappa$-accessible** if the following conditions hold.

1. It admits all small $\kappa$-filtered colimits.

2. There is a small family of $\kappa$-compact objects such that every object is a small $\kappa$-filtered colimit of objects from this family.

We call $\mathcal C$ **accessible** if it is $\kappa$-accessible for some such $\kappa$. For $\kappa=\aleph_0$, $\kappa$-filtered means filtered.

## Equivalent characterizations

Can we use all $\kappa$-compact objects as generators? Suppose $\mathcal C$ is $\kappa$-accessible. We first show that its $\kappa$-compact objects form a small set up to equivalence.

Write a $\kappa$-compact object $K$ as a $\kappa$-filtered colimit $K\simeq\operatorname{colim}_i X_i$ of objects in the generating family. Applying compactness to the identity of $K$ gives a factorization like the one in the opening example.

![The identity of K factors through Xᵢ. The arrow from Xᵢ to K is part of the colimit cocone.](#fig-2)
*The comparison map is surjective on connected components, so there is a map $s\colon K\to X_i$ with $\iota_i s\simeq\mathrm{id}_K$.*

Thus $K$ is a [[retract|retract]] of a generator $X_i$. In the homotopy category, $s\iota_i$ is an idempotent endomorphism of $X_i$. Any two splittings of the same idempotent give isomorphic objects. Since $\mathcal C$ is locally small, each generator has only a small set of idempotent endomorphisms. There is only a small family of generators, so the full subcategory $\mathcal C^\kappa$ of $\kappa$-compact objects is essentially small.

**Ind-completion.** Suppose $\mathcal C^\kappa$ is essentially small. Let $j$ denote the Yoneda embedding followed by restriction to $\mathcal C^\kappa$. Write $\operatorname{Ind}_\kappa(\mathcal C^\kappa)$ for the full subcategory of presheaves generated by representables under small $\kappa$-filtered colimits. Then $\mathcal C$ is $\kappa$-accessible if and only if $j$ induces an equivalence
$$
\begin{aligned}
j\colon\mathcal C&\xrightarrow{\;\sim\;}\operatorname{Ind}_\kappa(\mathcal C^\kappa),\\
X&\longmapsto\operatorname{Map}_{\mathcal C}(-,X)|_{\mathcal C^\kappa}.
\end{aligned}
$$
Indeed, if $\mathcal C$ is $\kappa$-accessible, write $X\simeq\operatorname{colim}_{i\in I}K_i$ as a small $\kappa$-filtered colimit of $\kappa$-compact objects. By compactness, $j$ preserves such colimits, so $j(X)$ is the colimit of the representables $j(K_i)$. The universal property of the colimit and the Yoneda lemma give
$$
\begin{aligned}
\operatorname{Map}(j(X),j(Y))
&\simeq\lim_{i\in I^{\mathrm{op}}} j(Y)(K_i)\\
&\simeq\operatorname{Map}_{\mathcal C}(X,Y).
\end{aligned}
$$
Thus $j$ is fully faithful. Its essential image contains the representables and is closed under small $\kappa$-filtered colimits, so it is precisely this Ind-completion. Conversely, in the Ind-completion the representables are $\kappa$-compact and every object is a small $\kappa$-filtered colimit of representables.

## Examples

**Sets.** A finite set is determined up to isomorphism by its cardinality, so a countable family of representatives suffices. For any set $X$, the diagram of all its finite subsets is isomorphic to one whose terms belong to this family. Its colimit is therefore still $X$.

In the diagram of finite subsets, all transition maps are inclusions. To prove that $\mathsf{Set}$ is $\aleph_0$-accessible, we still need to check that each finite set $K$ is compact with respect to every small filtered diagram $X\colon I\to\mathsf{Set}$.

Mapping animae between sets are static, and filtered colimits preserve static animae. It therefore suffices to check bijectivity on connected components. Since $\pi_0$ preserves colimits and diagrams of sets and their cocones factor through the homotopy category $\mathrm hI$, we can compute in sets over the ordinary filtered category $\mathrm hI$.

The transition maps need not be injective, so even distinct elements of a single stage can become equal in the colimit. Given $K\to\operatorname{colim}_i X_i$, choose a representative for each value. Filteredness lets us move all these finitely many representatives into a common stage $X_j$, giving the desired factorization.

Now suppose two maps $K\to X_i$ and $K\to X_j$ agree in the colimit. For each $x\in K$, the two images agree at some stage. Since $K$ is finite, these equalities involve only finitely many objects and transition maps. A cocone over this finite diagram makes all the equalities hold at a single stage. This proves injectivity.

Conversely, if $X$ is infinite, its identity map cannot factor through any finite subset. The compact objects of $\mathsf{Set}$ are therefore precisely the finite sets. The characterization above gives
$$
\operatorname{Ind}_{\aleph_0}(\mathsf{Fin})\simeq\mathsf{Set}.
$$

**Animae.** The category $\mathsf{An}$ is also $\aleph_0$-accessible. Closing the point under finite colimits and retracts gives precisely the compact animae. Indexing by compact animae mapping to $X$ gives
$$
X\simeq\operatorname{colim}_{(K\to X)\in(\mathsf{An}^{\aleph_0})_{/X}}K.
$$

**The opposite of sets.** The category $\mathsf{Set}^{\mathrm{op}}$ has all small colimits but too few compact objects. Fix $\kappa$, view it as an ordinal and take the tails
$$
Y_\alpha=[\alpha,\kappa),\qquad \alpha<\kappa.
$$
By regularity, any family of fewer than $\kappa$ indices has an upper bound. For $\alpha\leq\beta$ the inclusion $Y_\beta\hookrightarrow Y_\alpha$ gives a map $Y_\alpha\to Y_\beta$ in the opposite category. The colimit of this $\kappa$-filtered diagram is the intersection of the tails, which is empty.

For any two distinct elements of $K$, the corresponding constant maps $Y_\alpha\to K$ remain distinct at every stage since the tails are nonempty. Their restrictions to the empty set agree. The comparison map fails to be injective, so $K$ cannot be $\kappa$-compact in the opposite category. The remaining candidates have at most one element, as do their limits in $\mathsf{Set}$. They cannot generate a two-element set, so $\mathsf{Set}^{\mathrm{op}}$ is not accessible.

**Products of compact objects.** An infinite product of compact objects need not be compact. In abelian groups, $\mathbb Z$ is compact, while $\prod_{\mathbb N}\mathbb Z$ is uncountable and hence not finitely generated. Write this product as the filtered union of its finitely generated subgroups. Its identity cannot factor through any of them.

**Fields.** The ordinary category of fields and field homomorphisms is $\aleph_0$-accessible. Field maps are injective, so filtered colimits can be computed as unions of subfields. Every field is the filtered union of its subfields that are finitely generated over the prime field. Each such subfield is compact since its image lies in a single stage as soon as the images of its finitely many generators do.

These fields are at most countable. Field structures on the standard finite sets and on $\mathbb N$ form a small set, so a small family of representatives suffices.

Yet accessibility does not guarantee the existence of [[pushout|pushouts]]. The two cocones below have the same [[span|span]] as their base. If it had a pushout, both cocones would factor through it.

![In both squares the top and left maps include the rationals into Q(i). The other two maps are identities on the left. The bottom map on the right is complex conjugation.](#fig-3)
*Both cocones have vertex $\mathbb Q(i)$. The two images of $i$ agree on the left and differ by a sign on the right.*

In the vertex field of any cocone, both images of $i$ are roots of $t^2+1$. They are either equal or negatives of one another. Field homomorphisms are injective, so they preserve this distinction. No cocone can map to both cocones pictured above. Hence the span has no pushout.

## Properties

**Corollary (limits and colimits).** An accessible category $\mathcal C$ admits all small [[limit|limits]] if and only if it admits all small [[colimit|colimits]].

**Proof.** For a small category $I$, write $\mathcal D=\operatorname{Fun}(I,\mathcal C)$. The diagonal functor sends each object to the corresponding constant diagram.

$$
\Delta_I\colon\mathcal C\longrightarrow\mathcal D,
\qquad X\longmapsto (i\mapsto X).
$$

For $D\in\mathcal D$, a map from $D$ to $\Delta_I X$ is a cocone with vertex $X$. If $\Delta_I$ has a left adjoint $L$, the following natural equivalence identifies $LD$ as the colimit of $D$.

$$
\operatorname{Map}_{\mathcal C}(LD,X)
\simeq\operatorname{Map}_{\mathcal D}(D,\Delta_I X).
$$

A map in the opposite direction, from $\Delta_I X$ to $D$, is a cone with vertex $X$. If $\Delta_I$ has a right adjoint $R$, then $RD$ is the limit of $D$ by the natural equivalence

$$
\operatorname{Map}_{\mathcal C}(X,RD)
\simeq\operatorname{Map}_{\mathcal D}(\Delta_I X,D).
$$

Suppose $\mathcal C$ admits all small limits. Choose $\kappa$ such that $\mathcal C$ is $\kappa$-accessible. Since $I$ is small, the diagram category $\mathcal D$ is accessible as well. Small limits and small $\kappa$-filtered colimits in $\mathcal D$ are computed pointwise, so $\Delta_I$ preserves both.

Thus $\Delta_I$ is an [[accessible-functor|accessible functor]] between accessible categories and hence satisfies the solution set condition. As it also preserves all small limits, the [[adjoint-functor-theorem|general adjoint functor theorem]] gives a left adjoint to $\Delta_I$. Since $I$ was arbitrary, $\mathcal C$ admits all small colimits.

Conversely, if $\mathcal C$ admits all small colimits, then it is [[presentable-category|presentable]] by accessibility. A functor from a presentable category to a locally small category has a right adjoint whenever it preserves small colimits. Since $I$ is small and $\mathcal C$ is locally small, $\mathcal D$ is locally small as well. Colimits in $\mathcal D$ are computed pointwise, so $\Delta_I$ preserves small colimits and hence has a right adjoint. This gives all small limits in $\mathcal C$.

The category of fields lacks some pushouts, as we saw above. The corollary shows that it must lack some limits as well. For instance, $\mathbb F_2$ and $\mathbb F_3$ have no product. Field homomorphisms preserve characteristic, so no field maps to both.

**Compact objects.** In an accessible category every coherent idempotent splits. Retracts of $\kappa$-compact objects are $\kappa$-compact. So are existing colimits of $\kappa$-small diagrams of $\kappa$-compact objects, since $\kappa$-filtered colimits commute with $\kappa$-small limits in animae.

## Connections

**Finitely presented algebras.** For a commutative ring $k$, the ordinary category of commutative $k$-algebras is $\aleph_0$-accessible. The compact objects are the [[finite-presentation|finitely presented]] algebras. Present any algebra as a quotient of a polynomial ring. Taking finitely many variables at a time and finitely many relations involving just these variables gives a filtered diagram of finitely presented algebras with the given algebra as its colimit. Later relations may identify previously distinct elements.

**Presentable categories.** By the corollary, one can also test presentability of an accessible category by checking that it admits all small limits. Examples include the category $\mathsf{An}$ of animae, [[infinity-topos|∞-topoi]] and the [[stable-motivic-homotopy-category|stable motivic homotopy category]] $\mathsf{SH}(S)$ over a quasi-compact quasi-separated scheme $S$.

## Supplements

### When can we increase the cardinal?

Suppose $\mathcal C$ is $\kappa$-accessible and $\lambda>\kappa$ is another small regular cardinal. Every $\lambda$-filtered diagram is $\kappa$-filtered, so the required colimits still exist and the original $\kappa$-compact objects are $\lambda$-compact. However, the diagrams originally used to generate objects need not be $\lambda$-filtered.

---

A sufficient condition is $\kappa\triangleleft\lambda$. This means that for every set $S$ with $|S|<\lambda$, the poset
$$
\mathcal P_{<\kappa}(S)=\{T\subseteq S\mid |T|<\kappa\},
$$
ordered by inclusion, has a cofinal subset of cardinality less than $\lambda$. Under this condition $\mathcal C$ is $\lambda$-accessible. In particular, when $\kappa=\aleph_0$, the whole poset of finite subsets works.

---

There are arbitrarily large choices for $\lambda$. For any small cardinal $\mu\geq\kappa$, take $\lambda=(2^\mu)^+$. Then $|S|<\lambda$ implies $|S|\leq 2^\mu$. Every nonempty subset of size less than $\kappa$ is the range of a sequence of length $\kappa$, allowing repetitions. Hence
$$
|\mathcal P_{<\kappa}(S)|\leq 1+(2^\mu)^\kappa=2^\mu<\lambda.
$$
Again we can use the whole poset as the cofinal subset.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=3.1em]
K \arrow[rr,"f"] \arrow[dr,dashed,"{\tilde f}"'] && \mathbb{N}\\
& F_n \arrow[ur,hook,"\iota_n"']&
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}
K \arrow[rr,"\mathrm{id}_K"] \arrow[dr,dashed,"s"'] && K\\
& X_i \arrow[ur,"\iota_i"']&
\end{tikzcd}
```

```tikz fig-3
\begin{tikzcd}[column sep=2em,row sep=2.3em]
\mathbb Q \arrow[r,hook] \arrow[d,hook] & \mathbb Q(i)\arrow[d,"\mathrm{id}"] & \mathbb Q \arrow[r,hook] \arrow[d,hook] & \mathbb Q(i)\arrow[d,"\mathrm{id}"] \\
\mathbb Q(i) \arrow[r,"\mathrm{id}"'] & \mathbb Q(i) & \mathbb Q(i) \arrow[r,"{i\mapsto -i}"',draw=teal!65!black] & \mathbb Q(i)
\end{tikzcd}
```
