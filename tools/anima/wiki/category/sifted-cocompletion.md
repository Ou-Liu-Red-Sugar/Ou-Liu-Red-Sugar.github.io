+++
order = 54
catalog_order = 173
related = ["sifted-colimit", "filtered-colimit", "geometric-realization-simplicial", "animated-commutative-ring", "presheaf", "yoneda-lemma"]
aliases = ["筛过完备化", "筛余完备化"]
glossary = ["I:sifted cocompletion", "II:sifted cocompletion"]
passages = [
  { url = "/notes/animation-and-animated-rings/#animation-and-cocompletions", order = 38 },
]

[[references]]
author = "Jacob Lurie"
title = "Higher Topos Theory"
url = "https://people.math.harvard.edu/~lurie/papers/HTT.pdf"
lang = "en"
locators = [{ locator = "Proposition 5.3.6.2, §5.5.8, especially Proposition 5.5.8.10, Lemma 5.5.8.14 and Proposition 5.5.8.15" }]
+++

# 筛过余完备化

给小范畴 $\mathcal C$ 自由添上所有小[[sifted-colimit|筛过余极限]]，就得到它的筛过余完备化。只添这一类余极限有什么好处？

设 $k$ 是交换环。在有限变元的多项式 $k$-代数所成的范畴里，$k[x]$ 和 $k[y]$ 的余积是 $k[x,y]$。用 Yoneda 嵌入 $j$ 把它们看成可表预层，再在整个预层范畴里取余积，结果还一样吗？

从 $k$ 到每个多项式 $k$-代数恰有一个 $k$-代数同态。预层的余积逐点计算，因此在 $k$ 处，一边有两个点，另一边只有一个点。

$$
\begin{aligned}
(j(k[x])\sqcup j(k[y]))(k)&\simeq *\sqcup *,\\
j(k[x,y])(k)&\simeq *.
\end{aligned}
$$

在筛过余完备化里取余积，得到的却正是 $j(k[x,y])$。为什么换了范畴，答案就不同了？

## 定义

设 $\mathcal C$ 为小范畴，记其生象值[[presheaf|预层]]范畴和 Yoneda 嵌入为

$$
\begin{aligned}
\mathcal P(\mathcal C)&=\operatorname{Fun}(\mathcal C^{\mathrm{op}},\mathsf{An}),\\
j(c)&=\operatorname{Map}_{\mathcal C}(-,c).
\end{aligned}
$$

$\mathcal C$ 的**筛过余完备化** $\mathcal P^{\mathrm{sift}}(\mathcal C)$ 是 $\mathcal P(\mathcal C)$ 中包含所有可表预层且对小筛过余极限封闭的最小满子范畴。当 $\mathcal C$ 有有限余积时，也记作 $\mathcal P_\Sigma(\mathcal C)$。

## 等价刻画

设 $\mathcal C$ 有有限余积，始对象记作 $0$。预层 $F$ 属于 $\mathcal P_\Sigma(\mathcal C)$，当且仅当它把有限余积变为有限积，即对任意 $a,b\in\mathcal C$，下列自然映射都是等价。

$$
\begin{aligned}
F(0)&\longrightarrow *,\\
F(a\sqcup b)&\longrightarrow F(a)\times F(b).
\end{aligned}
$$

由余积的泛性质，每个可表预层都满足这个条件。预层的筛过余极限逐点计算，而生象中的筛过余极限与有限积交换。因此满足这一条件的预层对筛过余极限封闭。

反过来，设 $F$ 满足这个条件。要把 $F$ 写成可表预层的余极限，考虑其[[category-of-elements|元素范畴]]的反范畴 $\mathcal I=\operatorname{El}(F)^{\mathrm{op}}$。其中从 $(a,x)$ 到 $(b,y)$ 的态射由 $u\colon a\to b$ 和一条从 $x$ 到 $F(u)(y)$ 的路径给出。

先看 $\mathcal I$ 的始对象。任选一点 $e\in F(0)$，就得到始对象 $(0,e)$。事实上，从 $0$ 到任意 $a$ 的映射组成可缩生象。选定这样的映射后，所需的路径也在可缩生象 $F(0)$ 中选取。

