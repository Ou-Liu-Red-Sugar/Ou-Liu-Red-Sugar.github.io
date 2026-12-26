+++
order = 2
catalog_order = 144
related = ["cartesian-square", "limit", "base-change-schemes", "pullback-functor", "product", "scheme-fiber", "loop-space"]
aliases = ["纤维积", "fiber product", "fibre product"]
glossary = ["I:pullback"]
use_order = { GB2H = 8 }
passages = [
  { url = "/notes/from-trace-to-thh/#trace-in-spans", order = 71 },
  { url = "/notes/synthetic-category-theory-and-type-theory/#base-change-and-substitution", order = 78 },
]
+++

# 拉回（范畴论）

给定集合之间的映射 $f\colon X\to Z$ 和 $g\colon Y\to Z$，若只把像相同的元素配成对，便得到它们的**拉回**
$$
X\times_Z Y=\{(x,y)\in X\times Y\mid f(x)=g(y)\}.
$$
固定共同的像 $z$，这些点对就组成两个纤维的积 $f^{-1}(z)\times g^{-1}(z)$。因此拉回也叫**纤维积**。

现在把集合换成生象。要说明 $f(x)$ 与 $g(y)$ 在同伦意义下相同，就得给出一条从 $f(x)$ 到 $g(y)$ 的路径。即使两个像恰好是同一点，这样的路径也可能有许多条。例如在圆周上，从基点出发再回到基点，既可以停在原地，也可以绕行一周。拉回中的点要把这条路径也记录下来。

## 定义

设 $f\colon X\to Z$ 与 $g\colon Y\to Z$ 是范畴 $\mathcal C$ 中的态射。若图表
$$
X\xrightarrow{f}Z\xleftarrow{g}Y
$$
的[[limit|极限]]存在，就称这个极限为 $f$ 与 $g$ 的**拉回**或**纤维积**，记作 $P=X\times_Z Y$。

极限锥给出投影 $p_X\colon P\to X$、$p_Y\colon P\to Y$ 和同伦 $fp_X\simeq gp_Y$。它们与 $f,g$ 组成的方块称为[[cartesian-square|拉回方块]]。

## 等价刻画

设 $P$ 是交换方块左上角的对象。给定 $u\colon T\to X$、$v\colon T\to Y$ 和同伦 $\alpha\colon fu\simeq gv$，能否补出图中的虚线？

