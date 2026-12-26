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

设 $r$ 是交换环 $R$ 中平方为零的元素。沿保幺环同态 $f\colon R\to S$ 把 $r$ 映到 $S$ 中，所得的元素仍然满足同一个方程，因为
$$
f(r)^2=f(r^2)=0.
$$
因此，取方程的解集给出一个[[functor|函子]]
$$
F(R)=\{r\in R\mid r^2=0\},\qquad F(f)(r)=f(r).
$$
给 $R$ 配上一个解，就是在 $F(R)$ 中选一点。把这样的二元组 $(R,r)$ 当作对象，要求态射 $f\colon(R,r)\to(S,s)$ 是满足 $f(r)=s$ 的环同态，就得到 $F$ 的**元素范畴**。忘掉所选的解，就能从这个范畴投影到交换环范畴。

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

**平方为零的元素.** 开头的每个解都能从同一个解得到。取对偶数环 $A=\mathbb Z[\varepsilon]/(\varepsilon^2)$，其中 $\bar\varepsilon$ 是 $\varepsilon$ 的像。要把 $\bar\varepsilon$ 送到 $r$，环同态 $A\to R$ 就只能是
$$
a+b\bar\varepsilon\longmapsto a\cdot 1_R+br,\qquad a,b\in\mathbb Z.
$$
由于 $r^2=0$，这个赋值确实保持乘法。于是从 $(A,\bar\varepsilon)$ 到每个 $(R,r)$ 都恰有一个态射，即 $(A,\bar\varepsilon)$ 是[[initial-object|始对象]]。

## 性质

**万有元.** 一般地，$(d,x)$ 是始对象，当且仅当对每个 $e$，以下求值映射都是等价。
$$
\operatorname{Map}_{\mathcal D}(d,e)\longrightarrow F(e),
\qquad f\longmapsto F(f)(x)
$$
这就是说，$d$ 协变地表出 $F$，$x$ 是对应的[[universal-element|万有元]]。事实上，始对象的条件正是上图左上角的生象对每个 $(e,y)$ 都可缩。生象之间的映射是等价当且仅当它在每一点处的纤维都可缩。

**限制到域范畴.** 方程 $t^2=2$ 在交换环上有万有解 $(\mathbb Z[t]/(t^2-2),\bar t)$。若只考虑域，元素范畴中仍有以下两个对象
$$
(\mathbb Q(\sqrt 2),\sqrt 2),\qquad (\mathbb F_7,3).
$$
这里 $3^2\equiv 2\pmod 7$。域同态保持特征，没有一个域能同时映到这两个域。因此这个元素范畴没有始对象，域上的解集函子不可表。

**提升.** 回到一般的 $F$。给定起点 $(d,x)$ 和 $f\colon d\to e$，若允许终点变化，总能取 $y=F(f)(x)$ 和常值路径。

