+++
order = 49
catalog_order = 137
related = ["pullback-category", "terminal-object", "coproduct", "limit", "tensor-product"]
glossary = ["I:product"]
+++

# 积

集合 $X,Y$ 的积 $X\times Y$ 由有序对 $(x,y)$ 组成。若让这两个坐标随 $t\in T$ 变化，就得到两个映射 $f\colon T\to X$ 和 $g\colon T\to Y$。把它们配成一个映射

$$
(f,g)\colon T\longrightarrow X\times Y,\qquad t\longmapsto(f(t),g(t)).
$$

反过来，与两个投影分别复合就能取回 $f$ 和 $g$。这种用映射描述积的办法也适用于一般范畴。

## 定义

设 $X,Y$ 是范畴 $\mathcal C$ 中的对象。给定对象 $P$ 和态射 $p_X\colon P\to X$、$p_Y\colon P\to Y$。若对每个 $T\in\mathcal C$，下列映射都是等价，就称 $P$ 连同这两个投影为 $X$ 和 $Y$ 的**积**，记作 $X\times Y$。

$$
\begin{aligned}
\operatorname{Map}_{\mathcal C}(T,P)&\longrightarrow
\operatorname{Map}_{\mathcal C}(T,X)\times\operatorname{Map}_{\mathcal C}(T,Y),\\
h&\longmapsto(p_X\circ h,p_Y\circ h).
\end{aligned}
$$

## 等价刻画

固定 $f\colon T\to X$ 和 $g\colon T\to Y$。上面映射在 $(f,g)$ 处的纤维，恰好由下图中的虚线态射 $h$ 和使两个三角形交换的同伦组成。

