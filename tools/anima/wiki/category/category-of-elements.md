+++
order = 18
tags = ["GURB","GE9X"]
catalog_order = 21
related = ["grothendieck-construction", "functor", "r-point", "universal-element", "initial-object"]
glossary = ["I:category of elements"]
keywords = ["El(F)", "元素范畴的投影"]

[[references]]
author = "Rune Haugseng"
title = "Yet another introduction to ∞-categories"
url = "https://runegha.folk.ntnu.no/naivecat_web.pdf"
lang = "en"
locators = [{ page = 62, locator = "Theorem 3.4.3" }]
+++

# 元素范畴

设 $R=\mathbb Z/4\mathbb Z$。方程 $t^2=0$ 在 $R$ 中有两个解 $0$ 和 $2$。把所选的解也记下来，就得到两个不同的对象 $(R,0)$ 和 $(R,2)$。恒等同态把每个解送回它自己，却不能把 $2$ 送到 $0$。

一般地，设 $r$ 是交换环 $R$ 中平方为零的元素。沿保幺环同态 $f\colon R\to S$，它的像也是解，因为
$$
f(r)^2=f(r^2)=0.
$$
因此，取方程的解集给出一个[[functor|函子]]
$$
F(R)=\{r\in R\mid r^2=0\},\qquad F(f)(r)=f(r).
$$
把 $R$ 和选定的 $r\in F(R)$ 配成一对 $(R,r)$。从 $(R,r)$ 到 $(S,s)$ 的态射是满足 $f(r)=s$ 的环同态 $f\colon R\to S$。这些对象和态射组成 $F$ 的**元素范畴**。忘掉所选的解，就得到投影到交换环范畴的函子。

在这个例子里，选一个解就是在集合 $F(R)$ 中指定一个基点。若 $F$ 取值于生象，仍然可以这样选点。

## 定义

设 $F\colon\mathcal D\to\mathsf{An}$ 是函子，$U\colon\mathsf{An}_*\to\mathsf{An}$ 忘掉生象的基点。沿 $F$ [[pullback-category|拉回]] $U$，所得的范畴称为 $F$ 的**元素范畴**，记作 $\operatorname{El}(F)$ 或 $\int_{\mathcal D} F$。

