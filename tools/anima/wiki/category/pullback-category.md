+++
order = 2
catalog_order = 144
related = ["cartesian-square", "limit", "base-change-schemes", "pullback-functor", "product", "scheme-fiber", "loop-space"]
aliases = ["纤维积", "fiber product", "fibre product"]
glossary = ["I:pullback"]
tags = ["GVNE", "GB2H", "GU2W", "GND2"]
use_order = { GB2H = 8 }
passages = [
  { url = "/notes/from-trace-to-thh/#trace-in-spans", order = 71 },
  { url = "/notes/synthetic-category-theory-and-type-theory/#base-change-and-substitution", order = 78 },
]

[[references]]
author = "The Stacks Project Authors"
title = "Computing intersection multiplicities"
url = "https://stacks.math.columbia.edu/tag/0B01"
lang = "en"
locators = [{ locator = "Lemma 43.16.1" }]

[[references]]
author = "Cary Malkiewich"
title = "Spectra and stable homotopy theory"
url = "https://people.math.binghamton.edu/malkiewich/spectra_book_2023Aug08.pdf#page=50"
lang = "en"
locators = [{ locator = "Definition 1.5.18, p. 50 (August 2023 draft)" }]
+++

# 拉回（范畴论）

给定集合之间的映射 $f\colon X\to Z$ 和 $g\colon Y\to Z$，若只把像相同的元素配成对，便得到它们的**拉回**
$$
X\times_Z Y=\{(x,y)\in X\times Y\mid f(x)=g(y)\}.
$$
固定共同的像 $z$，这些点对就组成两个纤维的积 $f^{-1}(z)\times g^{-1}(z)$。因此拉回也叫**纤维积**。

把集合换成[[anima|生象]]，要给出拉回中的一点，除了选定 $x,y$，还要指定一条从 $f(x)$ 到 $g(y)$ 的路径。若两个像恰好是同一点，选哪条路径还有区别吗？在圆周上，从基点出发再回到基点，可以停在原地，也可以绕行一周。固定两个端点，这两条路径并不同伦。

## 定义

设 $f\colon X\to Z$ 与 $g\colon Y\to Z$ 是范畴 $\mathcal C$ 中的态射。若图表
$$
X\xrightarrow{f}Z\xleftarrow{g}Y
$$
的[[limit|极限]]存在，就称这个极限为 $f$ 与 $g$ 的**拉回**或**纤维积**，记作 $P=X\times_Z Y$。

极限锥给出投影 $p_X\colon P\to X$、$p_Y\colon P\to Y$ 和同伦 $\beta\colon fp_X\simeq gp_Y$。它们与 $f,g$ 组成的方块称为[[cartesian-square|拉回方块]]。

## 等价刻画

现在只假设 $P$ 是下图内方块的左上角，并给定交换同伦 $\beta\colon fp_X\simeq gp_Y$。再从 $T$ 出发，给定 $u\colon T\to X$、$v\colon T\to Y$ 和同伦 $\alpha\colon fu\simeq gv$。能否补出图中的虚线，使两个三角形交换？把使整张图相容的同伦也算在内，所有补法组成怎样的生象？

