+++
order = 6
catalog_order = 2
related = ["accessible-functor", "filtered-category", "filtered-colimit", "presentable-category", "finite-presentation", "compact-object"]
glossary = ["I:accessible category"]

[[references]]
author = "Jacob Lurie"
title = "Kerodon"
url = "https://kerodon.net/tag/06K5"
lang = "en"
locators = [{ locator = "Propositions 9.4.7.2 and 9.4.7.5" }]
+++

# 可达范畴

每个集合都是它的有限子集的并。例如，把自然数集写成
$$
\mathbb N=\bigcup_{n\geq 0}F_n,\qquad F_n=\{0,\ldots,n\}.
$$
若 $K$ 是有限集，映射 $f\colon K\to\mathbb N$ 只取有限多个值。选一个不小于这些值的 $n$，就能把 $f$ 分解为

![从 K 到自然数集的映射 f 经虚线所示的映射进入有限集 Fₙ，再沿包含映射进入自然数集。](#fig-1)

一般的集合 $X$ 未必能写成这样一列有限集的并，但可以用它的全体有限子集作指标。任意两个有限子集都包含在它们的并中，所以这些子集按包含关系组成[[filtered-category|滤过范畴]]。从有限集到 $X$ 的映射仍然经其中某一项分解。

要用这个办法得到所有集合，需要预先选定多少个有限集？每个 $n$ 元集都同构于 $\{1,\ldots,n\}$。所以每种有限大小只需选一个代表，包括空集。用这一小族对象作[[filtered-colimit|滤过余极限]]，便能得到任意集合。**可达范畴**把这种生成方式推广到一般范畴。我们可以选定一个正则基数 $\kappa$，让 $\kappa$-紧对象起有限集的作用。

## 定义

固定小的无穷正则基数 $\kappa$。设 $\mathcal C$ 是局部小范畴，$K\in\mathcal C$。对小的 $\kappa$-滤过图表 $X\colon I\to\mathcal C$，若其余极限存在，余锥诱导比较映射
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

若 $\mathcal C$ 是 $\kappa$-可达的，任取一个 $\kappa$-紧对象 $K$，把它写成上述生成族中对象的 $\kappa$-滤过余极限。由紧性，恒等态射在同伦意义下经某一项分解。

![从 K 到自身的恒等态射经 Xᵢ 分解。从 Xᵢ 到 K 的态射是余极限余锥的一个分量。](#fig-2)
*取 $K\simeq\operatorname{colim}_i X_i$。比较映射在连通分支上是满射，所以能选到图中的 $s$，使 $\iota_i s\simeq\mathrm{id}_K$。*

因此每个 $\kappa$-紧对象都是某个生成元的[[retract|收缩核]]。在同伦范畴中，每个生成元的幂等自态射只构成一个小集，而同一个幂等态射的各个分裂给出的对象彼此同构。这样，全体 $\kappa$-紧对象构成的满子范畴 $\mathcal C^\kappa$ 也就本质小。

现在假设 $\mathcal C^\kappa$ 本质小。记 $\operatorname{Ind}_\kappa(\mathcal C^\kappa)$ 为由可表预层在小 $\kappa$-滤过余极限下生成的预层满子范畴。则 $\mathcal C$ 是 $\kappa$-可达的，当且仅当限制 Yoneda 函子给出等价
$$
\begin{aligned}
\mathcal C&\xrightarrow{\;\sim\;}\operatorname{Ind}_\kappa(\mathcal C^\kappa),\\
X&\longmapsto\operatorname{Map}_{\mathcal C}(-,X)|_{\mathcal C^\kappa}.
\end{aligned}
$$
这把 $\mathcal C$ 表为其 $\kappa$-紧对象范畴的归纳完备化。

## 例子

**集合.** 要说明 $\mathsf{Set}$ 是 $\aleph_0$-可达的，还要看有限集 $K$ 映入一般滤过余极限的情形。设指标范畴 $I$ 滤过。集合之间的映射生象静止，滤过余极限又保持静止生象。因此只要检验比较映射在连通分支集上是双射。取 $\pi_0$ 保持余极限，而集合值图表及其余锥都经由同伦范畴 $\mathrm hI$ 分解。因此可以在经典滤过范畴 $\mathrm hI$ 上按集合计算余极限。

此时过渡映射未必是单射，因而同一个元素可以有不同的代表。给定 $K\to\operatorname{colim}_i X_i$，为每个像点选一个代表。代表只有有限多个，滤过性让我们把它们都送到某一项 $X_j$。这就给出所需的分解。

若两种选法在余极限中给出同一映射，对每个 $x\in K$，两个代表的像会在某一项相等。再用一次滤过性，就能让这些等式在同一项同时成立。因此定义中的比较映射是双射。

**生象.** 生象范畴 $\mathsf{An}$ 也是 $\aleph_0$-可达的。从点出发，反复取有限余极限和收缩核，恰好得到全部紧生象。用映到 $X$ 的紧生象作指标，就有
$$
X\simeq\operatorname{colim}_{(K\to X)\in(\mathsf{An}^{\aleph_0})_{/X}}K.
$$

**集合的反范畴.** $\mathsf{Set}^{\mathrm{op}}$ 有所有小余极限，却没有足够的紧对象。固定 $\kappa$，把它看作序数，取尾段
$$
Y_\alpha=[\alpha,\kappa),\qquad \alpha<\kappa.
$$
由正则性，少于 $\kappa$ 个指标总有共同上界。随 $\alpha$ 增大，尾段的包含映射在反范畴中给出 $\kappa$-滤过图表。它的余极限是这些尾段的交，即空集。

若 $K$ 有两个不同的元素 $a,b$，考虑分别取值 $a,b$ 的常值映射 $Y_\alpha\to K$。每个尾段都非空，所以它们在任何一项都不同，限制到空集后却相等。比较映射因而不是单射，$K$ 在反范畴中不可能是 $\kappa$-紧的。余下的集合至多有一个元素，它们在 $\mathsf{Set}$ 中的极限也至多有一个元素，生成不了两点集。故 $\mathsf{Set}^{\mathrm{op}}$ 不可达。

**紧对象的积.** 紧对象的无穷积未必紧。例如在 Abel 群中，$\mathbb Z$ 是紧对象，$\prod_{\mathbb N}\mathbb Z$ 却不可数，因而不是有限生成群。把它写成有限生成子群的滤过并，恒等映射不可能经其中一项分解。

**没有推出的例子.** 域与域同态的经典范畴是 $\aleph_0$-可达的。域同态都是单射，滤过余极限可以按子域的并来算。每个域都是它在素域上有限生成的子域的滤过并。这样的子域是紧的，因为只要有限个生成元的像落在同一项中，整个子域的像就落在这一项中。这样的子域至多可数。在每种有限大小选定的代表集和自然数集上，所有域结构只构成一个小集，所以能选出一小族代表。

可达性却不保证推出存在。对从 $\mathbb Q$ 出发的同一个伸展，下面画出了两个余锥。若这个伸展有推出，两个余锥就都得经它分解。

![两方块的上边和左边都是从有理数域到 Q(i) 的包含。左图另两边都是恒等，右图下边是复共轭。](#fig-3)
*两次都用 $\mathbb Q(i)$ 作余锥顶点。左图中 $i$ 的两个像相等，右图中它们互为相反数。*

在任一余锥的顶点域里，两个像都是 $t^2+1$ 的根，因而要么相等，要么互为相反数。再作域同态不会改变这两种情形。因此这个[[span|伸展]]没有[[pushout|推出]]。

## 性质

**紧对象.** 可达范畴中，同伦相容的幂等态射都能分裂。$\kappa$-紧对象的收缩核仍是 $\kappa$-紧的。若由 $\kappa$-紧对象组成的 $\kappa$-小图表有余极限，这个余极限也 $\kappa$-紧，因为在生象中，$\kappa$-滤过余极限与 $\kappa$-小极限交换。

## 关联

**有限表现的代数.** 设 $k$ 是交换环。交换 $k$-代数的经典范畴是 $\aleph_0$-可达的，紧对象恰好是[[finite-presentation|有限表现]]的代数。把任意代数写成多项式环的商，每次取有限多个变量和只涉及这些变量的有限多条关系。把这些有限表现的代数作滤过余极限，就得到原代数。后面加入的关系可能使先前不同的元素相等。

**可表现范畴.** 若可达范畴还有所有小余极限，就称它为[[presentable-category|可表现范畴]]。例如生象范畴、意象和稳定母题范畴 $\mathsf{SH}(S)$ 都可表现。可表现范畴之间保持小余极限的函子都有右伴随。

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

可以取任意大的小基数 $\mu\geq\kappa$，令 $\lambda=(2^\mu)^+$。对 $|S|<\lambda$，每个大小小于 $\kappa$ 的非空子集都能列成长度为 $\kappa$ 的序列，允许重复。这样的序列至多有
$$
(2^\mu)^\kappa=2^\mu<\lambda
$$
个，添上空集后仍少于 $\lambda$ 个。

# accessible category

Every set is the union of its finite subsets. For example, write
$$
\mathbb N=\bigcup_{n\geq 0}F_n,\qquad F_n=\{0,\ldots,n\}.
$$
A map $f\colon K\to\mathbb N$ from a finite set takes only finitely many values. Choosing an upper bound $n$ for these values gives the following factorization.

![The dashed arrow factors f through the finite set Fₙ, which includes into the natural numbers.](#fig-1)

An arbitrary set $X$ need not be the union of a sequence of finite subsets. We can instead index the union by all finite subsets of $X$. They form a [[filtered-category|filtered category]] under inclusion since the union of any two is an upper bound. Every map from a finite set into $X$ still factors through one of the subsets.

How many finite sets do we need to start with to obtain all sets this way? Every set of size $n$ is isomorphic to $\{1,\ldots,n\}$. One representative of each finite cardinality, including zero, therefore suffices. Every set is a [[filtered-colimit|filtered colimit]] of members of this small family. In an **accessible category** we can choose a regular cardinal $\kappa$ so that $\kappa$-compact objects play the role of these finite sets.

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

Suppose $\mathcal C$ is $\kappa$-accessible. Write any $\kappa$-compact object $K$ as a $\kappa$-filtered colimit of objects in the generating family. Compactness gives a factorization of the identity through some stage up to homotopy.

![The identity of K factors through Xᵢ. The arrow from Xᵢ to K is part of the colimit cocone.](#fig-2)
*Write $K\simeq\operatorname{colim}_i X_i$. The comparison map is surjective on connected components, so we can choose $s$ with $\iota_i s\simeq\mathrm{id}_K$.*

Thus every $\kappa$-compact object is a [[retract|retract]] of a generator. In the homotopy category, each generator has only a small set of idempotent endomorphisms, and splittings of the same idempotent give isomorphic objects. It follows that the full subcategory $\mathcal C^\kappa$ of $\kappa$-compact objects is essentially small.

Now suppose $\mathcal C^\kappa$ is essentially small. Write $\operatorname{Ind}_\kappa(\mathcal C^\kappa)$ for the full subcategory of presheaves generated by representables under small $\kappa$-filtered colimits. Then $\mathcal C$ is $\kappa$-accessible if and only if the restricted Yoneda functor gives an equivalence
$$
\begin{aligned}
\mathcal C&\xrightarrow{\;\sim\;}\operatorname{Ind}_\kappa(\mathcal C^\kappa),\\
X&\longmapsto\operatorname{Map}_{\mathcal C}(-,X)|_{\mathcal C^\kappa}.
\end{aligned}
$$
This exhibits $\mathcal C$ as the $\operatorname{Ind}_\kappa$-completion of its $\kappa$-compact objects.

## Examples

**Sets.** To see that $\mathsf{Set}$ is $\aleph_0$-accessible, consider a map from a finite set $K$ into a general filtered colimit. Let $I$ be the filtered indexing category. Mapping animae between sets are static, and filtered colimits preserve static animae. We need only check bijectivity on components. Since $\pi_0$ preserves colimits and diagrams of sets and their cocones factor through the homotopy category $\mathrm hI$, we can compute the colimit in sets over the ordinary filtered category $\mathrm hI$.

The transition maps need not be injective, so an element may have several representatives. Given $K\to\operatorname{colim}_i X_i$, choose a representative for each value. Filteredness lets us move all these finitely many representatives into a common stage $X_j$, giving the desired factorization.

If two choices give the same map in the colimit, the representatives of the image of each $x\in K$ agree at some stage. Using filteredness again, we can arrange for all these equalities to hold at a common stage. Thus the comparison map is bijective.

**Animae.** The category $\mathsf{An}$ is also $\aleph_0$-accessible. Closing the point under finite colimits and retracts gives precisely the compact animae. Indexing by compact animae mapping to $X$ gives
$$
X\simeq\operatorname{colim}_{(K\to X)\in(\mathsf{An}^{\aleph_0})_{/X}}K.
$$

**The opposite of sets.** The category $\mathsf{Set}^{\mathrm{op}}$ has all small colimits but too few compact objects. Fix $\kappa$, view it as an ordinal and take the tails
$$
Y_\alpha=[\alpha,\kappa),\qquad \alpha<\kappa.
$$
Regularity gives a common upper bound for any family of fewer than $\kappa$ indices. As $\alpha$ increases, the inclusions of tails define a $\kappa$-filtered diagram in the opposite category. Its colimit is the intersection of the tails, which is empty.

For any two distinct elements of $K$, the corresponding constant maps $Y_\alpha\to K$ remain distinct at every stage since the tails are nonempty. Their restrictions to the empty set agree. The comparison map fails to be injective, so $K$ cannot be $\kappa$-compact in the opposite category. The remaining candidates have at most one element, as do their limits in $\mathsf{Set}$. They cannot generate a two-element set, so $\mathsf{Set}^{\mathrm{op}}$ is not accessible.

**Products of compact objects.** An infinite product of compact objects need not be compact. In abelian groups, $\mathbb Z$ is compact, while $\prod_{\mathbb N}\mathbb Z$ is uncountable and hence not finitely generated. Write this product as the filtered union of its finitely generated subgroups. Its identity cannot factor through any of them.

**A missing pushout.** The ordinary category of fields and field homomorphisms is $\aleph_0$-accessible. Field maps are injective, so filtered colimits can be computed as unions of subfields. Every field is the filtered union of its subfields that are finitely generated over the prime field. Each such subfield is compact since its image lies in a single stage as soon as the images of its finitely many generators do. Such fields are at most countable. Field structures on the standard finite sets and on $\mathbb N$ form a small set, so a small family of representatives suffices.

Accessibility does not guarantee the existence of pushouts. If the span below had a pushout, both cocones would factor through it.

![In both squares the top and left maps include the rationals into Q(i). The other two maps are identities on the left. The bottom map on the right is complex conjugation.](#fig-3)
*Both cocones have vertex $\mathbb Q(i)$. The two images of $i$ agree on the left and differ by a sign on the right.*

In the vertex field of any cocone, both images are roots of $t^2+1$. They either agree or are negatives of one another, and any further field map preserves this distinction. Hence this [[span|span]] has no [[pushout|pushout]].

## Properties

**Compact objects.** In an accessible category every coherent idempotent splits. Retracts of $\kappa$-compact objects are $\kappa$-compact. So are existing colimits of $\kappa$-small diagrams of $\kappa$-compact objects, since $\kappa$-filtered colimits commute with $\kappa$-small limits in animae.

## Connections

**Finitely presented algebras.** For a commutative ring $k$, the ordinary category of commutative $k$-algebras is $\aleph_0$-accessible. The compact objects are the [[finite-presentation|finitely presented]] algebras. Present any algebra as a quotient of a polynomial ring. Taking finitely many variables at a time and finitely many relations involving just these variables gives a filtered diagram of finitely presented algebras with the given algebra as its colimit. Later relations may identify previously distinct elements.

**Presentable categories.** An accessible category that admits all small colimits is [[presentable-category|presentable]]. Examples include animae, $\infty$-topoi and stable motivic categories $\mathsf{SH}(S)$. Functors between presentable categories that preserve small colimits have right adjoints.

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

For a small cardinal $\mu\geq\kappa$, put $\lambda=(2^\mu)^+$. If $|S|<\lambda$, every nonempty subset of size less than $\kappa$ is the range of a sequence of length $\kappa$, allowing repetitions. There are at most
$$
(2^\mu)^\kappa=2^\mu<\lambda
$$
such sequences, and adjoining the empty set still gives fewer than $\lambda$ subsets.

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
