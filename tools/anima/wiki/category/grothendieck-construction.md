+++
order = 35
catalog_order = 87
related = ["category-of-elements", "left-fibration", "static-left-fibration", "straightening", "unstraightening", "functor"]
glossary = ["I:Grothendieck construction"]
tags = ["G486","G4YW","GZ32","GURB"]

[[references]]
author = "Rune Haugseng"
title = "Yet another introduction to ∞-categories"
url = "https://runegha.folk.ntnu.no/naivecat_web.pdf"
lang = "en"
locators = [
  {page = 62, locator = "Theorem 3.4.3"},
  {page = 67, locator = "Corollary 3.5.11"},
  {page = 68, locator = "Observation 3.5.13"},
  {page = 91, locator = "Proposition 5.2.3"}
]

[[references]]
author = "Jacob Lurie"
title = "Higher Topos Theory"
url = "https://www.math.ias.edu/~lurie/papers/HTT.pdf"
lang = "en"
locators = [{page = 547, locator = "Theorem 6.1.0.6 (2)"}, {page = 566, locator = "Theorem 6.1.3.9 (3)–(4)"}]

[[references]]
author = "The Stacks Project Authors"
title = "The Stacks Project"
url = "https://stacks.math.columbia.edu/tag/02ZH"
lang = "en"
locators = [{locator = "Definition 8.5.1"}]

[[references]]
author = "The Stacks Project Authors"
title = "The Stacks Project"
url = "https://stacks.math.columbia.edu/tag/026O"
lang = "en"
locators = [{locator = "Definition 94.12.1"}]
+++

# Grothendieck 构造

设 $f\colon\{a,b\}\to\{c\}$。把 $f(a)=c$ 和 $f(b)=c$ 画成两条箭头，再添上恒等态射，就得到一个有三个对象的范畴。为了记住各个元素属于哪个集合，我们给第一个集合的元素标上 $0$，给第二个集合的元素标上 $1$。到 $[1]$ 的投影 $p$ 把每个对象送到它的编号，把两条非恒等态射都送到 $u\colon0\to1$。

