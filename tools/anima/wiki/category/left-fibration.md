+++
order = 40
catalog_order = 103
related = ["right-fibration", "orthogonality-and-lifting", "grothendieck-construction", "static-left-fibration", "cocartesian-fibration", "unstraightening", "straightening"]
glossary = ["I:left fibration"]

[[references]]
author = "Rune Haugseng"
title = "Yet another introduction to ∞-categories"
url = "https://runegha.folk.ntnu.no/naivecat_web.pdf"
lang = "en"
locators = [{page = 53, locator = "Definition 3.2.1"}, {page = 54, locator = "Proposition 3.2.4"}, {page = 62, locator = "Theorem 3.4.3"}, {page = 67, locator = "Corollaries 3.5.10 and 3.5.11"}]
+++

# 左纤维化

给定集合间的映射 $u\colon X\to Y$。如果已经在 $X$ 中选定基点 $x$，该在 $Y$ 中选哪个基点，才能让 $u$ 保持基点？只有 $u(x)$ 合适。反过来，若先在 $Y$ 中选定基点，$X$ 中的选择就未必唯一了。

![两点集 X 中的 x₁ 和 x₂ 都映到单点集 Y 中的 y。上方两个保基点映射忘掉基点后都给出 u。](#fig-points)
*把两点集 $X$ 映到单点集 $Y$。无论选 $x_1$ 还是 $x_2$ 作基点，都得到以 $(Y,y)$ 为终点的保基点映射。*

把带基点集合送到它的底集，得到遗忘函子 $p\colon\mathsf{Set}_*\to\mathsf{Set}$。要把 $u$ 提升成保基点映射，只需给定起点 $(X,x)$，终点就只能是 $(Y,u(x))$。

**左纤维化**把这种提升性质推广到一般函子 $p\colon E\to B$。给定 $E$ 中的对象 $e$ 和从 $p(e)$ 出发的箭头，我们希望能在同伦意义下唯一地恢复整条箭头。箭头之间还有交换方块，所以还要看这些方块怎样一并恢复。

## 定义

设 $p\colon E\to B$ 是函子。记 $[1]=\{0\to 1\}$，用 $s,t$ 分别表示从箭头范畴 $\operatorname{Ar}(E)=\operatorname{Fun}([1],E)$ 取起点、终点的函子，对 $B$ 也用同样的记号。将 $E$ 中每条箭头送到它的起点和它在 $B$ 中的像，得到函子

$$
\begin{aligned}
(s,p_*)\colon\operatorname{Ar}(E)&\longrightarrow E\times_{B,s}\operatorname{Ar}(B),\\
\alpha&\longmapsto (s(\alpha),p(\alpha)).
\end{aligned}
$$

若 $(s,p_*)$ 是范畴等价，就称 $p$ 为**左纤维化**。

![取起点和投影得到从 E 的箭头范畴到右边拉回的比较函子。](#fig-1)
*右边的拉回记录对象 $e\in E$、态射 $u\colon b\to c$ 和等价 $p(e)\simeq b$。*

## 等价刻画

**提升.** 把上述三项数据画成方块。上边选出 $e$，下边选出 $u$，指定的等价使方块交换。

![左边是起点包含，右边是 p，从单箭头范畴到 E 的虚线函子给出提升。](#fig-lift)
*虚线给出 $E$ 中的一条箭头。两个三角形还要带有与外框相容的自然等价。*

$p$ 是左纤维化，当且仅当对每个这样的方块，所有填法组成可缩生象。换言之，起点包含 $i_0\colon\{0\}\hookrightarrow[1]$ [[orthogonality-and-lifting|左正交]]于 $p$。

从定义推出这一点，只需对比较函子取[[core|群胚核]]。反过来，还得提升箭头之间的交换方块。设已给出下图左边的态射 $f$ 在 $E$ 中的提升。

![方块从左上角的 b 经两条路到右下角的 c′，对角线 h 同时是两条路的复合。](#fig-square)
*沿对角线把方块分成两个三角形。它们共用起点 $b$ 和从 $b$ 出发的对角线 $h$。*

记给定的提升为 $\tilde f$。从 $\tilde f$ 的终点出发，提升 $v$。再从 $\tilde f$ 的起点出发，依次提升 $u,g$。每次提升的选择都可缩，把每对相接的箭头补成复合三角形的选择也可缩。固定 $\tilde f$ 的起点和底范畴中的对角线 $h$，所得的两条对角线就是同一个提升生象中的两点。这个生象可缩，因而连接这两点的路径也组成可缩生象。于是整个方块的提升也有可缩的选择。

因此比较函子在对象和箭头所成的生象上都给出等价。固定箭头的两个端点再取纤维，就得到映射生象之间的等价。这说明比较函子既本质满又全忠实。

**推出纤维化.** 左纤维化恰好是每个纤维 $E_b=E\times_B\{b\}$ 都是生象的[[cocartesian-fibration|推出纤维化]]。此时 $E$ 中每个态射都是[[cocartesian-arrow|$p$-推出态射]]。

## 例子

**元素范畴.** 设 $B$ 是经典范畴，$F\colon B\to\mathsf{Set}$ 是集合值函子。在[[category-of-elements|元素范畴]] $\int_B F$ 中，给定起点 $(b,x)$ 和态射 $u\colon b\to c$，提升只有一种可能，

$$
(b,x)\xrightarrow{u}(c,F(u)(x)).
$$

在上面的方块中，两条路确定的终点相同，因为 $F(g)F(u)(x)=F(v)F(f)(x)$。两个复合也都由 $h$ 给出。这样就提升了整个交换方块。

拉回中的对象还可能带有同构 $\theta\colon b'\xrightarrow{\sim}b$。此时先把 $(b',x)$ 沿 $\theta$ 送到 $(b,F(\theta)(x))$，再从这里提升 $u$。这个构造给出比较函子的拟逆，故投影 $\int_B F\to B$ 是左纤维化。它在 $b$ 处的纤维是集合 $F(b)$，所以还是[[static-left-fibration|静止左纤维化]]。取 $F=\operatorname{id}_{\mathsf{Set}}$，就回到开头的例子。

**仰范畴.** 固定 $b_0\in B$。[[undercategory|仰范畴]] $B_{b_0/}$ 的对象是从 $b_0$ 出发的态射。把每条态射送到它的终点，得到投影 $B_{b_0/}\to B$。若要从 $a\colon b_0\to b$ 出发提升 $u\colon b\to c$，就要补成下图中的三角形。

![从 b₀ 到 b 的 a 与从 b 到 c 的 u 首尾相接。虚线从 b₀ 指向 c。](#fig-triangle)
*提升的终点是复合 $ua$。选定复合及相应同伦的所有方法组成可缩生象。*

所以这个投影是左纤维化。它在 $b$ 处的纤维是 $\operatorname{Map}_B(b_0,b)$。

**提升存在却不唯一.** 取非零环 $R$。投影 $\mathsf{Mod}_R\to *$ 是推出纤维化，恒等态射总能充当推出提升。但在模的经典范畴中，从 $R$ 出发提升底范畴中唯一的态射，至少有两种选法，

$$
R\xrightarrow{\operatorname{id}_R}R,\qquad R\xrightarrow{0}0.
$$

两个终点不同构，因而这两个提升不在同一个连通分支中。这个投影不是左纤维化。

## 性质

**沿态射运输.** 设 $p\colon E\to B$ 是左纤维化。给定态射 $u\colon b\to c$，从 $e\in E_b$ 出发提升 $u$，就得到终点 $e'\in E_c$。

![从 b 上方的 e 出发沿 u 提升，虚线终止在 c 上方的 e′。](#fig-2)
*已知 $e$ 和 $u$，虚线箭头连同它的终点都是待求的。*

这个构造给出函子。事实上，在 $u$ 处取纤维，定义中的等价给出下式向左的箭头，

$$
E_b\xleftarrow[\sim]{s}\operatorname{Ar}(E)_u\xrightarrow{t} E_c.
$$

取 $s$ 的逆再与 $t$ 复合，得到运输函子 $u_!\colon E_b\to E_c$。在仰范畴的例子里，这就是与 $u$ 作后复合。

**基变换与复合.** 由于 $\operatorname{Fun}([1],-)$ 保持拉回，沿任意 $B'\to B$ 拉回 $p$ 后，定义中的比较函子仍是等价。若 $q\colon B\to C$ 也是左纤维化，则先后应用两次定义可得

$$
\begin{aligned}
\operatorname{Ar}(E)
&\simeq E\times_B\operatorname{Ar}(B)\\
&\simeq E\times_B(B\times_C\operatorname{Ar}(C))\\
&\simeq E\times_C\operatorname{Ar}(C).
\end{aligned}
$$

这个复合正是 $qp$ 的比较函子，故 $qp$ 仍是左纤维化。

**直化.** 对小范畴 $B$，记 $\mathsf{LFib}(B)$ 为 $B$ 上纤维小的左纤维化所成的范畴，态射为 $B$ 上的函子。将 $b$ 送到 $E_b$，将 $u$ 送到 $u_!$，就得到 $p$ 对应的协变函子 $F$。[[straightening|直化]]定理给出等价

$$
\mathsf{LFib}(B)\simeq\operatorname{Fun}(B,\mathsf{An}).
$$

**极限与余极限.** 常值单点图表对应于 $\operatorname{id}_B$，所以从它到 $F$ 的自然变换对应于 $p$ 的截面。

![从 B 到 E 的虚线截面 σ 与 p 复合，自然等价于 B 的恒等函子。](#fig-section)
*截面选出每个纤维中的一点，并给出这些点沿运输相容的方式。*

截面由函子 $\sigma\colon B\to E$ 和自然等价 $p\sigma\simeq\operatorname{id}_B$ 组成。截面所成的生象就是 $F$ 的[[limit|极限]]，

$$
\lim_B F\simeq\operatorname{Map}_{\mathsf{Cat}_{/B}}(\operatorname{id}_B,p).
$$

现在取任意生象 $K$。从 $F$ 到常值图表 $\operatorname{const}_K$ 的自然变换对应于 $B$ 上的函子 $E\to B\times K$。第一个分量已经指定为 $p$，第二个分量可以是任意函子 $E\to K$。由于 $K$ 是生象，这样的函子把所有态射都送到等价。由[[geometric-realization-simplicial|几何实现]]的泛性质，

$$
\begin{aligned}
\operatorname{Map}_{\mathsf{An}}(\operatorname{colim}_B F,K)
&\simeq\operatorname{Map}_{\mathsf{Cat}}(E,K)\\
&\simeq\operatorname{Map}_{\mathsf{An}}(|E|,K).
\end{aligned}
$$

这对每个 $K$ 自然成立，因而 $\operatorname{colim}_B F\simeq |E|$。

## 关联

若改为固定提升的终点，就得到[[right-fibration|右纤维化]]，它对应于生象预层 $B^{\mathrm{op}}\to\mathsf{An}$。开头的遗忘函子不是右纤维化。交换 $x_1,x_2$ 的置换虽给出两个带基点集合之间的同构，但忘掉基点后得到的是这个置换，并非 $\operatorname{id}_X$。固定 $u$ 和终点 $(Y,y)$ 后，两条提升仍在不同的连通分支中。

例如，沿概形态射 $f\colon T\to S$ 拉回向量丛，就把 $S$ 上的向量丛及其同构组成的群胚映到 $T$ 上的相应群胚。这给出群胚值预层。由于向量丛及其同构能沿 Zariski 开覆盖粘合，这个预层还是一个叠。

# left fibration

Given a map of sets $u\colon X\to Y$ and a basepoint $x$ of $X$, which point of $Y$ makes $u$ a pointed map? The only choice is $u(x)$. If we start with a basepoint of $Y$ instead, we may have several choices in $X$.

![Two pointed maps start at different pointings of X and end at the same pointed singleton. Both have underlying map u.](#fig-points)
*Let $X$ have two elements and $Y$ just one. Either choice of basepoint in $X$ gives a pointed map to $(Y,y)$.*

Let $p\colon\mathsf{Set}_*\to\mathsf{Set}$ forget the basepoint. To lift $u$ to a pointed map, it suffices to specify the starting object $(X,x)$. The lift must end at $(Y,u(x))$.

A **left fibration** generalizes this lifting property. Given a starting object and an arrow in the base starting at its image, we want to recover the lifted arrow uniquely up to coherent homotopy. We also need to account for commutative squares between arrows.

## Definition

Let $p\colon E\to B$ be a functor. Write $[1]=\{0\to 1\}$. On the arrow category $\operatorname{Ar}(E)=\operatorname{Fun}([1],E)$, let $s$ and $t$ be evaluation at $0$ and $1$, respectively. Use the same notation for $B$. Recording where an arrow starts and how it projects to $B$ gives a functor

$$
\begin{aligned}
(s,p_*)\colon\operatorname{Ar}(E)&\longrightarrow E\times_{B,s}\operatorname{Ar}(B),\\
\alpha&\longmapsto (s(\alpha),p(\alpha)).
\end{aligned}
$$

We call $p$ a **left fibration** if $(s,p_*)$ is an equivalence of categories.

![The comparison functor from the arrow category of E to the pullback records the starting object and the projected arrow.](#fig-1)
*An object of the pullback on the right consists of $e\in E$, a morphism $u\colon b\to c$ and an equivalence $p(e)\simeq b$.*

## Equivalent characterizations

**Lifting.** The three pieces of data above form a square. Its top edge selects $e$, its bottom edge selects $u$, and the specified equivalence makes it commute.

![The left edge includes the initial vertex and the right edge is p. The dashed functor from the walking arrow to E is a lift.](#fig-lift)
*The diagonal specifies an arrow of $E$. Each triangle comes with a natural equivalence, and the two must agree with the given outer square.*

The functor $p$ is a left fibration if and only if the anima of fillers is contractible for every such square. In other words, the inclusion $i_0\colon\{0\}\hookrightarrow[1]$ is [[orthogonality-and-lifting|left orthogonal]] to $p$.

Passing to [[core|cores]] in the definition gives the lifting property. For the converse we must also lift commutative squares between arrows. Suppose we are given a lift of the left edge $f$ in the square below.

![The two composites from b to c′ in the square are identified with the diagonal h.](#fig-square)
*The two triangles share the initial vertex $b$ and the diagonal $h$.*

Starting at the endpoint of the given lift of $f$, lift $v$. Starting at the other end of that same lift, lift $u$ and then $g$. At each step the choices form a contractible anima, as do the ways of completing each composable pair to a triangle. With the starting object of the lift of $f$ and the base diagonal $h$ fixed, the two lifted diagonals are points of the same contractible anima of lifts. The anima of paths between them is therefore contractible. This proves contractibility for lifts of the entire square.

Thus the comparison functor induces equivalences both on the anima of objects and on the anima of arrows. Taking fibers over pairs of endpoints gives equivalences of mapping animae. The functor is therefore essentially surjective and fully faithful.

**Cocartesian fibrations.** Left fibrations are precisely the [[cocartesian-fibration|cocartesian fibrations]] whose fibers $E_b=E\times_B\{b\}$ are animae. Every morphism in $E$ is then [[cocartesian-arrow|$p$-cocartesian]].

## Examples

**Categories of elements.** Let $B$ be an ordinary category and $F\colon B\to\mathsf{Set}$ a set-valued functor. In the [[category-of-elements|category of elements]] $\int_B F$, a map $u\colon b\to c$ has exactly one lift starting at $(b,x)$,

$$
(b,x)\xrightarrow{u}(c,F(u)(x)).
$$

In the square above the two paths lead to the same object because $F(g)F(u)(x)=F(v)F(f)(x)$. Both composites are given by $h$. Thus we can lift the whole square as well.

An object of the pullback may come with an isomorphism $\theta\colon b'\xrightarrow{\sim}b$. First transport $(b',x)$ along $\theta$ to $(b,F(\theta)(x))$, then lift $u$ from that object. This construction gives a quasi-inverse to the comparison functor, so the projection $\int_B F\to B$ is a left fibration. Its fiber at $b$ is the set $F(b)$, making it a [[static-left-fibration|static left fibration]]. Taking $F=\operatorname{id}_{\mathsf{Set}}$ recovers the opening example.

**Undercategories.** Fix $b_0\in B$. The projection from the [[undercategory|undercategory]] $B_{b_0/}$ to $B$ sends each arrow out of $b_0$ to its endpoint. Lifting $u\colon b\to c$ starting at $a\colon b_0\to b$ amounts to completing the triangle below.

![The arrows a from b₀ to b and u from b to c compose to give the dashed arrow from b₀ to c.](#fig-triangle)
*The lift ends at the composite $ua$. The choices of composite and witnessing homotopy form a contractible anima.*

Thus the projection is a left fibration with fiber $\operatorname{Map}_B(b_0,b)$ at $b$.

**Lifts need not be unique.** Let $R$ be a nonzero ring. The projection from the ordinary category $\mathsf{Mod}_R$ of modules to a point is a cocartesian fibration. Identity maps supply cocartesian lifts. But the unique arrow in the base admits at least two lifts starting at $R$,

$$
R\xrightarrow{\operatorname{id}_R}R,\qquad R\xrightarrow{0}0.
$$

Their endpoints are not isomorphic, so the lifts lie in different connected components. This projection is not a left fibration.

## Properties

**Transport.** Let $p\colon E\to B$ be a left fibration and $u\colon b\to c$ a morphism. Starting at $e\in E_b$, lift $u$ and take the endpoint $e'\in E_c$.

![The dashed lift starts at e over b and ends at e′ over c.](#fig-2)
*We specify $e$ and $u$. The lift determines both the dashed arrow and its endpoint.*

To see why this gives a functor, take fibers over $u$ in the defining equivalence. This gives the leftward arrow below.

$$
E_b\xleftarrow[\sim]{s}\operatorname{Ar}(E)_u\xrightarrow{t} E_c.
$$

Composing an inverse of $s$ with $t$ gives the transport functor $u_!\colon E_b\to E_c$. In the undercategory example this is postcomposition with $u$.

**Base change and composition.** Since $\operatorname{Fun}([1],-)$ preserves pullbacks, the defining equivalence persists after base change along any $B'\to B$. If $q\colon B\to C$ is also a left fibration, applying the definition twice gives

$$
\begin{aligned}
\operatorname{Ar}(E)
&\simeq E\times_B\operatorname{Ar}(B)\\
&\simeq E\times_B(B\times_C\operatorname{Ar}(C))\\
&\simeq E\times_C\operatorname{Ar}(C).
\end{aligned}
$$

The composite is the comparison functor for $qp$, so $qp$ too is a left fibration.

**Straightening.** For a small category $B$, let $\mathsf{LFib}(B)$ denote the category of left fibrations with small fibers over $B$ and functors over $B$. The covariant functor $F$ corresponding to $p$ sends $b$ to $E_b$ and $u$ to $u_!$. The [[straightening|straightening]] theorem gives an equivalence

$$
\mathsf{LFib}(B)\simeq\operatorname{Fun}(B,\mathsf{An}).
$$

**Limits and colimits.** The constant diagram at a point corresponds to $\operatorname{id}_B$. Thus natural transformations from this diagram to $F$ correspond to sections of $p$.

![The dashed section σ followed by p is naturally equivalent to the identity of B.](#fig-section)
*A section selects a point in each fiber and specifies how these points are compatible with transport.*

A section consists of a functor $\sigma\colon B\to E$ and a natural equivalence $p\sigma\simeq\operatorname{id}_B$. The anima of sections computes the [[limit|limit]] of $F$,

$$
\lim_B F\simeq\operatorname{Map}_{\mathsf{Cat}_{/B}}(\operatorname{id}_B,p).
$$

Now let $K$ be any anima. Natural transformations from $F$ to a constant diagram $\operatorname{const}_K$ correspond to functors $E\to B\times K$ over $B$. The first component is identified with $p$, leaving an arbitrary functor $E\to K$. Since $K$ is an anima, this functor sends all morphisms to equivalences. The universal property of [[geometric-realization-simplicial|geometric realization]] gives

$$
\begin{aligned}
\operatorname{Map}_{\mathsf{An}}(\operatorname{colim}_B F,K)
&\simeq\operatorname{Map}_{\mathsf{Cat}}(E,K)\\
&\simeq\operatorname{Map}_{\mathsf{An}}(|E|,K).
\end{aligned}
$$

This is natural in $K$, so $\operatorname{colim}_B F\simeq |E|$.

## Connections

Specifying the endpoint of the lift instead gives a [[right-fibration|right fibration]], corresponding to a presheaf $B^{\mathrm{op}}\to\mathsf{An}$. The forgetful functor in the first example is not a right fibration. The transposition of $x_1$ and $x_2$ gives an isomorphism of the pointed sets, but its underlying map is the transposition itself. It does not lie over $\operatorname{id}_X$. With $u$ and the endpoint $(Y,y)$ fixed, the two lifts lie in different connected components.

For instance, pullback along a morphism of schemes $f\colon T\to S$ takes the groupoid of vector bundles and their isomorphisms on $S$ to the corresponding groupoid on $T$. This defines a presheaf of groupoids. Vector bundles and their isomorphisms glue over Zariski open covers, so this presheaf is a stack.

# 图源 / Figure sources

```tikz fig-points
\begin{tikzcd}[column sep=3em,row sep=1.45em]
(X,x_1)\arrow[dr,"u"]\arrow[ddd,bend right=66,dashed,"p"'] &\\
& (Y,y)\arrow[dd,dashed,"p"]\\
(X,x_2)\arrow[ur,"u"']\arrow[d,dashed,"p"']&\\
X\arrow[r,"u"']&Y
\end{tikzcd}
```

```tikz fig-lift
\begin{tikzcd}[column sep=3.5em,row sep=3em]
\{0\}\arrow[r,"e"]\arrow[d,hook,"i_0"']&E\arrow[d,"p"]\\
{[1]}\arrow[r,"u"']\arrow[ur,dashed,"\tilde u"]&B
\end{tikzcd}
```

```tikz fig-square
\begin{tikzcd}[column sep=3.2em,row sep=2.8em]
b\arrow[r,"u"]\arrow[d,"f"']\arrow[dr,"h" description]&c\arrow[d,"g"]\\
b'\arrow[r,"v"']&c'
\end{tikzcd}
```

```tikz fig-triangle
\begin{tikzcd}
& b_0\arrow[dl,"a"']\arrow[dr,dashed,"ua"]&\\
b\arrow[rr,"u"']&& c
\end{tikzcd}
```

```tikz fig-section
\begin{tikzcd}[column sep=3em]
B\arrow[r,dashed,"\sigma"]\arrow[dr,"\operatorname{id}_B"']&E\arrow[d,"p"]\\
&B
\end{tikzcd}
```



```tikz fig-1
\begin{tikzcd}[column sep=3.0em, row sep=2.4em]
\operatorname{Ar}(E) \arrow[r, "\sim", "{(s,p_*)}"'] \arrow[dr, "s"'] & E \times_{B,s} \operatorname{Ar}(B) \arrow[r, "\operatorname{pr}_2"] \arrow[d, "\operatorname{pr}_1"'] \arrow[dr, phantom, "\lrcorner", very near start] & \operatorname{Ar}(B) \arrow[d, "s"] \\
& E \arrow[r, "p"'] & B
\end{tikzcd}
```

```tikz fig-2 zh
\begin{tikzpicture}[x=1cm,y=1cm,line cap=round,line join=round,
  every node/.style={font=\small},
  arr/.style={-{Stealth[length=4.5pt]},line width=0.75pt}]
  \filldraw[fill=teal!8,draw=teal!65!black,line width=0.7pt] (0,1.85) ellipse (0.62cm and 0.92cm);
  \filldraw[fill=teal!8,draw=teal!65!black,line width=0.7pt] (3.4,1.85) ellipse (0.62cm and 0.92cm);
  \node[teal!65!black] at (0,3.05) {\text{纤维} $E_b$};
  \node[teal!65!black] at (3.4,3.05) {\text{纤维} $E_c$};
  \fill[teal!65!black] (0,1.95) circle (1.7pt) node[below=2pt] {$e$};
  \draw[dashed,red!62!black,line width=0.55pt] (3.4,1.95) circle (0.24cm);
  \fill[red!62!black] (3.4,1.95) circle (1.7pt) node[below=3pt] {$e'$};
  \draw[arr,dashed,red!62!black] (0.10,1.98) to[bend left=14] node[above] {$\tilde{u}$} (3.28,1.98);
  \draw[arr] (-1.05,2.25) -- node[left] {$p$} (-1.05,0.45);
  \draw[line width=0.7pt,black!55,rounded corners=2pt] (-0.75,-0.32) rectangle (4.15,0.32);
  \node[black!70] at (4.55,0) {$B$};
  \fill (0,0) circle (1.5pt) node[left=2pt] {$b$};
  \fill (3.4,0) circle (1.5pt) node[right=2pt] {$c$};
  \draw[arr,teal!65!black] (0.12,0) -- node[above] {$u$} (3.28,0);
\end{tikzpicture}
```

```tikz fig-2 en
\begin{tikzpicture}[x=1cm,y=1cm,line cap=round,line join=round,
  every node/.style={font=\small},
  arr/.style={-{Stealth[length=4.5pt]},line width=0.75pt}]
  \filldraw[fill=teal!8,draw=teal!65!black,line width=0.7pt] (0,1.85) ellipse (0.62cm and 0.92cm);
  \filldraw[fill=teal!8,draw=teal!65!black,line width=0.7pt] (3.4,1.85) ellipse (0.62cm and 0.92cm);
  \node[teal!65!black] at (0,3.05) {\text{Fiber} $E_b$};
  \node[teal!65!black] at (3.4,3.05) {\text{Fiber} $E_c$};
  \fill[teal!65!black] (0,1.95) circle (1.7pt) node[below=2pt] {$e$};
  \draw[dashed,red!62!black,line width=0.55pt] (3.4,1.95) circle (0.24cm);
  \fill[red!62!black] (3.4,1.95) circle (1.7pt) node[below=3pt] {$e'$};
  \draw[arr,dashed,red!62!black] (0.10,1.98) to[bend left=14] node[above] {$\tilde{u}$} (3.28,1.98);
  \draw[arr] (-1.05,2.25) -- node[left] {$p$} (-1.05,0.45);
  \draw[line width=0.7pt,black!55,rounded corners=2pt] (-0.75,-0.32) rectangle (4.15,0.32);
  \node[black!70] at (4.55,0) {$B$};
  \fill (0,0) circle (1.5pt) node[left=2pt] {$b$};
  \fill (3.4,0) circle (1.5pt) node[right=2pt] {$c$};
  \draw[arr,teal!65!black] (0.12,0) -- node[above] {$u$} (3.28,0);
\end{tikzpicture}
```
