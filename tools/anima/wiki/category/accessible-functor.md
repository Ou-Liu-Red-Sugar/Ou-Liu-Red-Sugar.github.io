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
locators = [{ locator = "Definition 9.4.8.1 and Remark 9.4.8.2" }]

[[references]]
author = "Jacob Lurie"
title = "Kerodon"
url = "https://kerodon.net/tag/063N"
lang = "en"
locators = [{ locator = "Definition 9.3.1.4" }]

[[references]]
author = "Jacob Lurie"
title = "Kerodon"
url = "https://kerodon.net/tag/0673"
lang = "en"
locators = [{ locator = "Corollary 9.4.1.13" }]

[[references]]
author = "The Stacks Project Authors"
title = "Limits and morphisms of finite presentation"
url = "https://stacks.math.columbia.edu/tag/01ZB"
lang = "en"
locators = [{ locator = "Proposition 32.6.1" }]
+++

# 可达函子

设 $R=\operatorname{colim}_i R_i$ 是交换环的滤过余极限。想找出 $R$ 中的所有幂等元，能不能先在各个 $R_i$ 中求幂等元，再取余极限？记
$$
E(R)=\{e\in R\mid e^2=e\}.
$$
环同态把幂等元映到幂等元，所以 $E$ 是从交换环到集合的函子。

记 $\iota_i\colon R_i\to R$ 为结构映射。我们要判断下面的比较映射是否为双射。
$$
\begin{aligned}
\operatorname{colim}_i E(R_i)&\longrightarrow E(R),\\
{}[i,e_i]&\longmapsto\iota_i(e_i).
\end{aligned}
$$

先看 $R$ 中的幂等元 $e$ 能否用某一项中的幂等元来表示。交换环的[[filtered-colimit|滤过余极限]]可以在底层集合上计算，因此总能找到 $a\in R_i$ 使 $\iota_i(a)=e$。但这个代表元 $a$ 未必幂等，$a^2-a$ 只需满足
$$
\iota_i(a^2-a)=e^2-e=0.
$$

在滤过余极限中，两个代表元给出同一元素，当且仅当它们在某个共同的后续项中的像相等。因此我们可以选取过渡映射 $u\colon R_i\to R_j$，使 $u(a^2-a)=0$。