![下方从 d 到 e 的态射 f 提升为上方从 x 到 F(f)(x) 的虚线。](#fig-2)
*虚线给出一种提升。其余提升还可以在 $F(e)$ 中沿路径移动终点。*

所有提升组成的生象可缩，因为从 $F(f)(x)$ 出发的路径都可以向起点收缩。

事实上，定义中的 $U$ 是仰范畴 $\mathsf{An}_{*/}$ 的投影，因而是[[left-fibration|左纤维化]]。沿 $F$ 拉回，$\pi$ 也是左纤维化。若 $F$ 取集合值，它就是[[static-left-fibration|静止左纤维化]]。一般函子未必容许这样的提升，例如沿 $\{0\}\hookrightarrow [1]$ 就无法提升 $0\to 1$。

## 关联

**反直化.** 若 $\mathcal D$ 小，$F\mapsto\operatorname{El}(F)$ 给出[[unstraightening|反直化]]等价
$$
\operatorname{Fun}(\mathcal D,\mathsf{An})
\simeq \mathsf{LFib}(\mathcal D).
$$
右边是 $\mathcal D$ 上的左纤维化范畴。投影 $\pi$ 在 $d$ 处的纤维是 $F(d)$，沿 $f$ 的运输是 $F(f)$。对范畴值函子作相应的构造，就得到[[grothendieck-construction|Grothendieck 构造]]。

**预层的箭头方向.** 预层 $P\colon\mathcal C^{\mathrm{op}}\to\mathsf{An}$ 的元素范畴投影到 $\mathcal C^{\mathrm{op}}$。要投影到 $\mathcal C$，就取
$$
\mathcal C_{/P}=\operatorname{El}(P)^{\mathrm{op}}.
$$
这时从 $(U,u)$ 到 $(V,v)$ 的态射由 $g\colon U\to V$ 和路径 $P(g)(v)\simeq u$ 给出。若 $P=h_X=\operatorname{Map}_{\mathcal C}(-,X)$，这就给出一个交换三角形。

![从 U 经 g 到 V，再经 v 到 X 的复合同伦于 u。](#fig-point)
*指定的路径就是同伦 $vg\simeq u$。因此 $\mathcal C_{/h_X}$ 等价于俯范畴 $\mathcal C_{/X}$。*

**预层的可表分解.** 设 $\mathcal C$ 小。由 [[yoneda-lemma|Yoneda 引理]]，每一点 $u\in P(U)$ 给出自然变换 $h_U\to P$。它们组成余锥，诱导等价
$$
\operatorname{colim}_{(U,u)\in\mathcal C_{/P}}h_U\simeq P.
$$
事实上，从余极限映到预层 $Q$ 时，指标范畴要取反范畴。再用一次 Yoneda 引理，便得到
$$
\begin{aligned}
&\operatorname{Map}\Bigl(\operatorname{colim}_{(U,u)\in\mathcal C_{/P}}h_U,Q\Bigr)\\
&\qquad\simeq\lim_{(U,u)\in\operatorname{El}(P)}Q(U).
\end{aligned}
$$
右边的一点就是为每个 $(U,u)$ 选取 $Q(U)$ 中的一点，并给出沿态射和所有高阶同伦的相容数据。这些选择及其相容数据恰好给出从 $\operatorname{El}(P)$ 到 $\operatorname{El}(Q)$ 的函子，使它与到 $\mathcal C^{\mathrm{op}}$ 的投影相容。由直化，这又等价于给出自然变换 $P\to Q$。

例如，把概形 $X$ 看作仿射概形上的点函子。在足够大的宇宙中，以上公式给出
$$
X\simeq\operatorname{colim}_{(\operatorname{Spec}R,u)\in\mathsf{Aff}_{/X}}
h_{\operatorname{Spec}R}.
$$
这里的余极限在预层范畴中取，指标遍及所有[[r-point|仿射点]] $u\colon\operatorname{Spec}R\to X$，其中也包括并非开浸入的态射。

# category of elements

Let $r$ be a square-zero element of a commutative ring $R$. A unital ring homomorphism $f\colon R\to S$ takes $r$ to a solution of the same equation in $S$, since
$$
f(r)^2=f(r^2)=0.
$$
The solution sets thus form a [[functor|functor]]
$$
F(R)=\{r\in R\mid r^2=0\},\qquad F(f)(r)=f(r).
$$
Choosing a solution over $R$ means choosing a point of $F(R)$. Take the pairs $(R,r)$ as objects and the ring homomorphisms preserving the chosen solutions as morphisms. This gives the **category of elements** of $F$. Forgetting the solution gives a projection to the category of commutative rings.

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

**Square-zero elements.** All the solutions in the introduction come from a single one. In the ring of dual numbers $A=\mathbb Z[\varepsilon]/(\varepsilon^2)$, let $\bar\varepsilon$ be the class of $\varepsilon$. A ring homomorphism $A\to R$ taking $\bar\varepsilon$ to $r$ must have the form
$$
a+b\bar\varepsilon\longmapsto a\cdot 1_R+br,\qquad a,b\in\mathbb Z.
$$
Since $r^2=0$, this formula respects multiplication. There is exactly one morphism from $(A,\bar\varepsilon)$ to each $(R,r)$, so $(A,\bar\varepsilon)$ is [[initial-object|initial]].

## Properties

**Universal elements.** In general, $(d,x)$ is initial if and only if the map
$$
\operatorname{Map}_{\mathcal D}(d,e)\longrightarrow F(e),
\qquad f\longmapsto F(f)(x)
$$
is an equivalence for every $e$. In other words, $d$ represents $F$ covariantly and $x$ is its [[universal-element|universal element]]. Indeed, initiality says that the upper left corner in the square is contractible for every $(e,y)$. A map of animae is an equivalence precisely when all its fibers are contractible.

**Restricting to fields.** Over commutative rings the equation $t^2=2$ has a universal solution $(\mathbb Z[t]/(t^2-2),\bar t)$. If we consider only fields, the category of elements still contains
$$
(\mathbb Q(\sqrt 2),\sqrt 2),\qquad (\mathbb F_7,3).
$$
Here $3^2\equiv 2\pmod 7$. Field homomorphisms preserve characteristic, so no field can map to both fields. The category of elements has no initial object and the solution functor on fields is not representable.

**Lifts.** Return to a general $F$. Fix the starting object $(d,x)$ and the map $f\colon d\to e$, but let the endpoint vary. We can always take $y=F(f)(x)$ with the constant path.

![The dashed arrow lifts f from the point x over d to the point F(f)(x) over e.](#fig-2)
*The dashed arrow gives one lift. Other lifts allow the endpoint to move along paths in $F(e)$.*

All the lifts form a contractible anima, since paths starting at $F(f)(x)$ contract to the constant path there.

In fact $U$ in the definition is the projection from the undercategory $\mathsf{An}_{*/}$, hence a [[left-fibration|left fibration]]. Its pullback $\pi$ along $F$ is therefore a left fibration as well. For set-valued $F$ it is a [[static-left-fibration|static left fibration]]. A general functor need not admit such lifts. For example, $0\to1$ has no lift along $\{0\}\hookrightarrow [1]$.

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

**Presheaves as colimits of representables.** Suppose $\mathcal C$ is small. By the [[yoneda-lemma|Yoneda lemma]], each point $u\in P(U)$ gives a natural transformation $h_U\to P$. These form a cocone inducing an equivalence
$$
\operatorname{colim}_{(U,u)\in\mathcal C_{/P}}h_U\simeq P.
$$
Indeed, mapping the colimit into a presheaf $Q$ reverses the indexing category. Another application of the Yoneda lemma gives
$$
\begin{aligned}
&\operatorname{Map}\Bigl(\operatorname{colim}_{(U,u)\in\mathcal C_{/P}}h_U,Q\Bigr)\\
&\qquad\simeq\lim_{(U,u)\in\operatorname{El}(P)}Q(U).
\end{aligned}
$$
A point on the right selects a point of $Q(U)$ for each $(U,u)$, coherently along all arrows and higher homotopies. This is a functor from $\operatorname{El}(P)$ to $\operatorname{El}(Q)$ over $\mathcal C^{\mathrm{op}}$, which by straightening amounts to a natural transformation $P\to Q$.

For instance, view a scheme $X$ as its functor of points on affine schemes. Working in a sufficiently large universe, we obtain
$$
X\simeq\operatorname{colim}_{(\operatorname{Spec}R,u)\in\mathsf{Aff}_{/X}}
h_{\operatorname{Spec}R}.
$$
This colimit is taken in presheaves and ranges over all [[r-point|affine points]] $u\colon\operatorname{Spec}R\to X$, including maps that are not open immersions.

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
