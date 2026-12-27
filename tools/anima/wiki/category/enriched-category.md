+++
order = 30
catalog_order = 58
related = ["category", "ordinary-category", "symmetric-monoidal-category", "natural-transformation"]
glossary = ["I:enriched category"]
keywords = ["映射对象", "充实预范畴", "enriched precategory", "mapping object", "dg category", "线性范畴", "微分分次范畴"]

[[references]]
author = "David Gepner, Rune Haugseng"
title = "Enriched ∞-categories via non-symmetric ∞-operads"
url = "https://arxiv.org/pdf/1312.3178"
lang = "en"
locators = [{page = 36, locator = "Remark 4.1.2"}, {page = 41, locator = "Definition 4.3.1 and Remark 4.3.2"}, {page = 53, locator = "Definition 5.2.2"}, {page = 56, locator = "Corollary 5.2.10"}, {page = 68, locator = "Theorem 5.6.6"}, {page = 70, locator = "Corollary 5.7.6"}, {page = 86, locator = "Example 7.4.14"}]

[[references]]
author = "David Reutter, Markus Zetto"
title = "Enriched ∞-categories as marked module categories"
url = "https://arxiv.org/pdf/2501.07697"
lang = "en"
locators = [{page = 3, locator = "Theorem A"}, {page = 4, locator = "Theorem C"}, {page = 17, locator = "Observation 2.39 and Propositions 2.41–2.42"}, {page = 18, locator = "Observation 2.43"}, {page = 53, locator = "Warning 7.26"}]

[[references]]
author = "香蕉空间"
title = "充实范畴"
url = "https://github.com/banana-space/banana/blob/0865b90cca6ff5e839e3c1cedcbf8f3137e90309/content/wiki/%E5%85%85%E5%AE%9E%E8%8C%83%E7%95%B4/index.md"
lang = "zh"
locators = [{locator = "充实范畴、充实函子"}]
+++

# 充实范畴

在范畴中，从 $x$ 到 $y$ 的态射构成生象。有时我们还想保留这些态射所带的结构。例如，线性映射可以逐点相加，也可以作数乘。**充实范畴**用幺半范畴中的对象来描述态射，复合与单位也在这个幺半范畴中给出。

设 $X,Y,Z$ 是域 $k$ 上的向量空间，记从 $X$ 到 $Y$ 的线性映射所成的向量空间为 $[X,Y]$。复合本身能否也写成线性映射？先看直积上的映射
$$
\begin{aligned}
c\colon [Y,Z]\times[X,Y]&\longrightarrow[X,Z],\\
(g,f)&\longmapsto g\circ f.
\end{aligned}
$$
一般来说，$c$ 不保持加法。例如，取 $X=Y=Z=k$，记 $e=\operatorname{id}_k$。若 $c$ 保持加法，由 $(e,e)=(e,0)+(0,e)$ 就会得到
$$
e=c(e,e)=c(e,0)+c(0,e)=0.
$$

不过，只要固定 $f$ 和 $g$ 中的任意一个，复合就对另一个线性。由张量积的泛性质，这就给出了线性映射
$$
\begin{aligned}
[Y,Z]\otimes_k[X,Y]&\longrightarrow[X,Z],\\
g\otimes f&\longmapsto g\circ f.
\end{aligned}
$$
至于单位，从 $k$ 到 $[X,X]$ 的线性映射由 $1$ 的像唯一确定。取这个像为恒等映射 $\operatorname{id}_X$，便得到
$$
k\longrightarrow[X,X],\qquad a\longmapsto a\operatorname{id}_X.
$$
这样，映射对象 $[X,Y]$ 是向量空间，复合与单位都是线性映射。我们说向量空间范畴充实于自身。

## 定义

