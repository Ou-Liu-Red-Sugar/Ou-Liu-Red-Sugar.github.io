+++
order = 32
catalog_order = 66
related = ["filtered-category", "colimit", "finite-presentation", "ring-localization", "sifted-colimit", "accessible-functor", "phantom-map"]
glossary = ["I:filtered colimit"]
keywords = ["滤余极限", "Milnor 正合列", "Milnor exact sequence", "AB5"]

[[references]]
author = "The Stacks Project Authors"
title = "The Stacks Project"
url = "https://stacks.math.columbia.edu/tag/04AX"
lang = "en"
locators = [{locator = "§4.19, Lemma 4.19.2"}]

[[references]]
author = "The Stacks Project Authors"
title = "The Stacks Project"
url = "https://stacks.math.columbia.edu/tag/00QL"
lang = "en"
locators = [{locator = "Lemmas 10.127.1 and 10.127.3"}]

[[references]]
author = "The Stacks Project Authors"
title = "The Stacks Project"
url = "https://stacks.math.columbia.edu/tag/04HW"
lang = "en"
locators = [{locator = "§59.33"}]

[[references]]
author = "Animarium"
title = "Stable Homotopy Theory and Higher Algebra"
url = "https://animarium.org/stable-homotopy-higher-algebra/section/adjunctions/filtered-and-sifted-categories/index.html"
lang = "en"
locators = [{locator = "Theorem 22.6.3, Corollary 22.6.5"}]

[[references]]
author = "Animarium"
title = "Stable Homotopy Theory and Higher Algebra"
url = "https://animarium.org/stable-homotopy-higher-algebra/section/spectra-and-stable-infinity-categories/homology-and-cohomology-theories-represented-by-spectra/index.html"
lang = "en"
locators = [{locator = "Corollary 4.6.7"}]
+++

# 滤过余极限

$\frac12$ 属于环 $\mathbb Z[1/2]$，$\frac13$ 属于环 $\mathbb Z[1/3]$。要把这两个数相加，可以先把两个环都嵌入 $\mathbb Z[1/6]$。在这个环里，
$$
\frac12+\frac13=\frac56.
$$

任取有限多个分数，都可以这样找一个共同的分母。按整除关系排列正整数，$n\mid m$ 时有包含映射 $\mathbb Z[1/n]\hookrightarrow\mathbb Z[1/m]$。这些环的并就是 $\mathbb Q$。

要给出环同态 $\mathbb Q\to R$，可以先在每个 $\mathbb Z[1/n]$ 上给出环同态。只要它们与包含映射相容，同一个分数无论在哪一项里取像，结果都一样。这就给出了一个滤过余极限。
$$
\operatorname*{colim}_{n\in(\mathbb Z_{\ge1},\,\mid)}\mathbb Z[1/n]\cong\mathbb Q.
$$

## 定义

设 $I$ 是小[[filtered-category|滤过范畴]]，$D\colon I\to\mathcal C$ 是图表。若 $D$ 的[[colimit|余极限]]存在，就称它为**滤过余极限**。记这个余极限为 $L$。按余极限的泛性质，对任意 $T\in\mathcal C$，与余锥的各分量复合给出自然等价
$$
\operatorname{Map}_{\mathcal C}(L,T)
\xrightarrow{\sim}\lim_{i\in I^{\mathrm{op}}}\operatorname{Map}_{\mathcal C}(D(i),T).
$$

## 例子

**集合、环和模.** 开头的环都是 $\mathbb Q$ 的子环。若过渡映射不一定是单射，怎样判断两个代表元给出同一元素？

设 $I$ 是经典滤过范畴，$D$ 取值于集合、交换环或 $R$-模的经典范畴。此时映射生象是静止的，相容性只涉及等式。底层集合可写成
$$
L=\left(\coprod_{i\in I}D(i)\right)\!/\sim.
$$
这里取的是集合的无交并。对 $x\in D(i)$ 和 $y\in D(j)$，有 $(i,x)\sim(j,y)$ 当且仅当存在下图中的 $u,v$，使 $D(u)(x)=D(v)(y)$。

