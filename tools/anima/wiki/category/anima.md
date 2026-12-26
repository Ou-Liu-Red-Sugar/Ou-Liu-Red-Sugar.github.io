+++
order = 9
catalog_order = 8
related = ["static-anima", "loop-space", "static-object", "animation", "infinity-topos", "category", "core", "postnikov-tower"]
aliases = ["∞-群胚", "同伦型", "∞-groupoid", "homotopy type"]
keywords = ["无穷群胚", "基本 ∞-群胚", "路径生象", "animae", "fundamental ∞-groupoid", "path anima"]
glossary = ["I:anima", "II:anima"]
use_order = { GQX7 = 34 }
passages = [
  { url = "/notes/from-trace-to-thh/#trace-in-spans", order = 69 },
  { url = "/notes/synthetic-category-theory-and-type-theory/#path-objects", order = 80 },
]

[[references]]
author = "Animarium"
title = "Stable Homotopy Theory and Higher Algebra"
url = "https://animarium.org/stable-homotopy-higher-algebra/chapter/animae-as-spaces/index.html"
lang = "en"
locators = [{locator = "Chapter 2, Axiom L"}]

[[references]]
author = "Andrew Ranicki"
title = "Algebraic and Geometric Surgery"
url = "https://math.uchicago.edu/~shmuel/tom-readings/ranicki-intro#page=123"
lang = "en"
locators = [{locator = "Examples 5.81, 6.20"}]

[[references]]
author = "Matthew Ando, Andrew J. Blumberg, David Gepner, Michael J. Hopkins, Charles Rezk"
title = "An ∞-categorical approach to R-line bundles, R-module Thom spectra, and twisted R-homology"
url = "https://arxiv.org/pdf/1403.4325#page=13"
lang = "en"
locators = [{locator = "Theorem 2.24"}]
+++

# 生象

把圆周看成复平面中的单位圆。从 $1$ 出发，逆时针绕一圈回到 $1$，或是一直停在 $1$，得到两条起点和终点都相同的路径。若保持端点不动，就不能把第一条路连续地变成第二条。下面用环绕数来说明这一点。

把圆周看作**生象**，我们就保留了点、点之间的路径、路径之间保持端点不动的同伦，以及同伦之间保持边界不动的更高同伦。这样，两点之间有没有路、两条路能不能相互变形，就成了两个不同的问题。

虽然沿圆周走一圈所得的路径缩不掉，但走完这一圈再原路返回，往返的路径就可以缩成常值路径。只需把折返点沿原路逐渐移回起点。对任意路径都能这样做，所以把路径倒过来走，就给出了它在同伦意义下的逆。

## 定义

**生象**（anima）是所有态射都可逆的[[category|范畴]]，也称为 $\infty$-群胚或同伦型。小生象及其间的函子组成 $\mathsf{Cat}$ 的[[full-subcategory|满子范畴]]，记作 $\mathsf{An}$。

生象 $X$ 的对象称为**点**，从 $x$ 到 $y$ 的态射称为**路径**。这些路径及其间的高阶同伦组成路径生象 $\operatorname{Map}_X(x,y)$。当 $x=y$ 时，称它为[[loop-space|环路生象]]，记作 $\Omega_x X$。

## 例子

**集合与经典群胚.** 把集合看成只有恒等态射的范畴，就得到了静止生象。若允许对象之间还有别的同构，就得到经典群胚。此时每对对象之间的路径生象仍然静止，但点到自身的路径可以有许多条。例如，只有一个对象且自同构群为 $\mathbb Z$ 的群胚，其环路生象就是静止的 $\mathbb Z$。

**圆周.** 怎样辨别两条以 $1$ 为基点的环路能否连续地变成彼此？沿[[covering-space|万有覆叠]]
$$
p\colon\mathbb R\longrightarrow S^1,\qquad t\longmapsto e^{it}
$$
把环路提升到实直线上，指定提升从 $0$ 出发。

