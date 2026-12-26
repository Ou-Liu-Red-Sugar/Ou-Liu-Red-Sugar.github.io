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
locators = [{page = 3, locator = "Theorem A"}, {page = 4, locator = "Theorem C"}, {page = 53, locator = "Warning 7.26"}]

[[references]]
author = "香蕉空间"
title = "充实范畴"
url = "https://github.com/banana-space/banana/blob/0865b90cca6ff5e839e3c1cedcbf8f3137e90309/content/wiki/%E5%85%85%E5%AE%9E%E8%8C%83%E7%95%B4/index.md"
lang = "zh"
locators = [{locator = "充实范畴、充实函子"}]
+++

# 充实范畴

设 $k$ 是域。两个 $k$-向量空间之间的线性映射也组成向量空间。要让映射的复合成为线性映射，该给它怎样的定义域？

直接取两个映射空间的积就有困难。取 $e=\operatorname{id}_k$。若 $c(g,f)=g\circ f$ 在这个积上线性，就有
$$
e=c(e,e)=c(e,0)+c(0,e)=0.
$$

复合对每个变元分别线性，因而给出张量积上的线性映射。恒等映射也可以用线性映射来指定。
$$
\begin{aligned}
\operatorname{Hom}_k(Y,Z)\otimes_k\operatorname{Hom}_k(X,Y)
&\longrightarrow\operatorname{Hom}_k(X,Z),\\
g\otimes f&\longmapsto g\circ f,\\
k&\longrightarrow\operatorname{Hom}_k(X,X),\\
a&\longmapsto a\operatorname{id}_X.
\end{aligned}
$$
这样，映射之间的线性结构连同复合、单位都能在向量空间范畴中表达。我们说向量空间范畴在自身上**充实**。把这里的张量积和 $k$ 换成一般幺半范畴的张量积和单位对象，就能用同一方式描述其他映射对象。

## 定义

设 $(\mathcal V,\otimes,\mathbb 1)$ 是幺半范畴，$S$ 是生象。以 $S$ 为对象生象的 **$\mathcal V$-充实预范畴**给每对 $x,y\in S$ 配备映射对象 $[x,y]\in\mathcal V$，并给每串对象配备复合态射
$$
[x_{n-1},x_n]\otimes\cdots\otimes[x_0,x_1]
\longrightarrow [x_0,x_n].
$$
没有箭头的串给出单位 $u_x\colon\mathbb 1\to[x,x]$。这些态射随对象变化，并与把串分段复合的各种方式同伦相容。下图画出三条态射的两种复合，其中 $c$ 是二元复合，$\alpha_{\mathcal V}$ 是结合等价。