![从 Rᵢ 到 R 的结构映射经过 Rⱼ 分解。过渡映射 u 把 a 送到 u(a)，把 a²−a 送到零。](#fig-idem)
*图中 $a^2-a$ 在 $R_j$ 中的像已经是零。上方的三角形给出 $\iota_j u=\iota_i$，所以 $u(a)$ 仍代表 $e$。*

由于 $u$ 是环同态，
$$
u(a)^2-u(a)=u(a^2-a)=0,
$$
所以 $u(a)$ 是 $R_j$ 中代表 $e$ 的幂等元。这就证明了满射性。

再看两个幂等元 $e_i\in R_i$ 和 $e_j\in R_j$，其中 $i,j$ 可以相同。若它们在 $R$ 中的像相等，按同一判据，我们就能选取过渡映射 $s\colon R_i\to R_k$ 和 $t\colon R_j\to R_k$，使它们在 $R_k$ 中的像也相等。

![过渡映射 s 和 t 分别把 Rᵢ 中的 eᵢ 和 Rⱼ 中的 eⱼ 送到 Rₖ 中的同一元素，再由结构映射送到 R。](#fig-compare)
*无论怎样选取过渡映射 $s,t$，两个三角形都交换。这里还要求 $s(e_i)=t(e_j)$。*

这个共同的像仍是幂等元，因而 $e_i$ 和 $e_j$ 在 $\operatorname{colim}_i E(R_i)$ 中也代表同一元素。这就证明了单射性。

因此 $E$ 保持滤过余极限。指定一个幂等元，只需选取一个元素并检验一条方程。

若要同时选取可数多个元素，滤过性就未必能把它们的代表都送到同一项。这时可以加强对指标范畴的要求，例如 $\aleph_1$-滤过性就足以同时处理可数多个元素和可数多条方程。对于**可达函子**，我们总能选定一个基数 $\kappa$，使函子保持所有已有的小 $\kappa$-滤过余极限。这个基数可以随函子而变。

## 定义

设 $F\colon\mathcal C\to\mathcal D$ 是[[accessible-category|可达范畴]]之间的函子，$\kappa$ 是小的无穷正则基数。若 $F$ 保持小的 $\kappa$-滤过余极限，就称 $F$ 为 **$\kappa$-可达函子**。

具体地，设 $I$ 是小的 $\kappa$-[[filtered-category|滤过范畴]]，$X\colon I\to\mathcal C$ 是有余极限的图表。上述条件要求对每个这样的 $I$ 和 $X$，图表 $F\circ X$ 都有余极限，且典范映射
$$
\operatorname{colim}_{i\in I} F(X_i)
\longrightarrow F\Bigl(\operatorname{colim}_{i\in I} X_i\Bigr)
$$
是等价。

若对某个这样的 $\kappa$，$F$ 是 $\kappa$-可达的，就称 $F$ 为**可达函子**。$\aleph_0$-可达函子也称为**有限性函子**（finitary functor）。

## 等价刻画

设 $\mathcal C$ 是 $\kappa$-可达的，$\mathcal D$ 有所有小的 $\kappa$-滤过余极限。记 $j\colon\mathcal C^\kappa\hookrightarrow\mathcal C$ 为 $\kappa$-紧对象组成的满子范畴的包含函子。若只知道 $F$ 在这个满子范畴上的限制，怎样求出 $F(X)$？

考虑所有从 $\kappa$-紧对象 $K$ 到 $X$ 的态射。它们组成的逗号范畴 $(j\downarrow X)$ 本质小且 $\kappa$-滤过，$X$ 就是相应图表 $(K\to X)\mapsto K$ 的余极限。因此，若 $F$ 是 $\kappa$-可达的，下面的映射便是等价。
$$
\operatorname{colim}_{(K\to X)\in(j\downarrow X)}F(K)
\longrightarrow F(X).
$$
左边正是 $F\circ j$ 沿 $j$ 的左 [[kan-extension|Kan 延拓]]在 $X$ 处的值。

![左边是包含函子 j，斜边是 F 在 κ-紧对象上的限制，虚线表示沿 j 作左 Kan 延拓。](#fig-1)
*斜边只记录 $F$ 在 $\kappa$-紧对象上的限制。若 $F$ 是 $\kappa$-可达的，沿 $j$ 作左 Kan 延拓就能恢复 $F$。*

反过来，沿 $j$ 作左 Kan 延拓得到的函子总是 $\kappa$-可达的。这是因为 $\mathcal C$ 是 $\mathcal C^\kappa$ 的归纳完备化，由其泛性质，限制函子给出等价
$$
\operatorname{Fun}^{\kappa\text{-}\mathrm{acc}}(\mathcal C,\mathcal D)
\simeq\operatorname{Fun}(\mathcal C^\kappa,\mathcal D).
$$
左边是 $\kappa$-可达函子组成的满子范畴，逆函子是沿 $j$ 的左 Kan 延拓。因此 $F$ 是 $\kappa$-可达的，当且仅当典范自然变换 $\operatorname{Lan}_j(F\circ j)\to F$ 是等价。

## 例子

**有限多个生成元和关系.** 设 $k$ 是交换环。交换 $k$-代数组成经典范畴，映射生象都是静止的。图表和余锥都经指标范畴的同伦范畴分解，所以可按经典滤过余极限计算。对于集合值函子，只需检验比较映射是否为双射。

在 $k$-代数 $R$ 中选定幂等元 $e$，就等于指定一个代数同态
$$
k[x]/(x^2-x)\longrightarrow R,\qquad x\longmapsto e.
$$
若 $A$ 是[[finite-presentation|有限表现]]的 $k$-代数，指定同态 $A\to R$ 就要给出有限多个生成元的像，并检验有限多条关系。和幂等元的情形一样，先把这些像的代表送到同一项，再找一个使所有关系都成立的后续项。两个同态是否相等，也只需逐一比较有限多个生成元的像。因此 $\operatorname{Hom}_{k\text{-alg}}(A,-)$ 是有限性函子。

**可数多个变量.** 设 $k\ne 0$，取
$$
B_n=k[x_1,\ldots,x_n],\qquad B=\bigcup_{n\geq 1}B_n.
$$
从 $B$ 到 $R$ 的 $k$-代数同态由一列元素 $(r_1,r_2,\ldots)$ 决定。在 $R=B$ 时，取 $r_m=x_m$ 就得到恒等态射。它不可能经任何包含映射 $B_n\hookrightarrow B$ 分解，因为 $x_{n+1}\notin B_n$。所以 $\operatorname{Hom}_{k\text{-alg}}(B,-)$ 不保持这个[[filtered-colimit|滤过余极限]]。

若 $R=\operatorname{colim}_i R_i$ 是 $\aleph_1$-滤过余极限，就能把各个 $r_m$ 的代表送到同一项。若两个同态 $B\to R_i$ 和 $B\to R_j$ 在 $R$ 中相等，对每个变量 $x_m$，它们的取值就在某个共同的后续项中相等。由 $\aleph_1$-滤过性，给这些对象和过渡映射组成的可数图表取一个余锥，就能使两个同态在同一项中相等。因此这个函子是 $\aleph_1$-可达的。

**幂集.** 协变幂集函子 $\mathcal P$ 沿映射取子集的直接像。给定任意小的无穷正则基数 $\kappa$，取 $|X|=\kappa$。记 $I$ 为 $X$ 的所有基数小于 $\kappa$ 的子集按包含关系组成的偏序集。由正则性，少于 $\kappa$ 个这样的子集的并仍属于 $I$，所以 $I$ 是 $\kappa$-滤过的。

虽然这些子集的并是 $X$，比较映射
$$
\operatorname{colim}_{A\in I}\mathcal P(A)
\simeq\mathcal P_{<\kappa}(X)\hookrightarrow\mathcal P(X)
$$
却漏掉了 $X$ 自身。每个 $\kappa$ 都有这样的反例，所以 $\mathcal P$ 不可达。

## 性质

**复合.** 设 $F\colon\mathcal C\to\mathcal D$ 是 $\kappa$-可达的，$G\colon\mathcal D\to\mathcal E$ 是 $\mu$-可达的。取 $\lambda=\max\{\kappa,\mu\}$，则每个 $\lambda$-滤过图表既是 $\kappa$-滤过的，也是 $\mu$-滤过的。因此 $F$ 和 $G$ 都保持小的 $\lambda$-滤过余极限，复合 $G\circ F$ 也保持。

**左伴随.** 可达范畴之间的左伴随保持一切已有的小余极限，因而可达。

## 关联

**局部有限表现.** 设 $X$ 是 $k$ 上的概形，$R$ 遍历交换 $k$-代数。态射 $X\to\operatorname{Spec}k$ 局部有限表现，当且仅当它的点函子 $R\mapsto X(R)$ 是有限性函子。取 $X=\operatorname{Spec}A$，就回到有限表现代数的例子。

**右伴随.** 在[[presentable-category|可表现范畴]]之间，函子 $G$ 有左伴随，当且仅当 $G$ 可达并且保持所有小极限。

# accessible functor

Let $R=\operatorname{colim}_i R_i$ be a filtered colimit of commutative rings. Can we find all the idempotents of $R$ by first finding those of each $R_i$ and then taking the colimit? Write
$$
E(R)=\{e\in R\mid e^2=e\}.
$$
Ring homomorphisms send idempotents to idempotents, making $E$ a functor from commutative rings to sets.

Let $\iota_i\colon R_i\to R$ be the structure maps. Our question is whether the following comparison map is a bijection.
$$
\begin{aligned}
\operatorname{colim}_i E(R_i)&\longrightarrow E(R),\\
{}[i,e_i]&\longmapsto\iota_i(e_i).
\end{aligned}
$$

Can every idempotent $e\in R$ be represented by an idempotent at some stage? We can compute [[filtered-colimit|filtered colimits]] of commutative rings on the underlying sets. Hence there is an $a\in R_i$ with $\iota_i(a)=e$, but this representative need not be idempotent. The idempotence of $e$ tells us only that
$$
\iota_i(a^2-a)=e^2-e=0.
$$

In a filtered colimit, two representatives define the same element exactly when there are transition maps taking them to the same element at a common stage. Applying this criterion to $a^2-a$ and $0$, we can choose a transition map $u\colon R_i\to R_j$ with $u(a^2-a)=0$.

![The structure map from Rᵢ to R factors through Rⱼ. The transition map u sends a to u(a) and a²−a to zero.](#fig-idem)
*The image of $a^2-a$ is already zero in $R_j$. The triangle gives $\iota_j u=\iota_i$, so $u(a)$ still represents $e$.*

Since $u$ is a ring homomorphism,
$$
u(a)^2-u(a)=u(a^2-a)=0.
$$
Thus $u(a)$ is an idempotent in $R_j$ representing $e$. This proves surjectivity.

Now suppose that idempotents $e_i\in R_i$ and $e_j\in R_j$ have the same image in $R$. The indices may coincide. By the same criterion we can choose transition maps $s\colon R_i\to R_k$ and $t\colon R_j\to R_k$ that send the two idempotents to the same element of $R_k$.

![The transition maps s and t send the two idempotents to a common element of Rₖ. The structure map then takes this element to R.](#fig-compare)
*The two triangles commute for any choice of transition maps $s$ and $t$. Here we also require $s(e_i)=t(e_j)$.*

Their common image is still idempotent, so $e_i$ and $e_j$ represent the same element of $\operatorname{colim}_i E(R_i)$. This proves injectivity.

Thus $E$ preserves filtered colimits. To specify an idempotent, we choose one element and check one equation.

For countably many elements, filteredness alone need not give a common stage for all their representatives. A stronger hypothesis on the indexing category, such as $\aleph_1$-filteredness, lets us handle countably many elements and equations at once. For an **accessible functor**, there is a cardinal $\kappa$ such that the functor preserves all existing small $\kappa$-filtered colimits. The choice of $\kappa$ may depend on the functor.

## Definition

Let $F\colon\mathcal C\to\mathcal D$ be a functor between [[accessible-category|accessible categories]], and let $\kappa$ be a small infinite regular cardinal. We call $F$ **$\kappa$-accessible** if it preserves small $\kappa$-filtered colimits.

Explicitly, for every small $\kappa$-[[filtered-category|filtered category]] $I$ and every diagram $X\colon I\to\mathcal C$ admitting a colimit, the diagram $F\circ X$ must also admit a colimit and the canonical map
$$
\operatorname{colim}_{i\in I} F(X_i)
\longrightarrow F\Bigl(\operatorname{colim}_{i\in I} X_i\Bigr)
$$
must be an equivalence.

We call $F$ **accessible** if it is $\kappa$-accessible for some such $\kappa$. An $\aleph_0$-accessible functor is also called **finitary**.

## Equivalent characterizations

Suppose $\mathcal C$ is $\kappa$-accessible and $\mathcal D$ admits all small $\kappa$-filtered colimits. Let $j\colon\mathcal C^\kappa\hookrightarrow\mathcal C$ be the inclusion of the full subcategory of $\kappa$-compact objects. How can we recover $F(X)$ from the restriction of $F$ to this subcategory?

Consider the comma category $(j\downarrow X)$ of maps $K\to X$ with $K$ $\kappa$-compact. It is essentially small and $\kappa$-filtered, and $X$ is the colimit of the diagram $(K\to X)\mapsto K$. If $F$ is $\kappa$-accessible, the following map is therefore an equivalence.
$$
\operatorname{colim}_{(K\to X)\in(j\downarrow X)}F(K)
\longrightarrow F(X).
$$
The left side is the value at $X$ of the left [[kan-extension|Kan extension]] of $F\circ j$ along $j$.

![The vertical arrow is the inclusion j. The diagonal is the restriction of F to the κ-compact objects. The dashed arrow is its left Kan extension along j.](#fig-1)
*The diagonal records the restriction of $F$ to the $\kappa$-compact objects. If $F$ is $\kappa$-accessible, left Kan extension along $j$ recovers $F$.*

Conversely, left Kan extension along $j$ always gives a $\kappa$-accessible functor. Indeed, $\mathcal C$ is the Ind-completion of $\mathcal C^\kappa$ with respect to $\kappa$-filtered colimits. By its universal property, restriction induces an equivalence
$$
\operatorname{Fun}^{\kappa\text{-}\mathrm{acc}}(\mathcal C,\mathcal D)
\simeq\operatorname{Fun}(\mathcal C^\kappa,\mathcal D).
$$
On the left is the full subcategory of $\kappa$-accessible functors. The inverse is left Kan extension along $j$. Thus $F$ is $\kappa$-accessible if and only if the canonical natural transformation $\operatorname{Lan}_j(F\circ j)\to F$ is an equivalence.

## Examples

**Finitely many generators and relations.** Fix a commutative ring $k$. Commutative $k$-algebras form an ordinary category with discrete mapping animae. Diagrams and cocones factor through the homotopy category of the indexing category, so we can compute ordinary filtered colimits. For a set-valued functor we need only check that the comparison map is bijective.

Choosing an idempotent $e$ in a $k$-algebra $R$ amounts to specifying an algebra map
$$
k[x]/(x^2-x)\longrightarrow R,\qquad x\longmapsto e.
$$
For a [[finite-presentation|finitely presented]] $k$-algebra $A$, a map $A\to R$ is determined by the images of finitely many generators subject to finitely many relations. As with idempotents, we first move the representatives of all the images to a common stage and then find a later stage where all the relations hold. Equality of two maps can also be checked on these finitely many generators. Thus $\operatorname{Hom}_{k\text{-alg}}(A,-)$ is finitary.

**Countably many variables.** Suppose $k\ne 0$ and take
$$
B_n=k[x_1,\ldots,x_n],\qquad B=\bigcup_{n\geq 1}B_n.
$$
A $k$-algebra map from $B$ to $R$ amounts to a sequence $(r_1,r_2,\ldots)$ in $R$. For $R=B$, the choice $r_m=x_m$ gives the identity. This map cannot factor through any inclusion $B_n\hookrightarrow B$ since $x_{n+1}\notin B_n$. Thus $\operatorname{Hom}_{k\text{-alg}}(B,-)$ does not preserve this [[filtered-colimit|filtered colimit]].

If $R=\operatorname{colim}_i R_i$ is an $\aleph_1$-filtered colimit, we can move representatives of all the $r_m$ to a common stage. Suppose two maps $B\to R_i$ and $B\to R_j$ agree in $R$. For each variable $x_m$, their values agree at some common later stage. By $\aleph_1$-filteredness, a cocone over this countable diagram of stages and transition maps makes the two maps agree at a single stage. Thus the functor is $\aleph_1$-accessible.

**Power sets.** The covariant power-set functor $\mathcal P$ acts by direct image. For any small infinite regular cardinal $\kappa$, take a set $X$ of size $\kappa$. Let $I$ be the poset of subsets of $X$ of size less than $\kappa$, ordered by inclusion. By regularity, the union of fewer than $\kappa$ members of $I$ still belongs to $I$, so $I$ is $\kappa$-filtered.

Although these subsets cover $X$, the comparison map
$$
\operatorname{colim}_{A\in I}\mathcal P(A)
\simeq\mathcal P_{<\kappa}(X)\hookrightarrow\mathcal P(X)
$$
misses $X$ itself. There is such a counterexample for every $\kappa$, so $\mathcal P$ is not accessible.

## Properties

**Composition.** Suppose $F\colon\mathcal C\to\mathcal D$ is $\kappa$-accessible and $G\colon\mathcal D\to\mathcal E$ is $\mu$-accessible. Put $\lambda=\max\{\kappa,\mu\}$. Every $\lambda$-filtered diagram is both $\kappa$-filtered and $\mu$-filtered. Hence $F$ and $G$ preserve small $\lambda$-filtered colimits, and so does their composite $G\circ F$.

**Left adjoints.** A left adjoint between accessible categories preserves all existing small colimits and is therefore accessible.

## Connections

**Local finite presentation.** For a scheme $X$ over $k$, the morphism $X\to\operatorname{Spec}k$ is locally of finite presentation if and only if its functor of points $R\mapsto X(R)$ on commutative $k$-algebras is finitary. Taking $X=\operatorname{Spec} A$ recovers the example of finitely presented algebras.

**Right adjoints.** A functor $G$ between [[presentable-category|presentable categories]] admits a left adjoint if and only if $G$ is accessible and preserves all small limits.

# 图源 / Figure sources

```tikz fig-idem
\begin{tikzcd}[column sep=2.9em,row sep=0.60em]
R_i \arrow[r,dashed,draw=teal!70!black,text=teal!70!black,"u"] \arrow[rr,bend left=40,end anchor=north,"\iota_i"] &
R_j \arrow[r,"\iota_j"'] & R \\
a \arrow[r,mapsto] & u(a) \arrow[r,mapsto] & e \\
a^2-a \arrow[r,mapsto,draw=teal!70!black] & \textcolor{teal!70!black}{0} \arrow[r,mapsto] & 0
\end{tikzcd}
```

```tikz fig-compare
\begin{tikzcd}[column sep=2.65em,row sep=1.7em]
R_i \arrow[dr,dashed,draw=teal!70!black,text=teal!70!black,"s"'] \arrow[drr,bend left=33,"\iota_i"] & & \\
& R_k \arrow[r,"\iota_k"] & R \\
R_j \arrow[ur,dashed,draw=teal!70!black,text=teal!70!black,"t"] \arrow[urr,bend right=33,"\iota_j"'] & &
\end{tikzcd}
```

```tikz fig-1
\begin{tikzcd}[column sep=4.8em, row sep=2.7em]
\mathcal{C}^\kappa \arrow[d, hook, "j"'] \arrow[dr, end anchor=north, "{F|_{\mathcal{C}^\kappa}}"] & \\
\mathcal{C} \simeq \operatorname{Ind}_\kappa(\mathcal{C}^\kappa) \arrow[r, dashed, draw=teal!65!black, text=teal!65!black, "{\operatorname{Lan}_j(F|_{\mathcal{C}^\kappa})}"'] & \mathcal{D}
\end{tikzcd}
```