![指标 i 和 j 映到 k，j 和 l 映到 m。在更后的一项 t 中，两条从 j 出发的复合相等。](#fig-trans)
*检验传递性时，滤过性给出虚线箭头，使 $av=bw$。*

再取 $z\in D(\ell)$，设它与 $y\in D(j)$ 在 $D(m)$ 中的像相同。由于 $y$ 经两条路在 $D(t)$ 中的像相同，$x,z$ 的像也相同。这就证明了传递性。环和模里的加法也可以在同一项中做。
$$
[i,x]+[j,y]=[k,D(u)(x)+D(v)(y)].
$$
对两种选择所涉及的有限图表再取余锥，便知和的类与选择无关。乘法和纯量乘法也同理。

## 性质

**紧对象.** 泛性质描述从 $L$ 映出去的态射。反过来，给定 $B\to L$，能否在某一项中找到它？若 $\mathcal C$ 有小滤过余极限，且对每个小滤过图表 $D$，下列映射都是等价，就称 $B$ 是[[compact-object|紧对象]]。
$$
\operatorname*{colim}_{i\in I}\operatorname{Map}_{\mathcal C}(B,D(i))
\longrightarrow\operatorname{Map}_{\mathcal C}(B,L).
$$
取 $\pi_0$ 就得到所问的分解。映射生象的等价还控制这些映射之间的同伦。

**有限表现.** 设 $R$ 是交换环。在经典交换 $R$-代数范畴中，紧对象恰好是[[finite-presentation|有限表现]]的代数。设
$$
B=R[t_1,\ldots,t_d]/(f_1,\ldots,f_s).
$$
给定 $f\colon B\to L$，先在同一项中为各个生成元的像选出代表元，得到 $\tilde g$。

![多项式环经 q 映满 B，左边虚线到所选那一项，第二条虚线从 B 到后一项，它与余锥分量复合给出 f。](#fig-1)
*$u$ 把 $\tilde g(f_1),\ldots,\tilde g(f_s)$ 同时映为零，故 $u\tilde g$ 经由 $q$ 分解。*

这些关系在 $L$ 中都成立，每条关系因而都在某一项中成立。关系只有有限条，滤过性就保证能选到图中的 $u$。若两个同态在余极限中相等，同样只需让有限多个生成元的像在同一项中分别相等。对经典 $R$-模也有同样的判据，这时有限表现指正合列 $R^s\to R^d\to B\to0$，其中 $s,d$ 有限。

反过来，每个交换 $R$-代数 $B$ 都是有限表现的 $R$-代数的滤过余极限。若 $B$ 紧，$\operatorname{id}_B$ 就经由某一项 $P$ 分解。
$$
B\xrightarrow{s}P\xrightarrow{r}B,\qquad rs=\operatorname{id}_B.
$$
设 $p_1,\ldots,p_d$ 生成 $P$。在 $P$ 的有限表现中再添上 $p_j=sr(p_j)$ 这 $d$ 条关系，就得到 $B$ 的有限表现。事实上，在这个商代数中每个元素都等于它在 $sr$ 下的像，故 $r,s$ 诱导一对互逆的同构。

**无穷多条关系.** 设 $k$ 为域，令 $R \coloneqq k[x_1, x_2, \dots]$。考虑商代数 $A_m \coloneqq R/(x_1, \dots, x_m)$（$m \ge 1$）和它们之间的商映射。每个多项式只含有限多个变元，所以 $\operatorname{colim}_{m \ge 1} A_m \cong k$。令 $B \coloneqq R/(x_1, x_2, \dots) \cong k$。所有 $x_j$ 在 $B$ 中都为零，但对每个 $m$，$A_m$ 中仍有 $x_{m+1} \neq 0$。因此不存在从 $B$ 到 $A_m$ 的 $R$-代数同态，故
$$
\begin{aligned}
\operatorname*{colim}_m\operatorname{Hom}_{R\text{-alg}}(B,A_m)&=\varnothing,\\
\operatorname{Hom}_{R\text{-alg}}(B,\operatorname*{colim}_m A_m)&=\{\operatorname{id}_k\}.
\end{aligned}
$$

**有限极限.** 在生象和集合中，滤过余极限与有限极限交换。在模范畴和交换群层范畴中，滤过余极限保持短正合列，这是 Grothendieck 的 AB5 性质。

**同伦群.** 对带基点生象的滤过图表 $(X_i,x_i)$，记余极限的基点为 $x$。由带基点球面 $S^n$ 的紧性，
$$
\operatorname{colim}_{i\in I}\pi_n(X_i,x_i)\xrightarrow{\sim}\pi_n\!\left(\operatorname{colim}_{i\in I}X_i,x\right)\qquad(n\ge 0).
$$
当 $n=0$ 时，这是带基点集合之间的双射。

**余极限与张量积.** 若范畴有小余极限，由伴随关系 $\operatorname{colim}_I \dashv \Delta$ 可知，取滤过余极限与取其他余极限可以交换，例如直和与余等化子。对固定的 $R$-模 $M$，函子 $M\otimes_R-$ 也保持余极限，故
$$
M\otimes_R(\operatorname*{colim}_I N_i)\cong\operatorname*{colim}_I(M\otimes_R N_i).
$$

## 关联

**点的邻域.** 对交换环的滤过图表取 $\operatorname{Spec}$，得到仿射概形的余滤过图表，且有
$$
\operatorname{Spec}(\operatorname{colim}_I A_i) \cong \lim_{I^{\mathrm{op}}} \operatorname{Spec} A_i.
$$
取 $\mathfrak p\in\operatorname{Spec} A$ 的主开邻域，极限就是 $\operatorname{Spec} A_{\mathfrak p}$。改取带指定提升且保持剩余域的仿射平展邻域，得到 Hensel 化的谱。固定一个几何点并取它的仿射平展邻域，则得到严格 Hensel 化的谱。

**可达函子.** 可达范畴之间的函子若对某个无限正则基数 $\kappa$ 保持 $\kappa$-滤过余极限，就称为[[accessible-functor|可达函子]]。在小范畴 $\mathcal C_0$ 的自由滤过余极限完备化 $\operatorname{Ind}(\mathcal C_0)$ 中，可表函子是紧生成元。

## 补充

### 集合中的有限极限与可数积

**比较映射.** 设 $I$ 是小滤过经典范畴，$J$ 是只有有限多个对象和有限多条态射的经典范畴。对 $D \colon I \times J \to \mathsf{Set}$，逐个取坐标得到
$$
\begin{aligned}
\Phi\colon{}&\operatorname{colim}_{i \in I} \lim_{j \in J} D(i, j) \longrightarrow \lim_{j \in J} \operatorname{colim}_{i \in I} D(i, j),\\
&[i,\, (x_j)_{j \in J}] \longmapsto ([i, x_j])_{j \in J}.
\end{aligned}
$$

**满射.** 在右边取一个相容族 $([i_j, x_j])_{j \in J}$。由于 $J$ 只有有限多个对象，可将各个代表元映到同一阶段 $i_0 \in I$，记为 $(y_j)_{j \in J}$。对每条箭头 $\alpha \colon j \to j'$，都有 $[i_0, D(\operatorname{id}_{i_0}, \alpha)(y_j)] = [i_0, y_{j'}]$。也就是说，这两个代表元沿两条箭头 $i_0\rightrightarrows k_\alpha$ 映到同一个元素。把每条 $\alpha$ 对应的平行态射放到同一张图里，再取余锥。

