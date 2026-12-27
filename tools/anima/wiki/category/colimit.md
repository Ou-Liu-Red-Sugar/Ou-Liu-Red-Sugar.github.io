+++
order = 25
catalog_order = 30
related = ["limit", "join-and-cone", "pushout", "coproduct", "coequalizer", "geometric-realization-simplicial", "filtered-colimit"]
glossary = ["I:colimit"]
keywords = ["余锥", "共终函子", "共尾函子", "cofinal functor", "cocone"]
tags = ["G3UZ","G279"]

[[references]]
author = "Rune Haugseng"
title = "Yet another introduction to ∞-categories"
url = "https://runegha.folk.ntnu.no/naivecat_web.pdf"
lang = "en"
locators = [{page = 125, locator = "Definition 6.5.2"}, {page = 127, locator = "Corollary 6.5.8"}, {page = 128, locator = "Theorem 6.5.13"}]

[[references]]
author = "Jacob Lurie"
title = "Higher Topos Theory"
url = "https://www.math.ias.edu/~lurie/papers/HTT.pdf"
lang = "en"
locators = [{page = 314, locator = "Proposition 4.4.2.6"}]

[[references]]
author = "Aaron Mazel-Gee"
title = "All about the Grothendieck construction"
url = "https://arxiv.org/pdf/1510.03525"
lang = "en"
locators = [{page = 31, locator = "Definition 5.6, Theorem 5.8"}, {page = 32, locator = "Remark 5.9"}]

[[references]]
author = "Animarium"
title = "Stable Homotopy Theory and Higher Algebra"
url = "https://animarium.org/stable-homotopy-higher-algebra/section/adjunctions/filtered-and-sifted-categories/index.html"
lang = "en"
locators = [{locator = "Theorem 22.6.3"}]
+++

# 余极限

把正整数按整除关系排成偏序集，规定 $a\mid b$ 时有一条从 $a$ 到 $b$ 的箭头。那么，$6$ 和 $10$ 都有箭头指向 $T$，恰好表示 $T$ 是它们的公倍数。每个这样的 $T$ 都能被 $2,3,5$ 整除，因而也能被 $30$ 整除。

