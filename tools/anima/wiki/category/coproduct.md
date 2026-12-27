+++
order = 15
catalog_order = 362
related = ["product", "colimit", "pushout", "wedge", "tensor-product", "principal-open", "zero-object", "initial-object", "abelian-category", "stable-category"]
tags = ["GAQS", "G3UZ", "GM7E", "G1PT"]
keywords = ["不交并", "无交并", "disjoint union", "余幂", "copower", "fold map", "折叠映射"]
+++

# 余积

设 $X=\{0,1\}$，$Y=\{1,2\}$。给定函数 $f\colon X\to T$ 和 $g\colon Y\to T$，能否在 $X\cup Y$ 上定义一个函数，使它在 $X,Y$ 上的限制分别为 $f,g$？这要看 $f(1)$ 和 $g(1)$ 是否相等，因为 $1$ 在并集里只能有一个像。

要让 $f(1)$ 和 $g(1)$ 可以不同，就得把两份 $1$ 分开。给每个元素标明它来自哪个集合，就得到**不交并**
$$
X\amalg Y=\{(0,1),(1,1),(1,2),(2,2)\}.
$$

![上排来自 X 的 1 和下排来自 Y 的 1 分别映到 T 中不同的 a 和 b。](#fig-2)
*第二个坐标标明出处。两条典范映射是 $i_X(x)=(x,1)$ 和 $i_Y(y)=(y,2)$。图中 $f(1)=a$，$g(1)=b$。*

现在无论怎样选 $f,g$，都能把它们唯一地拼成一个函数 $h\colon X\amalg Y\to T$。反过来，把 $h$ 分别与 $i_X,i_Y$ 复合，就能取回 $f,g$。**余积**把不交并的这个性质推广到一般范畴。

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

以二元余积为例。给定 $f\colon X\to T$ 和 $g\colon Y\to T$，要补出图中的虚线，还要给出使两个三角形交换的同伦。

![从 X 和 Y 到 T 的态射经由两条结构映射和虚线 h 分解。](#fig-1)
*虚线 $h$ 连同两条同伦 $h i_X\simeq f$ 和 $h i_Y\simeq g$，给出了定义中映射在 $(f,g)$ 处的纤维中的一个点。*

对每一对 $(f,g)$，所有这样的补法都组成可缩生象。这正是定义中的等价条件。

## 例子

**经典范畴.** 映射生象都是静止的。要给出图中的两条同伦，只须验证
$$
h i_X=f,\qquad h i_Y=g.
$$
满足这两个等式的 $h$ 恰有一个。在集合范畴中，这就是开头由 $f,g$ 拼成的函数。

**生象.** 生象的余积也是不交并。来自不同余积项的点之间没有路径。譬如，把开头的 $X,Y$ 看成静止生象，把 $T$ 换成任意生象。即使 $f(1)$ 和 $g(1)$ 之间没有路径，$f,g$ 仍能拼成从不交并到 $T$ 的映射。

**交换代数.** 设 $k$ 是交换环，$A,B$ 是含幺交换 $k$-代数。在模的[[tensor-product|张量积]] $A\otimes_k B$ 上规定乘法和单位元
$$
(a\otimes b)(a'\otimes b')=aa'\otimes bb',\qquad
1=1\otimes 1.
$$
这样就有两个 $k$-代数同态 $i_A(a)=a\otimes 1$ 和 $i_B(b)=1\otimes b$。

给定交换 $k$-代数同态 $f\colon A\to T$ 和 $g\colon B\to T$，怎样同时延拓它们？由 $a\otimes b=i_A(a)i_B(b)$ 可知，只可能取
$$
h\colon A\otimes_k B\longrightarrow T,\qquad
a\otimes b\longmapsto f(a)g(b).
$$
右边的乘积关于 $a,b$ 是 $k$-双线性的，因而确实给出了线性映射 $h$。因为 $T$ 交换，$h$ 保持乘法。又因为 $h(1\otimes 1)=f(1)g(1)=1$，它也保持单位元。于是 $h$ 就是所求的同态，$A\otimes_k B$ 是含幺交换 $k$-代数的经典范畴中的余积。

**取谱.** 把 $A,B$ 看作交换环，它们在 $k$ 上的推出正是这个张量积。取谱后，环同态的方向反过来，推出变成拉回。

![左图是交换环 A 和 B 在 k 上的推出，右图是取谱得到的仿射概形的拉回。](#fig-spec)
*左图的两条结构映射在右图中给出两个投影。因此 $\operatorname{Spec}(A\otimes_k B)$ 是两个仿射概形在 $\operatorname{Spec}k$ 上的积。*

那么，两个仿射概形的余积对应什么环？考虑直积环 $A\times B$ 中的幂等元 $e=(1,0)$ 和 $e'=(0,1)$。由 $ee'=0$ 和 $e+e'=1$ 可知，两个[[principal-open|主开]] $D(e),D(e')$ 互不相交，合起来覆盖整个谱。

在 $e$ 处局部化后，$e$ 是可逆的幂等元，只能等于 $1$，从而 $e'=0$，只剩下第一项 $A$。同理，在 $e'$ 处局部化得到 $B$。所以
$$
\operatorname{Spec}(A\times B)
\cong\operatorname{Spec} A\amalg\operatorname{Spec} B.
$$
概形的不交并在取 $R$-点后未必是集合的不交并。例如，设 $k$ 是域，取 $A=B=k$，令 $R=k\times k$。恒等同态 $k\times k\to R$ 给出这个余积的一个 $R$-点，即恒等态射 $\operatorname{Spec}R\to\operatorname{Spec}(k\times k)$。在这个态射下，$\operatorname{Spec}R$ 的两个点分别落在 $D(e)$ 和 $D(e')$ 中。因此整个态射不能经由其中任何一个主开分解。

**模.** 设 $R$ 是环。给定一族左 $R$-模同态 $f_i\colon M_i\to N$，可以把它们拼成直和上的同态
$$
\bigoplus_{i\in I}M_i\longrightarrow N,\qquad
(m_i)_{i\in I}\longmapsto\sum_{i\in I}f_i(m_i).
$$
直和中的元素只有有限个非零分量，所以上式是有限和。又因为每个元素都是各分量沿典范映射 $M_i\to\bigoplus_j M_j$ 的像之和，这个同态由各个 $f_i$ 唯一确定。故模的余积是直和。

对于有限族，直和也是[[product|积]]。对于无穷族，典范映射却未必满射。例如 $(1,1,\ldots)$ 属于下式右端，却不在左端的像中。
$$
\bigoplus_{n\ge 0}\mathbb Z\hookrightarrow\prod_{n\ge 0}\mathbb Z.
$$

## 性质

**双积.** 直和到积的典范映射可以在更一般的情形下构造。设 $\mathcal C$ 有[[zero-object|零对象]]，一族对象 $(X_i)$ 的积和余积都存在。记余积的结构态射为 $\iota_i$，积的投影为 $p_j$。两者的泛性质给出态射
$$
\begin{gathered}
c\colon\coprod_i X_i\longrightarrow\prod_i X_i,\\
p_j c\iota_i\simeq
\begin{cases}
\mathrm{id}_{X_i},&i=j,\\
0,&i\ne j.
\end{cases}
\end{gathered}
$$
若 $c$ 是等价，就称这个兼作积与余积的对象为**双积**。在 [[abelian-category|Abel 范畴]]和[[stable-category|稳定范畴]]中，任意有限族都有双积。例如，导出范畴 $\mathcal D(R)$ 和谱范畴 $\mathsf{Sp}$ 都是稳定范畴。

**折叠映射.** 在二元余积的图中取 $X=Y=T$，并令 $f,g$ 都是恒等态射。此时虚线给出折叠映射 $\nabla\colon X\amalg X\to X$。在模范畴里，这就是加法。

**运算律.** 设 $\mathcal C$ 有有限余积。从空余积到任意 $T$ 的映射生象是空积，因而可缩。于是空余积是[[initial-object|始对象]]，记作 $0$。同样地，在下列各式中，从两边的对象映到任意 $T$，得到的都是同一族映射生象的积。因此有典范等价
$$
\begin{aligned}
X\amalg 0&\simeq X,\\
X\amalg Y&\simeq Y\amalg X,\\
(X\amalg Y)\amalg Z&\simeq X\amalg(Y\amalg Z).
\end{aligned}
$$
左伴随保持余极限，因而保持一切存在的余积。

**余幂.** 对同一对象 $X$ 取 $I$ 份余积，就是以集合 $I$ 为指标的常值图表的余极限。把指标换成小生象 $K$，若这个余极限存在，就称为 $X$ 的**余幂**，记作
$$
K\otimes X=\operatorname{colim}_{K} X.
$$
记 $M=\operatorname{Map}_{\mathcal C}(X,T)$。要给出从 $K\otimes X$ 到 $T$ 的态射，先为 $K$ 的每个点 $k$ 选一条态射 $u_k\colon X\to T$。对 $K$ 中每条从 $k$ 到 $k'$ 的路径，还要给出 $M$ 中从 $u_k$ 到 $u_{k'}$ 的路径。连同高阶相容同伦，这些数据恰好给出从 $K$ 到 $M$ 的映射。于是
$$
\operatorname{Map}_{\mathcal C}(K\otimes X,T)
\simeq\operatorname{Map}_{\mathsf{An}}(K,M).
$$
若 $K$ 是静止生象 $I$，右边就是 $\prod_{i\in I} M$，这便回到了余积的泛性质。

## 关联

**推出.** 回到开头的两个集合。如果要求 $f(1)=g(1)$，便可把两份 $1$ 认作同一点。这时得到的是并集，即沿交集 $A=\{1\}$ 作的[[pushout|推出]]。

![X 和 Y 沿 A 的两条映射推出，右下角为推出对象。](#fig-3)
*这里 $i,j$ 是交集的两个包含映射，$u,v$ 把 $X,Y$ 映入并集。两份 $1$ 在右下角有相同的像。*

在一般范畴中，从推出映到 $T$ 时，除了 $f,g$，还要给出同伦 $fi\simeq gj$。若 $A$ 为始对象，$\operatorname{Map}(A,T)$ 可缩，选取这条同伦的生象也可缩，此时推出就是余积。

**楔和.** 在带基点生象和带基点母题空间中，余积是[[wedge|楔和]] $X\vee Y$。在相应的不带基点范畴中，可以沿两条基点映射作推出得到它。

![左上角的单点沿两条基点映射分别映入 X 和 Y，推出为楔和。](#fig-4)
*方块指定了同伦 $i_X x_0\simeq i_Y y_0$。取其中任一复合作为楔和的基点。*

# coproduct

Let $X=\{0,1\}$ and $Y=\{1,2\}$. Given functions $f\colon X\to T$ and $g\colon Y\to T$, is there a function on $X\cup Y$ whose restrictions to $X$ and $Y$ are $f$ and $g$? This depends on whether $f(1)=g(1)$, since $1$ must have a single image in the union.

To allow $f(1)$ and $g(1)$ to differ, keep the two copies of $1$ separate. Tagging each element with the set it comes from gives the **disjoint union**
$$
X\amalg Y=\{(0,1),(1,1),(1,2),(2,2)\}.
$$

![The copy of 1 from X maps to a, while the copy from Y maps to a different element b of T.](#fig-2)
*The second coordinate records the summand. The canonical maps are $i_X(x)=(x,1)$ and $i_Y(y)=(y,2)$. Here $f(1)=a$ and $g(1)=b$.*

Any pair $f,g$ now determines a unique function $h\colon X\amalg Y\to T$. Conversely, composing $h$ with $i_X$ and $i_Y$ recovers $f$ and $g$. A **coproduct** generalizes this property of disjoint unions to an arbitrary category.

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

For a binary coproduct, fix maps $f\colon X\to T$ and $g\colon Y\to T$. We seek the dashed map together with homotopies making the two triangles commute.

![The maps from X and Y to T factor through the structure maps and the dashed map h.](#fig-1)
*A map $h$ together with homotopies $h i_X\simeq f$ and $h i_Y\simeq g$ is a point of the fiber over $(f,g)$ of the map in the definition.*

Thus $X\amalg Y$ with $i_X,i_Y$ is a coproduct exactly when the anima of such choices is contractible for every pair $(f,g)$.

## Examples

**Ordinary categories.** The mapping animae are static, so the two homotopies in the diagram reduce to equations
$$
h i_X=f,\qquad h i_Y=g.
$$
There is exactly one such $h$. In sets it is the function obtained by combining $f$ and $g$ in the introduction.

**Animae.** The coproduct of animae is again a disjoint union. No path joins points from different summands. For instance, regard the sets $X$ and $Y$ above as static animae and take any anima $T$. Even if no path joins $f(1)$ to $g(1)$, the two maps still combine to give a map from the disjoint union to $T$.

**Commutative algebras.** Let $k$ be a commutative ring and let $A,B$ be unital commutative $k$-algebras. Equip the [[tensor-product|tensor product]] $A\otimes_k B$ of the underlying modules with multiplication and unit given by
$$
(a\otimes b)(a'\otimes b')=aa'\otimes bb',\qquad
1=1\otimes 1.
$$
We obtain two $k$-algebra maps $i_A(a)=a\otimes 1$ and $i_B(b)=1\otimes b$.

Given maps of commutative $k$-algebras $f\colon A\to T$ and $g\colon B\to T$, how can we extend both at once? The identity $a\otimes b=i_A(a)i_B(b)$ leaves only one possibility.
$$
h\colon A\otimes_k B\longrightarrow T,\qquad
a\otimes b\longmapsto f(a)g(b).
$$
The product on the right is $k$-bilinear in $a,b$, so this formula does define a linear map $h$. Commutativity of $T$ ensures that $h$ preserves multiplication. It preserves the unit because $h(1\otimes 1)=f(1)g(1)=1$. Thus $h$ is the required homomorphism, and $A\otimes_k B$ is the coproduct in the ordinary category of commutative $k$-algebras.

**Taking spectra.** In commutative rings, this tensor product is the pushout of $A$ and $B$ over $k$. Taking spectra reverses the arrows and turns the pushout into a pullback.

![The pushout of commutative rings on the left gives the pullback of affine schemes on the right.](#fig-spec)
*The two structure maps on the left give the projections on the right. Thus $\operatorname{Spec}(A\otimes_k B)$ is the product of the two affine schemes over $\operatorname{Spec}k$.*

Which ring gives the coproduct of the two affine schemes? Consider the idempotents $e=(1,0)$ and $e'=(0,1)$ in the product ring $A\times B$. Since $ee'=0$ and $e+e'=1$, the [[principal-open|principal opens]] $D(e)$ and $D(e')$ are disjoint and cover the spectrum.

After localizing at $e$, this idempotent is invertible, so $e=1$ and $e'=0$, leaving just the first factor $A$. Similarly, localizing at $e'$ gives $B$. Therefore
$$
\operatorname{Spec}(A\times B)
\cong\operatorname{Spec} A\amalg\operatorname{Spec} B.
$$
Taking $R$-points need not carry a disjoint union of schemes to a disjoint union of sets. For example, let $k$ be a field, take $A=B=k$ and put $R=k\times k$. The identity homomorphism $k\times k\to R$ gives an $R$-point of the coproduct, namely the identity map $\operatorname{Spec}R\to\operatorname{Spec}(k\times k)$. One point of $\operatorname{Spec}R$ lands in $D(e)$ and the other in $D(e')$. Thus the map as a whole factors through neither open subscheme.

**Modules.** Let $R$ be a ring. A family of maps of left $R$-modules $f_i\colon M_i\to N$ gives a map on the direct sum
$$
\bigoplus_{i\in I}M_i\longrightarrow N,\qquad
(m_i)_{i\in I}\longmapsto\sum_{i\in I}f_i(m_i).
$$
Only finitely many components of each element of the direct sum are nonzero, so the sum on the right is finite. Every element is the sum of the images of its nonzero components under the canonical maps $M_i\to\bigoplus_j M_j$. This forces the formula above. Thus the direct sum is the coproduct of modules.

For a finite family the direct sum is also the [[product|product]]. For an infinite family the canonical map need not be surjective. For instance, $(1,1,\ldots)$ belongs to the product on the right but lies outside the image of the map
$$
\bigoplus_{n\ge 0}\mathbb Z\hookrightarrow\prod_{n\ge 0}\mathbb Z.
$$

## Properties

**Biproducts.** The canonical map from a direct sum to a product has a more general construction. Suppose $\mathcal C$ has a [[zero-object|zero object]] and a family $(X_i)$ admits both a product and a coproduct. Write $\iota_i$ for the coproduct maps and $p_j$ for the projections. The two universal properties give a map
$$
\begin{gathered}
c\colon\coprod_i X_i\longrightarrow\prod_i X_i,\\
p_j c\iota_i\simeq
\begin{cases}
\mathrm{id}_{X_i},&i=j,\\
0,&i\ne j.
\end{cases}
\end{gathered}
$$
If $c$ is an equivalence, the object serving as both product and coproduct is called a **biproduct**. Every finite family admits a biproduct in an [[abelian-category|abelian category]] or a [[stable-category|stable category]]. Examples of stable categories include the derived category $\mathcal D(R)$ and the category $\mathsf{Sp}$ of spectra.

**Fold map.** Set $X=Y=T$ in the binary coproduct diagram and take both $f$ and $g$ to be identities. The dashed arrow is the fold map $\nabla\colon X\amalg X\to X$. For modules it is addition.

**Coproduct laws.** Suppose $\mathcal C$ has finite coproducts. The anima of maps from the empty coproduct to any $T$ is an empty product and hence contractible. Thus the empty coproduct is an [[initial-object|initial object]], denoted by $0$. Similarly, mapping either side of each line below into an arbitrary $T$ yields the same product of mapping animae. This gives the canonical equivalences
$$
\begin{aligned}
X\amalg 0&\simeq X,\\
X\amalg Y&\simeq Y\amalg X,\\
(X\amalg Y)\amalg Z&\simeq X\amalg(Y\amalg Z).
\end{aligned}
$$
Left adjoints preserve colimits and hence all existing coproducts.

**Copowers.** The coproduct of $I$ copies of $X$ is the colimit of the constant diagram on a set $I$. Replacing the set by a small anima $K$ gives the **copower** of $X$ by $K$, when this colimit exists.
$$
K\otimes X=\operatorname{colim}_{K} X.
$$
Write $M=\operatorname{Map}_{\mathcal C}(X,T)$. A map from $K\otimes X$ to $T$ assigns a morphism $u_k\colon X\to T$ to each point $k$ of $K$ and a path from $u_k$ to $u_{k'}$ in $M$ to each path from $k$ to $k'$ in $K$. Together with the higher coherences, these data specify a map from $K$ to $M$. Thus
$$
\operatorname{Map}_{\mathcal C}(K\otimes X,T)
\simeq\operatorname{Map}_{\mathsf{An}}(K,M).
$$
When $K$ is a static anima $I$, the right side is $\prod_{i\in I} M$, recovering the universal property of the coproduct.

## Connections

**Pushouts.** Return to the two sets in the introduction. Requiring $f(1)=g(1)$ allows us to identify the two copies of $1$. The result is the union, the [[pushout|pushout]] over the intersection $A=\{1\}$.

![The two maps out of A give a pushout of X and Y in the lower right corner.](#fig-3)
*Here $i,j$ include the intersection in the two sets, and $u,v$ include the sets in their union. The two copies of $1$ have the same image in the lower right corner.*

In a general category, a map from the pushout to $T$ consists of $f,g$ and a homotopy $fi\simeq gj$. When $A$ is initial, $\operatorname{Map}(A,T)$ is contractible, so the anima of such homotopies is also contractible. In this case the pushout is the coproduct.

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

```tikz fig-spec
\begin{tikzcd}[column sep=2.5em,row sep=2.4em]
k\arrow[r]\arrow[d]& A\arrow[d,"i_A"] &[.4em]
\operatorname{Spec}(A\otimes_k B)\arrow[r,"\operatorname{pr}_A"]\arrow[d,"\operatorname{pr}_B"']\arrow[dr,phantom,"\lrcorner",very near start]&\operatorname{Spec} A\arrow[d]\\
B\arrow[r,"i_B"'] & A\otimes_k B\arrow[ul,phantom,"\ulcorner",very near start]&
\operatorname{Spec} B\arrow[r]&\operatorname{Spec} k
\end{tikzcd}
```
