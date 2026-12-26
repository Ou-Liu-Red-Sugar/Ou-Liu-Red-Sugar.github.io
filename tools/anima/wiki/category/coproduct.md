+++
order = 15
catalog_order = 362
related = ["product", "colimit", "pushout", "wedge", "tensor-product"]
tags = ["GAQS", "G3UZ", "GM7E", "G1PT"]
keywords = ["不交并", "无交并", "disjoint union", "余幂", "copower", "fold map", "折叠映射"]
+++

# 余积

设 $X=\{0,1\}$，$Y=\{1,2\}$。给定函数 $f\colon X\to T$ 和 $g\colon Y\to T$，能否把它们拼成一个函数？若 $f(1)\ne g(1)$，就不能在并集 $X\cup Y$ 上这样做，因为 $1$ 只能有一个像。

若给每个元素标明它来自哪个集合，两个集合中的 $1$ 就能各留一份。这样得到的集合叫作不交并，
$$
X\amalg Y=\{(0,1),(1,1),(1,2),(2,2)\}.
$$

![上排来自 X 的 1 和下排来自 Y 的 1 分别映到 T 中不同的 a 和 b。](#fig-2)
*第二个坐标标明出处，$i_X(x)=(x,1)$，$i_Y(y)=(y,2)$。可以把 $(1,1)$ 送到 $f(1)$，把 $(1,2)$ 送到 $g(1)$。*

这样，无论 $f,g$ 怎样取值，都能唯一地拼成一个从 $X\amalg Y$ 到 $T$ 的函数。**余积**把不交并的这个性质推广到一般范畴。

## 定义

设 $I$ 是小集合，$(X_i)_{i\in I}$ 是范畴 $\mathcal C$ 中的一族对象。这族对象的**余积**是对象 $P$ 连同一族态射 $\iota_i\colon X_i\to P$，使得对每个 $T\in\mathcal C$，下列映射都是等价。
$$
\begin{aligned}
\operatorname{Map}_{\mathcal C}(P,T)
&\longrightarrow\prod_{i\in I}\operatorname{Map}_{\mathcal C}(X_i,T),\\
h&\longmapsto(h\circ\iota_i)_{i\in I}.
\end{aligned}
$$
记 $P=\coprod_{i\in I}X_i$。两个对象 $X,Y$ 的余积记作 $X\amalg Y$。

## 等价刻画

把 $I$ 看成离散范畴，它只有恒等态射。给图表 $i\mapsto X_i$ 作余锥，只需分别给出从各个 $X_i$ 到顶点的态射。所以这个图表的[[colimit|余极限]]就是这族对象的余积。

以二元余积为例。给定 $f\colon X\to T$ 和 $g\colon Y\to T$，要补出图中的虚线，使两个三角形都交换。

![从 X 和 Y 到 T 的态射经由两条结构映射和虚线 h 分解。](#fig-1)
*虚线 $h$ 连同 $h i_X\simeq f$、$h i_Y\simeq g$ 这两条同伦，给出定义中映射在 $(f,g)$ 处的纤维的一点。*

由定义，这个纤维对每一对 $(f,g)$ 都可缩。

## 例子

**经典范畴.** 映射生象都是静止的，所以给出图中的两条同伦就相当于要求以下两个等式成立
$$
h i_X=f,\qquad h i_Y=g.
$$
满足这两个等式的 $h$ 恰有一个。在集合范畴中，这就是开头由 $f,g$ 拼成的函数。

**生象.** 生象的余积也是不交并。来自不同余积项的点之间没有路径，所以在各项上指定映射时，无须再指定连接它们的路径。

**交换代数.** 设 $k$ 是交换环。在含幺交换 $k$-代数的经典范畴中，给定 $f\colon A\to T$ 和 $g\colon B\to T$，乘法给出 $k$-双线性映射 $(a,b)\mapsto f(a)g(b)$，从而在模的[[tensor-product|张量积]]上确定线性映射
$$
h\colon A\otimes_k B\longrightarrow T,\qquad
a\otimes b\longmapsto f(a)g(b).
$$
由于 $T$ 交换，$h$ 保乘法，且 $h(1\otimes1)=1$。沿 $a\mapsto a\otimes1$ 和 $b\mapsto 1\otimes b$ 限制 $h$，就得到 $f,g$。反过来，等式 $a\otimes b=(a\otimes1)(1\otimes b)$ 说明这两个限制决定了 $h$。因此，张量积配上通常的乘法后就是交换 $k$-代数的余积。

**取谱.** 取谱会把箭头反向，所以代数的余积给出仿射概形在 $\operatorname{Spec} k$ 上的积。
$$
\operatorname{Spec}(A\otimes_k B)
\cong\operatorname{Spec} A\times_{\operatorname{Spec} k}\operatorname{Spec} B.
$$
那么，仿射概形的余积对应什么环？在直积环 $A\times B$ 中，幂等元 $(1,0)$ 和 $(0,1)$ 的积为零，和为 $1$。它们给出的两个主开集互不相交，合起来覆盖整个谱。分别在这两个元素处局部化，得到 $A$ 和 $B$，故
$$
\operatorname{Spec}(A\times B)
\cong\operatorname{Spec} A\amalg\operatorname{Spec} B.
$$
例如当 $k$ 是域时，$k\otimes_k k\cong k$ 没有非平凡的幂等元，而 $k\times k$ 有。

**模.** 给定一族 $R$-模同态 $f_i\colon M_i\to N$，可以把它们合成直和上的同态
$$
\bigoplus_{i\in I}M_i\longrightarrow N,\qquad
(m_i)_{i\in I}\longmapsto\sum_{i\in I}f_i(m_i).
$$
直和中的元素只有有限个非零分量，所以上式是有限和。每个元素都是各分量之和，这也说明同态由各个 $f_i$ 唯一确定。故模的余积是直和。

对于有限族，直和也是[[product|积]]。对于无穷族，典范映射却未必满射。例如 $(1,1,\ldots)$ 属于下式右端，却不在左端的像中。
$$
\bigoplus_{n\ge 0}\mathbb Z\hookrightarrow\prod_{n\ge 0}\mathbb Z.
$$

## 性质

**折叠映射.** 在二元余积的图中取 $X=Y=T$，并令 $f,g$ 都是恒等态射。此时虚线给出折叠映射 $\nabla\colon X\amalg X\to X$。在模范畴里，这就是加法。

**运算律.** 设 $\mathcal C$ 有有限余积。空余积是[[initial-object|始对象]] $0$。对下面每一行，分别从等价号两边的对象映到任意 $T$。由泛性质，两边给出的映射生象是同一族生象的积，故有典范等价
$$
\begin{aligned}
X\amalg 0&\simeq X,\\
X\amalg Y&\simeq Y\amalg X,\\
(X\amalg Y)\amalg Z&\simeq X\amalg(Y\amalg Z).
\end{aligned}
$$
左伴随保持余极限，因而保持一切存在的余积。

**双积.** 在 [[abelian-category|Abel 范畴]]和[[stable-category|稳定范畴]]中，从有限余积到有限积的典范态射是等价。这个态射的对角分量是恒等态射，其余分量都是零态射。这样兼作积与余积的对象称为双积。导出范畴 $\mathcal D(R)$ 和谱范畴 $\mathsf{Sp}$ 都是这样的例子。

**余幂.** 对同一对象 $X$ 取 $I$ 份余积，就是以集合 $I$ 为指标的常值图表的余极限。把指标换成小生象 $K$，若这个余极限存在，就称为余幂。
$$
K\otimes X=\operatorname{colim}_{K} X.
$$
记 $M=\operatorname{Map}_{\mathcal C}(X,T)$。此时各点选出的态射还要沿 $K$ 中的路径及更高同伦相容，具体写成
$$
\operatorname{Map}_{\mathcal C}(K\otimes X,T)
\simeq\operatorname{Map}_{\mathsf{An}}(K,M).
$$

## 关联

**推出.** 回到开头的两个集合。如果要求 $f(1)=g(1)$，便可把两份 $1$ 认作同一点。这时得到的是并集，即沿交集 $A=\{1\}$ 作的[[pushout|推出]]。

![X 和 Y 沿 A 的两条映射推出，右下角为推出对象。](#fig-3)
*若把 $A$ 换成始对象，便无须再把任何两个元素认作同一点，右下角就变成余积。*

在一般范畴中，从推出映到 $T$ 时，除了 $f,g$，还要给出两者沿 $A$ 的限制之间的同伦。若 $A$ 为始对象，这些同伦组成可缩生象，故只需给出 $f,g$。

**楔和.** 在带基点生象和带基点母题空间中，余积是[[wedge|楔和]] $X\vee Y$。在相应的不带基点范畴中，可以沿两条基点映射作推出得到它。

![左上角的单点沿两条基点映射分别映入 X 和 Y，推出为楔和。](#fig-4)
*方块指定了同伦 $i_X x_0\simeq i_Y y_0$。取其中任一复合作为楔和的基点。*

# coproduct

Let $X=\{0,1\}$ and $Y=\{1,2\}$. Can we combine two functions $f\colon X\to T$ and $g\colon Y\to T$ into one? If $f(1)\ne g(1)$, no function on the union $X\cup Y$ can do this, since $1$ must have a single image.

Mark each element with the set it came from. This keeps the two copies of $1$ separate and gives the disjoint union
$$
X\amalg Y=\{(0,1),(1,1),(1,2),(2,2)\}.
$$

![The copy of 1 from X maps to a, while the copy from Y maps to a different element b of T.](#fig-2)
*The second coordinate records the summand, with $i_X(x)=(x,1)$ and $i_Y(y)=(y,2)$. We can send $(1,1)$ to $f(1)$ and $(1,2)$ to $g(1)$ independently.*

Any pair $f,g$ now combines into a unique function from $X\amalg Y$ to $T$. A **coproduct** generalizes this property of disjoint unions to an arbitrary category.

## Definition

Let $I$ be a small set and $(X_i)_{i\in I}$ a family of objects of a category $\mathcal C$. A **coproduct** of this family consists of an object $P$ and maps $\iota_i\colon X_i\to P$ such that the following map is an equivalence for every $T\in\mathcal C$.
$$
\begin{aligned}
\operatorname{Map}_{\mathcal C}(P,T)
&\longrightarrow\prod_{i\in I}\operatorname{Map}_{\mathcal C}(X_i,T),\\
h&\longmapsto(h\circ\iota_i)_{i\in I}.
\end{aligned}
$$
We write $P=\coprod_{i\in I}X_i$ and use $X\amalg Y$ for the coproduct of two objects $X,Y$.

## Equivalent characterizations

View $I$ as a discrete category. Since $I$ has only identity arrows, a cocone under $i\mapsto X_i$ amounts to a map from each $X_i$ into its vertex. The [[colimit|colimit]] of this diagram is precisely the coproduct of the family.

For a binary coproduct, fix maps $f\colon X\to T$ and $g\colon Y\to T$. We seek the dashed map making both triangles commute.

![The maps from X and Y to T factor through the structure maps and the dashed map h.](#fig-1)
*A map $h$ together with homotopies $h i_X\simeq f$ and $h i_Y\simeq g$ is a point of the fiber over $(f,g)$ of the map in the definition.*

By definition, this fiber is contractible for every pair $(f,g)$.

## Examples

**Ordinary categories.** The mapping animae are static, so the two homotopies in the diagram reduce to equations
$$
h i_X=f,\qquad h i_Y=g.
$$
There is exactly one such $h$. In sets it is the function obtained by combining $f$ and $g$ in the introduction.

**Animae.** The coproduct of animae is again a disjoint union. No path joins points from different summands, so maps on separate summands require no paths relating their values.

**Commutative algebras.** Let $k$ be a commutative ring. Given maps $f\colon A\to T$ and $g\colon B\to T$ in the ordinary category of unital commutative $k$-algebras, multiplication defines a $k$-bilinear map $(a,b)\mapsto f(a)g(b)$. On the [[tensor-product|tensor product]] of the underlying modules it induces the linear map
$$
h\colon A\otimes_k B\longrightarrow T,\qquad
a\otimes b\longmapsto f(a)g(b).
$$
Commutativity of $T$ makes $h$ multiplicative, and $h(1\otimes1)=1$. Its restrictions along $a\mapsto a\otimes1$ and $b\mapsto 1\otimes b$ are $f,g$. Conversely, the identity $a\otimes b=(a\otimes1)(1\otimes b)$ forces the value of $h$ on every pure tensor. Thus the tensor product with its usual multiplication is the coproduct of commutative $k$-algebras.

**Taking spectra.** Taking spectra reverses arrows, so the coproduct of algebras gives the product of affine schemes over $\operatorname{Spec} k$.
$$
\operatorname{Spec}(A\otimes_k B)
\cong\operatorname{Spec} A\times_{\operatorname{Spec} k}\operatorname{Spec} B.
$$
Which ring gives the coproduct of the affine schemes? In the product ring $A\times B$, the idempotents $(1,0)$ and $(0,1)$ multiply to zero and add to $1$. Their principal opens are disjoint and cover the spectrum. Localizing at the two idempotents gives $A$ and $B$, respectively, so
$$
\operatorname{Spec}(A\times B)
\cong\operatorname{Spec} A\amalg\operatorname{Spec} B.
$$
For instance, over a field $k$, the ring $k\otimes_k k\cong k$ has no nontrivial idempotents, whereas $k\times k$ does.

**Modules.** Given a family of $R$-module maps $f_i\colon M_i\to N$, we can combine them into a map on the direct sum
$$
\bigoplus_{i\in I}M_i\longrightarrow N,\qquad
(m_i)_{i\in I}\longmapsto\sum_{i\in I}f_i(m_i).
$$
Only finitely many components of each element of the direct sum are nonzero, so the sum on the right is finite. Each element is the sum of its components, which forces this formula. Thus the direct sum is the coproduct of modules.

For a finite family the direct sum is also the [[product|product]]. For an infinite family the canonical map need not be surjective. For instance, $(1,1,\ldots)$ belongs to the product on the right but lies outside the image of the map
$$
\bigoplus_{n\ge 0}\mathbb Z\hookrightarrow\prod_{n\ge 0}\mathbb Z.
$$

## Properties

**Fold map.** Set $X=Y=T$ in the binary coproduct diagram and take both $f$ and $g$ to be identities. The dashed arrow is the fold map $\nabla\colon X\amalg X\to X$. For modules it is addition.

**Coproduct laws.** Suppose $\mathcal C$ has finite coproducts. The empty coproduct is the [[initial-object|initial object]] $0$. In each line below, mapping either side into an arbitrary $T$ yields the same product of mapping animae. This gives the canonical equivalences
$$
\begin{aligned}
X\amalg 0&\simeq X,\\
X\amalg Y&\simeq Y\amalg X,\\
(X\amalg Y)\amalg Z&\simeq X\amalg(Y\amalg Z).
\end{aligned}
$$
Left adjoints preserve colimits and hence all existing coproducts.

**Biproducts.** In [[abelian-category|abelian categories]] and [[stable-category|stable categories]] the canonical map from a finite coproduct to the corresponding product is an equivalence. This map has identities on the diagonal and zero maps off the diagonal. The common product and coproduct is called a biproduct. Examples include the derived category $\mathcal D(R)$ and the category $\mathsf{Sp}$ of spectra.

**Copowers.** The coproduct of $I$ copies of $X$ is the colimit of the constant diagram on a set $I$. Replacing the set by a small anima $K$ gives the copower, when this colimit exists.
$$
K\otimes X=\operatorname{colim}_{K} X.
$$
Write $M=\operatorname{Map}_{\mathcal C}(X,T)$. The chosen maps now have to respect paths in $K$ and all higher homotopies, as expressed by the equivalence
$$
\operatorname{Map}_{\mathcal C}(K\otimes X,T)
\simeq\operatorname{Map}_{\mathsf{An}}(K,M).
$$

## Connections

**Pushouts.** Return to the two sets in the introduction. Requiring $f(1)=g(1)$ allows us to identify the two copies of $1$. The result is the union, the [[pushout|pushout]] over the intersection $A=\{1\}$.

![The two maps out of A give a pushout of X and Y in the lower right corner.](#fig-3)
*Replacing $A$ by the initial object removes the identification. The lower right corner then becomes the coproduct.*

In a general category, a map from the pushout to $T$ consists of $f,g$ and a homotopy between their restrictions to $A$. When $A$ is initial, the anima of these homotopies is contractible, leaving just the pair $f,g$ to specify.

**Wedge sums.** In pointed animae and pointed motivic spaces the coproduct is the [[wedge|wedge sum]] $X\vee Y$. It is the following pushout along the two basepoint maps in the underlying unpointed category.

![The point in the upper left maps to X and Y by the basepoint maps. Their pushout is the wedge sum.](#fig-4)
*The square specifies a homotopy $i_X x_0\simeq i_Y y_0$. Either composite gives a basepoint for the wedge.*

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[row sep=2.6em, column sep=3.4em]
X \arrow[r, "i_X"] \arrow[dr, "f"'] & X \amalg Y \arrow[d, "h", dashed] & Y \arrow[l, "i_Y"'] \arrow[dl, "g"] \\
& T &
\end{tikzcd}
```

```tikz fig-2
\begin{tikzpicture}[scale=0.95]
  \filldraw[fill=teal!8, draw=teal!65!black, rounded corners=4pt, semithick] (-2.85,0.95) rectangle (-0.35,1.75);
  \filldraw[fill=teal!8, draw=teal!65!black, rounded corners=4pt, semithick] (-2.85,-0.25) rectangle (-0.35,0.55);
  \node[anchor=east, text=teal!65!black] at (-2.95,1.35) {$i_X(X)$};
  \node[anchor=east, text=teal!65!black] at (-2.95,0.15) {$i_Y(Y)$};
  \node at (-2.25,1.35) {$(0,1)$};
  \node[text=teal!65!black] (x1) at (-0.95,1.35) {$(1,1)$};
  \node at (-2.25,0.15) {$(2,2)$};
  \node[text=red!62!black] (y1) at (-0.95,0.15) {$(1,2)$};
  \draw[dashed, black!55] (-2.95,0.75) -- (0.2,0.75);
  \filldraw[fill=white, draw=black!60, rounded corners=5pt, semithick] (1.75,-0.3) rectangle (2.95,1.8);
  \node[anchor=south] at (2.35,1.82) {$T$};
  \node[text=teal!65!black] (a) at (2.35,1.35) {$a$};
  \node[text=black!60] at (2.35,0.75) {$\neq$};
  \node[text=red!62!black] (b) at (2.35,0.15) {$b$};
  \draw[->, thick, teal!65!black] (x1.east) -- node[above, font=\small] {$f(1)$} (a.west);
  \draw[->, thick, red!62!black] (y1.east) -- node[below, font=\small] {$g(1)$} (b.west);
\end{tikzpicture}
```

```tikz fig-3
\begin{tikzcd}[column sep=3em]
A\arrow[r,"i"]\arrow[d,"j"'] & X\arrow[d,"u"]\\
Y\arrow[r,"v"'] & X\amalg_A Y\arrow[ul,phantom,"\ulcorner",very near start]
\end{tikzcd}
```

```tikz fig-4
\begin{tikzcd}[column sep=3em]
*\arrow[r,"x_0"]\arrow[d,"y_0"'] & X\arrow[d,"i_X"]\\
Y\arrow[r,"i_Y"'] & X\vee Y\arrow[ul,phantom,"\ulcorner",very near start]
\end{tikzcd}
```
