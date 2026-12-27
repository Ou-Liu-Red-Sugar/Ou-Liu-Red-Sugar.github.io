+++
order = 55
catalog_order = 174
related = ["accessible-category", "monad-and-barr-beck", "filtered-colimit", "product", "geometric-realization-simplicial", "sifted-cocompletion", "colimit", "sifted-category"]
aliases = ["筛余极限"]
glossary = ["I:sifted colimit", "II:sifted colimit"]
passages = [
  { url = "/notes/animation-and-animated-rings/#sifted-colimits", order = 34 },
  { url = "/notes/from-trace-to-thh/#cospans-and-commutative-thh", order = 76 },
]

[[references]]
author = "Animarium"
title = "Stable Homotopy Theory and Higher Algebra"
url = "https://animarium.org/stable-homotopy-higher-algebra/section/adjunctions/filtered-and-sifted-categories/index.html"
lang = "en"
locators = [{ locator = "§22.6.2, Definition 22.6.6 through Corollary 22.6.11" }]

[[references]]
author = "Jacob Lurie"
title = "Higher Topos Theory"
url = "https://people.math.harvard.edu/~lurie/papers/HTT.pdf"
lang = "en"
locators = [{ locator = "Proposition 5.5.8.15 and Corollary 5.5.8.17" }]

[[references]]
author = "Jiří Adámek, Jiří Rosický and Enrico M. Vitale"
title = "Algebraic Theories"
url = "https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adamek-et-al-book.pdf"
lang = "en"
locators = [{ locator = "Lemma 4.2" }]
+++

# 筛过余极限

每个集合都是它的有限子集的并。任意两个有限子集的并仍是有限集，因而这些子集按包含关系组成滤过偏序集。这样一来，从有限集范畴 $\mathsf{Fin}$ 出发，添入[[filtered-colimit|滤过余极限]]，就得到了集合范畴 $\mathsf{Set}$。

如果把有限集换成有限生成自由群，又该取怎样的余极限，才能得到所有的群呢？

给定群 $G$，我们不妨也从它的有限子集出发。对每个有限子集 $S\subseteq G$ 取自由群 $F(S)$，再沿包含映射取滤过余极限。由于每个字只用到有限多个生成元，我们就得到了以 $G$ 的底集合为基的自由群。

这里还没有用到 $G$ 的乘法。把 $x\in G$ 对应的生成元记作 $[x]$。取两个生成元相乘，得到字 $[x][y]$。若先在 $G$ 中相乘，再取对应的生成元，得到的就是 $[xy]$。两者在自由群中并不相等。

怎样让余极限把这两个元素认作同一个呢？记 $F_n$ 为 $n$ 个生成元上的自由群。用 $F_2$ 的两个生成元 $a,b$ 分别代表 $x,y$，用 $F_1$ 的生成元 $t$ 代表 $xy$，就有下面的交换图。