![(0,a) 和 (0,b) 各有一条箭头到 (1,c)。投影到下方的范畴后，两条箭头都变为从 0 到 1 的箭头。](#fig-pairs)
*从 $(0,a)$ 或 $(0,b)$ 出发，沿图中的箭头到达 $(1,c)$，就能从终点的第二个分量读出函数值。*

把两个集合换成范畴，把 $f$ 换成函子后，从 $x$ 到达 $f(x)$，还可以在第二个范畴里接一条态射 $f(x)\to y$。更一般地，对任意小范畴上的范畴值[[diagram|图表]]，Grothendieck 构造都能把图表中的范畴和函子合成一个带投影的范畴。

## 定义

设 $\mathcal D$ 是小范畴。函子 $F\colon\mathcal D\to\mathsf{Cat}$ 的 **Grothendieck 构造**是由 $F$ 分类的[[cocartesian-fibration|推出纤维化]]，也称为 $F$ 的[[unstraightening|反直化]]，记作
$$
p\colon\mathcal E=\int_{\mathcal D}F\longrightarrow\mathcal D.
$$
称 $\mathcal E$ 为[[total-category|全范畴]]。它在 $d$ 处的纤维等价于 $F(d)$，因而我们把对象记作 $(d,x)$，其中 $x\in F(d)$。沿 $u\colon d\to e$ 的运输由函子 $F(u)\colon F(d)\to F(e)$ 给出。

对反变函子 $F\colon\mathcal D^{\mathrm{op}}\to\mathsf{Cat}$ 作 Grothendieck 构造，得到的是到 $\mathcal D$ 的[[cartesian-fibration|拉回纤维化]]。投影仍把 $(d,x)$ 送到 $d$，但沿 $u$ 的运输是把 $y\in F(e)$ 拉回到 $F(d)$ 中的 $F(u)(y)$。

## 例子

**两条提升.** 仍以 $[1]$ 为底范畴，把唯一的非恒等态射记为 $u\colon d\to e$。取 $F(d)=[0]$，记唯一的对象为 $x$。取 $F(e)=[1]$，让 $F(u)$ 把 $x$ 送到起点，记唯一的非恒等态射为 $\alpha\colon F(u)(x)\to y$。

![先从 d 上的 x 沿 u 作推出提升，再在 e 上接一条态射到 y。虚线是复合。](#fig-1)
*实线 $\tilde u$ 把 $x$ 送到 $F(u)(x)$。由于 $\alpha$ 投影到 $\operatorname{id}_e$，虚线所示的复合 $\alpha\circ\tilde u$ 也投影到 $u$。*

从 $(d,x)$ 出发，$u$ 有这两条提升。只有 $\tilde u$ 是推出提升。若虚线也是推出提升，$\tilde u$ 就应当能经它分解，但在 $F(e)$ 中没有从 $y$ 回到 $F(u)(x)$ 的态射。

**生象值函子.** 若 $F\colon\mathcal D\to\mathsf{An}$，所得投影是[[left-fibration|左纤维化]]。此时图中 $\alpha$ 的位置上要给出从 $F(u)(x)$ 到 $y$ 的路径。固定两端时，这样的路径可能一条也没有，也可能组成具有非平凡同伦群的生象。若只固定 $u$ 和起点 $(d,x)$，让 $y$ 随路径一起变化，所有提升就组成可缩生象。事实上，每条这样的路径都能沿自身缩回起点。

**集合值函子.** 在经典范畴 $\mathcal D$ 上，集合值函子给出[[category-of-elements|元素范畴]]。这时路径条件化为等式 $F(u)(x)=y$。回到开头的例子，$u$ 有且只有一条从 $(0,a)$ 出发的提升，却有两条以 $(1,c)$ 为终点的提升。

**线丛的拉回.** 概形 $S$ 上的线丛及其同构组成群胚 $\mathcal{P}ic(S)$。取同构类得到 [[picard-group|Picard 群]] $\operatorname{Pic}(S)$。沿 $u\colon S'\to S$ 拉回线丛及其同构，得到反变函子 $\mathcal{P}ic$。

给定 $S$ 上的线丛 $\mathcal L$，以 $(S,\mathcal L)$ 为终点的拉回提升由 $S'$ 上的线丛 $\mathcal M$ 和同构 $\varphi\colon\mathcal M\xrightarrow{\sim}u^*\mathcal L$ 给出。再取一组这样的数据 $(\mathcal M',\varphi')$。

![两个同构分别把 M 和 M′ 映到同一个拉回线丛。虚线从 M 指向 M′。](#fig-line)
*虚线须使三角形交换，因而只能是 $(\varphi')^{-1}\circ\varphi$。*

可见，任意两条这样的提升之间都有唯一的相容同构，所以它们组成可缩群胚。

## 性质

**全范畴中的态射.** 固定 $u\colon d\to e$ 和两个对象 $(d,x),(e,y)$。下标 $u$ 表示取下列映射在 $u$ 处的同伦纤维。
$$
\operatorname{Map}_{\mathcal E}((d,x),(e,y))
\xrightarrow{p_*}\operatorname{Map}_{\mathcal D}(d,e).
$$
在协变情形，像第一例那样选取从 $(d,x)$ 出发的推出提升 $\tilde u$。由推出态射的泛性质，与 $\tilde u$ 预复合给出等价
$$
\begin{aligned}
\operatorname{Map}_{F(e)}(F(u)(x),y)
&\xrightarrow{\;\sim\;}\operatorname{Map}_{\mathcal E}((d,x),(e,y))_u,\\
\alpha&\longmapsto\alpha\circ\tilde u.
\end{aligned}
$$

在反变情形，改选以 $(e,y)$ 为终点的拉回提升 $\bar u$。

![从 (d,x) 先在 d 处的纤维中到达 (d,F(u)(y))，再沿拉回提升到 (e,y)。虚线是复合。](#fig-pull)
*这次固定了终点处的拉回提升 $\bar u$，要选的 $\beta$ 位于起点所在的纤维中。*

由拉回态射的泛性质，得到等价
$$
\begin{aligned}
\operatorname{Map}_{F(d)}(x,F(u)(y))
&\xrightarrow{\;\sim\;}\operatorname{Map}_{\mathcal E}((d,x),(e,y))_u,\\
\beta&\longmapsto\bar u\circ\beta.
\end{aligned}
$$

**直化.** 从投影的纤维和运输恢复函子的过程称为[[straightening|直化]]。直化与反直化给出等价
$$
\begin{aligned}
\operatorname{Fun}(\mathcal D,\mathsf{An})&\simeq\mathsf{LFib}(\mathcal D),\\
\operatorname{Fun}(\mathcal D,\mathsf{Cat})&\simeq\mathsf{CoCart}(\mathcal D),\\
\operatorname{Fun}(\mathcal D^{\mathrm{op}},\mathsf{Cat})&\simeq\mathsf{Cart}(\mathcal D).
\end{aligned}
$$
右边各范畴中的对象都是 $\mathcal D$ 上具有小纤维的相应纤维化。从 $p\colon\mathcal E\to\mathcal D$ 到 $p'\colon\mathcal E'\to\mathcal D$ 的态射是函子 $H\colon\mathcal E\to\mathcal E'$ 连同指定的自然等价 $p'H\simeq p$。后两行还分别要求 $H$ 保持推出态射和拉回态射。

**静止左纤维化.** 若左纤维化 $p$ 的纤维都是静止生象，就称 $p$ 为静止左纤维化。此时直化所得的函子取值于集合。将第一行等价限制到相应的满子范畴，得到
$$
\operatorname{Fun}(\mathcal D,\mathsf{Set})\xrightarrow{\;\sim\;}\mathsf{LFib}^{\mathrm{disc}}(\mathcal D).
$$
具体地，在 $\mathcal E_d$ 中选取 $x$，沿 $u\colon d\to e$ 提升，记终点为 $u_!x$。对应的函子为
$$
F_p(d)=\pi_0(\mathcal E_d),\qquad F_p(u)([x])=[u_!x].
$$
由于运输保持路径，且固定起点的提升组成可缩生象，右边与代表元和提升的选择无关。运输与复合相容的同伦在 $\pi_0$ 上给出等式。

**可表性与始对象.** 设 $F\colon\mathcal D\to\mathsf{An}$，取 $x_0\in F(d_0)$。对每个 $e$ 考虑求值映射
$$
\begin{aligned}
\operatorname{Map}_{\mathcal D}(d_0,e)&\longrightarrow F(e),\\
u&\longmapsto F(u)(x_0).
\end{aligned}
$$
它在 $y\in F(e)$ 处的纤维由 $u$ 和从 $F(u)(x_0)$ 到 $y$ 的路径组成。这正是从 $(d_0,x_0)$ 到 $(e,y)$ 的映射生象。因此，$(d_0,x_0)$ 是全范畴的[[initial-object|始对象]]，当且仅当所有这些纤维都可缩，也就是求值映射对每个 $e$ 都是等价。

这些求值映射对 $e$ 自然。由 [[yoneda-lemma|Yoneda 引理]]，它们给出了与 $x_0$ 对应的自然变换 $\operatorname{Map}_{\mathcal D}(d_0,-)\to F$。所以 $d_0$ 能表出 $F$，当且仅当存在这样的始对象 $(d_0,x_0)$，这时 $x_0$ 就是相应的[[universal-element|万有元]]。

**用全范畴计算余极限.** 仍设 $F$ 取值于生象。取全范畴的[[geometric-realization-simplicial|几何实现]]，即把其中所有态射都变成可逆的，就得到 $F$ 的余极限。
$$
\operatorname*{colim}_{\mathcal D}^{\mathsf{An}}F\simeq\left|\int_{\mathcal D}F\right|.
$$
若 $F$ 取值于集合，则再取连通分支就得到集合范畴中的余极限，因为 $\pi_0$ 是 $\mathsf{Set}\hookrightarrow\mathsf{An}$ 的左伴随。
$$
\operatorname*{colim}_{\mathcal D}^{\mathsf{Set}}F\cong\pi_0\!\left|\int_{\mathcal D}F\right|.
$$

## 关联

**复合拉回.** 与线丛一样，[[quasi-coherent-sheaf|拟凝聚层]]也能沿概形态射拉回。给定 $X\xrightarrow{f}Y\xrightarrow{g}Z$ 和 $Z$ 上的拟凝聚层 $\mathcal M$，先沿 $g$、再沿 $f$ 作拉回提升，两条提升在全范畴中的复合仍是拉回提升。将它与沿 $g\circ f$ 一次拉回的提升比较，便得到自然同构
$$
f^*g^*\mathcal M\cong(g\circ f)^*\mathcal M.
$$

**下降.** 对概形上的群胚值预层作 Grothendieck 构造，得到群胚纤维化。它对给定拓扑构成[[stack-category-valued|叠]]，当且仅当对每个概形 $T$ 和 $T$ 上的任意两个对象，它们的同构预层在 $\mathsf{Sch}_{/T}$ 上是层，且对象的下降数据都有效。

在底概形 $S$ 上取 fppf 拓扑。这样的叠 $\mathcal X$ 是代数叠，当且仅当对角态射 $\mathcal X\to\mathcal X\times_S\mathcal X$ 可由代数空间表出，并且存在从概形到 $\mathcal X$ 的光滑满射。

## 补充

### 全范畴的几何实现与余极限

设 $F\colon\mathcal D\to\mathsf{An}$，记 $\mathcal E=\int_{\mathcal D}F$。给定生象 $Z$，从 $F$ 到 $Z$ 的余锥就是自然变换 $F\to\operatorname{const}_Z$。常值函子 $\operatorname{const}_Z$ 对应于第一投影 $\mathcal D\times Z\to\mathcal D$，所以余锥对应于下图中的虚线函子和使三角形交换的自然等价。

![从全范畴 E 到 D 与 Z 的乘积的虚线函子 H，沿第一投影的复合与 p 自然等价。](#fig-2)
*给定 $\mathrm{pr}_1H\simeq p$ 后，余下的数据只有第二个分量 $\mathrm{pr}_2H\colon\mathcal E\to Z$。*

由于 $Z$ 中一切态射都可逆，第二个分量又等价于从 $|\mathcal E|$ 到 $Z$ 的映射。于是有关于 $Z$ 自然的等价
$$
\begin{aligned}
\operatorname{Map}_{\mathsf{An}}\!\left(\operatorname*{colim}_{\mathcal D}F,Z\right)
&\simeq\operatorname{Map}_{\operatorname{Fun}(\mathcal D,\mathsf{An})}(F,\operatorname{const}_Z)\\
&\simeq\operatorname{Map}_{\mathsf{Cat}_{/\mathcal D}}(\mathcal E,\mathcal D\times Z)\\
&\simeq\operatorname{Map}_{\mathsf{Cat}}(\mathcal E,Z)\\
&\simeq\operatorname{Map}_{\mathsf{An}}(|\mathcal E|,Z).
\end{aligned}
$$
由 Yoneda 引理，$\operatorname{colim}_{\mathcal D}F\simeq|\mathcal E|$。

**以生象为底.** 当底范畴是生象 $A$ 时，左纤维化中的每条态射都是可逆态射的推出提升，因而也可逆。于是 $\mathcal E$ 已经是生象，有
$$
\operatorname*{colim}_A F\simeq|\mathcal E|\simeq\mathcal E.
$$
反过来，给定生象之间的映射 $p\colon E\to A$。用 $\operatorname{Ar}$ 表示箭头范畴，$s$ 表示取起点。

![上边是 p 在箭头范畴之间诱导的函子，下边是 p。两边取起点的函子都是等价。](#fig-arrows)
*两边的 $s$ 都是等价。事实上，固定起点后，终点可变的路径组成可缩生象。*

因此这个方块是拉回方块，恰好说明 $p$ 是左纤维化。于是反直化给出
$$
\operatorname{Fun}(A,\mathsf{An})\xrightarrow{\;\sim\;}\mathsf{An}_{/A}.
$$

**群作用.** 将群 $G$ 看作只有一个对象的群胚 $\mathbf B G$。一个 $G$-集合 $X$ 给出函子 $\mathbf B G\to\mathsf{Set}$。它的全范畴是作用群胚 $X//G$，对象为 $X$ 的元素，从 $x$ 到 $y$ 的态射为满足 $g\cdot x=y$ 的群元素 $g$。因此
$$
\begin{aligned}
\operatorname*{colim}_{\mathbf{B}G}^{\mathsf{Set}}X&\cong\pi_0(X//G)=X/G,\\
\operatorname*{colim}_{\mathbf{B}G}^{\mathsf{An}}X&\simeq|X//G|\simeq X_{hG}.
\end{aligned}
$$
前者只记录轨道，后者在每个 $x$ 处还保留稳定子群 $G_x$ 作为自同构群。例如取 $X=*$ 时，轨道集只有一个元素，而同伦轨道生象是 $\mathrm{B}G$。

**意象中的推广.** 把 $A$ 写成常值图表的余极限 $A\simeq\operatorname*{colim}_A *$，就可以把 $\mathsf{An}_{/A}$ 的描述推广到别的意象。在[[infinity-topos|意象]] $\mathcal T$ 中，取终对象 $1$ 代替单点生象。对值为 $1$ 的常值图表应用余极限的下降性质，得到
$$
\mathcal T_{/\operatorname{colim}_A 1}\simeq\lim_{A^{\mathrm{op}}}\mathcal T_{/1}\simeq\operatorname{Fun}(A,\mathcal T).
$$
这里 $\mathcal T_{/1}\simeq\mathcal T$，过渡函子都是恒等函子。这个极限中的对象是一族按 $A^{\mathrm{op}}$ 编号的对象，沿路径还带有相容的等价。由于取逆给出 $A^{\mathrm{op}}\simeq A$，所得范畴等价于 $\operatorname{Fun}(A,\mathcal T)$。

# Grothendieck construction

Let $f\colon\{a,b\}\to\{c\}$. Draw one arrow for $f(a)=c$ and another for $f(b)=c$. Adding identities gives a category with three objects. To keep track of which set each element belongs to, label the elements of the first set by $0$ and those of the second by $1$. The projection $p$ to $[1]$ sends each object to its label and both nonidentity arrows to $u\colon0\to1$.

![The arrows from (0,a) and (0,b) to (1,c) both project to the arrow from 0 to 1 below.](#fig-pairs)
*Starting at $(0,a)$ or $(0,b)$, follow the arrow to $(1,c)$. The second coordinate of the endpoint gives the value of $f$.*

If we replace the sets by categories and $f$ by a functor, we can follow the arrow from $x$ to $f(x)$ by a morphism $f(x)\to y$ in the second category. More generally, the Grothendieck construction assembles a [[diagram|diagram]] of categories and functors indexed by any small category into a single category equipped with a projection.

## Definition

Let $\mathcal D$ be a small category. The **Grothendieck construction** of a functor $F\colon\mathcal D\to\mathsf{Cat}$ is the [[cocartesian-fibration|cocartesian fibration]] classified by $F$, also called its [[unstraightening]]. Write its projection as
$$
p\colon\mathcal E=\int_{\mathcal D}F\longrightarrow\mathcal D.
$$
The fiber of the [[total-category|total category]] $\mathcal E$ over $d$ is equivalent to $F(d)$, so we write its objects as pairs $(d,x)$ with $x\in F(d)$. Transport along $u\colon d\to e$ is given by $F(u)\colon F(d)\to F(e)$.

For a contravariant functor $F\colon\mathcal D^{\mathrm{op}}\to\mathsf{Cat}$ the Grothendieck construction gives a [[cartesian-fibration|cartesian fibration]] over $\mathcal D$. The projection still sends $(d,x)$ to $d$, but transport along $u$ now pulls $y\in F(e)$ back to $F(u)(y)$ in $F(d)$.

## Examples

**Two lifts.** Take $[1]$ as the base again and denote its unique nonidentity arrow by $u\colon d\to e$. Take $F(d)=[0]$ with sole object $x$, and $F(e)=[1]$. Let $F(u)$ send $x$ to the initial object, and write $\alpha\colon F(u)(x)\to y$ for the unique nonidentity arrow in $F(e)$.

![A cocartesian lift over u followed by a map in the fiber over e gives the dashed composite.](#fig-1)
*The solid arrow $\tilde u$ transports $x$ to $F(u)(x)$. Since $\alpha$ projects to $\operatorname{id}_e$, the dashed composite $\alpha\circ\tilde u$ also projects to $u$.*

These are the two lifts of $u$ starting at $(d,x)$. Only $\tilde u$ is cocartesian. If the dashed arrow were cocartesian too, $\tilde u$ would factor through it. But there is no morphism in $F(e)$ from $y$ back to $F(u)(x)$.

**Anima-valued functors.** If $F\colon\mathcal D\to\mathsf{An}$, the projection is a [[left-fibration|left fibration]]. In place of $\alpha$ in the picture we now have a path from $F(u)(x)$ to $y$. With both endpoints fixed, the path anima may be empty or have nontrivial homotopy groups. If we fix just $u$ and the starting point $(d,x)$, the endpoint $y$ can vary with the path. The anima of lifts is then contractible, since each path can shrink back to its starting point.

**Set-valued functors.** For a set-valued functor on an ordinary category $\mathcal D$, the total category is the [[category-of-elements|category of elements]]. The path condition reduces to $F(u)(x)=y$. In the opening example exactly one lift of $u$ starts at $(0,a)$, but two end at $(1,c)$.

**Pulling back line bundles.** The line bundles on a scheme $S$ and their isomorphisms form a groupoid $\mathcal{P}ic(S)$. Their isomorphism classes form the [[picard-group|Picard group]] $\operatorname{Pic}(S)$. Pulling back line bundles and isomorphisms along maps $u\colon S'\to S$ makes $\mathcal{P}ic$ a contravariant functor.

Given a line bundle $\mathcal L$ on $S$, a cartesian lift of $u$ ending at $(S,\mathcal L)$ consists of a line bundle $\mathcal M$ on $S'$ and an isomorphism $\varphi\colon\mathcal M\xrightarrow{\sim}u^*\mathcal L$. Consider a second choice $(\mathcal M',\varphi')$.

![Two isomorphisms identify M and M′ with the same pullback line bundle. The dashed arrow goes from M to M′.](#fig-line)
*The only arrow making the triangle commute is $(\varphi')^{-1}\circ\varphi$.*

Thus there is a unique compatible isomorphism between any two such lifts, so they form a contractible groupoid.

## Properties

**Morphisms in the total category.** Fix $u\colon d\to e$ and objects $(d,x),(e,y)$. A subscript $u$ denotes the homotopy fiber over $u$ of the map
$$
\operatorname{Map}_{\mathcal E}((d,x),(e,y))
\xrightarrow{p_*}\operatorname{Map}_{\mathcal D}(d,e).
$$
In the covariant case, choose a cocartesian lift $\tilde u$ starting at $(d,x)$ as in the first example. By its universal property, precomposition with $\tilde u$ gives an equivalence
$$
\begin{aligned}
\operatorname{Map}_{F(e)}(F(u)(x),y)
&\xrightarrow{\;\sim\;}\operatorname{Map}_{\mathcal E}((d,x),(e,y))_u,\\
\alpha&\longmapsto\alpha\circ\tilde u.
\end{aligned}
$$

In the contravariant case, choose a cartesian lift $\bar u$ ending at $(e,y)$.

![An arrow from (d,x) to (d,F(u)(y)) in the fiber over d followed by a cartesian lift to (e,y) gives the dashed composite.](#fig-pull)
*With the cartesian lift $\bar u$ fixed, the remaining choice is a morphism $\beta$ in the fiber over $d$.*

By the universal property of a cartesian morphism, we obtain an equivalence
$$
\begin{aligned}
\operatorname{Map}_{F(d)}(x,F(u)(y))
&\xrightarrow{\;\sim\;}\operatorname{Map}_{\mathcal E}((d,x),(e,y))_u,\\
\beta&\longmapsto\bar u\circ\beta.
\end{aligned}
$$

**Straightening.** Recovering the functor from the fibers and transport is called [[straightening]]. Straightening and unstraightening give equivalences
$$
\begin{aligned}
\operatorname{Fun}(\mathcal D,\mathsf{An})&\simeq\mathsf{LFib}(\mathcal D),\\
\operatorname{Fun}(\mathcal D,\mathsf{Cat})&\simeq\mathsf{CoCart}(\mathcal D),\\
\operatorname{Fun}(\mathcal D^{\mathrm{op}},\mathsf{Cat})&\simeq\mathsf{Cart}(\mathcal D).
\end{aligned}
$$
On the right we take fibrations of the indicated type over $\mathcal D$ with small fibers. A morphism from $p\colon\mathcal E\to\mathcal D$ to $p'\colon\mathcal E'\to\mathcal D$ is a functor $H\colon\mathcal E\to\mathcal E'$ together with a specified natural equivalence $p'H\simeq p$. In the last two lines $H$ must also preserve cocartesian and cartesian arrows, respectively.

**Static left fibrations.** A left fibration $p$ is static if its fibers are static animae. Its straightening then takes values in sets. Restricting the first equivalence to the corresponding full subcategories gives
$$
\operatorname{Fun}(\mathcal D,\mathsf{Set})\xrightarrow{\;\sim\;}\mathsf{LFib}^{\mathrm{disc}}(\mathcal D).
$$
Explicitly, take $x$ in $\mathcal E_d$ and lift $u\colon d\to e$ starting at $x$. Write $u_!x$ for the endpoint. The corresponding functor is given by
$$
F_p(d)=\pi_0(\mathcal E_d),\qquad F_p(u)([x])=[u_!x].
$$
Transport preserves paths, and the lifts with fixed starting point form a contractible anima. The result is therefore independent of the representative and the lift. The homotopies expressing compatibility with composition become equalities on $\pi_0$.

**Representability and initial objects.** Let $F\colon\mathcal D\to\mathsf{An}$ and take $x_0\in F(d_0)$. For each $e$ consider the evaluation map
$$
\begin{aligned}
\operatorname{Map}_{\mathcal D}(d_0,e)&\longrightarrow F(e),\\
u&\longmapsto F(u)(x_0).
\end{aligned}
$$
Its fiber over $y\in F(e)$ consists of a morphism $u$ and a path from $F(u)(x_0)$ to $y$. This is precisely the mapping anima from $(d_0,x_0)$ to $(e,y)$. Thus $(d_0,x_0)$ is an [[initial-object|initial object]] of the total category if and only if all these fibers are contractible, or equivalently if the evaluation map is an equivalence for every $e$.

The evaluation maps are natural in $e$. By the [[yoneda-lemma|Yoneda lemma]], they form the natural transformation $\operatorname{Map}_{\mathcal D}(d_0,-)\to F$ corresponding to $x_0$. Thus $d_0$ represents $F$ if and only if there is such an initial object $(d_0,x_0)$, in which case $x_0$ is the corresponding [[universal-element|universal element]].

**Colimits via the total category.** For an anima-valued functor $F$, the colimit is the [[geometric-realization-simplicial|geometric realization]] of the total category, obtained by inverting all its morphisms.
$$
\operatorname*{colim}_{\mathcal D}^{\mathsf{An}}F\simeq\left|\int_{\mathcal D}F\right|.
$$
For a set-valued functor, taking connected components then gives the colimit in sets, since $\pi_0$ is left adjoint to $\mathsf{Set}\hookrightarrow\mathsf{An}$.
$$
\operatorname*{colim}_{\mathcal D}^{\mathsf{Set}}F\cong\pi_0\!\left|\int_{\mathcal D}F\right|.
$$

## Connections

**Iterated pullback.** Like line bundles, [[quasi-coherent-sheaf|quasi-coherent sheaves]] pull back along morphisms of schemes. Given $X\xrightarrow{f}Y\xrightarrow{g}Z$ and a quasi-coherent sheaf $\mathcal M$ on $Z$, first take a cartesian lift along $g$ and then one along $f$. Their composite in the total category is again cartesian. Comparing it with a lift along $g\circ f$ gives the natural isomorphism
$$
f^*g^*\mathcal M\cong(g\circ f)^*\mathcal M.
$$

**Descent.** The Grothendieck construction of a presheaf of groupoids on schemes gives a category fibered in groupoids. It is a [[stack-category-valued|stack]] for a given topology if and only if for each scheme $T$ the presheaf of isomorphisms between any two objects over $T$ is a sheaf on $\mathsf{Sch}_{/T}$ and every descent datum for objects is effective.

Work over a base scheme $S$ with the fppf topology. Such a stack $\mathcal X$ is algebraic if and only if its diagonal $\mathcal X\to\mathcal X\times_S\mathcal X$ is representable by algebraic spaces and it admits a smooth surjection from a scheme.

## Supplements

### Geometric realization of the total category and colimits

Let $F\colon\mathcal D\to\mathsf{An}$ and write $\mathcal E=\int_{\mathcal D}F$. For an anima $Z$, a cocone from $F$ to $Z$ is a natural transformation $F\to\operatorname{const}_Z$. The constant functor corresponds to the first projection $\mathcal D\times Z\to\mathcal D$, so a cocone amounts to the dashed functor below together with a natural equivalence making the triangle commute.

![The dashed functor H from E to the product of D and Z projects to a functor naturally equivalent to p.](#fig-2)
*Once we identify $\mathrm{pr}_1H$ with $p$, the remaining datum is the second component $\mathrm{pr}_2H\colon\mathcal E\to Z$.*

Since every morphism in $Z$ is invertible, giving the second component amounts to giving a map $|\mathcal E|\to Z$. We thus obtain equivalences natural in $Z$
$$
\begin{aligned}
\operatorname{Map}_{\mathsf{An}}\!\left(\operatorname*{colim}_{\mathcal D}F,Z\right)
&\simeq\operatorname{Map}_{\operatorname{Fun}(\mathcal D,\mathsf{An})}(F,\operatorname{const}_Z)\\
&\simeq\operatorname{Map}_{\mathsf{Cat}_{/\mathcal D}}(\mathcal E,\mathcal D\times Z)\\
&\simeq\operatorname{Map}_{\mathsf{Cat}}(\mathcal E,Z)\\
&\simeq\operatorname{Map}_{\mathsf{An}}(|\mathcal E|,Z).
\end{aligned}
$$
The Yoneda lemma gives $\operatorname{colim}_{\mathcal D}F\simeq|\mathcal E|$.

**Left fibrations over an anima.** When the base is an anima $A$, each morphism in the total category of a left fibration is a cocartesian lift of an equivalence and is therefore invertible. Thus $\mathcal E$ is already an anima, and
$$
\operatorname*{colim}_A F\simeq|\mathcal E|\simeq\mathcal E.
$$
Conversely, let $p\colon E\to A$ be any map of animae. Write $\operatorname{Ar}$ for the arrow category and $s$ for evaluation at the starting point.

![The top arrow is induced by p on arrow categories. The bottom arrow is p. Both vertical maps evaluate at the starting point.](#fig-arrows)
*Both vertical maps are equivalences. For each starting point, paths with variable endpoint form a contractible anima.*

Thus the square is a pullback, which says precisely that $p$ is a left fibration. Unstraightening therefore gives
$$
\operatorname{Fun}(A,\mathsf{An})\xrightarrow{\;\sim\;}\mathsf{An}_{/A}.
$$

**Group actions.** Regard a group $G$ as a one-object groupoid $\mathbf B G$. A $G$-set $X$ defines a functor $\mathbf B G\to\mathsf{Set}$. Its total category is the action groupoid $X//G$, whose objects are the elements of $X$ and whose arrows from $x$ to $y$ are the elements $g$ satisfying $g\cdot x=y$. Thus
$$
\begin{aligned}
\operatorname*{colim}_{\mathbf{B}G}^{\mathsf{Set}}X&\cong\pi_0(X//G)=X/G,\\
\operatorname*{colim}_{\mathbf{B}G}^{\mathsf{An}}X&\simeq|X//G|\simeq X_{hG}.
\end{aligned}
$$
The set records only orbits and the anima retains each stabilizer $G_x$ as the automorphism group at $x$. For $X=*$ the orbit set is a singleton, while the homotopy orbit anima is $\mathrm{B}G$.

**Extension to an ∞-topos.** Writing $A\simeq\operatorname*{colim}_A *$ lets us extend the description of $\mathsf{An}_{/A}$ to other ∞-topoi. In an [[infinity-topos|∞-topos]] $\mathcal T$, replace the point by the terminal object $1$. Descent for colimits applied to the constant diagram at $1$ gives
$$
\mathcal T_{/\operatorname{colim}_A 1}\simeq\lim_{A^{\mathrm{op}}}\mathcal T_{/1}\simeq\operatorname{Fun}(A,\mathcal T).
$$
Here each $\mathcal T_{/1}$ is equivalent to $\mathcal T$, and all transition functors are identities. An object of the limit of this constant diagram is a family of objects indexed by $A^{\mathrm{op}}$ with coherent equivalences along paths. Since inversion gives $A^{\mathrm{op}}\simeq A$, the resulting category is equivalent to $\operatorname{Fun}(A,\mathcal T)$.

# 图源 / Figure sources

```tikz fig-arrows
\begin{tikzcd}[column sep=3.3em,row sep=2.3em]
\operatorname{Ar}(E) \arrow[r,"\operatorname{Ar}(p)"] \arrow[d,"s"',"\sim"] & \operatorname{Ar}(A) \arrow[d,"s","\sim"']\\
E \arrow[r,"p"'] & A
\end{tikzcd}
```

```tikz fig-1
\begin{tikzpicture}[>=Latex, every node/.style={font=\small}]
  \draw[rounded corners=7pt, fill=teal!8, draw=teal!65!black, line width=0.6pt] (-0.6,1.35) rectangle (5.6,4.25);
  \node[teal!65!black, anchor=west] at (-0.4,3.92) {$\mathcal E = \int_{\mathcal D} F$};

  \draw[rounded corners=5pt, dashed, draw=teal!65!black, fill=white, fill opacity=0.65] (0.2,1.65) rectangle (1.6,3.55);
  \node[teal!65!black] at (0.9,3.3) {$F(d)$};
  \node (dx) at (0.9,2.45) {$(d,x)$};

  \draw[rounded corners=5pt, dashed, draw=teal!65!black, fill=white, fill opacity=0.65] (3.1,1.65) rectangle (5.15,3.55);
  \node[teal!65!black] at (4.12,3.3) {$F(e)$};
  \node (eux) at (4.12,2.85) {$(e,F(u)(x))$};
  \node (ey) at (4.12,1.95) {$(e,y)$};

  \draw[->, teal!65!black, line width=0.75pt] (dx) -- node[above, sloped, inner sep=1.5pt] {$\tilde u$} (eux);
  \draw[->, red!62!black, line width=0.65pt] (eux) -- node[right, inner sep=2pt] {$\alpha$} (ey);
  \draw[->, dashed, line width=0.55pt] (dx) -- (ey);

  \draw[->, line width=0.75pt] (2.5,1.2) -- node[right, inner sep=2.5pt] {$p$} (2.5,0.55);

  \draw[rounded corners=5pt, draw=black!65, line width=0.55pt] (-0.6,-0.3) rectangle (5.6,0.45);
  \node[anchor=west] at (-0.4,0.08) {$\mathcal D$};
  \node (d) at (0.9,0.08) {$d$};
  \node (e) at (4.12,0.08) {$e$};
  \draw[->, line width=0.65pt] (d) -- node[above, inner sep=1.5pt] {$u$} (e);
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzcd}[column sep=3.1em, row sep=2.2em]
\mathcal E = \int_{\mathcal D} F \arrow[r, dashed, "H"] \arrow[dr, "p"'] & \mathcal D \times Z \arrow[d, "\mathrm{pr}_1"] \arrow[r, "\mathrm{pr}_2"] & Z \\
& \mathcal D &
\end{tikzcd}
```

```tikz fig-pairs
\begin{tikzpicture}[>=Latex, every node/.style={font=\small}]
  \draw[rounded corners=6pt,fill=teal!7,draw=teal!65!black] (-0.6,1.3) rectangle (5.6,4.05);
  \node[teal!65!black] at (-0.2,3.7) {$\mathcal E$};
  \draw[rounded corners=5pt,dashed,draw=teal!65!black,fill=white] (0.2,1.6) rectangle (1.6,3.7);
  \draw[rounded corners=5pt,dashed,draw=teal!65!black,fill=white] (3.42,1.6) rectangle (4.82,3.7);
  \node (a) at (0.9,3.18) {$(0,a)$};
  \node (b) at (0.9,2.12) {$(0,b)$};
  \node (c) at (4.12,2.65) {$(1,c)$};
  \draw[->,teal!65!black,line width=0.72pt] (a) -- node[above,sloped] {$\tilde u_a$} (c);
  \draw[->,teal!65!black,line width=0.72pt] (b) -- node[below,sloped] {$\tilde u_b$} (c);
  \draw[->,line width=0.75pt] (2.5,1.17) -- node[right] {$p$} (2.5,0.53);
  \draw[rounded corners=5pt,draw=black!65] (-0.6,-0.3) rectangle (5.6,0.45);
  \node at (-0.2,0.08) {$[1]$};
  \node (d) at (0.9,0.08) {$0$};
  \node (e) at (4.12,0.08) {$1$};
  \draw[->,line width=0.65pt] (d) -- node[above,inner sep=1.5pt] {$u$} (e);
\end{tikzpicture}
```

```tikz fig-pull
\begin{tikzpicture}[>=Latex, every node/.style={font=\small}]
  \draw[rounded corners=7pt, fill=teal!8, draw=teal!65!black, line width=0.6pt] (-0.6,1.35) rectangle (5.6,4.25);
  \node[teal!65!black, anchor=west] at (-0.4,3.92) {$\mathcal E = \int_{\mathcal D} F$};
  \draw[rounded corners=5pt, dashed, draw=teal!65!black, fill=white] (-0.15,1.65) rectangle (1.95,3.55);
  \node[teal!65!black] at (0.9,3.3) {$F(d)$};
  \node (dx) at (0.9,2.85) {$(d,x)$};
  \node (duy) at (0.9,1.95) {$(d,F(u)(y))$};
  \draw[rounded corners=5pt, dashed, draw=teal!65!black, fill=white] (3.42,1.65) rectangle (4.82,3.55);
  \node[teal!65!black] at (4.12,3.3) {$F(e)$};
  \node (ey) at (4.12,2.45) {$(e,y)$};
  \draw[->, red!62!black, line width=0.65pt] (dx) -- node[left, inner sep=2pt] {$\beta$} (duy);
  \draw[->, teal!65!black, line width=0.75pt] (duy) -- node[below,sloped,inner sep=1.5pt] {$\bar u$} (ey);
  \draw[->, dashed, line width=0.55pt] (dx) -- (ey);
  \draw[->, line width=0.75pt] (2.5,1.2) -- node[right, inner sep=2.5pt] {$p$} (2.5,0.55);

  \draw[rounded corners=5pt, draw=black!65, line width=0.55pt] (-0.6,-0.3) rectangle (5.6,0.45);
  \node[anchor=west] at (-0.4,0.08) {$\mathcal D$};
  \node (d) at (0.9,0.08) {$d$};
  \node (e) at (4.12,0.08) {$e$};
  \draw[->, line width=0.65pt] (d) -- node[above, inner sep=1.5pt] {$u$} (e);
\end{tikzpicture}
```

```tikz fig-line
\begin{tikzcd}[column sep=2em,row sep=2.5em]
\mathcal M \arrow[rr,dashed,"\sim"] \arrow[dr,"\varphi"'] && \mathcal M' \arrow[dl,"\varphi'"]\\
& u^*\mathcal L &
\end{tikzcd}
```