![给定内方块和从 T 出发的态射 u、v 及交换同伦，虚线是从 T 到 P 待求的态射 h。](#fig-1)
*内方块带有同伦 $\beta$，外框带有同伦 $\alpha$。*

固定 $T$，记 $M(B)=\operatorname{Map}_{\mathcal C}(T,B)$。从 $T$ 到 $P$ 的态射自然地给出一个三元组。
$$
\begin{aligned}
M(P)&\longrightarrow M(X)\times_{M(Z)}M(Y),\\
h&\longmapsto(p_Xh,p_Yh,\beta h).
\end{aligned}
$$
由极限的泛性质，内方块是拉回方块，当且仅当这个映射对每个 $T$ 都是等价。

给定 $(u,v,\alpha)$，补图就是选取 $h$ 和一条从 $(p_Xh,p_Yh,\beta h)$ 到 $(u,v,\alpha)$ 的路径。这条路径给出同伦 $p_Xh\simeq u$ 和 $p_Yh\simeq v$，还给出使这两个同伦与 $\beta h,\alpha$ 相容的高阶同伦。所有补法组成上式在 $(u,v,\alpha)$ 处的纤维。因此，若内方块是拉回方块，给定任意 $(u,v,\alpha)$，补法所成的生象都可缩。

## 例子

**经典范畴.** 经典范畴中的映射生象都是[[static-anima|静止生象]]。从 $fu$ 到 $gv$ 的路径只有在 $fu=gv$ 时才存在，这时所有路径组成可缩生象。补图所需的同伦也都由等式确定。于是，内方块是拉回方块当且仅当对任意 $T$ 和满足 $fu=gv$ 的任意一对态射 $u,v$，都存在唯一的 $h\colon T\to P$ 使得
$$
p_Xh=u,\qquad p_Yh=v.
$$

**圆周上的环路.** 在生象范畴 $\mathsf{An}$ 中，取圆周的基点映射 $\iota\colon *\to S^1$，$\iota(*)=1$。沿 $\iota$ 自身作拉回时，两个单点只能配成一对，余下的选择恰是一条以 $1$ 为基点的环路。

沿[[covering-space|万有覆叠]] $p(t)=e^{2\pi i t}$ 把环路提升到 $\mathbb R$，指定提升的起点为 $0$。提升的终点是整数 $n$，即环路的环绕数。环路连续变化时，提升也随之连续变化，而终点只能取整数值，所以保持基点的同伦不改变环绕数。反过来，每条从 $0$ 到 $n$ 的路径 $\gamma$ 都投影成环绕数为 $n$ 的环路。固定 $n$ 后，直线同伦
$$
H_s(\gamma)(t)=(1-s)\gamma(t)+snt,\qquad 0\le s,t\le1
$$
把整个路径空间收缩到路径 $t\mapsto nt$。因此每个环绕数恰好对应一个可缩的连通分支，
$$
*\times_{S^1}*\simeq\Omega_1 S^1\simeq\mathbb Z.
$$

若先过到同伦范畴 $\mathrm h\mathsf{An}$，再对同一图表取拉回，结果却是 $*$。从任意 $T$ 到两个单点的态射各自唯一，复合到圆周所得的同伦类相等。这里用的是经典范畴的泛性质，因而无须再选一个同伦。

**两条曲线的交.** 设 $k$ 是域。在仿射平面 $\mathbb A^2_k$ 中，直线 $L$ 与抛物线 $C$ 的方程分别是 $y=0$ 和 $y=x^2$。它们的交概形是拉回 $P=L\times_{\mathbb A^2_k} C$。对任意交换 $k$-代数 $R$，$P$ 的 $R$-点要同时满足这两个方程，因而
$$
P(R)=\{(a,0)\mid a\in R,\ a^2=0\}.
$$
把 $x$ 送到 $a$ 就得到 $k$-代数同态 $k[x]/(x^2)\to R$，反过来，取 $x$ 的像便得到 $a$。这个对应关于 $R$ 自然，所以
$$
P\simeq\operatorname{Spec}(k[x]/(x^2)).
$$

![抛物线在原点与水平直线相切。红色双向箭头沿着这条水平切线。](#fig-2)
*抛物线 $y=x^2$ 与直线 $y=0$ 的交概形是 $\operatorname{Spec}(k[x]/(x^2))$。红色标出原点及两条曲线共有的切线方向。*

在域上只能取 $a=0$，在[[dual-numbers|对偶数环]] $k[\varepsilon]/(\varepsilon^2)$ 上还可以取 $a=\varepsilon$。这个点给出两条曲线在原点共有的非零切向量。

要算两条曲线在原点的交数，可以把直线的方程 $y=0$ 限制到抛物线上。取 $x$ 作参数，$y=x^2$ 在原点有二阶零点。相应地，交概形的局部环 $k[x]/(x^2)$ 以 $1,x$ 为 $k$-基，长度为 $2$，所以交数是 $2$。

**满态射的拉回.** 在 Hausdorff 空间的经典范畴中，稠密包含 $j\colon\mathbb Q\hookrightarrow\mathbb R$ 是满态射。事实上，从 $\mathbb R$ 到任意 Hausdorff 空间的两个连续映射取值相同的点构成闭集。若这个闭集包含 $\mathbb Q$，它就等于 $\mathbb R$。

现在沿选出 $\sqrt2$ 的映射拉回 $j$。

![无理点根号二在有理数集中的原像为空，得到从空集到单点的左边箭头。](#fig-hausdorff)
*由于 $\sqrt2\notin\mathbb Q$，左上角是空集。*

从 $*$ 到离散两点空间的两个不同映射，限制到空集上就相等了。因此图中的 $\varnothing\to *$ 不是满态射。

## 性质

**积与对角线.** 当 $Z$ 是终对象时，$\operatorname{Map}(T,Z)$ 对任意 $T$ 都可缩。给定 $u,v$ 后，选择同伦 $fu\simeq gv$ 的生象也可缩，故 $X\times_Z Y$ 就是[[product|积]]。

若 $\mathcal C$ 有有限积，也可以沿 $f\times g$ 拉回对角态射 $\Delta_Z$ 来构造 $X\times_Z Y$，只要这个拉回存在。

![沿 f 与 g 的乘积拉回 Z 的对角态射，就得到 X 与 Y 在 Z 上的纤维积。](#fig-3)
*左边的态射给出一对投影，方块的交换同伦把 $fp_X$ 和 $gp_Y$ 联系起来。*

在集合中，$(f(x),g(y))$ 落在对角线上正是说 $f(x)=g(y)$。在生象中，对角态射在这一对点处的纤维是从 $f(x)$ 到 $g(y)$ 的路径生象。对一般范畴，从任意 $T$ 映入上图，就归结到生象的情形。

**拼接.** 设 $\mathcal C$ 有拉回，下图右边是拉回方块。把左右两个方块的交换同伦拼起来，就得到外框的交换同伦。

![上行从 P 经 Q 到 X，下行从 W 经 Y 到 Z，纵向箭头为 p、q 和 f。右方块是拉回方块。](#fig-4)
*由左方块得到 $P\to Q\times_Y W$，由外框得到 $P\to X\times_Z W$。*

由右方块的泛性质，先沿 $v$ 再沿 $u$ 拉回与沿 $vu$ 一次拉回所得的结果自然等价。
$$
Q\times_Y W\simeq(X\times_Z Y)\times_Y W\simeq X\times_Z W.
$$
在这个等价下，左方块给出的比较态射恰好对应于外框给出的比较态射。因此左方块是拉回方块当且仅当外框是拉回方块。

**基变换.** 仍设 $\mathcal C$ 有拉回。记 $X'=X\times_ZY$，$f'\colon X'\to Y$ 为 $f\colon X\to Z$ 沿 $g\colon Y\to Z$ 的拉回。若 $f$ 是等价，则 $f'$ 也是等价。要看单态射在基变换下也保持为单态射，可以考察下面的方块。

![对角态射从 X 到 X 在 Z 上的二重纤维积，经基变换得到从 X′ 到 X′ 在 Y 上的二重纤维积的对角态射。](#fig-mono)
*记投影为 $p\colon X'\to X$。底边由两份 $p$ 和原拉回方块的同伦 $fp\simeq gf'$ 诱导。*

由于 $X'\times_Y X'\simeq(X\times_Z X)\times_Z Y$，这个方块是拉回方块。态射 $f$ 是单态射当且仅当 $\Delta_f$ 是等价。若 $f$ 是单态射，拉回后 $\Delta_{f'}$ 仍是等价，所以 $f'$ 也是单态射。

稠密包含 $\mathbb Q\hookrightarrow\mathbb R$ 的例子表明，满态射一般没有这个性质。在[[infinity-topos|意象]]中，有效满态射沿任意态射拉回仍是有效满态射。

**右伴随.** 拉回是一种极限。由于右伴随函子保持极限，它把拉回方块映为拉回方块。

## 关联

**概形的纤维.** 给定概形态射 $X\to Z$ 和点 $z\in Z$，记 $\kappa(z)$ 为 $z$ 的剩余域。沿 $\operatorname{Spec}\kappa(z)\to Z$ 拉回，就得到[[scheme-fiber|纤维]]
$$
X_z=X\times_Z\operatorname{Spec}\kappa(z).
$$
对剩余域的代数闭包再作基变换，就得到几何纤维。

**映射生象.** 范畴 $\mathcal C$ 中的态射是函子范畴 $\operatorname{Fun}([1],\mathcal C)$ 的对象。取起点和终点给出两个求值函子。将这两个求值函子配成一个函子，取[[core|群胚核]]后，再取所得映射在 $(x,y)$ 处的纤维，就得到从 $x$ 到 $y$ 的映射生象。

![在起点与终点这一对对象处取端点映射的纤维，得到映射生象。](#fig-5)
*右上角是所有态射及其间等价所成的生象，右下角是所有有序对象对所成的生象。*

**紧合基变换.** 设 $X,S,S'$ 是拟紧拟分离概形，$f\colon X\to S$ 是有限表现的[[proper-morphism|紧合态射]]。沿任意态射 $g\colon S'\to S$ 拉回 $f$，考察这个方块在[[stable-motivic-homotopy-category|稳定母题同伦范畴]]上诱导的函子。

![紧合态射 f 从 X 到 S。沿底边 g 从 S′ 到 S 拉回，得到左侧从 X′ 到 S′ 的态射 f′，上边为从 X′ 到 X 的投影 g′。](#fig-6)
*这里 $X'=X\times_S S'$。由方块的交换性，两个拉回函子的复合满足 $g'^*f^*\simeq f'^*g^*$。*

记 $\varepsilon_f$ 为伴随 $f^*\dashv f_*$ 的余单位。利用图中的等价，得到复合
$$
f'^*g^*f_*\simeq g'^*f^*f_*
\xrightarrow{g'^*\varepsilon_f} g'^*.
$$
在伴随 $f'^*\dashv f'_*$ 下，它对应于[[base-change-operations|基变换态射]] $g^*f_*\to f'_*g'^*$。

紧合基变换定理断言，这个态射是等价。由于有限表现和紧合性在基变换下保持，$f'$ 也是有限表现紧合态射。于是，对 $f$ 和 $f'$，普通前推都与反常前推等价。下式中间一步用的是反常前推的基变换公式。
$$
g^*f_*\simeq g^*f_!\simeq f'_!g'^*\simeq f'_*g'^*.
$$

## 补充

### 为什么严格拉回与同伦拉回会给出不同的答案？

在拓扑空间的经典范畴中，考虑圆周的基点映射 $\iota\colon *\to S^1$（取值为 $1$）和万有覆叠 $p(t)=e^{2\pi i t}$。把单点送到 $0$，便得到交换三角形。

![实数零在万有覆叠下映到圆周基点一。](#fig-7)
*把单点送到 $0$ 的映射是同伦等价，且与两个到圆周的映射相容。*

虽然 $\mathbb R$ 可缩，但在 $1$ 处取严格纤维，得到
$$
\iota^{-1}(1)=*,\qquad p^{-1}(1)=\mathbb Z.
$$
这两个空间的连通分支数不同。可见，把图表中的一个空间换成与它同伦等价的空间，即使三角形交换，也可能改变严格拉回的同伦类型。

---

要在拓扑空间中计算 $X\xrightarrow{f}Z\xleftarrow{g}Y$ 的同伦拉回，可以把对角线分解成两步。设 $I=[0,1]$，记 $Z^I$ 为赋予紧开拓扑的道路空间。令 $c$ 把点送到常值道路，$e=(e_0,e_1)$ 取道路的两个端点。于是
$$
\Delta_Z\colon Z\xrightarrow[\sim]{c}Z^I\xrightarrow{e}Z\times Z.
$$

---

令 $t$ 从 $1$ 变到 $0$，同伦
$$
H_t(\gamma)(s)=\gamma(ts)
$$
把道路空间形变收缩到常值道路所成的子空间，故 $c$ 是同伦等价。

给定一族道路，若让两端各自沿指定的同伦移动，能否让整族道路随之连续变化？由于 $\{0,1\}\hookrightarrow I$ 是余纤维化，同伦延拓性质保证可以这样做。这正是说 $e$ 是 Hurewicz 纤维化。因此，沿 $f\times g$ 对 $e$ 作严格拉回，就能算出原图表的同伦拉回。

![下边把一对点送到它们在 Z 中的像，右边把 Z 中的道路送到端点对。左上角的点由这对点和连接两像的道路组成。](#fig-8)
*左上角的空间用道路联结 $f(x)$ 和 $g(y)$。若两者相等，可以取常值道路。*

图中左上角的点是三元组 $(x,y,\gamma)$，满足
$$
\gamma(0)=f(x),\qquad\gamma(1)=g(y).
$$
取 $f=g=\iota$，就得到环路空间 $\Omega_1 S^1$。它的各个分支可缩，用环绕数编号，恰好与万有覆叠的严格纤维 $\mathbb Z$ 对应。

## 书中用法

### GB2H

设 $F$ 是 $\mathsf{Sm}_S$ 上的生象值 Nisnevich 层。对 Nisnevich 方块，记 $W=U\times_X V$。由 Brown–Gersten 判据，
$$
F(X)\simeq F(U)\times_{F(W)}F(V).
$$
因此，要给出 $X$ 上的截面，就要给出 $U,V$ 上的截面 $s_U,s_V$ 以及同伦 $s_U|_W\simeq s_V|_W$。

# pullback (category theory)

Given maps of sets $f\colon X\to Z$ and $g\colon Y\to Z$, their **pullback** consists of the pairs with the same image,
$$
X\times_Z Y=\{(x,y)\in X\times Y\mid f(x)=g(y)\}.
$$
Fixing the common image $z$ gives the product of fibers $f^{-1}(z)\times g^{-1}(z)$, hence the name **fiber product**.

For maps of [[anima|animae]], a point of the pullback consists of a pair $(x,y)$ together with a path from $f(x)$ to $g(y)$. If the images already coincide, can the choice of path still matter? On a circle we can stay at the basepoint or go around once and return. These paths are not homotopic relative to their endpoints.

## Definition

Let $f\colon X\to Z$ and $g\colon Y\to Z$ be morphisms in a category $\mathcal C$. The **pullback** or **fiber product** of $f$ and $g$, denoted by $P=X\times_Z Y$, is the [[limit|limit]] of the diagram
$$
X\xrightarrow{f}Z\xleftarrow{g}Y
$$
when it exists.

The limiting cone supplies projections $p_X\colon P\to X$ and $p_Y\colon P\to Y$ and a homotopy $\beta\colon fp_X\simeq gp_Y$. Together with $f$ and $g$ they form a [[cartesian-square|pullback square]].

## Equivalent characterizations

Now let $P$ be any object completing the inner square below, with a specified homotopy $\beta\colon fp_X\simeq gp_Y$. Choose $u\colon T\to X$, $v\colon T\to Y$, and a homotopy $\alpha\colon fu\simeq gv$. Can we fill in the dashed arrow so that both triangles commute? What is the anima of all such fillers, including the homotopies making the diagram coherent?

![The inner square and a cone from T with legs u and v are given. The dashed map h from T to P is sought.](#fig-1)
*The homotopies $\beta$ for the inner square and $\alpha$ for the outer boundary are fixed in advance.*

Fix $T$ and write $M(B)=\operatorname{Map}_{\mathcal C}(T,B)$. Each map from $T$ to $P$ gives a triple.
$$
\begin{aligned}
M(P)&\longrightarrow M(X)\times_{M(Z)}M(Y),\\
h&\longmapsto(p_Xh,p_Yh,\beta h).
\end{aligned}
$$
By the universal property of a limit, the inner square is a pullback if and only if this map is an equivalence for every $T$.

A filler for $(u,v,\alpha)$ consists of $h$ and a path from $(p_Xh,p_Yh,\beta h)$ to $(u,v,\alpha)$. Such a path specifies homotopies $p_Xh\simeq u$ and $p_Yh\simeq v$ together with a higher homotopy relating $\beta h$ to $\alpha$ via these two homotopies. Thus the anima of fillers is the fiber of the displayed map over $(u,v,\alpha)$. If the inner square is a pullback, this fiber is contractible for every triple.

## Examples

**Ordinary categories.** In an ordinary category all mapping animae are [[static-anima|static]]. A path from $fu$ to $gv$ exists exactly when $fu=gv$, in which case the anima of choices is contractible. Equalities also determine all the coherences for a filler. Thus the square is a pullback if and only if for every $T$ and each pair $u,v$ satisfying $fu=gv$ there is a unique $h\colon T\to P$ with
$$
p_Xh=u,\qquad p_Yh=v.
$$

**Loops on the circle.** In the category $\mathsf{An}$ of animae, let $\iota\colon *\to S^1$ pick out the basepoint $1$. In the pullback of $\iota$ along itself, there is only one pair of points. What remains to be chosen is a loop based at $1$.

Lift the loop to $\mathbb R$ along the [[covering-space|universal cover]] $p(t)=e^{2\pi i t}$, starting at $0$. The endpoint is an integer $n$, the winding number of the loop. The lift varies continuously with the loop. Since its endpoint is integer-valued, a based homotopy leaves the winding number unchanged. Conversely, every path $\gamma$ from $0$ to $n$ projects to a loop of winding number $n$. For each $n$, the straight-line homotopy
$$
H_s(\gamma)(t)=(1-s)\gamma(t)+snt,\qquad 0\le s,t\le1
$$
contracts the entire space of these paths to $t\mapsto nt$. Thus each integer indexes one contractible component, and
$$
*\times_{S^1}*\simeq\Omega_1 S^1\simeq\mathbb Z.
$$

If we first pass to the homotopy category $\mathrm h\mathsf{An}$ and then take the pullback of the same diagram, we get $*$. Every $T$ admits a unique map to each point, and the composites into the circle have the same homotopy class. The universal property in this ordinary category requires no choice of a homotopy.

**Intersection of two curves.** Let $k$ be a field. Consider the line $L$ and parabola $C$ in $\mathbb A^2_k$ defined by $y=0$ and $y=x^2$, respectively. Their scheme-theoretic intersection is the pullback $P=L\times_{\mathbb A^2_k} C$. For a commutative $k$-algebra $R$, an $R$-point of $P$ must satisfy both equations. Thus
$$
P(R)=\{(a,0)\mid a\in R,\ a^2=0\}.
$$
Sending $x$ to $a$ defines a $k$-algebra map $k[x]/(x^2)\to R$, and the image of $x$ recovers $a$. This correspondence is natural in $R$, so
$$
P\simeq\operatorname{Spec}(k[x]/(x^2)).
$$

![The parabola is tangent to the horizontal line at the origin. The red double arrow lies along this tangent.](#fig-2)
*The parabola $y=x^2$ and the line $y=0$ intersect in $\operatorname{Spec}(k[x]/(x^2))$. Red marks the origin and the common tangent direction.*

Over a field we must have $a=0$, but over the [[dual-numbers|dual numbers]] $k[\varepsilon]/(\varepsilon^2)$ we may take $a=\varepsilon$. This point gives a nonzero tangent vector common to the two curves at the origin.

To compute the intersection multiplicity at the origin, restrict the equation of the line to the parabola. There $y=x^2$ vanishes to order two. Correspondingly, the local ring $k[x]/(x^2)$ of the intersection has $k$-basis $1,x$ and length $2$, giving intersection multiplicity $2$.

**Pullback of an epimorphism.** In the ordinary category of Hausdorff spaces, the dense inclusion $j\colon\mathbb Q\hookrightarrow\mathbb R$ is an epimorphism. Indeed, the set where two continuous maps from $\mathbb R$ to a Hausdorff space agree is closed. If it contains $\mathbb Q$, it is all of $\mathbb R$.

Now pull back $j$ along the map picking out $\sqrt2$.

![The inverse image of the irrational point square root of two in the rationals is empty. The left arrow goes from the empty space to a point.](#fig-hausdorff)
*Since $\sqrt2\notin\mathbb Q$, the upper left corner is empty.*

The two distinct maps from $*$ to a discrete two-point space agree on the empty set. Thus the map $\varnothing\to *$ on the left is not an epimorphism.

## Properties

**Products and diagonals.** If $Z$ is terminal, $\operatorname{Map}(T,Z)$ is contractible for every $T$. Given $u,v$, the anima of homotopies $fu\simeq gv$ is therefore contractible as well, so the pullback is the [[product|product]].

If $\mathcal C$ has finite products, we can also construct $X\times_Z Y$ by pulling back the diagonal $\Delta_Z$ along $f\times g$, provided this pullback exists.

![Pulling back the diagonal of Z along the product of f and g gives the fiber product over Z.](#fig-3)
*The left arrow gives the two projections. The homotopy making the square commute identifies $fp_X$ with $gp_Y$.*

In sets, $(f(x),g(y))$ lies on the diagonal exactly when $f(x)=g(y)$. In animae, the fiber of the diagonal over that pair is the anima of paths from $f(x)$ to $g(y)$. In a general category, mapping out of an arbitrary $T$ reduces the assertion to the case of animae.

**Pasting.** Suppose $\mathcal C$ has pullbacks and the square on the right below is a pullback. Equip the outer rectangle with the homotopy obtained by pasting the homotopies of the two squares.

![The top row runs from P through Q to X, the bottom from W through Y to Z. Vertical arrows p, q and f point down. The right square is a pullback.](#fig-4)
*The left square induces a map $P\to Q\times_Y W$ and the outer rectangle induces a map $P\to X\times_Z W$.*

By the universal property of the right square, pulling back along $v$ and then along $u$ is naturally equivalent to pulling back along $vu$.
$$
Q\times_Y W\simeq(X\times_Z Y)\times_Y W\simeq X\times_Z W.
$$
Under this equivalence the comparison map for the left square corresponds to the one for the outer rectangle. Hence the left square is a pullback if and only if the outer rectangle is.

**Base change.** Again assume that $\mathcal C$ has pullbacks. Put $X'=X\times_ZY$ and let $f'\colon X'\to Y$ be the pullback of $f\colon X\to Z$ along $g\colon Y\to Z$. If $f$ is an equivalence, so is $f'$. To see that base change also preserves monomorphisms, consider the square of diagonals.

![The diagonal of f′ maps to the diagonal of f via the projection X′ to X and the induced map on fiber products.](#fig-mono)
*The bottom map is induced by the projection $p\colon X'\to X$ on both factors and the homotopy $fp\simeq gf'$ in the original pullback square.*

The square is a pullback since $X'\times_Y X'\simeq(X\times_Z X)\times_Z Y$. A map $f$ is a monomorphism precisely when $\Delta_f$ is an equivalence. In that case the pullback $\Delta_{f'}$ is again an equivalence, so $f'$ is a monomorphism.

As the dense inclusion $\mathbb Q\hookrightarrow\mathbb R$ shows, epimorphisms need not be stable under base change. In an [[infinity-topos|∞-topos]], effective epimorphisms are stable under arbitrary pullback.

**Right adjoints.** Since a pullback is a limit, any right adjoint takes pullback squares to pullback squares.

## Connections

**Fibers of schemes.** Given a map of schemes $X\to Z$ and a point $z\in Z$ with residue field $\kappa(z)$, pullback along $\operatorname{Spec}\kappa(z)\to Z$ gives the [[scheme-fiber|fiber]]
$$
X_z=X\times_Z\operatorname{Spec}\kappa(z).
$$
Further base change to an algebraic closure of the residue field gives a geometric fiber.

**Mapping animae.** A morphism in $\mathcal C$ is an object of the functor category $\operatorname{Fun}([1],\mathcal C)$. Evaluation at the two endpoints gives a pair of functors to $\mathcal C$. Pair the two evaluation functors, pass to [[core|cores]], and take the fiber of the resulting map over $(x,y)$ to obtain the mapping anima from $x$ to $y$.

![The fiber of evaluation at both endpoints over the pair of objects is the mapping anima.](#fig-5)
*The upper right corner is the anima of arrows and equivalences between them. The lower right corner is the anima of ordered pairs of objects.*

**Proper base change.** Let $X,S,S'$ be quasi-compact, quasi-separated schemes and let $f\colon X\to S$ be a [[proper-morphism|proper morphism]] of finite presentation. Pull back $f$ along any $g\colon S'\to S$ and consider the functors this square induces on [[stable-motivic-homotopy-category|stable motivic homotopy categories]].

![The proper map f from X to S pulls back along g from S′ to S. The left edge is f′ from X′ to S′ and the upper projection g′ goes from X′ to X.](#fig-6)
*Here $X'=X\times_S S'$. Commutativity of the square gives an equivalence $g'^*f^*\simeq f'^*g^*$ of pullback functors.*

Write $\varepsilon_f$ for the counit of $f^*\dashv f_*$. The equivalence above gives a composite
$$
f'^*g^*f_*\simeq g'^*f^*f_*
\xrightarrow{g'^*\varepsilon_f} g'^*.
$$
Under the adjunction $f'^*\dashv f'_*$, this composite corresponds to the [[base-change-operations|base change map]] $g^*f_*\to f'_*g'^*$.

The proper base change theorem says that this map is an equivalence. In the six-functor formalism, ordinary and exceptional pushforward agree for both $f$ and $f'$ since both are proper and of finite presentation. The middle equivalence below is base change for exceptional pushforward.
$$
g^*f_*\simeq g^*f_!\simeq f'_!g'^*\simeq f'_*g'^*.
$$

## Supplements

### Why can strict and homotopy pullbacks give different answers?

In the ordinary category of topological spaces, consider the map $\iota\colon *\to S^1$ picking out $1$ and the universal cover of the circle $p(t)=e^{2\pi i t}$. Sending the point to $0$ gives a commutative triangle.

![The universal cover sends zero to the basepoint one on the circle.](#fig-7)
*The map picking out $0$ is a homotopy equivalence compatible with the two maps to the circle.*

Although $\mathbb R$ is contractible, the strict fibers over $1$ are
$$
\iota^{-1}(1)=*,\qquad p^{-1}(1)=\mathbb Z.
$$
These spaces have different numbers of connected components. Even a homotopy equivalence compatible with the maps to the base can change the homotopy type of the strict pullback.

---

To compute the homotopy pullback of $X\xrightarrow{f}Z\xleftarrow{g}Y$ in spaces, factor the diagonal. Put $I=[0,1]$ and give the path space $Z^I$ the compact-open topology. The constant path map $c$ and evaluation $e=(e_0,e_1)$ at the endpoints give
$$
\Delta_Z\colon Z\xrightarrow[\sim]{c}Z^I\xrightarrow{e}Z\times Z.
$$

---

As $t$ runs from $1$ to $0$, the homotopy
$$
H_t(\gamma)(s)=\gamma(ts)
$$
deformation retracts the path space onto the constant paths. Thus $c$ is a homotopy equivalence.

Suppose the endpoints of a family of paths move by prescribed homotopies. Can we deform the whole family to follow them? The homotopy extension property for the cofibration $\{0,1\}\hookrightarrow I$ lets us do so. This is precisely the lifting property that makes $e$ a Hurewicz fibration. Thus the strict pullback of $e$ along $f\times g$ computes the homotopy pullback of the original diagram.

![The lower arrow sends two points to their images in Z. The right arrow sends a path in Z to its endpoints. The pullback at top left consists of the two points and a path between their images.](#fig-8)
*In the upper left corner, a path joins $f(x)$ to $g(y)$. When these images coincide, the constant path is one possible choice.*

A point in the upper left is a triple $(x,y,\gamma)$ satisfying
$$
\gamma(0)=f(x),\qquad\gamma(1)=g(y).
$$
Taking $f=g=\iota$ gives the loop space $\Omega_1 S^1$. Its contractible components are indexed by the winding number, in agreement with the strict fiber $\mathbb Z$ of the universal cover.

## Uses in the book

### GB2H

Let $F$ be a Nisnevich sheaf of animae on $\mathsf{Sm}_S$. In a Nisnevich square, write $W=U\times_X V$. The Brown–Gersten criterion gives
$$
F(X)\simeq F(U)\times_{F(W)}F(V).
$$
A section over $X$ thus amounts to sections $s_U$ over $U$ and $s_V$ over $V$ together with a homotopy $s_U|_W\simeq s_V|_W$.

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
\begin{tikzcd}[column sep=4.2em,row sep=2.7em]
X\times_Z Y\arrow[r,"fp_X"]\arrow[d,"{(p_X,p_Y)}"']\arrow[dr,phantom,"\lrcorner",very near start]& Z\arrow[d,"\Delta_Z"]\\
X\times Y\arrow[r,"f\times g"']& Z\times Z
\end{tikzcd}
```

```tikz fig-hausdorff
\begin{tikzcd}[column sep=3.5em,row sep=2.4em]
\varnothing\arrow[r]\arrow[d]\arrow[dr,phantom,"\lrcorner",very near start] &\mathbb Q\arrow[d,hook,"j"]\\
*\arrow[r,"\sqrt{2}"'] &\mathbb R
\end{tikzcd}
```

```tikz fig-mono
\begin{tikzcd}[column sep=3.8em,row sep=2.7em]
X'\arrow[r,"p"]\arrow[d,"\Delta_{f'}"']\arrow[dr,phantom,"\lrcorner",very near start]& X\arrow[d,"\Delta_f"]\\
X'\times_Y X'\arrow[r,"{p\times_g p}"'] &X\times_Z X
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
