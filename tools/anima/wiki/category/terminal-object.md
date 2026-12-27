+++
order = 13
catalog_order = 354
related = ["initial-object", "zero-object", "product", "pullback-category", "fiber", "overcategory"]
tags = ["GKMF", "GR9P", "GQ3T", "GCEY", "GZJQ"]
aliases = ["final object"]
keywords = ["空积", "empty product"]
+++

# 终对象

从任何集合 $X$ 到单点集 $*$ 都恰有一个映射，因为 $X$ 的每个元素都只能映到那一点。单点集因此是集合范畴的**终对象**。

把集合换成[[anima|生象]]，一点仍是终对象。闭区间 $I=[0,1]$ 与一点等价，因而也应当是终对象。可是，把 $0,1$ 分别选作单点的像，就得到两个不同的连续映射 $*\to I$。这里的唯一性该怎样理解？

在映射生象 $\operatorname{Map}(*,I)$ 中，这两个映射由一条路径相连。不过，这只比较了从一点出发的两个映射。从任意 $X$ 出发，能否把所有映射 $X\to I$ 同时收缩到常值映射 $x\mapsto0$？

让区间上的每一点沿直线移到 $0$。将这个收缩与任意 $u\colon X\to I$ 复合，得到同伦
$$
u_t(x)=(1-t)u(x),\qquad 0\le t\le 1.
$$
当 $t$ 从 $0$ 变到 $1$ 时，$u_t$ 从 $u$ 变到常值映射。这个同伦随 $u$ 连续变化，因而把整个映射生象 $\operatorname{Map}(X,I)$ 收缩到一点。在一般范畴中，我们就用这种可缩性来表达唯一性。

## 定义

设 $T$ 是范畴 $\mathcal C$ 中的对象。若对每个 $X\in\mathcal C$，映射生象 $\operatorname{Map}_{\mathcal C}(X,T)$ 都[[contractibility|可缩]]，即
$$
\operatorname{Map}_{\mathcal C}(X,T)\simeq *,
$$
则称 $T$ 为 $\mathcal C$ 的**终对象**。这里 $*$ 表示单点生象。常把终对象记作 $1_{\mathcal C}$ 或 $*$，把从 $X$ 到它的态射记作 $!_X$。

## 等价刻画

**空图表的极限.** 记空图表为 $D\colon\varnothing\to\mathcal C$。以 $X$ 为顶点的锥是从常值图表 $\operatorname{const}_X$ 到 $D$ 的自然变换。由于指标范畴是空的，既没有分量要选，也没有相容同伦要指定，所以这样的锥组成可缩生象。由[[limit|极限]]的泛性质，$T$ 是 $D$ 的极限，当且仅当对每个 $X$，典范映射
$$
\operatorname{Map}_{\mathcal C}(X,T)
\longrightarrow\operatorname{Map}_{\operatorname{Fun}(\varnothing,\mathcal C)}
(\operatorname{const}_X,D)
$$
都是等价。右边就是上述锥所成的生象，因此这个条件恰好说 $T$ 是终对象。空图表的极限也称为空积。

## 例子

**经典范畴.** 在经典范畴中，映射生象都[[static-anima|静止]]。这时可缩就意味着态射集恰有一个元素。因此 $T$ 是终对象当且仅当从每个 $X$ 到 $T$ 都恰有一个态射。例如在拓扑空间的经典范畴中，闭区间 $[0,1]$ 的两个端点给出两个不同的态射 $*\to [0,1]$，所以闭区间不是终对象。

**俯范畴.** 在[[overcategory|俯范畴]] $\mathcal C_{/S}$ 中，恒等态射 $\operatorname{id}_S$ 是终对象。事实上，从 $p\colon X\to S$ 到 $\operatorname{id}_S$ 的态射由 $u\colon X\to S$ 和使下图交换的同伦 $u\simeq p$ 给出。