![同态把 t 送到 ab，两者在 G 中的值都是 xy。](#fig-word)
*只要把上面的箭头也放进图表，取余极限时，$t$ 和 $ab$ 就会代表同一个元素。*

这个三角形提示我们，只要两个字在 $G$ 中的值相同，就应当让它们在余极限中代表同一个元素。为此，我们扩大原来的图表，对每个群同态 $\varphi\colon F_n\to G$ 都放入一份 $F_n$。从 $\varphi$ 这一项到 $\psi\colon F_m\to G$ 那一项，取所有与求值相容的同态 $u\colon F_n\to F_m$，即满足 $\psi u=\varphi$ 的同态。

要看这个图表怎样还原 $G$，不妨先在集合中取余极限。记各个自由群的底集合为 $X_i$，它们的余极限为 $X$。给定 $X$ 中的两个元素，若能在同一个 $X_i$ 中选出它们的代表，就可以在那里把它们相乘。还得保证换一对代表来算，得到的积在 $X$ 中仍是同一个元素。

记 $\mu_i$ 为各项的乘法。下图中的 $\rho$ 把一对代表的等价类送到它们各自在 $X$ 中的像所成的有序对。若 $\rho$ 是双射，就可以先取它的逆，再用右边的映射求积。

$$
X\times X
\xleftarrow{\ \rho\ }
\operatorname*{colim}_i (X_i\times X_i)
\xrightarrow{\ \operatorname{colim}_i\mu_i\ } X.
$$

$\rho$ 的满射性保证任意两个元素都能在同一项中找到代表。单射性则保证无论怎样选，这对代表在中间的集合里都给出同一个元素。

乘法有两个输入，所以这里用到的是二元[[product|积]]。一般的 $n$ 元运算要用到 $n$ 重积，单位元则由单点集到群的映射给出，用到的是空积。

把集合换成生象，我们也可以问，哪些指标范畴 $I$ 能保证沿 $I$ 取余极限与任意有限积交换？以这样的 $I$ 为指标的余极限就称为筛过余极限。

## 定义

设 $I$ 是非空小范畴。若对角函子

$$
\delta\colon I\longrightarrow I\times I,\qquad k\longmapsto(k,k)
$$

[[diagram|共尾]]，就称 $I$ 为[[sifted-category|筛范畴]]。在任意范畴中，以筛范畴为指标的[[colimit|余极限]]称为**筛过余极限**。

## 等价刻画

**共同指标的选择.** 开头的乘法有两个输入，两者取自同一个集合。现在考虑两个生象值图表 $X,Y\colon I\to\mathsf{An}$。逐项作积时仍需用同一个指标，分别取余极限时则可以独立选取两个指标。于是有比较映射

$$
\operatorname*{colim}_{k}(X_k\times Y_k)
\longrightarrow
\Bigl(\operatorname*{colim}_{i}X_i\Bigr)
\times\Bigl(\operatorname*{colim}_{j}Y_j\Bigr).
$$

对一般的生象值图表 $X,Y$，这个映射未必是等价。取只有两个对象 $0,1$ 的离散范畴 $I$，让两个图表都恒取单点。先逐项作积，两项各得一个点。若先取余极限，两个因子就各有两个点，积里共有四个点。

![离散两点的平方中，比较映射只取到对角线上的两个点。](#fig-1)
*逐项作积时，两个指标必须相同，因而漏掉了 $(0,1)$ 和 $(1,0)$。*

刚才的离散范畴里，$0$ 和 $1$ 无法映到同一个对象。换成一般的指标范畴 $I$，若有态射 $u\colon i\to k$、$v\colon j\to k$，我们就能在 $k$ 处把 $x\in X_i$ 和 $y\in Y_j$ 的像配成一对。

![沿 u 将 x 送到 X 的第 k 项，沿 v 将 y 送到 Y 的第 k 项。](#fig-2)
*在 $k$ 处，两个点的像组成一对 $(x',y')=(X(u)x,Y(v)y)$。*

在 $I\times I$ 中，选取 $k,u,v$ 就是给出一条从 $(i,j)$ 到对角线上某个对象 $(k,k)$ 的态射。固定 $i,j$，所有这样的选择组成范畴

$$
K_{ij}=I_{i/}\times_I I_{j/}.
$$

有了共同指标，就能把两个点配成一对。要判定 $\delta$ 是否共尾，还得考察所有选法之间的关系。由 Quillen 定理 A，$\delta$ 共尾当且仅当每个 $K_{ij}$ 的几何实现都可缩。

**与有限积交换.** 小范畴 $I$ 是筛范畴，当且仅当

$$
\operatorname{colim}_I\colon\operatorname{Fun}(I,\mathsf{An})\longrightarrow\mathsf{An}
$$

保持有限积。只需检验二元积和空积。

设 $I$ 是筛范畴。由对角函子的共尾性，可以把逐项积换成所有配对。又因为生象的积对每个变元都保持余极限，我们可以分别对两个指标取余极限。

$$
\begin{aligned}
&\operatorname*{colim}_{k\in I}(X_k\times Y_k)\\
&\quad\simeq\operatorname*{colim}_{(i,j)\in I\times I}(X_i\times Y_j)\\
&\quad\simeq\Bigl(\operatorname*{colim}_{i\in I}X_i\Bigr)
\times\Bigl(\operatorname*{colim}_{j\in I}Y_j\Bigr).
\end{aligned}
$$

令两个图表都恒取单点，所得等价就是 $|I|\to |I|\times |I|$ 的对角映射。两个投影都是对角映射的逆，因而彼此同伦。由于 $I$ 非空，可以把第二个坐标固定在 $|I|$ 的一点上。这样就得到恒等映射与常值映射之间的同伦。所以 $|I|$ 可缩，$\operatorname{colim}_I$ 也保持空积。

反过来，若 $\operatorname{colim}_I$ 保持有限积，保持空积就给出 $|I|\simeq *$，故 $I$ 非空。要检验 $\delta$ 共尾，取

$$
X_k=\operatorname{Map}_I(i,k),\qquad
Y_k=\operatorname{Map}_I(j,k).
$$

这两个图表及其逐项积的[[category-of-elements|元素范畴]]分别是 $I_{i/}, I_{j/}$ 和 $K_{ij}$。取生象值图表的余极限等于取其元素范畴的几何实现。于是由二元积的比较映射得到

$$
|K_{ij}|\simeq |I_{i/}|\times |I_{j/}|\simeq *.
$$

最后一步用到两个[[undercategory|仰范畴]]各有始对象，分别是 $\mathrm{id}_i$ 和 $\mathrm{id}_j$。

## 例子

**有限生成自由群.** 记开头的指标范畴为 $I_G$。两个群同态 $\varphi\colon F_m\to G$ 与 $\psi\colon F_n\to G$ 唯一确定了一个从自由积 $F_m\sqcup F_n$ 到 $G$ 的同态。这就是它们在 $I_G$ 中的余积。

这个余积连同两条典范态射给出 $K_{\varphi,\psi}$ 的始对象，且 $F_0\to G$ 是 $I_G$ 的始对象。因此 $I_G$ 是筛范畴。先把 $X_i$ 看成静止生象，在生象中取余极限，再取连通分支，就得到集合中的余极限。由于取连通分支保持有限积，开头的 $\rho$ 确实是双射。

还要看所得的集合 $X$ 是不是 $G$ 的底集合。在 $\varphi\colon F_n\to G$ 这一项，字 $w\in F_n$ 代表元素 $g=\varphi(w)$。把 $t$ 送到 $w$ 的同态给出 $I_G$ 中的态射

$$
(F_1\xrightarrow{t\mapsto g}G)
\longrightarrow
(F_n\xrightarrow{\varphi}G).
$$

所以，所有在 $G$ 中取值为 $g$ 的字在 $X$ 中都与这个 $t$ 相等。图表里的同态都保持字在 $G$ 中的值，不同的值也就不会混同。这样得到的双射 $X\to G$ 保持乘法，因为每个 $\varphi$ 都是群同态。

给定群 $H$，从图表中各个自由群到 $H$ 的一族相容同态诱导出唯一的映射 $X\to H$。任意两个元素都能在同一项里相乘，故这个映射保持乘法。这就证明了 $G$ 也是上述图表在经典群范畴中的余极限。

**滤过余极限.** 生象中的滤过余极限与所有有限极限交换，当然也与有限积交换。因此每个小滤过范畴都是筛范畴。例如，在自然数的通常次序下，$3$ 和 $8$ 的共同上界组成的偏序集有最小元 $8$，所以 $|K_{3,8}|\simeq *$。

不过，仅取自由群的滤过余极限得不到所有的群。例如，若余极限中的元素 $x$ 满足 $x^2=1$，这个等式就在某一项中成立。自由群里只有单位元满足这个等式，故 $x=1$。因此二阶循环群无法这样得到。

**几何实现.** 单形范畴的反范畴 $\mathbb{\Delta}^{\mathrm{op}}$ 是筛范畴，却不是滤过范畴。因此对单纯生象 $X_\bullet,Y_\bullet$，有

$$
|X_\bullet\times Y_\bullet|\simeq |X_\bullet|\times|Y_\bullet|.
$$

## 性质

**保有限积的预层.** 给定群 $G$ 中的 $n$ 个元素，就给定了从 $F_n$ 到 $G$ 的群同态。因而在有限生成自由群所成的范畴上，$G$ 给出一个把有限余积变为积的[[presheaf|预层]]

$$
F_n\longmapsto \operatorname{Hom}_{\mathsf{Grp}}(F_n,G)\cong G^n.
$$

沿开头的 $t\mapsto ab$ 作预复合，就得到乘法 $G^2\to G$。将这类预层推广到生象中，运算仍然借助有限积来描述。

设 $\mathcal C$ 是有有限余积的小范畴，$i\mapsto P_i$ 是 $\mathcal C$ 上的生象值预层所成的图表，每个 $P_i$ 都把有限余积变成积。若指标范畴 $I$ 是筛范畴，逐点余极限 $P$ 就满足

$$
\begin{aligned}
P(a\sqcup b)&\simeq\operatorname*{colim}_{i\in I}\bigl(P_i(a)\times P_i(b)\bigr)\\
&\simeq P(a)\times P(b),\\
P(0)&\simeq\operatorname*{colim}_{i\in I}*\simeq *.
\end{aligned}
$$

这里 $0$ 是 $\mathcal C$ 的始对象。可表预层本来就把有限余积变为积，所以它们的筛过余极限也有这个性质。

反过来，每个保有限积的预层都能这样得到。它的元素范畴的反范畴有有限余积，因而是筛范畴，用它作指标就能将这个预层写成可表预层的筛过余极限。由此得到的[[sifted-cocompletion|筛过余完备化]]为

$$
\mathcal P_\Sigma(\mathcal C)
\simeq\operatorname{Fun}^{\times}(\mathcal C^{\mathrm{op}},\mathsf{An}).
$$

设 $\mathcal D$ 有所有小筛过余极限。给定函子 $F\colon\mathcal C\to\mathcal D$，总可以沿 Yoneda 嵌入 $j$ 把它延拓为保持筛过余极限的函子 $\widetilde F\colon\mathcal P_\Sigma(\mathcal C)\to\mathcal D$。这样的 $\widetilde F$ 连同自然等价 $\widetilde F j\simeq F$ 的所有选择组成可缩生象。

**保持筛过余极限的判据.** 设 $\mathcal C$ 有所有小余极限。函子 $F\colon\mathcal C\to\mathcal D$ 保持所有小筛过余极限，当且仅当它既保持小滤过余极限，又保持单纯对象的[[geometric-realization-simplicial|几何实现]]。

**其他范畴中的积.** 若 $\mathcal C$ 有有限积和 $I$ 形余极限，且每个 $Z\times -$ 都保持 $I$ 形余极限，同样的计算就说明，沿筛范畴 $I$ 取余极限与二元积交换。例如，任意[[infinity-topos|意象]]都有这个性质。

在一般的范畴中，连滤过余极限也未必与二元积交换。例如，将 $[0,1]$ 的所有闭子集按包含关系排序。这里的积是交，余极限是并的闭包。取 $A_n=[0,1-1/n]$，$n\ge 1$，并令 $B=\{1\}$。

![区间的右端点趋于 1。所有区间的并是左闭右开区间，取闭包时添入了 1。](#fig-endpoint)
*虚线标出 $1$ 的位置。空心圆表示该行的集合不含 $1$。*

若先与 $B$ 相交，每一项都是空集。若先取余极限，就要对并集 $[0,1)$ 取闭包，这时 $1$ 也在其中。于是

$$
\begin{aligned}
\operatorname*{colim}_n(A_n\cap B)&=\varnothing,\\
\Bigl(\operatorname*{colim}_n A_n\Bigr)\cap B&=\{1\}.
\end{aligned}
$$

**拉回的底.** 固定生象 $S$，在 $S$ 上作[[pullback-category|拉回]]就是在意象 $\mathsf{An}_{/S}$ 中作积。这个意象中的余极限可以在 $\mathsf{An}$ 中计算，所以沿固定底的拉回与筛过余极限交换。

若底也随指标变化，结论就可能不成立。取非平凡离散群 $G$。将它看作只有一个对象的经典群胚，取其集合值[[nerve-category|脉]]，再将每层看作静止生象，得到 $B_nG=G^n$。各层都选取由恒等元组成的基点。

![逐层的拉回与取几何实现后再作的拉回。](#fig-loop)
*左图的底是静止生象，右图的底是分类生象 $BG=|B_\bullet G|$。使右图交换的同伦在每条环路上的取值就是这条环路。*

逐层拉回只得到单点，取几何实现后仍是单点。若先取几何实现再拉回，就得到 $\Omega BG\simeq G$，因为基点的自同构群正是 $G$。

## 关联

**单子.** 记 $U$ 为从群到集合的遗忘函子，$F$ 为自由群函子。在 $G$ 的底集合 $UG$ 上取自由群，再把每个字送到它在 $G$ 中的值。这个求值映射 $UF(UG)\to UG$ 使 $UG$ 成为[[monad-and-barr-beck|单子]] $UF$ 的代数。

**生象交换环.** 把有限生成自由群换成有限变元的整系数多项式环，保有限积的预层就给出[[animated-commutative-ring|生象交换环]]。在 $\mathbb Z[t]$ 处求值给出环的底生象。由于筛过余极限可以逐点计算，取底生象的函子就保持筛过余极限。

**群作用.** 设 $G_\bullet$ 是意象中的单纯群对象，作用在单纯对象 $X_\bullet$ 上。几何实现保持有限积，因而把作用映射连同作用律及其相容同伦一起传给几何实现。

$$
|G_\bullet|\times |X_\bullet|\simeq
|G_\bullet\times X_\bullet|\longrightarrow |X_\bullet|.
$$

## 补充

### 单形范畴的反范畴

若 $\mathbb{\Delta}^{\mathrm{op}}$ 是滤过范畴，两个顶点 $d^1,d^0\colon[0]\rightrightarrows[1]$ 在 $\mathbb{\Delta}$ 中就能通过预复合变得相等。然而每个 $[k]$ 都非空，故对任意 $h\colon[k]\to[0]$ 都有

$$
(d^1h)(0)=0\ne 1=(d^0h)(0).
$$

要证明 $\mathbb{\Delta}^{\mathrm{op}}$ 是筛范畴，固定 $[m],[n]$，考虑 $K_{[m],[n]}$ 的反范畴。它的对象是保序映射 $\sigma\colon[k]\to[m]\times[n]$，从 $\sigma$ 到 $\sigma'$ 的态射是满足 $\sigma=\sigma'\theta$ 的保序映射 $\theta\colon[k]\to[k']$。

在 $[k]$ 前添一个最小元，把它送到 $(0,0)$。将每个 $\theta$ 延拓，使它把新添的最小元送到新添的最小元。这样就得到自函子 $T$。

![保序映射延长后，原来的序集和新添的首元都映入新的序集。](#fig-3)
*把 $[m]\times[n]$ 看成乘积偏序集。左边的三角形保留原来的值，右边的三角形指定新首元的值。*

记 $c$ 为取值 $(0,0)$ 的顶点。上面两条水平箭头给出自然变换

$$
\operatorname{id}\Longrightarrow T\Longleftarrow\operatorname{const}_c.
$$

取几何实现后，恒等映射与常值映射同伦。于是这个反范畴的几何实现可缩，$|K_{[m],[n]}|$ 也可缩。

# sifted colimit

Every set is the union of its finite subsets. Since the union of two finite subsets is finite, these subsets form a filtered poset under inclusion. Thus the category $\mathsf{Fin}$ of finite sets generates $\mathsf{Set}$ under [[filtered-colimit|filtered colimits]].

What colimits do we need to generate all groups from finitely generated free groups?

Let $G$ be a group. We can again start with its finite subsets $S$, form the free group $F(S)$ on each one, and take the filtered colimit along inclusions. Since each word involves only finitely many generators, this gives the free group on the underlying set of $G$.

So far we have made no use of the multiplication in $G$. Write $[x]$ for the generator corresponding to $x\in G$. Multiplying the generators gives the word $[x][y]$. Multiplying in $G$ first gives a single generator $[xy]$. These are distinct elements of the free group.

How can we make the colimit identify these two elements? Write $F_n$ for the free group on $n$ generators. Let the generators $a,b$ of $F_2$ represent $x,y$ and the generator $t$ of $F_1$ represent $xy$. We obtain a commutative triangle.

![The homomorphism sends t to ab, and both have value xy in G.](#fig-word)
*Including the top arrow in our diagram makes $t$ and $ab$ represent the same element of the colimit.*

The triangle suggests that any two words with the same value in $G$ should represent the same element of the colimit. To achieve this, we enlarge the diagram by including a copy of $F_n$ for each homomorphism $\varphi\colon F_n\to G$. From the term indexed by $\varphi$ to the one indexed by $\psi\colon F_m\to G$, include every homomorphism $u\colon F_n\to F_m$ compatible with evaluation in $G$, that is, satisfying $\psi u=\varphi$.

To see how this diagram recovers $G$, first take the colimit $X$ of the underlying sets $X_i$. If two elements of $X$ have representatives in a common $X_i$, we can multiply them there. We also want the product in $X$ to be independent of the choice of representatives.

Let $\mu_i$ be the multiplication at each index. The map $\rho$ sends the class of a pair in $X_i\times X_i$ to the pair of its images in $X$. If $\rho$ is a bijection, we can apply $\rho^{-1}$ to obtain the class of a pair of representatives and then use the map on the right to multiply them.

$$
X\times X
\xleftarrow{\ \rho\ }
\operatorname*{colim}_i (X_i\times X_i)
\xrightarrow{\ \operatorname{colim}_i\mu_i\ } X.
$$

Surjectivity of $\rho$ supplies representatives in a common term. Injectivity ensures that any two choices give the same element of the middle set.

Multiplication takes two inputs, so it involves a binary [[product|product]]. In general, an $n$-ary operation involves an $n$-fold product. The identity element is specified by a map from a singleton, the empty product.

The same question makes sense for animae. For which indexing categories $I$ do $I$-indexed colimits of animae commute with all finite products? Colimits indexed by such categories are called sifted colimits.

## Definition

Let $I$ be a nonempty small category. Suppose that the diagonal functor

$$
\delta\colon I\longrightarrow I\times I,\qquad k\longmapsto(k,k)
$$

is [[diagram|cofinal]]. Then $I$ is called [[sifted-category|sifted]]. A **sifted colimit** in any category is a [[colimit|colimit]] indexed by a sifted category.

## Equivalent characterizations

**Choosing a common index.** The two inputs of the group multiplication came from the same set. Now take two diagrams of animae $X,Y\colon I\to\mathsf{An}$. Termwise products use a common index, whereas separate colimits allow the two indices to vary independently. This gives the comparison map

$$
\operatorname*{colim}_{k}(X_k\times Y_k)
\longrightarrow
\Bigl(\operatorname*{colim}_{i}X_i\Bigr)
\times\Bigl(\operatorname*{colim}_{j}Y_j\Bigr).
$$

For general diagrams of animae $X,Y$, this map need not be an equivalence. Take $I$ to be the discrete category on two objects $0,1$ and let both diagrams be constant at a point. The termwise product has one point at each index. If we take colimits first, each factor has two points and the product has four.

![The comparison map hits just the two diagonal points in the square of a two-point set.](#fig-1)
*Taking products term by term forces the indices to agree and misses $(0,1)$ and $(1,0)$.*

In the discrete example, no object receives maps from both $0$ and $1$. In a general indexing category $I$, if we have maps $u\colon i\to k$ and $v\colon j\to k$, we can pair the images of $x\in X_i$ and $y\in Y_j$ at $k$.

![The maps X(u) and Y(v) carry x and y to the terms of X and Y indexed by k.](#fig-2)
*At $k$ the two images form the pair $(x',y')=(X(u)x,Y(v)y)$.*

In $I\times I$, choosing $k,u,v$ amounts to giving a map from $(i,j)$ to an object $(k,k)$ on the diagonal. For fixed $i,j$, these choices form the category

$$
K_{ij}=I_{i/}\times_I I_{j/}.
$$

A common index suffices to form a pair. Cofinality also depends on how the choices are related. By Quillen’s theorem A, $\delta$ is cofinal if and only if each $K_{ij}$ has contractible geometric realization.

**Commutation with finite products.** A small category $I$ is sifted if and only if the functor

$$
\operatorname{colim}_I\colon\operatorname{Fun}(I,\mathsf{An})\longrightarrow\mathsf{An}
$$

preserves finite products. It suffices to test binary products and the empty product.

Suppose $I$ is sifted. Cofinality of the diagonal lets us pass from termwise products to all pairs of indices. Products of animae preserve colimits in each variable, so we can then take the two colimits separately.

$$
\begin{aligned}
&\operatorname*{colim}_{k\in I}(X_k\times Y_k)\\
&\quad\simeq\operatorname*{colim}_{(i,j)\in I\times I}(X_i\times Y_j)\\
&\quad\simeq\Bigl(\operatorname*{colim}_{i\in I}X_i\Bigr)
\times\Bigl(\operatorname*{colim}_{j\in I}Y_j\Bigr).
\end{aligned}
$$

For two diagrams constant at a point, this equivalence is the diagonal map $|I|\to |I|\times |I|$. The two projections are homotopic since both invert the diagonal. Fixing the second coordinate at a point of the nonempty anima $|I|$ gives a homotopy from the identity to a constant map. Thus $|I|$ is contractible, which gives preservation of the empty product.

Conversely, if $\operatorname{colim}_I$ preserves finite products, preservation of the empty product gives $|I|\simeq *$, so $I$ is nonempty. To test cofinality of $\delta$, take

$$
X_k=\operatorname{Map}_I(i,k),\qquad
Y_k=\operatorname{Map}_I(j,k).
$$

The [[category-of-elements|categories of elements]] of these diagrams and of their termwise product are $I_{i/}, I_{j/}$ and $K_{ij}$, respectively. The colimit of a diagram of animae is the geometric realization of its category of elements. The binary product comparison therefore gives

$$
|K_{ij}|\simeq |I_{i/}|\times |I_{j/}|\simeq *.
$$

The last equivalence holds because the two [[undercategory|undercategories]] have initial objects $\mathrm{id}_i$ and $\mathrm{id}_j$, respectively.

## Examples

**Finitely generated free groups.** Let $I_G$ denote the indexing category from the introduction. The maps $\varphi\colon F_m\to G$ and $\psi\colon F_n\to G$ induce a unique homomorphism from the free product $F_m\sqcup F_n$ to $G$. This homomorphism is their coproduct in $I_G$.

The coproduct and its two inclusions give an initial object of $K_{\varphi,\psi}$. Moreover, $F_0\to G$ is initial in $I_G$, so $I_G$ is sifted. Regard each $X_i$ as a static anima. Taking the connected components of the colimit in animae gives the colimit in sets. Since connected components preserve finite products, the comparison map $\rho$ in the introduction is indeed a bijection.

It remains to identify $X$ with the underlying set of $G$. At the index $\varphi\colon F_n\to G$, a word $w\in F_n$ represents the element $g=\varphi(w)$. The map sending $t$ to $w$ defines a morphism in $I_G$

$$
(F_1\xrightarrow{t\mapsto g}G)
\longrightarrow
(F_n\xrightarrow{\varphi}G).
$$

Thus all words with value $g$ represent the same element of $X$ as this $t$. Words with distinct values remain distinct since every map in the diagram preserves evaluation in $G$. The resulting bijection $X\to G$ respects multiplication because each $\varphi$ does.

A compatible family of homomorphisms from the free groups in the diagram to a group $H$ induces a unique map $X\to H$. It preserves multiplication since any two elements have representatives in a common term. This proves that $G$ is the colimit of the diagram in the ordinary category of groups.

**Filtered colimits.** Filtered colimits of animae commute with all finite limits, hence with finite products. Every small filtered category is therefore sifted. For example, in the usual ordering of the natural numbers, the common upper bounds of $3$ and $8$ form a poset with least element $8$, so $|K_{3,8}|\simeq *$.

Filtered colimits of free groups alone do not generate all groups. If an element $x$ of such a colimit satisfies $x^2=1$, this equality already holds at some stage. In a free group only the identity satisfies it, so $x=1$. In particular, the cyclic group of order two cannot arise this way.

**Geometric realization.** The opposite simplex category $\mathbb{\Delta}^{\mathrm{op}}$ is sifted but not filtered. Thus for simplicial animae $X_\bullet,Y_\bullet$ we have

$$
|X_\bullet\times Y_\bullet|\simeq |X_\bullet|\times|Y_\bullet|.
$$

## Properties

**Presheaves preserving finite products.** An $n$-tuple of elements of $G$ determines a homomorphism $F_n\to G$, and conversely. Thus $G$ defines a [[presheaf|presheaf]] on the category of finitely generated free groups that takes finite coproducts to products,

$$
F_n\longmapsto \operatorname{Hom}_{\mathsf{Grp}}(F_n,G)\cong G^n.
$$

Precomposition with $t\mapsto ab$ recovers the multiplication $G^2\to G$. Now let $\mathcal C$ be any small category with finite coproducts. Consider an $I$-indexed diagram of anima-valued presheaves $P_i$ on $\mathcal C$ taking finite coproducts to products. If $I$ is sifted, the pointwise colimit $P$ satisfies

$$
\begin{aligned}
P(a\sqcup b)&\simeq\operatorname*{colim}_{i\in I}\bigl(P_i(a)\times P_i(b)\bigr)\\
&\simeq P(a)\times P(b),\\
P(0)&\simeq\operatorname*{colim}_{i\in I}*\simeq *.
\end{aligned}
$$

Here $0$ is the initial object of $\mathcal C$. Representables take finite coproducts to products, so their sifted colimits do as well.

Conversely, every presheaf preserving finite products arises in this way. The opposite of its category of elements has finite coproducts and is therefore sifted. It indexes the canonical presentation of the presheaf as a colimit of representables. The resulting [[sifted-cocompletion|sifted cocompletion]] is

$$
\mathcal P_\Sigma(\mathcal C)
\simeq\operatorname{Fun}^{\times}(\mathcal C^{\mathrm{op}},\mathsf{An}).
$$

Suppose $\mathcal D$ admits all small sifted colimits. Every functor $F\colon\mathcal C\to\mathcal D$ extends along the Yoneda embedding $j$ to a functor $\widetilde F\colon\mathcal P_\Sigma(\mathcal C)\to\mathcal D$ preserving sifted colimits. The anima of choices of $\widetilde F$ together with a natural equivalence $\widetilde F j\simeq F$ is contractible.

**Preservation criterion.** Suppose $\mathcal C$ admits all small colimits. A functor $F\colon\mathcal C\to\mathcal D$ preserves all small sifted colimits if and only if it preserves small filtered colimits and [[geometric-realization-simplicial|geometric realizations]] of simplicial objects.

**Products in other categories.** Let $I$ be sifted. If $\mathcal C$ has finite products and $I$-indexed colimits and each functor $Z\times -$ preserves these colimits, the same calculation shows that $I$-indexed colimits commute with binary products. This holds, for instance, in any [[infinity-topos|∞-topos]].

Even filtered colimits can fail to commute with binary products. Order the closed subsets of $[0,1]$ by inclusion. Products are intersections and colimits are closures of unions. Put $A_n=[0,1-1/n]$ for $n\ge 1$ and $B=\{1\}$.

![The right endpoints of the intervals approach 1, which belongs to the closure but not to the union.](#fig-endpoint)
*The dashed line marks $1$. An open circle means that the set in that row omits $1$.*

Intersecting with $B$ first gives the empty set at every stage. If we take the colimit first, the union $[0,1)$ acquires the missing endpoint when we pass to its closure. Thus

$$
\begin{aligned}
\operatorname*{colim}_n(A_n\cap B)&=\varnothing,\\
\Bigl(\operatorname*{colim}_n A_n\Bigr)\cap B&=\{1\}.
\end{aligned}
$$

**The base of a pullback.** Fix an anima $S$. A [[pullback-category|pullback]] over $S$ is a product in the ∞-topos $\mathsf{An}_{/S}$. Since colimits there are computed in $\mathsf{An}$, pullbacks over this fixed base commute with sifted colimits.

The conclusion can fail if the base varies. Take a nontrivial discrete group $G$, viewed as a one-object groupoid. Regard each level of its set-valued [[nerve-category|nerve]] $B_nG=G^n$ as a static anima, pointed at the tuple of identity elements.

![The levelwise pullback and the pullback after realization.](#fig-loop)
*The base on the left is static. On the right it is the classifying anima $BG=|B_\bullet G|$. At a loop, the homotopy making the right square commute is the loop itself.*

The levelwise pullbacks form the constant diagram at a point, whose realization is a point. Realizing first and then pulling back gives $\Omega BG\simeq G$, since $G$ is the automorphism group of the basepoint.

## Connections

**Monads.** Let $U$ be the forgetful functor from groups to sets and $F$ the free group functor. Each word in the free group on $UG$ can be evaluated in $G$. The evaluation map $UF(UG)\to UG$ makes $UG$ an algebra for the [[monad-and-barr-beck|monad]] $UF$.

**Animated commutative rings.** Replace finitely generated free groups by polynomial rings over $\mathbb Z$ in finitely many variables. The presheaves preserving finite products now describe [[animated-commutative-ring|animated commutative rings]]. Evaluation at $\mathbb Z[t]$ gives the underlying anima. Since sifted colimits are computed pointwise, the underlying anima functor preserves them.

**Group actions.** Suppose a simplicial group object $G_\bullet$ in an ∞-topos acts on a simplicial object $X_\bullet$. Since geometric realization preserves finite products, it carries the action map and all its coherences to an action on the realization.

$$
|G_\bullet|\times |X_\bullet|\simeq
|G_\bullet\times X_\bullet|\longrightarrow |X_\bullet|.
$$

## Supplements

### The opposite simplex category

If $\mathbb{\Delta}^{\mathrm{op}}$ were filtered, some map $h\colon[k]\to[0]$ in $\mathbb{\Delta}$ would equalize the two vertices $d^1,d^0\colon[0]\rightrightarrows[1]$ by precomposition. But every $[k]$ is nonempty, so for every such $h$ we have

$$
(d^1h)(0)=0\ne 1=(d^0h)(0).
$$

To prove that $\mathbb{\Delta}^{\mathrm{op}}$ is sifted, fix $[m],[n]$ and take the opposite of $K_{[m],[n]}$. Its objects are order-preserving maps $\sigma\colon[k]\to[m]\times[n]$. A morphism from $\sigma$ to $\sigma'$ is an order-preserving map $\theta\colon[k]\to[k']$ with $\sigma=\sigma'\theta$.

Prepend a new least element to $[k]$ and send it to $(0,0)$. Extend each $\theta$ by sending the new least element to the new least element. This defines an endofunctor $T$.

![The old ordered set and the new first vertex both map into the enlarged ordered set.](#fig-3)
*The target is the product poset. The left triangle retains the old values and the right one specifies the value at the new vertex.*

Let $c$ be the vertex at $(0,0)$. The two horizontal arrows give natural transformations

$$
\operatorname{id}\Longrightarrow T\Longleftarrow\operatorname{const}_c.
$$

After realization the identity is homotopic to a constant map. Thus the opposite category has contractible realization, and so does $K_{[m],[n]}$.

# 图源 / Figure sources

```tikz fig-word
\begin{tikzcd}[column sep=1.75em, row sep=3.4em]
F_1 \arrow[rr,"t\mapsto ab"] \arrow[dr,"t\mapsto xy"'] & & F_2 \arrow[dl,"{a\mapsto x,\,b\mapsto y}"] \\
& G &
\end{tikzcd}
```

```tikz fig-loop
\begin{tikzcd}[column sep=2.1em, row sep=2.1em]
{*}\arrow[r]\arrow[d]\arrow[dr,phantom,very near start,"\lrcorner"] & {*}\arrow[d,"e_n"] & \Omega BG\arrow[r]\arrow[d]\arrow[dr,phantom,very near start,"\lrcorner"] & {*}\arrow[d,"e"] \\
{*}\arrow[r,"e_n"'] & B_nG & {*}\arrow[r,"e"'] & BG
\end{tikzcd}
```

```tikz fig-1
\begin{tikzpicture}[>={Stealth[length=4.4pt,width=3.7pt,inset=.9pt]},line cap=round,line join=round,font=\large]
\definecolor{ink}{HTML}{073768}
\definecolor{slate}{HTML}{4F6577}
\definecolor{jade}{HTML}{067565}
\definecolor{rust}{HTML}{B34C20}
\definecolor{rule}{HTML}{C5D3DC}
\draw[rule,line width=.6pt,rounded corners=7pt] (-.56,-1.10) rectangle (.57,1.10);
\draw[rule,line width=.6pt,rounded corners=7pt] (2.12,-1.10) rectangle (6.22,1.10);
\foreach \pos/\num in {-.70/0,.70/1}{
  \fill[ink] (.18,\pos) circle(2.75pt);
  \node[ink,left=2pt] at (.07,\pos) {$\num$};}
\draw[->,ink,line width=1pt] (.76,0)--node[above=2pt] {$\delta$}(1.92,0);
\foreach \x/\y/\a/\b/\h in {3.46/-.70/0/0/left,4.88/.70/1/1/right}{
  \fill[jade] (\x,\y) circle(2.85pt);
  \node[jade,\h=3.5pt,inner ysep=.8pt] at (\x,\y) {$(\a,\b)$};}
\foreach \x/\y/\a/\b/\h in {3.46/.70/0/1/left,4.88/-.70/1/0/right}{
  \draw[rust,line width=1.15pt,fill=white] (\x,\y) circle(2.45pt);
  \node[rust,\h=3.5pt] at (\x,\y) {$(\a,\b)$};}
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzpicture}[>={Stealth[length=4.4pt,width=3.7pt,inset=.9pt]},line cap=round,line join=round,font=\large]
\definecolor{ink}{HTML}{073768}
\definecolor{slate}{HTML}{4F6577}
\definecolor{jade}{HTML}{067565}
\definecolor{rust}{HTML}{B34C20}
\definecolor{rule}{HTML}{C5D3DC}
\path[fill=jade!5,draw=jade!46,rounded corners=7pt,line width=.8pt] (2.54,-1.23) rectangle (6.36,1.23);
\node[jade] at (4.45,.88) {$X_k\times Y_k$};
\draw[rule] (2.79,.56)--(6.11,.56);
\foreach \h/\tone/\a/\s/\b/\z/\u in {.13/ink/x/X/i/x'/u,-.8/rust/y/Y/j/y'/v}{
  \node[\tone,anchor=east] at (.94,\h) {$\a\in \s_{\b}$};
  \draw[|->,\tone,line width=.94pt] (1.05,\h) -- node[midway,above=1pt] {$\s(\u)$} (2.26,\h);
  \node[\tone,anchor=west] at (2.76,\h) {$\z\in\s_k$};}
\node[slate] at (4.48,-.335) {$\left.\vphantom{\begin{matrix}X\\Y\end{matrix}}\right\}$};
\node[jade] at (5.44,-.335) {$(x',y')$};
\end{tikzpicture}
```

```tikz fig-endpoint
\begin{tikzpicture}[>={Stealth[length=4.4pt,width=3.7pt,inset=.9pt]},line cap=round,line join=round,font=\large]
\definecolor{ink}{HTML}{073768}
\definecolor{slate}{HTML}{4F6577}
\definecolor{jade}{HTML}{067565}
\definecolor{rust}{HTML}{B34C20}
\definecolor{rule}{HTML}{C5D3DC}
\draw[rule,line width=.8pt] (0,.21)--(0,-3.55);
\draw[rust!77,densely dashed,line width=.9pt] (5.1,.29)--(5.1,-3.51);
\node[slate,above=1pt] at (0,.24) {$0$};
\node[rust,above=1pt] at (5.1,.24) {$B=\{1\}$};
\foreach \row/\n/\x in {0/2/2.55,-.6/4/3.825,-1.2/8/4.4625}{
  \node[ink,anchor=east] at (-.21,\row) {$A_{\n}$};
  \draw[rule,line width=.62pt] (\x,\row)--(5.1,\row);
  \draw[ink,line width=1.6pt] (0,\row)--(\x,\row);
  \fill[ink] (0,\row) circle (2.35pt) (\x,\row) circle (2.35pt);
  \draw[rust,line width=1.05pt,fill=white] (5.1,\row) circle (2.45pt);}
\node[slate] at (-.62,-1.65) {$\vdots$};
\draw[rule] (-1.68,-2.05)--(5.53,-2.05);
\node[ink,anchor=east] at (-.21,-2.57) {$\bigcup_n A_n$};
\node[jade,anchor=east] at (-.21,-3.4) {$\overline{\bigcup_n A_n}$};
\draw[ink,line width=1.65pt] (0,-2.57)--(5.1,-2.57);
\fill[ink] (0,-2.57) circle(2.45pt);
\draw[rust,line width=1.14pt,fill=white] (5.1,-2.57) circle(2.8pt);
\draw[jade,line width=1.65pt] (0,-3.4)--(5.1,-3.4);
\fill[jade] (0,-3.4) circle(2.45pt);
\fill[rust] (5.1,-3.4) circle(3.04pt);
\node[anchor=west,ink] at (5.29,-2.57) {$[0,1)$};
\node[anchor=west,jade] at (5.29,-3.4) {$[0,1]$};
\end{tikzpicture}
```

```tikz fig-3
\begin{tikzcd}[column sep=3.8em, row sep=2.6em]
{[k]} \arrow[r, hook, "r\mapsto r+1"] \arrow[dr, "\sigma"'] & {[k+1]} \arrow[d, "T\sigma" description] & {[0]} \arrow[l, hook', "0\mapsto 0"'] \arrow[dl, "c"] \\
& {[m]} \times {[n]} &
\end{tikzcd}
```
