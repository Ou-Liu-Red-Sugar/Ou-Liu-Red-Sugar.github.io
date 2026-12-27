+++
order = 28
catalog_order = 36
related = ["simplicial-object", "totalization", "cech-nerve", "sheaf", "homotopy-coherent", "pro-constant-cosimplicial-object", "cocycle-condition", "equalizer", "faithfully-flat", "fpqc-covering", "core", "abelian-category"]
glossary = ["I:cosimplicial object"]
keywords = ["余面映射", "余退化映射", "coface", "codegeneracy", "Amitsur", "余单纯恒等式"]
tags = ["GMMW", "GN4L"]

[[references]]
author = "The Stacks Project Authors"
title = "Dold-Kan for cosimplicial objects"
url = "https://stacks.math.columbia.edu/tag/019H"
lang = "en"
locators = [{locator = "§14.25, Lemma 14.25.1"}]

[[references]]
author = "The Stacks Project Authors"
title = "Descent for modules"
url = "https://stacks.math.columbia.edu/tag/023M"
lang = "en"
locators = [{locator = "Lemma 35.3.6"}]
+++

# 余单纯对象

设 $U\to X$ 是覆盖，各重纤维积都存在，$\mathcal F$ 是集合值预层。若 $U$ 上的截面来自 $X$，那么沿二重交叠 $U\times_X U$ 的两个投影作限制，所得的截面必定相同。这是因为两个投影与 $U\to X$ 的复合相同。把两个因子编号为 $0,1$，相应的投影记作 $p_0,p_1$，再记对角映射为 $\delta$。

