+++
related = ["adjunction", "initial-object", "accessible-category", "accessible-functor", "presentable-category", "limit", "colimit", "diagram"]
aliases = ["一般伴随函子定理", "general adjoint functor theorem"]
keywords = ["解集条件", "solution set condition", "Freyd", "GAFT"]

[[references]]
author = "Hoang Kim Nguyen, George Raptis and Christoph Schrade"
title = "Adjoint functor theorems for ∞-categories"
url = "https://arxiv.org/pdf/1803.01664"
lang = "en"
locators = [{locator = "Propositions 2.1.1, 2.3.2 and 3.1.2, Theorem 3.2.5, §§4.1–4.2"}]

[[references]]
author = "Jacob Lurie"
title = "Kerodon, Accessible ∞-Categories"
url = "https://kerodon.net/tag/06K5"
lang = "en"
locators = [{locator = "Remark 9.4.7.8 and Proposition 9.4.7.15"}]

[[references]]
author = "Jacob Lurie"
title = "Kerodon, Stability Properties of Accessible ∞-Categories"
url = "https://kerodon.net/tag/06LD"
lang = "en"
locators = [{locator = "Proposition 9.4.9.1 and Remark 9.4.9.2"}]

[[references]]
author = "Jacob Lurie"
title = "Kerodon, The Adjoint Functor Theorem"
url = "https://kerodon.net/tag/06Q4"
lang = "en"
locators = [{locator = "Theorem 9.5.2.1 and Propositions 9.5.2.2–9.5.2.3"}]
+++

# 伴随函子定理

给定函子 $G$，能否在构造出它的[[adjunction|左伴随]]之前，就判定左伴随是否存在？

以忘却函子 $U\colon\mathsf{Ab}\to\mathsf{Set}$ 为例。要给出它的左伴随，就得对每个集合 $X$ 找到一个 Abel 群 $F(X)$ 和映射 $\eta_X\colon X\to U(F(X))$，使任意映射 $a\colon X\to U(A)$ 都能唯一地写成

$$
a=U(h)\circ\eta_X,\qquad h\colon F(X)\to A.
$$

先看 $X=*$ 的情形。映射 $a$ 选出 $A$ 中的一个元素，仍记作 $a$。要给 $a$ 找一个分解，可以先取它生成的循环子群。若 $a$ 的阶是 $n$，这个子群就同构于 $C_n=\mathbb Z/n\mathbb Z$。若 $a$ 的阶无穷，约定取 $n=0$，于是 $C_0=\mathbb Z$。