![从 i₀ 到每个 kα 都有一对平行态射。每一对与通向 i₁ 的虚线复合后都得到同一条 h。](#fig-cocone)
*每个三角形给出同一条 $h\colon i_0\to i_1$，故所有相容等式在第 $i_1$ 项同时成立。*

此时得到的族属于 $\lim_{j \in J} D(i_1, j)$，且映到原来的相容族，故 $\Phi$ 满射。

**单射.** 对左边的两个元素，先在同一阶段 $i$ 选取代表元。若它们在右边的像相同，则对每个 $j$，两个代表元的第 $j$ 个分量可以沿一对箭头 $i\rightrightarrows m_j$ 映到同一元素。对这些箭头组成的有限图表取余锥，就得到一条 $i\to i_2$，使所有分量同时相等。因此左边的两个元素相同。

**可数积.** 把 $J$ 换成可数离散集 $\mathbb{N}$。取 $I = (\mathbb{N}, \le)$，令 $D(i, n) \coloneqq \{0, 1, \dots, i\}$，过渡映射为包含。每个坐标的余极限是 $\mathbb{N}$，然而在第 $i$ 项中，所有坐标都以 $i$ 为上界。故
$$
\bigcup_i\{0,\ldots,i\}^{\mathbb N}\subsetneq\mathbb N^{\mathbb N},
$$
其中数列 $(0, 1, 2, \dots) \in \mathbb{N}^{\mathbb{N}}$ 属于右边，却不属于左边。

![第 2 项的上界是 2，红色数列在第 3 个正整数处越过上界。](#fig-2)
*绿色区域表示第 $i_1$ 项的上界。$\{0,\dots,i_1\}^{\mathbb{N}}$ 中的数列都满足 $a_n\le i_1$，红色的数列 $a_n = n$ 则没有统一上界。*

### 同伦类与幻影映射

**Milnor 正合列与幻影映射.** 设 $\mathcal{C}$ 是局部小的稳定范畴，例如 $\mathsf{Sp}$ 或 $\mathcal{D}(R)$，且序列 $X_0\to X_1\to\cdots$ 的余极限 $\operatorname{colim}_n X_n$ 存在。令 $Y\in\mathcal C$，记 $[X,Y]=\pi_0\operatorname{Map}_{\mathcal C}(X,Y)$。对映射谱组成的塔应用 Milnor 正合列，得到
$$
\begin{aligned}
0\longrightarrow {\lim_n}^1 &\pi_1\operatorname{Map}_{\mathcal C}(X_n,Y)\\
\longrightarrow{}&[\operatorname*{colim}_n X_n,Y]\\
\longrightarrow{}&\lim_n[X_n,Y]\longrightarrow0.
\end{aligned}
$$
左端 ${\lim}^1$ 项的像由限制到每个 $X_n$ 都为零的态射组成。再设 $\mathcal C$ 有小滤过余极限。从紧对象到 $\operatorname{colim}_n X_n$ 的态射总能经由某个 $X_n$ 分解。因此，$\lim^1$ 项的像中每条态射与任何从紧对象出发的态射预复合都为零，因而是[[phantom-map|幻影映射]]。若各项 $X_n$ 都紧，反过来也成立。

# filtered colimit

The fraction $\frac12$ belongs to $\mathbb Z[1/2]$ and $\frac13$ to $\mathbb Z[1/3]$. To add them, embed both rings in $\mathbb Z[1/6]$, where
$$
\frac12+\frac13=\frac56.
$$

Any finite list of fractions admits a common denominator. Order the positive integers by divisibility. Whenever $n\mid m$ we have an inclusion $\mathbb Z[1/n]\hookrightarrow\mathbb Z[1/m]$. The union of these rings is $\mathbb Q$.

To specify a ring map $\mathbb Q\to R$, we can give a map from each $\mathbb Z[1/n]$ to $R$. Compatibility with the inclusions ensures that the image of a fraction is independent of the stage we choose. This gives a filtered colimit.
$$
\operatorname*{colim}_{n\in(\mathbb Z_{\ge1},\,\mid)}\mathbb Z[1/n]\cong\mathbb Q.
$$

## Definition

Let $I$ be a small [[filtered-category|filtered category]] and $D\colon I\to\mathcal C$ a diagram. The [[colimit]] of $D$, when it exists, is called a **filtered colimit**. Write $L$ for this colimit. By its universal property, composition with the components of the cocone gives a natural equivalence for every $T\in\mathcal C$.
$$
\operatorname{Map}_{\mathcal C}(L,T)
\xrightarrow{\sim}\lim_{i\in I^{\mathrm{op}}}\operatorname{Map}_{\mathcal C}(D(i),T).
$$

## Examples

**Sets, rings and modules.** The rings above are subrings of $\mathbb Q$. What happens if the transition maps need not be injective? When do two representatives define the same element?

Suppose $I$ is an ordinary filtered category and $D$ takes values in the ordinary category of sets, commutative rings or $R$-modules. Mapping animae are discrete, so compatibility reduces to equalities. The underlying set is
$$
L=\left(\coprod_{i\in I}D(i)\right)\!/\sim.
$$
Here the coproduct is a disjoint union of sets. For $x\in D(i)$ and $y\in D(j)$, put $(i,x)\sim(j,y)$ if there are arrows $u,v$ as below with $D(u)(x)=D(v)(y)$.

![The indices i and j map to k, and j and l map to m. The two composites from j to t agree.](#fig-trans)
*To prove transitivity, use filteredness to obtain the dashed arrows with $av=bw$.*

Now suppose $z\in D(\ell)$ and $y\in D(j)$ have the same image in $D(m)$. The two images of $y$ in $D(t)$ coincide. Hence $x$ and $z$ agree there as well. This proves transitivity. For rings and modules the same common-stage calculation gives addition.
$$
[i,x]+[j,y]=[k,D(u)(x)+D(v)(y)].
$$
A cocone over the finite diagram relating two choices shows that the sum is independent of those choices. The same argument applies to multiplication and scalar multiplication.

## Properties

**Compact objects.** The universal property describes maps out of $L$. In the other direction, does a given map $B\to L$ come from some stage? If $\mathcal C$ admits small filtered colimits, an object $B$ is [[compact-object|compact]] if the following map is an equivalence for every small filtered diagram $D$.
$$
\operatorname*{colim}_{i\in I}\operatorname{Map}_{\mathcal C}(B,D(i))
\longrightarrow\operatorname{Map}_{\mathcal C}(B,L).
$$
Passing to $\pi_0$ gives the desired factorization up to homotopy. The equivalence of mapping animae also accounts for homotopies between maps.

**Finite presentation.** Let $R$ be a commutative ring. In the ordinary category of commutative $R$-algebras the compact objects are precisely the [[finite-presentation|finitely presented]] ones. Suppose
$$
B=R[t_1,\ldots,t_d]/(f_1,\ldots,f_s).
$$
Given $f\colon B\to L$, choose representatives of the images of the finitely many generators at a common stage. This gives $\tilde g$.

![The polynomial ring surjects onto B by q. The first dashed arrow lands at the initial choice of stage. The second factors f through a later stage.](#fig-1)
*The map $u$ kills all of $\tilde g(f_1),\ldots,\tilde g(f_s)$, so $u\tilde g$ factors through $q$.*

Each relation holds in $L$ and hence at some stage. There are only finitely many relations, so filteredness supplies a single $u$ as in the diagram. If two maps agree in the colimit, it likewise suffices to make their values on finitely many generators agree at a common stage. The same criterion holds for ordinary $R$-modules, where a finite presentation is an exact sequence $R^s\to R^d\to B\to0$ with $s,d$ finite.

Conversely, every commutative $R$-algebra $B$ is a filtered colimit of finitely presented $R$-algebras. If $B$ is compact, its identity factors through one such algebra $P$.
$$
B\xrightarrow{s}P\xrightarrow{r}B,\qquad rs=\operatorname{id}_B.
$$
Take generators $p_1,\ldots,p_d$ of $P$. Adjoin the $d$ relations $p_j=sr(p_j)$ to a finite presentation of $P$. Every element of $P$ now agrees with its image under $sr$, so $r$ and $s$ induce inverse isomorphisms between the quotient and $B$.

**Infinitely many relations.** Infinitely many equations may hold simultaneously in the colimit even though no single stage satisfies them all. For a field $k$ and $R \coloneqq k[x_1, x_2, \dots]$, set $A_m \coloneqq R/(x_1, \dots, x_m)$ ($m \ge 1$). Every polynomial uses finitely many variables, so $\operatorname{colim}_{m \ge 1} A_m \cong k$. Yet for the infinitely presented $R$-algebra $B \coloneqq R/(x_1, x_2, \dots) \cong k$, $x_{m+1} \neq 0$ in $A_m$ for all $m$, so $\operatorname{Hom}_{\mathsf{Alg}_R}(B,-)$ does not commute with the filtered colimit.
$$
\begin{aligned}
\operatorname*{colim}_m\operatorname{Hom}_{R\text{-alg}}(B,A_m)&=\varnothing,\\
\operatorname{Hom}_{R\text{-alg}}(B,\operatorname*{colim}_m A_m)&=\{\operatorname{id}_k\}.
\end{aligned}
$$

**Finite limits.** In animae and sets, filtered colimits commute with finite limits. Filtered colimits of modules and of sheaves of abelian groups preserve short exact sequences, Grothendieck's AB5 property.

**Homotopy groups.** For a filtered diagram of pointed animae $(X_i,x_i)$, write $x$ for the induced basepoint of the colimit. Compactness of the pointed sphere $S^n$ gives
$$
\operatorname{colim}_{i\in I}\pi_n(X_i,x_i)\xrightarrow{\sim}\pi_n\!\left(\operatorname{colim}_{i\in I}X_i,x\right)\qquad(n\ge 0).
$$
For $n=0$ this is a bijection of pointed sets.

**Colimits and tensor products.** In a category with small colimits, the adjunction $\operatorname{colim}_I \dashv \Delta$ shows that filtered colimits commute with other colimits, including direct sums and coequalizers. For a fixed $R$-module $M$, the functor $M\otimes_R-$ also preserves colimits, giving
$$
M\otimes_R(\operatorname*{colim}_I N_i)\cong\operatorname*{colim}_I(M\otimes_R N_i).
$$

## Connections

**Neighborhoods of a point.** Applying $\operatorname{Spec}$ to a filtered diagram of rings gives a cofiltered diagram of affine schemes, with
$$
\operatorname{Spec}(\operatorname{colim}_I A_i) \cong \lim_{I^{\mathrm{op}}} \operatorname{Spec} A_i.
$$
The limit of principal open neighborhoods of $\mathfrak p\in\operatorname{Spec} A$ is $\operatorname{Spec} A_{\mathfrak p}$. Affine étale neighborhoods with a chosen lift inducing an isomorphism of residue fields give the spectrum of the henselization. Affine étale neighborhoods of a chosen geometric point give the spectrum of the strict henselization.

**Accessible functors.** A functor between accessible categories is [[accessible-functor|accessible]] if it preserves $\kappa$-filtered colimits for some infinite regular cardinal $\kappa$. In the free completion $\operatorname{Ind}(\mathcal C_0)$ of a small category $\mathcal C_0$ under filtered colimits, the representables form a family of compact generators.

## Supplements

### Finite limits and countable products in sets

**The comparison map.** Let $I$ be a small filtered ordinary category and $J$ an ordinary category with finitely many objects and morphisms. For $D \colon I \times J \to \mathsf{Set}$, coordinate projections give the canonical comparison map
$$
\begin{aligned}
\Phi\colon{}&\operatorname{colim}_{i \in I} \lim_{j \in J} D(i, j) \longrightarrow \lim_{j \in J} \operatorname{colim}_{i \in I} D(i, j),\\
&[i,\, (x_j)_{j \in J}] \longmapsto ([i, x_j])_{j \in J}.
\end{aligned}
$$

**Surjectivity.** Choose a compatible family $([i_j, x_j])_{j \in J}$ on the right. Since $J$ has finitely many objects, take the representatives to a common stage $i_0 \in I$ and denote their images by $(y_j)_{j \in J}$. For each $\alpha \colon j \to j'$ we have $[i_0, D(\operatorname{id}_{i_0}, \alpha)(y_j)] = [i_0, y_{j'}]$. The two representatives therefore agree after transport along some pair $i_0\rightrightarrows k_\alpha$. Form a single diagram with one pair for each $\alpha$ and take a cocone.

![Each pair of parallel arrows from the common stage to a vertex kα composes with the dashed arrow to give h.](#fig-cocone)
*Every triangle yields the same arrow $h\colon i_0\to i_1$. Thus all the compatibility conditions hold at stage $i_1$.*

The resulting family in $\lim_{j \in J} D(i_1, j)$ maps to the original one.

**Injectivity.** Represent two elements on the left at a common stage $i$. If their images on the right agree, then for each $j$ the two $j$th coordinates agree after transport along a pair $i\rightrightarrows m_j$. A cocone on the finite diagram of all these arrows gives a single $i\to i_2$ at which every coordinate agrees. The original two elements on the left are therefore equal.

**Countable products.** Replace $J$ by the countable discrete set $\mathbb{N}$. Take $I = (\mathbb{N}, \le)$ and $D(i, n) \coloneqq \{0, 1, \dots, i\}$ with the inclusions as transition maps. The colimit at each coordinate is $\mathbb{N}$, but at stage $i$ every coordinate is bounded by $i$. Thus
$$
\bigcup_i\{0,\ldots,i\}^{\mathbb N}\subsetneq\mathbb N^{\mathbb N},
$$
where $(0, 1, 2, \dots) \in \mathbb{N}^{\mathbb{N}}$ belongs to the right side but not the left.

![The red sequence exceeds the bound for stage 2 at index 3.](#fig-2)
*At any single stage $i_1$, the product $\{0,\dots,i_1\}^{\mathbb{N}}$ covers only bounded sequences inside the shaded strip, whereas the diagonal sequence $a_n = n$ escapes every finite stage.*

### Homotopy classes and phantom maps

**Milnor's exact sequence and phantom maps.** Let $\mathcal{C}$ be a locally small stable category such as $\mathsf{Sp}$ or $\mathcal{D}(R)$ and suppose $X_0\to X_1\to\cdots$ has a colimit $\operatorname{colim}_n X_n$. For $Y\in\mathcal C$, write $[X,Y]=\pi_0\operatorname{Map}_{\mathcal C}(X,Y)$. Applying the Milnor sequence to the tower of mapping spectra gives
$$
\begin{aligned}
0\longrightarrow {\lim_n}^1 &\pi_1\operatorname{Map}_{\mathcal C}(X_n,Y)\\
\longrightarrow{}&[\operatorname*{colim}_n X_n,Y]\\
\longrightarrow{}&\lim_n[X_n,Y]\longrightarrow0.
\end{aligned}
$$
The image of the ${\lim}^1$ term consists of maps restricting to zero on every $X_n$. Now suppose $\mathcal C$ admits small filtered colimits. Any map from a compact object to $\operatorname{colim}_n X_n$ factors through some $X_n$, so precomposition with it kills every map in this image. These are therefore [[phantom-map|phantom maps]]. If all $X_n$ are compact, the converse also holds.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[row sep=2.6em, column sep=3.0em]
R[t_1,\dots,t_d] \arrow[r, twoheadrightarrow, "q"] \arrow[d, dashed, "{\exists\,\tilde{g}}"'] & B \arrow[dr, "f"] \arrow[d, dashed, "{\exists\,\tilde{f}}" description] & \\
D(i_0) \arrow[r, "u"'] & D(i_1) \arrow[r, "{\iota_{i_1}}"'] & {\operatorname{colim}_{i \in I} D(i)}
\end{tikzcd}
```

```tikz fig-2 zh
\begin{tikzpicture}[>=stealth, scale=0.82]
  \fill[teal!8] (0,0) rectangle (5.6,2.0);
  \draw[teal!65!black, thick, dashed] (0,2.0) -- (5.6,2.0)
    node[right, font=\scriptsize, text=teal!65!black] {$\text{上界}\; i_1 = 2$};
  \draw[->, thick, black!75] (0,0) -- (6.0,0) node[right, font=\small] {$n \in \mathbb{N}$};
  \draw[->, thick, black!75] (0,0) -- (0,4.3) node[above, font=\small] {$a_n$};
  \foreach \x in {0,1,2,3,4} {
    \draw[black!40] (\x+0.5,-0.08) -- (\x+0.5,0.08);
    \node[below, font=\scriptsize] at (\x+0.5,-0.08) {$\x$};
  }
  \foreach \y in {0,1,2,3} {
    \draw[black!40] (-0.08,\y) -- (0.08,\y);
    \node[left, font=\scriptsize] at (-0.08,\y) {$\y$};
  }
  \draw[teal!65!black, thick] (0.5,1) -- (1.5,2) -- (2.5,0) -- (3.5,2) -- (4.5,1) -- (5.3,1.6);
  \foreach \p in {(0.5,1),(1.5,2),(2.5,0),(3.5,2),(4.5,1)} {
    \fill[teal!65!black] \p circle (2.2pt);
  }
  \draw[red!62!black, very thick] (0.5,0) -- (1.5,1) -- (2.5,2) -- (3.5,3) -- (4.3,3.8);
  \foreach \p in {(0.5,0),(1.5,1),(2.5,2),(3.5,3)} {
    \fill[red!62!black] \p circle (2.3pt);
  }
  \node[right, font=\scriptsize, text=red!62!black] at (3.65,3.25) {$(n)_{n\in\mathbb N} \notin \bigcup_i \{0,\dots,i\}^{\mathbb{N}}$};
\end{tikzpicture}
```

```tikz fig-2 en
\begin{tikzpicture}[>=stealth, scale=0.82]
  \fill[teal!8] (0,0) rectangle (5.6,2.0);
  \draw[teal!65!black, thick, dashed] (0,2.0) -- (5.6,2.0)
    node[right, font=\scriptsize, text=teal!65!black] {$\text{bound}\; i_1 = 2$};
  \draw[->, thick, black!75] (0,0) -- (6.0,0) node[right, font=\small] {$n \in \mathbb{N}$};
  \draw[->, thick, black!75] (0,0) -- (0,4.3) node[above, font=\small] {$a_n$};
  \foreach \x in {0,1,2,3,4} {
    \draw[black!40] (\x+0.5,-0.08) -- (\x+0.5,0.08);
    \node[below, font=\scriptsize] at (\x+0.5,-0.08) {$\x$};
  }
  \foreach \y in {0,1,2,3} {
    \draw[black!40] (-0.08,\y) -- (0.08,\y);
    \node[left, font=\scriptsize] at (-0.08,\y) {$\y$};
  }
  \draw[teal!65!black, thick] (0.5,1) -- (1.5,2) -- (2.5,0) -- (3.5,2) -- (4.5,1) -- (5.3,1.6);
  \foreach \p in {(0.5,1),(1.5,2),(2.5,0),(3.5,2),(4.5,1)} {
    \fill[teal!65!black] \p circle (2.2pt);
  }
  \draw[red!62!black, very thick] (0.5,0) -- (1.5,1) -- (2.5,2) -- (3.5,3) -- (4.3,3.8);
  \foreach \p in {(0.5,0),(1.5,1),(2.5,2),(3.5,3)} {
    \fill[red!62!black] \p circle (2.3pt);
  }
  \node[right, font=\scriptsize, text=red!62!black] at (3.65,3.25) {$(n)_{n\in\mathbb N} \notin \bigcup_i \{0,\dots,i\}^{\mathbb{N}}$};
\end{tikzpicture}
```

```tikz fig-trans
\begin{tikzcd}[column sep=1.4em,row sep=1.8em]
i \arrow[dr,"u"'] && j \arrow[dl,"v"] \arrow[dr,"w"'] && \ell \arrow[dl] \\
& k \arrow[dr,dashed,"a"'] && m \arrow[dl,dashed,"b"] & \\
&& t &&
\end{tikzcd}
```

```tikz fig-cocone
\begin{tikzcd}[column sep=2.9em,row sep=1.5em]
& k_\alpha \arrow[dr,dashed] & \\
i_0 \arrow[ur,shift left=.6ex] \arrow[ur,shift right=.6ex]
\arrow[rr,dashed,"h" near start] \arrow[dr,shift left=.6ex] \arrow[dr,shift right=.6ex]
& {} & i_1\\
& k_\beta \arrow[ur,dashed] &
\end{tikzcd}
```