![两个投影从二重交叠指向 U，对角映射反向。对预层取值，三条箭头都反向。](#fig-restrictions)
*沿对角线再限制，两次都回到原截面，因为 $p_0\delta=p_1\delta=\operatorname{id}_U$。*

从三重交叠到二重交叠有三个投影，分别略去坐标 $0,1,2$。反向的两条映射则分别重复坐标 $0$ 和坐标 $1$。

在更高次的交叠上也可以这样略去或重复坐标。把各重交叠和这些映射放在一起，就得到覆盖的 [[cech-nerve|Čech 脉]]。逐层取 $\mathcal F$ 的值，箭头的方向都反过来，就得到一个**余单纯对象**。

## 定义

单形范畴 $\mathbb{\Delta}$ 的对象是有限非空全序集 $[n]=\{0<\cdots<n\}$，态射是保序映射。范畴 $\mathcal D$ 中的**余单纯对象**是函子
$$
Q^\bullet\colon\mathbb{\Delta}\longrightarrow\mathcal D,\qquad [n]\longmapsto Q^n.
$$

单射 $\delta^i\colon[n-1]\to[n]$ 略去 $i$，满射 $\sigma^j\colon[n+1]\to[n]$ 把 $j,j+1$ 合并为 $j$。它们分别诱导**余面映射**和**余退化映射**。
$$
\begin{aligned}
d^i=Q(\delta^i)&\colon Q^{n-1}\to Q^n &&(n\ge1,\ 0\le i\le n),\\
s^j=Q(\sigma^j)&\colon Q^{n+1}\to Q^n &&(0\le j\le n).
\end{aligned}
$$

## 例子

**截面的限制.** 记 $U_n=U^{\times_X(n+1)}$。开头的余单纯对象在第 $n$ 层取值 $Q^n=\mathcal F(U_n)$。从二重交叠中略去第 $0$ 个坐标，剩下的是第 $1$ 个坐标，所以对应的投影是 $p_1$。这就解释了下式中两个下标为什么要对调。
$$
d^0=p_1^*,\qquad d^1=p_0^*,\qquad s^0=\delta^*.
$$

**Amitsur 余单纯环.** 构造 Čech 脉并不要求 $U\to X$ 是覆盖。例如，取经典交换环同态 $A\to B$ 所给的态射 $\operatorname{Spec}B\to\operatorname{Spec}A$。对各重纤维积取函数环，得到
$$
Q^n=B^{\otimes_A(n+1)}.
$$
余面映射在略去的坐标处插入 $1$，余退化映射把对应于重复坐标的两个因子相乘。于是
$$
\begin{gathered}
d^0(b)=1\otimes b,\qquad d^1(b)=b\otimes1,\\
s^0(b_0\otimes b_1)=b_0b_1.
\end{gathered}
$$
在 $b$ 两边各插入一个 $1$，先插哪一边都一样。
$$
d^2d^0(b)=1\otimes b\otimes1=d^0d^1(b).
$$

## 性质

**整体化.** 怎样描述各层截面连同它们之间的相容数据？在一般的范畴 $\mathcal D$ 里，把选取截面换成从同一对象 $T$ 映到各层。要使这些态射构成锥，就要给出从常值图表 $\operatorname{const}T$ 到 $Q^\bullet$ 的自然变换。

若 $Q^\bullet$ 的极限存在，称它为 $Q^\bullet$ 的[[totalization|整体化]]，记作
$$
\operatorname{Tot}(Q^\bullet)=\lim_{[n]\in\mathbb{\Delta}}Q^n.
$$
把 $T$ 到整体化的态射与各层投影复合，就得到这样的锥。由极限的泛性质，有自然等价
$$
\begin{aligned}
&\operatorname{Map}_{\mathcal D}(T,\operatorname{Tot}(Q^\bullet))\\
&\quad\simeq\operatorname{Map}_{\operatorname{Fun}(\mathbb{\Delta},\mathcal D)}
(\operatorname{const}T,Q^\bullet).
\end{aligned}
$$

![整体化向前三层投影。第零层到第一层的两条余面映射有公共左逆。第一层到第二层只画出三条余面映射。](#fig-1)
*两条同伦 $d^0\mathrm{ev}_0\simeq\mathrm{ev}_1$ 和 $d^1\mathrm{ev}_0\simeq\mathrm{ev}_1$ 给出了比较两次限制的办法。*

**三重交叠.** 现在让开头的预层 $\mathcal F$ 取值于 $\mathsf{An}$。取 $t\in\operatorname{Tot}(Q^\bullet)$，记 $x=\mathrm{ev}_0(t)$，$y=\mathrm{ev}_1(t)$。上图的两条同伦在 $t$ 处分别给出从 $d^0(x)$ 和 $d^1(x)$ 到 $y$ 的路径。先从 $d^1(x)$ 走到 $y$，再反向沿另一条路径走到 $d^0(x)$，便得到
$$
h\colon d^1(x)\simeq d^0(x).
$$
把 $h$ 沿对角线限制回 $U$，就得到 $x$ 处的一条环路。锥的相容数据中包含从这条环路 $s^0(h)$ 到常值路径的同伦。在三重交叠上，沿三个投影限制 $h$，得到下图的三条边。

![第一份截面到第二份的路径为 d²h，第二份到第三份为 d⁰h，第一份直接到第三份为 d¹h。](#fig-2)
*略去中间一个坐标得到底边 $d^1(h)$。在每个顶点，用余单纯恒等式认同同一截面的不同写法。*

三角形内部的同伦 $\eta$ 把底边和另两条边的复合联系起来，这就是三重交叠上的[[cocycle-condition|上闭链条件]]。更高各层还要指定相容的高阶同伦。若 $\mathcal F$ 取值于 $\mathsf{Cat}$，可逐层取[[core|群胚核]]。由于取群胚核保持极限，整体化中的对象也可以这样描述，此时比较两次限制的路径就是对象间的等价。

**经典范畴.** 若 $\mathcal D$ 是经典范畴，映射生象都是静止的，[[homotopy-coherent|同伦相容]]条件就化为等式。特别地，锥在第零层的态射 $x\colon T\to Q^0$ 满足 $d^0 x=d^1 x$。

反过来，满足这个等式的 $x$ 唯一确定了整个锥。对 $[n]$ 中任一顶点 $v\colon[0]\to[n]$，锥在第 $n$ 层的态射只能是 $Q(v)x$。为什么选哪个顶点都一样？任取两个相邻顶点，把连接它们的边记作 $a\colon[1]\to[n]$。由假设，
$$
Q(a)d^1 x=Q(a)d^0 x.
$$
两边正是从这两个顶点得到的态射。依次比较相邻顶点，就知道所有顶点都给出同一条态射。保序映射把顶点送到顶点，所以这些态射确实构成锥。于是只要右边的[[equalizer|等化子]]存在，就有
$$
\operatorname{Tot}(Q^\bullet)\cong\operatorname{Eq}(Q^0\overset{d^0}{\underset{d^1}{\rightrightarrows}}Q^1).
$$

**Amitsur 图表的下降.** 回到环同态 $A\to B$。由上面的等化子公式，整体化由 $B$ 中满足 $1\otimes b=b\otimes1$ 的元素组成。什么时候可以由这些元素恢复 $A$？

若 $A\to B$ [[faithfully-flat|忠实平坦]]，则 $\operatorname{Spec} B\to\operatorname{Spec} A$ 是 [[fpqc-covering|fpqc 覆盖]]。由忠实平坦下降，下列 $A$-模序列在 $A$ 和 $B$ 处正合。
$$
0\longrightarrow A\longrightarrow B
\xrightarrow{\,d^0-d^1\,} B\otimes_A B.
$$
因此
$$
A\xrightarrow{\sim}\operatorname{Tot}(Q^\bullet)
\cong\{b\in B\mid1\otimes b=b\otimes1\}.
$$
单有平坦性还不够。局部化 $\mathbb Z\to B=\mathbb Z[1/2]$ 是平坦的，取谱后却漏掉了闭点 $(2)$。乘法给出 $B\otimes_{\mathbb Z}B\cong B$，两次限制在此同构下都变成恒等映射。因此整体化就是 $B$，其中的 $1/2$ 并不来自整数。

## 关联

取反函子 $(Q^\bullet)^{\mathrm{op}}\colon\mathbb{\Delta}^{\mathrm{op}}\to\mathcal D^{\mathrm{op}}$，就得到 $\mathcal D^{\mathrm{op}}$ 中的[[simplicial-object|单纯对象]]。开头的例子从单纯对象 Čech 脉 $U_\bullet$ 出发，利用预层的反变性得到余单纯对象 $\mathcal F(U_\bullet)$。若整体化存在，$\mathcal F$ 对该覆盖满足下降，恰好是说下列典范映射是等价。
$$
\mathcal F(X)\longrightarrow\operatorname{Tot}\bigl(\mathcal F(U_\bullet)\bigr).
$$

若只考察前 $n+1$ 层，就把图表限制到 $[0],\ldots,[n]$ 组成的满子范畴 $\mathbb{\Delta}_{\le n}$ 上。假设下列极限都存在，记第 $n$ 阶部分整体化为
$$
T_n=\lim_{[q]\in\mathbb{\Delta}_{\le n}}Q^q.
$$
限制映射给出一座塔 $\cdots\to T_2\to T_1\to T_0\simeq Q^0$。若这座塔在 $\operatorname{Pro}(\mathcal D)$ 中等价于常值对象，就称 $Q^\bullet$ 为[[pro-constant-cosimplicial-object|pro-常值余单纯对象]]。

## 补充

### 余单纯恒等式与上链复形

单形范畴中同一保序映射的不同分解，经过 $Q^\bullet$ 给出下列同伦。更长复合所需的相容数据也由函子给出。
$$
\begin{aligned}
d^j d^i&\simeq d^i d^{j-1} &&(i<j),\\
s^j s^i&\simeq s^i s^{j+1} &&(i\le j),\\
s^j d^i&\simeq
\begin{cases}
d^i s^{j-1} & i<j,\\
\operatorname{id} & i=j,j+1,\\
d^{i-1}s^j & i>j+1.
\end{cases}
\end{aligned}
$$

---

在 [[abelian-category|Abel 范畴]] $\mathcal A$ 中，这些同伦化为等式。令
$$
\partial^n=\sum_{i=0}^{n+1}(-1)^i d^i\colon Q^n\longrightarrow Q^{n+1}.
$$
在 $\partial^{n+1}\partial^n$ 中，当 $i<j$ 时，$d^j d^i$ 和 $d^i d^{j-1}$ 的符号相反。第一组等式把所有项这样两两配对，故复合为零。

记从 $Q^n$ 出发的所有余退化映射的共同核为 $N^nQ$。
$$
\begin{aligned}
N^0Q&=Q^0,\\
N^nQ&=\bigcap_{j=0}^{n-1}\ker(s^j\colon Q^n\to Q^{n-1})\quad(n\ge1).
\end{aligned}
$$
在 $s^j\partial^n$ 中，指标为 $j$ 和 $j+1$ 的两项相消。其余各项都先经过一个余退化映射，因而在 $N^nQ$ 上为零。于是 $\partial^n$ 限制为 $N^nQ\to N^{n+1}Q$，得到归一化上链复形。

---

Stacks Project 采用另一种写法。在第 $n$ 层取商
$$
C^n=Q^n\Big/\sum_{i=0}^{n-1}\operatorname{im}d^i.
$$
为什么商映射限制到 $N^nQ$ 上是同构？记 $P_j=1-d^js^j$，从 $j=n-1$ 到 $0$ 依次施行 $P_j$。由 $s^jd^j=1$ 得到 $s^jP_j=0$。每一步还保留此前的核条件，因为
$$
s^kP_j=(1-d^js^j)s^k\qquad(k>j).
$$
因此复合 $P_0\cdots P_{n-1}$ 的像落在 $N^nQ$ 中，它在 $N^nQ$ 上是恒等。

另一方面，$P_j$ 在 $j>i$ 时保持 $d^i$ 的像，到 $j=i$ 时将它消去。这由下式看出。
$$
P_jd^i=
\begin{cases}
d^i(1-d^{j-1}s^{j-1}),&j>i,\\
0,&j=i.
\end{cases}
$$
所以这个复合经由 $C^n$ 分解。每步所减去的项在商中都为零，故所得的 $C^n\to N^nQ$ 正是所求的逆。

---

在第 $n+1$ 层取商后，交错和只剩下末项。对 $i<n$，有
$$
d^{n+1}d^i=d^id^n.
$$
所以末项把第 $n$ 层取商时除去的子对象映入第 $n+1$ 层相应的子对象。这样，交错和就在商上诱导了微分。记 $q_n$ 为商映射，就有下列交换图。

![交错和在商上诱导微分，竖箭头为两层的商映射。](#fig-quot)
*下方的微分由 $(-1)^{n+1}d^{n+1}$ 诱导。*

于是上面的同构也与微分相容。由对偶 Dold–Kan 定理，归一化给出从余单纯对象到非负次上链复形的等价
$$
N\colon\operatorname{Fun}(\mathbb{\Delta},\mathcal A)
\xrightarrow{\sim}\mathrm{Ch}^{\ge0}(\mathcal A).
$$

# cosimplicial object

Let $U\to X$ be a cover for which all iterated fiber products exist, and let $\mathcal F$ be a set-valued presheaf. If a section over $U$ comes from $X$, its restrictions along the two projections from $U\times_X U$ must agree, since both projections have the same composite with $U\to X$. Number the factors $0,1$ and write $p_0,p_1$ for the corresponding projections and $\delta$ for the diagonal.

![The two projections go to U and the diagonal goes back to the overlap. Applying the presheaf reverses all three arrows.](#fig-restrictions)
*Restricting along the diagonal recovers the original section in either case, since $p_0\delta=p_1\delta=\operatorname{id}_U$.*

The three projections from the triple overlap to the double overlap omit coordinates $0,1,2$, respectively. The two maps in the other direction repeat coordinate $0$ or coordinate $1$.

The same operations apply to higher overlaps. The overlaps with these maps form the [[cech-nerve|Čech nerve]] of the cover. Applying $\mathcal F$ in each degree reverses the arrows and gives a **cosimplicial object**.

## Definition

The simplex category $\mathbb{\Delta}$ has objects the finite nonempty ordinals $[n]=\{0<\cdots<n\}$ and morphisms the order-preserving maps. A **cosimplicial object** in a category $\mathcal D$ is a functor
$$
Q^\bullet\colon\mathbb{\Delta}\longrightarrow\mathcal D,\qquad [n]\longmapsto Q^n.
$$

The injection $\delta^i\colon[n-1]\to[n]$ skips $i$, and the surjection $\sigma^j\colon[n+1]\to[n]$ merges $j,j+1$ into $j$. They induce the **coface** and **codegeneracy** maps, respectively.
$$
\begin{aligned}
d^i=Q(\delta^i)&\colon Q^{n-1}\to Q^n &&(n\ge1,\ 0\le i\le n),\\
s^j=Q(\sigma^j)&\colon Q^{n+1}\to Q^n &&(0\le j\le n).
\end{aligned}
$$

## Examples

**Restrictions of sections.** Write $U_n=U^{\times_X(n+1)}$. In the opening example $Q^n=\mathcal F(U_n)$. Dropping coordinate $0$ from the double overlap leaves coordinate $1$, so the corresponding projection is $p_1$. This accounts for the reversal of the indices in the first two formulas.
$$
d^0=p_1^*,\qquad d^1=p_0^*,\qquad s^0=\delta^*.
$$

**The Amitsur cosimplicial ring.** We can form the Čech nerve even when $U\to X$ is not a cover. For instance, take the morphism $\operatorname{Spec}B\to\operatorname{Spec}A$ induced by a homomorphism $A\to B$ of ordinary commutative rings. Taking the ring of functions on each iterated fiber product gives
$$
Q^n=B^{\otimes_A(n+1)}.
$$
A coface inserts $1$ in the position of the omitted coordinate. A codegeneracy multiplies the two factors corresponding to the repeated coordinate. Thus
$$
\begin{gathered}
d^0(b)=1\otimes b,\qquad d^1(b)=b\otimes1,\\
s^0(b_0\otimes b_1)=b_0b_1.
\end{gathered}
$$
Inserting a unit on each side of $b$ gives the same result in either order.
$$
d^2d^0(b)=1\otimes b\otimes1=d^0d^1(b).
$$

## Properties

**Totalization.** How can we describe sections in all degrees together with the data relating them? In a general category $\mathcal D$, replace the sections by maps from a common object $T$ to the terms of the diagram. A cone consists of these maps and the coherence data making them a natural transformation from the constant diagram $\operatorname{const}T$ to $Q^\bullet$.

The limit of $Q^\bullet$, when it exists, is called its [[totalization|totalization]].
$$
\operatorname{Tot}(Q^\bullet)=\lim_{[n]\in\mathbb{\Delta}}Q^n.
$$
Composing a map from $T$ to the totalization with the projections gives a cone. By the universal property of the limit this gives a natural equivalence
$$
\begin{aligned}
&\operatorname{Map}_{\mathcal D}(T,\operatorname{Tot}(Q^\bullet))\\
&\quad\simeq\operatorname{Map}_{\operatorname{Fun}(\mathbb{\Delta},\mathcal D)}
(\operatorname{const}T,Q^\bullet).
\end{aligned}
$$

![The projections to the first three degrees form a cone. The first two cofaces share a left inverse. Only cofaces are shown between degrees one and two.](#fig-1)
*The homotopies $d^0\mathrm{ev}_0\simeq\mathrm{ev}_1$ and $d^1\mathrm{ev}_0\simeq\mathrm{ev}_1$ give a comparison between the two restrictions.*

**Triple overlaps.** Now let the presheaf $\mathcal F$ in the opening example take values in $\mathsf{An}$. Take $t\in\operatorname{Tot}(Q^\bullet)$ and write $x=\mathrm{ev}_0(t)$ and $y=\mathrm{ev}_1(t)$. Evaluating the two homotopies in the diagram at $t$ gives paths from $d^0(x)$ and $d^1(x)$ to $y$. Follow the path from $d^1(x)$ to $y$, then reverse the other path to reach $d^0(x)$. This gives a path
$$
h\colon d^1(x)\simeq d^0(x).
$$
Restricting $h$ along the diagonal gives a loop at $x$. The cone includes a homotopy from this loop $s^0(h)$ to the constant path. Restricting $h$ along the three projections from the triple overlap gives the three sides of the triangle below.

![The paths from the first copy to the second and from the second to the third are d²h and d⁰h. The direct path is d¹h.](#fig-2)
*Omitting the middle coordinate gives the bottom edge $d^1(h)$. The cosimplicial identities identify the different descriptions of each vertex.*

The homotopy $\eta$ from the bottom edge to the composite of the other two witnesses the [[cocycle-condition|cocycle condition]] on the triple overlap. Higher degrees require coherent higher homotopies. For a $\mathsf{Cat}$-valued presheaf, taking [[core|cores]] degreewise preserves the limit. Thus the same description applies to objects of the totalization, with equivalences of objects comparing the two restrictions.

**Ordinary categories.** In an ordinary category $\mathcal D$ the mapping animae are static, so [[homotopy-coherent|homotopy coherence]] conditions reduce to equalities. In particular, the degree-zero map $x\colon T\to Q^0$ of a cone satisfies $d^0x=d^1x$.

Conversely, such a map $x$ determines the whole cone. Each vertex $v\colon[0]\to[n]$ forces the map in degree $n$ to be $Q(v)x$. Why is this independent of the vertex? Let $a\colon[1]\to[n]$ be the edge joining two consecutive vertices. By hypothesis,
$$
Q(a)d^1 x=Q(a)d^0 x.
$$
The two sides are the maps obtained from the two vertices. Comparing consecutive vertices in turn shows that all vertices give the same map. Since order-preserving maps take vertices to vertices, these maps form a cone. Thus whenever the [[equalizer|equalizer]] on the right exists,
$$
\operatorname{Tot}(Q^\bullet)\cong\operatorname{Eq}(Q^0\overset{d^0}{\underset{d^1}{\rightrightarrows}}Q^1).
$$

**Descent for the Amitsur diagram.** For the ring map $A\to B$, the equalizer formula identifies the totalization with the elements $b\in B$ satisfying $1\otimes b=b\otimes1$. When does this recover $A$?

If $A\to B$ is [[faithfully-flat|faithfully flat]], then $\operatorname{Spec}B\to\operatorname{Spec}A$ is an [[fpqc-covering|fpqc cover]]. By faithfully flat descent the following sequence of $A$-modules is exact at $A$ and $B$.
$$
0\longrightarrow A\longrightarrow B
\xrightarrow{\,d^0-d^1\,} B\otimes_A B.
$$
It follows that
$$
A\xrightarrow{\sim}\operatorname{Tot}(Q^\bullet)
\cong\{b\in B\mid1\otimes b=b\otimes1\}.
$$
Flatness alone does not suffice. The localization $\mathbb Z\to B=\mathbb Z[1/2]$ is flat, but the induced map on spectra misses the closed point $(2)$. Multiplication identifies $B\otimes_{\mathbb Z}B$ with $B$, turning both restrictions into the identity. Thus the totalization is $B$, and its element $1/2$ does not come from an integer.

## Connections

The opposite functor $(Q^\bullet)^{\mathrm{op}}\colon\mathbb{\Delta}^{\mathrm{op}}\to\mathcal D^{\mathrm{op}}$ is a [[simplicial-object|simplicial object]] in $\mathcal D^{\mathrm{op}}$. The opening example starts with a simplicial object, the Čech nerve $U_\bullet$, and gives a cosimplicial object $\mathcal F(U_\bullet)$ by contravariance of $\mathcal F$. Assuming the totalization exists, descent for this cover means that the following canonical map is an equivalence.
$$
\mathcal F(X)\longrightarrow\operatorname{Tot}\bigl(\mathcal F(U_\bullet)\bigr).
$$

To use only the first $n+1$ terms, restrict the diagram to the full subcategory $\mathbb{\Delta}_{\le n}$ on $[0],\ldots,[n]$. Assuming the limits exist, write
$$
T_n=\lim_{[q]\in\mathbb{\Delta}_{\le n}}Q^q
$$
for the $n$th partial totalization. Restriction gives a tower $\cdots\to T_2\to T_1\to T_0\simeq Q^0$. We call $Q^\bullet$ a [[pro-constant-cosimplicial-object|pro-constant cosimplicial object]] if this tower is equivalent to a constant object in $\operatorname{Pro}(\mathcal D)$.

## Supplements

### Cosimplicial identities and cochain complexes

Different factorizations of the same order-preserving map give the following homotopies under $Q^\bullet$. The functor also supplies all higher coherences for longer composites.
$$
\begin{aligned}
d^j d^i&\simeq d^i d^{j-1} &&(i<j),\\
s^j s^i&\simeq s^i s^{j+1} &&(i\le j),\\
s^j d^i&\simeq
\begin{cases}
d^i s^{j-1} & i<j,\\
\operatorname{id} & i=j,j+1,\\
d^{i-1}s^j & i>j+1.
\end{cases}
\end{aligned}
$$

---

In an [[abelian-category|abelian category]] $\mathcal A$ these homotopies reduce to equalities. Put
$$
\partial^n=\sum_{i=0}^{n+1}(-1)^i d^i\colon Q^n\longrightarrow Q^{n+1}.
$$
In $\partial^{n+1}\partial^n$, the terms $d^j d^i$ and $d^i d^{j-1}$ for $i<j$ have opposite signs. The first identity pairs up all terms in this way, so the composite vanishes.

Write $N^nQ$ for the common kernel of all codegeneracies out of $Q^n$.
$$
\begin{aligned}
N^0Q&=Q^0,\\
N^nQ&=\bigcap_{j=0}^{n-1}\ker(s^j\colon Q^n\to Q^{n-1})\quad(n\ge1).
\end{aligned}
$$
In $s^j\partial^n$ the terms indexed by $j$ and $j+1$ cancel. The remaining terms vanish on $N^nQ$ because each factors through a codegeneracy. Thus $\partial^n$ restricts to a map $N^nQ\to N^{n+1}Q$, giving the normalized cochain complex.

---

The Stacks Project uses a quotient in degree $n$.
$$
C^n=Q^n\Big/\sum_{i=0}^{n-1}\operatorname{im}d^i.
$$
Why does the quotient map restrict to an isomorphism on $N^nQ$? Put $P_j=1-d^js^j$ and apply these maps successively for $j=n-1,\ldots,0$. Since $s^jd^j=1$, we have $s^jP_j=0$. Each step preserves all the kernel conditions already imposed, since
$$
s^kP_j=(1-d^js^j)s^k\qquad(k>j).
$$
Hence the composite $P_0\cdots P_{n-1}$ takes values in $N^nQ$ and acts as the identity there.

On the other hand, $P_j$ preserves the image of $d^i$ for $j>i$ and kills it when $j=i$, as follows from
$$
P_jd^i=
\begin{cases}
d^i(1-d^{j-1}s^{j-1}),&j>i,\\
0,&j=i.
\end{cases}
$$
The composite therefore factors through $C^n$. The term subtracted at each step vanishes in the quotient, so the resulting map $C^n\to N^nQ$ is the desired inverse.

---

In the quotient in degree $n+1$, only the last term of the alternating sum survives. For $i<n$ we have
$$
d^{n+1}d^i=d^id^n.
$$
Hence the last term carries the subobject we quotient out in degree $n$ into the corresponding subobject in degree $n+1$. Thus the alternating sum induces a differential on the quotients. Writing $q_n$ for the quotient map, we obtain the following commutative square.

![The alternating sum induces a differential on the quotients. The vertical arrows are the quotient maps.](#fig-quot)
*The lower differential is induced by $(-1)^{n+1}d^{n+1}$.*

Thus the isomorphisms above respect the differentials. By the dual Dold–Kan theorem, normalization gives an equivalence between cosimplicial objects and nonnegatively graded cochain complexes
$$
N\colon\operatorname{Fun}(\mathbb{\Delta},\mathcal A)
\xrightarrow{\sim}\mathrm{Ch}^{\ge0}(\mathcal A).
$$

# 图源 / Figure sources

```tikz fig-restrictions
\begin{tikzcd}[row sep=4.4em,column sep=4.5em]
U \arrow[r,"\delta" description] & U\times_X U\arrow[l,shift left=2.5ex,"p_1"]\arrow[l,shift right=2.5ex,"p_0"']\\
\mathcal F(U) \arrow[r,shift left=2.5ex,"p_0^*"] \arrow[r,shift right=2.5ex,"p_1^*"'] &\mathcal F(U\times_X U)\arrow[l,"\delta^*" description]
\end{tikzcd}
```

```tikz fig-1
\begin{tikzcd}[column sep=4.6em, row sep=4em]
& \operatorname{Tot}(Q^\bullet) \arrow[dl,bend right=27,"\mathrm{ev}_0"'] \arrow[d,"\mathrm{ev}_1" description] \arrow[dr,bend left=27,"\mathrm{ev}_2"] & \\
Q^0 \arrow[r, shift left=2.3ex, "d^0"] \arrow[r, shift right=2.3ex, "d^1"'] & Q^1 \arrow[l, "s^0" description] \arrow[r, shift left=2.6ex, "d^0"] \arrow[r, "d^1" description] \arrow[r, shift right=2.6ex, "d^2"'] & Q^2
\end{tikzcd}
```

```tikz fig-2
\begin{tikzpicture}[scale=1.05, >=stealth]
\coordinate (A) at (0,0);
\coordinate (B) at (1.9,1.35);
\coordinate (C) at (3.8,0);
\fill[teal!8] (A) -- (B) -- (C) -- cycle;
\draw[->, thick, teal!65!black] (A) -- (B) node[midway, above left=-1pt, font=\small] {$d^2(h)$};
\draw[->, thick, teal!65!black] (B) -- (C) node[midway, above right=-1pt, font=\small] {$d^0(h)$};
\draw[->, thick, red!62!black] (A) -- (C) node[midway, below=3pt, font=\small] {$d^1(h) \simeq d^0(h)\circ d^2(h)$};
\fill[black] (A) circle (1.8pt) node[left=3pt, font=\small] {$d^1 d^1(x)$};
\fill[black] (B) circle (1.8pt) node[above=3pt, font=\small] {$d^2 d^0(x)\simeq d^0 d^1(x)$};
\fill[black] (C) circle (1.8pt) node[right=3pt, font=\small] {$d^0 d^0(x)$};
\node[teal!65!black] at (1.9,0.52) {$\eta$};
\end{tikzpicture}
```

```tikz fig-quot
\begin{tikzcd}[column sep=4em,row sep=2.7em]
Q^n \arrow[r,"\partial^n"] \arrow[d,"q_n"'] & Q^{n+1}\arrow[d,"q_{n+1}"]\\
C^n \arrow[r,"\overline{\partial}^n"'] & C^{n+1}
\end{tikzcd}
```