![三个映射对象的张量积经由结合等价改变括号。沿两边作两次二元复合，都映到从 W 到 Z 的映射对象。](#fig-1)
*两种复合之间的同伦还须与更长的串相容。*

插入单位后，两种二元复合分别与左、右单位等价相容。

![两个三角形分别在左边插入 y 的恒等态射、在右边插入 x 的恒等态射。两条斜边是幺半结构的单位等价。](#fig-units)
*图中 $A=[x,y]$。*

怎样判断 $x$ 与 $y$ 等价？先从单位对象映入 $[x,y]$，得到态射所成的生象
$$
M(x,y)=\operatorname{Map}_{\mathcal V}(\mathbb 1,[x,y]).
$$
记 $M(x,y)^{\mathrm{eq}}$ 为其中由可逆态射组成的分支之并。这里的可逆性是指按上述复合有同伦逆。在第二个变元上，沿 $S$ 中从 $x$ 到 $y$ 的路径运输 $x$ 的恒等态射，得到从 $x$ 到 $y$ 的等价。

若对每对 $x,y$，由此得到的映射
$$
\operatorname{Path}_S(x,y)\longrightarrow M(x,y)^{\mathrm{eq}}
$$
都是等价，就称这个充实预范畴为 **$\mathcal V$-充实范畴**。这项要求称为完备性。

## 等价刻画

**可表预层与完备性.** 设 $\mathcal V$ 是[[presentable-category|可表现范畴]]，张量积对每个变元都保持小余极限，$\mathcal C$ 是小的 $\mathcal V$-充实预范畴。给 $x$ 配上可表预层 $h_x=[-,x]$。从 $z$ 到 $y$ 的态射可以与从 $y$ 到 $x$ 的态射复合，这正好给出 $h_x$ 的预层结构。
$$
h_x(y)\otimes[z,y]\longrightarrow h_x(z).
$$
记 $\mathcal P_{\mathcal V}(\mathcal C)$ 为充实预层范畴。Reutter 和 Zetto 的定理 C 说明，$\mathcal C$ 完备当且仅当下列映到预层范畴的核的函子全忠实。
$$
S\longrightarrow\mathcal P_{\mathcal V}(\mathcal C)^\simeq,\qquad x\longmapsto h_x.
$$
事实上，充实 Yoneda 引理把 $h_x$ 和 $h_y$ 之间的等价认作 $x$ 与 $y$ 之间的等价。因此，这个函子全忠实，恰好是说定义中的路径比较映射对每对 $x,y$ 都是等价。

例如，在集合上充实时，把二元集的自同构群 $\Sigma_2$ 看作只有一个对象的经典范畴。先取 $S=*$，它只有常值环路，唯一对象所表示的预层却有两个自同构。取完备化就是把 $S$ 换成所有可表预层和它们之间的等价组成的生象。这个例子中得到的是 $B\Sigma_2$。

## 例子

**生象与谱.** 范畴 $\mathcal C$ 在乘积幺半范畴 $(\mathsf{An},\times,*)$ 上充实。取 $S=\mathcal C^\simeq$，映射对象为 $\operatorname{Map}_{\mathcal C}(x,y)$。完备性正是说[[core|群胚核]]中的路径对应于 $\mathcal C$ 中的等价。若 $\mathcal C$ 是[[stable-category|稳定范畴]]，还可以用映射谱在 $(\mathsf{Sp},\wedge,\mathbb S)$ 上充实。此时
$$
\operatorname{Map}_{\mathsf{Sp}}(\mathbb S,[x,y])
\simeq\Omega^\infty[x,y]\simeq\operatorname{Map}_{\mathcal C}(x,y).
$$

**经典充实范畴.** 若 $\mathcal V$ 为经典幺半范畴，映射生象是静止的，结合律和单位律便化为等式。经典定义把对象列成集合，按上面的约定先得到充实预范畴。要满足完备性，就把对象及其同构组成的群胚作为 $S$。例如，取 $\mathcal V=\mathsf{Set}$，所得的正是经典范畴。开头的线性例子中，从 $k$ 到 $\operatorname{Hom}_k(X,Y)$ 的线性映射由 $1$ 的像决定，故底层范畴的态射恰好是从 $X$ 到 $Y$ 的线性映射。

在 Abel 群范畴 $(\mathsf{Ab},\otimes_{\mathbb Z},\mathbb Z)$ 上充实，得到[[abelian-category|Abel 群-范畴]]，也称预加性范畴。这里不要求预加性范畴有零对象。把 Abel 群换成交换环 $R$ 上的模，张量积改为 $\otimes_R$，就得到 $R$-线性范畴。

**微分分次范畴.** 若在经典上链复形范畴 $(\mathsf{Ch}_k,\otimes_k,k[0])$ 上充实，复合是上链映射。对齐次元 $g,f$，这就给出分次 Leibniz 法则
$$
d(g\circ f)=dg\circ f+(-1)^{|g|}g\circ df.
$$
从 $k[0]$ 映到映射复形，$1$ 的像可以是任意零次上闭链。以上链复形 $X^\bullet,Y^\bullet$ 为例，
$$
\operatorname{Hom}_{\mathsf{Ch}_k}(X^\bullet,Y^\bullet)
\cong Z^0([X^\bullet,Y^\bullet]).
$$

![从 k 的零次复形映入映射复形，得到零次上闭链。负一次的上链同伦在微分下给出两个上闭链的差。](#fig-2)
*若 $dh=f_1-f_0$，则 $f_0,f_1$ 在 $H^0$ 中给出同一个类。*

## 性质

**充实函子.** 除了对象生象间的映射 $F$，还要给出映射对象间的态射 $F_{x,y}$，与单位和所有复合同伦相容。二元复合的相容性给出方块

![先作复合再应用 F，与先对两个因子应用 F 再作复合，给出同伦的映射。](#fig-functor)
*方块两行分别在两个充实范畴中作复合。*

**基变换.** 设 $G\colon\mathcal V\to\mathcal W$ 是松幺半函子，结构态射为 $\mu,\epsilon$。先保留 $S$，将 $[x,y]$ 换为 $G[x,y]$，得到 $\mathcal W$-充实预范畴。记 $A=[y,z]$，$B=[x,y]$。新的复合与单位为
$$
\begin{gathered}
GA\otimes GB\xrightarrow{\mu}
G(A\otimes B)\xrightarrow{G(c)}G[x,z],\\
\mathbb 1_{\mathcal W}\xrightarrow{\epsilon}G(\mathbb 1_{\mathcal V})
\xrightarrow{G(u_x)}G[x,x].
\end{gathered}
$$
这一步可能产生新的等价，因而还要取完备化。例如，取唯一函子 $\mathsf{Set}\to *$，把只有两个对象的离散范畴沿它作基变换。此时任意两个对象间恰有一条态射，两个对象已同构，完备化后的对象生象可缩。

取 $G=\operatorname{Map}_{\mathcal V}(\mathbb 1,-)$，所得的生象值充实恰好给出底层范畴。

## 关联

反范畴取 $[x,y]_{\mathcal C^{\mathrm{op}}}=[y,x]_{\mathcal C}$，因而通常在张量积次序反过来的幺半范畴上充实。若 $\mathcal V$ 有辫结构，就可仍在 $\mathcal V$ 上充实，复合为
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
取相邻两项给出映射对象，取两端给出整串的复合，重复一项给出单位。函子的复合相容性同时给出各种分段方式所需的同伦。例如，$(z,y,x)$ 给出 $[y,z]\otimes[x,y]\to[x,z]$。

### 从充实预层恢复映射对象

在等价刻画的假设下，Reutter 和 Zetto 的定理 A 说明，由充实预层范畴连同幺半作用和 $x\mapsto h_x$ 就能恢复原来的充实预范畴。以映射对象为例，由充实 Yoneda 引理，任取 $V\in\mathcal V$，有自然等价
$$
\operatorname{Map}_{\mathcal P_{\mathcal V}(\mathcal C)}(V\otimes h_x,h_y)
\simeq\operatorname{Map}_{\mathcal V}(V,[x,y]).
$$
左端只用到预层及其上的作用，因此它作为 $V$ 的函子确定 $[x,y]$。本文把后复合的因子写在左边，论文则把先复合的因子写在左边。因此把论文的定理用于张量积次序反过来的幺半范畴 $\mathcal V^{\mathrm{rev}}$。论文中的右作用 $h_x\otimes_{\mathrm{rev}}V$ 就是 $V\otimes h_x$，即 $\mathcal V$ 在预层范畴上的左作用。

# enriched category

The linear maps between two vector spaces over a field $k$ form a vector space themselves. What domain makes composition a linear map?

The product of the two mapping spaces will not do. Write $e=\operatorname{id}_k$. If $c(g,f)=g\circ f$ were linear on the product, we would have
$$
e=c(e,e)=c(e,0)+c(0,e)=0.
$$

Composition is linear in each variable separately, so it induces a linear map on the tensor product. A linear map also picks out the identity.
$$
\begin{aligned}
\operatorname{Hom}_k(Y,Z)\otimes_k\operatorname{Hom}_k(X,Y)
&\longrightarrow\operatorname{Hom}_k(X,Z),\\
g\otimes f&\longmapsto g\circ f,\\
k&\longrightarrow\operatorname{Hom}_k(X,X),\\
a&\longmapsto a\operatorname{id}_X.
\end{aligned}
$$
The category of vector spaces thus describes its own mapping objects, composition and units. We say it is **enriched** over itself. The tensor product and unit of any monoidal category let us describe composition and identities in the same way.

## Definition

Let $(\mathcal V,\otimes,\mathbb 1)$ be a monoidal category and $S$ an anima. A **$\mathcal V$-enriched precategory** with object anima $S$ assigns a mapping object $[x,y]\in\mathcal V$ to each pair $x,y\in S$ and a composition map to every string of objects,
$$
[x_{n-1},x_n]\otimes\cdots\otimes[x_0,x_1]
\longrightarrow [x_0,x_n].
$$
A string with no arrows gives the unit $u_x\colon\mathbb 1\to[x,x]$. These maps vary functorially with the objects and coherently with every way of composing in stages. The diagram shows the two ways of composing three arrows, with $c$ denoting binary composition and $\alpha_{\mathcal V}$ the associator.

![The associator changes the parentheses in a triple tensor product. Two successive binary compositions on each side land in the mapping object from W to Z.](#fig-1)
*The homotopy between these composites must itself be coherent for longer strings.*

Inserting a unit in binary composition recovers the left and right unit constraints.

![One triangle inserts the identity of y on the left and the other the identity of x on the right. The diagonals are the unit constraints.](#fig-units)
*Here $A=[x,y]$.*

To tell when $x$ and $y$ are equivalent, first form the anima of morphisms by mapping out of the unit,
$$
M(x,y)=\operatorname{Map}_{\mathcal V}(\mathbb 1,[x,y]).
$$
Let $M(x,y)^{\mathrm{eq}}$ be the union of components consisting of morphisms that have homotopy inverses under this composition. Transporting the identity of $x$ in the second variable along a path from $x$ to $y$ gives an equivalence.

A **$\mathcal V$-enriched category** is a $\mathcal V$-enriched precategory for which the resulting map
$$
\operatorname{Path}_S(x,y)\longrightarrow M(x,y)^{\mathrm{eq}}
$$
is an equivalence for every $x,y$. This requirement is called completeness.

## Equivalent characterizations

**Representables and completeness.** Suppose $\mathcal V$ is [[presentable-category|presentable]], its tensor product preserves small colimits separately in each variable, and $\mathcal C$ is a small $\mathcal V$-enriched precategory. Associate to $x$ the representable presheaf $h_x=[-,x]$. Precomposition gives its presheaf structure,
$$
h_x(y)\otimes[z,y]\longrightarrow h_x(z).
$$
Write $\mathcal P_{\mathcal V}(\mathcal C)$ for the category of enriched presheaves. By Theorem C of Reutter and Zetto, $\mathcal C$ is complete precisely when the following functor into the core of the presheaf category is fully faithful.
$$
S\longrightarrow\mathcal P_{\mathcal V}(\mathcal C)^\simeq,\qquad x\longmapsto h_x.
$$
Indeed, the enriched Yoneda lemma identifies equivalences between $h_x$ and $h_y$ with equivalences between $x$ and $y$. Full faithfulness says that the map from the path anima in $S$ to this anima of equivalences is itself an equivalence.

For example, in enrichment over sets, regard the permutation group $\Sigma_2$ as an ordinary one-object category. Take $S$ to be a point. The presheaf represented by the sole object has two automorphisms. Completion replaces $S$ by the anima of representable presheaves and their equivalences, here $B\Sigma_2$.

## Examples

**Animae and spectra.** A category $\mathcal C$ is enriched over the cartesian monoidal category $(\mathsf{An},\times,*)$. Take $S=\mathcal C^\simeq$ and mapping objects $\operatorname{Map}_{\mathcal C}(x,y)$. Completeness says that paths in the [[core|core]] correspond to equivalences in $\mathcal C$. A [[stable-category|stable category]] also admits enrichment over $(\mathsf{Sp},\wedge,\mathbb S)$ by its mapping spectra. In this case
$$
\operatorname{Map}_{\mathsf{Sp}}(\mathbb S,[x,y])
\simeq\Omega^\infty[x,y]\simeq\operatorname{Map}_{\mathcal C}(x,y).
$$

**Ordinary enrichment.** When $\mathcal V$ is an ordinary monoidal category, its mapping animae are discrete, so associativity and the unit laws reduce to equalities. The classical definition starts with a set of objects. In our convention this first gives an enriched precategory. For completeness take $S$ to be the groupoid of objects and their isomorphisms. For example, enrichment over $\mathsf{Set}$ gives ordinary categories. In the opening example a linear map from $k$ to $\operatorname{Hom}_k(X,Y)$ is determined by the image of $1$, so the underlying morphisms are precisely the linear maps from $X$ to $Y$.

Enrichment over $(\mathsf{Ab},\otimes_{\mathbb Z},\mathbb Z)$ gives an [[abelian-category|Ab-enriched category]], also called a preadditive category. Here a preadditive category need not have a zero object. Taking modules over a commutative ring $R$ with tensor product $\otimes_R$ gives an $R$-linear category.

**Differential graded categories.** For enrichment over the ordinary category $(\mathsf{Ch}_k,\otimes_k,k[0])$ of cochain complexes, composition is a cochain map. For homogeneous elements $g,f$ this gives the graded Leibniz rule
$$
d(g\circ f)=dg\circ f+(-1)^{|g|}g\circ df.
$$
A cochain map out of $k[0]$ can take $1$ to any degree-zero cocycle. For example, for cochain complexes $X^\bullet,Y^\bullet$ we have
$$
\operatorname{Hom}_{\mathsf{Ch}_k}(X^\bullet,Y^\bullet)
\cong Z^0([X^\bullet,Y^\bullet]).
$$

![A map from k in degree zero gives a degree-zero cocycle. The differential of a homotopy in degree minus one is the difference of two such cocycles.](#fig-2)
*If $dh=f_1-f_0$, the maps $f_0,f_1$ have the same class in $H^0$.*

## Properties

**Enriched functors.** In addition to a map $F$ of object animae, an enriched functor supplies maps $F_{x,y}$ of mapping objects coherently compatible with the units and all compositions. For binary composition we have the square below.

![Composition followed by F is homotopic to applying F to both factors and then composing.](#fig-functor)
*The rows are composition in the two enriched categories.*

**Change of base.** Let $G\colon\mathcal V\to\mathcal W$ be a lax monoidal functor with structure maps $\mu,\epsilon$. Keeping $S$ and replacing $[x,y]$ by $G[x,y]$ gives a $\mathcal W$-enriched precategory. Write $A=[y,z]$ and $B=[x,y]$. Composition and units are
$$
\begin{gathered}
GA\otimes GB\xrightarrow{\mu}
G(A\otimes B)\xrightarrow{G(c)}G[x,z],\\
\mathbb 1_{\mathcal W}\xrightarrow{\epsilon}G(\mathbb 1_{\mathcal V})
\xrightarrow{G(u_x)}G[x,x].
\end{gathered}
$$
This step can introduce new equivalences, so we then take the completion. For example, change base along the unique functor $\mathsf{Set}\to *$ starting with a discrete category on two objects. There is now exactly one morphism between any two objects. They are isomorphic and the object anima after completion is contractible.

Taking $G=\operatorname{Map}_{\mathcal V}(\mathbb 1,-)$ recovers the underlying category by enrichment in animae.

## Connections

The opposite has $[x,y]_{\mathcal C^{\mathrm{op}}}=[y,x]_{\mathcal C}$ and is enriched over the base with the tensor order reversed. If $\mathcal V$ is braided, the opposite can be enriched over $\mathcal V$ itself using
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
Here $\theta\colon[m]\to[n]$ is order-preserving. For a string from $x_0$ to $x_n$, set $a_i=x_{n-i}$. This puts the later morphism on the left in a tensor product.

---

Precisely, an enriched precategory is an $\mathsf{Assoc}_S$-algebra in $\mathcal V$, that is, a functor over $\mathbb{\Delta}^{\mathrm{op}}$ preserving inert morphisms,
$$
\mathsf{Assoc}_S\longrightarrow\mathcal V^\otimes.
$$
Selecting consecutive pairs gives the mapping objects, selecting the endpoints gives composition, and repeating an entry gives a unit. Functoriality supplies the coherent homotopies for all subdivisions. For instance, $(z,y,x)$ gives $[y,z]\otimes[x,y]\to[x,z]$.

### Recovering mapping objects from presheaves

Under the hypotheses of the characterization above, Theorem A of Reutter and Zetto recovers the enriched precategory from its presheaf category with its module structure and the marking $x\mapsto h_x$. For instance, the enriched Yoneda lemma gives a natural equivalence for every $V\in\mathcal V$,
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
