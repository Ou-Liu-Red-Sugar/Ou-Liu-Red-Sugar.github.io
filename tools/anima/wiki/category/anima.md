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
url = "https://math.uchicago.edu/~shmuel/tom-readings/ranicki-intro"
lang = "en"
locators = [{locator = "Example 5.81", page = 112}, {locator = "Example 6.20", page = 123}]

[[references]]
author = "Matthew Ando, Andrew J. Blumberg, David Gepner, Michael J. Hopkins, Charles Rezk"
title = "An ∞-categorical approach to R-line bundles, R-module Thom spectra, and twisted R-homology"
url = "https://arxiv.org/pdf/1403.4325"
lang = "en"
locators = [{locator = "Theorem 2.24", page = 13}]
+++

# 生象

我们用**生象**描述拓扑空间的同伦型。把空间看作生象时，我们保留其中的点、点之间的路径、路径之间保持端点不动的同伦，以及同伦之间保持边界不动的更高同伦。把两条首尾相接的路径拼起来，就得到它们的复合。

例如，从单位圆周上的 $1$ 出发，逆时针走一圈，得到环路 $\alpha$。这条环路和始终停在 $1$ 的常值环路有相同的起点和终点，环绕数却分别是 $1$ 和 $0$。若保持基点不动，就不能把 $\alpha$ 收缩成常值环路。

不过，走完这一圈再沿原路返回，所得的环路就可以收缩到 $1$。让折返点沿原路逐渐退回起点，往返所经过的那段弧就越来越短，最后只剩常值环路。对任意路径，无论从哪一端出发，先走到另一端再原路返回，所得的环路都可以这样收缩。因此，反向路径给出了原路径在同伦意义下的逆。

## 定义

**生象**（anima）是所有态射都可逆的[[category|范畴]]，也称为 $\infty$-群胚或同伦型。这里的可逆指有同伦逆。小生象及其间的函子组成 $\mathsf{Cat}$ 的[[full-subcategory|满子范畴]]，记作 $\mathsf{An}$。

生象 $X$ 的对象称为**点**，从 $x$ 到 $y$ 的态射称为**路径**。这些路径及其间的高阶同伦组成路径生象 $\operatorname{Map}_X(x,y)$。当 $x=y$ 时，称它为[[loop-space|环路生象]]，记作 $\Omega_x X$。

## 例子

**集合与经典群胚.** 把集合看成只有恒等态射的范畴，就得到了静止生象。一般地，若生象的每个路径分支都可缩，就称这个生象为[[static-anima|静止生象]]。以闭区间 $[0,1]$ 为例。让 $t$ 从 $0$ 变到 $1$，映射 $x\mapsto(1-t)x$ 就把整个区间连续地收缩到左端点。因此，闭区间给出的生象与单点集等价。

在经典群胚中，任意两点之间的路径生象都是静止的，但从一点到自身可以有许多条不同的路径。例如，只有一个对象、自同构群为整数加法群的群胚记作 $\mathrm B\mathbb Z$。在这个群胚里，环路就是整数，复合就是整数相加。

**圆周.** 圆周上每一点都能沿路径连到 $1$，因此 $1$ 张成的满子范畴与整个圆周生象等价。其中只有一个对象，但仍保留了以 $1$ 为基点的所有环路及其间的高阶同伦。这个满子范畴能否用 $\mathrm B\mathbb Z$ 描述？我们先看这些环路与整数有什么关系。

沿[[covering-space|万有覆叠]]
$$
p\colon\mathbb R\longrightarrow S^1,\qquad t\longmapsto e^{it}
$$
把每条以 $1$ 为基点的环路提升到实直线上，指定提升从 $0$ 出发。

