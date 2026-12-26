+++
order = 25
catalog_order = 30
related = ["limit", "join-and-cone", "pushout", "coproduct", "coequalizer", "geometric-realization-simplicial", "filtered-colimit"]
glossary = ["I:colimit"]
keywords = ["余锥", "共尾函子", "cofinal functor", "cocone"]
tags = ["G3UZ","G279"]

[[references]]
author = "Rune Haugseng"
title = "Yet another introduction to ∞-categories"
url = "https://runegha.folk.ntnu.no/naivecat_web.pdf"
lang = "en"
locators = [{page = 125, locator = "Definition 6.5.2"}, {page = 128, locator = "Theorem 6.5.13"}]

[[references]]
author = "Jacob Lurie"
title = "Higher Topos Theory"
url = "https://people.math.harvard.edu/~lurie/papers/HTT.pdf"
lang = "en"
locators = [{page = 314, locator = "Proposition 4.4.2.6"}]

[[references]]
author = "Aaron Mazel-Gee"
title = "All about the Grothendieck construction"
url = "https://arxiv.org/pdf/1510.03525"
lang = "en"
locators = [{page = 31, locator = "Theorem 5.8"}, {page = 32, locator = "Remark 5.9"}]

[[references]]
author = "Animarium"
title = "Stable Homotopy Theory and Higher Algebra"
url = "https://animarium.org/stable-homotopy-higher-algebra/section/adjunctions/filtered-and-sifted-categories/index.html"
lang = "en"
locators = [{locator = "Theorem 22.6.3"}]
+++

# 余极限

把正整数按整除关系排成偏序集，规定 $a\mid b$ 时有一条从 $a$ 到 $b$ 的箭头。于是从 $6$ 和 $10$ 都有箭头指向 $T$，恰好表示 $T$ 是它们的公倍数。