![单点选出的元素 a 经由循环群的生成元分解，虚线由把生成元送到 a 的同态诱导](#fig-cyclic)
*映射 $e_n$ 选出 $1$ 在 $C_n$ 中的像。取 $h$ 把这个生成元送到 $a$，三角形就交换。*

这样，我们找到了可数多个候选 $e_n$。每个 $a$ 都能经由其中某一项分解。这里允许所选的 $e_n$ 随 $a$ 而变，也不要求分解唯一。若对每个 $X$ 都能找到这样一小族候选，又知道忘却函子保持小极限，能否由此得到所求的泛映射？

## 陈述与证明

**一般伴随函子定理.** 设 $\mathcal C,\mathcal D$ 是局部小范畴，且 $\mathcal D$ 有所有小极限。函子 $G\colon\mathcal D\to\mathcal C$ 有左伴随，当且仅当它保持所有小极限且满足**解集条件**。

所谓解集条件，是说对每个 $X\in\mathcal C$ 都能选出一小族态射

$$
\alpha_i\colon X\longrightarrow G(Y_i),\qquad i\in I,
$$

使任意 $\alpha\colon X\to G(Y)$ 都有如下分解。

![从 X 到 G(Y) 的态射 α 经由所选的 αᵢ 和 G(h) 分解](#fig-solution)
*给定 $\alpha$，只要求存在一个指标 $i$、一条态射 $h\colon Y_i\to Y$ 和一个同伦 $G(h)\circ\alpha_i\simeq\alpha$。*

**证明.** 若 $F\dashv G$，则右伴随 $G$ 保持小极限。对每个 $X$，只取单位态射 $\eta_X\colon X\to G(F(X))$ 就得到了一个解集。

反过来，固定 $X$，考虑逗号范畴 $(X\downarrow G)$。它的对象是配有态射 $\alpha\colon X\to G(Y)$ 的 $Y\in\mathcal D$。从 $(Y_i,\alpha_i)$ 到 $(Y,\alpha)$ 的态射正由图中的 $h$ 和同伦给出。按解集条件，对每个 $(Y,\alpha)$，总有某个 $(Y_i,\alpha_i)$ 映到它。

这个逗号范畴局部小，因为图中的态射和同伦都在小的映射生象中选取。它还有所有小极限。事实上，给定小图表 $(Y_j,\alpha_j)$，先在 $\mathcal D$ 中取极限。由于 $G$ 保持这个极限，相容的 $\alpha_j$ 给出态射

$$
X\longrightarrow\lim_j G(Y_j)\simeq G\Bigl(\lim_jY_j\Bigr).
$$

这条态射连同 $\lim_jY_j$ 就是逗号范畴中的极限。

在有所有小极限的局部小范畴中，若能选出一小族对象，使得对任意对象 $Z$，总有这族中的某一项映到 $Z$，则该范畴有[[initial-object|始对象]]（证明见补充）。我们刚刚验证了 $(X\downarrow G)$ 满足这一判据的全部条件。

把 $(X\downarrow G)$ 的始对象记作 $(F(X),\eta_X)$。对任意 $\alpha\colon X\to G(Y)$，下面映射在 $\alpha$ 处的纤维就是从这个始对象到 $(Y,\alpha)$ 的映射生象。

$$
\begin{aligned}
\operatorname{Map}_{\mathcal D}(F(X),Y)&\longrightarrow
\operatorname{Map}_{\mathcal C}(X,G(Y)),\\
h&\longmapsto G(h)\circ\eta_X.
\end{aligned}
$$

每个纤维都可缩，所以上式是等价。这样，对每个 $X$，函子 $Y\mapsto\operatorname{Map}_{\mathcal C}(X,G(Y))$ 都由 $F(X)$ 余表示。由 Yoneda 引理，这些余表示对象随 $X$ 构成函子 $F$，且 $F\dashv G$。

## 例子

**自由 Abel 群.** 在经典范畴中，映射生象是静止的，三角形中的同伦就简化为等式。当 $X=*$ 时，只用循环群就能找到解集。现在给定任意集合 $X$。对 $a\colon X\to U(A)$，取 $a(X)$ 生成的子群 $B\subseteq A$。

![映射 a 经由它的像生成的子群 B 的底层集合分解](#fig-subgroup)
*同态 $B\hookrightarrow A$ 是包含映射。选定 $X$ 后，$B$ 的大小有一个与 $A$ 无关的上界。*

事实上，$B$ 的每个元素都是有限多个 $a(x)$ 的整数线性组合，故

$$
|B|\leq\max(\aleph_0,|X|).
$$

固定一个基数为 $\max(\aleph_0,|X|)$ 的集合。在它的各个子集上考虑所有可能的 Abel 群结构，每个群再配上从 $X$ 到它的底层集合的映射。所有这样的选择构成一个集合。

把 $B$ 的底层集合嵌入这个固定集合，将群运算和 $X\to U(B)$ 一同移到它的像上，就得到上述候选中的一项。因此这些候选构成解集。

Abel 群的极限可以在底层集合上计算，群运算逐项定义。因此 $\mathsf{Ab}$ 有所有小极限且 $U$ 保持这些极限。由定理，$U$ 有左伴随。特别地，在 $X=*$ 时，候选中的 $e_0$ 就是泛映射，因为从 $\mathbb Z$ 到 $A$ 的同态由 $1$ 的像唯一确定。

**没有解集的情形.** 把所有小序数按反序排列，即 $\alpha\to\beta$ 当且仅当 $\alpha\geq\beta$。任意小族序数的上确界仍是小序数，给出这个范畴中的极限。到终范畴的唯一函子保持这些极限。

若选定一小族序数 $(\alpha_i)$，取 $\beta=(\sup_i\alpha_i)+1$。没有一个 $\alpha_i$ 能映到 $\beta$。因此解集条件不成立，这个函子没有左伴随。

## 性质

**可达性与解集.** 设 $\mathcal D,\mathcal C$ 都是[[accessible-category|可达范畴]]。若 $G\colon\mathcal D\to\mathcal C$ 是[[accessible-functor|可达函子]]，则对每个 $X\in\mathcal C$，都可以选取合适的正则基数 $\lambda$，用 $\mathcal D$ 中的 $\lambda$-紧生成元给出 $X$ 的解集。

在可达范畴中，每个对象对某个小的无穷正则基数都是紧的。又因为使 $\mathcal D$ 为 $\lambda$-可达的正则基数 $\lambda$ 可以任意大，故可取这样的 $\lambda$，使 $X$ 是 $\lambda$-紧的，且 $G$ 保持小 $\lambda$-滤过余极限。

固定 $\mathcal D$ 的一小族 $\lambda$-紧生成元。把任意 $Y\in\mathcal D$ 写成这些生成元的小 $\lambda$-滤过余极限 $Y\simeq\operatorname{colim}_j K_j$。于是

$$
\begin{aligned}
\operatorname{Map}_{\mathcal C}(X,G(Y))
&\simeq\operatorname{Map}_{\mathcal C}(X,\operatorname{colim}_jG(K_j))\\
&\simeq\operatorname{colim}_j\operatorname{Map}_{\mathcal C}(X,G(K_j)).
\end{aligned}
$$

对上式取 $\pi_0$。由于 $\pi_0$ 保持余极限，任意态射 $\alpha\colon X\to G(Y)$ 的同伦类都来自某一项，因而 $\alpha$ 在同伦意义下经由 $G(K_j)$ 分解。

让 $K$ 遍历先前固定的生成元，从 $X\to G(K)$ 的每个同伦类中取一个代表，就得到所需的小族。若 $\mathcal D$ 还有所有小极限，且 $G$ 保持这些极限，一般伴随函子定理就给出 $G$ 的左伴随。

**可表现范畴.** 设 $\mathcal C,\mathcal D$ 都[[presentable-category|可表现]]。对函子 $G\colon\mathcal D\to\mathcal C$，有两个常用的判据。

1. $G$ 有左伴随，当且仅当 $G$ 可达且保持所有小极限。

2. $G$ 有右伴随，当且仅当 $G$ 保持所有小余极限。

第一条的充分性刚刚证过。反过来，右伴随总保持极限，补充说明它在这里为何可达。第二条中，只需 $\mathcal D$ 可表现、$\mathcal C$ 局部小。用预层构造右伴随的证明见《可表现范畴》的补充。

## 关联

**可达范畴的极限与余极限.** 可达范畴 $\mathcal C$ 有所有小极限，当且仅当它有所有小余极限。给定小范畴 $I$，考虑把对象送到常值图表的对角函子

$$
\Delta_I\colon\mathcal C\longrightarrow\operatorname{Fun}(I,\mathcal C).
$$

从图表到常值图表的态射是余锥，反过来的态射是锥。因此，若 $\Delta_I$ 有左伴随，它就给出 $I$ 形图表的[[colimit|余极限]]。若 $\Delta_I$ 有右伴随，它就给出 $I$ 形图表的[[limit|极限]]。

若 $\mathcal C$ 有所有小极限，图表范畴也有，且逐点计算。又因为 $I$ 小，图表范畴可达。取 $\kappa$ 使得 $\mathcal C$ 是 $\kappa$-可达的，小 $\kappa$-滤过余极限也逐点计算。因此 $\Delta_I$ 可达且保持小极限，由解集的论证可知它有左伴随。

反过来，若 $\mathcal C$ 有所有小余极限，由可达性知它可表现。由于余极限逐点计算，$\Delta_I$ 保持小余极限，因而有右伴随。

## 补充

### 从一小族候选到始对象

设 $\mathcal E$ 局部小且有所有小极限。假设有一小族对象，使得对每个 $Z\in\mathcal E$，这族中总有一个对象能映到 $Z$。记这族对象所成的满子范畴为 $\mathcal S$，包含函子为 $j\colon\mathcal S\hookrightarrow\mathcal E$。由局部小性，$\mathcal S$ 本质小。

我们要证明 $j$ 共首。按共首判据，只须说明对每个 $Z$，逗号范畴 $(j\downarrow Z)$ 的几何实现可缩。这个范畴由所有 $S\to Z$ 组成，其中 $S\in\mathcal S$。由于它本质小，可以在俯范畴 $\mathcal E_{/Z}$ 中取这些对象和它们之间所有态射所成图表的极限 $P\to Z$。

由假设，可以选取 $S_0\in\mathcal S$ 和态射 $S_0\to P$。将极限锥的各条边与这条态射复合，就得到一个以 $S_0\to P\to Z$ 为顶点的锥。

![从 S₀ 到 P 的态射接上极限锥的一条边，得到从 S₀ 到 S 的态射，所有映射都在 Z 上](#fig-cone)
*当 $S\to Z$ 变化时，虚线给出相容的一族态射。因为 $\mathcal S$ 是满子范畴，整个新锥都落在 $(j\downarrow Z)$ 中。*

这就是从常值函子到恒等函子的自然变换。取几何实现后得到常值映射与恒等映射之间的同伦，故几何实现可缩。

由共首性，$\lim_{\mathcal S}j$ 就是 $\mathcal E$ 上恒等函子的极限。恒等函子的极限是始对象，故所求的始对象存在。

### 右伴随的可达性

设 $F\colon\mathcal C\rightleftarrows\mathcal D\colon G$ 是可达范畴之间的伴随，$F\dashv G$。取 $\mathcal C$ 的一小族 $\kappa$-紧生成元 $K$。取充分大的正则基数 $\lambda\ge\kappa$，使得两范畴都有小 $\lambda$-滤过余极限，且所有 $F(K)$ 都是 $\lambda$-紧的。因为这族对象是小的，可以为它们取同一个 $\lambda$。

给定 $\mathcal D$ 中的小 $\lambda$-滤过图表 $(Y_j)$，对每个生成元都有

$$
\begin{aligned}
\operatorname{Map}_{\mathcal C}(K,\operatorname{colim}_jG(Y_j))
&\simeq\operatorname{colim}_j\operatorname{Map}_{\mathcal C}(K,G(Y_j))\\
&\simeq\operatorname{colim}_j\operatorname{Map}_{\mathcal D}(F(K),Y_j)\\
&\simeq\operatorname{Map}_{\mathcal D}(F(K),\operatorname{colim}_jY_j)\\
&\simeq\operatorname{Map}_{\mathcal C}(K,G(\operatorname{colim}_jY_j)).
\end{aligned}
$$

第一步用到 $K$ 也是 $\lambda$-紧的，第三步用到 $F(K)$ 的 $\lambda$-紧性。由于每个对象都是生成元的余极限，从这些生成元出发的映射生象就能检验等价。因此比较态射

$$
\operatorname{colim}_jG(Y_j)\longrightarrow G(\operatorname{colim}_jY_j)
$$

是等价，故 $G$ 可达。

# adjoint functor theorem

Can we tell whether a functor $G$ has a [[adjunction|left adjoint]] before constructing one?

Consider the forgetful functor $U\colon\mathsf{Ab}\to\mathsf{Set}$. To find a left adjoint, we need an abelian group $F(X)$ and a map $\eta_X\colon X\to U(F(X))$ for each set $X$. Every map $a\colon X\to U(A)$ must then have a unique expression

$$
a=U(h)\circ\eta_X,\qquad h\colon F(X)\to A.
$$

First take $X=*$. The map $a$ picks out an element of $A$, also denoted by $a$. To find a factorization of $a$, consider the cyclic subgroup it generates. If $a$ has order $n$, this subgroup is isomorphic to $C_n=\mathbb Z/n\mathbb Z$. For an element of infinite order take $n=0$, so $C_0=\mathbb Z$.

![The map selecting a factors through the generator of a cyclic group via the homomorphism sending that generator to a](#fig-cyclic)
*The map $e_n$ picks out the image of $1$ in $C_n$. Taking $h$ to send this generator to $a$ makes the triangle commute.*

This gives a countable family of candidates $e_n$. Every $a$ factors through some $e_n$. The choice of $e_n$ may depend on $a$, and we do not require the factorization to be unique. Suppose we can find such a small family for each $X$ and we know that the forgetful functor preserves small limits. Can we deduce that a universal map exists?

## Statement and proof

**General adjoint functor theorem.** Let $\mathcal C,\mathcal D$ be locally small categories and suppose that $\mathcal D$ admits all small limits. A functor $G\colon\mathcal D\to\mathcal C$ admits a left adjoint if and only if it preserves all small limits and satisfies the **solution set condition**.

The solution set condition asks that for each $X\in\mathcal C$ we can choose a small family of maps

$$
\alpha_i\colon X\longrightarrow G(Y_i),\qquad i\in I,
$$

through which every $\alpha\colon X\to G(Y)$ factors as shown below.

![A map from X to G(Y) factors through one of the chosen maps αᵢ followed by G(h)](#fig-solution)
*Given $\alpha$, we ask only for an index $i$, a map $h\colon Y_i\to Y$ and a homotopy $G(h)\circ\alpha_i\simeq\alpha$.*

**Proof.** If $F\dashv G$, then $G$ preserves small limits as a right adjoint. For each $X$, the unit $\eta_X\colon X\to G(F(X))$ alone forms a solution set.

Conversely, fix $X$ and consider the comma category $(X\downarrow G)$. Its objects are pairs $(Y,\alpha)$ with $Y\in\mathcal D$ and $\alpha\colon X\to G(Y)$. A morphism from $(Y_i,\alpha_i)$ to $(Y,\alpha)$ consists of $h$ and the homotopy in the triangle. The solution set condition says that every object receives a morphism from some member of a fixed small family.

The comma category is locally small since both the map and the homotopy are chosen in small mapping animae. It also has all small limits. Given a small diagram $(Y_j,\alpha_j)$, first take the limit in $\mathcal D$. Since $G$ preserves this limit, the compatible maps $\alpha_j$ give a map

$$
X\longrightarrow\lim_j G(Y_j)\simeq G\Bigl(\lim_jY_j\Bigr).
$$

This gives the limit in the comma category.

A locally small category with all small limits has an [[initial-object|initial object]] if we can choose a small family of objects such that every object receives a map from some member of the family. We have just verified the hypotheses of this criterion for $(X\downarrow G)$. The supplement gives a proof of the criterion.

Write $(F(X),\eta_X)$ for an initial object of $(X\downarrow G)$. For each $\alpha\colon X\to G(Y)$, the fiber of the following map at $\alpha$ is the mapping anima from this initial object to $(Y,\alpha)$.

$$
\begin{aligned}
\operatorname{Map}_{\mathcal D}(F(X),Y)&\longrightarrow
\operatorname{Map}_{\mathcal C}(X,G(Y)),\\
h&\longmapsto G(h)\circ\eta_X.
\end{aligned}
$$

Every fiber is contractible, so the map is an equivalence. Thus $F(X)$ corepresents the functor $Y\mapsto\operatorname{Map}_{\mathcal C}(X,G(Y))$ for each $X$. By the Yoneda lemma the corepresenting objects assemble into a functor $F$, and $F\dashv G$.

## Examples

**Free abelian groups.** In ordinary categories the mapping animae are discrete, so the homotopy in the triangle amounts to an equality. For $X=*$ we used cyclic groups. For an arbitrary set $X$ and a map $a\colon X\to U(A)$, take the subgroup $B\subseteq A$ generated by $a(X)$.

![The map a factors through the underlying set of the subgroup B generated by its image](#fig-subgroup)
*The homomorphism $B\hookrightarrow A$ is the inclusion. For fixed $X$ the size of $B$ has a bound independent of $A$.*

Indeed, each element of $B$ is a finite integral linear combination of elements $a(x)$, so

$$
|B|\leq\max(\aleph_0,|X|).
$$

Fix a set of that cardinality. All abelian group structures on its subsets, together with maps from $X$ to the underlying sets, form a set.

Embed the underlying set of $B$ in the fixed set and transport the group structure and the map $X\to U(B)$ to the image. This gives one of the chosen pairs, so the family is a solution set.

Limits of abelian groups are computed on the underlying sets with operations defined componentwise. Thus $\mathsf{Ab}$ admits all small limits and $U$ preserves them. The theorem gives a left adjoint to $U$. For $X=*$, the candidate $e_0$ is already universal because a homomorphism from $\mathbb Z$ to $A$ is uniquely determined by the image of $1$.

**Failure of the solution set condition.** Order the small ordinals in reverse, so there is a map $\alpha\to\beta$ exactly when $\alpha\geq\beta$. The supremum of any small family of small ordinals is still small and gives the limit in this category. The unique functor to the terminal category preserves these limits.

For any small family $(\alpha_i)$ take $\beta=(\sup_i\alpha_i)+1$. No $\alpha_i$ maps to $\beta$. Thus the solution set condition fails and the functor has no left adjoint.

## Properties

**Accessibility and solution sets.** Suppose $\mathcal D,\mathcal C$ are [[accessible-category|accessible categories]]. If $G\colon\mathcal D\to\mathcal C$ is [[accessible-functor|accessible]], then for each $X\in\mathcal C$ we can choose a regular cardinal $\lambda$ and use $\lambda$-compact generators of $\mathcal D$ to find a solution set for $X$.

Every object of an accessible category is compact for some small infinite regular cardinal. Since $\mathcal D$ is $\lambda$-accessible for arbitrarily large regular cardinals $\lambda$, we can choose such a $\lambda$ for which $X$ is $\lambda$-compact and $G$ preserves small $\lambda$-filtered colimits.

Fix a small family of $\lambda$-compact generators for $\mathcal D$. Write an arbitrary object $Y$ as a small $\lambda$-filtered colimit $Y\simeq\operatorname{colim}_j K_j$ of these generators. Then

$$
\begin{aligned}
\operatorname{Map}_{\mathcal C}(X,G(Y))
&\simeq\operatorname{Map}_{\mathcal C}(X,\operatorname{colim}_jG(K_j))\\
&\simeq\operatorname{colim}_j\operatorname{Map}_{\mathcal C}(X,G(K_j)).
\end{aligned}
$$

Applying $\pi_0$, which preserves colimits, shows that the class of any map $\alpha\colon X\to G(Y)$ comes from some stage $j$. Thus $\alpha$ factors through $G(K_j)$ up to homotopy.

For each generator $K$ in the fixed family take one representative of each homotopy class of maps $X\to G(K)$. These representatives form the required small family. If $\mathcal D$ also has all small limits and $G$ preserves them, the general adjoint functor theorem gives a left adjoint to $G$.

**Presentable categories.** Suppose $\mathcal C$ and $\mathcal D$ are [[presentable-category|presentable]]. There are two useful criteria for a functor $G\colon\mathcal D\to\mathcal C$.

1. $G$ has a left adjoint if and only if it is accessible and preserves all small limits.

2. $G$ has a right adjoint if and only if it preserves all small colimits.

The solution set argument proves sufficiency in the first criterion. Conversely, right adjoints preserve limits, and the supplement explains why they are accessible here. For the second criterion it suffices that $\mathcal D$ be presentable and $\mathcal C$ locally small. The supplement on presentable categories constructs the right adjoint using presheaves.

## Connections

**Limits and colimits in accessible categories.** An accessible category $\mathcal C$ has all small limits if and only if it has all small colimits. For a small category $I$, consider the diagonal functor sending an object to the constant diagram

$$
\Delta_I\colon\mathcal C\longrightarrow\operatorname{Fun}(I,\mathcal C).
$$

A map from a diagram to a constant diagram is a cocone, and a map in the opposite direction is a cone. Thus, when they exist, the left and right adjoints of $\Delta_I$ compute [[colimit|colimits]] and [[limit|limits]] of $I$-shaped diagrams, respectively.

If $\mathcal C$ has all small limits, so does the diagram category, where limits are computed pointwise. The diagram category is accessible because $I$ is small. Choose $\kappa$ such that $\mathcal C$ is $\kappa$-accessible. Small $\kappa$-filtered colimits are also computed pointwise. Thus $\Delta_I$ is accessible and preserves small limits, so the solution set argument gives a left adjoint.

Conversely, if $\mathcal C$ has all small colimits, accessibility makes it presentable. Since colimits are computed pointwise, $\Delta_I$ preserves small colimits and therefore has a right adjoint.

## Supplements

### From a small family to an initial object

Let $\mathcal E$ be locally small and admit all small limits. Suppose a small family of objects has the property that each $Z\in\mathcal E$ receives a map from some member of the family. Write $j\colon\mathcal S\hookrightarrow\mathcal E$ for the inclusion of the full subcategory on this family. Local smallness makes $\mathcal S$ essentially small.

We claim that $j$ is coinitial. By the coinitiality criterion it suffices to show that the geometric realization of $(j\downarrow Z)$ is contractible for every $Z$. This comma category consists of the arrows $S\to Z$ with $S\in\mathcal S$. It is essentially small, so in the slice $\mathcal E_{/Z}$ we can take the limit $P\to Z$ of the inclusion of this comma category.

By hypothesis we can choose $S_0\in\mathcal S$ and a map $S_0\to P$. Precomposing the legs of the limit cone with this map gives a cone with vertex $S_0\to P\to Z$.

![The map from S₀ to P followed by a leg of the limit cone gives a map from S₀ to S over Z](#fig-cone)
*As $S\to Z$ varies, the dashed maps form a coherent family. Since $\mathcal S$ is full, the new cone lies entirely in $(j\downarrow Z)$.*

The cone gives a natural transformation from a constant functor to the identity. On geometric realization this gives a homotopy between a constant map and the identity, proving contractibility.

By coinitiality, $\lim_{\mathcal S}j$ computes the limit of the identity functor of $\mathcal E$. The limit of the identity functor is an initial object, as required.

### Accessibility of right adjoints

Let $F\colon\mathcal C\rightleftarrows\mathcal D\colon G$ be an adjunction between accessible categories with $F\dashv G$. Choose a small family of $\kappa$-compact generators $K$ of $\mathcal C$. Choose a regular cardinal $\lambda\ge\kappa$ large enough that both categories admit small $\lambda$-filtered colimits and that every $F(K)$ is $\lambda$-compact. A single $\lambda$ suffices because the family is small.

For a small $\lambda$-filtered diagram $(Y_j)$ in $\mathcal D$ and each generator we obtain

$$
\begin{aligned}
\operatorname{Map}_{\mathcal C}(K,\operatorname{colim}_jG(Y_j))
&\simeq\operatorname{colim}_j\operatorname{Map}_{\mathcal C}(K,G(Y_j))\\
&\simeq\operatorname{colim}_j\operatorname{Map}_{\mathcal D}(F(K),Y_j)\\
&\simeq\operatorname{Map}_{\mathcal D}(F(K),\operatorname{colim}_jY_j)\\
&\simeq\operatorname{Map}_{\mathcal C}(K,G(\operatorname{colim}_jY_j)).
\end{aligned}
$$

The first step uses the $\lambda$-compactness of $K$ and the third that of $F(K)$. Since every object is a colimit of generators, mapping out of the generators detects equivalences. It follows that the comparison map

$$
\operatorname{colim}_jG(Y_j)\longrightarrow G(\operatorname{colim}_jY_j)
$$

is an equivalence, so $G$ is accessible.

# 图源 / Figure sources

```tikz fig-cyclic
\begin{tikzcd}[column sep=3.2em,row sep=2.3em]
*\arrow[r,"e_n"]\arrow[dr,"a"'] & U(C_n)\arrow[d,dashed,"U(h)"]\\
& U(A)
\end{tikzcd}
```

```tikz fig-solution
\begin{tikzcd}[column sep=3.2em,row sep=2.3em]
X\arrow[r,"\alpha_i"]\arrow[dr,"\alpha"']&G(Y_i)\arrow[d,dashed,"G(h)"]\\
&G(Y)
\end{tikzcd}
```

```tikz fig-subgroup
\begin{tikzcd}[column sep=3.2em,row sep=2.3em]
X\arrow[r,"\bar a"]\arrow[dr,"a"'] & U(B)\arrow[d,hook,"U(\iota)"]\\
&U(A)
\end{tikzcd}
```

```tikz fig-cone
\begin{tikzcd}[column sep=2.7em,row sep=2.4em]
S_0\arrow[r,"u"]\arrow[dr,dashed,"\pi_S u"'] & P\arrow[d,"\pi_S"]\arrow[dr,"p"]&\\
& S\arrow[r,"s"']&Z
\end{tikzcd}
```