![T 经虚线 h 映向积，与两个投影复合后分别同伦于 f 和 g](#fig-1)
*配对 $h=(f,g)$ 带有两个同伦 $p_X\circ h\simeq f$ 和 $p_Y\circ h\simeq g$。*

因此，积的泛性质等价于要求每给定一对 $f,g$，配对的所有选择都组成可缩生象。

## 例子

**经典范畴.** 映射生象静止时，只需检验 $p_X\circ h=f$ 和 $p_Y\circ h=g$。等式成立时，同伦的选择构成可缩生象，因而泛性质恰好要求满足两式的 $h$ 唯一存在。

**两条仿射直线的积.** 设 $k$ 是域。给出两条仿射直线各自的一个 $R$-值点，就是给出交换 $k$-代数 $R$ 中的两个元素。以它们为 $x,y$ 的像，就唯一确定了一个 $k$-代数同态 $k[x,y]\to R$。因此

$$
\begin{aligned}
\mathbb A^1_k\times_{\operatorname{Spec}k}\mathbb A^1_k
&\cong\operatorname{Spec}\bigl(k[x]\otimes_k k[y]\bigr)\\
&\cong\operatorname{Spec}k[x,y]=\mathbb A^2_k.
\end{aligned}
$$

若只知道平面上一点在两条直线上的投影，能从这两个底空间的点唯一确定原来的点吗？考虑平面的泛点 $\xi=(0)$ 和对角线的泛点 $\eta=(y-x)$。

![平面和对角线的泛点分别经两个投影映到每条直线的同一个泛点](#fig-2)
*两个不同的素理想分别在 $k[x]$ 和 $k[y]$ 中缩回到相同的零理想。*

例如，若 $a(x)\in(y-x)$，代入 $y=x$ 就有 $a(x)=0$。对 $k[y]$ 同理。所以从平面的底空间到两条直线的底空间之积的典范映射并非单射。

**坐标环的积.** 上面用的张量积是交换 $k$-代数的[[coproduct|余积]]。若取环的积，幂等元 $(1,0)$ 与 $(0,1)$ 把谱分成两个互不相交的开闭子集，得到

$$
\operatorname{Spec}(k[x]\times k[y])\cong\mathbb A^1_k\sqcup\mathbb A^1_k.
$$

**积与缩积.** 在带基点生象范畴 $\mathsf{An}_*$ 中，$(\operatorname{id}_X,0)$ 和 $(0,\operatorname{id}_Y)$ 诱导从[[wedge|楔和]]到积的映射。它的余纤维称为[[smash-product|缩积]]，
$$
X\wedge Y\coloneqq\operatorname{cofib}\bigl(X\vee Y\longrightarrow X\times Y\bigr),
$$
例如 $S^m\wedge S^n\simeq S^{m+n}$。取 $m=n=1$，积 $S^1\times S^1$ 是环面。把正方形的两对对边分别粘合，边界的像是两条坐标圆周的并，也就是楔和 $S^1\vee S^1$。它是环面的 CW 子复形，所以把它缩成一点就算出了余纤维。这相当于把正方形的整个边界缩成一点，得到球面 $S^2$。

![正方形两对对边各自同向粘合，取缩积时再将整个边界压到球面的同一点](#fig-torus)
*同色箭头表示要粘合的两条边。取缩积时，四条边的像一起缩到右图的基点。*

## 性质

**一族对象的积.** 设 $I$ 是集合。对象族 $(X_i)_{i\in I}$ 的积是离散图表 $I\to\mathcal C$ 的极限。由极限的泛性质，

$$
\operatorname{Map}_{\mathcal C}\Bigl(T,\prod_{i\in I}X_i\Bigr)
\simeq\prod_{i\in I}\operatorname{Map}_{\mathcal C}(T,X_i).
$$

若 $I=\varnothing$，右边是单点生象，故空积是[[terminal-object|终对象]]。积是极限，所以 Yoneda 嵌入和一切右伴随都保持已有的积。

**乘积幺半范畴.** 若 $\mathcal C$ 有有限积，取二元积为张量积、终对象为单位，就得到一个对称幺半范畴。每个对象都有对角态射 $\Delta_X=(\operatorname{id}_X,\operatorname{id}_X)\colon X\to X\times X$ 和到终对象的态射 $X\to *$，分别给出余乘法和余单位，且余乘法满足余结合律和余交换律。

**双积.** 在 $\mathsf{Sp}$ 或 $\mathsf D(R)$ 等稳定范畴中，典范态射是等价，
$$
\begin{pmatrix}\operatorname{id}_X & 0\\ 0 & \operatorname{id}_Y\end{pmatrix}\colon X\sqcup Y\xrightarrow{\;\sim\;}X\times Y,
$$
因而有限积也是有限余积，称为双积，记作 $X\oplus Y$。

在带基点生象中，$S^1\vee S^1\to S^1\times S^1$ 的余纤维是 $S^2$，故这条态射不是等价。即便在稳定范畴中，无穷余积也未必是积。例如在 $\mathsf D(\mathbb Z)$ 中，$\bigoplus_{n\ge 0}\mathbb Z\to\prod_{n\ge 0}\mathbb Z$ 在零次同调上的像只含有限项非零的序列，不含常值序列 $(1,1,\ldots)$。

## 关联

**相对积.** 设 $f\colon X\to S$，$g\colon Y\to S$。若下图中的[[pullback-category|拉回]]存在，它连同到 $S$ 的结构映射就是[[overcategory|俯范畴]] $\mathcal C_{/S}$ 中的积。

![相对积向 X 和 Y 的投影分别是 p_X 与 p_Y，二者和 f、g 构成拉回方块](#fig-relative)
*取 $S$ 为终对象时，得到 $X\times_S Y\simeq X\times Y$。*

在 $\mathcal C$ 中给出 $X\times_S Y$ 的一个 $T$-点，需给出 $a\colon T\to X$、$b\colon T\to Y$ 和同伦 $fa\simeq gb$。若已经固定 $t\colon T\to S$，则在俯范畴中给出一对态射时，指定的同伦是 $fa\simeq t$ 和 $gb\simeq t$。

**几何中的应用.** 令 $Y=X$、$g=f$，恒等态射与自身的配对给出相对对角态射 $\Delta_{X/S}\colon X\to X\times_S X$。概形态射 $f$ 分离当且仅当 $\Delta_{X/S}$ 是闭浸入。

回到任意两个 $S$-概形 $X,Y$。在六函子理论中，若 $M\in\mathcal D(X)$、$N\in\mathcal D(Y)$，沿图中的两个投影拉回后就能在同一个范畴 $\mathcal D(X\times_S Y)$ 中取张量积。这给出外部张量积

$$
M\boxtimes_S N\coloneqq p_X^*M\otimes p_Y^*N.
$$

# product

The product $X\times Y$ of two sets consists of ordered pairs $(x,y)$. Letting the coordinates vary with $t\in T$ gives two maps $f\colon T\to X$ and $g\colon T\to Y$. They combine into a single map

$$
(f,g)\colon T\longrightarrow X\times Y,\qquad t\longmapsto(f(t),g(t)).
$$

Conversely, composition with the two projections recovers $f$ and $g$. This description of a product in terms of maps extends to any category.

## Definition

Let $X,Y$ be objects of a category $\mathcal C$. A **product** of $X$ and $Y$ consists of an object $P$ and projections $p_X\colon P\to X$, $p_Y\colon P\to Y$ for which the following map is an equivalence for every $T\in\mathcal C$. We write $P=X\times Y$.

$$
\begin{aligned}
\operatorname{Map}_{\mathcal C}(T,P)&\longrightarrow
\operatorname{Map}_{\mathcal C}(T,X)\times\operatorname{Map}_{\mathcal C}(T,Y),\\
h&\longmapsto(p_X\circ h,p_Y\circ h).
\end{aligned}
$$

## Equivalent characterizations

Fix $f\colon T\to X$ and $g\colon T\to Y$. A point of the fiber over $(f,g)$ consists of the dashed map $h$ below and homotopies making both triangles commute.

![A dashed arrow h from T to the product gives f and g up to homotopy on composition with the projections](#fig-1)
*The pairing $h=(f,g)$ comes with homotopies $p_X\circ h\simeq f$ and $p_Y\circ h\simeq g$.*

Thus the universal property says equivalently that the anima of such choices is contractible for every pair $f,g$.

## Examples

**Ordinary categories.** When mapping animae are static we need only check $p_X\circ h=f$ and $p_Y\circ h=g$. If these equalities hold, the anima of choices of homotopies is contractible. The universal property therefore asks for a unique $h$ satisfying both equations.

**Product of two affine lines.** Let $k$ be a field and $R$ a commutative $k$-algebra. An $R$-point on each of two affine lines amounts to a pair of elements of $R$. Taking these as the images of $x,y$ determines a unique $k$-algebra map $k[x,y]\to R$. Hence

$$
\begin{aligned}
\mathbb A^1_k\times_{\operatorname{Spec}k}\mathbb A^1_k
&\cong\operatorname{Spec}\bigl(k[x]\otimes_k k[y]\bigr)\\
&\cong\operatorname{Spec}k[x,y]=\mathbb A^2_k.
\end{aligned}
$$

Is a point of the underlying space of the plane determined by its images in the underlying spaces of the two lines? Consider the generic point $\xi=(0)$ of the plane and the generic point $\eta=(y-x)$ of the diagonal.

![Each projection takes the generic points of the plane and its diagonal to the same generic point of a line](#fig-2)
*The two distinct primes both contract to the zero ideal in $k[x]$ and in $k[y]$.*

Indeed, if $a(x)\in(y-x)$, substituting $y=x$ gives $a(x)=0$. The same argument works for $k[y]$. Thus the canonical map from the underlying space of the plane to the product of the underlying spaces of the two lines is not injective.

**Product of coordinate rings.** The tensor product above is a [[coproduct|coproduct]] of commutative $k$-algebras. Taking the product of rings instead gives two complementary idempotents $(1,0)$ and $(0,1)$. Their principal opens split the spectrum into two disjoint open and closed subschemes.

$$
\operatorname{Spec}(k[x]\times k[y])\cong\mathbb A^1_k\sqcup\mathbb A^1_k.
$$

**Products and smash products.** In pointed animae $\mathsf{An}_*$, the maps $(\operatorname{id}_X,0)$ and $(0,\operatorname{id}_Y)$ induce a map from the [[wedge|wedge]] to the product, $X\vee Y\to X\times Y$. Its cofiber is the [[smash-product|smash product]],
$$
X\wedge Y\coloneqq\operatorname{cofib}\bigl(X\vee Y\longrightarrow X\times Y\bigr),
$$
giving $S^m\wedge S^n\simeq S^{m+n}$. For $m=n=1$ the product is a torus. Present the torus as a square with opposite sides identified. The boundary maps onto the two coordinate circles, whose union is the wedge $S^1\vee S^1$. This wedge is a CW subcomplex of the torus, so collapsing it to a point computes the cofiber. Equivalently, collapse the entire boundary of the square to a point to obtain $S^2$.

![Opposite edges of a square are identified in pairs, then its whole boundary collapses to the basepoint on a sphere](#fig-torus)
*Arrows of the same color indicate the edge identifications. In the smash product all four edges map to the marked point.*

## Properties

**Products of families.** For a set $I$, the product of a family $(X_i)_{i\in I}$ is the limit of the discrete diagram $I\to\mathcal C$. By the universal property of a limit,

$$
\operatorname{Map}_{\mathcal C}\Bigl(T,\prod_{i\in I}X_i\Bigr)
\simeq\prod_{i\in I}\operatorname{Map}_{\mathcal C}(T,X_i).
$$

When $I=\varnothing$ the right side is a point, so an empty product is a [[terminal-object|terminal object]]. As products are limits, the Yoneda embedding and all right adjoints preserve existing products.

**Cartesian monoidal categories.** Finite products in $\mathcal C$ give a symmetric monoidal structure with binary product as tensor product and terminal object as unit. The diagonal $\Delta_X=(\operatorname{id}_X,\operatorname{id}_X)\colon X\to X\times X$ and the map $X\to *$ to the terminal object give each object a canonical cocommutative comonoid structure.

**Biproducts.** In stable categories such as spectra $\mathsf{Sp}$ or derived categories $\mathsf D(R)$, the identity-matrix comparison morphism is an equivalence
$$
\begin{pmatrix}\operatorname{id}_X & 0\\ 0 & \operatorname{id}_Y\end{pmatrix}\colon X\sqcup Y\xrightarrow{\;\sim\;}X\times Y,
$$
identifying finite coproducts with finite products as biproducts $X\oplus Y$.

In pointed animae the map $S^1\vee S^1\to S^1\times S^1$ has cofiber $S^2$, so it is not an equivalence. Even in a stable category, infinite coproducts need not be products. In $\mathsf D(\mathbb Z)$ the image on zeroth homology of $\bigoplus_{n\ge 0}\mathbb Z\to\prod_{n\ge 0}\mathbb Z$ consists of finitely supported sequences and misses $(1,1,\ldots)$.

## Connections

**Relative products.** Let $f\colon X\to S$ and $g\colon Y\to S$. When the [[pullback-category|pullback]] below exists, it and its structure map to $S$ give the product in the [[overcategory|slice]] $\mathcal C_{/S}$.

![Projections p_X and p_Y from the relative product form a pullback square with f and g](#fig-relative)
*For terminal $S$, this gives $X\times_S Y\simeq X\times Y$.*

In $\mathcal C$, a $T$-point of $X\times_S Y$ consists of maps $a\colon T\to X$, $b\colon T\to Y$ and a homotopy $fa\simeq gb$. If $t\colon T\to S$ is fixed, a pair of maps in the slice comes with homotopies $fa\simeq t$ and $gb\simeq t$.

**Geometric applications.** Taking $Y=X$ and $g=f$, pairing the identity with itself gives the relative diagonal $\Delta_{X/S}\colon X\to X\times_S X$. A morphism of schemes $f$ is separated if and only if $\Delta_{X/S}$ is a closed immersion.

Now let $X$ and $Y$ again be arbitrary schemes over $S$. In a six-functor formalism, pulling back $M\in\mathcal D(X)$ and $N\in\mathcal D(Y)$ along the two projections puts both in $\mathcal D(X\times_S Y)$. Their tensor product there is the external tensor product

$$
M\boxtimes_S N\coloneqq p_X^*M\otimes p_Y^*N.
$$

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=3em, row sep=2.6em]
& T \arrow[dl, "f"'] \arrow[d, dashed, "h" description] \arrow[dr, "g"] & \\
X & X \times Y \arrow[l, "p_X"] \arrow[r, "p_Y"'] & Y
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[column sep=2.2em,row sep=2em]
 & |[text=teal!65!black]| \xi=(0) \arrow[dl, maps to, "p_X"'] \arrow[dr,maps to,"p_Y"] & \\
(0)\subset k[x] & & (0)\subset k[y]\\
 & |[text=red!70!black]| \eta=(y-x) \arrow[ul,maps to,"p_X"] \arrow[ur,maps to,"p_Y"'] &
\end{tikzcd}
```

```tikz fig-relative
\begin{tikzcd}
X\times_S Y \arrow[r,"p_Y"] \arrow[d,"p_X"'] \arrow[dr,phantom,"\lrcorner",very near start] & Y \arrow[d,"g"]\\
X \arrow[r,"f"'] & S
\end{tikzcd}
```

```tikz fig-torus
\begin{tikzpicture}[>=Stealth,scale=.9]
\fill[teal!6] (0,0) rectangle (2.4,2.4);
\foreach \x in {0,2.4}{
\draw[thick,teal!70!black] (\x,0)--(\x,2.4);
\draw[thick,teal!70!black,->] (\x,.9)--(\x,1.4);
\draw[thick,red!70!black] (0,\x)--(2.4,\x);
\draw[thick,red!70!black,->] (.9,\x)--(1.4,\x);
}
\node at (1.2,1.2) {$I^2$};
\draw[->] (2.8,1.2)--node[above] {$\partial I^2\mapsto *$} (4.9,1.2);
\filldraw[draw=teal!70!black,fill=teal!5] (6.4,1.2) circle(1.2);
\draw[teal!70!black,dashed] (5.2,1.2) arc[start angle=180,end angle=0,x radius=1.2,y radius=.28];
\draw[teal!70!black] (5.2,1.2) arc[start angle=180,end angle=360,x radius=1.2,y radius=.28];
\node at (6.4,.65) {$S^2$};
\fill[red!70!black] (6.4,2.4) circle(2.6pt) node[right=3pt] {$*$};
\end{tikzpicture}
```