![圆周上标出的点 1 对应于螺旋线上依次标出的 0、2π、4π 等点。红色曲线从 0 通向 2π。](#fig-1)
*红色路径投影到圆周上，恰好逆时针绕一圈。*

环路的起点和终点都是 $1$，所以提升的终点落在 $p^{-1}(1)=2\pi\mathbb Z$ 中。若终点是 $2\pi n$，就称 $n$ 为环路的**环绕数**。固定基点，让环路连续变形时，提升的终点也连续地变化。这个终点只能在离散集里取值，因而保持不动。开头两条路的环绕数分别是 $1$ 和 $0$，所以它们不同伦。

反过来，环绕数相同的环路提升后有相同的端点。若提升为 $\gamma\colon[0,1]\to\mathbb R$，就可以用直线插值
$$
H(s,t)=(1-s)\gamma(t)+s\cdot 2\pi nt
$$
把它变成从 $0$ 到 $2\pi n$ 的直线路径。让 $\gamma$ 取遍所有这样的提升，上式就把整个提升空间收缩到同一条直线路径。因此，环绕数相同的所有环路组成[[contractibility|可缩]]生象，即等价于一点的生象。于是
$$
\Omega_1 S^1\simeq\mathbb Z.
$$

**圆周基点的拉回.** 把基点 $1\colon *\to S^1$ 沿自身拉回。拉回中的一点要指定使方块交换的同伦，恰好是以 $1$ 为基点的环路。若在经典范畴 $\mathrm h\mathsf{An}$ 中作同样的拉回，结果会怎样？

![两个方块的右边和下边都选定圆周基点 1。左图的拉回是整数集，右图的拉回是单点。](#fig-2)
*左图在 $\mathsf{An}$ 中作拉回，交换同伦在整数 $n$ 处给出环绕数为 $n$ 的环路。右图在 $\mathrm h\mathsf{An}$ 中作拉回。*

在同伦范畴里，从任意生象 $T$ 到两份 $*$ 各只有一个态射。它们到 $S^1$ 的复合相等，因而恰好给出一个锥，无须再选连接两个复合的同伦。所以右图的拉回是 $*$。可见函子 $\mathsf{An}\to\mathrm h\mathsf{An}$ 不保持这个拉回。

**单连通与可缩.** 圆周只有一个路径分支，环路却有无穷多个路径分支。如果一个连通生象的环路生象也连通，它就可缩了吗？

二阶 Eilenberg–Mac Lane 生象 $K=K(\mathbb Z,2)$ 就是反例。它的同伦群中只有第二阶非零，因而单连通。取两次环路，这个非零的同伦群就成了路径分支集。
$$
\pi_0K=*,\qquad\pi_0\Omega K=*,\qquad
\pi_0\Omega^2 K\cong\mathbb Z.
$$
事实上，$\Omega^2 K\simeq\mathbb Z$，而可缩生象无论取几次环路都可缩。

## 性质

**路径与拉回.** 两个点 $x,y\colon *\to X$ 的[[pullback-category|拉回]]给出从 $x$ 到 $y$ 的路径生象。因为到单点的映射已经确定，给出拉回中的一点，余下的选择就是使方块交换的同伦，即从 $x$ 到 $y$ 的路径。
$$
\operatorname{Map}_X(x,y)\simeq\{x\}\times_X\{y\}.
$$

**等价与单态射.** 映射 $f\colon X\to Y$ 是等价，当且仅当它在 $Y$ 每一点处的[[fiber|纤维]]都可缩。也可以检验它在路径分支和各阶同伦群上诱导的映射
$$
\begin{aligned}
\pi_0(X)&\longrightarrow\pi_0(Y),\\
\pi_n(X,x)&\longrightarrow\pi_n(Y,f(x))
\end{aligned}
$$
等价的条件是第一个映射为双射，且第二个映射对每个 $x\in X$ 和每个 $n\ge 1$ 都是同构。

若允许纤维为空，即每个纤维或为空或可缩，得到的就是单态射。这等价于 $f$ 在每对点之间都诱导路径生象的等价
$$
\operatorname{Map}_X(x,x')\xrightarrow{\sim}
\operatorname{Map}_Y(f(x),f(x')).
$$
此时 $f$ 把 $X$ 等同于 $Y$ 的若干路径分支之并。若 $\pi_0(f)$ 还是满射，就得到了等价。

**路径分支与截断.** 记 $\pi_0 X$ 为路径分支集。把集合看作[[static-anima|静止生象]]，得到全忠实函子 $\mathrm{disc}\colon\mathsf{Set}\hookrightarrow\mathsf{An}$。到离散集合的映射在每个路径分支上取同一个值，因此
$$
\pi_0\dashv\mathrm{disc}.
$$
只保留路径分支就是作 $0$-截断。一般的 $n$-截断 $\tau_{\le n}X$ 还保留直到第 $n$ 阶的同伦群。全体截断及其间的自然映射组成 [[postnikov-tower|Postnikov 塔]]，取极限就能恢复 $X$。
$$
X\xrightarrow{\sim}\lim_n\tau_{\le n}X.
$$

**自由余完备化.** 每个生象 $X$ 都是以自身为指标的常值图表 $*\colon X\to\mathsf{An}$ 的余极限。因而保持小余极限的函子 $F\colon\mathsf{An}\to\mathcal D$ 由 $F(*)$ 决定。反过来，当 $\mathcal D$ 有小余极限时，任取 $D\in\mathcal D$，就有这样的函子 $X\mapsto\operatorname{colim}_X D$。这正是预层范畴 $\mathsf{An}\simeq\operatorname{PSh}(*)$ 的泛性质
$$
\operatorname{Fun}^{\mathrm{colim}}(\mathsf{An},\mathcal D)
\xrightarrow[\ F\mapsto F(*)\ ]{\sim}\mathcal D.
$$

## 关联

**拓扑空间.** 给定拓扑空间 $T$，将它的奇异 $n$-单形组成的集合看成静止生象。所得单纯生象的[[geometric-realization-simplicial|几何实现]]称为 $T$ 的基本 $\infty$-群胚。
$$
\Pi_\infty T=
\operatorname{colim}_{[n]\in\mathbb{\Delta}^{\mathrm{op}}}
\operatorname{Sing}(T)_n.
$$
一维单形给出路径，二维单形给出沿两边走与沿第三边走之间的同伦。开头把圆周看作生象，用的就是这个构造。按 Grothendieck 的同伦假设，$\Pi_\infty$ 给出拓扑空间范畴关于弱同伦等价 $W$ 的[[category-localization|局部化]]
$$
\mathsf{Top}[W^{-1}]\simeq\mathsf{An}.
$$

**范畴.** 对包含函子 $\iota\colon\mathsf{An}\hookrightarrow\mathsf{Cat}$，有
$$
|-|\dashv\iota\dashv(-)^\simeq.
$$
左伴随把范畴中尚不可逆的态射都形式地逆掉，右伴随只保留已有的等价。因而 $\mathcal C$ 是生象当且仅当[[core|群胚核]]的包含 $\mathcal C^\simeq\to\mathcal C$ 是等价。即使 $\mathcal C$ 本身有不可逆的态射，两对象之间的映射仍组成生象。

**层.** 以几何态射为态射时，$\mathsf{An}$ 是[[infinity-topos|意象]]范畴的终对象。集合值层可以看作取值于静止生象的层。在 $S$ 上的光滑概形所成的 Nisnevich 景上取生象值层，再作 $\mathbb A^1$-局部化，得到[[motivic-space|母题空间]]范畴 $\mathsf H(S)$。

## 补充

### 单连通的底上，可逆对象族总能平凡化吗？

设 $A$ 是带基点的连通生象，$\mathcal C$ 是对称幺半范畴，单位对象为 $\mathbb 1$。考虑函子 $L\colon A\to\mathcal C$，在基点 $a$ 处选定等价 $L(a)\simeq\mathbb 1$。每个点都可以用路径连到 $a$，所以每个 $L(x)$ 都等价于 $\mathbb 1$。我们想知道，可以把这些等价选得彼此相容吗？

在群胚核 $\mathcal C^\simeq$ 中，所有[[invertible-object|可逆对象]]张成的满子范畴仍是生象，称为 **Picard 生象**，记作 $\operatorname{Pic}(\mathcal C)$。由于路径都映为等价，$L$ 给出带基点映射
$$
L\colon (A,a)\longrightarrow(\operatorname{Pic}(\mathcal C),\mathbb 1).
$$
将 $L$ 平凡化并延伸基点处选定的等价，就是在带基点映射生象中给出从 $L$ 到常值映射的路径。

---

**球面上的粘合.** 取 $A=S^2$，把基点选在赤道上。南北两个闭半球都可缩，所以基点处选定的平凡化在两个半球上都能延伸。沿赤道比较这两份平凡化，得到 $\mathbb 1$ 的自等价，随赤道上的点而变。两份平凡化在基点处相合，因此得到一条以恒等态射为基点的环路。

对交换环谱 $R$，取 $\mathcal C=\operatorname{Mod}_R$。单位对象 $R$ 的自等价组成可逆元生象 $\mathrm{GL}_1(R)$。

![将两个半球各缩到一点，沿赤道 S¹ 作推出，得到 S²。两点都选定可逆模 R，虚线 L 给出球面上的可逆模族。](#fig-3)
*左上方块是带基点生象中的推出。两条从 $S^1$ 出发的复合都恒取 $R$。它们之间保持基点的同伦给出粘合映射 $S^1\to\mathrm{GL}_1(R)$。*

能否在整个球面上平凡化，取决于这条环路能否在 $\mathrm{GL}_1(R)$ 中缩成一点。事实上，对带基点生象 $Z=\operatorname{Pic}(\operatorname{Mod}_R)$，用纬悬与环路的伴随就有
$$
\begin{aligned}
\operatorname{Map}_*(S^2,Z)
&\simeq\operatorname{Map}_*(S^1,\Omega_R Z)\\
&\simeq\Omega_1\mathrm{GL}_1(R).
\end{aligned}
$$
这里 $\Omega_R Z\simeq\mathrm{GL}_1(R)$，因为从 $R$ 到自身的路径就是 $R$ 的自等价。$\mathrm{GL}_1(R)$ 是 $\Omega^\infty R$ 中对应于可逆元的那些路径分支之并。沿加法平移把基点 $1$ 移到 $0$，便得
$$
\pi_0\operatorname{Map}_*(S^2,Z)
\cong\pi_1(\mathrm{GL}_1(R),1)\cong\pi_1(R).
$$
可见 $\pi_1(S^2)=0$ 只保证了球面上的环路都能收缩。这里要收缩的环路在另一个生象里。

---

**重言复线丛.** 取 $\mathbb{CP}^1\simeq S^2$ 上的重言子线丛 $V=\mathcal O(-1)$。对每根纤维作单点紧化得到二维球面，再取纬悬谱并移位 $[-2]$，就得到谱族 $L$
$$
L(x)=\bigl(\Sigma^\infty S^{V_x}\bigr)[-2].
$$
对每个 $x$，都有 $L(x)\simeq\mathbb S$。在基点处选定平凡化。$V$ 的过渡函数绕 $\mathrm U(1)$ 一周，方向取决于两张坐标图的次序。环绕数 $1$ 和 $-1$ 经[[j-homomorphism|稳定 J-同态]]映到同一个非零 Hopf 元
$$
\eta\in\pi_1(\mathbb S)\cong\mathbb Z/2\mathbb Z.
$$
因此 $L$ 无法平凡化。沿 $\mathbb S\to\mathrm H\mathbb Z$ 作纯量扩张后，粘合环路的类落在零群 $\pi_1(\mathrm H\mathbb Z)$ 中。此时可以把所得的模族平凡化，这就给出了一个整系数 [[topological-orientation|Thom 定向]]。

## 书中用法

### GQX7

从推出 $*\sqcup_{\{a,b\}}*$ 映入生象 $T$，先指定两端的像 $x,y\in T$。接着要分别为 $a,b$ 选一条从 $x$ 到 $y$ 的路径。沿一条去、另一条回，所得的环路未必可缩。

# anima

Start at $1$ on the unit circle in the complex plane. Go once counterclockwise and return to $1$, or stay at $1$ the whole time. These paths have the same endpoints, yet we cannot deform one into the other while keeping the endpoints fixed. Winding numbers will explain why.

The **anima** of the circle retains its points, paths between points, homotopies of paths relative to their endpoints, and higher homotopies relative to their boundaries. We can ask both whether a path joins two points and whether a homotopy joins two such paths.

A single turn around the circle cannot be contracted, but a turn followed by the reverse turn can. Move the turning point back along the path until it reaches the starting point. This works for every path, so traversing a path in reverse gives an inverse up to homotopy.

## Definition

An **anima**, also called an $\infty$-groupoid or a homotopy type, is a [[category|category]] in which every morphism is invertible. Small animae and functors between them form a [[full-subcategory|full subcategory]] $\mathsf{An}$ of $\mathsf{Cat}$.

The objects of an anima $X$ are called **points** and the morphisms from $x$ to $y$ are called **paths**. These paths and their higher homotopies form the path anima $\operatorname{Map}_X(x,y)$. For $x=y$ this is the [[loop-space|loop anima]] $\Omega_x X$.

## Examples

**Sets and ordinary groupoids.** A set regarded as a category with only identity morphisms gives a static anima. Allowing other isomorphisms gives an ordinary groupoid. Each path anima is still static, but a point may have many loops. For example, suppose the groupoid has one object with automorphism group $\mathbb Z$. The loop anima at this object is the discrete set $\mathbb Z$.

**The circle.** How can we tell whether two loops based at $1$ are homotopic through based loops? Lift each loop to the real line along the [[covering-space|universal cover]]
$$
p\colon\mathbb R\longrightarrow S^1,\qquad t\longmapsto e^{it},
$$
starting the lift at $0$.

![The point 1 on the circle lies below 0, 2π, 4π and the other marked lifts on the helix. The red path goes from 0 to 2π.](#fig-1)
*The red path projects to one counterclockwise turn around the circle.*

The loop ends at $1$, so its lift ends in $p^{-1}(1)=2\pi\mathbb Z$. If the endpoint is $2\pi n$, we call $n$ the **winding number**. During a based homotopy this endpoint varies continuously in a discrete set, so it stays fixed. The two loops we started with have winding numbers $1$ and $0$, hence are not homotopic.

Conversely, lifts of loops with the same winding number have the same endpoints. For a lift $\gamma\colon[0,1]\to\mathbb R$, linear interpolation
$$
H(s,t)=(1-s)\gamma(t)+s\cdot 2\pi nt
$$
deforms $\gamma$ to the straight path from $0$ to $2\pi n$. This contracts the entire space of such lifts to a single path. Thus the loops of each winding number form a [[contractibility|contractible]] anima, one equivalent to a point. It follows that
$$
\Omega_1 S^1\simeq\mathbb Z.
$$

**Pulling back the basepoint.** Pull $1\colon *\to S^1$ back along itself. A point of the pullback specifies a homotopy making the square commute, precisely a loop based at $1$. What if we take the same pullback in the ordinary category $\mathrm h\mathsf{An}$?

![Both squares have the basepoint 1 of the circle on the bottom and right edges. The pullback on the left is the set of integers, that on the right a point.](#fig-2)
*On the left, in $\mathsf{An}$, the commutativity homotopy assigns a loop of winding number $n$ to each integer $n$. The pullback on the right is taken in $\mathrm h\mathsf{An}$.*

In the homotopy category there is just one morphism from any anima $T$ to each copy of $*$. Their composites to $S^1$ agree. This gives exactly one cone, with no homotopy left to choose. Thus the pullback on the right is $*$. The functor $\mathsf{An}\to\mathrm h\mathsf{An}$ does not preserve this pullback.

**Simple connectivity and contractibility.** The circle has one path component, but its loop anima has infinitely many. If the loop anima of a connected anima is also connected, must the original anima be contractible?

The Eilenberg–Mac Lane anima $K=K(\mathbb Z,2)$ gives a counterexample. Its only nonzero homotopy group is in degree two, so it is simply connected. Looping twice recovers that group as the set of components.
$$
\pi_0K=*,\qquad\pi_0\Omega K=*,\qquad
\pi_0\Omega^2 K\cong\mathbb Z.
$$
In fact $\Omega^2 K\simeq\mathbb Z$, whereas all iterated loop animae of a contractible anima are contractible.

## Properties

**Paths and pullbacks.** The [[pullback-category|pullback]] of two points $x,y\colon *\to X$ is the anima of paths from $x$ to $y$. The maps to the two copies of the point are determined, so specifying a point in the pullback only requires a homotopy making the square commute, that is, a path from $x$ to $y$.
$$
\operatorname{Map}_X(x,y)\simeq\{x\}\times_X\{y\}.
$$

**Equivalences and monomorphisms.** A map $f\colon X\to Y$ is an equivalence if and only if its [[fiber|fiber]] over each point of $Y$ is contractible. Alternatively, consider the induced maps
$$
\begin{aligned}
\pi_0(X)&\longrightarrow\pi_0(Y),\\
\pi_n(X,x)&\longrightarrow\pi_n(Y,f(x))
\end{aligned}
$$
The criterion is that the first map be a bijection and the second an isomorphism for every $x\in X$ and every $n\ge 1$.

Allowing each fiber to be empty or contractible characterizes monomorphisms. Equivalently, $f$ induces an equivalence on path animae for every pair of points
$$
\operatorname{Map}_X(x,x')\xrightarrow{\sim}
\operatorname{Map}_Y(f(x),f(x')).
$$
In this case $f$ identifies $X$ with a union of components of $Y$. If $\pi_0(f)$ is also surjective, then $f$ is an equivalence.

**Components and truncations.** Write $\pi_0 X$ for the set of path components. Viewing sets as [[static-anima|static animae]] gives a fully faithful functor $\mathrm{disc}\colon\mathsf{Set}\hookrightarrow\mathsf{An}$. A map to a discrete set is constant on each component, so
$$
\pi_0\dashv\mathrm{disc}.
$$
Passing to the set of components is $0$-truncation. More generally, the $n$-truncation $\tau_{\le n}X$ retains homotopy groups through degree $n$. The truncations and the natural maps between them form the [[postnikov-tower|Postnikov tower]]. Its limit recovers $X$.
$$
X\xrightarrow{\sim}\lim_n\tau_{\le n}X.
$$

**Free cocompletion.** Every anima $X$ is the colimit of the constant diagram $*\colon X\to\mathsf{An}$ indexed by $X$ itself. Thus a functor $F\colon\mathsf{An}\to\mathcal D$ preserving small colimits is determined by $F(*)$. Conversely, if $\mathcal D$ has small colimits, each $D\in\mathcal D$ gives such a functor $X\mapsto\operatorname{colim}_X D$. This is the universal property of the presheaf category $\mathsf{An}\simeq\operatorname{PSh}(*)$,
$$
\operatorname{Fun}^{\mathrm{colim}}(\mathsf{An},\mathcal D)
\xrightarrow[\ F\mapsto F(*)\ ]{\sim}\mathcal D.
$$

## Connections

**Topological spaces.** View the set of singular $n$-simplices of a topological space $T$ as a static anima. The [[geometric-realization-simplicial|geometric realization]] of the resulting simplicial anima is the fundamental $\infty$-groupoid of $T$,
$$
\Pi_\infty T=
\operatorname{colim}_{[n]\in\mathbb{\Delta}^{\mathrm{op}}}
\operatorname{Sing}(T)_n.
$$
A $1$-simplex gives a path. A $2$-simplex gives a homotopy between following two edges and following the third. This is how we regarded the circle as an anima above. Grothendieck's homotopy hypothesis identifies $\Pi_\infty$ as the [[category-localization|localization]] of topological spaces at the weak homotopy equivalences $W$,
$$
\mathsf{Top}[W^{-1}]\simeq\mathsf{An}.
$$

**Categories.** The inclusion $\iota\colon\mathsf{An}\hookrightarrow\mathsf{Cat}$ has adjoints
$$
|-|\dashv\iota\dashv(-)^\simeq.
$$
The left adjoint formally inverts all morphisms. The right adjoint keeps only the existing equivalences. Thus $\mathcal C$ is an anima if and only if the inclusion of its [[core|core]] $\mathcal C^\simeq\to\mathcal C$ is an equivalence. Even in a category with noninvertible morphisms, the morphisms between two objects form an anima.

**Sheaves.** With geometric morphisms, $\mathsf{An}$ is the terminal [[infinity-topos|∞-topos]]. Set-valued sheaves can be regarded as sheaves of static animae. We obtain the category $\mathsf H(S)$ of [[motivic-space|motivic spaces]] by $\mathbb A^1$-localizing sheaves of animae on the Nisnevich site of smooth schemes over $S$.

## Supplements

### Does every family of invertible objects over a simply connected anima admit a trivialization?

Let $A$ be a connected pointed anima and $\mathcal C$ a symmetric monoidal category with unit $\mathbb 1$. Consider a functor $L\colon A\to\mathcal C$ with a chosen equivalence $L(a)\simeq\mathbb 1$ at the basepoint $a$. Each point $x$ can be joined to $a$ by a path, so each $L(x)$ is equivalent to $\mathbb 1$. Can we choose these equivalences coherently?

The [[invertible-object|invertible objects]] span a full subanima of the core $\mathcal C^\simeq$ called the **Picard anima** $\operatorname{Pic}(\mathcal C)$. Since $L$ carries paths to equivalences, it gives a pointed map
$$
L\colon(A,a)\longrightarrow(\operatorname{Pic}(\mathcal C),\mathbb 1).
$$
A trivialization extending our choice at the basepoint is a path from $L$ to the constant map in the pointed mapping anima.

---

**Gluing over the sphere.** Take $A=S^2$ with basepoint on the equator. Both closed hemispheres are contractible, so the chosen trivialization at the basepoint extends over each hemisphere. Comparing the two trivializations along the equator gives a self-equivalence of $\mathbb 1$ varying over the equator. The trivializations agree at the basepoint, so we get a loop based at the identity.

For a commutative ring spectrum $R$, take $\mathcal C=\operatorname{Mod}_R$. The self-equivalences of the unit $R$ form the anima of units $\mathrm{GL}_1(R)$.

![Replacing the two contractible hemispheres by points gives the pushout S² along the equator S¹. Each point selects the module R. The dashed arrow L is the resulting family.](#fig-3)
*The upper left square is a pushout of pointed animae. Both composites from $S^1$ are constant at $R$. A pointed homotopy between them gives the family of self-equivalences $S^1\to\mathrm{GL}_1(R)$ used for gluing.*

The family is trivializable precisely when this loop contracts in $\mathrm{GL}_1(R)$. Indeed, for the pointed anima $Z=\operatorname{Pic}(\operatorname{Mod}_R)$ the suspension–loop adjunction gives
$$
\begin{aligned}
\operatorname{Map}_*(S^2,Z)
&\simeq\operatorname{Map}_*(S^1,\Omega_R Z)\\
&\simeq\Omega_1\mathrm{GL}_1(R).
\end{aligned}
$$
Here $\Omega_R Z\simeq\mathrm{GL}_1(R)$ because paths from $R$ to itself are self-equivalences of $R$. The units form a union of components of $\Omega^\infty R$. Additive translation in $\Omega^\infty R$ takes the basepoint $1$ to $0$, giving
$$
\pi_0\operatorname{Map}_*(S^2,Z)
\cong\pi_1(\mathrm{GL}_1(R),1)\cong\pi_1(R).
$$
The vanishing of $\pi_1(S^2)$ tells us that loops on the sphere contract. The loop we need to contract lives in a different anima.

---

**The tautological complex line bundle.** Take the tautological subbundle $V=\mathcal O(-1)$ over $\mathbb{CP}^1\simeq S^2$. The one-point compactification of each fiber is a $2$-sphere. Taking suspension spectra and shifting by $[-2]$ gives a family $L$ of spectra,
$$
L(x)=\bigl(\Sigma^\infty S^{V_x}\bigr)[-2].
$$
Each fiber $L(x)$ is equivalent to the sphere spectrum. Choose a trivialization at the basepoint. The transition function winds once around $\mathrm U(1)$, with sign depending on the order of the charts. The [[j-homomorphism|stable J-homomorphism]] sends both winding numbers $1$ and $-1$ to the same nonzero Hopf element
$$
\eta\in\pi_1(\mathbb S)\cong\mathbb Z/2\mathbb Z.
$$
Thus $L$ cannot be trivialized. After extension of scalars along $\mathbb S\to\mathrm H\mathbb Z$, the clutching class lands in the zero group $\pi_1(\mathrm H\mathbb Z)$. A trivialization of the resulting module family now exists and gives an integral [[topological-orientation|Thom orientation]].

## Uses in the book

### GQX7

To map the pushout $*\sqcup_{\{a,b\}}*$ into an anima $T$, first specify the two images $x,y\in T$. Next choose a path from $x$ to $y$ for each of $a,b$. The loop formed by following one path out and the other back need not be contractible.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[x=1cm,y=1cm,>=Latex]
  \filldraw[fill=teal!8, draw=teal!65!black, thick] (0,0) ellipse [x radius=1.65, y radius=0.45];
  \draw[-{Latex[length=1.8mm,width=1.3mm]}, teal!65!black, thick] ({1.65*cos(-42)},{0.45*sin(-42)}) arc [start angle=-42, end angle=32, x radius=1.65, y radius=0.45];
  \node[font=\small] at (-2.05,0) {$S^1$};
  \node[font=\small] at (-2.05,2.25) {$\mathbb{R}$};
  \draw[-{Latex[length=1.8mm,width=1.3mm]}, thick] (-2.05,1.95) -- (-2.05,0.35) node[midway,left=2pt,font=\small] {$p$};
  \draw[teal!65!black!45, densely dashed, thick, domain=0:0.5, samples=32] plot ({1.65*cos(360*\x)}, {1.05 + 1.05*\x + 0.32*sin(360*\x)});
  \draw[teal!65!black!45, densely dashed, thick, domain=1.0:1.5, samples=32] plot ({1.65*cos(360*\x)}, {1.05 + 1.05*\x + 0.32*sin(360*\x)});
  \draw[teal!65!black!45, densely dashed, thick, domain=2.0:2.22, samples=18] plot ({1.65*cos(360*\x)}, {1.05 + 1.05*\x + 0.32*sin(360*\x)});
  \draw[teal!65!black, thick, domain=-0.28:0, samples=22] plot ({1.65*cos(360*\x)}, {1.05 + 1.05*\x + 0.32*sin(360*\x)});
  \draw[red!62!black!70, densely dashed, very thick, domain=0:0.5, samples=32] plot ({1.65*cos(360*\x)}, {1.05 + 1.05*\x + 0.32*sin(360*\x)});
  \draw[-{Latex[length=1.9mm,width=1.4mm]}, red!62!black, very thick, domain=0.5:0.992, samples=36] plot ({1.65*cos(360*\x)}, {1.05 + 1.05*\x + 0.32*sin(360*\x)});
  \draw[teal!65!black, thick, domain=1.5:2.0, samples=32] plot ({1.65*cos(360*\x)}, {1.05 + 1.05*\x + 0.32*sin(360*\x)});
  \draw[densely dotted, black!55, line width=0.7pt] (1.65,0.06) -- (1.65,3.45);
  \fill[red!62!black] (1.65,0) circle [radius=1.9pt] node[right=3pt,font=\small,text=red!62!black] {$1$};
  \fill[red!62!black] (1.65,1.05) circle [radius=1.9pt] node[right=3pt,font=\small,text=red!62!black] {$0$};
  \fill[red!62!black] (1.65,2.10) circle [radius=1.9pt] node[right=3pt,font=\small,text=red!62!black] {$2\pi$};
  \fill[teal!65!black] (1.65,3.15) circle [radius=1.8pt] node[right=3pt,font=\small,text=teal!65!black] {$4\pi$};
  \node[anchor=west, font=\small] at (2.45,2.30) {$\text{离散纤维}$};
  \node[anchor=west, font=\small] at (2.45,1.88) {$p^{-1}(1)=2\pi\mathbb{Z}$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[x=1cm,y=1cm,>=Latex]
  \filldraw[fill=teal!8, draw=teal!65!black, thick] (0,0) ellipse [x radius=1.65, y radius=0.45];
  \draw[-{Latex[length=1.8mm,width=1.3mm]}, teal!65!black, thick] ({1.65*cos(-42)},{0.45*sin(-42)}) arc [start angle=-42, end angle=32, x radius=1.65, y radius=0.45];
  \node[font=\small] at (-2.05,0) {$S^1$};
  \node[font=\small] at (-2.05,2.25) {$\mathbb{R}$};
  \draw[-{Latex[length=1.8mm,width=1.3mm]}, thick] (-2.05,1.95) -- (-2.05,0.35) node[midway,left=2pt,font=\small] {$p$};
  \draw[teal!65!black!45, densely dashed, thick, domain=0:0.5, samples=32] plot ({1.65*cos(360*\x)}, {1.05 + 1.05*\x + 0.32*sin(360*\x)});
  \draw[teal!65!black!45, densely dashed, thick, domain=1.0:1.5, samples=32] plot ({1.65*cos(360*\x)}, {1.05 + 1.05*\x + 0.32*sin(360*\x)});
  \draw[teal!65!black!45, densely dashed, thick, domain=2.0:2.22, samples=18] plot ({1.65*cos(360*\x)}, {1.05 + 1.05*\x + 0.32*sin(360*\x)});
  \draw[teal!65!black, thick, domain=-0.28:0, samples=22] plot ({1.65*cos(360*\x)}, {1.05 + 1.05*\x + 0.32*sin(360*\x)});
  \draw[red!62!black!70, densely dashed, very thick, domain=0:0.5, samples=32] plot ({1.65*cos(360*\x)}, {1.05 + 1.05*\x + 0.32*sin(360*\x)});
  \draw[-{Latex[length=1.9mm,width=1.4mm]}, red!62!black, very thick, domain=0.5:0.992, samples=36] plot ({1.65*cos(360*\x)}, {1.05 + 1.05*\x + 0.32*sin(360*\x)});
  \draw[teal!65!black, thick, domain=1.5:2.0, samples=32] plot ({1.65*cos(360*\x)}, {1.05 + 1.05*\x + 0.32*sin(360*\x)});
  \draw[densely dotted, black!55, line width=0.7pt] (1.65,0.06) -- (1.65,3.45);
  \fill[red!62!black] (1.65,0) circle [radius=1.9pt] node[right=3pt,font=\small,text=red!62!black] {$1$};
  \fill[red!62!black] (1.65,1.05) circle [radius=1.9pt] node[right=3pt,font=\small,text=red!62!black] {$0$};
  \fill[red!62!black] (1.65,2.10) circle [radius=1.9pt] node[right=3pt,font=\small,text=red!62!black] {$2\pi$};
  \fill[teal!65!black] (1.65,3.15) circle [radius=1.8pt] node[right=3pt,font=\small,text=teal!65!black] {$4\pi$};
  \node[anchor=west, font=\small] at (2.45,2.30) {$\text{Discrete fiber}$};
  \node[anchor=west, font=\small] at (2.45,1.88) {$p^{-1}(1)=2\pi\mathbb{Z}$};
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzcd}[column sep=2.8em,row sep=2.4em]
\mathbb Z \arrow[r,"!"] \arrow[d,"!"'] \arrow[dr,phantom,"\lrcorner",very near start] & * \arrow[d,"1"] & * \arrow[r,"\mathrm{id}"] \arrow[d,"\mathrm{id}"'] \arrow[dr,phantom,"\lrcorner",very near start] & * \arrow[d,"1"]\\
* \arrow[r,"1"'] & S^1 & * \arrow[r,"1"'] & S^1
\end{tikzcd}
```

```tikz fig-3
\begin{tikzcd}[column sep=2.8em, row sep=2.2em]
S^1 \arrow[r,"!"] \arrow[d,"!"'] & * \arrow[d,"i_N"] \arrow[ddr, bend left=18, "{\mathbb{1} = R}"] & \\
* \arrow[r,"i_S"'] \arrow[drr, bend right=18, "{\mathbb{1} = R}"'] & S^2 \arrow[ul, phantom, "\ulcorner", very near start] \arrow[dr, dashed, "L" description] & \\
& & \operatorname{Pic}(\operatorname{Mod}_R)
\end{tikzcd}
```