![从 X 到 S 的虚线 u 与恒等态射复合后同伦于 p。](#fig-1)
*三角形给出 $\operatorname{Map}_{\mathcal C}(X,S)$ 中一条以 $p$ 为终点的路径。它的起点 $u$ 可以变化。*

把路径 $\gamma\colon[0,1]\to\operatorname{Map}_{\mathcal C}(X,S)$ 的起点沿着它移向终点，保留从新起点到 $p$ 的一段。对 $s,t\in[0,1]$，这个收缩写成
$$
H_s(\gamma)(t)=\gamma\bigl(s+(1-s)t\bigr).
$$
当 $s=1$ 时，所有路径都变成 $p$ 处的常值路径。记 $M=\operatorname{Map}_{\mathcal C}(X,S)$。一点 $u\in M$ 连同一条从 $u$ 到 $p$ 的路径，恰好给出恒等映射 $\operatorname{id}_M$ 在 $p$ 处的[[fiber|纤维]]中的一点。因此
$$
\operatorname{Map}_{\mathcal C_{/S}}(p,\operatorname{id}_S)
\simeq\operatorname{fib}_p(\operatorname{id}_M)\simeq *.
$$

**概形.** 取 $\mathcal C$ 为概形范畴。此时 $\mathcal C_{/S}$ 就是 $S$ 上的概形范畴，终对象是 $S\xrightarrow{\operatorname{id}_S}S$。从 $X$ 到 $S$ 的唯一 $S$-态射就是结构态射 $p$。

在全体概形的范畴中，终对象是 $\operatorname{Spec}\mathbb Z$。从[[functor-of-points-viewpoint|函子观点]]来看，对每个交换环 $R$，
$$
(\operatorname{Spec}\mathbb Z)(R)
=\operatorname{Hom}_{\mathsf{CAlg}}(\mathbb Z,R)
\cong *.
$$
这里唯一的保幺环同态把 $n$ 送到 $n\cdot 1_R$。因此 $\operatorname{Spec}\mathbb Z$ 就是常值单点函子，任意概形到它都恰有一个自然变换。

**域.** 保幺域同态是单射，所以两个域之间若有同态，它们的特征就相同。没有一个域能同时接收从 $\mathbb F_2$ 和 $\mathbb F_3$ 出发的同态，故域范畴没有终对象。

## 性质

**到终对象的态射.** 设 $T$ 为终对象。由于 $\operatorname{Map}_{\mathcal C}(X,T)$ 可缩，任意两个态射 $f,g\colon X\to T$ 之间的同伦也组成可缩生象。固定两个这样的同伦，它们之间的同伦仍组成可缩生象。

**唯一性.** 设 $T,T'$ 都是终对象。任取态射 $f\colon T\to T'$ 和 $g\colon T'\to T$。由于 $T,T'$ 各自的自映射生象都可缩，
$$
gf\simeq\operatorname{id}_T,\qquad fg\simeq\operatorname{id}_{T'}.
$$
所以从 $T$ 到 $T'$ 的每个态射都是等价，所有这样的等价组成可缩生象。

**右伴随.** 终对象是空图表的极限。右伴随保持极限，所以也保持终对象。

**整体截面.** 设 $T$ 是终对象。从 $X$ 到 $T$ 总有态射 $!_X$。反过来，从 $T$ 到 $X$ 的态射总存在吗？

![从终对象 T 出发的虚线 s 指向 X，沿典范态射回到 T。斜边是 T 的恒等态射。](#fig-section)
*若 $s$ 存在，则 $!_X s$ 和 $\operatorname{id}_T$ 都是 $T$ 的自映射，它们之间的同伦组成可缩生象。*

因此每个 $s\colon T\to X$ 都给出 $!_X$ 的截面，称为 $X$ 的整体截面。这样的态射可以一个也没有。例如在集合范畴中，从单点集到空集就没有映射。

在实数域上的概形范畴中，终对象是 $\operatorname{Spec}\mathbb R$。从它到概形 $X$ 的态射就是 $X$ 的实点。因此 $X$ 的实点正是结构态射 $X\to\operatorname{Spec}\mathbb R$ 的截面。

若只看实点，有时连一条曲线和空概形也分不清。例如，考虑仿射曲线
$$
V\colon x^2+y^2=-1.
$$
实数的平方非负，所以 $V(\mathbb R)=\varnothing$。改用 $\operatorname{Spec}\mathbb C$ 来取点，就能看出区别。

![从复数域的谱到曲线 V 的态射与到实数域的谱的两个结构态射组成交换三角形。](#fig-complex)
*斜边由包含映射 $\iota\colon\mathbb R\hookrightarrow\mathbb C$ 诱导。右边的 $p$ 是结构态射。上边的态射对应于 $V$ 的复点 $(i,0)$。*

由于 $i^2+0^2=-1$，曲线 $V$ 有复点，空概形却没有。可见，一个概形没有实点，并不意味着它是空概形。

## 关联

终对象在反范畴中是[[initial-object|始对象]]。兼为始对象和终对象的对象称为[[zero-object|零对象]]。

**积与拉回.** 设 $T$ 是终对象。若下图的[[pullback-category|拉回]]存在，它就是 $X,Y$ 的[[product|积]]。

![从积到 X 和 Y 的两个投影，与从 X 和 Y 到 T 的态射组成拉回方块。](#fig-2)
*给定 $A\to X$ 和 $A\to Y$，沿两条路复合得到的 $A\to T$ 之间的同伦组成可缩生象。*

因此，从 $A$ 到拉回的态射相当于一对分别到 $X,Y$ 的态射。在 $S$ 上的概形范畴中，这就说明 $X,Y$ 的积是纤维积 $X\times_S Y$。

设 $S$ 拟紧拟分离，$X,Y$ 是有限表现的光滑 $S$-概形。记 $h_X$ 为 $X$ 所表的预层，$L_{\mathrm{mot}}$ 为[[motivic-localization|母题局部化]]。由于 Yoneda 嵌入和母题局部化都保持有限积，在[[motivic-space|母题空间]]范畴 $\mathsf H(S)$ 中有
$$
L_{\mathrm{mot}}h_{X\times_S Y}
\simeq L_{\mathrm{mot}}h_X\times L_{\mathrm{mot}}h_Y.
$$

**张量单位.** 在 $\mathsf{An}$ 和 $\mathsf H(S)$ 这样的乘积幺半范畴中，$X\times T\simeq X$，所以终对象 $T$ 就是张量单位。在[[stable-motivic-homotopy-category|稳定母题同伦范畴]] $\mathsf{SH}(S)$ 中，终对象是零对象，缩积的单位是母题球谱 $\mathbb{1}_S$。

# terminal object

There is exactly one map from any set $X$ to a singleton $*$, since every element of $X$ must go to the same point. This makes $*$ a **terminal object** in the category of sets.

A point is also terminal in the category of [[anima|animae]]. The closed interval $I=[0,1]$ is equivalent to a point, so it too should be terminal. Yet its endpoints define two distinct continuous maps $*\to I$. What becomes of uniqueness?

A path in $\operatorname{Map}(*,I)$ joins these two maps. But so far we have only compared two maps from a point. For arbitrary $X$, can we deform all maps $X\to I$ simultaneously to the constant map at $0$?

Move every point of $I$ to $0$ along a straight line. Composing this contraction with any $u\colon X\to I$ gives a homotopy
$$
u_t(x)=(1-t)u(x),\qquad 0\le t\le 1.
$$
As $t$ runs from $0$ to $1$, the map $u_t$ deforms $u$ to the constant map. The same formula works continuously in $u$, contracting the entire mapping anima $\operatorname{Map}(X,I)$ to a point. In a general category, contractibility expresses precisely this sense of uniqueness.

## Definition

An object $T$ of a category $\mathcal C$ is **terminal** if for every $X\in\mathcal C$ the mapping anima $\operatorname{Map}_{\mathcal C}(X,T)$ is [[contractibility|contractible]], that is,
$$
\operatorname{Map}_{\mathcal C}(X,T)\simeq *,
$$
where $*$ denotes a point. We often write $1_{\mathcal C}$ or $*$ for a terminal object and $!_X$ for a map from $X$ to it.

## Equivalent characterizations

**Limit of the empty diagram.** Let $D\colon\varnothing\to\mathcal C$ be the empty diagram. A cone with vertex $X$ is a natural transformation from the constant diagram $\operatorname{const}_X$ to $D$. Since the indexing category is empty, there are no components or coherence data to specify. The anima of such cones is therefore contractible. By the universal property of a [[limit|limit]], $T$ is a limit of $D$ if and only if the canonical map
$$
\operatorname{Map}_{\mathcal C}(X,T)
\longrightarrow\operatorname{Map}_{\operatorname{Fun}(\varnothing,\mathcal C)}
(\operatorname{const}_X,D)
$$
is an equivalence for every $X$. The right side is the anima of cones just described. The condition therefore says exactly that $T$ is terminal. The limit of the empty diagram is also called the empty product.

## Examples

**Ordinary categories.** In an ordinary category the mapping animae are [[static-anima|static]]. Such an anima is contractible precisely when the corresponding set is a singleton. Thus $T$ is terminal if and only if there is exactly one morphism from every $X$ to $T$. In the ordinary category of topological spaces, for instance, the endpoints of $[0,1]$ give two distinct maps $*\to [0,1]$, so the interval is not terminal.

**Overcategories.** The identity $\operatorname{id}_S$ is terminal in the [[overcategory|overcategory]] $\mathcal C_{/S}$. Indeed, a morphism from $p\colon X\to S$ to $\operatorname{id}_S$ consists of a map $u\colon X\to S$ and a homotopy $u\simeq p$ making the triangle commute.

![The dashed map u from X to S followed by the identity is homotopic to p.](#fig-1)
*The triangle specifies a path in $\operatorname{Map}_{\mathcal C}(X,S)$ ending at $p$. Its starting point $u$ is free to vary.*

Move the starting point of each path $\gamma$ towards its endpoint $p$, keeping just the remaining segment. For $s,t\in[0,1]$ the contraction is given by
$$
H_s(\gamma)(t)=\gamma\bigl(s+(1-s)t\bigr).
$$
At $s=1$ every path has become the constant path at $p$. Write $M=\operatorname{Map}_{\mathcal C}(X,S)$. A point of the [[fiber|fiber]] of $\operatorname{id}_M$ over $p$ consists of a point $u\in M$ and a path from $u$ to $p$. Thus
$$
\operatorname{Map}_{\mathcal C_{/S}}(p,\operatorname{id}_S)
\simeq\operatorname{fib}_p(\operatorname{id}_M)\simeq *.
$$

**Schemes.** Take $\mathcal C$ to be the category of schemes. Then $\mathcal C_{/S}$ is the category of schemes over $S$, with terminal object $\operatorname{id}_S\colon S\to S$. The unique $S$-morphism from $X$ to $S$ is the structure map $p$.

In the category of all schemes the terminal object is $\operatorname{Spec}\mathbb Z$. To see this using the [[functor-of-points-viewpoint|functor of points]], observe that for every commutative ring $R$,
$$
(\operatorname{Spec}\mathbb Z)(R)
=\operatorname{Hom}_{\mathsf{CAlg}}(\mathbb Z,R)
\cong *.
$$
The unique unital ring homomorphism sends $n$ to $n\cdot 1_R$. Hence $\operatorname{Spec}\mathbb Z$ is the constant singleton functor, and every scheme admits a unique natural transformation to it.

**Fields.** A unital homomorphism of fields is injective, so the fields must have the same characteristic. No field admits maps from both $\mathbb F_2$ and $\mathbb F_3$. Thus the category of fields has no terminal object.

## Properties

**Maps to a terminal object.** If $T$ is terminal, $\operatorname{Map}_{\mathcal C}(X,T)$ is contractible. Thus the anima of homotopies between any two maps $f,g\colon X\to T$ is also contractible. The same holds for homotopies between such homotopies.

**Uniqueness.** Let $T,T'$ be terminal objects. Choose maps $f\colon T\to T'$ and $g\colon T'\to T$. Both endomorphism animae are contractible, so
$$
gf\simeq\operatorname{id}_T,\qquad fg\simeq\operatorname{id}_{T'}.
$$
Every map from $T$ to $T'$ is therefore an equivalence, and the anima of these equivalences is contractible.

**Right adjoints.** Since a terminal object is a limit of the empty diagram, any right adjoint preserves terminal objects.

**Global sections.** There is always a map $!_X\colon X\to T$ to a terminal object $T$. Is there always a map in the opposite direction?

![The dashed map s goes from T to X. Composing with the canonical map back to T gives the identity up to homotopy.](#fig-section)
*If $s$ exists, both $!_X s$ and $\operatorname{id}_T$ are endomorphisms of $T$, so the anima of homotopies between them is contractible.*

Thus any $s\colon T\to X$ gives a section of $!_X$, called a global section of $X$. There need not be any such map. For example, there is no map from a singleton to the empty set.

Among schemes over $\mathbb R$ the terminal object is $\operatorname{Spec}\mathbb R$. Maps from this object to a scheme $X$ over $\mathbb R$ are its real points. Thus the real points of $X$ are precisely the sections of its structure map $X\to\operatorname{Spec}\mathbb R$.

Real points alone may fail to distinguish a curve from the empty scheme. For example, consider the affine curve
$$
V\colon x^2+y^2=-1.
$$
Since real squares are nonnegative, $V(\mathbb R)=\varnothing$. Taking points over $\operatorname{Spec}\mathbb C$ distinguishes the two schemes.

![A map from the spectrum of the complex numbers to the curve V forms a commuting triangle over the real numbers.](#fig-complex)
*The diagonal map is induced by the inclusion $\iota\colon\mathbb R\hookrightarrow\mathbb C$. The right arrow $p$ is the structure map. The top arrow corresponds to the complex point $(i,0)$ of $V$.*

Since $i^2+0^2=-1$, the curve has a complex point, whereas the empty scheme has none. A scheme with no real points can therefore be nonempty.

## Connections

A terminal object is [[initial-object|initial]] in the opposite category. An object that is both initial and terminal is a [[zero-object|zero object]].

**Products and pullbacks.** Let $T$ be terminal. The [[pullback-category|pullback]] in the square below, if it exists, is the [[product|product]] of $X$ and $Y$.

![The projections to X and Y form a pullback square with the maps from X and Y to T.](#fig-2)
*Given maps $A\to X$ and $A\to Y$, the homotopies between their composites into $T$ form a contractible anima.*

Thus a map from $A$ to the pullback amounts to a pair of maps to $X$ and $Y$. In the category of schemes over $S$, this identifies the product of $X$ and $Y$ with $X\times_S Y$.

Suppose $S$ is quasi-compact and quasi-separated and $X,Y$ are smooth $S$-schemes of finite presentation. Write $h_X$ for the presheaf represented by $X$ and $L_{\mathrm{mot}}$ for [[motivic-localization|motivic localization]]. Both the Yoneda embedding and motivic localization preserve finite products, so in the category $\mathsf H(S)$ of [[motivic-space|motivic spaces]] we have
$$
L_{\mathrm{mot}}h_{X\times_S Y}
\simeq L_{\mathrm{mot}}h_X\times L_{\mathrm{mot}}h_Y.
$$

**Tensor units.** In a cartesian monoidal category such as $\mathsf{An}$ or $\mathsf H(S)$, the terminal object $T$ is the tensor unit since $X\times T\simeq X$. In the [[stable-motivic-homotopy-category|stable motivic homotopy category]] $\mathsf{SH}(S)$, the zero object is terminal and the motivic sphere spectrum $\mathbb{1}_S$ is the unit for the smash product.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=2.4em, row sep=2.2em]
X \arrow[rr, dashed, "u"] \arrow[dr, "p"'] & & S \arrow[dl, "\operatorname{id}_S"] \\
& S &
\end{tikzcd}
```

```tikz fig-section
\begin{tikzcd}[column sep=3.5em,row sep=2.7em]
T\arrow[r,dashed,"s"] \arrow[dr,"\operatorname{id}_T"']& X\arrow[d,"!_X"]\\
& T
\end{tikzcd}
```

```tikz fig-complex
\begin{tikzcd}[column sep=4.3em,row sep=2.7em]
\operatorname{Spec}\mathbb C\arrow[r,"{(i,0)}"]\arrow[dr,"\operatorname{Spec}\iota"'] & V\arrow[d,"p"]\\
&\operatorname{Spec}\mathbb R
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[column sep=2.8em, row sep=2.3em]
X \times Y \arrow[r, "p_X"] \arrow[d, "p_Y"'] \arrow[dr, phantom, "\lrcorner", very near start] & X \arrow[d, "!_X"] \\
Y \arrow[r, "!_Y"'] & T
\end{tikzcd}
```