![圆周上标出的点 1 对应于螺旋线上依次标出的 0、2π、4π 等点。红色曲线从 0 通向 2π。](#fig-1)
*红色路径投影到圆周上，恰好逆时针绕一圈。*

环路的终点是 $1$，所以提升的终点落在 $p^{-1}(1)=2\pi\mathbb Z$ 中。若终点是 $2\pi n$，就称 $n$ 为这条环路的**环绕数**。让环路连续变形，并保持基点不动，提升也会随之连续变化。提升的终点只能在离散集 $2\pi\mathbb Z$ 中取值，因而始终不动。开头的环路 $\alpha$ 和常值环路的环绕数分别是 $1$ 和 $0$，所以它们不同伦。

反过来，环绕数同为 $n$ 的环路提升后都有相同的起点 $0$ 和终点 $2\pi n$。对每条这样的提升 $\gamma\colon[0,1]\to\mathbb R$ 作直线插值
$$
H(s,t)=(1-s)\gamma(t)+s\cdot 2\pi nt.
$$
当 $s$ 从 $0$ 变到 $1$ 时，$\gamma$ 的两个端点保持不动，整条路径逐渐变成从 $0$ 到 $2\pi n$ 的直线路径。沿 $p$ 投回圆周，就把环绕数为 $n$ 的所有环路同时收缩到同一条环路 $t\mapsto e^{2\pi int}$。因此，环绕数给出等价
$$
\Omega_1 S^1\xrightarrow{\sim}\mathbb Z.
$$
拼接两条环路时，若第一条的环绕数为 $m$，它的提升就终止于 $2\pi m$。把第二条环路从 $0$ 出发的提升平移 $2\pi m$，就能接在第一段后面。两段的位移相加，环绕数也就相加。这样，$1$ 张成的满子范畴正好可以用 $\mathrm B\mathbb Z$ 描述，从而 $S^1\simeq\mathrm B\mathbb Z$。

**路径与拉回.** 现在允许路径的两个端点不同。给定生象 $X$ 中的两点 $x,y\colon *\to X$，从 $x$ 到 $y$ 的路径生象就是这两点的[[pullback-category|拉回]]
$$
\operatorname{Map}_X(x,y)\simeq\{x\}\times_X\{y\}.
$$

![左侧和上侧都映到单点，另两侧分别选定 x 和 y。方块中的同伦在每一点给出从 x 到 y 的路径。](#fig-path)
*从拉回映到两份 $*$ 的映射已经确定。方块中的同伦在拉回的每一点给出一条从 $x$ 到 $y$ 的路径 $\gamma$。*

取 $X=S^1$，令 $x=y=1$，左上角就是刚才算出的环路生象。若在同伦范畴 $\mathrm h\mathsf{An}$ 中作同样的拉回，结果会怎样？

![两个方块的右边和下边都选定圆周基点 1。左图的拉回是整数集，右图的拉回是单点。](#fig-2)
*左图在 $\mathsf{An}$ 中作拉回，交换同伦在整数 $n$ 处给出环绕数为 $n$ 的环路。右图在 $\mathrm h\mathsf{An}$ 中作拉回。*

在同伦范畴里，从任意生象 $T$ 到每一份 $*$ 都恰有一个态射。它们与 $1\colon *\to S^1$ 的复合相等，无须再选连接这两个复合的同伦。因此，以 $T$ 为顶点的锥恰有一个，右图的拉回就是 $*$。可见投影 $\mathsf{An}\to\mathrm h\mathsf{An}$ 不保持这个拉回。

**单连通与可缩.** 圆周虽然连通，以 $1$ 为基点的环路生象却有无穷多个分支，所以圆周不可缩。若连通生象的环路生象也连通，原来的生象是否就可缩了？

二阶 Eilenberg–Mac Lane 生象 $K=K(\mathbb Z,2)$ 就是反例。它连通，只有第二阶同伦群非零，因而单连通。取两次环路后，从路径分支集就能看出这个非零的同伦群。
$$
\pi_0K=*,\qquad\pi_0\Omega K=*,\qquad
\pi_0\Omega^2 K\cong\mathbb Z.
$$
事实上，$\Omega^2 K\simeq\mathbb Z$，而可缩生象无论取几次环路都可缩。

## 性质

**等价与单态射.** 映射 $f\colon X\to Y$ 是等价，当且仅当它在 $Y$ 的每一点处的[[fiber|纤维]]都可缩。也可以考察 $f$ 在路径分支集和各阶同伦群上诱导的映射
$$
\begin{aligned}
\pi_0(X)&\longrightarrow\pi_0(Y),\\
\pi_n(X,x)&\longrightarrow\pi_n(Y,f(x)).
\end{aligned}
$$
$f$ 是等价当且仅当第一个映射是双射，且第二个映射对每个 $x\in X$ 和每个 $n\ge 1$ 都是同构。

若 $f$ 的每个纤维都为空或可缩，就称 $f$ 为单态射。等价地，对 $X$ 中任意两点 $x,x'$，$f$ 都诱导路径生象之间的等价
$$
\operatorname{Map}_X(x,x')\xrightarrow{\sim}
\operatorname{Map}_Y(f(x),f(x')).
$$
此时 $f$ 把 $X$ 等同于 $Y$ 的若干路径分支之并。若 $\pi_0(f)$ 还是满射，$f$ 就是等价。

**路径分支与截断.** 记 $\pi_0 X$ 为路径分支集。把集合看作静止生象，得到全忠实函子 $\mathrm{disc}\colon\mathsf{Set}\hookrightarrow\mathsf{An}$。从 $X$ 映到集合 $S$，只需给每个路径分支指定 $S$ 中的一个元素。因此有伴随
$$
\pi_0\dashv\mathrm{disc}.
$$
只保留路径分支就是作 $0$-截断。一般的 $n$-截断 $\tau_{\le n}X$ 还保留直到第 $n$ 阶的同伦群。全体截断及其间的自然映射组成 [[postnikov-tower|Postnikov 塔]]，取极限就能恢复 $X$。
$$
X\xrightarrow{\sim}\lim_n\tau_{\le n}X.
$$

**自由余完备化.** 怎样用点构造小生象 $X$？把 $X$ 本身看作指标范畴，考虑恒取单点 $*$ 的图表。要从它的余极限映到生象 $Y$，就得给 $X$ 的每一点指定 $Y$ 中的点，给每条路径指定相应的路径，还要给出各阶相容同伦。这恰好给出了从 $X$ 到 $Y$ 的映射，即
$$
\begin{aligned}
\operatorname{Map}\left(\operatorname{colim}_X *,Y\right)
&\simeq \lim_{X^{\mathrm{op}}}Y\\
&\simeq \operatorname{Map}(X,Y).
\end{aligned}
$$

因此这个余极限就是 $X$。若函子 $F\colon\mathsf{An}\to\mathcal D$ 保持小余极限，它在 $X$ 处的值便由 $F(*)$ 决定。
$$
F(X)\simeq F\left(\operatorname{colim}_{X}*\right)
\simeq\operatorname{colim}_{X}F(*).
$$
反过来，当 $\mathcal D$ 有小余极限时，每个对象 $D\in\mathcal D$ 都给出这样的函子 $X\mapsto\operatorname{colim}_X D$。这正是预层范畴 $\mathsf{An}\simeq\operatorname{PSh}(*)$ 的泛性质
$$
\operatorname{Fun}^{\mathrm{colim}}(\mathsf{An},\mathcal D)
\xrightarrow[\ F\mapsto F(*)\ ]{\sim}\mathcal D.
$$

## 关联

**拓扑空间.** 给定拓扑空间 $T$，把每一维的奇异单形集 $\operatorname{Sing}(T)_n$ 看作静止生象。所得单纯生象的[[geometric-realization-simplicial|几何实现]]称为 $T$ 的基本 $\infty$-群胚。这里的余极限取在 $\mathsf{An}$ 中。
$$
\Pi_\infty T=
\operatorname{colim}_{[n]\in\mathbb{\Delta}^{\mathrm{op}}}
\operatorname{Sing}(T)_n.
$$
一维单形给出路径。沿二维单形的边界从顶点 $0$ 走到顶点 $2$，可以经过顶点 $1$，也可以沿第三条边直接走。这个二维单形给出了两条路径之间的同伦。开头把圆周看作生象，用的就是这个构造。

设 $W$ 是所有弱同伦等价组成的类，在无穷范畴的意义下将拓扑空间范畴关于 $W$ 作[[category-localization|局部化]]。按 Grothendieck 的同伦假设，$\Pi_\infty$ 诱导等价
$$
\mathsf{Top}[W^{-1}]\simeq\mathsf{An}.
$$

**范畴.** 对包含函子 $\iota\colon\mathsf{An}\hookrightarrow\mathsf{Cat}$，有
$$
|-|\dashv\iota\dashv(-)^\simeq.
$$
左伴随形式地将范畴 $\mathcal C$ 的所有态射变为可逆态射。右伴随取[[core|群胚核]]，保留全部对象，态射只保留等价。因此，$\mathcal C$ 是生象当且仅当包含函子 $\mathcal C^\simeq\to\mathcal C$ 是等价。即使 $\mathcal C$ 中有不可逆的态射，两对象之间的态射仍组成生象。

**层.** 在以几何态射为态射的[[infinity-topos|意象]]范畴中，$\mathsf{An}$ 是终对象。集合值层可以看作取值于静止生象的层。在 $S$ 上的光滑概形组成的 Nisnevich 景上取生象值层，再作 $\mathbb A^1$-局部化，得到[[motivic-space|母题空间]]范畴 $\mathsf H(S)$。

## 补充

### 在单连通生象上，逐点等价于单位对象的族总能平凡化吗？

设 $A$ 是带基点 $a$ 的连通生象，$\mathcal C$ 是对称幺半范畴，单位对象为 $\mathbb 1$。考虑函子 $L\colon A\to\mathcal C$，在基点处选定等价 $L(a)\simeq\mathbb 1$。由于每个点 $x$ 都能沿路径连到 $a$，每个 $L(x)$ 都等价于 $\mathbb 1$。能否把基点处的选择延伸到整个 $A$ 上，使这些等价彼此相容？

在群胚核 $\mathcal C^\simeq$ 中，所有[[invertible-object|可逆对象]]张成的满子范畴仍是生象，称为 **Picard 生象**，记作 $\operatorname{Pic}(\mathcal C)$。由于路径都映为等价，$L$ 给出带基点映射
$$
L\colon (A,a)\longrightarrow(\operatorname{Pic}(\mathcal C),\mathbb 1).
$$
记恒取 $\mathbb 1$ 的映射为 $c$。把 $L$ 平凡化，并在基点处保留选定的等价，就相当于在带基点映射生象中给出一条从 $L$ 到 $c$ 的路径。

---

**球面上的粘合.** 取 $A=S^2$，把基点选在赤道上。南北两个闭半球都可缩，所以基点处选定的平凡化可以分别延伸到两个半球上。在赤道的每一点比较这两份平凡化，就得到 $\mathbb 1$ 的一个自等价。沿赤道走一圈，这些自等价组成一条环路。两份平凡化在基点处相合，所以这条环路以恒等态射为基点。

对交换环谱 $R$，取 $\mathcal C=\operatorname{Mod}_R$。单位对象 $R$ 的自等价组成可逆元生象 $\mathrm{GL}_1(R)$。

![将两个半球各缩到一点，沿赤道 S¹ 作推出，得到 S²。两点都选定可逆模 R，虚线 L 给出球面上的可逆模族。](#fig-3)
*左上方块是带基点生象中的推出。$i_N,i_S$ 分别来自北半球和南半球，都保持基点。两条从 $S^1$ 出发的复合都恒取 $R$。它们之间保持基点的同伦给出粘合映射 $S^1\to\mathrm{GL}_1(R)$。*

这个族在整个球面上能平凡化，当且仅当粘合环路能在 $\mathrm{GL}_1(R)$ 中收缩到恒等态射。事实上，记 $Z=\operatorname{Pic}(\operatorname{Mod}_R)$，取 $R$ 为基点。由纬悬与环路的伴随可得
$$
\begin{aligned}
\operatorname{Map}_*(S^2,Z)
&\simeq\operatorname{Map}_*(S^1,\Omega_R Z)\\
&\simeq\Omega_1\mathrm{GL}_1(R).
\end{aligned}
$$
这里 $\Omega_R Z\simeq\mathrm{GL}_1(R)$，因为 $Z$ 中从 $R$ 到自身的路径就是 $R$ 的自等价。可逆元生象 $\mathrm{GL}_1(R)$ 是 $\Omega^\infty R$ 中对应于可逆元的路径分支之并，所以包含 $1$ 的路径分支在两个生象中相同。在 $\Omega^\infty R$ 中按加法平移，把基点 $1$ 移到 $0$，就得到
$$
\pi_0\operatorname{Map}_*(S^2,Z)
\cong\pi_1(\mathrm{GL}_1(R),1)\cong\pi_1(R).
$$
球面单连通，只说明球面上的环路都能收缩。平凡化要求收缩的是 $\mathrm{GL}_1(R)$ 中的粘合环路。

---

**重言复线丛.** 把复射影直线 $\mathbb{CP}^1\simeq S^2$ 看作 $\mathbb C^2$ 中过原点的复直线组成的拓扑空间。重言复线丛 $V=\mathcal O(-1)$ 是平凡丛 $\mathbb{CP}^1\times\mathbb C^2$ 的子线丛。点 $x$ 代表哪条复直线，纤维 $V_x$ 就是那条直线。把 $V_x$ 看作实平面，作单点紧化得到二维球面 $S^{V_x}$。逐点取纬悬谱并移位 $[-2]$，得到谱族
$$
L(x)=\bigl(\Sigma^\infty S^{V_x}\bigr)[-2].
$$
每个 $L(x)$ 都等价于球谱 $\mathbb S$。取赤道上的 $z=1$ 为基点。沿赤道比较两张坐标图给出的平凡化，过渡函数为 $z\mapsto z$ 或 $z\mapsto z^{-1}$，视两张图的次序而定。两份平凡化在基点处相合。

把复直线看作定向实平面，过渡函数便取值于 $\mathrm U(1)=\mathrm{SO}(2)$。对这族旋转逐一作单点紧化、取纬悬谱并移位，就得到 $L$ 的粘合环路。它的同伦类由[[j-homomorphism|稳定 J-同态]]给出。
$$
\begin{aligned}
\pi_1\mathrm{SO}(2)&\longrightarrow\pi_1\mathrm{SO}
\xrightarrow{J}\pi_1(\mathbb S),\\
\mathbb Z&\longrightarrow\mathbb Z/2\mathbb Z
\xrightarrow{\sim}\mathbb Z/2\mathbb Z.
\end{aligned}
$$
第一个同态是模 $2$ 约化。因而环绕数 $1$ 和 $-1$ 都给出非零的 Hopf 元 $\eta$，这个谱族不能平凡化。

沿 $\mathbb S\to\mathrm H\mathbb Z$ 作纯量扩张后，粘合环路的类落在零群 $\pi_1(\mathrm H\mathbb Z)$ 中。此时可以把所得的模族平凡化，选定这样的平凡化便给出整系数 [[topological-orientation|Thom 定向]]。

## 书中用法

### GQX7

要从推出 $*\sqcup_{\{a,b\}}*$ 映到生象 $T$，先指定两个单点的像 $x,y\in T$，再分别为 $a,b$ 选一条从 $x$ 到 $y$ 的路径。沿一条去、另一条回，所得的环路未必可缩。

# anima

An **anima** describes the homotopy type of a topological space. It retains the points of the space, paths between them, homotopies of paths relative to their endpoints, and higher homotopies relative to their boundaries. Paths compose by concatenation.

Start at $1$ on the unit circle and go once counterclockwise to obtain a loop $\alpha$. This loop and the constant loop at $1$ have the same endpoints, but their winding numbers are $1$ and $0$, respectively. Thus $\alpha$ cannot be contracted to the constant loop while keeping the basepoint fixed.

Now follow $\alpha$ and retrace it. This time the loop does contract. As the turning point moves back along $\alpha$ toward $1$, the arc we traverse in both directions gets shorter until only the constant loop remains. The same construction works for any path, starting at either end. Reversing a path therefore gives an inverse up to homotopy.

## Definition

An **anima**, also called an $\infty$-groupoid or a homotopy type, is a [[category|category]] in which every morphism admits an inverse up to homotopy. Small animae and functors between them form a [[full-subcategory|full subcategory]] $\mathsf{An}$ of $\mathsf{Cat}$.

The objects of an anima $X$ are called **points** and the morphisms from $x$ to $y$ are called **paths**. These paths and their higher homotopies form the path anima $\operatorname{Map}_X(x,y)$. For $x=y$ this is the [[loop-space|loop anima]] $\Omega_x X$.

## Examples

**Sets and ordinary groupoids.** A set regarded as a category with only identity morphisms is a [[static-anima|static anima]]. In general, an anima is static if each of its path components is contractible. For example, as $t$ runs from $0$ to $1$, the maps $x\mapsto(1-t)x$ contract the closed interval $[0,1]$ to its left endpoint. The anima of the interval is therefore equivalent to a point.

In an ordinary groupoid, each path anima is static, but a point may have many distinct loops. For example, let $\mathrm B\mathbb Z$ be the groupoid with one object and the additive group of integers as its automorphism group. Its loops are integers and composition is addition.

**The circle.** Every point on the circle can be joined to $1$ by a path. The full subcategory on $1$ is therefore equivalent to the entire anima of the circle. It has just one object and retains all the loops based at $1$ and all the higher homotopies between them. Can we describe it by $\mathrm B\mathbb Z$? Let us first see how the loops are related to integers.

Lift each loop to the real line along the [[covering-space|universal cover]]
$$
p\colon\mathbb R\longrightarrow S^1,\qquad t\longmapsto e^{it},
$$
starting the lift at $0$.

![The point 1 on the circle lies below 0, 2π, 4π and the other marked lifts on the helix. The red path goes from 0 to 2π.](#fig-1)
*The red path projects to one counterclockwise turn around the circle.*

The loop ends at $1$, so its lift ends in $p^{-1}(1)=2\pi\mathbb Z$. If the endpoint is $2\pi n$, we call $n$ the **winding number** of the loop. During a based homotopy, the lift varies continuously. Its endpoint lies in a discrete set, so it stays fixed. This explains why the loop $\alpha$ of winding number $1$ cannot be deformed into the constant loop of winding number $0$.

Conversely, if two loops have the same winding number $n$, their lifts starting at $0$ both end at $2\pi n$. For each such lift $\gamma\colon[0,1]\to\mathbb R$, consider the linear interpolation
$$
H(s,t)=(1-s)\gamma(t)+s\cdot 2\pi nt.
$$
As $s$ runs from $0$ to $1$, this deforms $\gamma$ to the straight path from $0$ to $2\pi n$ while keeping both endpoints fixed. Projecting back along $p$ contracts all loops of winding number $n$ at once to the loop $t\mapsto e^{2\pi int}$. Thus the winding number gives an equivalence
$$
\Omega_1 S^1\xrightarrow{\sim}\mathbb Z.
$$
Now consider concatenation. If the first loop has winding number $m$, its lift ends at $2\pi m$. To continue from there, translate the lift of the second loop by $2\pi m$. The displacements add, so the winding numbers add as well. This identifies the full subcategory on $1$ with $\mathrm B\mathbb Z$, giving $S^1\simeq\mathrm B\mathbb Z$.

**Paths and pullbacks.** Now allow the endpoints to differ. For points $x,y\colon *\to X$ in an anima $X$, the anima of paths from $x$ to $y$ is their [[pullback-category|pullback]]
$$
\operatorname{Map}_X(x,y)\simeq\{x\}\times_X\{y\}.
$$

![The two maps to X select x and y. At each point of the pullback the homotopy in the square gives a path from x to y.](#fig-path)
*The maps from the pullback to the two copies of $*$ are already determined. At each point of the pullback, the homotopy in the square specifies a path $\gamma$ from $x$ to $y$.*

Take $X=S^1$ and $x=y=1$. The top left corner is the loop anima just computed. What if we take the same pullback in the homotopy category $\mathrm h\mathsf{An}$?

![The bottom and right maps in each square select the basepoint 1 of the circle. The pullback is the set of integers on the left and a point on the right.](#fig-2)
*In the left square, taken in $\mathsf{An}$, the homotopy between the two composites assigns a loop of winding number $n$ to each integer $n$. The right square is a pullback in $\mathrm h\mathsf{An}$.*

In the homotopy category, any anima $T$ has a unique morphism to each copy of $*$. The two composites to $S^1$ agree, and there is no further homotopy to choose. Thus there is exactly one cone with vertex $T$, and the pullback on the right is $*$. The projection $\mathsf{An}\to\mathrm h\mathsf{An}$ does not preserve this pullback.

**Simple connectivity and contractibility.** The circle is connected, but its loop anima has infinitely many components, so the circle cannot be contractible. If a connected anima also has a connected loop anima, must it be contractible?

The Eilenberg–Mac Lane anima $K=K(\mathbb Z,2)$ gives a counterexample. It is connected and its only nonzero homotopy group is in degree two, so it is simply connected. The path components of its double loop anima recover that group.
$$
\pi_0K=*,\qquad\pi_0\Omega K=*,\qquad
\pi_0\Omega^2 K\cong\mathbb Z.
$$
In fact $\Omega^2 K\simeq\mathbb Z$, whereas all iterated loop animae of a contractible anima are contractible.

## Properties

**Equivalences and monomorphisms.** A map $f\colon X\to Y$ is an equivalence if and only if its [[fiber|fiber]] over each point of $Y$ is contractible. Alternatively, consider the induced maps
$$
\begin{aligned}
\pi_0(X)&\longrightarrow\pi_0(Y),\\
\pi_n(X,x)&\longrightarrow\pi_n(Y,f(x)).
\end{aligned}
$$
Then $f$ is an equivalence if and only if the first map is a bijection and the second is an isomorphism for every $x\in X$ and every $n\ge 1$.

A map $f$ is a monomorphism if and only if each fiber is empty or contractible. Equivalently, for every pair of points $x,x'$ of $X$, the induced map on path animae is an equivalence
$$
\operatorname{Map}_X(x,x')\xrightarrow{\sim}
\operatorname{Map}_Y(f(x),f(x')).
$$
In this case $f$ identifies $X$ with a union of components of $Y$. If $\pi_0(f)$ is also surjective, then $f$ is an equivalence.

**Components and truncations.** Write $\pi_0 X$ for the set of path components. Viewing sets as static animae gives a fully faithful functor $\mathrm{disc}\colon\mathsf{Set}\hookrightarrow\mathsf{An}$. A map from $X$ to a set $S$ amounts to a choice of one element of $S$ for each path component of $X$. This gives the adjunction
$$
\pi_0\dashv\mathrm{disc}.
$$
Passing to the set of components is $0$-truncation. More generally, the $n$-truncation $\tau_{\le n}X$ retains homotopy groups through degree $n$. The truncations and the natural maps between them form the [[postnikov-tower|Postnikov tower]]. Its limit recovers $X$.
$$
X\xrightarrow{\sim}\lim_n\tau_{\le n}X.
$$

**Free cocompletion.** How can we build a small anima $X$ out of points? Take the constant diagram with value $*$ indexed by $X$ itself. A map from its colimit to an anima $Y$ assigns a point of $Y$ to each point of $X$ and a corresponding path in $Y$ to each path in $X$, together with all the higher coherences. These are precisely the data of a map from $X$ to $Y$, giving the natural equivalences
$$
\begin{aligned}
\operatorname{Map}\left(\operatorname{colim}_X *,Y\right)
&\simeq \lim_{X^{\mathrm{op}}}Y\\
&\simeq \operatorname{Map}(X,Y).
\end{aligned}
$$
The colimit is therefore $X$. For any functor $F\colon\mathsf{An}\to\mathcal D$ preserving small colimits, the value $F(*)$ determines $F(X)$ by the formula
$$
F(X)\simeq F\left(\operatorname{colim}_{X}*\right)
\simeq\operatorname{colim}_{X}F(*).
$$
Conversely, if $\mathcal D$ has small colimits, each $D\in\mathcal D$ gives such a functor $X\mapsto\operatorname{colim}_X D$. This is the universal property of the presheaf category $\mathsf{An}\simeq\operatorname{PSh}(*)$,
$$
\operatorname{Fun}^{\mathrm{colim}}(\mathsf{An},\mathcal D)
\xrightarrow[\ F\mapsto F(*)\ ]{\sim}\mathcal D.
$$

## Connections

**Topological spaces.** For a topological space $T$, regard each set $\operatorname{Sing}(T)_n$ of singular $n$-simplices as a static anima. The [[geometric-realization-simplicial|geometric realization]] of the resulting simplicial anima is the fundamental $\infty$-groupoid of $T$, computed as the following colimit in $\mathsf{An}$.
$$
\Pi_\infty T=
\operatorname{colim}_{[n]\in\mathbb{\Delta}^{\mathrm{op}}}
\operatorname{Sing}(T)_n.
$$
A $1$-simplex gives a path. A $2$-simplex gives a homotopy between the path from vertex $0$ to vertex $2$ via vertex $1$ and the path along the third edge. This is how we regarded the circle as an anima above.

Let $W$ be the class of weak homotopy equivalences. Grothendieck's homotopy hypothesis identifies $\Pi_\infty$ as the $\infty$-categorical [[category-localization|localization]] of topological spaces at $W$,
$$
\mathsf{Top}[W^{-1}]\simeq\mathsf{An}.
$$

**Categories.** The inclusion $\iota\colon\mathsf{An}\hookrightarrow\mathsf{Cat}$ has adjoints
$$
|-|\dashv\iota\dashv(-)^\simeq.
$$
The left adjoint formally inverts all morphisms of a category $\mathcal C$. The right adjoint takes its [[core|core]], keeping all objects and only the equivalences between them. Thus $\mathcal C$ is an anima if and only if the inclusion $\mathcal C^\simeq\to\mathcal C$ is an equivalence. Even in a category with noninvertible morphisms, the morphisms between two objects form an anima.

**Sheaves.** With geometric morphisms, $\mathsf{An}$ is the terminal [[infinity-topos|∞-topos]]. Set-valued sheaves can be regarded as sheaves of static animae. We obtain the category $\mathsf H(S)$ of [[motivic-space|motivic spaces]] by $\mathbb A^1$-localizing sheaves of animae on the Nisnevich site of smooth schemes over $S$.

## Supplements

### If a family over a simply connected anima is pointwise equivalent to the unit, must it be trivial?

Let $A$ be a connected anima with basepoint $a$ and let $\mathcal C$ be a symmetric monoidal category with unit $\mathbb 1$. Consider a functor $L\colon A\to\mathcal C$ with a chosen equivalence $L(a)\simeq\mathbb 1$. Each point $x$ can be joined to $a$ by a path, so each $L(x)$ is equivalent to $\mathbb 1$. Can we extend our choice at $a$ to a coherent family of such equivalences over all of $A$?

The [[invertible-object|invertible objects]] span a full subcategory of the core $\mathcal C^\simeq$. This subcategory is itself an anima, called the **Picard anima** $\operatorname{Pic}(\mathcal C)$. Since $L$ carries paths to equivalences, it gives a pointed map
$$
L\colon(A,a)\longrightarrow(\operatorname{Pic}(\mathcal C),\mathbb 1).
$$
Let $c$ denote the constant map with value $\mathbb 1$. A trivialization extending our choice at the basepoint is a path from $L$ to $c$ in the pointed mapping anima.

---

**Gluing over the sphere.** Take $A=S^2$ with basepoint on the equator. Both closed hemispheres are contractible, so the chosen trivialization at the basepoint extends over each hemisphere. Comparing the two trivializations at each point of the equator gives a self-equivalence of $\mathbb 1$. As we go around the equator, these self-equivalences trace out a loop based at the identity, since the trivializations agree at the basepoint.

For a commutative ring spectrum $R$, take $\mathcal C=\operatorname{Mod}_R$. The self-equivalences of the unit $R$ form the anima of units $\mathrm{GL}_1(R)$.

![Replacing the two contractible hemispheres by points gives the pushout S² along the equator S¹. Each point selects the module R. The dashed arrow L is the resulting family.](#fig-3)
*The upper left square is a pushout of pointed animae. The maps $i_N,i_S$ come from the northern and southern hemispheres and preserve the basepoint. Both composites from $S^1$ are constant at $R$. A pointed homotopy between them gives the family of self-equivalences $S^1\to\mathrm{GL}_1(R)$ used for gluing.*

The family admits a trivialization over the whole sphere if and only if this loop contracts in $\mathrm{GL}_1(R)$. Indeed, put $Z=\operatorname{Pic}(\operatorname{Mod}_R)$ with basepoint $R$. The suspension–loop adjunction gives
$$
\begin{aligned}
\operatorname{Map}_*(S^2,Z)
&\simeq\operatorname{Map}_*(S^1,\Omega_R Z)\\
&\simeq\Omega_1\mathrm{GL}_1(R).
\end{aligned}
$$
Here $\Omega_R Z\simeq\mathrm{GL}_1(R)$ because paths from $R$ to itself in $Z$ are self-equivalences of $R$. The units form a union of components of $\Omega^\infty R$, so the component of $1$ is the same in both animae. Additive translation in $\Omega^\infty R$ takes the basepoint $1$ to $0$, giving
$$
\pi_0\operatorname{Map}_*(S^2,Z)
\cong\pi_1(\mathrm{GL}_1(R),1)\cong\pi_1(R).
$$
The vanishing of $\pi_1(S^2)$ tells us that loops on the sphere contract. The loop we need to contract lies in $\mathrm{GL}_1(R)$.

---

**The tautological complex line bundle.** Regard $\mathbb{CP}^1\simeq S^2$ as the space of complex lines through the origin in $\mathbb C^2$, with its usual topology. The tautological line bundle $V=\mathcal O(-1)$ is a subbundle of the trivial bundle $\mathbb{CP}^1\times\mathbb C^2$. Its fiber $V_x$ at $x$ is the line that $x$ represents. Viewed as a real plane, $V_x$ has one-point compactification $S^{V_x}$, a $2$-sphere. Taking the suspension spectrum of each such sphere and shifting by $[-2]$ gives a family of spectra
$$
L(x)=\bigl(\Sigma^\infty S^{V_x}\bigr)[-2].
$$
Each $L(x)$ is equivalent to the sphere spectrum $\mathbb S$. Take $z=1$ on the equator as the basepoint. Comparing the trivializations from the two charts along the equator gives the transition function $z\mapsto z$ or $z\mapsto z^{-1}$, depending on the order of the charts. The two trivializations agree at the basepoint.

Viewing a complex line as an oriented real plane identifies $\mathrm U(1)$ with $\mathrm{SO}(2)$. Applying the same one-point compactification, suspension spectrum and shift to this family of rotations gives the clutching loop of $L$. Its class is computed by the [[j-homomorphism|stable J-homomorphism]],
$$
\begin{aligned}
\pi_1\mathrm{SO}(2)&\longrightarrow\pi_1\mathrm{SO}
\xrightarrow{J}\pi_1(\mathbb S),\\
\mathbb Z&\longrightarrow\mathbb Z/2\mathbb Z
\xrightarrow{\sim}\mathbb Z/2\mathbb Z.
\end{aligned}
$$
The first homomorphism is reduction modulo $2$, so both winding numbers $1$ and $-1$ give the nonzero Hopf element $\eta$. Hence the family cannot be trivialized.

After extension of scalars along $\mathbb S\to\mathrm H\mathbb Z$, the clutching class lands in the zero group $\pi_1(\mathrm H\mathbb Z)$. The resulting family of modules admits a trivialization. Choosing one gives an integral [[topological-orientation|Thom orientation]].

## Uses in the book

### GQX7

To map the pushout $*\sqcup_{\{a,b\}}*$ into an anima $T$, choose the images $x,y\in T$ of the two copies of $*$. Then choose a path from $x$ to $y$ for each of $a,b$. The loop formed by following one path out and the other back need not be contractible.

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

```tikz fig-path
\begin{tikzcd}[column sep=2.6em,row sep=2.5em]
\operatorname{Map}_X(x,y) \arrow[r] \arrow[d] \arrow[dr,phantom,"\lrcorner",very near start] \arrow[dr,phantom,"\gamma" description]& * \arrow[d,"y"]\\
* \arrow[r,"x"']& X
\end{tikzcd}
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