![从 6 和 10 指向公倍数 T 的两条箭头经由 30 分解。](#fig-lcm)
*$30$ 是最小公倍数，所以对每个这样的 $T$，图中都有唯一的虚线箭头。*

这就说 $30$ 是由 $6$ 和 $10$ 组成的离散图表的**余极限**。若指标范畴中还有态射 $\alpha\colon i\to j$，就要给出从 $D(i)$ 直接到 $T$ 的态射与经 $D(\alpha)$ 到 $T$ 的复合之间的同伦。这样的相容性还要顾及图表中所有更长的复合。

## 定义

设 $I$ 是小范畴，$D\colon I\to\mathcal C$ 是[[diagram|图表]]。记常值图表函子为 $\Delta\colon\mathcal C\to\operatorname{Fun}(I,\mathcal C)$。从 $D$ 到 $\Delta T$ 的自然变换称为以 $T$ 为顶点的**余锥**。记这些余锥组成的生象为
$$
\operatorname{Cocone}(D,T)
=\operatorname{Map}_{\operatorname{Fun}(I,\mathcal C)}(D,\Delta T).
$$
给定余锥 $\eta\colon D\to\Delta L$，若对每个 $T\in\mathcal C$，下列映射都是等价，就称 $(L,\eta)$ 为 $D$ 的**余极限**，记作 $L=\operatorname{colim}_I D$。
$$
\begin{aligned}
\operatorname{Map}_{\mathcal C}(L,T)&\longrightarrow\operatorname{Cocone}(D,T),\\
h&\longmapsto(\Delta h)\circ\eta.
\end{aligned}
$$

![沿指标态射 α，图中从 D(i) 和 D(j) 到 T 的两条边都经 L 分解。](#fig-1)
*图中只画出一条 $\alpha\colon i\to j$。给定余锥 $u$ 后，虚线 $h$ 连同余锥之间的同伦 $(\Delta h)\eta\simeq u$ 组成可缩生象。*

## 等价刻画

**余锥范畴.** 记 $\mathcal F=\operatorname{Fun}(I,\mathcal C)$。[[undercategory|仰范畴]] $\mathcal F_{D/}$ 的对象是从 $D$ 出发的自然变换。再把终点限制为带有指定顶点的常值图表，就得到余锥范畴。

![余锥范畴是取终点的函子沿常值图表函子的拉回。](#fig-cocone)
*左边的函子只记余锥的顶点。右边的函子取自然变换的终点。*

从 $(L,\eta)$ 到 $(T,u)$ 的映射生象正是定义中的映射在 $u$ 处的纤维。因此 $(L,\eta)$ 是余极限当且仅当它是余锥范畴的[[initial-object|始对象]]。

也可以给 $I$ 添一个终对象 $\infty$。把 $D$ 延拓到[[join-and-cone|范畴联接]] $I^\rhd=I\star\{\infty\}$，就给出一个余锥，顶点是 $\infty$ 处的值。

**伴随.** 若所有 $I$ 形图表都有余极限，定义中的自然等价给出伴随
$$
\operatorname{colim}_I\colon\operatorname{Fun}(I,\mathcal C)
\rightleftarrows\mathcal C:\Delta,\qquad
\operatorname{colim}_I\dashv\Delta.
$$

## 例子

**经典范畴.** 若 $\mathcal C$ 是经典范畴，映射生象静止。给出余锥只需给出一族 $u_i\colon D(i)\to T$，对每条 $\alpha\colon i\to j$ 满足
$$
u_j D(\alpha)=u_i.
$$
等式一旦成立，相容同伦的选择就可缩。因此余极限要求对每个余锥 $u$ 都有唯一的 $h\colon L\to T$ 使 $h\eta_i=u_i$ 对所有 $i$ 成立。

**尖点曲线的坐标环.** 设 $k$ 是域，$R$ 是交换 $k$-代数。在经典交换 $k$-代数范畴中取下图的两条实线。

![左上角 k[t] 分别将 t 映到 x² 和 y³，另两条箭头把 x 与 y 映到 R 中的 a 与 b。](#fig-ring)
*要使方块交换，$t$ 在 $R$ 中的两种像必须相等。*

于是到 $R$ 的余锥对应于满足 $a^2=b^3$ 的元素对 $(a,b)\in R^2$。这正是给出从下列商环到 $R$ 的同态所需的数据，故这个商环是图表的余极限
$$
k[x]\amalg_{k[t]} k[y]\cong k[x,y]/(x^2-y^3).
$$

**两条平行的恒等映射.** 设指标范畴有两个对象 $0,1$，非恒等态射只有两条，都从 $0$ 到 $1$。令 $D$ 把两个对象都送到单点，把两条态射都送到恒等映射。

![左边是两个单点之间的平行箭头，右上是集合中的单点，右下是生象中的圆周。](#fig-2)
*在集合中，两条箭头要求同一个等式。在生象中，每条箭头各给出一条路径。*

在生象中，余锥给出 $T$ 中的两点和连接它们的两条路径。把两段参数区间沿对应的端点粘成圆周，可得
$$
\operatorname{Cocone}(D,T)\simeq\operatorname{Map}(S^1,T),
\qquad \operatorname{colim} D\simeq S^1.
$$
若固定第一个点为 $t$，就得到求值映射的纤维
$$
\operatorname{fib}_t\bigl(\operatorname{Map}(S^1,T)\to T\bigr)
\simeq\Omega_t T.
$$

**生象值图表.** 一般地，设 $D\colon I\to\mathsf{An}$。将它反直化为左纤维化 $\operatorname{El}(D)\to I$。到常值图表 $\Delta T$ 的自然变换对应于从[[category-of-elements|元素范畴]]到 $I\times T$ 且与投影相容的函子，因而只需给出从 $\operatorname{El}(D)$ 到 $T$ 的函子。由于 $T$ 中所有态射都可逆，这些函子都经由[[geometric-realization-simplicial|几何实现]]分解，故
$$
\operatorname{colim}_I D\simeq|\operatorname{El}(D)|.
$$

## 性质

**左伴随保持余极限.** 设 $F\colon\mathcal C\to\mathcal D$ 左伴随于 $G$，且 $D$ 有余极限 $L$。对每个 $T\in\mathcal D$，有
$$
\begin{aligned}
\operatorname{Map}_{\mathcal D}(FL,T)
&\simeq\operatorname{Map}_{\mathcal C}(L,GT)\\
&\simeq\operatorname{Cocone}(D,GT)\\
&\simeq\operatorname{Cocone}(FD,T).
\end{aligned}
$$
最后一步对图表逐项使用伴随，故 $FL$ 连同 $F\eta$ 就是 $FD$ 的余极限。

**共尾函子.** 设 $p\colon J\to I$ 是小范畴间的函子。若对每个 $i\in I$ 都有
$$
|I_{i/}\times_I J|\simeq *,
$$
就称 $p$ 为共尾函子。此时 $Dp$ 和 $D$ 只要有一个有余极限，另一个也有，且典范比较态射是等价
$$
\operatorname{colim}_J Dp\xrightarrow{\sim}\operatorname{colim}_I D.
$$
例如，若 $I$ 有终对象 $e$，则每个 $i$ 到 $e$ 的映射生象都可缩，故 $\{e\}\to I$ 共尾，余极限就是 $D(e)$。

**与有限极限交换.** 在集合中，二元余积并不保持二元积。在只有两个对象的离散范畴上取两个常值单点图表。先逐项作积再取余积，和先取余积再作积，有比较映射
$$
(*\times *)\amalg(*\times *)\longrightarrow
(*\amalg *)\times(*\amalg *).
$$
左边有两个点，右边有四个点。若 $I$ 是[[filtered-category|滤过范畴]]，则在 $\mathsf{An}$ 和 $\mathsf{Set}$ 中，$I$ 形余极限都与有限极限交换。

## 关联

对偶地，$D$ 的余极限是反范畴中 $D^{\mathrm{op}}$ 的[[limit|极限]]。因此，对交换环的推出取谱，得到的是仿射概形的纤维积。反过来，在概形中沿交集粘合两个仿射开集，得到的推出未必仿射。例如，把两条仿射直线沿各自去掉原点的开集按 $t\mapsto t^{-1}$ 粘合，就得到射影直线。

在 $\mathbb{\Delta}^{\mathrm{op}}$ 上取余极限，就是取单纯对象的几何实现。例如群 $G$ 作用在生象 $X$ 上时，作用群胚的脉的几何实现是同伦商 $X_{hG}$。

## 补充

### 怎样用余积构造余极限？

先设 $I$ 是经典小范畴，$\mathcal C$ 是有小余积和余等化子的经典范畴。记 $j_i$ 为第 $i$ 项到余积的结构态射。考虑两条平行态射
$$
\coprod_{\alpha\colon i\to j}D(i)
\overset{s}{\underset{t}{\rightrightarrows}}
\coprod_{i\in I}D(i).
$$
在标为 $\alpha$ 的分量上，$s=j_i$，$t=j_jD(\alpha)$。从右端映到 $T$ 只需逐项给出 $u_i$，使这两种复合相等恰好要求 $u_i=u_jD(\alpha)$。所以这两条态射的[[coequalizer|余等化子]]就是余极限。

---

若 $\mathcal C$ 是一般的范畴，只记录每条箭头上的同伦，就遗漏了与复合相容的条件。仍设 $I$ 是经典范畴。若 $\mathcal C$ 有所有小余极限，取单纯对象
$$
B_n=\coprod_{i_0\to\cdots\to i_n}D(i_0).
$$
删去第一个对象时对该项施以 $D(i_0\to i_1)$，其余面映射只需删去末项或复合相邻态射。退化映射插入恒等态射。从 $B_1$ 到 $B_0$ 的两条面映射正是前面构造余等化子时用的 $d_0=t$ 和 $d_1=s$。$B_2$ 还记录了每对可复合态射。Bousfield–Kan 公式给出
$$
\operatorname{colim}_I D\simeq |B_\bullet|.
$$
---

这个公式可由共尾性得到。取范畴 $J$，对象为 $I$ 中的串 $\sigma\colon[n]\to I$，从 $\sigma$ 到 $\tau\colon[m]\to I$ 的态射是满足 $\tau=\sigma\theta$ 的保序映射 $\theta\colon[m]\to[n]$。记 $p\colon J\to I$ 为取首项的函子，$q\colon J\to\mathbb{\Delta}^{\mathrm{op}}$ 为只记串的长度的函子。具体地，
$$
p(\theta)=\sigma(0\to\theta(0)),\qquad q(\theta)=\theta^{\mathrm{op}}.
$$

$i$ 给定后，$I_{i/}\times_I J$ 的对象是带有一条 $i\to i_0$ 的串。把 $i$ 添到串的开头，取 $\operatorname{id}_i$ 为新的结构态射。删去首项就回到原串，也可以只留下首项 $i$。这两个操作给出从添首项函子到恒等函子和常值函子的自然变换。因此，取几何实现后恒等映射同伦于常值映射，$p$ 共尾。

沿 $q$ 将 $Dp$ 作左 Kan 延拓。在 $[n]$ 处计算时，指标对象为一条串 $\sigma$ 和一个态射 $\theta^{\mathrm{op}}\colon q(\sigma)\to[n]$。它有唯一的态射指向 $[n]$ 上方的离散纤维，所指的正是限制 $\sigma\theta$。因此这条纤维在指标范畴中共尾，取余极限只需对所有长度为 $n$ 的串取余积，恰得 $B_n$。于是
$$
\operatorname{colim}_I D\simeq\operatorname{colim}_J Dp
\simeq\operatorname{colim}_{\mathbb{\Delta}^{\mathrm{op}}} B_\bullet.
$$

---

这里用的是串的集合。Mazel-Gee 的定理 5.8 适用于一般指标范畴，逐层用的是串及其等价所成的生象。两种构造逐层未必相同，区别见该文注 5.9。

至于余极限的存在性，在一般范畴中，只要有小余积和推出，就有所有小余极限。

# colimit

Order the positive integers by divisibility, drawing an arrow from $a$ to $b$ when $a\mid b$. Arrows from both $6$ and $10$ to $T$ then say that $T$ is a common multiple.

![Both arrows from 6 and 10 to a common multiple T factor through 30.](#fig-lcm)
*Since $30$ is the least common multiple, there is a unique dashed arrow for every such $T$.*

This makes $30$ the **colimit** of the discrete diagram with values $6$ and $10$. For each arrow $\alpha\colon i\to j$ in the index category, the direct map from $D(i)$ to $T$ must come with a homotopy to the composite through $D(\alpha)$. These comparisons must be coherent for all longer composites.

## Definition

Let $I$ be a small category and $D\colon I\to\mathcal C$ a [[diagram|diagram]]. Write $\Delta\colon\mathcal C\to\operatorname{Fun}(I,\mathcal C)$ for the constant diagram functor. A **cocone** on $D$ with vertex $T$ is a natural transformation from $D$ to $\Delta T$. Write
$$
\operatorname{Cocone}(D,T)
=\operatorname{Map}_{\operatorname{Fun}(I,\mathcal C)}(D,\Delta T).
$$
A cocone $\eta\colon D\to\Delta L$ exhibits $L$ as a **colimit** of $D$, written $L=\operatorname{colim}_I D$, if the following map is an equivalence for every $T\in\mathcal C$.
$$
\begin{aligned}
\operatorname{Map}_{\mathcal C}(L,T)&\longrightarrow\operatorname{Cocone}(D,T),\\
h&\longmapsto(\Delta h)\circ\eta.
\end{aligned}
$$

![For a single index arrow α, the two legs from D(i) and D(j) to T factor through L.](#fig-1)
*Only one arrow $\alpha\colon i\to j$ is shown. For a fixed cocone $u$, the maps $h$ together with a homotopy of cocones $(\Delta h)\eta\simeq u$ form a contractible anima.*

## Equivalent characterizations

**The category of cocones.** Write $\mathcal F=\operatorname{Fun}(I,\mathcal C)$. Objects in the [[undercategory|undercategory]] $\mathcal F_{D/}$ are arrows out of $D$. Pulling back along $\Delta$ makes their endpoints constant diagrams with specified vertices.

![The category of cocones is the pullback of endpoint evaluation along the constant diagram functor.](#fig-cocone)
*The left functor remembers the vertex. The right one evaluates a natural transformation at its endpoint.*

The mapping anima from $(L,\eta)$ to $(T,u)$ is exactly the fiber over $u$ of the defining map. Thus $(L,\eta)$ is a colimit if and only if it is [[initial-object|initial]] in the category of cocones.

Equivalently, adjoin a terminal object $\infty$ to $I$. An extension of $D$ to the [[join-and-cone|categorical join]] $I^\rhd=I\star\{\infty\}$ is a cocone with vertex the value at $\infty$.

**Adjunction.** If all $I$-shaped colimits exist, the natural equivalence in the definition gives an adjunction
$$
\operatorname{colim}_I\colon\operatorname{Fun}(I,\mathcal C)
\rightleftarrows\mathcal C:\Delta,\qquad
\operatorname{colim}_I\dashv\Delta.
$$

## Examples

**Ordinary categories.** If $\mathcal C$ is an ordinary category, its mapping animae are static. A cocone amounts to maps $u_i\colon D(i)\to T$ satisfying, for each $\alpha\colon i\to j$,
$$
u_j D(\alpha)=u_i.
$$
Once these equalities hold, there is a contractible choice of coherence data. The colimit condition asks for a unique $h\colon L\to T$ with $h\eta_i=u_i$ for every $i$, for each such cocone $u$.

**A cuspidal curve.** Let $k$ be a field and $R$ a commutative $k$-algebra. Consider the two solid arrows in the category of ordinary commutative $k$-algebras.

![The maps out of k[t] send t to x squared and y cubed. The two remaining maps send x and y to a and b in R.](#fig-ring)
*The square commutes exactly when both images of $t$ in $R$ agree.*

A cocone to $R$ is thus a pair $(a,b)\in R^2$ satisfying $a^2=b^3$. This is precisely the data of a map to $R$ from the following quotient, so the quotient is the colimit.
$$
k[x]\amalg_{k[t]} k[y]\cong k[x,y]/(x^2-y^3).
$$

**Two parallel identities.** Let the index category have two objects and just two nonidentity arrows, both from $0$ to $1$. Let $D$ take both objects to a point and both arrows to the identity.

![Two parallel arrows between points give a point in sets and a circle in animae.](#fig-2)
*In sets the two arrows impose the same equality. In animae each arrow calls for a separate path.*

A cocone in animae consists of two points of $T$ and two paths joining them. Gluing the two parameter intervals at corresponding endpoints gives a circle, so
$$
\operatorname{Cocone}(D,T)\simeq\operatorname{Map}(S^1,T),
\qquad \operatorname{colim} D\simeq S^1.
$$
Fixing the first point at $t$ gives the fiber of evaluation
$$
\operatorname{fib}_t\bigl(\operatorname{Map}(S^1,T)\to T\bigr)
\simeq\Omega_t T.
$$

**Anima-valued diagrams.** In general, let $D\colon I\to\mathsf{An}$ and unstraighten it to a left fibration $\operatorname{El}(D)\to I$. A natural transformation to the constant diagram $\Delta T$ is a functor from the [[category-of-elements|category of elements]] to $I\times T$ over $I$, hence simply a functor from $\operatorname{El}(D)$ to $T$. Since all arrows of $T$ are invertible, these functors factor through [[geometric-realization-simplicial|geometric realization]]. Thus
$$
\operatorname{colim}_I D\simeq|\operatorname{El}(D)|.
$$

## Properties

**Left adjoints preserve colimits.** Let $F\colon\mathcal C\to\mathcal D$ be left adjoint to $G$ and let $L$ be a colimit of $D$. For each $T\in\mathcal D$,
$$
\begin{aligned}
\operatorname{Map}_{\mathcal D}(FL,T)
&\simeq\operatorname{Map}_{\mathcal C}(L,GT)\\
&\simeq\operatorname{Cocone}(D,GT)\\
&\simeq\operatorname{Cocone}(FD,T).
\end{aligned}
$$
The last step applies the adjunction pointwise to diagrams. It follows that $FL$ with the cocone $F\eta$ is a colimit of $FD$.

**Cofinal functors.** A functor $p\colon J\to I$ between small categories is cofinal if
$$
|I_{i/}\times_I J|\simeq *,
$$
for every $i\in I$. In this case, if either of $Dp$ and $D$ has a colimit, so does the other, and the canonical comparison is an equivalence
$$
\operatorname{colim}_J Dp\xrightarrow{\sim}\operatorname{colim}_I D.
$$
For instance, if $e$ is terminal in $I$, each mapping anima from $i$ to $e$ is contractible. Thus $\{e\}\to I$ is cofinal and the colimit is $D(e)$.

**Commuting with finite limits.** Binary coproducts in sets do not preserve binary products. For two diagrams constant at a point on a discrete two-object category, the comparison map is
$$
(*\times *)\amalg(*\times *)\longrightarrow
(*\amalg *)\times(*\amalg *).
$$
The left side has two points and the right side has four. If $I$ is [[filtered-category|filtered]], then $I$-shaped colimits commute with finite limits in both $\mathsf{An}$ and $\mathsf{Set}$.

## Connections

Dually, a colimit of $D$ is a [[limit|limit]] of $D^{\mathrm{op}}$ in the opposite category. Taking spectra of a pushout of commutative rings therefore gives a fiber product of affine schemes. Gluing two affine opens along their intersection, however, need not give an affine scheme. For instance, gluing two affine lines along their punctured lines by $t\mapsto t^{-1}$ yields the projective line.

A colimit over $\mathbb{\Delta}^{\mathrm{op}}$ is a geometric realization. For example, if a group $G$ acts on an anima $X$, realizing the nerve of its action groupoid gives the homotopy quotient $X_{hG}$.

## Supplements

### How do coproducts help compute colimits?

First suppose $I$ is a small ordinary category and $\mathcal C$ is an ordinary category with small coproducts and coequalizers. Write $j_i$ for the structure map of the $i$th summand. Consider the parallel maps
$$
\coprod_{\alpha\colon i\to j}D(i)
\overset{s}{\underset{t}{\rightrightarrows}}
\coprod_{i\in I}D(i).
$$
On the summand indexed by $\alpha$ we have $s=j_i$ and $t=j_jD(\alpha)$. A map from the right side to $T$ is a family of maps $u_i$. Equalizing $s,t$ says exactly that $u_i=u_jD(\alpha)$, so their [[coequalizer|coequalizer]] is the colimit.

---

For a general category $\mathcal C$, recording a homotopy for each arrow alone misses coherence for composites. Keep $I$ ordinary. If $\mathcal C$ admits all small colimits, form the simplicial object
$$
B_n=\coprod_{i_0\to\cdots\to i_n}D(i_0).
$$
Dropping the first object uses $D(i_0\to i_1)$ on that summand. Other faces drop the last object or compose adjacent arrows. Degeneracies insert identities. The two face maps from $B_1$ to $B_0$ are precisely the maps used in the coequalizer construction above, with $d_0=t$ and $d_1=s$. The term $B_2$ also records composable pairs. The Bousfield–Kan formula gives
$$
\operatorname{colim}_I D\simeq |B_\bullet|.
$$
---

To see the formula by cofinality, let $J$ have objects the strings $\sigma\colon[n]\to I$. A map from $\sigma$ to $\tau\colon[m]\to I$ is an order-preserving map $\theta\colon[m]\to[n]$ with $\tau=\sigma\theta$. Write $p\colon J\to I$ for evaluation at the first vertex and $q\colon J\to\mathbb{\Delta}^{\mathrm{op}}$ for the functor remembering only the length. Explicitly,
$$
p(\theta)=\sigma(0\to\theta(0)),\qquad q(\theta)=\theta^{\mathrm{op}}.
$$

For fixed $i$, an object of $I_{i/}\times_I J$ is a string equipped with a map $i\to i_0$. Prepend $i$ to the string and use $\operatorname{id}_i$ as the new structure map. We can drop this new first vertex to recover the original string or retain just the vertex $i$. These operations give natural transformations from the prepending functor to the identity and to a constant functor. After geometric realization the identity is therefore homotopic to a constant, proving that $p$ is cofinal.

Now take the left Kan extension of $Dp$ along $q$. At $[n]$ the indexing objects are pairs of a string $\sigma$ and an arrow $\theta^{\mathrm{op}}\colon q(\sigma)\to[n]$. Each pair has a unique arrow into the discrete fiber over $[n]$, namely the restriction to $\sigma\theta$. This fiber is therefore cofinal in the indexing category. The pointwise colimit is just the coproduct over strings of length $n$, giving $B_n$. Thus
$$
\operatorname{colim}_I D\simeq\operatorname{colim}_J Dp
\simeq\operatorname{colim}_{\mathbb{\Delta}^{\mathrm{op}}} B_\bullet.
$$

---

Here we used the set of strings. Theorem 5.8 of Mazel-Gee applies to general index categories and uses the anima of strings and their equivalences. These two constructions need not agree level by level, as explained in Remark 5.9.

For existence, small coproducts and pushouts suffice to guarantee all small colimits in a general category.

# 图源 / Figure sources

```tikz fig-lcm
\begin{tikzcd}[column sep=1.8em]
6 \arrow[dr] \arrow[ddr,bend right=25] && 10 \arrow[dl] \arrow[ddl,bend left=25]\\
&30 \arrow[d,dashed]&\\
&T&
\end{tikzcd}
```

```tikz fig-cocone
\begin{tikzcd}
\mathcal C_{D/} \arrow[r] \arrow[d] \arrow[dr,phantom,"\lrcorner",very near start] & \mathcal F_{D/}\arrow[d,"\operatorname{ev}_1"]\\
\mathcal C\arrow[r,"\Delta"']&\mathcal F
\end{tikzcd}
```

```tikz fig-ring
\begin{tikzcd}[column sep=3.5em,row sep=2.8em]
{k[t]} \arrow[r,"t\mapsto x^2"] \arrow[d,"t\mapsto y^3"'] & {k[x]} \arrow[d,dashed,"x\mapsto a"]\\
{k[y]} \arrow[r,dashed,"y\mapsto b"'] & R
\end{tikzcd}
```

```tikz fig-1
\begin{tikzcd}[column sep=2.8em, row sep=2.4em]
D(i) \arrow[rr, "D(\alpha)"] \arrow[dr, "\eta_i"'] \arrow[ddr, bend right=22, "u_i"'] & & D(j) \arrow[dl, "\eta_j"] \arrow[ddl, bend left=22, "u_j"] \\
& L \arrow[d, dashed, "h" description] & \\
& T &
\end{tikzcd}
```

```tikz fig-2 zh
\begin{tikzpicture}[scale=1.0, >=stealth]
% Left: input diagram
\fill[black] (-3.5,0) circle (1.8pt) node[left=3pt] {$*$};
\fill[black] (-2.1,0) circle (1.8pt) node[right=3pt] {$*$};
\draw[->, thick, teal!65!black] (-3.35,0.12) to[bend left=28] node[above, font=\scriptsize] {$\operatorname{id}$} (-2.25,0.12);
\draw[->, thick, red!62!black] (-3.35,-0.12) to[bend right=28] node[below, font=\scriptsize] {$\operatorname{id}$} (-2.25,-0.12);
\node[font=\scriptsize] at (-2.8,-0.88) {$\text{图表}$};
% Middle: Set colimit
\draw[->, densely dashed] (-1.55,0.32) -- (-0.55,0.62) node[midway, above, sloped, font=\scriptsize] {$\mathsf{Set}$};
\fill[black] (-0.1,0.68) circle (2.0pt) node[right=4pt, font=\small] {$*$};
% Right: Anima colimit
\draw[->, densely dashed] (-1.55,-0.25) -- (-0.55,-0.45) node[midway, below, sloped, font=\scriptsize] {$\mathsf{An}$};
\fill[teal!8] (0.55,-0.45) circle (0.62cm);
\draw[->, thick, teal!65!black] (-0.07,-0.45) arc (180:4:0.62cm);
\draw[->, thick, red!62!black] (-0.07,-0.45) arc (-180:-4:0.62cm);
\fill[black] (-0.07,-0.45) circle (1.8pt);
\fill[black] (1.17,-0.45) circle (1.8pt);
\node[font=\small] at (0.55,-0.45) {$S^1$};
\end{tikzpicture}
```

```tikz fig-2 en
\begin{tikzpicture}[scale=1.0, >=stealth]
% Left: input diagram
\fill[black] (-3.5,0) circle (1.8pt) node[left=3pt] {$*$};
\fill[black] (-2.1,0) circle (1.8pt) node[right=3pt] {$*$};
\draw[->, thick, teal!65!black] (-3.35,0.12) to[bend left=28] node[above, font=\scriptsize] {$\operatorname{id}$} (-2.25,0.12);
\draw[->, thick, red!62!black] (-3.35,-0.12) to[bend right=28] node[below, font=\scriptsize] {$\operatorname{id}$} (-2.25,-0.12);
\node[font=\scriptsize] at (-2.8,-0.88) {$\text{Diagram}$};
% Middle: Set colimit
\draw[->, densely dashed] (-1.55,0.32) -- (-0.55,0.62) node[midway, above, sloped, font=\scriptsize] {$\mathsf{Set}$};
\fill[black] (-0.1,0.68) circle (2.0pt) node[right=4pt, font=\small] {$*$};
% Right: Anima colimit
\draw[->, densely dashed] (-1.55,-0.25) -- (-0.55,-0.45) node[midway, below, sloped, font=\scriptsize] {$\mathsf{An}$};
\fill[teal!8] (0.55,-0.45) circle (0.62cm);
\draw[->, thick, teal!65!black] (-0.07,-0.45) arc (180:4:0.62cm);
\draw[->, thick, red!62!black] (-0.07,-0.45) arc (-180:-4:0.62cm);
\fill[black] (-0.07,-0.45) circle (1.8pt);
\fill[black] (1.17,-0.45) circle (1.8pt);
\node[font=\small] at (0.55,-0.45) {$S^1$};
\end{tikzpicture}
```
