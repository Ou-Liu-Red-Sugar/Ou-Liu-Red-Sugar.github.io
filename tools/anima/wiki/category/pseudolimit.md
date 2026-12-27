+++
order = 50
catalog_order = 143
related = ["limit", "cocycle-condition", "stack-category-valued", "homotopy-coherent", "ordinary-category", "totalization", "cech-nerve", "core"]
glossary = ["I:pseudolimit"]
aliases = ["伪极限", "2-limit"]
keywords = ["2-拉回", "2-pullback", "isofibration"]

[[references]]
author = "The Stacks Project Authors"
title = "The Stacks Project, Categories"
url = "https://stacks.math.columbia.edu/tag/003R"
lang = "en"
locators = [{locator = "Example 4.31.3 and Lemma 4.31.4 (Tags 003R, 02X9)"}]
+++

# 2-极限

设概形 $X$ 由两个开集 $U,V$ 覆盖，记 $W=U\cap V$。要把 $U$ 上的向量丛 $E_U$ 和 $V$ 上的向量丛 $E_V$ 粘成 $X$ 上的向量丛，需要指定一个同构，说明在交集上怎样把这两个向量丛认作同一个。

$$
\alpha\colon E_U|_W\xrightarrow{\sim} E_V|_W.
$$

再给一份粘合数据 $(E'_U,E'_V,\alpha')$。从第一份数据到第二份数据的态射由一对局部态射 $u\colon E_U\to E'_U$ 和 $v\colon E_V\to E'_V$ 给出。它们能粘起来，当且仅当下图交换。

![两组向量丛在交集上各有一个水平同构，两条竖箭头是局部态射的限制](#fig-bundles)
*横向的过渡映射都是同构。纵向的态射不必可逆，例如两者都可以是零态射。*

这些粘合数据和它们之间的态射组成一个范畴，称为两个限制函子 $\mathsf{Vect}(U)\to\mathsf{Vect}(W)$ 和 $\mathsf{Vect}(V)\to\mathsf{Vect}(W)$ 的 **$2$-拉回**。向量丛及其态射都能粘合，所以把 $X$ 上的向量丛限制到两片上，就给出了从 $\mathsf{Vect}(X)$ 到这个 $2$-拉回的等价。

![从 X 上的向量丛范畴向右和向下分别限制到 U 和 V，再限制到交集 W](#fig-2)
*方块中的自然同构把同一个向量丛先后限制到 $W$ 的两种结果联系起来。它在给定向量丛上的分量就是所需的 $\alpha$。*

这里，交集上的同构也是对象的一部分。换成一般的范畴值图表，就要沿每条箭头指定比较同构，还要说明这些同构怎样与复合相容。这就引出了 $2$-极限。

## 定义

记 $\mathsf{Cat}_{\mathsf{Set}}\subseteq\mathsf{Cat}$ 为小[[ordinary-category|经典范畴]]组成的满子范畴。设 $I$ 是小经典范畴，给定图表

$$
F\colon I\longrightarrow\mathsf{Cat}_{\mathsf{Set}}.
$$

沿用《几何生象》卷一的约定，称 $F$ 在 $\mathsf{Cat}$ 中的[[limit|极限]]为它的 **$2$-极限**（伪极限），记作 $\operatorname{plim}_{i\in I}F(i)$。

## 等价刻画

**比较同构.** 对经典范畴 $\mathcal C,\mathcal D$，映射生象 $\operatorname{Map}_{\mathsf{Cat}}(\mathcal C,\mathcal D)$ 的点是函子，两点之间的路径是相应函子间的自然同构。因此可以用伪函子来给出图表 $F$。除了各个范畴 $F(i)$ 和函子 $F(a)$，它还带有与单位律和结合律相容的自然同构

$$
\begin{aligned}
\eta_i&\colon\mathrm{id}_{F(i)}\xrightarrow{\sim} F(\mathrm{id}_i),\\
\mu_{a,b}&\colon F(b)F(a)\xrightarrow{\sim}F(ba),
\end{aligned}
$$

其中 $i\xrightarrow{a}j\xrightarrow{b}k$，$ba=b\circ a$。

要给出 $2$-极限中的对象，先为每个 $i$ 选取 $x_i\in F(i)$，再为每条态射 $a\colon i\to j$ 指定同构

$$
\phi_a\colon F(a)(x_i)\xrightarrow{\sim}x_j.
$$

沿恒等态射过渡时，要求 $\phi_{\mathrm{id}_i}\circ\eta_i(x_i)=\mathrm{id}_{x_i}$。

先沿 $a$ 再沿 $b$ 过渡时，要把 $\phi_a$ 送到 $F(k)$ 中才能与 $\phi_b$ 复合。所得同构须与沿 $ba$ 过渡的同构相容，即下图交换。

![从 F(b)F(a) 作用在 xᵢ 上所得的对象出发，一边用复合同构和 φba，另一边用 F(b)(φa) 和 φb，终点都是 xₖ](#fig-1)
*上边的 $\mu_{a,b}(x_i)$ 把两个起点认作同一个对象。这个交换条件称为上闭链条件。*

**态射.** 从 $(x_i,\phi_a)$ 到 $(y_i,\psi_a)$ 的态射由一族 $u_i\colon x_i\to y_i$ 给出，要求对每条 $a\colon i\to j$，下图都交换。

![上边和下边是两组比较同构，两条竖箭头分别是 F(a) 作用于 uᵢ 所得的态射和 uⱼ](#fig-morphism)
*和局部态射的粘合一样，这里只要求 $u_i$ 与比较同构相容。恒等态射和复合都逐项定义。*

**泛性质.** 记刚构造的范畴为 $\mathcal L$。给出从经典范畴 $\mathcal T$ 到 $\mathcal L$ 的函子，就是给出一族函子 $H_i\colon\mathcal T\to F(i)$ 及一族满足上述单位和复合条件的自然同构 $F(a)H_i\xrightarrow{\sim}H_j$。这正是以 $\mathcal T$ 为顶点的锥。

两个这样的函子之间的自然同构也逐项给出，并与各个比较同构相容。于是有自然等价

$$
\operatorname{Map}_{\mathsf{Cat}}(\mathcal T,\mathcal L)
\simeq\lim_{i\in I}\operatorname{Map}_{\mathsf{Cat}}(\mathcal T,F(i)).
$$

对于任意小范畴 $\mathcal T$ 和经典范畴 $\mathcal A$，沿 $\mathcal T\to\mathrm h\mathcal T$ 预复合，给出自然等价

$$
\operatorname{Map}_{\mathsf{Cat}}(\mathrm h\mathcal T,\mathcal A)
\simeq\operatorname{Map}_{\mathsf{Cat}}(\mathcal T,\mathcal A).
$$

分别取 $\mathcal A=\mathcal L$ 和 $\mathcal A=F(i)$，可知 $\mathcal L$ 满足极限的泛性质。固定 $\mathcal T$ 后，$\operatorname{Fun}(\mathcal T,-)$ 是 $\mathcal T\times-$ 的右伴随，因而保持极限。于是有范畴的等价

$$
\operatorname{Fun}(\mathcal T,\mathcal L)
\simeq\lim_{i\in I}\operatorname{Fun}(\mathcal T,F(i)).
$$

## 例子

**两个函子的拉回.** 给定图表 $\mathcal C\xrightarrow{p}\mathcal E\xleftarrow{q}\mathcal D$。按上面的刻画，除了 $c\in\mathcal C$ 和 $d\in\mathcal D$，还要给出 $e\in\mathcal E$ 及两个同构

$$
p(c)\xrightarrow[\sim]{s}e\xleftarrow[\sim]{t}q(d).
$$

用 $t$ 把 $e$ 与 $q(d)$ 等同，就只留下同构 $\alpha=t^{-1}s$。反过来，给定 $\alpha$，可以取 $e=q(d)$，$t=\mathrm{id}$，$s=\alpha$。因此 $2$-拉回 $\mathcal C\times_{\mathcal E}^{(2)}\mathcal D$ 的对象可以写成三元组 $(c,d,\alpha)$。

从 $(c,d,\alpha)$ 到 $(c',d',\alpha')$ 的态射是一对使下图交换的态射 $u\colon c\to c'$、$v\colon d\to d'$。

![上边和下边是比较同构 α 和 α′，左边是 p(u)，右边是 q(v)](#fig-pair)
*把 $p,q$ 换成向量丛的两个限制函子，就得到了开头的方块。*

**单对象群胚.** 设 $G$ 为群，$\mathbf B G$ 是只有一个对象、自同构群为 $G$ 的群胚。考虑两个从终范畴 $*$ 到 $\mathbf B G$ 的函子。三元组中前两项都只有一种选择，第三项却可以是任意群元 $g\in G$。

由于 $u,v$ 只能是恒等态射，上面的方块恰在 $g=g'$ 时交换。因此 $2$-拉回是以 $G$ 为对象集的离散范畴。若在经典范畴和函子组成的经典范畴里取严格拉回，只要求两个像相等，便只得到一个点。

$$
\begin{aligned}
*\times^{(2)}_{\mathbf B G} *&\simeq G_{\mathrm{disc}},\\
*\times^{\mathrm{strict}}_{\mathbf B G} *&\cong *.
\end{aligned}
$$

**两条平行的恒等函子.** 若 $\mathcal C\rightrightarrows\mathcal C$ 的两条箭头都是恒等函子，比较同构就是两个同构 $u,v\colon x\to y$。用 $v$ 把 $y$ 与 $x$ 等同，便得到 $x$ 上的自同构 $v^{-1}u$。态射则是与这些自同构相容的态射。因此这个 $2$-极限等价于 $\operatorname{Fun}(\mathbf B\mathbb Z,\mathcal C)$，其中 $1\in\mathbb Z$ 作用为 $v^{-1}u$。

## 性质

**逐点等价.** 图表之间的自然变换 $F\to F'$ 若逐点给出范畴等价，它本身就是函子范畴中的等价。取极限便得到

$$
\operatorname{plim}_{i\in I}F(i)\xrightarrow{\sim}
\operatorname{plim}_{i\in I}F'(i).
$$

**用严格拉回计算.** 对图表 $\mathcal C\xrightarrow{p}\mathcal E\xleftarrow{q}\mathcal D$，严格拉回可以看成 $2$-拉回中 $\alpha$ 为恒等态射的三元组组成的满子范畴。若 $p,q$ 中有一个能提升同构（isofibration），这个包含就是等价。

例如，设 $p$ 能提升同构。给定三元组 $(c,d,\alpha)$，就可以把从 $p(c)$ 出发的同构 $\alpha$ 提升为从 $c$ 出发的同构 $\tilde\alpha\colon c\to c'$，使 $p(c')=q(d)$ 且 $p(\tilde\alpha)=\alpha$。

![上边为 α，左边为提升后再应用 p 得到的 α，另外两边为恒等态射](#fig-lift)
*这说明 $(\tilde\alpha,\mathrm{id}_d)$ 把原三元组同构到严格拉回中的 $(c',d,\mathrm{id})$。若 $q$ 能提升同构，就提升 $\alpha^{-1}$。*

**群胚核.** 取[[core|群胚核]]是包含函子 $\mathsf{An}\hookrightarrow\mathsf{Cat}$ 的右伴随，因而保持极限。所以

$$
\Bigl(\operatorname{plim}_{i\in I}F(i)\Bigr)^\simeq
\simeq\lim_{i\in I}F(i)^\simeq.
$$

## 关联

**下降数据.** 对一般的开覆盖 $\{U_i\to X\}$，要在每个 $U_i$ 上给出向量丛 $E_i$，再在 $U_{ij}=U_i\cap U_j$ 上指定同构 $\phi_{ij}\colon E_i|_{U_{ij}}\xrightarrow{\sim}E_j|_{U_{ij}}$。当三片相交时，要在 $U_{ijk}=U_i\cap U_j\cap U_k$ 上检验[[cocycle-condition|上闭链条件]]。

![三个开集的三重交叠着色，实线标出两次过渡，虚线标出直接过渡](#fig-3)
*把三个同构都限制到着色的交集上，就应有 $\phi_{ik}=\phi_{jk}\circ\phi_{ij}$。*

例如，在 $\mathbb Q$ 上的概形中，设三重交叠非空，三个线丛都平凡。若 $\phi_{ij}=\phi_{jk}=\mathrm{id}$ 而 $\phi_{ik}=-\mathrm{id}$，那么在三重交叠上，截面 $1$ 经 $\phi_{ik}$ 变成 $-1$，经 $\phi_{jk}\circ\phi_{ij}$ 却仍是 $1$。这样的同构不能用来粘合线丛。

**叠与整体化.** 设 $\mathcal C$ 为小经典范畴，配备 Grothendieck 拓扑。设 $\mathcal F\colon\mathcal C^{\mathrm{op}}\to\mathsf{Cat}_{\mathsf{Set}}$ 为伪函子。给定 $X$ 的覆盖筛 $\mathcal U$，将 $X$ 上的对象沿筛中的各个态射限制，就得到一份下降数据。相应的限制函子为

$$
\mathcal F(X)\longrightarrow
\operatorname{plim}_{(T\to X)\in\mathcal U^{\mathrm{op}}}\mathcal F(T).
$$

若对每个 $X$ 和每个覆盖筛 $\mathcal U$，这个函子都是等价，就称 $\mathcal F$ 为[[stack-category-valued|叠]]。

对于一般的 $\mathsf{Cat}$ 值预层 $\mathcal F$，下降数据还包括多重交叠上的[[homotopy-coherent|高阶相容性]]。若覆盖 $U\to X$ 的 [[cech-nerve|Čech 脉]]为 $U_\bullet$，相应的下降条件可用[[totalization|整体化]]写成

$$
\begin{aligned}
\mathcal F(X)&\xrightarrow{\sim}\operatorname{Tot}(\mathcal F(U_\bullet))\\
&\simeq\lim_{[n]\in\mathbb{\Delta}}\mathcal F(U_n).
\end{aligned}
$$

## 补充

### 单对象群胚的严格拉回

设 $\mathbf E G$ 是以 $G$ 的元素为对象、每对对象之间恰有一条态射的群胚。选单位元就得到等价 $*\to\mathbf E G$。把唯一的态射 $g\to h$ 送到 $hg^{-1}$，就定义了函子 $p\colon\mathbf E G\to\mathbf B G$。

![将从单点到群胚的函子分解成等价和能提升同构的函子，替换原图表的左边一项](#fig-eg)
*给定 $g\in G$，可将 $a\in G$ 提升为 $g\to ag$，因为 $(ag)g^{-1}=a$。*

两行图表逐点等价。第二行的严格拉回中，每个 $g$ 给出一个对象。要让 $g\to h$ 成为这个拉回中的态射，须有 $hg^{-1}=1$，即 $h=g$。因此

$$
\mathbf E G\times^{\mathrm{strict}}_{\mathbf B G}*
\cong G_{\mathrm{disc}}
\simeq *\times_{\mathbf B G}^{(2)}*.
$$

# pseudolimit

Suppose two open sets $U,V$ cover a scheme $X$, and put $W=U\cap V$. To glue a vector bundle $E_U$ on $U$ to a vector bundle $E_V$ on $V$, we must specify how to identify their restrictions to the overlap.

$$
\alpha\colon E_U|_W\xrightarrow{\sim} E_V|_W.
$$

Now take a second set of gluing data $(E'_U,E'_V,\alpha')$. A morphism between the two sets of data is a pair of local maps $u\colon E_U\to E'_U$ and $v\colon E_V\to E'_V$ that glue. The condition for gluing is that the square commute.

![Two horizontal isomorphisms identify the restrictions to the overlap. The vertical maps are the restrictions of the local maps.](#fig-bundles)
*The horizontal transition maps are isomorphisms. The vertical maps need not be invertible. For instance, both can be zero.*

The gluing data and their morphisms form a category, the **$2$-pullback** of the restriction functors $\mathsf{Vect}(U)\to\mathsf{Vect}(W)$ and $\mathsf{Vect}(V)\to\mathsf{Vect}(W)$. Since vector bundles and their morphisms glue, restriction from $X$ to the two opens gives an equivalence from $\mathsf{Vect}(X)$ to this $2$-pullback.

![Vector bundles on X restrict to U and V and then to their intersection W](#fig-2)
*The natural isomorphism in the square identifies the two restrictions to $W$. Its component at a given vector bundle supplies the gluing isomorphism $\alpha$.*

The isomorphism on the overlap is part of the object. For a general diagram of categories, we specify a comparison isomorphism along each arrow and ask that these isomorphisms respect composition. This leads to the notion of a pseudolimit.

## Definition

Let $\mathsf{Cat}_{\mathsf{Set}}\subseteq\mathsf{Cat}$ be the full subcategory of small [[ordinary-category|ordinary categories]]. For a small ordinary category $I$, consider a diagram

$$
F\colon I\longrightarrow\mathsf{Cat}_{\mathsf{Set}}.
$$

Following the convention of Volume I of The Anima of Geometry, we call the [[limit|limit]] of $F$ in $\mathsf{Cat}$ its **pseudolimit** or **$2$-limit**, denoted by $\operatorname{plim}_{i\in I}F(i)$.

## Equivalent characterizations

**Comparison isomorphisms.** For ordinary categories $\mathcal C,\mathcal D$, the points of $\operatorname{Map}_{\mathsf{Cat}}(\mathcal C,\mathcal D)$ are functors, and paths between them are natural isomorphisms. We can therefore specify $F$ by a pseudofunctor. In addition to the categories $F(i)$ and functors $F(a)$ it comes with natural isomorphisms

$$
\begin{aligned}
\eta_i&\colon\mathrm{id}_{F(i)}\xrightarrow{\sim} F(\mathrm{id}_i),\\
\mu_{a,b}&\colon F(b)F(a)\xrightarrow{\sim}F(ba)
\end{aligned}
$$

for $i\xrightarrow{a}j\xrightarrow{b}k$, where $ba=b\circ a$. These satisfy the unit and associativity axioms.

An object of the pseudolimit consists of objects $x_i\in F(i)$ and, for each morphism $a\colon i\to j$, an isomorphism

$$
\phi_a\colon F(a)(x_i)\xrightarrow{\sim}x_j.
$$

For an identity morphism we require $\phi_{\mathrm{id}_i}\circ\eta_i(x_i)=\mathrm{id}_{x_i}$.

To make the transition along $a$ and then $b$, first apply $F(b)$ to $\phi_a$ so we can compose it with $\phi_b$ in $F(k)$. Compatibility with the transition along $ba$ means that the square commutes.

![The route using the composition isomorphism and φba agrees with the route using F(b)(φa) and φb](#fig-1)
*The top isomorphism $\mu_{a,b}(x_i)$ identifies the two starting objects. Commutativity is the cocycle condition.*

**Morphisms.** A morphism from $(x_i,\phi_a)$ to $(y_i,\psi_a)$ is a family of maps $u_i\colon x_i\to y_i$ making the following square commute for every $a\colon i\to j$.

![The horizontal maps are the comparison isomorphisms. The vertical maps are F(a)(uᵢ) on the left and uⱼ on the right.](#fig-morphism)
*As for gluing local maps, the $u_i$ need only respect the comparison isomorphisms. Identities and composition are defined componentwise.*

**Universal property.** Denote the category just constructed by $\mathcal L$. A functor from an ordinary category $\mathcal T$ to $\mathcal L$ amounts to functors $H_i\colon\mathcal T\to F(i)$ and natural isomorphisms $F(a)H_i\xrightarrow{\sim}H_j$ satisfying the unit and composition conditions above. These are precisely the data of a cone with vertex $\mathcal T$.

A natural isomorphism between two such functors is a family of natural isomorphisms compatible with the comparisons. We thus have a natural equivalence

$$
\operatorname{Map}_{\mathsf{Cat}}(\mathcal T,\mathcal L)
\simeq\lim_{i\in I}\operatorname{Map}_{\mathsf{Cat}}(\mathcal T,F(i)).
$$

For any small category $\mathcal T$ and ordinary category $\mathcal A$, precomposition with $\mathcal T\to\mathrm h\mathcal T$ induces a natural equivalence

$$
\operatorname{Map}_{\mathsf{Cat}}(\mathrm h\mathcal T,\mathcal A)
\simeq\operatorname{Map}_{\mathsf{Cat}}(\mathcal T,\mathcal A).
$$

Applying this to $\mathcal L$ and each $F(i)$ proves the universal property for arbitrary $\mathcal T$. Moreover, $\operatorname{Fun}(\mathcal T,-)$ is right adjoint to $\mathcal T\times-$ and therefore preserves limits. This gives an equivalence of categories

$$
\operatorname{Fun}(\mathcal T,\mathcal L)
\simeq\lim_{i\in I}\operatorname{Fun}(\mathcal T,F(i)).
$$

## Examples

**The pullback of two functors.** Consider a diagram $\mathcal C\xrightarrow{p}\mathcal E\xleftarrow{q}\mathcal D$. In addition to $c\in\mathcal C$ and $d\in\mathcal D$, the description above calls for $e\in\mathcal E$ and two isomorphisms

$$
p(c)\xrightarrow[\sim]{s}e\xleftarrow[\sim]{t}q(d).
$$

Identifying $e$ with $q(d)$ via $t$ leaves the single isomorphism $\alpha=t^{-1}s$. Conversely, given $\alpha$, we can take $e=q(d)$, $t=\mathrm{id}$ and $s=\alpha$. Thus we can describe the objects of the $2$-pullback $\mathcal C\times_{\mathcal E}^{(2)}\mathcal D$ as triples $(c,d,\alpha)$.

A morphism from $(c,d,\alpha)$ to $(c',d',\alpha')$ is a pair $u\colon c\to c'$, $v\colon d\to d'$ making the following square commute.

![The comparison isomorphisms α and α′ are the horizontal arrows, with p(u) on the left and q(v) on the right](#fig-pair)
*Taking $p$ and $q$ to be the restriction functors for vector bundles recovers the opening square.*

**A one-object groupoid.** For a group $G$, let $\mathbf B G$ be the groupoid with one object and automorphism group $G$. Consider two functors from the terminal category $*$ to $\mathbf B G$. The first two entries in a triple are forced, but the third can be any element $g\in G$.

Since $u$ and $v$ must be identities, the square commutes precisely when $g=g'$. The $2$-pullback is therefore the discrete category on the set $G$. The strict pullback in the ordinary category of categories and functors asks only that the two images be equal and gives just a point.

$$
\begin{aligned}
*\times^{(2)}_{\mathbf B G} *&\simeq G_{\mathrm{disc}},\\
*\times^{\mathrm{strict}}_{\mathbf B G} *&\cong *.
\end{aligned}
$$

**Parallel identity functors.** If both arrows in $\mathcal C\rightrightarrows\mathcal C$ are the identity, the comparisons are two isomorphisms $u,v\colon x\to y$. Identifying $y$ with $x$ via $v$ leaves the automorphism $v^{-1}u$ of $x$. Morphisms are maps intertwining the automorphisms. The pseudolimit is therefore equivalent to $\operatorname{Fun}(\mathbf B\mathbb Z,\mathcal C)$, with $1\in\mathbb Z$ acting by $v^{-1}u$.

## Properties

**Pointwise equivalences.** A natural transformation of diagrams $F\to F'$ that is an equivalence at each object is an equivalence in the functor category. Taking limits gives

$$
\operatorname{plim}_{i\in I}F(i)\xrightarrow{\sim}
\operatorname{plim}_{i\in I}F'(i).
$$

**Computing with a strict pullback.** For $\mathcal C\xrightarrow{p}\mathcal E\xleftarrow{q}\mathcal D$, the strict pullback identifies with the full subcategory of the $2$-pullback on triples for which $\alpha$ is an identity. The inclusion is an equivalence if either $p$ or $q$ is an isofibration.

Suppose, for instance, that $p$ is an isofibration. Given $(c,d,\alpha)$, we can lift the isomorphism $\alpha$ starting at $p(c)$ to an isomorphism $\tilde\alpha\colon c\to c'$ with $p(c')=q(d)$ and $p(\tilde\alpha)=\alpha$.

![The top map is α and the left map is its lift followed by p. The other two maps are identities.](#fig-lift)
*The pair $(\tilde\alpha,\mathrm{id}_d)$ identifies the given triple with $(c',d,\mathrm{id})$ in the strict pullback. If $q$ is an isofibration, lift $\alpha^{-1}$ instead.*

**Groupoid cores.** Taking the [[core|groupoid core]] is right adjoint to the inclusion $\mathsf{An}\hookrightarrow\mathsf{Cat}$ and hence preserves limits. Thus

$$
\Bigl(\operatorname{plim}_{i\in I}F(i)\Bigr)^\simeq
\simeq\lim_{i\in I}F(i)^\simeq.
$$

## Connections

**Descent data.** For an open cover $\{U_i\to X\}$, take a vector bundle $E_i$ on each $U_i$ and specify isomorphisms $\phi_{ij}\colon E_i|_{U_{ij}}\xrightarrow{\sim}E_j|_{U_{ij}}$ on $U_{ij}=U_i\cap U_j$. On each triple intersection $U_{ijk}=U_i\cap U_j\cap U_k$ we must check the [[cocycle-condition|cocycle condition]].

![Three open sets with the triple intersection shaded. Solid arrows show the two successive transitions and a dashed arrow shows the direct transition.](#fig-3)
*After restriction to the shaded intersection, the three isomorphisms must satisfy $\phi_{ik}=\phi_{jk}\circ\phi_{ij}$.*

For example, take three trivial line bundles on a scheme over $\mathbb Q$ with nonempty triple overlap. If $\phi_{ij}=\phi_{jk}=\mathrm{id}$ and $\phi_{ik}=-\mathrm{id}$, then on the triple overlap $\phi_{ik}$ sends the section $1$ to $-1$, whereas $\phi_{jk}\circ\phi_{ij}$ sends it to $1$. These isomorphisms cannot glue the line bundles.

**Stacks and totalization.** Let $\mathcal C$ be a small ordinary category equipped with a Grothendieck topology and $\mathcal F\colon\mathcal C^{\mathrm{op}}\to\mathsf{Cat}_{\mathsf{Set}}$ a pseudofunctor. Given a covering sieve $\mathcal U$ on $X$, restricting an object over $X$ along the maps in the sieve yields descent data. The resulting restriction functor is

$$
\mathcal F(X)\longrightarrow
\operatorname{plim}_{(T\to X)\in\mathcal U^{\mathrm{op}}}\mathcal F(T).
$$

We call $\mathcal F$ a [[stack-category-valued|stack]] if this functor is an equivalence for every $X$ and every covering sieve $\mathcal U$.

For a general $\mathsf{Cat}$-valued presheaf $\mathcal F$, descent data also include [[homotopy-coherent|higher coherences]] on multiple overlaps. For a cover $U\to X$ with [[cech-nerve|Čech nerve]] $U_\bullet$, the descent condition can be written using [[totalization|totalization]] as

$$
\begin{aligned}
\mathcal F(X)&\xrightarrow{\sim}\operatorname{Tot}(\mathcal F(U_\bullet))\\
&\simeq\lim_{[n]\in\mathbb{\Delta}}\mathcal F(U_n).
\end{aligned}
$$

## Supplements

### A strict pullback for the one-object groupoid

Let $\mathbf E G$ be the groupoid whose objects are the elements of $G$ and which has exactly one morphism between any two objects. Choosing the identity gives an equivalence $*\to\mathbf E G$. The rule sending the unique map $g\to h$ to $hg^{-1}$ defines a functor $p\colon\mathbf E G\to\mathbf B G$.

![One functor from the point factors through an equivalence to EG followed by the isofibration to BG](#fig-eg)
*For $g\in G$, the arrow $a\in G$ lifts to $g\to ag$ since $(ag)g^{-1}=a$.*

The two diagrams are pointwise equivalent. Each $g$ gives an object of the strict pullback of the second diagram. The arrow $g\to h$ belongs to that pullback precisely when $hg^{-1}=1$, or $h=g$. Consequently

$$
\mathbf E G\times^{\mathrm{strict}}_{\mathbf B G}*
\cong G_{\mathrm{disc}}
\simeq *\times_{\mathbf B G}^{(2)}*.
$$

# 图源 / Figure sources

```tikz fig-bundles
\begin{tikzcd}[column sep=3.7em,row sep=2.4em]
E_U|_W\arrow[r,"\alpha","\sim"']\arrow[d,"u|_W"'] & E_V|_W\arrow[d,"v|_W"]\\
E'_U|_W\arrow[r,"\alpha'","\sim"'] & E'_V|_W
\end{tikzcd}
```

```tikz fig-morphism
\begin{tikzcd}[column sep=3.6em,row sep=2.3em]
F(a)(x_i)\arrow[r,"\phi_a","\sim"']\arrow[d,"F(a)(u_i)"']&x_j\arrow[d,"u_j"]\\
F(a)(y_i)\arrow[r,"\psi_a","\sim"']&y_j
\end{tikzcd}
```

```tikz fig-pair
\begin{tikzcd}[column sep=3.8em,row sep=2.2em]
p(c)\arrow[r,"\alpha","\sim"']\arrow[d,"p(u)"']&q(d)\arrow[d,"q(v)"]\\
p(c')\arrow[r,"\alpha'","\sim"']&q(d')
\end{tikzcd}
```

```tikz fig-lift
\begin{tikzcd}[column sep=4.5em,row sep=2.4em]
p(c)\arrow[r,"\alpha","\sim"']\arrow[d,"p(\tilde\alpha)"']&q(d)\arrow[d,"\mathrm{id}"]\\
p(c')\arrow[r,equal]&q(d)
\end{tikzcd}
```

```tikz fig-eg
\begin{tikzcd}[column sep=2.8em,row sep=2.2em]
*\arrow[r]\arrow[d,"\sim"']& \mathbf B G\arrow[d,equal]&*\arrow[l]\arrow[d,equal]\\
\mathbf E G\arrow[r,"p"']&\mathbf B G&*\arrow[l]
\end{tikzcd}
```

```tikz fig-1
\begin{tikzcd}[column sep=3.4em, row sep=2.4em]
F(b)(F(a)(x_i)) \arrow[r, "\sim", "\mu_{a,b}(x_i)"'] \arrow[d, "F(b)(\phi_a)"', "\sim" sloped] & F(b\circ a)(x_i) \arrow[d, "\phi_{b\circ a}", "\sim"' sloped] \\
F(b)(x_j) \arrow[r, "\sim", "\phi_b"'] & x_k
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[column sep=4em,row sep=2.5em]
\mathsf{Vect}(X) \arrow[r,"(-)|_U"] \arrow[d,"(-)|_V"'] \arrow[dr,phantom,"\scriptstyle\cong" description] & \mathsf{Vect}(U) \arrow[d,"(-)|_W"]\\
\mathsf{Vect}(V) \arrow[r,"(-)|_W"'] & \mathsf{Vect}(W)
\end{tikzcd}
```

```tikz fig-3
\begin{tikzpicture}[scale=0.95, >=stealth]
  \fill[teal!8] (0,0.72) circle (1.62);
  \fill[teal!8] (1.8,0.72) circle (1.62);
  \fill[teal!8] (0.9,-0.84) circle (1.62);
  \begin{scope}
    \clip (0,0.72) circle (1.62);
    \clip (1.8,0.72) circle (1.62);
    \fill[red!18] (0.9,-0.84) circle (1.62);
  \end{scope}
  \draw[teal!65!black, thick] (0,0.72) circle (1.62);
  \draw[teal!65!black, thick] (1.8,0.72) circle (1.62);
  \draw[teal!65!black, thick] (0.9,-0.84) circle (1.62);
  \node at (-0.85,1.25) {$U_i$};
  \node at (2.65,1.25) {$U_j$};
  \node at (0.9,-1.85) {$U_k$};
  \node[red!62!black] at (0.9,0.22) {$U_{ijk}$};
  \draw[->, thick, teal!65!black] (0.52,1.22) to[bend left=18] node[above, inner sep=2pt] {$\phi_{ij}$} (1.28,1.22);
  \draw[->, thick, teal!65!black] (1.86,-0.02) to[bend left=18] node[below right, inner sep=1.5pt] {$\phi_{jk}$} (1.46,-0.68);
  \draw[->, thick, red!62!black, dashed] (-0.06,-0.02) to[bend right=18] node[below left, inner sep=1.5pt] {$\phi_{ik}$} (0.34,-0.68);
\end{tikzpicture}
```