![从 6 和 10 指向公倍数 T 的两条箭头经由 30 分解。](#fig-lcm)
*$30$ 本身也是公倍数。对每个公倍数 $T$，都有唯一一条从 $30$ 到 $T$ 的虚线箭头。*

所以最小公倍数 $30$ 是由 $6$ 和 $10$ 组成的离散图表的**余极限**。在偏序集中，两个对象之间至多有一条箭头。只要起点和终点相同，直接映到 $T$ 与经由 $30$ 映到 $T$ 就给出同一条箭头。

在一般范畴中，给定从图表中各个对象到 $T$ 的态射，还要说明它们怎样与图表中的态射相容。例如，设 $\alpha\colon i\to j$ 是指标范畴中的态射，图表 $D$ 把它送到 $D(\alpha)$。

![从 D(i) 沿 u_i 到 T，或沿 D(α) 到 D(j) 再沿 u_j 到 T，给出两条待比较的态射。](#fig-triangle)
*要为 $\alpha$ 给出同伦 $u_i\simeq u_jD(\alpha)$。若有可复合的态射，这些同伦还要与复合相容。*

这样的数据组成一个余锥。开头的 $30$ 给出了一个固定的余锥，其他余锥都唯一地经由它分解。在一般范畴中，分解还得与上面的同伦相容。

## 定义

设 $I$ 是小范畴，$D\colon I\to\mathcal C$ 是[[diagram|图表]]。记常值图表函子为 $\Delta\colon\mathcal C\to\operatorname{Fun}(I,\mathcal C)$。从 $D$ 到 $\Delta T$ 的自然变换称为以 $T$ 为顶点的**余锥**。记这些余锥组成的生象为
$$
\operatorname{Cocone}(D,T)
=\operatorname{Map}_{\operatorname{Fun}(I,\mathcal C)}(D,\Delta T).
$$
给定余锥 $\eta\colon D\to\Delta L$，若对每个 $T\in\mathcal C$，下列映射都是等价，就称 $(L,\eta)$ 为 $D$ 的**余极限**，记作 $L=\operatorname{colim}_I D$。
$$
\begin{aligned}
\operatorname{Map}_{\mathcal C}(L,T)&\longrightarrow\operatorname{Cocone}(D,T),\\
h&\longmapsto(\Delta h)\circ\eta.
\end{aligned}
$$

![沿指标态射 α，图中从 D(i) 和 D(j) 到 T 的两条边都经 L 分解。](#fig-1)
*图中只画出一条 $\alpha\colon i\to j$。给定余锥 $u$ 后，虚线 $h$ 连同余锥之间的同伦 $(\Delta h)\eta\simeq u$ 组成可缩生象。*

## 等价刻画

**余锥范畴.** 现在让顶点 $T$ 也随余锥变化。记 $\mathcal F=\operatorname{Fun}(I,\mathcal C)$。[[undercategory|仰范畴]] $\mathcal F_{D/}$ 的对象是从 $D$ 出发的自然变换。为了给它的终点指定一个常值图表 $\Delta T$ 及其顶点 $T$，沿 $\Delta$ 作如下拉回，得到余锥范畴 $\mathcal C_{D/}$。

![余锥范畴是取终点的函子沿常值图表函子的拉回。](#fig-cocone)
*左边的函子只记余锥的顶点。右边的函子取自然变换的终点。*

从 $(L,\eta)$ 到 $(T,u)$ 的映射生象正是定义中的映射在 $u$ 处的纤维。因此 $(L,\eta)$ 是余极限当且仅当它是余锥范畴的[[initial-object|始对象]]。

也可以给 $I$ 添一个终对象 $\infty$。把 $D$ 延拓到[[join-and-cone|范畴联接]] $I^\rhd=I\star\{\infty\}$，就给出一个余锥。它的顶点是延拓在 $\infty$ 处的值，各个 $i\to\infty$ 的像正是余锥中的态射。

**伴随.** 若所有 $I$ 形图表都有余极限，定义中的自然等价给出伴随
$$
\operatorname{colim}_I\colon\operatorname{Fun}(I,\mathcal C)
\rightleftarrows\mathcal C:\Delta,\qquad
\operatorname{colim}_I\dashv\Delta.
$$

## 例子

**经典范畴.** 若 $\mathcal C$ 是经典范畴，映射生象都是静止的。给出余锥只需给出一族 $u_i\colon D(i)\to T$，对每条 $\alpha\colon i\to j$ 满足
$$
u_j D(\alpha)=u_i.
$$
等式一旦成立，相容同伦的选择就组成可缩生象。因此，余锥 $(L,\eta)$ 给出余极限，恰好是说对每个余锥 $(T,u)$，都有唯一的 $h\colon L\to T$ 使 $h\eta_i=u_i$ 对所有 $i$ 成立。

**尖点曲线的坐标环.** 设 $k$ 是域，$R$ 是交换 $k$-代数。在经典交换 $k$-代数范畴中，考虑下图由两条实线箭头组成的图表。从 $k[x]$ 和 $k[y]$ 映到 $R$，只需选定 $x,y$ 的像 $a,b$。这两个同态在什么条件下给出余锥？

![左上角 k[t] 分别将 t 映到 x² 和 y³，另两条箭头把 x 与 y 映到 R 中的 a 与 b。](#fig-ring)
*要使方块交换，$t$ 在 $R$ 中的两种像必须相等。*

所以到 $R$ 的余锥对应于满足 $a^2=b^3$ 的元素对 $(a,b)\in R^2$。给出这样一对元素，恰好就给出了从尖点曲线的坐标环 $k[x,y]/(x^2-y^3)$ 到 $R$ 的同态。因此这个余极限就是下列推出。
$$
\begin{aligned}
k[x]\amalg_{k[t]} k[y]&\cong k[x]\otimes_{k[t]} k[y]\\
&\cong k[x,y]/(x^2-y^3).
\end{aligned}
$$

**两条平行的恒等映射.** 设指标范畴有两个对象 $0,1$，非恒等态射只有两条，都从 $0$ 到 $1$。令 $D$ 把两个对象都送到单点，把两条态射都送到恒等映射。在集合范畴中，指定到 $T$ 的余锥就是在 $T$ 中选两个相等的点，所以余极限是单点。

![左边是两个单点之间的平行箭头，右上是集合中的单点，右下是生象中的圆周。](#fig-2)
*在集合中，两条箭头要求同一个等式。在生象中，每条箭头各给出一条路径。*

在生象中，余锥给出 $T$ 中的两点和连接它们的两条路径。用这两条路径分别定义图中上、下半圆到 $T$ 的映射。它们在两个端点处相合，就给出从圆周到 $T$ 的映射。于是
$$
\begin{aligned}
\operatorname{Cocone}(D,T)&\simeq\operatorname{Map}(S^1,T),\\
\operatorname{colim}D&\simeq S^1.
\end{aligned}
$$
固定图中左侧标记点的像为 $t$，就得到在该点求值的映射在 $t$ 处的纤维。
$$
\operatorname{fib}_t\bigl(\operatorname{Map}(S^1,T)\to T\bigr)
\simeq\Omega_t T.
$$

**生象值图表.** 一般地，设 $D\colon I\to\mathsf{An}$。把 $D$ 反直化，得到左纤维化 $\pi\colon\operatorname{El}(D)\to I$。常值图表 $\Delta T$ 则对应于投影 $I\times T\to I$。

![从元素范畴到 I 与 T 的积的函子，与两边到 I 的投影相容。](#fig-el)
*余锥 $D\to\Delta T$ 对应于图中的虚线函子。它的第一分量已经由 $\pi$ 给定，只需指定第二分量 $v$。*

由于生象 $T$ 中的态射都可逆，$v$ 经由[[category-of-elements|元素范畴]]的[[geometric-realization-simplicial|几何实现]]分解。因此
$$
\begin{aligned}
\operatorname{Cocone}(D,T)
&\simeq\operatorname{Map}(|\operatorname{El}(D)|,T),\\
\operatorname{colim}_I D&\simeq|\operatorname{El}(D)|.
\end{aligned}
$$
前例的 $D$ 是常值单点图表，$\operatorname{El}(D)\simeq I$。把 $I$ 中的两条平行箭头都变成可逆态射，就得到图中的圆周。

## 性质

**左伴随保持余极限.** 设 $F\colon\mathcal C\to\mathcal D$ 左伴随于 $G$，且 $D$ 有余极限 $L$。对每个 $T\in\mathcal D$，有
$$
\begin{aligned}
\operatorname{Map}_{\mathcal D}(FL,T)
&\simeq\operatorname{Map}_{\mathcal C}(L,GT)\\
&\simeq\operatorname{Cocone}(D,GT)\\
&\simeq\operatorname{Cocone}(FD,T).
\end{aligned}
$$
最后一步对图表逐项使用伴随，故 $FL$ 连同 $F\eta$ 就是 $FD$ 的余极限。

**共尾函子.** 什么时候只用图表的一部分就能求出余极限？更一般地，给定小范畴间的函子 $p\colon J\to I$，沿 $p$ 把 $D$ 换成 $Dp$，余极限何时不变？

固定 $i\in I$。范畴 $I_{i/}\times_I J$ 的对象是 $j\in J$ 连同一条 $i\to p(j)$。若对每个 $i$ 这个范畴的几何实现都可缩，即
$$
|I_{i/}\times_I J|\simeq *,
$$
就称 $p$ 为**共尾函子**。此时，$D$ 与 $Dp$ 中只要有一个有余极限，另一个也有，且典范比较态射是等价。
$$
\operatorname{colim}_J Dp\xrightarrow{\sim}\operatorname{colim}_I D.
$$
例如，若 $I$ 有终对象 $e$，对包含函子 $\{e\}\to I$ 作上述检验，得到的正是可缩的映射生象 $\operatorname{Map}_I(i,e)$。所以这个包含函子共尾，$\operatorname{colim}_I D\simeq D(e)$。

**与有限极限交换.** 在只有两个对象的离散范畴上取两个常值单点图表，值都在集合范畴中。先逐项作积再取余积，与先取余积再作积，有如下比较映射。
$$
(*\times *)\amalg(*\times *)\longrightarrow
(*\amalg *)\times(*\amalg *).
$$
把两个指标记作 $0$ 和 $1$。左边两个点的像是 $(0,0)$ 和 $(1,1)$，右边还有 $(0,1)$ 和 $(1,0)$，所以比较映射不是满射。若 $I$ 是[[filtered-category|滤过范畴]]，情形就不同了。在 $\mathsf{An}$ 和 $\mathsf{Set}$ 中，$I$ 形余极限都与有限极限交换。

## 关联

**取谱与粘合.** $D$ 的余极限也是反范畴中 $D^{\mathrm{op}}$ 的[[limit|极限]]。因此，交换环的推出取谱后给出仿射概形的纤维积。以尖点曲线为例，它是两条仿射直线沿平方映射和立方映射的纤维积。

若改在域 $k$ 上的经典概形范畴中对两个开浸入作推出，就会把两个开集沿它们的交集粘起来。即使两个开集都仿射，结果也未必仿射。

![左方块由平方映射和立方映射拉回得到尖点曲线。右方块沿乘法群粘合两条仿射直线得到射影直线。](#fig-schemes)
*左图中 $C$ 由 $x^2=y^3$ 定义。右图中两个仿射坐标在交集上互为逆元，粘合得到射影直线。*

**几何实现.** 在 $\mathbb{\Delta}^{\mathrm{op}}$ 上取余极限，就是取单纯对象的几何实现。例如群 $G$ 作用在生象 $X$ 上时，作用群胚的脉的几何实现是同伦商 $X_{hG}$。

## 补充

### 怎样用余积构造余极限？

先设 $I$ 是经典小范畴，$\mathcal C$ 是有小余积和余等化子的经典范畴，$D\colon I\to\mathcal C$ 是图表。记 $\iota_i$ 为第 $i$ 项到余积的典范态射。考虑两条平行态射
$$
\coprod_{\alpha\colon i\to j}D(i)
\overset{s}{\underset{t}{\rightrightarrows}}
\coprod_{i\in I}D(i).
$$
在标为 $\alpha\colon i\to j$ 的分量上，$s$ 与 $t$ 分别为 $\iota_i$ 和 $\iota_jD(\alpha)$。从右端的余积映到 $T$，只需逐项给出 $u_i\colon D(i)\to T$。要使两种复合相等，恰好要求对每条 $\alpha$ 都有 $u_i=u_jD(\alpha)$。所以 $s,t$ 的[[coequalizer|余等化子]]就是余极限。

---

若改在生象中计算，单取这两条态射的余等化子会怎样？设 $I$ 只有一个对象和它的恒等态射，$D$ 取值为单点。这个对象是终对象，所以余极限是单点。但按上面的公式，$s,t$ 都是单点的恒等映射，它们在生象中的余等化子是圆周。多出的环来自把恒等态射对应的同伦也当成了可以任意选的环路。

仍取经典小范畴 $I$，设 $\mathcal C$ 有所有小余极限。为了同时记录恒等态射、复合及其相容性，构造单纯对象
$$
B_n=\coprod_{i_0\to\cdots\to i_n}D(i_0).
$$
删去第一个对象时，在该分量上施以 $D(i_0\to i_1)$。其余面映射只需删去末项或复合相邻态射。退化映射插入恒等态射。从 $B_1$ 到 $B_0$ 的两个面映射正是 $d_0=t$ 和 $d_1=s$。而在 $B_2$ 中，一对可复合的态射有三个面，分别对应第二条态射、复合与第一条态射。

在刚才的单点例子中，$B_\bullet$ 是常值单纯生象。那条边来自退化映射，几何实现仍是单点。一般地，Bousfield–Kan 公式给出
$$
\operatorname{colim}_I D\simeq |B_\bullet|.
$$
---

为证明这个公式，记 $J$ 为如下范畴。对象是 $I$ 中的串 $\sigma\colon[m]\to I$。从 $\sigma$ 到 $\tau\colon[n]\to I$ 的态射是满足 $\tau=\sigma\theta$ 的保序映射 $\theta\colon[n]\to[m]$。记 $p\colon J\to I$ 为取首项的函子，$q\colon J\to\mathbb{\Delta}^{\mathrm{op}}$ 为取长度的函子。对上述态射，
$$
p(\theta)=\sigma(0\to\theta(0)),\qquad q(\theta)=\theta^{\mathrm{op}}.
$$

先证明 $p$ 共尾。固定 $i\in I$，记 $K=I_{i/}\times_I J$。它的对象是带有一条 $i\to i_0$ 的串。在每条串开头添上 $i$，用 $\mathrm{id}_i$ 作新的结构态射，得到函子 $P\colon K\to K$。

![添上首项的函子 P 指向恒等函子和常值函子，分别是删去新首项和只保留新首项。](#fig-prepend)
*在左边删去新添的首项。在右边只留下该项，所得的常值函子取值为带有 $\mathrm{id}_i$ 的单项串 $(i)$。*

这两个自然变换使 $|K|$ 的恒等映射与常值映射同伦，故 $|K|$ 可缩。

再沿 $q$ 对 $Dp$ 作左 [[kan-extension|Kan 延拓]]。在 $[n]$ 处计算时，逗号范畴 $(q\downarrow[n])$ 的对象是串 $\sigma\colon[m]\to I$ 连同态射 $\theta^{\mathrm{op}}\colon[m]\to[n]$。

![从 σ 到限制串 σθ 有一条箭头，q 将它映到从 m 到 n 的指定箭头。](#fig-string)
*右边的限制串位于 $[n]$ 上方。给定下边的 $\theta^{\mathrm{op}}$ 和左上角的 $\sigma$，上边的箭头及其终点就唯一确定了。*

在这个逗号范畴中，每个对象 $(\sigma,\theta^{\mathrm{op}})$ 都有唯一一条指向 $[n]$ 上方离散纤维的态射，其终点就是 $(\sigma\theta,\mathrm{id}_{[n]})$。因此这个离散纤维共尾。于是延拓在 $[n]$ 处的值就是对所有长度为 $n$ 的串取余积所得的 $B_n$。对 $\theta^{\mathrm{op}}$，结构态射在 $\sigma$ 分量上由 $D(p(\theta))$ 给出，因而延拓就是单纯对象 $B_\bullet$。

由左 Kan 延拓的泛性质，从 $B_\bullet$ 到常值图表 $\Delta T$ 的自然变换对应于从 $Dp$ 到常值图表 $\Delta T$ 的自然变换。再用 $p$ 的共尾性，就得到
$$
\begin{aligned}
\operatorname{colim}_I D&\simeq\operatorname{colim}_J Dp\\
&\simeq\operatorname{colim}_{\mathbb{\Delta}^{\mathrm{op}}} B_\bullet.
\end{aligned}
$$

---

这里每层的余积以串的集合为指标。若 $I$ 是一般范畴，Mazel-Gee 的公式保留了串之间的等价。具体地，记 $K_n$ 为 $\operatorname{Fun}([n],I)$ 的[[core|群胚核]]，取
$$
B'_n=\operatorname{colim}_{\sigma\in K_n}D(\sigma(0)).
$$
这时也有 $|B'_\bullet|\simeq\operatorname{colim}_I D$。

即使 $I$ 是经典范畴，两种构造逐层也可能不同。例如取 $I$ 为有两个对象、任意两对象间恰有一个态射的群胚，$D$ 为常值单点图表。按串的集合取余积，第零层有两个点。若沿群胚核取余极限，由于两个对象同构且自同构群平凡，第零层就可缩。

至于余极限的存在性，在一般范畴中，只要有小余积和推出，就有所有小余极限。

# colimit

Order the positive integers by divisibility, drawing an arrow from $a$ to $b$ when $a\mid b$. Arrows from both $6$ and $10$ to $T$ say that $T$ is a common multiple. Every such $T$ is divisible by $2$, $3$ and $5$, hence by $30$.

![Both arrows from 6 and 10 to a common multiple T factor through 30.](#fig-lcm)
*$30$ is itself a common multiple. For each common multiple $T$ the dashed arrow from $30$ to $T$ exists and is unique.*

Thus the least common multiple $30$ is the **colimit** of the discrete diagram with values $6$ and $10$. In a poset there is at most one arrow between any two objects. The direct arrow to $T$ and the composite through $30$ agree automatically.

In a general category, maps from each object in a diagram to $T$ must be compatible with the arrows in the diagram. For example, let $\alpha\colon i\to j$ be an arrow of the index category and $D(\alpha)$ its image under a diagram $D$.

![The map from D(i) directly to T is compared with the composite through D(j).](#fig-triangle)
*For $\alpha$ we need a homotopy $u_i\simeq u_jD(\alpha)$. For composable arrows the homotopies must also be compatible with composition.*

Together these data form a cocone. In the opening example, every cocone factors uniquely through the one with vertex $30$. In a general category, the factorization must respect the homotopies as well.

## Definition

Let $I$ be a small category and $D\colon I\to\mathcal C$ a [[diagram|diagram]]. Write $\Delta\colon\mathcal C\to\operatorname{Fun}(I,\mathcal C)$ for the constant diagram functor. A **cocone** on $D$ with vertex $T$ is a natural transformation from $D$ to $\Delta T$. Write
$$
\operatorname{Cocone}(D,T)
=\operatorname{Map}_{\operatorname{Fun}(I,\mathcal C)}(D,\Delta T).
$$
A cocone $\eta\colon D\to\Delta L$ exhibits $L$ as a **colimit** of $D$, written $L=\operatorname{colim}_I D$, if the following map is an equivalence for every $T\in\mathcal C$.
$$
\begin{aligned}
\operatorname{Map}_{\mathcal C}(L,T)&\longrightarrow\operatorname{Cocone}(D,T),\\
h&\longmapsto(\Delta h)\circ\eta.
\end{aligned}
$$

![For a single index arrow α, the two legs from D(i) and D(j) to T factor through L.](#fig-1)
*Only one arrow $\alpha\colon i\to j$ is shown. For a fixed cocone $u$, the maps $h$ together with a homotopy of cocones $(\Delta h)\eta\simeq u$ form a contractible anima.*

## Equivalent characterizations

**The category of cocones.** Now let the vertex $T$ vary. Write $\mathcal F=\operatorname{Fun}(I,\mathcal C)$. Objects of the [[undercategory|undercategory]] $\mathcal F_{D/}$ are natural transformations out of $D$. To specify an object $T$ and identify the endpoint with $\Delta T$, take the following pullback along $\Delta$. It gives the category $\mathcal C_{D/}$ of cocones.

![The category of cocones is the pullback of endpoint evaluation along the constant diagram functor.](#fig-cocone)
*The left functor remembers the vertex. The right one evaluates a natural transformation at its endpoint.*

The mapping anima from $(L,\eta)$ to $(T,u)$ is exactly the fiber over $u$ of the defining map. Thus $(L,\eta)$ is a colimit if and only if it is [[initial-object|initial]] in the category of cocones.

Equivalently, adjoin a terminal object $\infty$ to $I$. An extension of $D$ to the [[join-and-cone|categorical join]] $I^\rhd=I\star\{\infty\}$ gives a cocone. Its vertex is the value of the extension at $\infty$, and its legs are the images of the arrows $i\to\infty$.

**Adjunction.** If all $I$-shaped colimits exist, the natural equivalence in the definition gives an adjunction
$$
\operatorname{colim}_I\colon\operatorname{Fun}(I,\mathcal C)
\rightleftarrows\mathcal C:\Delta,\qquad
\operatorname{colim}_I\dashv\Delta.
$$

## Examples

**Ordinary categories.** If $\mathcal C$ is an ordinary category, its mapping animae are static. A cocone amounts to maps $u_i\colon D(i)\to T$ satisfying, for each $\alpha\colon i\to j$,
$$
u_j D(\alpha)=u_i.
$$
Once these equalities hold, the choices of coherence data form a contractible anima. The colimit condition says that for each such cocone $u$ there is a unique $h\colon L\to T$ with $h\eta_i=u_i$ for every $i$.

**The coordinate ring of a cusp.** Let $k$ be a field and $R$ a commutative $k$-algebra. Consider the diagram of ordinary commutative $k$-algebras given by the two solid arrows. To map $k[x]$ and $k[y]$ into $R$, choose images $a,b$ of $x,y$. When do these maps give a cocone?

![The maps out of k[t] send t to x squared and y cubed. The two remaining maps send x and y to a and b in R.](#fig-ring)
*The square commutes exactly when both images of $t$ in $R$ agree.*

A cocone with vertex $R$ amounts to a pair $(a,b)\in R^2$ satisfying $a^2=b^3$. Such pairs correspond precisely to homomorphisms from the coordinate ring $k[x,y]/(x^2-y^3)$ of the cusp to $R$. Thus the colimit is the pushout
$$
\begin{aligned}
k[x]\amalg_{k[t]} k[y]&\cong k[x]\otimes_{k[t]} k[y]\\
&\cong k[x,y]/(x^2-y^3).
\end{aligned}
$$

**Two parallel identities.** Let the index category have two objects and just two nonidentity arrows, both from $0$ to $1$. Let $D$ take both objects to a point and both arrows to the identity. In sets, a cocone with vertex $T$ amounts to two equal points of $T$, so the colimit is a point.

![Two parallel arrows between points give a point in sets and a circle in animae.](#fig-2)
*In sets the two arrows impose the same equality. In animae each arrow calls for a separate path.*

In animae, a cocone consists of two points of $T$ and two paths joining them. Use the paths to map the upper and lower semicircles into $T$. Since the maps agree at both endpoints, they give a map from the circle to $T$. Thus
$$
\begin{aligned}
\operatorname{Cocone}(D,T)&\simeq\operatorname{Map}(S^1,T),\\
\operatorname{colim}D&\simeq S^1.
\end{aligned}
$$
Fixing the image of the marked point on the left at $t$ gives the fiber of evaluation at that point.
$$
\operatorname{fib}_t\bigl(\operatorname{Map}(S^1,T)\to T\bigr)
\simeq\Omega_t T.
$$

**Anima-valued diagrams.** In general, let $D\colon I\to\mathsf{An}$ and unstraighten it to a left fibration $\pi\colon\operatorname{El}(D)\to I$. The constant diagram $\Delta T$ corresponds to the projection $I\times T\to I$.

![A functor from the category of elements to the product of I and T commutes with the two projections to I.](#fig-el)
*A cocone $D\to\Delta T$ corresponds to the dashed functor. Its first component is already given by $\pi$, so it remains to specify the second component $v$.*

Since every arrow in the anima $T$ is invertible, $v$ factors through the [[geometric-realization-simplicial|geometric realization]] of the [[category-of-elements|category of elements]]. Thus
$$
\begin{aligned}
\operatorname{Cocone}(D,T)
&\simeq\operatorname{Map}(|\operatorname{El}(D)|,T),\\
\operatorname{colim}_I D&\simeq|\operatorname{El}(D)|.
\end{aligned}
$$
In the preceding example $D$ is constant at a point, so $\operatorname{El}(D)\simeq I$. Inverting both parallel arrows of $I$ gives the circle in the figure.

## Properties

**Left adjoints preserve colimits.** Let $F\colon\mathcal C\to\mathcal D$ be left adjoint to $G$ and let $L$ be a colimit of $D$. For each $T\in\mathcal D$,
$$
\begin{aligned}
\operatorname{Map}_{\mathcal D}(FL,T)
&\simeq\operatorname{Map}_{\mathcal C}(L,GT)\\
&\simeq\operatorname{Cocone}(D,GT)\\
&\simeq\operatorname{Cocone}(FD,T).
\end{aligned}
$$
The last step applies the adjunction pointwise to diagrams. It follows that $FL$ with the cocone $F\eta$ is a colimit of $FD$.

**Cofinal functors.** When can we use only part of a diagram to compute its colimit? More generally, given a functor $p\colon J\to I$ between small categories, when does passing from $D$ to $Dp$ leave the colimit unchanged?

Fix $i\in I$. An object of $I_{i/}\times_I J$ consists of an object $j\in J$ and an arrow $i\to p(j)$. We call $p$ **cofinal** if for every $i$ the geometric realization of this category is contractible.
$$
|I_{i/}\times_I J|\simeq *.
$$
In this case $D$ admits a colimit if and only if $Dp$ does, and the canonical comparison is an equivalence.
$$
\operatorname{colim}_J Dp\xrightarrow{\sim}\operatorname{colim}_I D.
$$
For instance, if $e$ is terminal in $I$, the test for $\{e\}\to I$ gives the contractible mapping anima $\operatorname{Map}_I(i,e)$. Thus the inclusion is cofinal and $\operatorname{colim}_I D\simeq D(e)$.

**Commuting with finite limits.** Take two set-valued diagrams constant at a singleton on a discrete two-object category. Taking the product first and the coproduct second gives the left side of the comparison map below. Reversing the order gives the right side.
$$
(*\times *)\amalg(*\times *)\longrightarrow
(*\amalg *)\times(*\amalg *).
$$
Label the indices $0$ and $1$. The two points on the left map to $(0,0)$ and $(1,1)$, missing the pairs $(0,1)$ and $(1,0)$. Thus the comparison is not surjective. If $I$ is [[filtered-category|filtered]], then $I$-shaped colimits commute with finite limits in both $\mathsf{An}$ and $\mathsf{Set}$.

## Connections

**Taking spectra and gluing.** A colimit of $D$ is a [[limit|limit]] of $D^{\mathrm{op}}$ in the opposite category. Taking spectra of a pushout of commutative rings thus gives a fiber product of affine schemes. For instance, the cusp above is the fiber product of two affine lines along the squaring and cubing maps.

Taking a pushout of two open immersions in ordinary schemes over a field $k$ glues two open sets along their intersection. Even if both opens are affine, the result need not be affine.

![The left square is a pullback defining a cusp. The right square glues two affine lines along the multiplicative group to give the projective line.](#fig-schemes)
*The curve $C$ on the left has equation $x^2=y^3$. On the right, the two affine coordinates are reciprocals on the overlap, giving the projective line.*

**Geometric realization.** A colimit over $\mathbb{\Delta}^{\mathrm{op}}$ is a geometric realization. For example, if a group $G$ acts on an anima $X$, realizing the nerve of its action groupoid gives the homotopy quotient $X_{hG}$.

## Supplements

### How do coproducts help compute colimits?

Suppose $I$ is a small ordinary category, $\mathcal C$ is an ordinary category with small coproducts and coequalizers, and $D\colon I\to\mathcal C$ is a diagram. Write $\iota_i$ for the canonical map from the $i$th summand. Consider the parallel maps
$$
\coprod_{\alpha\colon i\to j}D(i)
\overset{s}{\underset{t}{\rightrightarrows}}
\coprod_{i\in I}D(i).
$$
On the summand indexed by $\alpha\colon i\to j$, the two maps are $\iota_i$ and $\iota_jD(\alpha)$. A map from the coproduct on the right to $T$ is a family of maps $u_i\colon D(i)\to T$. The two composites agree precisely when $u_i=u_jD(\alpha)$ for every $\alpha\colon i\to j$. Thus the [[coequalizer|coequalizer]] of $s$ and $t$ is the colimit.

---

What happens if we take this coequalizer in animae? Suppose $I$ has one object and only its identity, and $D$ takes the value $*$. The object is terminal, so the colimit is a point. But $s$ and $t$ are both the identity of a point. Their coequalizer in animae is a circle. The extra loop appears because we allowed an arbitrary homotopy for an identity arrow.

Keep $I$ small and ordinary and suppose $\mathcal C$ has all small colimits. To account for identities, composition and higher coherence, form the simplicial object
$$
B_n=\coprod_{i_0\to\cdots\to i_n}D(i_0).
$$
Dropping the first object uses $D(i_0\to i_1)$ on that summand. The other faces drop the last object or compose adjacent arrows. Degeneracy maps insert identities. The two face maps from $B_1$ to $B_0$ are $d_0=t$ and $d_1=s$. A composable pair in $B_2$ has three faces corresponding to the second arrow, the composite and the first arrow, in that order.

In the example of a point, $B_\bullet$ is constant. The edge is degenerate and the geometric realization is still a point. In general the Bousfield–Kan formula gives
$$
\operatorname{colim}_I D\simeq |B_\bullet|.
$$
---

To prove the formula, let $J$ have as objects strings $\sigma\colon[m]\to I$. A map from $\sigma$ to $\tau\colon[n]\to I$ is an order-preserving map $\theta\colon[n]\to[m]$ with $\tau=\sigma\theta$. Let $p\colon J\to I$ take a string to its first object and let $q\colon J\to\mathbb{\Delta}^{\mathrm{op}}$ record its length. On the morphism above these functors act by
$$
p(\theta)=\sigma(0\to\theta(0)),\qquad q(\theta)=\theta^{\mathrm{op}}.
$$

First we show that $p$ is cofinal. Fix $i\in I$ and write $K=I_{i/}\times_I J$. Its objects are strings equipped with an arrow $i\to i_0$. Prepending $i$ and using $\mathrm{id}_i$ as the new structure map gives a functor $P\colon K\to K$.

![The functor P that prepends i maps to the identity and to a constant functor by deleting the new first entry or retaining only that entry.](#fig-prepend)
*On the left we drop the new first entry. On the right we keep only that entry, leaving the one-term string $(i)$ equipped with $\mathrm{id}_i$.*

These natural transformations give a homotopy between the identity of $|K|$ and a constant map. Thus $|K|$ is contractible.

Now take the left [[kan-extension|Kan extension]] of $Dp$ along $q$. At $[n]$ each object of the comma category $(q\downarrow[n])$ consists of a string $\sigma\colon[m]\to I$ and a map $\theta^{\mathrm{op}}\colon[m]\to[n]$.

![The arrow from σ to the restricted string σθ projects under q to the given map from m to n.](#fig-string)
*The restricted string on the right lies over $[n]$. Given the bottom arrow $\theta^{\mathrm{op}}$ and the string $\sigma$ in the upper left, the top arrow and its endpoint are uniquely determined.*

Each object $(\sigma,\theta^{\mathrm{op}})$ in this comma category thus has a unique arrow into the discrete fiber of $q$ over $[n]$. Its endpoint is $(\sigma\theta,\mathrm{id}_{[n]})$. This fiber is cofinal in the indexing category, so it suffices to take the coproduct over all strings of length $n$, giving $B_n$. The structure map for $\theta^{\mathrm{op}}$ acts by $D(p(\theta))$ on the summand indexed by $\sigma$. Hence the extension gives the entire simplicial object $B_\bullet$.

By the universal property of left Kan extension, natural transformations from $B_\bullet$ to the constant diagram $\Delta T$ correspond to natural transformations from $Dp$ to the constant diagram $\Delta T$. Together with the cofinality of $p$, this gives
$$
\begin{aligned}
\operatorname{colim}_I D&\simeq\operatorname{colim}_J Dp\\
&\simeq\operatorname{colim}_{\mathbb{\Delta}^{\mathrm{op}}} B_\bullet.
\end{aligned}
$$

---

Here each coproduct is indexed by a set of strings. For a general category $I$, the formula of Mazel-Gee retains the equivalences between strings. Write $K_n$ for the [[core|core]] of $\operatorname{Fun}([n],I)$ and take
$$
B'_n=\operatorname{colim}_{\sigma\in K_n}D(\sigma(0)).
$$
This again gives $|B'_\bullet|\simeq\operatorname{colim}_I D$.

The two constructions can differ level by level even for an ordinary category $I$. For example, let $I$ be the groupoid with two objects and exactly one arrow between any two objects, and let $D$ be constant at a point. The coproduct indexed by the set of strings has two points in degree zero. The colimit over the core is contractible in that degree, since the two objects are isomorphic and have trivial automorphism groups.

For existence, small coproducts and pushouts suffice to guarantee all small colimits in a general category.

# 图源 / Figure sources

```tikz fig-lcm
\begin{tikzcd}[column sep=1.8em]
6 \arrow[dr] \arrow[ddr,bend right=25] && 10 \arrow[dl] \arrow[ddl,bend left=25]\\
&30 \arrow[d,dashed]&\\
&T&
\end{tikzcd}
```

```tikz fig-cocone
\begin{tikzcd}
\mathcal C_{D/} \arrow[r] \arrow[d] \arrow[dr,phantom,"\lrcorner",very near start] & \mathcal F_{D/}\arrow[d,"\operatorname{ev}_1"]\\
\mathcal C\arrow[r,"\Delta"']&\mathcal F
\end{tikzcd}
```

```tikz fig-ring
\begin{tikzcd}[column sep=3.5em,row sep=2.8em]
{k[t]} \arrow[r,"t\mapsto x^2"] \arrow[d,"t\mapsto y^3"'] & {k[x]} \arrow[d,dashed,"x\mapsto a"]\\
{k[y]} \arrow[r,dashed,"y\mapsto b"'] & R
\end{tikzcd}
```

```tikz fig-1
\begin{tikzcd}[column sep=2.8em, row sep=2.4em]
D(i) \arrow[rr, "D(\alpha)"] \arrow[dr, "\eta_i"'] \arrow[ddr, bend right=22, "u_i"'] & & D(j) \arrow[dl, "\eta_j"] \arrow[ddl, bend left=22, "u_j"] \\
& L \arrow[d, dashed, "h" description] & \\
& T &
\end{tikzcd}
```

```tikz fig-2 zh
\begin{tikzpicture}[scale=1.0, >=stealth]
% Left: input diagram
\fill[black] (-3.5,0) circle (1.8pt) node[left=3pt] {$*$};
\fill[black] (-2.1,0) circle (1.8pt) node[right=3pt] {$*$};
\draw[->, thick, teal!65!black] (-3.35,0.12) to[bend left=28] node[above, font=\scriptsize] {$\operatorname{id}$} (-2.25,0.12);
\draw[->, thick, red!62!black] (-3.35,-0.12) to[bend right=28] node[below, font=\scriptsize] {$\operatorname{id}$} (-2.25,-0.12);
\node[font=\scriptsize] at (-2.8,-0.88) {$\text{图表}$};
% Middle: Set colimit
\draw[->, densely dashed] (-1.55,0.32) -- (-0.55,0.62) node[midway, above, sloped, font=\scriptsize] {$\mathsf{Set}$};
\fill[black] (-0.1,0.68) circle (2.0pt) node[right=4pt, font=\small] {$*$};
% Right: Anima colimit
\draw[->, densely dashed] (-1.55,-0.25) -- (-0.55,-0.45) node[midway, below, sloped, font=\scriptsize] {$\mathsf{An}$};
\fill[teal!8] (0.55,-0.45) circle (0.62cm);
\draw[->, thick, teal!65!black] (-0.07,-0.45) arc (180:4:0.62cm);
\draw[->, thick, red!62!black] (-0.07,-0.45) arc (-180:-4:0.62cm);
\fill[black] (-0.07,-0.45) circle (1.8pt);
\fill[black] (1.17,-0.45) circle (1.8pt);
\node[font=\small] at (0.55,-0.45) {$S^1$};
\end{tikzpicture}
```

```tikz fig-2 en
\begin{tikzpicture}[scale=1.0, >=stealth]
% Left: input diagram
\fill[black] (-3.5,0) circle (1.8pt) node[left=3pt] {$*$};
\fill[black] (-2.1,0) circle (1.8pt) node[right=3pt] {$*$};
\draw[->, thick, teal!65!black] (-3.35,0.12) to[bend left=28] node[above, font=\scriptsize] {$\operatorname{id}$} (-2.25,0.12);
\draw[->, thick, red!62!black] (-3.35,-0.12) to[bend right=28] node[below, font=\scriptsize] {$\operatorname{id}$} (-2.25,-0.12);
\node[font=\scriptsize] at (-2.8,-0.88) {$\text{Diagram}$};
% Middle: Set colimit
\draw[->, densely dashed] (-1.55,0.32) -- (-0.55,0.62) node[midway, above, sloped, font=\scriptsize] {$\mathsf{Set}$};
\fill[black] (-0.1,0.68) circle (2.0pt) node[right=4pt, font=\small] {$*$};
% Right: Anima colimit
\draw[->, densely dashed] (-1.55,-0.25) -- (-0.55,-0.45) node[midway, below, sloped, font=\scriptsize] {$\mathsf{An}$};
\fill[teal!8] (0.55,-0.45) circle (0.62cm);
\draw[->, thick, teal!65!black] (-0.07,-0.45) arc (180:4:0.62cm);
\draw[->, thick, red!62!black] (-0.07,-0.45) arc (-180:-4:0.62cm);
\fill[black] (-0.07,-0.45) circle (1.8pt);
\fill[black] (1.17,-0.45) circle (1.8pt);
\node[font=\small] at (0.55,-0.45) {$S^1$};
\end{tikzpicture}
```

```tikz fig-triangle
\begin{tikzcd}[column sep=1.5em,row sep=2.4em]
D(i) \arrow[rr,"D(\alpha)"] \arrow[dr,"u_i"'] && D(j) \arrow[dl,"u_j"] \\
& T &
\end{tikzcd}
```

```tikz fig-el
\begin{tikzcd}[column sep=1.8em,row sep=2.4em]
\operatorname{El}(D) \arrow[rr,dashed,"{(\pi,v)}"] \arrow[dr,"\pi"'] && I\times T \arrow[dl,"\operatorname{pr}_1"] \\
& I &
\end{tikzcd}
```

```tikz fig-schemes
\begin{tikzcd}[column sep=3.4em,row sep=2.7em]
C \arrow[r,"x"] \arrow[d,"y"'] \arrow[dr,phantom,"\lrcorner",very near start] & \mathbb A^1_x \arrow[d,"x^2"] &[.3em]
\mathbb G_m \arrow[r,"{x=t}"] \arrow[d,"{y=t^{-1}}"'] & \mathbb A^1_x \arrow[d,"{[x:1]}"] \\
\mathbb A^1_y \arrow[r,"y^3"'] & \mathbb A^1_t &
\mathbb A^1_y \arrow[r,"{[1:y]}"'] & \mathbb P^1 \arrow[ul,phantom,"\ulcorner",very near start]
\end{tikzcd}
```

```tikz fig-prepend
\begin{tikzcd}[column sep=3em]
\operatorname{id}_K & P \arrow[l] \arrow[r] & \operatorname{const}_{(i,\operatorname{id}_i)}
\end{tikzcd}
```

```tikz fig-string
\begin{tikzcd}[column sep=3.7em, row sep=2.0em]
\sigma \arrow[r,dashed,"\theta"] \arrow[d,mapsto,"q"'] & \sigma\theta \arrow[d,mapsto,"q"] \\
{[m]} \arrow[r,"\theta^{\mathrm{op}}"'] & {[n]}
\end{tikzcd}
```