::: definition [充实预范畴] {#def-enriched-precategory}
设 $(\mathcal V,\otimes,\mathbb 1)$ 是幺半范畴，$S$ 是生象。在以 $S$ 为对象生象的 **$\mathcal V$-充实预范畴**中，对象就是 $S$ 的点。每对对象 $x,y$ 都配有**映射对象** $[x,y]\in\mathcal V$，每列对象 $x_0,\ldots,x_n$ 都配有复合态射
$$
[x_{n-1},x_n]\otimes\cdots\otimes[x_0,x_1]
\longrightarrow [x_0,x_n].
$$
当 $n=0$ 时，左端是空张量积 $\mathbb 1$，所得的态射就是单位 $u_x\colon\mathbb 1\to[x,x]$。当 $n=1$ 时，复合是映射对象上的恒等态射。

映射对象和复合态射都随 $S$ 中的路径相容地变化。把一列对象分段，先在各段内复合，再把各段的结果复合，所得的态射应当与直接复合所得的态射同伦。这些同伦还须与进一步的分段相容，依此类推。

例如，给定四个对象 $W,X,Y,Z$，可以先复合从 $W$ 到 $Y$ 的两段，也可以先复合从 $X$ 到 $Z$ 的两段。下图中，$c$ 表示二元复合，$\alpha_{\mathcal V}$ 表示结合等价。

![三个映射对象的张量积经由结合等价改变括号。沿两边作两次二元复合，都映到从 W 到 Z 的映射对象。](#fig-1)
*两种复合之间的同伦还须与更长的串相容。*

分段时允许空段，这相当于插入单位。记 $A=[x,y]$。在终点 $y$ 插入单位 $u_y$，要把它放在 $A$ 的左边。在起点 $x$ 插入单位 $u_x$，则放在 $A$ 的右边。

![两个三角形分别在左边插入 y 的恒等态射、在右边插入 x 的恒等态射。两条斜边是幺半结构的单位等价。](#fig-units)
*两条斜边分别是 $A$ 的左单位等价 $\lambda$ 和右单位等价 $\rho$。*
:::

::: definition [充实范畴] {#def-enriched-category}
设 $\mathcal C$ 是对象生象为 $S$ 的 $\mathcal V$-充实预范畴。把 $\mathcal V$ 中的态射 $\mathbb 1\to[x,y]$ 看作从 $x$ 到 $y$ 的态射，其中 $\mathbb 1$ 是单位对象。于是从 $x$ 到 $y$ 的态射生象为
$$
M(x,y)=\operatorname{Map}_{\mathcal V}(\mathbb 1,[x,y]).
$$
给定 $f\in M(x,y)$ 和 $g\in M(y,z)$，它们的复合 $g\circ f$ 为
$$
\mathbb 1\simeq\mathbb 1\otimes\mathbb 1
\xrightarrow{g\otimes f}[y,z]\otimes[x,y]
\xrightarrow{c}[x,z].
$$
若态射 $f$ 在这种复合下有同伦逆，就称 $f$ 为**等价**。记从 $x$ 到 $y$ 的等价态射所成的子生象为 $M(x,y)^{\mathrm{eq}}$。

现在把这些等价态射与对象生象 $S$ 中的路径作比较。给定从 $x$ 到 $y$ 的路径，固定恒等态射 $u_x$ 的起点，让终点沿这条路径移到 $y$，就得到从 $x$ 到 $y$ 的等价态射。若对任意对象 $x,y$，由此得到的比较映射
$$
\operatorname{Path}_S(x,y)\longrightarrow M(x,y)^{\mathrm{eq}}
$$
都是等价，就称 $\mathcal C$ **完备**。完备的 $\mathcal V$-充实预范畴称为 **$\mathcal V$-充实范畴**。
:::

## 等价刻画

**可表预层与完备性.** 设 $\mathcal V$ 是[[presentable-category|可表现范畴]]，张量积对每个变元都保持小余极限。设 $\mathcal C$ 是小的 $\mathcal V$-充实预范畴，对象生象为 $S$。

充实预层 $F$ 给每个对象 $y$ 指定 $F(y)\in\mathcal V$，并配有与单位和复合相容的结构态射 $F(y)\otimes[z,y]\to F(z)$。例如，给定对象 $x$，可表预层 $h_x=[-,x]$ 的结构态射就由复合给出
$$
h_x(y)\otimes[z,y]\longrightarrow h_x(z).
$$
记 $\mathcal P_{\mathcal V}(\mathcal C)$ 为充实预层范畴。把每个对象送到它所代表的预层，得到函子
$$
S\longrightarrow\mathcal P_{\mathcal V}(\mathcal C)^\simeq,\qquad x\longmapsto h_x.
$$
Reutter 和 Zetto 的定理 C 说明，$\mathcal C$ 完备当且仅当这个函子全忠实。事实上，在预层范畴的[[core|群胚核]]中，从 $h_x$ 到 $h_y$ 的路径对应于这两个预层之间的等价。充实 Yoneda 引理将这些等价所成的生象与 $M(x,y)^{\mathrm{eq}}$ 等同起来。这样，函子在路径生象上诱导的映射正是定义中的比较映射。

例如，把二元集的置换群 $\Sigma_2$ 看作只有一个对象 $x$ 的经典范畴。在 $\mathsf{Set}$ 上充实时，若取 $S=*$，则 $S$ 中只有常值环路，$x$ 却有两个自同构，因而不满足完备性。

要作完备化，可以把 $S$ 换成可表预层及其等价所成的生象。在这个例子中，可表预层 $h_x$ 的自同构群也是 $\Sigma_2$。完备化后的对象生象是 $B\Sigma_2$，其中的环路就记录了这两个自同构。

## 例子

**生象与谱.** 范畴 $\mathcal C$ 在乘积幺半范畴 $(\mathsf{An},\times,*)$ 上充实。取 $S=\mathcal C^\simeq$，映射对象为 $\operatorname{Map}_{\mathcal C}(x,y)$。完备性正是说群胚核中的路径对应于 $\mathcal C$ 中的等价。若 $\mathcal C$ 是[[stable-category|稳定范畴]]，还可以用映射谱在 $(\mathsf{Sp},\wedge,\mathbb S)$ 上充实。此时
$$
\operatorname{Map}_{\mathsf{Sp}}(\mathbb S,[x,y])
\simeq\Omega^\infty[x,y]\simeq\operatorname{Map}_{\mathcal C}(x,y).
$$

**经典充实范畴.** 若 $\mathcal V$ 为经典幺半范畴，它的映射生象是静止的，结合律和单位律便化为等式。经典定义从对象集出发。把对象集看作静止生象，按本文的约定就先得到充实预范畴。要作完备化，就用对象及其同构所成的群胚作为 $S$，并通过前复合与后复合沿同构搬运映射对象。取 $\mathcal V=\mathsf{Set}$ 时，得到的就是经典范畴。

回到开头的例子，$S$ 是向量空间和线性同构所成的群胚。从 $k$ 到 $[X,Y]$ 的线性映射由 $1$ 的像决定，因而底层范畴的态射恰好是从 $X$ 到 $Y$ 的线性映射。

若在 Abel 群范畴 $(\mathsf{Ab},\otimes_{\mathbb Z},\mathbb Z)$ 上充实，每对对象之间的态射构成 Abel 群，复合对每个变元分别可加。这样的范畴称为 [[abelian-category|Abel 群-范畴]]，也称预加性范畴。它未必有零对象。把 Abel 群换成交换环 $R$ 上的模，张量积改为 $\otimes_R$，就得到 $R$-线性范畴。

**微分分次范畴.** 若在经典上链复形范畴 $(\mathsf{Ch}_k,\otimes_k,k[0])$ 上充实，复合是上链映射。对齐次元 $g,f$，这就给出分次 Leibniz 法则
$$
d(g\circ f)=dg\circ f+(-1)^{|g|}g\circ df.
$$
从 $k[0]$ 到映射复形的上链映射由 $1$ 的像决定，这个像可以是任意零次上闭链。以上链复形 $X^\bullet,Y^\bullet$ 为例，
$$
\operatorname{Hom}_{\mathsf{Ch}_k}(X^\bullet,Y^\bullet)
\cong Z^0([X^\bullet,Y^\bullet]).
$$

![从 k 的零次复形映入映射复形，得到零次上闭链。负一次的上链同伦在微分下给出两个上闭链的差。](#fig-2)
*零次上闭链给出上链映射，$H^0$ 则记录上链同伦类。若 $dh=f_1-f_0$，则 $f_0,f_1$ 在 $H^0$ 中给出同一个类。*

## 性质

**充实函子.** 设 $\mathcal C,\mathcal D$ 都是 $\mathcal V$-充实范畴。给定对象生象之间的映射 $F$，要得到从 $\mathcal C$ 到 $\mathcal D$ 的充实函子，还须给出态射
$$
F_{x,y}\colon[x,y]_{\mathcal C}\longrightarrow[Fx,Fy]_{\mathcal D},
$$
这些态射对 $x,y$ 自然，与单位及任意多个态射的复合相容。相应的同伦也须彼此相容。以二元复合为例，有下列交换图。

![先作复合再应用 F，与先对两个因子应用 F 再作复合，给出同伦的映射。](#fig-functor)
*方块两行分别在两个充实范畴中作复合。*

**基变换.** 设 $\mathcal C$ 是对象生象为 $S$ 的 $\mathcal V$-充实范畴，$G\colon\mathcal V\to\mathcal W$ 是松幺半函子，结构态射为 $\mu,\epsilon$。保留 $S$，把 $[x,y]$ 换成 $G[x,y]$，先得到 $\mathcal W$-充实预范畴。记 $A=[y,z]$，$B=[x,y]$。新的复合与单位为
$$
\begin{gathered}
GA\otimes GB\xrightarrow{\mu}
G(A\otimes B)\xrightarrow{G(c)}G[x,z],\\
\mathbb 1_{\mathcal W}\xrightarrow{\epsilon}G(\mathbb 1_{\mathcal V})
\xrightarrow{G(u_x)}G[x,x].
\end{gathered}
$$
基变换保留原有的等价，也可能产生新的等价。要得到充实范畴，一般还须作完备化。例如，取只有两个对象的离散范畴，沿唯一的函子 $\mathsf{Set}\to *$ 作基变换。原来两个不同的对象之间没有态射。基变换后，任意两个对象之间都恰有一个态射。这两个对象彼此同构，完备化后的对象生象可缩。

若取 $G=\operatorname{Map}_{\mathcal V}(\mathbb 1,-)$，得到的态射生象就是定义中的 $M(x,y)$。由于 $\mathcal C$ 已经完备，这时直接得到它的底层范畴。

## 关联

反范畴的映射对象是 $[x,y]_{\mathcal C^{\mathrm{op}}}=[y,x]_{\mathcal C}$。复合时张量因子的次序也要反过来，所以 $\mathcal C^{\mathrm{op}}$ 自然地充实于 $\mathcal V^{\mathrm{rev}}$。若 $\mathcal V$ 有辫结构，还可以用辫结构 $\sigma$ 交换两个因子，使反范畴仍充实于 $\mathcal V$。此时复合为
$$
[z,y]\otimes[y,x]\xrightarrow{\sigma}[y,x]\otimes[z,y]
\xrightarrow{c}[z,x].
$$

## 补充

### 用算畴表述复合的相容性

用广义非对称[[operad|算畴]] $\mathsf{Assoc}_S$ 记录对象串。它是下列函子对应的[[left-fibration|左纤维化]]。
$$
\begin{aligned}
\mathbb{\Delta}^{\mathrm{op}}&\longrightarrow\mathsf{An}, & [n]&\longmapsto S^{n+1},\\
\theta^{\mathrm{op}}&\longmapsto\theta^*,&
(a_0,\ldots,a_n)&\longmapsto(a_{\theta(0)},\ldots,a_{\theta(m)}),
\end{aligned}
$$
其中 $\theta\colon[m]\to[n]$ 保序。对从 $x_0$ 到 $x_n$ 的串，取 $a_i=x_{n-i}$。这样，后一个态射就排在张量积左边。

---

精确地说，充实预范畴是 $\mathcal V$ 中的 $\mathsf{Assoc}_S$-代数，即 $\mathbb{\Delta}^{\mathrm{op}}$ 上保持惰性态射的函子
$$
\mathsf{Assoc}_S\longrightarrow\mathcal V^\otimes.
$$
相邻两项 $(a_i,a_{i+1})$ 对应映射对象 $[a_{i+1},a_i]$。取两端给出整串的复合，重复一项给出单位。例如，$(z,y,x)$ 给出 $[y,z]\otimes[x,y]\to[x,z]$。函子的复合相容性同时给出各种分段及其细化所需的同伦。

### 从充实预层恢复映射对象

在等价刻画的假设下，Reutter 和 Zetto 的定理 A 说明，只要保留充实预层范畴、幺半作用和标记 $x\mapsto h_x$，就能恢复原来的充实预范畴。以恢复映射对象为例，对任意 $V\in\mathcal V$，充实 Yoneda 引理给出自然等价
$$
\operatorname{Map}_{\mathcal P_{\mathcal V}(\mathcal C)}(V\otimes h_x,h_y)
\simeq\operatorname{Map}_{\mathcal V}(V,[x,y]).
$$
左端只用到了指定的可表预层和幺半作用。让 $V$ 变化，就得到由 $[x,y]$ 代表的函子，从而确定映射对象 $[x,y]$。本文把后复合的因子写在左边，论文则把先复合的因子写在左边，所以要把论文的定理用于张量积次序反过来的幺半范畴 $\mathcal V^{\mathrm{rev}}$。论文中的右作用 $h_x\otimes_{\mathrm{rev}}V$ 就是这里的 $V\otimes h_x$，即 $\mathcal V$ 在预层范畴上的左作用。

# enriched category

The morphisms from $x$ to $y$ in a category form an anima. Sometimes they carry additional structure. For example, linear maps can be added and multiplied by scalars. An **enriched category** uses objects of a monoidal category to describe morphisms and specifies composition and units in that same category.

Let $X,Y,Z$ be vector spaces over a field $k$, and write $[X,Y]$ for the vector space of linear maps from $X$ to $Y$. Can composition itself be expressed as a linear map? First consider the map on the product
$$
\begin{aligned}
c\colon [Y,Z]\times[X,Y]&\longrightarrow[X,Z],\\
(g,f)&\longmapsto g\circ f.
\end{aligned}
$$
This map need not preserve addition. Take $X=Y=Z=k$ and let $e=\operatorname{id}_k$. Since $(e,e)=(e,0)+(0,e)$, additivity would imply
$$
e=c(e,e)=c(e,0)+c(0,e)=0.
$$

Holding either $f$ or $g$ fixed makes composition linear in the other variable. Thus the universal property of the tensor product gives a linear map
$$
\begin{aligned}
[Y,Z]\otimes_k[X,Y]&\longrightarrow[X,Z],\\
g\otimes f&\longmapsto g\circ f.
\end{aligned}
$$
A linear map from $k$ to $[X,X]$ is determined by the image of $1$. Choosing the identity map $\operatorname{id}_X$ as that image gives the unit
$$
k\longrightarrow[X,X],\qquad a\longmapsto a\operatorname{id}_X.
$$
The mapping objects are vector spaces, and both composition and units are linear maps. We say the category of vector spaces is **enriched over itself**.

## Definition

::: definition [Enriched precategory] {#def-enriched-precategory}
Let $(\mathcal V,\otimes,\mathbb 1)$ be a monoidal category and $S$ an anima. The objects of a **$\mathcal V$-enriched precategory** with object anima $S$ are the points of $S$. Each pair $x,y$ has a **mapping object** $[x,y]\in\mathcal V$, and each string $x_0,\ldots,x_n$ has a composition map
$$
[x_{n-1},x_n]\otimes\cdots\otimes[x_0,x_1]
\longrightarrow [x_0,x_n].
$$
For $n=0$, the empty tensor product is $\mathbb 1$ and the map is the unit $u_x\colon\mathbb 1\to[x,x]$. For $n=1$, it is the identity of the mapping object.

These data vary functorially along paths in $S$. Composing a string in stages gives a map homotopic to composing it all at once. The homotopies must themselves be coherent under further subdivision.

For the string $W,X,Y,Z$, we can begin by composing the two steps from $W$ to $Y$ or the two steps from $X$ to $Z$. In the diagram, $c$ denotes binary composition and $\alpha_{\mathcal V}$ the associator.

![The associator changes the parentheses in a triple tensor product. Two successive binary compositions on each side land in the mapping object from W to Z.](#fig-1)
*The homotopy between these composites must itself be coherent for longer strings.*

Subdivisions may include empty strings, which insert units. For $A=[x,y]$, the unit $u_y$ at the target goes on the left and the unit $u_x$ at the source goes on the right.

![One triangle inserts the identity of y on the left and the other the identity of x on the right. The diagonals are the unit constraints.](#fig-units)
*The two diagonals are the left and right unit constraints $\lambda$ and $\rho$ for $A$.*
:::

::: definition [Enriched category] {#def-enriched-category}
Let $\mathcal C$ be a $\mathcal V$-enriched precategory with object anima $S$. A morphism from $x$ to $y$ is a map from the unit $\mathbb 1$ to $[x,y]$ in $\mathcal V$. The anima of such morphisms is
$$
M(x,y)=\operatorname{Map}_{\mathcal V}(\mathbb 1,[x,y]).
$$
For $f\in M(x,y)$ and $g\in M(y,z)$, the composite $g\circ f$ is the map
$$
\mathbb 1\simeq\mathbb 1\otimes\mathbb 1
\xrightarrow{g\otimes f}[y,z]\otimes[x,y]
\xrightarrow{c}[x,z].
$$
A morphism admitting a homotopy inverse is an **equivalence**. Write $M(x,y)^{\mathrm{eq}}$ for the subanima of equivalences from $x$ to $y$.

We can now compare these equivalences with paths in $S$. Given a path from $x$ to $y$, keep the source of the identity $u_x$ fixed and transport its target along the path. This gives an equivalence from $x$ to $y$. We call $\mathcal C$ **complete** if the resulting comparison map
$$
\operatorname{Path}_S(x,y)\longrightarrow M(x,y)^{\mathrm{eq}}
$$
is an equivalence for every pair $x,y$. A **$\mathcal V$-enriched category** is a complete $\mathcal V$-enriched precategory.
:::

## Equivalent characterizations

**Representables and completeness.** Suppose $\mathcal V$ is [[presentable-category|presentable]] and its tensor product preserves small colimits separately in each variable. Let $\mathcal C$ be a small $\mathcal V$-enriched precategory with object anima $S$.

An enriched presheaf $F$ assigns an object $F(y)\in\mathcal V$ to each $y$, with structure maps $F(y)\otimes[z,y]\to F(z)$ compatible with units and composition. For the representable presheaf $h_x=[-,x]$, composition gives the structure maps
$$
h_x(y)\otimes[z,y]\longrightarrow h_x(z).
$$
Write $\mathcal P_{\mathcal V}(\mathcal C)$ for the category of enriched presheaves. Sending each object to the presheaf it represents gives a functor into the [[core|core]] of this category
$$
S\longrightarrow\mathcal P_{\mathcal V}(\mathcal C)^\simeq,\qquad x\longmapsto h_x.
$$
By Theorem C of Reutter and Zetto, $\mathcal C$ is complete if and only if this functor is fully faithful. Indeed, paths from $h_x$ to $h_y$ in the core are equivalences of presheaves. The enriched Yoneda lemma identifies the anima of these equivalences with $M(x,y)^{\mathrm{eq}}$. Under this identification the induced map on path animae is precisely the comparison map in the definition.

For example, regard the permutation group $\Sigma_2$ of a two-element set as an ordinary category with one object $x$. If we take $S=*$ for the corresponding $\mathsf{Set}$-enriched precategory, the only loop in $S$ is constant, yet $x$ has two automorphisms. The precategory is therefore not complete.

Completion replaces $S$ by the anima of representable presheaves and their equivalences. Here $h_x$ also has automorphism group $\Sigma_2$, so the new object anima is $B\Sigma_2$. Its based loops record the two automorphisms.

## Examples

**Animae and spectra.** A category $\mathcal C$ is enriched over the cartesian monoidal category $(\mathsf{An},\times,*)$. Take $S=\mathcal C^\simeq$ and mapping objects $\operatorname{Map}_{\mathcal C}(x,y)$. Completeness says that paths in the core correspond to equivalences in $\mathcal C$. A [[stable-category|stable category]] also admits enrichment over $(\mathsf{Sp},\wedge,\mathbb S)$ by its mapping spectra. In this case
$$
\operatorname{Map}_{\mathsf{Sp}}(\mathbb S,[x,y])
\simeq\Omega^\infty[x,y]\simeq\operatorname{Map}_{\mathcal C}(x,y).
$$

**Ordinary enrichment.** When $\mathcal V$ is an ordinary monoidal category, its mapping animae are discrete, so associativity and the unit laws reduce to equalities. The classical definition starts with a set of objects. Regarding this set as a discrete anima gives an enriched precategory in our convention. To complete it, take $S$ to be the groupoid of objects and isomorphisms, with precomposition and postcomposition transporting the mapping objects along isomorphisms. For $\mathcal V=\mathsf{Set}$ we recover ordinary categories.

In the opening example, $S$ is the groupoid of vector spaces and linear isomorphisms. A linear map from $k$ to $[X,Y]$ is determined by the image of $1$, so the underlying morphisms are precisely the linear maps from $X$ to $Y$.

Enrichment over $(\mathsf{Ab},\otimes_{\mathbb Z},\mathbb Z)$ gives a [[abelian-category|preadditive category]]. Each hom-set is an abelian group, and composition is additive in each variable. A preadditive category need not have a zero object. Taking modules over a commutative ring $R$ with tensor product $\otimes_R$ gives an $R$-linear category.

**Differential graded categories.** For enrichment over the ordinary category $(\mathsf{Ch}_k,\otimes_k,k[0])$ of cochain complexes, composition is a cochain map. For homogeneous elements $g,f$ this gives the graded Leibniz rule
$$
d(g\circ f)=dg\circ f+(-1)^{|g|}g\circ df.
$$
A cochain map from $k[0]$ to a mapping complex is determined by the image of $1$, which can be any degree-zero cocycle. For cochain complexes $X^\bullet,Y^\bullet$, this gives
$$
\operatorname{Hom}_{\mathsf{Ch}_k}(X^\bullet,Y^\bullet)
\cong Z^0([X^\bullet,Y^\bullet]).
$$

![A map from k in degree zero gives a degree-zero cocycle. The differential of a homotopy in degree minus one is the difference of two such cocycles.](#fig-2)
*Degree-zero cocycles are cochain maps, and $H^0$ records their homotopy classes. If $dh=f_1-f_0$, the maps $f_0,f_1$ have the same class in $H^0$.*

## Properties

**Enriched functors.** Let $\mathcal C,\mathcal D$ be $\mathcal V$-enriched categories. An enriched functor from $\mathcal C$ to $\mathcal D$ consists of a map $F$ between their object animae and morphisms
$$
F_{x,y}\colon[x,y]_{\mathcal C}\longrightarrow[Fx,Fy]_{\mathcal D},
$$
natural in $x,y$ and coherently compatible with units and all compositions. For binary composition, this gives the following commutative square.

![Composition followed by F is homotopic to applying F to both factors and then composing.](#fig-functor)
*The rows are composition in the two enriched categories.*

**Change of base.** Let $\mathcal C$ be a $\mathcal V$-enriched category with object anima $S$, and let $G\colon\mathcal V\to\mathcal W$ be a lax monoidal functor with structure maps $\mu,\epsilon$. Keeping $S$ and replacing $[x,y]$ by $G[x,y]$ gives a $\mathcal W$-enriched precategory. Write $A=[y,z]$ and $B=[x,y]$. The new composition and unit maps are
$$
\begin{gathered}
GA\otimes GB\xrightarrow{\mu}
G(A\otimes B)\xrightarrow{G(c)}G[x,z],\\
\mathbb 1_{\mathcal W}\xrightarrow{\epsilon}G(\mathbb 1_{\mathcal V})
\xrightarrow{G(u_x)}G[x,x].
\end{gathered}
$$
This change of base preserves existing equivalences but may introduce new ones. To obtain an enriched category we may therefore need to take the completion. For example, start with a discrete category on two objects and change base along the unique functor $\mathsf{Set}\to *$. The two distinct objects originally had no morphisms between them. Now there is exactly one morphism between each ordered pair of objects, so the objects are isomorphic. After completion the object anima is contractible.

For $G=\operatorname{Map}_{\mathcal V}(\mathbb 1,-)$, the mapping objects are the animae $M(x,y)$ from the definition. Since $\mathcal C$ is complete, this change of base gives its underlying category directly.

## Connections

The opposite category has mapping objects $[x,y]_{\mathcal C^{\mathrm{op}}}=[y,x]_{\mathcal C}$. This reverses the order of the tensor factors in composition, so $\mathcal C^{\mathrm{op}}$ is naturally enriched over $\mathcal V^{\mathrm{rev}}$. If $\mathcal V$ is braided, the braiding $\sigma$ lets us enrich the opposite over $\mathcal V$ itself, with composition given by
$$
[z,y]\otimes[y,x]\xrightarrow{\sigma}[y,x]\otimes[z,y]
\xrightarrow{c}[z,x].
$$

## Supplements

### Operadic description of coherence

The generalized nonsymmetric [[operad|operad]] $\mathsf{Assoc}_S$ records strings of objects. It is the [[left-fibration|left fibration]] classified by
$$
\begin{aligned}
\mathbb{\Delta}^{\mathrm{op}}&\longrightarrow\mathsf{An}, & [n]&\longmapsto S^{n+1},\\
\theta^{\mathrm{op}}&\longmapsto\theta^*,&
(a_0,\ldots,a_n)&\longmapsto(a_{\theta(0)},\ldots,a_{\theta(m)}),
\end{aligned}
$$
where $\theta\colon[m]\to[n]$ is order-preserving. For a string from $x_0$ to $x_n$, set $a_i=x_{n-i}$. This puts the later morphism on the left in a tensor product.

---

More precisely, a $\mathcal V$-enriched precategory with object anima $S$ is an $\mathsf{Assoc}_S$-algebra in $\mathcal V$, that is, a functor over $\mathbb{\Delta}^{\mathrm{op}}$ preserving inert morphisms
$$
\mathsf{Assoc}_S\longrightarrow\mathcal V^\otimes.
$$
Each consecutive pair $(a_i,a_{i+1})$ gives the mapping object $[a_{i+1},a_i]$. Selecting the endpoints gives composition, and repeating an entry gives a unit. For instance, $(z,y,x)$ gives $[y,z]\otimes[x,y]\to[x,z]$. Functoriality supplies coherent homotopies for all subdivisions and their refinements.

### Recovering mapping objects from presheaves

Under the hypotheses of the characterization above, Theorem A of Reutter and Zetto recovers the enriched precategory from its presheaf category together with the monoidal action and the marking $x\mapsto h_x$. For example, for every $V\in\mathcal V$ the enriched Yoneda lemma gives a natural equivalence
$$
\operatorname{Map}_{\mathcal P_{\mathcal V}(\mathcal C)}(V\otimes h_x,h_y)
\simeq\operatorname{Map}_{\mathcal V}(V,[x,y]).
$$
The left side uses only the marked presheaves and the action, so as a functor of $V$ it determines $[x,y]$. We put the later morphism on the left in a tensor product, while the paper puts the earlier one on the left. We therefore apply its results to $\mathcal V^{\mathrm{rev}}$, with tensor order reversed. The right action $h_x\otimes_{\mathrm{rev}}V$ in the paper is $V\otimes h_x$, the left action of $\mathcal V$ on the presheaf category.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[row sep=2.2em, column sep=1.6em]
{([Y,Z] \otimes [X,Y]) \otimes [W,X]} \arrow[rr, "\alpha_{\mathcal{V}}"] \arrow[d, "{c_{X,Y,Z} \otimes \operatorname{id}_{[W,X]}}"'] & & {[Y,Z] \otimes ([X,Y] \otimes [W,X])} \arrow[d, "{\operatorname{id}_{[Y,Z]} \otimes c_{W,X,Y}}"] \\
{[X,Z] \otimes [W,X]} \arrow[dr, "{c_{W,X,Z}}"'] & & {[Y,Z] \otimes [W,Y]} \arrow[dl, "{c_{W,Y,Z}}"] \\
& {[W,Z]} &
\end{tikzcd}
```

```tikz fig-2 zh
\begin{tikzpicture}[>=stealth, scale=0.92]
  \draw[rounded corners=3pt, red!62!black, thick, fill=red!6] (-4.05,-0.75) rectangle (-1.55,0.75);
  \node[font=\small, text=red!62!black] at (-2.8,0.28) {$[X^\bullet, Y^\bullet]^{-1}$};
  \node[font=\scriptsize, text=red!62!black] at (-2.8,-0.28) {$\text{上链同伦}\; h$};
  \draw[rounded corners=3pt, black!65, thick] (-0.42,-0.88) rectangle (3.32,0.88);
  \draw[rounded corners=2pt, teal!65!black, thick, fill=teal!8] (-0.2,-0.65) rectangle (1.56,0.4);
  \node[font=\small] at (2.44,-0.12) {$[X^\bullet, Y^\bullet]^0$};
  \node[font=\scriptsize, text=teal!65!black] at (0.68,-0.12) {$Z^0 = \ker d^0$};
  \draw[rounded corners=3pt, black!55, dashed] (4.4,-0.75) rectangle (6.35,0.75);
  \node[font=\small, text=black!75] at (5.375,0) {$[X^\bullet, Y^\bullet]^1$};
  \draw[->, thick, red!62!black] (-1.55,-0.12) -- node[above, font=\scriptsize] {$d^{-1}$} (-0.2,-0.12);
  \draw[->, thick, black!70] (3.32,0) -- node[above, font=\scriptsize] {$d^0$} (4.4,0);
  \node (U) at (0.68,2.0) {$k[0]$};
  \draw[->, very thick, teal!65!black] (U) -- node[right, pos=0.35, font=\scriptsize, text=teal!65!black] {$\text{取值}\;1\mapsto f$} (0.68,0.4);
\end{tikzpicture}
```

```tikz fig-2 en
\begin{tikzpicture}[>=stealth, scale=0.92]
  \draw[rounded corners=3pt, red!62!black, thick, fill=red!6] (-4.05,-0.75) rectangle (-1.55,0.75);
  \node[font=\small, text=red!62!black] at (-2.8,0.28) {$[X^\bullet, Y^\bullet]^{-1}$};
  \node[font=\scriptsize, text=red!62!black] at (-2.8,-0.28) {$\text{homotopy}\; h$};
  \draw[rounded corners=3pt, black!65, thick] (-0.42,-0.88) rectangle (3.32,0.88);
  \draw[rounded corners=2pt, teal!65!black, thick, fill=teal!8] (-0.2,-0.65) rectangle (1.56,0.4);
  \node[font=\small] at (2.44,-0.12) {$[X^\bullet, Y^\bullet]^0$};
  \node[font=\scriptsize, text=teal!65!black] at (0.68,-0.12) {$Z^0 = \ker d^0$};
  \draw[rounded corners=3pt, black!55, dashed] (4.4,-0.75) rectangle (6.35,0.75);
  \node[font=\small, text=black!75] at (5.375,0) {$[X^\bullet, Y^\bullet]^1$};
  \draw[->, thick, red!62!black] (-1.55,-0.12) -- node[above, font=\scriptsize] {$d^{-1}$} (-0.2,-0.12);
  \draw[->, thick, black!70] (3.32,0) -- node[above, font=\scriptsize] {$d^0$} (4.4,0);
  \node (U) at (0.68,2.0) {$k[0]$};
  \draw[->, very thick, teal!65!black] (U) -- node[right, pos=0.35, font=\scriptsize, text=teal!65!black] {$\text{evaluation}\;1\mapsto f$} (0.68,0.4);
\end{tikzpicture}
```

```tikz fig-functor
\begin{tikzcd}[row sep=3em,column sep=3em]
{[y,z]\otimes[x,y]}\arrow[r,"c"]\arrow[d,"{F_{y,z}\otimes F_{x,y}}"']\arrow[dr,phantom,"\simeq"]&{[x,z]}\arrow[d,"{F_{x,z}}"]\\
{[Fy,Fz]\otimes[Fx,Fy]}\arrow[r,"c"']&{[Fx,Fz]}
\end{tikzcd}
```

```tikz fig-units
\begin{tikzcd}[row sep=2.8em,column sep=2.7em]
\mathbb 1\otimes A\arrow[r,"{u_y\otimes1}"]\arrow[dr,"\lambda"'] &{[y,y]\otimes A}\arrow[d,"c"] &&A\otimes\mathbb 1\arrow[r,"{1\otimes u_x}"]\arrow[dr,"\rho"']&{A\otimes[x,x]}\arrow[d,"c"]\\
&A&&&A
\end{tikzcd}
```