![右侧遗忘基点的函子沿下方的 F 拉回，得到左侧的投影。](#fig-def)
*给 $F(d)$ 选定一点 $x$，就得到对象 $(d,x)$。投影 $\pi$ 把它送到 $d$。*

## 等价刻画

给定 $(d,x)$、$(e,y)$ 和态射 $f\colon d\to e$。要让 $F(f)$ 成为保持基点的映射，还须指定一条路径 $\gamma\colon F(f)(x)\simeq y$。因此从 $(d,x)$ 到 $(e,y)$ 的态射由 $f$ 和 $\gamma$ 给出。

让 $f$ 变化，记求值映射为 $\operatorname{ev}_x(f)=F(f)(x)$。由带基点映射的定义，下面是拉回方块。

![映射生象经投影映到从 d 到 e 的映射生象，后者经求值映到 F(e)，右边选出 y。](#fig-1)
*左上角是求值映射在 $y$ 处的纤维。固定 $f$ 后，$\gamma$ 的所有选法组成左边投影在 $f$ 处的纤维。*

## 例子

**经典范畴.** 若 $\mathcal D$ 是经典范畴，且 $F$ 取集合值，则映射生象和函子值都是静止的。给出 $\gamma$ 就相当于要求 $F(f)(x)=y$，因而
$$
\begin{aligned}
&\operatorname{Hom}_{\operatorname{El}(F)}((d,x),(e,y))\\
&\qquad=\{f\colon d\to e\mid F(f)(x)=y\}.
\end{aligned}
$$

**平方为零的元素.** 开头的每个解都能从同一个解得到。取[[dual-numbers|对偶数环]] $A=\mathbb Z[\varepsilon]/(\varepsilon^2)$，其中 $\bar\varepsilon$ 是 $\varepsilon$ 的像。要把 $\bar\varepsilon$ 送到 $r$，环同态 $A\to R$ 就只能是
$$
a+b\bar\varepsilon\longmapsto a\cdot 1_R+br,\qquad a,b\in\mathbb Z.
$$
由于 $r^2=0$，这个赋值确实保持乘法。于是从 $(A,\bar\varepsilon)$ 到每个 $(R,r)$ 都恰有一个态射，即 $(A,\bar\varepsilon)$ 是[[initial-object|始对象]]。

## 性质

**万有元.** 刚才从同一个解得到了每个环上的解。一般地，$(d,x)$ 是 $\operatorname{El}(F)$ 的始对象，当且仅当对每个 $e$，下面的求值映射都是等价。
$$
\operatorname{Map}_{\mathcal D}(d,e)\longrightarrow F(e),
\qquad f\longmapsto F(f)(x).
$$
事实上，求值映射在 $y\in F(e)$ 处的纤维，就是从 $(d,x)$ 到 $(e,y)$ 的映射生象。始对象的条件恰好说这些纤维都可缩，也就是求值映射为等价。由于求值对 $e$ 自然，这时 $d$ 协变地表出 $F$，$x$ 就是对应的[[universal-element|万有元]]。

**限制到域范畴.** 把交换环限制为域，原先有万有解的方程还一定有万有解吗？以 $t^2=2$ 为例。与平方为零的例子一样，指定一个解就唯一确定从 $\mathbb Z[t]/(t^2-2)$ 出发的环同态，所以 $\bar t$ 是交换环上的万有解。若只考虑域，元素范畴中有以下两个对象
$$
(\mathbb Q(\sqrt 2),\sqrt 2),\qquad (\mathbb F_7,3).
$$
这里 $3^2\equiv 2\pmod 7$。域同态保持特征，没有一个域能同时映到这两个域。因此这个元素范畴没有始对象，也就没有域能协变地表出这个解集函子。

**提升.** 考察从 $(d,x)$ 到 $(e,y)$ 的态射时，两个对象都已给定。若只给定 $(d,x)$ 和 $f\colon d\to e$，终点的 $y$ 还能怎样选？最直接的做法是取 $y=F(f)(x)$，让 $\gamma$ 为常值路径。

![下方从 d 到 e 的态射 f 提升为上方从 x 到 F(f)(x) 的虚线。](#fig-2)
*虚线给出一种提升。其余提升还可以在 $F(e)$ 中沿路径移动终点。*

一般地，给出提升就是给出一条从 $F(f)(x)$ 出发的路径，终点便是 $y$。允许终点变化时，每条这样的路径都可以向起点收缩，因此所有提升组成的生象可缩。

事实上，定义中的 $U$ 是仰范畴 $\mathsf{An}_{*/}$ 的投影，因而是[[left-fibration|左纤维化]]。沿 $F$ 拉回，$\pi$ 也是左纤维化。若 $F$ 取集合值，则 $\pi$ 是[[static-left-fibration|静止左纤维化]]。一般函子未必容许这样的提升。例如，沿包含函子 $\{0\}\hookrightarrow [1]$ 无法提升 $0\to 1$，因为 $1$ 上方没有对象。

## 关联

**反直化.** 若 $\mathcal D$ 小，$F\mapsto\operatorname{El}(F)$ 给出[[unstraightening|反直化]]等价
$$
\operatorname{Fun}(\mathcal D,\mathsf{An})
\simeq \mathsf{LFib}(\mathcal D).
$$
右边是 $\mathcal D$ 上的左纤维化范畴。投影 $\pi$ 在 $d$ 处的纤维是 $F(d)$，沿 $f$ 的运输是 $F(f)$。对范畴值函子作相应的构造，就得到 [[grothendieck-construction|Grothendieck 构造]]。

**预层的箭头方向.** 预层 $P\colon\mathcal C^{\mathrm{op}}\to\mathsf{An}$ 的元素范畴投影到 $\mathcal C^{\mathrm{op}}$。要投影到 $\mathcal C$，就取
$$
\mathcal C_{/P}=\operatorname{El}(P)^{\mathrm{op}}.
$$
这时从 $(U,u)$ 到 $(V,v)$ 的态射由 $g\colon U\to V$ 和路径 $P(g)(v)\simeq u$ 给出。若 $P=h_X=\operatorname{Map}_{\mathcal C}(-,X)$，这就给出一个交换三角形。

![从 U 经 g 到 V，再经 v 到 X 的复合同伦于 u。](#fig-point)
*指定的路径就是同伦 $vg\simeq u$。因此 $\mathcal C_{/h_X}$ 等价于俯范畴 $\mathcal C_{/X}$。*

**预层的可表分解.** 设 $\mathcal C$ 小，记 $h_U=\operatorname{Map}_{\mathcal C}(-,U)$。由 [[yoneda-lemma|Yoneda 引理]]，每个 $u\in P(U)$ 给出自然变换 $\widetilde u\colon h_U\to P$。对上面的态射 $g$，把 $P(g)(v)\simeq u$ 也用 Yoneda 引理写出来，就得到下图。

![从 h_U 到 h_V 的变换由 g 诱导，两边到 P 的变换分别对应 u、v。](#fig-cone)
*复合 $\widetilde v\circ h_g$ 对应于 $P(g)(v)$，因此同伦于 $\widetilde u$。*

这些三角形连同高阶相容数据给出以 $P$ 为顶点的余锥。它诱导一个比较态射
$$
L=\operatorname{colim}_{(U,u)\in\mathcal C_{/P}}h_U\longrightarrow P.
$$
由 Yoneda 引理，要证明 $L\to P$ 是等价，只需证明对任意预层 $Q$，沿 $L\to P$ 预复合得到的映射
$$
\operatorname{Map}(P,Q)\longrightarrow\operatorname{Map}(L,Q)
$$
是等价。我们先用余极限 $L$ 的泛性质计算右边的映射生象。从余极限映出时，指标范畴要取反范畴，而 $\mathcal C_{/P}^{\mathrm{op}}=\operatorname{El}(P)$。于是有
$$
\begin{aligned}
\operatorname{Map}(L,Q)
&\simeq\lim_{(U,u)\in\operatorname{El}(P)}
\operatorname{Map}(h_U,Q)\\
&\simeq\lim_{(U,u)\in\operatorname{El}(P)}Q(U)\\
&\simeq\operatorname{Map}(P,Q).
\end{aligned}
$$
第二步用到了 Yoneda 引理。最后一步中，极限的一点为每个 $(U,u)$ 选取 $Q(U)$ 中的一点，并给出沿态射和所有高阶同伦的相容数据。这恰好给出从 $\operatorname{El}(P)$ 到 $\operatorname{El}(Q)$ 的函子，与到 $\mathcal C^{\mathrm{op}}$ 的投影相容。由直化，所有这样的函子组成的生象等价于 $\operatorname{Map}(P,Q)$。

从下往上看，给定 $P\to Q$，就是把它接在每个 $\widetilde u\colon h_U\to P$ 后面。因此这串等价的逆正是沿 $L\to P$ 预复合得到的映射。由 Yoneda 引理，$L\to P$ 是等价。

例如，把概形 $X$ 看作仿射概形上的点函子。在足够大的宇宙中，以上公式给出
$$
X\simeq\operatorname{colim}_{(\operatorname{Spec}R,u)\in\mathsf{Aff}_{/X}}
h_{\operatorname{Spec}R}.
$$
这里的余极限在预层范畴中取。指标范畴的对象是所有 [[r-point|$R$-点]] $u\colon\operatorname{Spec}R\to X$，其中 $R$ 遍及交换环，不要求 $u$ 是开浸入。

# category of elements

The equation $t^2=0$ has two solutions in $R=\mathbb Z/4\mathbb Z$, namely $0$ and $2$. Recording the chosen solution gives two distinct objects, $(R,0)$ and $(R,2)$. The identity homomorphism preserves each solution but does not send $2$ to $0$.

More generally, let $r$ be a square-zero element of a commutative ring $R$. A unital ring homomorphism $f\colon R\to S$ takes $r$ to another solution, since
$$
f(r)^2=f(r^2)=0.
$$
The solution sets thus form a [[functor|functor]]
$$
F(R)=\{r\in R\mid r^2=0\},\qquad F(f)(r)=f(r).
$$
Take as objects pairs $(R,r)$ with $r\in F(R)$. A morphism from $(R,r)$ to $(S,s)$ is a ring homomorphism $f\colon R\to S$ with $f(r)=s$. These objects and morphisms form the **category of elements** of $F$. Forgetting the solution gives a projection to the category of commutative rings.

Here choosing a solution amounts to specifying a basepoint of the set $F(R)$. We can still choose basepoints when $F$ takes values in animae.

## Definition

Let $F\colon\mathcal D\to\mathsf{An}$ be a functor. The **category of elements** of $F$, denoted by $\operatorname{El}(F)$ or $\int_{\mathcal D} F$, is the [[pullback-category|pullback]] along $F$ of the functor $U\colon\mathsf{An}_*\to\mathsf{An}$ that forgets the basepoint.

![Pulling back the forgetful functor U along F gives the projection on the left.](#fig-def)
*Choosing a point $x$ of $F(d)$ gives an object $(d,x)$. The projection $\pi$ sends it to $d$.*

## Equivalent characterizations

Fix $(d,x)$, $(e,y)$ and a map $f\colon d\to e$. To make $F(f)$ a pointed map we must choose a path $\gamma\colon F(f)(x)\simeq y$. A morphism from $(d,x)$ to $(e,y)$ thus consists of $f$ and $\gamma$.

As $f$ varies, write $\operatorname{ev}_x(f)=F(f)(x)$ for evaluation at $x$. The description of pointed maps gives a pullback square.

![The mapping anima projects to the maps from d to e. Evaluation at x forms the bottom edge, and the right edge selects y.](#fig-1)
*The upper left corner is the fiber of evaluation over $y$. For fixed $f$, the choices of $\gamma$ form the fiber of the left projection over $f$.*

## Examples

**Ordinary categories.** If $\mathcal D$ is ordinary and $F$ is set-valued, both the mapping animae and the values of $F$ are static. Specifying $\gamma$ amounts to requiring $F(f)(x)=y$. Thus
$$
\begin{aligned}
&\operatorname{Hom}_{\operatorname{El}(F)}((d,x),(e,y))\\
&\qquad=\{f\colon d\to e\mid F(f)(x)=y\}.
\end{aligned}
$$

**Square-zero elements.** All the solutions in the introduction come from a single one. In the [[dual-numbers|ring of dual numbers]] $A=\mathbb Z[\varepsilon]/(\varepsilon^2)$, let $\bar\varepsilon$ be the class of $\varepsilon$. A ring homomorphism $A\to R$ taking $\bar\varepsilon$ to $r$ must have the form
$$
a+b\bar\varepsilon\longmapsto a\cdot 1_R+br,\qquad a,b\in\mathbb Z.
$$
Since $r^2=0$, this formula respects multiplication. There is exactly one morphism from $(A,\bar\varepsilon)$ to each $(R,r)$, so $(A,\bar\varepsilon)$ is [[initial-object|initial]].

## Properties

**Universal elements.** In general, $(d,x)$ is an initial object of $\operatorname{El}(F)$ if and only if the evaluation map
$$
\operatorname{Map}_{\mathcal D}(d,e)\longrightarrow F(e),
\qquad f\longmapsto F(f)(x)
$$
is an equivalence for every $e$. Indeed, the fiber over $y\in F(e)$ is the anima of maps from $(d,x)$ to $(e,y)$. Initiality says precisely that all these fibers are contractible, hence that evaluation is an equivalence. Since evaluation is natural in $e$, the object $d$ then corepresents $F$ and $x$ is the corresponding [[universal-element|universal element]].

**Restricting to fields.** If an equation has a universal solution over commutative rings, must it have one over fields? Take $t^2=2$. As in the square-zero example, specifying a solution amounts to specifying a homomorphism from $\mathbb Z[t]/(t^2-2)$, so $\bar t$ is a universal solution over commutative rings. Over fields the category of elements contains the two objects
$$
(\mathbb Q(\sqrt 2),\sqrt 2),\qquad (\mathbb F_7,3).
$$
Here $3^2\equiv 2\pmod 7$. Field homomorphisms preserve characteristic, so no field can map to both fields. The category of elements has no initial object, so the solution functor on fields is not corepresentable.

**Lifts.** In describing maps from $(d,x)$ to $(e,y)$ we fixed both objects. What if we fix only $(d,x)$ and $f\colon d\to e$? One choice is to take $y=F(f)(x)$ and let $\gamma$ be the constant path.

![The dashed arrow lifts f from the point x over d to the point F(f)(x) over e.](#fig-2)
*The dashed arrow gives one lift. Other lifts allow the endpoint to move along paths in $F(e)$.*

In general, a lift amounts to a path starting at $F(f)(x)$, with $y$ as its endpoint. When the endpoint is free, such paths contract to the constant path at the starting point. Thus the anima of all lifts is contractible.

In fact $U$ in the definition is the projection from the undercategory $\mathsf{An}_{*/}$, hence a [[left-fibration|left fibration]]. Its pullback $\pi$ along $F$ is therefore a left fibration as well. For set-valued $F$, the projection $\pi$ is a [[static-left-fibration|static left fibration]]. A general functor need not admit such lifts. For example, $0\to1$ has no lift along $\{0\}\hookrightarrow [1]$ because there is no object over $1$.

## Connections

**Unstraightening.** For $\mathcal D$ small, $F\mapsto\operatorname{El}(F)$ gives the [[unstraightening|unstraightening]] equivalence
$$
\operatorname{Fun}(\mathcal D,\mathsf{An})
\simeq \mathsf{LFib}(\mathcal D).
$$
The right side is the category of left fibrations over $\mathcal D$. The fiber of $\pi$ over $d$ is $F(d)$, and transport along $f$ is $F(f)$. The corresponding construction for category-valued functors is the [[grothendieck-construction|Grothendieck construction]].

**Variance for presheaves.** For a presheaf $P\colon\mathcal C^{\mathrm{op}}\to\mathsf{An}$, the category of elements projects to $\mathcal C^{\mathrm{op}}$. To obtain a projection to $\mathcal C$, take
$$
\mathcal C_{/P}=\operatorname{El}(P)^{\mathrm{op}}.
$$
A morphism from $(U,u)$ to $(V,v)$ now consists of a map $g\colon U\to V$ and a path $P(g)(v)\simeq u$. For $P=h_X=\operatorname{Map}_{\mathcal C}(-,X)$ this gives a commutative triangle.

![The composite of g from U to V with v from V to X is homotopic to u.](#fig-point)
*The specified path is a homotopy $vg\simeq u$. Thus $\mathcal C_{/h_X}$ is equivalent to the overcategory $\mathcal C_{/X}$.*

**Presheaves as colimits of representables.** Suppose $\mathcal C$ is small and write $h_U=\operatorname{Map}_{\mathcal C}(-,U)$. By the [[yoneda-lemma|Yoneda lemma]], each $u\in P(U)$ gives a natural transformation $\widetilde u\colon h_U\to P$. For the morphism $g$ above, the Yoneda lemma turns the path $P(g)(v)\simeq u$ into a commutative triangle.

![The map from h_U to h_V is induced by g. The maps to P correspond to u and v.](#fig-cone)
*The composite $\widetilde v\circ h_g$ corresponds to $P(g)(v)$ and is therefore homotopic to $\widetilde u$.*

These triangles and their higher coherences form a cocone with vertex $P$. It induces a comparison map
$$
L=\operatorname{colim}_{(U,u)\in\mathcal C_{/P}}h_U\longrightarrow P.
$$
By the Yoneda lemma, it suffices to show that precomposition with $L\to P$ induces an equivalence
$$
\operatorname{Map}(P,Q)\longrightarrow\operatorname{Map}(L,Q)
$$
for every presheaf $Q$. To compute the right-hand side, use the universal property of the colimit $L$. Mapping out of a colimit reverses the indexing category. Here $\mathcal C_{/P}^{\mathrm{op}}=\operatorname{El}(P)$, so we obtain
$$
\begin{aligned}
\operatorname{Map}(L,Q)
&\simeq\lim_{(U,u)\in\operatorname{El}(P)}
\operatorname{Map}(h_U,Q)\\
&\simeq\lim_{(U,u)\in\operatorname{El}(P)}Q(U)\\
&\simeq\operatorname{Map}(P,Q).
\end{aligned}
$$
The second step uses the Yoneda lemma. For the last step, a point of the limit picks out a point of $Q(U)$ for each $(U,u)$, coherently along all arrows and higher homotopies. These data specify a functor from $\operatorname{El}(P)$ to $\operatorname{El}(Q)$ over $\mathcal C^{\mathrm{op}}$. By straightening, the anima of such functors is equivalent to $\operatorname{Map}(P,Q)$.

Reading the equivalences in reverse, we postcompose each $\widetilde u\colon h_U\to P$ with the given map $P\to Q$. Thus the inverse equivalence is precisely precomposition with $L\to P$. By the Yoneda lemma, $L\to P$ is an equivalence.

For instance, view a scheme $X$ as its functor of points on affine schemes. Working in a sufficiently large universe, we obtain
$$
X\simeq\operatorname{colim}_{(\operatorname{Spec}R,u)\in\mathsf{Aff}_{/X}}
h_{\operatorname{Spec}R}.
$$
This colimit is taken in presheaves. The indexing category ranges over all [[r-point|$R$-points]] $u\colon\operatorname{Spec}R\to X$ as $R$ varies over commutative rings. We do not require $u$ to be an open immersion.

# 图源 / Figure sources

```tikz fig-def
\begin{tikzcd}[column sep=3em]
\int_{\mathcal D}F \arrow[r] \arrow[d,"\pi"'] \arrow[dr, phantom, "\lrcorner", very near start] & \mathsf{An}_* \arrow[d,"U"] \\
\mathcal D \arrow[r,"F"'] & \mathsf{An}
\end{tikzcd}
```

```tikz fig-1
\begin{tikzcd}[row sep=2.5em, column sep=3.8em]
{\operatorname{Map}_{\int_{\mathcal{D}} F}((d,x),(e,y))} \arrow[r] \arrow[d, "{\pi}"'] \arrow[dr, phantom, "\lrcorner", very near start] & {*} \arrow[d, "{y}"] \\
{\operatorname{Map}_{\mathcal{D}}(d,e)} \arrow[r, "{\operatorname{ev}_x}"'] & {F(e)}
\end{tikzcd}
```

```tikz fig-2 zh
\begin{tikzpicture}[scale=0.95]
  \node[text=teal!65!black] at (-1.45,1.85) {$\int_{\mathcal{D}} F$};
  \node[text=black!75] at (-1.45,0) {$\mathcal{D}$};
  \filldraw[fill=teal!8, draw=teal!65!black, semithick] (0,1.85) ellipse (0.65 and 0.82);
  \node[text=teal!65!black, font=\small] at (0,2.92) {$F(d)$};
  \fill[teal!65!black] (0.15,1.85) circle (2pt);
  \node[anchor=east, text=teal!65!black] at (0.08,1.85) {$x$};
  \filldraw[fill=teal!8, draw=teal!65!black, semithick] (3.6,1.85) ellipse (0.95 and 0.82);
  \node[text=teal!65!black, font=\small] at (3.6,2.92) {$F(e)$};
  \fill[red!62!black] (3.0,1.85) circle (2pt);
  \node[anchor=west, text=red!62!black, font=\small] at (3.06,1.85) {$F(f)(x)$};
  \draw[->, thick, dashed, red!62!black] (0.26,1.85) -- node[above, font=\small] {$\text{提升}$} (2.89,1.85);
  \draw[->, black!55] (0,0.92) -- node[left, font=\small] {$\pi$} (0,0.30);
  \draw[->, black!55] (3.6,0.92) -- node[right, font=\small] {$\pi$} (3.6,0.30);
  \node (d) at (0,0) {$d$};
  \node (e) at (3.6,0) {$e$};
  \draw[->, thick, teal!65!black] (d) -- node[below] {$f$} (e);
\end{tikzpicture}
```

```tikz fig-2 en
\begin{tikzpicture}[scale=0.95]
  \node[text=teal!65!black] at (-1.45,1.85) {$\int_{\mathcal{D}} F$};
  \node[text=black!75] at (-1.45,0) {$\mathcal{D}$};
  \filldraw[fill=teal!8, draw=teal!65!black, semithick] (0,1.85) ellipse (0.65 and 0.82);
  \node[text=teal!65!black, font=\small] at (0,2.92) {$F(d)$};
  \fill[teal!65!black] (0.15,1.85) circle (2pt);
  \node[anchor=east, text=teal!65!black] at (0.08,1.85) {$x$};
  \filldraw[fill=teal!8, draw=teal!65!black, semithick] (3.6,1.85) ellipse (0.95 and 0.82);
  \node[text=teal!65!black, font=\small] at (3.6,2.92) {$F(e)$};
  \fill[red!62!black] (3.0,1.85) circle (2pt);
  \node[anchor=west, text=red!62!black, font=\small] at (3.06,1.85) {$F(f)(x)$};
  \draw[->, thick, dashed, red!62!black] (0.26,1.85) -- node[above, font=\small] {$\text{lift}$} (2.89,1.85);
  \draw[->, black!55] (0,0.92) -- node[left, font=\small] {$\pi$} (0,0.30);
  \draw[->, black!55] (3.6,0.92) -- node[right, font=\small] {$\pi$} (3.6,0.30);
  \node (d) at (0,0) {$d$};
  \node (e) at (3.6,0) {$e$};
  \draw[->, thick, teal!65!black] (d) -- node[below] {$f$} (e);
\end{tikzpicture}
```

```tikz fig-point
\begin{tikzcd}[row sep=1.8em]
U \arrow[rr,"g"] \arrow[dr,"u"'] && V \arrow[dl,"v"]\\
& X
\end{tikzcd}
```

```tikz fig-cone
\begin{tikzcd}[column sep=2.4em,row sep=1.8em]
h_U\arrow[rr,"h_g"]\arrow[dr,"\widetilde u"'] && h_V\arrow[dl,"\widetilde v"]\\
& P
\end{tikzcd}
```
