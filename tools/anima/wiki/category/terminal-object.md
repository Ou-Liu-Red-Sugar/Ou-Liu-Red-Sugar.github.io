+++
order = 13
catalog_order = 354
related = ["initial-object", "zero-object", "product", "pullback-category", "fiber", "overcategory"]
tags = ["GKMF", "GR9P", "GCEY"]
aliases = ["final object"]
keywords = ["空积", "empty product"]
+++

# 终对象

从任何集合 $X$ 到单点集 $*$ 都恰有一个映射，因为 $X$ 的每个元素都只能映到那一点。单点集因此是集合范畴的**终对象**。

在[[anima|生象]]范畴中，一点仍是终对象。闭区间 $I=[0,1]$ 和一点等价，因而也应当是终对象。两个端点给出了从单点空间到 $I$ 的两个不同的连续映射。把 $I$ 看成生象后，这两个映射在 $\operatorname{Map}(*,I)$ 中由一条路径相连。

我们可以让区间上的每一点沿直线移到 $0$。对任意映射 $u\colon X\to I$，这就给出从 $u$ 到常值映射 $0$ 的同伦
$$
u_t(x)=(1-t)u(x),\qquad 0\le t\le 1.
$$
同一个公式把整个映射生象 $\operatorname{Map}(X,I)$ 收缩到一点。在一般范畴中，我们就用这种可缩性来表达唯一性。

## 定义

设 $T$ 是范畴 $\mathcal C$ 中的对象。若对每个 $X\in\mathcal C$，映射生象 $\operatorname{Map}_{\mathcal C}(X,T)$ 都[[contractibility|可缩]]，即
$$
\operatorname{Map}_{\mathcal C}(X,T)\simeq *,
$$
则称 $T$ 为 $\mathcal C$ 的**终对象**。常把终对象记作 $1_{\mathcal C}$ 或 $*$，把从 $X$ 到它的态射记作 $!_X$。

## 等价刻画

**空图表的极限.** 给空图表作一个顶点为 $X$ 的锥，无须指定任何分量。这样的锥所成的生象可缩，故[[limit|极限]]的泛性质恰好给出终对象的定义。换言之，终对象就是空积。由于右伴随保持极限，它也保持终对象。

## 例子

**经典范畴.** 在经典范畴中，映射生象都[[static-anima|静止]]。这时可缩就意味着态射集恰有一个元素。因此 $T$ 是终对象当且仅当从每个 $X$ 到 $T$ 都恰有一个态射。例如在拓扑空间的经典范畴中，闭区间 $[0,1]$ 的两个端点给出两个不同的态射 $*\to [0,1]$，所以闭区间不是终对象。

**俯范畴.** 在[[overcategory|俯范畴]] $\mathcal C_{/S}$ 中，考虑从 $p\colon X\to S$ 到 $\operatorname{id}_S$ 的态射。要使下图交换，除了给出 $u$，还要指定同伦 $u\simeq p$。