![给定内方块和从 T 出发的态射 u、v 及交换同伦，虚线是从 T 到 P 待求的态射 h。](#fig-1)
*外框的同伦是 $\alpha\colon fu\simeq gv$，内方块的同伦是 $\beta\colon fp_X\simeq gp_Y$。*

固定 $T$，记 $M(B)=\operatorname{Map}_{\mathcal C}(T,B)$。每个 $h\colon T\to P$ 都给出三元组 $(p_Xh,p_Yh,\beta h)$。由极限的泛性质，这个方块是拉回方块，当且仅当由此得到的映射
$$
M(P)\longrightarrow M(X)\times_{M(Z)}M(Y)
$$
对每个 $T$ 都是等价。给定 $(u,v,\alpha)$，补图还需要给出从 $(p_Xh,p_Yh,\beta h)$ 到 $(u,v,\alpha)$ 的路径。它同时说明两个三角形怎样交换，以及这两个同伦怎样与 $\alpha,\beta$ 相容。所有补法组成上式在 $(u,v,\alpha)$ 处的纤维。若内方块是拉回方块，这个纤维就可缩。

## 例子

**经典范畴.** 在经典范畴中，映射生象都是静止的。从 $fu$ 到 $gv$ 的路径只有在 $fu=gv$ 时才存在，这时路径的选择可缩。补图所需的相容同伦也由等式确定。因此方块是拉回方块当且仅当对任意 $T$ 及每对满足 $fu=gv$ 的态射 $u,v$，都存在唯一的 $h\colon T\to P$ 使得
$$
p_Xh=u,\qquad p_Yh=v.
$$

**圆周上的环路.** 在生象范畴 $\mathsf{An}$ 中，把两个单点都映到 $1\in S^1$。点对只有一对，余下的选择就是一条以 $1$ 为基点的环路。沿[[covering-space|万有覆叠]] $p(t)=e^{2\pi i t}$ 把环路提升到 $\mathbb R$ 上。若提升的起点是 $0$，终点就是这条环路的环绕数 $n\in\mathbb Z$。固定 $n$ 后，从 $0$ 到 $n$ 的路径都能沿直线同伦收缩到 $t\mapsto nt$，所以
$$
*\times_{S^1}*\simeq\Omega_1 S^1\simeq\mathbb Z.
$$

在同伦范畴 $\mathrm h\mathsf{An}$ 中，对同一图表取拉回却只得到 $*$。因为从任意 $T$ 到两个单点的态射各自唯一，复合到圆周也相等，不再需要指定同伦。

**两条曲线的交.** 设 $k$ 是域。在仿射平面 $\mathbb A^2_k$ 中，直线 $L$ 与抛物线 $C$ 的方程分别是 $y=0$ 和 $y=x^2$。它们的交概形是拉回 $P=L\times_{\mathbb A^2_k} C$。对任意交换 $k$-代数 $R$，$P$ 的 $R$-点要同时满足这两个方程，因而
$$
P(R)=\{(a,0)\mid a\in R,\ a^2=0\}.
$$
指定这样的 $a$ 就给出了 $k$-代数同态 $k[x]/(x^2)\to R$，反过来，取 $x$ 的像就得到 $a$。所以
$$
P\simeq\operatorname{Spec}(k[x]/(x^2)).
$$

![抛物线在原点与水平直线相切。红色双向箭头沿着这条水平切线。](#fig-2)
*抛物线 $y=x^2$ 与直线 $y=0$ 的交概形是 $\operatorname{Spec}(k[x]/(x^2))$。红色标出原点及两条曲线共有的切线方向。*

在域上只能取 $a=0$，但在[[dual-numbers|对偶数环]] $k[\varepsilon]/(\varepsilon^2)$ 上还可以取 $a=\varepsilon$。这个点给出两条曲线共有的切向量。交概形的底拓扑空间只有原点。交概形的坐标环以 $1,x$ 为 $k$-基，长度为 $2$，所以交数是 $2$。

**满态射的拉回.** 在 Hausdorff 空间的经典范畴中，稠密包含 $\mathbb Q\hookrightarrow\mathbb R$ 是满态射，因为到 Hausdorff 空间的连续映射由它在稠密子集上的限制决定。沿无理点拉回却得到 $\varnothing\to *$，从 $*$ 到离散两点空间的两个不同映射限制到空集就相等了。

## 性质

**积与对角线.** 当 $Z$ 是终对象时，$\operatorname{Map}(T,Z)$ 对任意 $T$ 都可缩。给定 $u,v$ 后，选择同伦 $fu\simeq gv$ 的生象也可缩，故 $X\times_Z Y$ 就是[[product|积]]。反过来，若 $\mathcal C$ 有有限积，便可以用对角态射来表达相容条件。

![沿 f 与 g 的乘积拉回 Z 的对角态射，就得到 X 与 Y 在 Z 上的纤维积。](#fig-3)

在集合中，$(f(x),g(y))$ 落在对角线上正是说 $f(x)=g(y)$。在生象中，对角态射在这一对点处的纤维是从 $f(x)$ 到 $g(y)$ 的路径生象。对一般范畴，从任意 $T$ 映入上图，就归结到生象的情形。

**拼接.** 设 $\mathcal C$ 有拉回，且下图右边是拉回方块。

![上行从 P 经 Q 到 X，下行从 W 经 Y 到 Z，纵向箭头为 p、q 和 f。右方块是拉回方块。](#fig-4)
*左方块给出 $P\to Q\times_Y W$，外框给出 $P\to X\times_Z W$。右方块是拉回方块，因而可以比较这两个态射。*

沿 $v$ 再沿 $u$ 拉回，得到
$$
Q\times_Y W\simeq(X\times_Z Y)\times_Y W\simeq X\times_Z W.
$$
因此左边是拉回方块当且仅当外框是拉回方块。拉回是极限，所以右伴随保持拉回。

**基变换.** 假设 $\mathcal C$ 有拉回。拉回保持等价，也保持单态射，因为单态射的对角态射是等价，拉回后的对角态射又是原来对角态射的拉回。

一般而言，满态射未必在拉回下保持。前面稠密包含的例子就说明了这一点。在[[infinity-topos|意象]]中，有效满态射沿任意态射拉回仍是有效满态射。

## 关联

**概形的纤维.** 给定概形态射 $X\to Z$ 和点 $z\in Z$，沿 $\operatorname{Spec}\kappa(z)\to Z$ 拉回，就得到[[scheme-fiber|纤维]]
$$
X_z=X\times_Z\operatorname{Spec}\kappa(z).
$$
对剩余域的代数闭包再作基变换，就得到几何纤维。

**映射生象.** 固定态射的起点 $x$ 和终点 $y$，就是对取端点的映射作如下拉回。

![在起点与终点这一对对象处取端点映射的纤维，得到映射生象。](#fig-5)

**紧合基变换.** 设 $X,S,S'$ 是拟紧拟分离概形，$f\colon X\to S$ 是有限表现的[[proper-morphism|紧合态射]]。沿任意态射 $g\colon S'\to S$ 拉回 $f$，得到 $f'$。

![紧合态射 f 从 X 到 S。沿底边 g 从 S′ 到 S 拉回，得到左侧从 X′ 到 S′ 的态射 f′，上边为从 X′ 到 X 的投影 g′。](#fig-6)
*取 $X'=X\times_S S'$。方块的交换性给出 $g'^*f^*\simeq f'^*g^*$，由伴随得到基变换态射 $g^*f_*\to f'_*g'^*$。紧合性保证后者是等价。*

紧合性在基变换下保持，所以 $f'$ 也紧合。在稳定母题同伦范畴中，两者的普通前推与反常前推分别等价。中间一步用反常前推的[[base-change-operations|基变换公式]]，得到
$$
g^*f_*\simeq g^*f_!\simeq f'_!g'^*\simeq f'_*g'^*.
$$

## 补充

### 为什么严格拉回与同伦拉回会给出不同的答案？

在拓扑空间的经典范畴中，考虑圆周的基点映射 $\iota\colon *\to S^1$（取值为 $1$）和万有覆叠 $p(t)=e^{2\pi i t}$。把单点送到 $0$，便得到交换三角形。

![实数零在万有覆叠下映到圆周基点一。](#fig-7)

由于 $\mathbb R$ 可缩，上方是同伦等价。但在 $1$ 处取严格纤维，结果分别为
$$
\iota^{-1}(1)=*,\qquad p^{-1}(1)=\mathbb Z.
$$
这两个空间的连通分支数不同。

---

严格拉回只允许像相等的点对。要把两像之间的路径也记录下来，可从对角线入手。设 $I=[0,1]$，记 $Z^I$ 为赋予紧开拓扑的道路空间。常值道路给出映射 $c$，在两端求值得到 $e=(e_0,e_1)$，于是
$$
\Delta_Z\colon Z\xrightarrow[\sim]{c}Z^I\xrightarrow{e}Z\times Z.
$$

---

把道路 $\gamma$ 换成 $s\mapsto\gamma(ts)$，让 $t$ 从 $1$ 变到 $0$，就把道路空间形变收缩到常值道路，故 $c$ 是同伦等价。又因为 $\{0,1\}\hookrightarrow I$ 是余纤维化，$e$ 是 Hurewicz 纤维化。沿纤维化取严格拉回即可计算同伦拉回。

![下边把一对点送到它们在 Z 中的像，右边把 Z 中的道路送到端点对。左上角的点由这对点和连接两像的道路组成。](#fig-8)
*对角线的分解把条件 $f(x)=g(y)$ 改成选择一条从 $f(x)$ 到 $g(y)$ 的道路。右边是端点求值纤维化，因此可在拓扑空间中取严格拉回。*

图中左上角的点是三元组 $(x,y,\gamma)$，满足
$$
\gamma(0)=f(x),\qquad\gamma(1)=g(y).
$$
取 $f=g=\iota$，就得到环路空间 $\Omega_1 S^1$。它的各个分支可缩，用环绕数编号，恰好与万有覆叠的严格纤维 $\mathbb Z$ 对应。

## 书中用法

### GB2H

在 Nisnevich 方块中，记 $W=U\times_X V$。对生象值 Nisnevich 层，给出 $X$ 上的截面，等价于分别给出 $U$ 和 $V$ 上的截面 $s_U,s_V$，再指定同伦 $s_U|_W\simeq s_V|_W$。

# pullback (category theory)

Given maps of sets $f\colon X\to Z$ and $g\colon Y\to Z$, their **pullback** consists of the pairs with the same image,
$$
X\times_Z Y=\{(x,y)\in X\times Y\mid f(x)=g(y)\}.
$$
Fixing the common image $z$ gives the product of fibers $f^{-1}(z)\times g^{-1}(z)$, hence the name **fiber product**.

For animae a path from $f(x)$ to $g(y)$ witnesses the agreement of the two images. Even when they are the same point, there can be many such paths. On a circle, for instance, we can stay at the basepoint or go around the circle once and return. A point of the pullback records the choice of path as well.

## Definition

Let $f\colon X\to Z$ and $g\colon Y\to Z$ be morphisms in a category $\mathcal C$. The **pullback** or **fiber product** of $f$ and $g$, denoted by $P=X\times_Z Y$, is the [[limit|limit]] of the diagram
$$
X\xrightarrow{f}Z\xleftarrow{g}Y
$$
when it exists.

The limiting cone supplies projections $p_X\colon P\to X$ and $p_Y\colon P\to Y$ and a homotopy $fp_X\simeq gp_Y$. Together with $f$ and $g$ they form a [[cartesian-square|pullback square]].

## Equivalent characterizations

Consider a commutative square with upper left corner $P$. Given $u\colon T\to X$, $v\colon T\to Y$ and a homotopy $\alpha\colon fu\simeq gv$, can we fill in the dashed arrow?

![The inner square and a cone from T with legs u and v are given. The dashed map h from T to P is sought.](#fig-1)
*The outer homotopy is $\alpha\colon fu\simeq gv$. The inner square carries the homotopy $\beta\colon fp_X\simeq gp_Y$.*

Fix $T$ and write $M(B)=\operatorname{Map}_{\mathcal C}(T,B)$. Each $h\colon T\to P$ gives a triple $(p_Xh,p_Yh,\beta h)$. By the universal property of a limit, the square is a pullback precisely when the resulting map
$$
M(P)\longrightarrow M(X)\times_{M(Z)}M(Y)
$$
is an equivalence for every $T$. A filler includes a path from $(p_Xh,p_Yh,\beta h)$ to $(u,v,\alpha)$. It records how each triangle commutes and how these homotopies agree with $\alpha$ and $\beta$. The anima of fillers is the fiber over $(u,v,\alpha)$. It is contractible when the inner square is a pullback.

## Examples

**Ordinary categories.** All mapping animae are static. A path from $fu$ to $gv$ exists exactly when $fu=gv$, in which case the anima of choices is contractible. Equalities also determine all the coherences for a filler. Thus the square is a pullback if and only if for every $T$ and each pair $u,v$ satisfying $fu=gv$ there is a unique $h\colon T\to P$ with
$$
p_Xh=u,\qquad p_Yh=v.
$$

**Loops on the circle.** Map two points to $1\in S^1$ in the category $\mathsf{An}$ of animae. There is only one pair of points, leaving a choice of loop based at $1$. Lift the loop to $\mathbb R$ along the [[covering-space|universal cover]] $p(t)=e^{2\pi i t}$, starting at $0$. The endpoint of the lift is the winding number $n\in\mathbb Z$. For fixed $n$, straight-line interpolation contracts the space of paths from $0$ to $n$ to the path $t\mapsto nt$. Thus
$$
*\times_{S^1}*\simeq\Omega_1 S^1\simeq\mathbb Z.
$$

In the homotopy category $\mathrm h\mathsf{An}$ the same diagram has pullback $*$. Each test object has a unique map to each point. The composites into the circle agree, and no choice of homotopy enters the data.

**Intersection of two curves.** Let $k$ be a field. Consider the line $L$ and parabola $C$ in $\mathbb A^2_k$ defined by $y=0$ and $y=x^2$, respectively. Their scheme-theoretic intersection is the pullback $P=L\times_{\mathbb A^2_k} C$. For a commutative $k$-algebra $R$, an $R$-point of $P$ must satisfy both equations. Thus
$$
P(R)=\{(a,0)\mid a\in R,\ a^2=0\}.
$$
Such an $a$ determines a $k$-algebra map $k[x]/(x^2)\to R$, and the image of $x$ recovers $a$. Hence
$$
P\simeq\operatorname{Spec}(k[x]/(x^2)).
$$

![The parabola is tangent to the horizontal line at the origin. The red double arrow lies along this tangent.](#fig-2)
*The parabola $y=x^2$ and the line $y=0$ intersect in $\operatorname{Spec}(k[x]/(x^2))$. Red marks the origin and the common tangent direction.*

Over a field we must have $a=0$, but over the [[dual-numbers|dual numbers]] $k[\varepsilon]/(\varepsilon^2)$ we may take $a=\varepsilon$. This point gives a common tangent vector. The intersection is supported at the origin and its coordinate ring has $k$-basis $1,x$. Its length, hence the intersection multiplicity, is $2$.

**Pullback of an epimorphism.** In the ordinary category of Hausdorff spaces, the dense inclusion $\mathbb Q\hookrightarrow\mathbb R$ is an epimorphism because continuous maps to a Hausdorff space are determined by restriction to a dense subset. Pulling back along an irrational point gives $\varnothing\to *$, and the two distinct maps from $*$ to a discrete two-point space agree on the empty set.

## Properties

**Products and diagonals.** If $Z$ is terminal, $\operatorname{Map}(T,Z)$ is contractible for every $T$. Given $u,v$, the anima of homotopies $fu\simeq gv$ is therefore contractible as well, so the pullback is the [[product|product]]. Conversely, in a category with finite products the diagonal expresses compatibility.

![Pulling back the diagonal of Z along the product of f and g gives the fiber product over Z.](#fig-3)

In sets, $(f(x),g(y))$ lies on the diagonal exactly when $f(x)=g(y)$. In animae, the fiber of the diagonal over that pair is the anima of paths from $f(x)$ to $g(y)$. In a general category, mapping out of an arbitrary $T$ reduces the assertion to the case of animae.

**Pasting.** Suppose $\mathcal C$ has pullbacks and the right square below is a pullback.

![The top row runs from P through Q to X, the bottom from W through Y to Z. Vertical arrows p, q and f point down. The right square is a pullback.](#fig-4)
*The left square gives $P\to Q\times_Y W$ and the outer rectangle gives $P\to X\times_Z W$. The pullback on the right lets us compare the two maps.*

Pulling back along $v$ and then $u$ gives
$$
Q\times_Y W\simeq(X\times_Z Y)\times_Y W\simeq X\times_Z W.
$$
The left square is therefore a pullback if and only if the outer rectangle is. Right adjoints preserve pullbacks because they preserve limits.

**Base change.** Suppose $\mathcal C$ has pullbacks. Pullbacks preserve equivalences and monomorphisms. Indeed the diagonal of a monomorphism is an equivalence, and forming the diagonal commutes with base change.

As the dense inclusion above shows, a pullback of an epimorphism need not be an epimorphism. In an [[infinity-topos|∞-topos]], effective epimorphisms are stable under arbitrary pullback.

## Connections

**Fibers of schemes.** Given a map of schemes $X\to Z$ and a point $z\in Z$, pullback along $\operatorname{Spec}\kappa(z)\to Z$ gives the [[scheme-fiber|fiber]]
$$
X_z=X\times_Z\operatorname{Spec}\kappa(z).
$$
Further base change to an algebraic closure of the residue field gives a geometric fiber.

**Mapping animae.** Fixing the source $x$ and target $y$ of a morphism amounts to taking the following pullback of endpoint evaluation.

![The fiber of evaluation at both endpoints over the pair of objects is the mapping anima.](#fig-5)

**Proper base change.** Let $X,S,S'$ be quasi-compact, quasi-separated schemes and let $f\colon X\to S$ be a [[proper-morphism|proper morphism]] of finite presentation. Pull back $f$ along any $g\colon S'\to S$ to obtain $f'$.

![The proper map f from X to S pulls back along g from S′ to S. The left edge is f′ from X′ to S′ and the upper projection g′ goes from X′ to X.](#fig-6)
*Set $X'=X\times_S S'$. The square gives $g'^*f^*\simeq f'^*g^*$. Adjunction gives the base change map $g^*f_*\to f'_*g'^*$, which is an equivalence for proper $f$.*

Both $f$ and $f'$ are proper, so their ordinary and exceptional pushforwards agree in stable motivic homotopy theory. The middle equivalence is [[base-change-operations|base change]] for exceptional pushforward,
$$
g^*f_*\simeq g^*f_!\simeq f'_!g'^*\simeq f'_*g'^*.
$$

## Supplements

### Why can strict and homotopy pullbacks give different answers?

In the ordinary category of topological spaces, consider the map $\iota\colon *\to S^1$ picking out $1$ and the universal cover of the circle $p(t)=e^{2\pi i t}$. Sending the point to $0$ gives a commutative triangle.

![The universal cover sends zero to the basepoint one on the circle.](#fig-7)

The top map is a homotopy equivalence because $\mathbb R$ is contractible. Yet the strict fibers over $1$ are
$$
\iota^{-1}(1)=*,\qquad p^{-1}(1)=\mathbb Z.
$$
They have different numbers of connected components.

---

The strict pullback keeps only pairs with equal images. To retain paths between the images, factor the diagonal. Put $I=[0,1]$ and give the path space $Z^I$ the compact-open topology. The constant path map $c$ and evaluation $e=(e_0,e_1)$ at the endpoints give
$$
\Delta_Z\colon Z\xrightarrow[\sim]{c}Z^I\xrightarrow{e}Z\times Z.
$$

---

Replacing a path $\gamma$ by $s\mapsto\gamma(ts)$ as $t$ runs from $1$ to $0$ retracts the path space onto the constant paths by a deformation. Thus $c$ is a homotopy equivalence. The inclusion $\{0,1\}\hookrightarrow I$ is a cofibration, so $e$ is a Hurewicz fibration. A strict pullback along this fibration computes the homotopy pullback.

![The lower arrow sends two points to their images in Z. The right arrow sends a path in Z to its endpoints. The pullback at top left consists of the two points and a path between their images.](#fig-8)
*Factoring the diagonal replaces the equality $f(x)=g(y)$ by a choice of path from $f(x)$ to $g(y)$. Endpoint evaluation on the right is a fibration, so the strict pullback of spaces computes the homotopy pullback.*

A point in the upper left is a triple $(x,y,\gamma)$ satisfying
$$
\gamma(0)=f(x),\qquad\gamma(1)=g(y).
$$
Taking $f=g=\iota$ gives the loop space $\Omega_1 S^1$. Its contractible components are indexed by the winding number, in agreement with the strict fiber $\mathbb Z$ of the universal cover.

## Uses in the book

### GB2H

Write $W=U\times_X V$ in a Nisnevich square. For a Nisnevich sheaf of animae, a section over $X$ amounts to sections $s_U$ over $U$ and $s_V$ over $V$ together with a homotopy $s_U|_W\simeq s_V|_W$.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=2.9em, row sep=2.4em]
T \arrow[drr, bend left=18, "u"] \arrow[ddr, bend right=18, "v"'] \arrow[dr, dashed, "h" description] & & \\
& P \arrow[r, "p_X"] \arrow[d, "p_Y"'] \arrow[dr,phantom,"\beta" description] & X \arrow[d, "f"] \\
& Y \arrow[r, "g"'] & Z
\end{tikzcd}
```

```tikz fig-2 zh
\begin{tikzpicture}[scale=1.0, >=Latex]
  % Subtle affine plane background
  \fill[teal!8, rounded corners=4pt] (-2.65,-0.75) rectangle (2.65,2.10);
  \node[font=\small, text=teal!65!black] at (-2.15,1.74) {$\mathbb{A}^2_k$};
  % Line y = 0
  \draw[teal!65!black, thick] (-2.30,0) -- (1.75,0) node[right, font=\small] {$y = 0$};
  % Parabola y = x^2
  \draw[teal!65!black, very thick, domain=-1.30:1.30, samples=65] plot (\x, {\x*\x});
  \node[right, font=\small, text=teal!65!black] at (1.36,1.64) {$y = x^2$};
  % Origin point and first-order nilpotent tangent vector
  \draw[<->, red!62!black, line width=1.45pt] (-0.64,0) -- (0.64,0);
  \fill[red!62!black] (0,0) circle (2.3pt);
  \node[below, font=\small, text=red!62!black] at (0,-0.12) {$\operatorname{Spec}(k[x]/(x^2))\ \text{（重数为二）}$};
\end{tikzpicture}
```

```tikz fig-2 en
\begin{tikzpicture}[scale=1.0, >=Latex]
  % Subtle affine plane background
  \fill[teal!8, rounded corners=4pt] (-2.65,-0.75) rectangle (2.65,2.10);
  \node[font=\small, text=teal!65!black] at (-2.15,1.74) {$\mathbb{A}^2_k$};
  % Line y = 0
  \draw[teal!65!black, thick] (-2.30,0) -- (1.75,0) node[right, font=\small] {$y = 0$};
  % Parabola y = x^2
  \draw[teal!65!black, very thick, domain=-1.30:1.30, samples=65] plot (\x, {\x*\x});
  \node[right, font=\small, text=teal!65!black] at (1.36,1.64) {$y = x^2$};
  % Origin point and first-order nilpotent tangent vector
  \draw[<->, red!62!black, line width=1.45pt] (-0.64,0) -- (0.64,0);
  \fill[red!62!black] (0,0) circle (2.3pt);
  \node[below, font=\small, text=red!62!black] at (0,-0.12) {$\operatorname{Spec}(k[x]/(x^2))\ \text{(multiplicity two)}$};
\end{tikzpicture}
```

```tikz fig-3
\begin{tikzcd}
X\times_Z Y\arrow[r]\arrow[d]\arrow[dr,phantom,"\lrcorner",very near start]& Z\arrow[d,"\Delta_Z"]\\
X\times Y\arrow[r,"f\times g"']& Z\times Z
\end{tikzcd}
```

```tikz fig-4
\begin{tikzcd}[column sep=3.5em,row sep=2.5em]
P \arrow[r,"a"] \arrow[d,"p"'] & Q \arrow[r,"b"] \arrow[d,"q"] \arrow[dr,phantom,"\lrcorner",very near start] & X \arrow[d,"f"]\\
W \arrow[r,"u"'] & Y \arrow[r,"v"'] & Z
\end{tikzcd}
```

```tikz fig-5
\begin{tikzcd}
\operatorname{Map}_{\mathcal C}(x,y)\arrow[r]\arrow[d]\arrow[dr,phantom,"\lrcorner",very near start]&\operatorname{Fun}([1],\mathcal C)^{\simeq}\arrow[d,"{(\mathrm{ev}_0,\mathrm{ev}_1)}"]\\
*\arrow[r,"{(x,y)}"']&\mathcal C^\simeq\times\mathcal C^\simeq
\end{tikzcd}
```

```tikz fig-6
\begin{tikzcd}[column sep=3.6em,row sep=2.6em]
X' \arrow[r,"g'"] \arrow[d,"f'"'] \arrow[dr,phantom,"\lrcorner",very near start] & X \arrow[d,"f"]\\
S' \arrow[r,"g"'] & S
\end{tikzcd}
```

```tikz fig-7
\begin{tikzcd}
*\arrow[r,"0","\sim"']\arrow[dr,"\iota"']&\mathbb R\arrow[d,"p"]\\
&S^1
\end{tikzcd}
```

```tikz fig-8
\begin{tikzcd}[column sep=4em,row sep=2.7em]
X\times^h_Z Y \arrow[r,"\mathrm{pr}_\gamma"] \arrow[d,"\mathrm{pr}_{X,Y}"'] \arrow[dr,phantom,"\lrcorner",very near start] & Z^I \arrow[d,"{(e_0,e_1)}"]\\
X\times Y \arrow[r,"f\times g"'] & Z\times Z
\end{tikzcd}
```