再看 $(a,x)$ 和 $(b,y)$ 的余积。先在 $\mathcal C$ 中取余积 $a\sqcup b$，记两条典范态射为 $i_a,i_b$。由第二个等价，可以选取 $z\in F(a\sqcup b)$ 和两条路径

$$
\alpha\colon x\simeq F(i_a)(z),\qquad
\beta\colon y\simeq F(i_b)(z).
$$

这样就得到了下图中两条水平的态射。要验证 $(a\sqcup b,z)$ 是余积，我们任取从 $(a,x)$ 和 $(b,y)$ 到同一对象 $(d,w)$ 的两条态射。

![从 (a,x) 和 (b,y) 分别给出到 (d,w) 的态射，待补从 (a⊔b,z) 到 (d,w) 的态射，使两个三角形交换。](#fig-copair)
*每条态射都由 $\mathcal C$ 中的映射和一条路径给出。虚线处要同时给出 $h$ 和 $\gamma$。*

先看 $\mathcal C$ 中的映射。由余积的泛性质，映射 $h\colon a\sqcup b\to d$ 连同同伦 $hi_a\simeq u$、$hi_b\simeq v$ 的所有选法组成可缩生象。

固定 $h$ 和这两个同伦，还要给出一条路径 $\gamma\colon z\simeq F(h)(w)$。用刚才选取的同伦认同相应的终点后，两个三角形的交换条件就写成

$$
\begin{aligned}
F(i_a)(\gamma)\circ\alpha&\simeq p,\\
F(i_b)(\gamma)\circ\beta&\simeq q.
\end{aligned}
$$

等价 $F(a\sqcup b)\to F(a)\times F(b)$ 在相应的路径生象之间也诱导等价。由于路径可逆，在两条路径前分别接上 $\alpha,\beta$ 后，所得映射仍是等价。这个等价在 $(p,q)$ 处的纤维可缩。结合第一步可知，补上虚线态射并为两个三角形指定交换同伦，所有这样的选法组成可缩生象。这就验证了余积的泛性质。

有了二元余积，对角函子就有左伴随，因而共尾。于是 $\mathcal I$ 是[[sifted-category|筛范畴]]，Yoneda 稠密性给出的分解恰是筛过余极限。

$$
F\simeq\operatorname*{colim}_{(c,x)\in\mathcal I}j(c).
$$

## 例子

**多项式环的余积.** 记开头的范畴为 $\mathcal C=\mathsf{Poly}_k^{\mathrm{fg}}$。要验证 $j(k[x,y])$ 在 $\mathcal P_\Sigma(\mathcal C)$ 里是余积，只需考察从它到任意 $F\in\mathcal P_\Sigma(\mathcal C)$ 的映射。由 [[yoneda-lemma|Yoneda 引理]]，要验证的映射就是

$$
F(k[x,y])\longrightarrow F(k[x])\times F(k[y]).
$$

它正是等价刻画中的第二个映射。开头逐点算出的余积却连第一个条件都不满足，因为这里的始对象是 $k$。

**多项式给出的运算.** 记 $A=F(k[t])$。有 $n$ 个变元的多项式环是 $n$ 份 $k[t]$ 的余积，所以

$$
F(k[x_1,\ldots,x_n])\simeq A^n.
$$

例如，取 $f\in k[x,y]$，令 $\varphi_f\colon k[t]\to k[x,y]$ 把 $t$ 送到 $f$。由于 $F$ 反变，$\varphi_f$ 在 $A$ 上给出一个二元运算。

![沿等价把代入同态诱导的映射看成二元运算。](#fig-operation)
*沿两个变元的包含映射限制，就得到上方的等价。*

取 $f=x+y$ 或 $xy$，就得到加法或乘法。多项式的代入对应于环同态的复合，因此 $F$ 的函子性还给出了这些运算之间的相容同伦及其高阶相容性。这样得到的 $\mathcal P_\Sigma(\mathsf{Poly}_k^{\mathrm{fg}})$ 就是生象交换 $k$-代数范畴。取 $k=\mathbb Z$，便得到[[animated-commutative-ring|生象交换环]]的范畴。

## 性质

**泛性质.** 设 $\mathcal C$ 是任意小范畴，$\mathcal D$ 有所有小筛过余极限。记 $\mathcal S=\mathcal P^{\mathrm{sift}}(\mathcal C)$。沿 $j$ 限制给出等价

$$
\operatorname{Fun}^{\mathrm{sift}}(\mathcal S,\mathcal D)
\xrightarrow{\ \sim\ }\operatorname{Fun}(\mathcal C,\mathcal D).
$$

左边只取保持小筛过余极限的函子。右边的函子 $G$ 可以任取，逆向的等价把它送到沿 $j$ 的左 [[kan-extension|Kan 延拓]]。

![给定 G 后，从筛过余完备化到 D 的虚线函子延拓 G。](#fig-extension)
*虚线函子保持筛过余极限，因而可以用可表预层上的值计算它。*

若 $I$ 是小筛范畴，就有

$$
(\operatorname{Lan}_jG)\Bigl(\operatorname*{colim}_{i\in I}j(c_i)\Bigr)
\simeq \operatorname*{colim}_{i\in I}G(c_i).
$$

若 $\mathcal C$ 有有限余积且 $\mathcal D$ 有所有小余极限，这个延拓保持所有小余极限当且仅当 $G$ 保持有限余积。

**可表现性.** 设 $\mathcal C$ 有有限余积。由 Yoneda 引理，满足上述保积条件的预层恰好是相对于下列一小族态射的局部对象。其中 $\varnothing$ 是始预层，$a,b$ 遍历 $\mathcal C$ 的对象。

$$
\varnothing\longrightarrow j(0),\qquad
j(a)\sqcup j(b)\longrightarrow j(a\sqcup b).
$$

因此 $\mathcal P_\Sigma(\mathcal C)$ 是[[presentable-category|可表现范畴]]。要在其中作余极限，可以先在预层范畴里逐点计算，再施以局部化函子 $L_\Sigma$。

![局部化函子与满嵌入构成伴随。](#fig-localization)
*开头逐点算出的余积经 $L_\Sigma$ 就变成了 $j(k[x,y])$。*

若 $\mathcal C$ 是只有两个对象的离散范畴，情形就不同了。筛范畴的几何实现可缩，故由这两个可表预层组成的筛过图表都等价于常值图表，余极限仍是原来的值。于是 $\mathcal P^{\mathrm{sift}}(\mathcal C)\simeq\mathcal C$，连始对象都没有。

**紧投射生成元.** 当 $\mathcal C$ 有有限余积时，$\mathcal P_\Sigma(\mathcal C)$ 的每个对象都可以写成单纯对象的[[geometric-realization-simplicial|几何实现]]，其中每一层都是可表预层的[[filtered-colimit|滤过余极限]]。

每个 $j(c)$ 都是[[compact-projective-object|紧投射对象]]。事实上，$\operatorname{Map}(j(c),-)$ 等价于在 $c$ 处求值，而筛过余极限可以逐点计算。

## 关联

**余切复形.** 固定交换环 $k$。在多项式 $k$-代数上取 Kähler 微分模，再作保持筛过余极限的延拓，就得到生象交换 $k$-代数的[[cotangent-complex|余切复形]]。由于系数环随代数而变，要将环与模一起延拓。

$$
P\longmapsto (P,\Omega^1_{P/k}),\qquad
B\longmapsto (B,\mathbb L_{B/k}).
$$

**母题空间.** 设 $S$ 是拟紧拟分离概形。在有限表现的光滑 $S$-概形所成的范畴 $\mathsf{Sm}_S$ 中，有限余积是不交并。因此 $\mathcal P_\Sigma(\mathsf{Sm}_S)$ 中的预层把有限不交并变为积。再要求 Nisnevich 下降和 $\mathbb A^1$-同伦不变性，就得到母题空间。

## 补充

### 原点的导出自交

在生象交换 $k$-代数中，沿两份取值同态 $e\colon k[x]\to k$，$x\mapsto 0$ 作推出。

![两条取值同态的推出为导出张量积。](#fig-origin)
*两份 $k$ 都通过 $e$ 看成 $k[x]$-代数。*

要计算这个推出的同伦群，可以在底层模上计算导出张量积。取 $k$ 的自由 $k[x]$-模消解

$$
0\longrightarrow k[x]\xrightarrow{\cdot x} k[x]\xrightarrow{e} k\longrightarrow 0.
$$

去掉增广项，再与另一份 $k$ 在 $k[x]$ 上作张量积。由于 $x$ 在 $k$ 中的像是 $0$，乘 $x$ 就变成了零映射，所得复形为

$$
\underset{1}{k}\xrightarrow{\ 0\ }\underset{0}{k}.
$$

两项下方的数字表示同调次数。由于微分为零，复形在第 $1$ 次和第 $0$ 次的同调都同构于 $k$，故

$$
\pi_i(k\otimes^{\mathbb L}_{k[x]}k)\cong
\begin{cases}
k & i=0,1,\\
0 & i>1.
\end{cases}
$$

在经典交换 $k$-代数中，同一对态射的推出只给出 $k$。

# sifted cocompletion

The sifted cocompletion of a small category $\mathcal C$ freely adjoins all small [[sifted-colimit|sifted colimits]] to $\mathcal C$. What do we gain by singling out these colimits?

Let $k$ be a commutative ring. In the category of polynomial $k$-algebras in finitely many variables, the coproduct of $k[x]$ and $k[y]$ is $k[x,y]$. Does the Yoneda embedding $j$ carry this coproduct to a coproduct in the category of all presheaves?

There is a unique $k$-algebra map from $k$ to each polynomial $k$-algebra. Since presheaf coproducts are computed pointwise, evaluating at $k$ gives two points on one side and just one on the other.

$$
\begin{aligned}
(j(k[x])\sqcup j(k[y]))(k)&\simeq *\sqcup *,\\
j(k[x,y])(k)&\simeq *.
\end{aligned}
$$

In the sifted cocompletion the coproduct is indeed $j(k[x,y])$. Why does changing the category change the answer?

## Definition

Let $\mathcal C$ be a small category. Write $\mathcal P(\mathcal C)$ for its category of anima-valued [[presheaf|presheaves]] and $j$ for the Yoneda embedding.

$$
\begin{aligned}
\mathcal P(\mathcal C)&=\operatorname{Fun}(\mathcal C^{\mathrm{op}},\mathsf{An}),\\
j(c)&=\operatorname{Map}_{\mathcal C}(-,c).
\end{aligned}
$$

The **sifted cocompletion** $\mathcal P^{\mathrm{sift}}(\mathcal C)$ of $\mathcal C$ is the smallest full subcategory of $\mathcal P(\mathcal C)$ that contains the representables and is closed under small sifted colimits. When $\mathcal C$ has finite coproducts, we also write $\mathcal P_\Sigma(\mathcal C)$.

## Equivalent characterizations

Suppose $\mathcal C$ has finite coproducts and write $0$ for its initial object. A presheaf $F$ belongs to $\mathcal P_\Sigma(\mathcal C)$ if and only if it takes finite coproducts to finite products. Explicitly, the following maps must be equivalences for every $a,b\in\mathcal C$.

$$
\begin{aligned}
F(0)&\longrightarrow *,\\
F(a\sqcup b)&\longrightarrow F(a)\times F(b).
\end{aligned}
$$

Representables have this property by the universal property of coproducts. Presheaf colimits are computed pointwise. Since sifted colimits of animae commute with finite products, this property passes to sifted colimits.

Conversely, suppose $F$ takes finite coproducts to finite products. To express $F$ as a colimit of representables, take the opposite $\mathcal I=\operatorname{El}(F)^{\mathrm{op}}$ of its [[category-of-elements|category of elements]]. A morphism from $(a,x)$ to $(b,y)$ in $\mathcal I$ consists of a map $u\colon a\to b$ and a path from $x$ to $F(u)(y)$.

First choose a point $e\in F(0)$. Then $(0,e)$ is initial in $\mathcal I$. Indeed, the anima of maps $0\to a$ is contractible for every $a$, and for each such map the required path lies in the contractible anima $F(0)$.

For the coproduct of $(a,x)$ and $(b,y)$, start with the coproduct $a\sqcup b$ in $\mathcal C$ and write $i_a,i_b$ for the inclusions. The second equivalence lets us choose a point $z\in F(a\sqcup b)$ and paths

$$
\alpha\colon x\simeq F(i_a)(z),\qquad
\beta\colon y\simeq F(i_b)(z).
$$

These data give the two horizontal maps below. To test the universal property of $(a\sqcup b,z)$, take any two maps from $(a,x)$ and $(b,y)$ to a common object $(d,w)$.

![The two given maps to (d,w) should factor through (a⊔b,z) by a dashed map making the two triangles commute.](#fig-copair)
*Each morphism consists of a map in $\mathcal C$ and a path. For the dashed morphism we need both $h$ and $\gamma$.*

First consider the maps in $\mathcal C$. By the universal property of the coproduct, the choices of $h\colon a\sqcup b\to d$ together with homotopies $hi_a\simeq u$ and $hi_b\simeq v$ form a contractible anima.

Fix $h$ and the two homotopies. We still need a path $\gamma\colon z\simeq F(h)(w)$. Using the chosen homotopies to identify the corresponding endpoints, we can express commutativity of the two triangles as

$$
\begin{aligned}
F(i_a)(\gamma)\circ\alpha&\simeq p,\\
F(i_b)(\gamma)\circ\beta&\simeq q.
\end{aligned}
$$

The equivalence $F(a\sqcup b)\to F(a)\times F(b)$ induces an equivalence on the corresponding path animae. Prepending $\alpha$ and $\beta$ preserves this equivalence since paths are invertible. Its fiber at $(p,q)$ is therefore contractible. Together with the first step, this shows that the choices of a dashed morphism, including homotopies making the triangles commute, form a contractible anima. This proves the coproduct property.

Binary coproducts give the diagonal functor a left adjoint, so the diagonal is cofinal. Thus $\mathcal I$ is [[sifted-category|sifted]], and the Yoneda density formula exhibits $F$ as a sifted colimit.

$$
F\simeq\operatorname*{colim}_{(c,x)\in\mathcal I}j(c).
$$

## Examples

**Coproducts of polynomial rings.** Write $\mathcal C=\mathsf{Poly}_k^{\mathrm{fg}}$ for the category in the introduction. To check that $j(k[x,y])$ is the coproduct in $\mathcal P_\Sigma(\mathcal C)$, consider maps from it to an arbitrary $F\in\mathcal P_\Sigma(\mathcal C)$. By the [[yoneda-lemma|Yoneda lemma]], the map we need to check is

$$
F(k[x,y])\longrightarrow F(k[x])\times F(k[y]).
$$

This is precisely the second equivalence above. The pointwise coproduct in the introduction fails even the first condition, since $k$ is initial.

**Polynomial operations.** Put $A=F(k[t])$. A polynomial ring in $n$ variables is a coproduct of $n$ copies of $k[t]$, so

$$
F(k[x_1,\ldots,x_n])\simeq A^n.
$$

For example, take $f\in k[x,y]$ and let $\varphi_f\colon k[t]\to k[x,y]$ send $t$ to $f$. By contravariance, $F$ turns $\varphi_f$ into a binary operation on $A$.

![The equivalence identifies the map induced by substitution with a binary operation.](#fig-operation)
*Restriction along the inclusions of the two variables gives the top equivalence.*

Taking $f=x+y$ or $xy$ gives addition or multiplication. Substitution of polynomials is composition of ring maps, so functoriality of $F$ supplies the homotopies relating the operations and all their higher coherences. The category $\mathcal P_\Sigma(\mathsf{Poly}_k^{\mathrm{fg}})$ is the category of animated commutative $k$-algebras. For $k=\mathbb Z$ this gives the category of [[animated-commutative-ring|animated commutative rings]].

## Properties

**Universal property.** Let $\mathcal C$ be any small category, let $\mathcal D$ admit small sifted colimits, and put $\mathcal S=\mathcal P^{\mathrm{sift}}(\mathcal C)$. Restriction along $j$ gives an equivalence

$$
\operatorname{Fun}^{\mathrm{sift}}(\mathcal S,\mathcal D)
\xrightarrow{\ \sim\ }\operatorname{Fun}(\mathcal C,\mathcal D).
$$

On the left we take functors preserving small sifted colimits. On the right there is no restriction on $G$. The inverse equivalence takes $G$ to its left [[kan-extension|Kan extension]] along $j$.

![The dashed functor from the sifted cocompletion to D extends G.](#fig-extension)
*The dashed functor preserves sifted colimits, so we can compute it from its values on representables.*

For any small sifted category $I$ we have

$$
(\operatorname{Lan}_jG)\Bigl(\operatorname*{colim}_{i\in I}j(c_i)\Bigr)
\simeq \operatorname*{colim}_{i\in I}G(c_i).
$$

If $\mathcal C$ has finite coproducts and $\mathcal D$ admits all small colimits, the extension preserves all small colimits if and only if $G$ preserves finite coproducts.

**Presentability.** Suppose $\mathcal C$ has finite coproducts. By the Yoneda lemma, the presheaves taking finite coproducts to finite products are precisely the objects local with respect to the following small family of maps in $\mathcal P(\mathcal C)$. Here $\varnothing$ is the initial presheaf and $a,b$ range over the objects of $\mathcal C$.

$$
\varnothing\longrightarrow j(0),\qquad
j(a)\sqcup j(b)\longrightarrow j(a\sqcup b).
$$

Thus $\mathcal P_\Sigma(\mathcal C)$ is [[presentable-category|presentable]]. To compute a colimit in it, first take the pointwise colimit of presheaves and then apply the localization functor $L_\Sigma$.

![The localization functor is left adjoint to the full inclusion.](#fig-localization)
*Applying $L_\Sigma$ to the pointwise coproduct in the introduction gives $j(k[x,y])$.*

Now take $\mathcal C$ to be the discrete category on two objects. A sifted category has contractible geometric realization, so a sifted diagram of these two representables is constant up to equivalence, and its colimit is that same representable. Thus $\mathcal P^{\mathrm{sift}}(\mathcal C)\simeq\mathcal C$ has no initial object.

**Compact projective generators.** When $\mathcal C$ has finite coproducts, every object of $\mathcal P_\Sigma(\mathcal C)$ is the [[geometric-realization-simplicial|geometric realization]] of a simplicial object whose terms are [[filtered-colimit|filtered colimits]] of representables.

Each $j(c)$ is [[compact-projective-object|compact projective]]. Indeed, $\operatorname{Map}(j(c),-)$ is evaluation at $c$, and sifted colimits are computed pointwise.

## Connections

**Cotangent complexes.** Fix a commutative ring $k$. Extending Kähler differentials on polynomial $k$-algebras by sifted colimits gives the [[cotangent-complex|cotangent complex]] of an animated commutative $k$-algebra. Since the ring of scalars varies, we extend the pair consisting of the algebra and its module.

$$
P\longmapsto (P,\Omega^1_{P/k}),\qquad
B\longmapsto (B,\mathbb L_{B/k}).
$$

**Motivic spaces.** Let $S$ be a quasi-compact, quasi-separated scheme. Finite coproducts in the category $\mathsf{Sm}_S$ of smooth, finitely presented $S$-schemes are disjoint unions. Thus presheaves in $\mathcal P_\Sigma(\mathsf{Sm}_S)$ take finite disjoint unions to products. Imposing Nisnevich descent and $\mathbb A^1$-homotopy invariance gives motivic spaces.

## Supplements

### The derived self-intersection of the origin

In animated commutative $k$-algebras, form the pushout of two copies of evaluation at the origin, $e\colon k[x]\to k$, $x\mapsto 0$.

![The pushout of the two evaluation maps is the derived tensor product.](#fig-origin)
*Both copies of $k$ are $k[x]$-algebras via $e$.*

To find the homotopy groups of the pushout we can compute the derived tensor product of the underlying modules. Take the free $k[x]$-module resolution

$$
0\longrightarrow k[x]\xrightarrow{\cdot x} k[x]\xrightarrow{e} k\longrightarrow 0.
$$

Drop the augmentation and tensor over $k[x]$ with the other copy of $k$. Since $x$ maps to zero in $k$, multiplication by $x$ becomes the zero differential in the complex

$$
\underset{1}{k}\xrightarrow{\ 0\ }\underset{0}{k}.
$$

The numbers beneath the terms indicate homological degrees. Both homology groups are $k$, so

$$
\pi_i(k\otimes^{\mathbb L}_{k[x]}k)\cong
\begin{cases}
k & i=0,1,\\
0 & i>1.
\end{cases}
$$

In ordinary commutative $k$-algebras the pushout of the same two maps is just $k$.

# 图源 / Figure sources

```tikz fig-copair
\begin{tikzpicture}[>={Stealth[length=4.4pt,width=3.7pt,inset=.9pt]},line cap=round,line join=round,font=\large]
\definecolor{ink}{HTML}{073768}
\definecolor{slate}{HTML}{4F6577}
\definecolor{jade}{HTML}{067565}
\definecolor{rust}{HTML}{B34C20}
\definecolor{rule}{HTML}{C5D3DC}
\tikzset{given/.style={ink,line width=.94pt,->,shorten >=1.9pt,shorten <=1.9pt},
  wanted/.style={jade,line width=1.02pt,->,dash pattern=on 3pt off 2.3pt,shorten >=2pt,shorten <=2pt}}
\node[ink] (A) at (-3.47,0) {$(a,x)$};
\node[ink] (B) at (3.47,0) {$(b,y)$};
\node[ink] (C) at (0,0) {$(a\sqcup b,z)$};
\node[ink] (D) at (0,-2.29) {$(d,w)$};
\draw[given] (A)--node[above=2pt] {$(i_a,\alpha)$}(C);
\draw[given] (B)--node[above=2pt] {$(i_b,\beta)$}(C);
\draw[given] (A)--node[pos=.52,below left=1pt] {$(u,p)$}(D);
\draw[given] (B)--node[pos=.52,below right=1pt] {$(v,q)$}(D);
\node[jade,inner sep=2pt] (H) at (0,-1.145) {$(h,\gamma)$};
\draw[wanted,-,shorten >=0pt] (C)--(H);
\draw[wanted,shorten <=0pt] (H)--(D);
\end{tikzpicture}
```

```tikz fig-operation
\begin{tikzcd}[column sep=3.5em, row sep=2.7em]
F(k[x,y])\arrow[r,"\sim"]\arrow[dr,"F(\varphi_f)"'] & A^2\arrow[d,dashed,"\widetilde f"] \\
& A
\end{tikzcd}
```

```tikz fig-extension
\begin{tikzcd}[column sep=3.6em, row sep=2.8em]
\mathcal C\arrow[r,hook,"j"]\arrow[dr,"G"'] & \mathcal S\arrow[d,dashed,"\operatorname{Lan}_jG"] \\
& \mathcal D
\end{tikzcd}
```

```tikz fig-localization
\begin{tikzcd}[column sep=4.7em]
\mathcal P(\mathcal C)\arrow[r,shift left=1.1ex,"L_\Sigma"] \arrow[r,phantom,"\bot" description] & \mathcal P_\Sigma(\mathcal C)\arrow[l,hook,shift left=1.1ex,"\iota"]
\end{tikzcd}
```

```tikz fig-origin
\begin{tikzcd}[column sep=3.2em, row sep=2.5em]
k[x]\arrow[r,"e"]\arrow[d,"e"'] & k\arrow[d]\\
k\arrow[r] & k\otimes^{\mathbb L}_{k[x]}k\arrow[ul,phantom,very near start,"\ulcorner"]
\end{tikzcd}
```