![从 X 到 S 的虚线 u 与恒等态射复合后同伦于 p。](#fig-1)
*三角形给出 $\operatorname{Map}_{\mathcal C}(X,S)$ 中一条以 $p$ 为终点的路径。它的起点 $u$ 可以变化。*

把每条这样的路径从起点一端逐渐缩短，最后只剩下 $p$ 处的常值路径。因此这些路径组成的生象可缩。记 $M=\operatorname{Map}_{\mathcal C}(X,S)$，就有
$$
\operatorname{Map}_{\mathcal C_{/S}}(p,\operatorname{id}_S)
\simeq\operatorname{fib}_p(\operatorname{id}_M)\simeq *.
$$
所以 $\operatorname{id}_S$ 是终对象。例如在 $S$ 上的概形范畴中，从 $X$ 到 $S$ 的唯一 $S$-态射就是结构态射 $p$。在全体概形的范畴中，终对象是 $\operatorname{Spec}\mathbb Z$。

**域.** 保幺域同态是单射，所以两个域之间若有同态，它们的特征就相同。没有一个域能同时接收从 $\mathbb F_2$ 和 $\mathbb F_3$ 出发的同态，故域范畴没有终对象。

## 性质

**到终对象的态射.** 设 $T$ 为终对象。由于 $\operatorname{Map}_{\mathcal C}(X,T)$ 可缩，任意两个态射 $f,g\colon X\to T$ 之间的同伦也组成可缩生象。对这样的同伦再取同伦，结论仍然成立。

**唯一性.** 设 $T,T'$ 都是终对象。任取态射 $f\colon T\to T'$ 和 $g\colon T'\to T$。由于 $T,T'$ 各自的自映射生象都可缩，
$$
gf\simeq\operatorname{id}_T,\qquad fg\simeq\operatorname{id}_{T'}.
$$
所以从 $T$ 到 $T'$ 的每个态射都是等价，所有这样的等价组成可缩生象。

**整体截面.** 从 $X$ 到终对象 $T$ 总有态射。反过来，若有态射 $s\colon T\to X$，则 $!_X\circ s\simeq\operatorname{id}_T$，故称 $s$ 为 $X$ 的整体截面。

设 $X$ 是实数域上的概形。$X$ 的实点就是结构态射 $X\to\operatorname{Spec}\mathbb R$ 的截面。仿射曲线 $x^2+y^2=-1$ 和空概形都没有实点。若允许用 $\operatorname{Spec}\mathbb C$ 代替终对象 $\operatorname{Spec}\mathbb R$ 来取点，就能区分它们了。曲线有复点 $(i,0)$，空概形没有复点。

## 关联

终对象在反范畴中是[[initial-object|始对象]]。兼为始对象和终对象的对象称为[[zero-object|零对象]]。

**积与拉回.** 设 $T$ 是终对象。若下图的[[pullback-category|拉回]]存在，它就是 $X,Y$ 的[[product|积]]。

![从积到 X 和 Y 的两个投影，与从 X 和 Y 到 T 的态射组成拉回方块。](#fig-2)
*给定 $A\to X$ 和 $A\to Y$，沿两条路复合得到的 $A\to T$ 之间的同伦组成可缩生象。*

因此，给出从 $A$ 到拉回的态射就相当于分别给出到 $X$ 和 $Y$ 的态射。在 $S$ 上的概形范畴中，积就是 $X\times_S Y$。若 $S$ 拟紧拟分离，且 $X,Y$ 是有限表现的光滑 $S$-概形，则相应[[motivic-space|母题空间]]的积也由 $X\times_S Y$ 给出，因为 Yoneda 嵌入和[[motivic-localization|母题局部化]]都保持有限积。

**张量单位.** 在 $\mathsf{An}$ 和 $\mathsf H(S)$ 这样的乘积幺半范畴中，终对象就是张量单位。在[[stable-motivic-homotopy-category|稳定母题同伦范畴]] $\mathsf{SH}(S)$ 中，终对象是零对象，张量单位则是球谱 $\mathbb{1}_S$。

# terminal object

There is exactly one map from any set $X$ to a singleton $*$, since every element of $X$ must go to the same point. This makes $*$ a **terminal object** in the category of sets.

A point is also terminal in the category of [[anima|animae]]. The closed interval $I=[0,1]$ is equivalent to a point, so it too should be terminal. The endpoints define distinct continuous maps from a point to $I$. In the mapping anima $\operatorname{Map}(*,I)$, a path joins them.

Move every point of the interval to $0$ along a straight line. For any map $u\colon X\to I$ this gives a homotopy from $u$ to the constant map at $0$,
$$
u_t(x)=(1-t)u(x),\qquad 0\le t\le 1.
$$
The same formula contracts the entire mapping anima $\operatorname{Map}(X,I)$ to a point. In a general category, contractibility expresses the uniqueness we need.

## Definition

An object $T$ of a category $\mathcal C$ is **terminal** if for every $X\in\mathcal C$ the mapping anima $\operatorname{Map}_{\mathcal C}(X,T)$ is [[contractibility|contractible]], that is,
$$
\operatorname{Map}_{\mathcal C}(X,T)\simeq *,
$$
where $*$ denotes a point. We often write $1_{\mathcal C}$ or $*$ for a terminal object and $!_X$ for a map from $X$ to it.

## Equivalent characterizations

**Limit of the empty diagram.** A cone with vertex $X$ over the empty diagram has no components to specify. The anima of such cones is contractible, so the universal property of the [[limit|limit]] is exactly the defining property of a terminal object. In other words, a terminal object is an empty product. Right adjoints preserve limits and hence terminal objects.

## Examples

**Ordinary categories.** In an ordinary category the mapping animae are [[static-anima|static]]. Such an anima is contractible precisely when the corresponding set is a singleton. Thus $T$ is terminal if and only if there is exactly one morphism from every $X$ to $T$. In the ordinary category of topological spaces, for instance, the endpoints of $[0,1]$ give two distinct maps $*\to [0,1]$, so the interval is not terminal.

**Overcategories.** In the [[overcategory|overcategory]] $\mathcal C_{/S}$, a morphism from $p\colon X\to S$ to $\operatorname{id}_S$ consists of a map $u$ and a homotopy $u\simeq p$ making the triangle commute.

![The dashed map u from X to S followed by the identity is homotopic to p.](#fig-1)
*The triangle specifies a path in $\operatorname{Map}_{\mathcal C}(X,S)$ ending at $p$. Its starting point $u$ is free to vary.*

Shorten each path from its starting end until only the constant path at $p$ remains. This contracts the anima of all such paths. Writing $M=\operatorname{Map}_{\mathcal C}(X,S)$, we obtain
$$
\operatorname{Map}_{\mathcal C_{/S}}(p,\operatorname{id}_S)
\simeq\operatorname{fib}_p(\operatorname{id}_M)\simeq *.
$$
Thus $\operatorname{id}_S$ is terminal. For example, among schemes over $S$ the unique $S$-morphism from $X$ to $S$ is the structure map $p$. In the category of all schemes the terminal object is $\operatorname{Spec}\mathbb Z$.

**Fields.** A unital homomorphism of fields is injective, so the fields must have the same characteristic. No field admits maps from both $\mathbb F_2$ and $\mathbb F_3$. Thus the category of fields has no terminal object.

## Properties

**Maps to a terminal object.** If $T$ is terminal, $\operatorname{Map}_{\mathcal C}(X,T)$ is contractible. Thus the anima of homotopies between any two maps $f,g\colon X\to T$ is also contractible. The same holds for homotopies between such homotopies.

**Uniqueness.** Let $T,T'$ be terminal objects. Choose maps $f\colon T\to T'$ and $g\colon T'\to T$. Both endomorphism animae are contractible, so
$$
gf\simeq\operatorname{id}_T,\qquad fg\simeq\operatorname{id}_{T'}.
$$
Every map from $T$ to $T'$ is therefore an equivalence, and the anima of these equivalences is contractible.

**Global sections.** There is always a map from $X$ to a terminal object $T$. In the reverse direction any map $s\colon T\to X$ satisfies $!_X\circ s\simeq\operatorname{id}_T$ and is called a global section of $X$.

For a scheme $X$ over $\mathbb R$, its real points are precisely the sections of the structure map $X\to\operatorname{Spec}\mathbb R$. Neither the affine curve $x^2+y^2=-1$ nor the empty scheme has a real point. Maps from $\operatorname{Spec}\mathbb C$ in place of the terminal object $\operatorname{Spec}\mathbb R$ distinguish them. The curve has the complex point $(i,0)$, while the empty scheme has none.

## Connections

A terminal object is [[initial-object|initial]] in the opposite category. An object that is both initial and terminal is a [[zero-object|zero object]].

**Products and pullbacks.** Let $T$ be terminal. The [[pullback-category|pullback]] in the square below, if it exists, is the [[product|product]] of $X$ and $Y$.

![The projections to X and Y form a pullback square with the maps from X and Y to T.](#fig-2)
*Given maps $A\to X$ and $A\to Y$, the homotopies between their composites into $T$ form a contractible anima.*

Thus a map from $A$ to the pullback amounts to a pair of maps to $X$ and $Y$. For schemes over $S$ the product is $X\times_S Y$. If $S$ is quasi-compact and quasi-separated and $X,Y$ are smooth $S$-schemes of finite presentation, the product of their associated [[motivic-space|motivic spaces]] is also given by $X\times_S Y$, since both the Yoneda embedding and [[motivic-localization|motivic localization]] preserve finite products.

**Tensor units.** In a cartesian monoidal category such as $\mathsf{An}$ or $\mathsf H(S)$, the terminal object is the tensor unit. In the [[stable-motivic-homotopy-category|stable motivic homotopy category]] $\mathsf{SH}(S)$, the zero object is terminal and the sphere spectrum $\mathbb{1}_S$ is the tensor unit.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=2.4em, row sep=2.2em]
X \arrow[rr, dashed, "u"] \arrow[dr, "p"'] & & S \arrow[dl, "\operatorname{id}_S"] \\
& S &
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[column sep=2.8em, row sep=2.3em]
X \times Y \arrow[r, "p_X"] \arrow[d, "p_Y"'] \arrow[dr, phantom, "\lrcorner", very near start] & X \arrow[d, "!_X"] \\
Y \arrow[r, "!_Y"'] & T
\end{tikzcd}
```
