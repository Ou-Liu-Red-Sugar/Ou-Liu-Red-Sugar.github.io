+++
order = 41
catalog_order = 104
related = ["diagram", "join-and-cone", "product", "pullback-category", "equalizer", "colimit", "terminal-object"]
glossary = ["I:limit"]
keywords = ["逆极限", "inverse limit", "极限锥", "limit cone", "环绕数", "winding number", "lim¹", "lim^1"]

[[references]]
author = "Rune Haugseng"
title = "Yet another introduction to ∞-categories"
url = "https://runegha.folk.ntnu.no/naivecat_web.pdf"
lang = "en"
locators = [{page = 89, locator = "Definition 5.1.1"}, {page = 90, locator = "Proposition 5.1.5"}, {page = 91, locator = "Definition 5.2.1"}]

[[references]]
author = "Jacob Lurie"
title = "Higher Topos Theory"
url = "https://www.math.ias.edu/~lurie/papers/HTT.pdf"
lang = "en"
locators = [{page = 314, locator = "Proposition 4.4.2.6"}]

[[references]]
author = "Animarium"
title = "Stable Homotopy Theory and Higher Algebra"
url = "https://animarium.org/stable-homotopy-higher-algebra/section/adjunctions/filtered-and-sifted-categories/index.html"
lang = "en"
locators = [{locator = "Theorem 22.6.3"}]

[[references]]
author = "The Stacks Project Authors"
title = "The Stacks Project"
url = "https://stacks.math.columbia.edu/tag/07KV"
lang = "en"
locators = [{locator = "Lemmas 15.89.1 and 15.89.2"}]
+++

# 极限

把同一个整数分别除以 $4$ 和 $6$，得到的两个余数有什么关系？例如，$9$ 给出余数对 $(1,3)$。换成 $(1,2)$ 就找不到这样的整数了，因为两个余数都应当和原来的整数有相同的奇偶性。

把奇偶性相同的余数对称为相容的余数对，记它们组成的集合为 $L$。如果两个余数随参数 $t\in T$ 变化，相容性就可以用下面的交换方块来表示。

![从 T 经 a 和 b 分别取模四、模六的余数，再模二得到相同的映射。](#fig-parity)
*从 $T$ 出发的两条复合给出同一映射 $T\to\mathbb Z/2$。连同 $a,b$，这三个映射组成以 $T$ 为顶点的锥。*

给出这样的锥，就给出了映射 $t\mapsto (a(t),b(t))$。反过来，给定映射 $T\to L$，分别取两个坐标就能恢复这个锥。对每个集合 $T$ 都有这样的对应，所以 $L$ 连同它的投影就是图表 $\mathbb Z/4\to\mathbb Z/2\leftarrow\mathbb Z/6$ 的**极限**。

在一般范畴中，要使这样的方块交换，还得指定两条复合之间的同伦。图表中若有可复合的态射，还要指明这些同伦怎样与复合相容。把锥写成自然变换，就能一并记下这些数据。

## 定义

设 $I$ 是小范畴，$D\colon I\to\mathcal C$ 是[[diagram|图表]]。记 $\mathcal F=\operatorname{Fun}(I,\mathcal C)$。对角函子 $\Delta\colon\mathcal C\to\mathcal F$ 把 $T$ 送到常值图表 $\Delta T$。从 $\Delta T$ 到 $D$ 的自然变换称为以 $T$ 为顶点的**锥**。记这些锥组成的生象为

$$
\operatorname{Cone}(T,D)=\operatorname{Map}_{\mathcal F}(\Delta T,D).
$$

给定锥 $\pi\colon\Delta L\to D$。若对每个 $T\in\mathcal C$，下列映射都是等价，就称 $(L,\pi)$ 为 $D$ 的**极限**，记作 $L=\lim_I D$。

$$
\begin{aligned}
\operatorname{Map}_{\mathcal C}(T,L)&\longrightarrow\operatorname{Cone}(T,D),\\
h&\longmapsto\pi\circ\Delta h.
\end{aligned}
$$

![从 T 到 D(i) 和 D(j) 的态射经虚线 h 分解，与 D(u) 相容。](#fig-1)
*图中只画出一条态射 $u\colon i\to j$。给定锥 $f$ 后，$h$ 连同锥之间的同伦 $\pi\circ\Delta h\simeq f$ 的所有选择组成可缩生象。*

## 等价刻画

让顶点 $T$ 也随锥变化。[[overcategory|俯范畴]] $\mathcal F_{/D}$ 的对象是终点为 $D$ 的自然变换。用 $s$ 取自然变换的起点。要求起点为常值图表 $\Delta T$，就得到下图中的[[join-and-cone|锥范畴]] $\mathcal C_{/D}$。

![沿对角函子拉回取起点的函子，左上角为锥范畴。](#fig-cones)
*左边的函子取锥的顶点。把顶点添入指标范畴，锥也可写成 $D$ 在 $\{-\infty\}\star I$ 上的延拓。*

锥 $(L,\pi)$ 是极限锥当且仅当它是 $\mathcal C_{/D}$ 的[[terminal-object|终对象]]。事实上，定义中的映射在锥 $f$ 处的纤维正是

$$
\operatorname{Map}_{\mathcal C_{/D}}\big((T,f),(L,\pi)\big).
$$

要求每个这样的纤维都可缩，恰好就是终对象的条件。

## 例子

**经典范畴.** 映射生象是静止的，因而相容性化为等式，锥的分解也就只要求存在且唯一。回到开头的余数对。奇偶性相同，是否就能由同一个整数给出？考虑映射

$$
\begin{aligned}
\mathbb Z/12&\longrightarrow L,\\
x&\longmapsto(x\bmod 4,x\bmod 6).
\end{aligned}
$$

若两个整数给出相同的余数对，它们的差就是 $4$ 和 $6$ 的公倍数，因而是 $12$ 的倍数。所以上式是单射。另一方面，每个模 $4$ 的余数都能配上三个同奇偶性的模 $6$ 的余数，故 $L$ 恰有 $12$ 个元素。这就证明了满射性。在交换环或 Abel 群中，逐坐标运算也给出同一个[[pullback-category|拉回]]。

$$
\mathbb Z/4\times_{\mathbb Z/2}\mathbb Z/6\cong\mathbb Z/12.
$$

**圆周上的环路.** 在生象范畴 $\mathsf{An}$ 中，取图表 $*\to S^1\leftarrow *$，两条映射都选出基点 $1$。要给出拉回中的一点，还需指定什么？

![圆周基点沿自身的拉回是环路空间，方块中的同伦在每一点给出一条环路。](#fig-loops)
*单点到单点的两个映射都是唯一的。剩下的选择是从 $1$ 回到 $1$ 的路径，因此拉回是环路空间。*

要计算这个[[loop-space|环路空间]]，沿万有覆叠 $t\mapsto e^{2\pi it}$ 把环路提升到 $\mathbb R$，指定起点为 $0$。终点是整数，称为环路的**环绕数**。

![螺旋线投影到圆周。基点 1 上方标出整数 0、1、2。](#fig-2)
*沿正向绕圆周一圈，提升的终点就增加 $1$。*

固定终点 $n$ 后，每条提升都能沿直线插值收缩到路径 $t\mapsto nt$。因此每个环绕数对应的环路所成的生象都可缩，从而

$$
*\times_{S^1}*\simeq\Omega_1 S^1\simeq\mathbb Z.
$$

若在经典同伦范畴 $\mathrm h\mathsf{An}$ 中取拉回，两条复合的同伦类相等就够了。每个 $T$ 都只有一个这样的锥，拉回便是单点。

## 性质

**伴随与极限.** 若 $\mathcal C$ 有所有以 $I$ 为指标的极限，定义中的自然等价就给出伴随 $\Delta\dashv\lim_I$。对偶地，若所有这类余极限都存在，则 $\operatorname{colim}_I\dashv\Delta$。

一般地，右伴随保持极限。设 $L\dashv R$，其中 $R\colon\mathcal C\to\mathcal D$。对 $T\in\mathcal D$，从 $L(T)$ 到 $D$ 的锥组成的生象，正是各个 $\operatorname{Map}_{\mathcal C}(L(T),D(i))$ 的极限。因此，对 $\mathcal C$ 中已有极限的图表 $D$，两次使用伴随就得到

$$
\begin{aligned}
&\operatorname{Map}_{\mathcal D}(T,R(\lim_I D))\\
&\quad\simeq\operatorname{Map}_{\mathcal C}(L(T),\lim_I D)\\
&\quad\simeq\lim_{i\in I}\operatorname{Map}_{\mathcal C}(L(T),D(i))\\
&\quad\simeq\lim_{i\in I}\operatorname{Map}_{\mathcal D}(T,R(D(i))).
\end{aligned}
$$

所以把 $R$ 作用在原来的极限锥上，得到的就是 $R\circ D$ 的极限锥。

**积与拉回.** 空图表的极限是终对象，离散图表的极限是积，形如 $X\to Z\leftarrow Y$ 的图表的极限是拉回。有所有小积和拉回的范畴就有所有小极限。

设 $\mathcal C$ 有所有小积和拉回。若 $I$ 和 $\mathcal C$ 都是经典范畴，可以用两个积和一个等化子来构造极限。记

$$
P=\prod_{i\in I}D(i),\qquad Q=\prod_{u\colon i\to j}D(j).
$$

对每条 $u$，有两个从 $P$ 到 $D(j)$ 的态射要比较。由积的泛性质，它们给出一对平行态射

$$
s,t\colon P\rightrightarrows Q,\qquad
s_u=D(u)\operatorname{pr}_i,\quad t_u=\operatorname{pr}_j.
$$

从 $T$ 到 $P$ 的态射与 $s,t$ 复合后相等，恰好表示它的各个分量组成以 $T$ 为顶点的锥。因此 $s,t$ 的等化子就是 $D$ 的极限。在一般范畴中，这种逐条比较还没有给出同伦之间的相容关系。

**滤过余极限.** 在 $\mathsf{An}$ 中，有限极限与[[filtered-colimit|滤过余极限]]交换。满足 AB5 条件的 Abel 范畴也有这条性质，例如模范畴。若把有限积换成可数积，结论就可能失效。

例如在集合中令 $S_m=\{0,\ldots,m\}$，各项之间取包含映射。比较映射为

$$
\operatorname{colim}_m S_m^{\mathbb N}
\longrightarrow
(\operatorname{colim}_m S_m)^{\mathbb N}=\mathbb N^{\mathbb N}.
$$

左边的每个序列都取值于某个 $S_m$。所以像恰好由有界序列组成。右边还包含序列 $(0,1,2,\ldots)$。把序列逐次截短，也能看出这里的可数积是有限积沿忘掉末项的映射所取的逆极限。

## 关联

**概形的纤维积.** 设 $X,Y$ 都是 $S$ 上的概形。把拉回的泛性质写成点函子在测试概形 $T$ 上的取值，就得到

$$
h_{X\times_S Y}(T)\cong h_X(T)\times_{h_S(T)}h_Y(T),
\qquad h_X(T)=\operatorname{Hom}(T,X).
$$

当 $X,Y,S$ 都是仿射概形时，取谱把交换环的推出变成概形的拉回。

![R 到 A 和 B 的两个环同态诱导谱的态射，左上角为张量积的谱。](#fig-affine)
*给出一对在 $\operatorname{Spec}R$ 上相容的 $T$ 值点，就唯一确定了左上角的一个 $T$ 值点。*

**下降.** 设 $U\to X$ 是覆盖，且 $U$ 在 $X$ 上的各重纤维积都存在。对集合层 $F$，$U$ 上的截面能唯一地下降到 $X$，当且仅当沿两个投影拉回后得到的截面相等。

![从 X 限制到 U 得到两个拉回映射的等化子。](#fig-descent)
*$F(X)$ 是这两个拉回映射的等化子。*

对生象值层 $F$，还要在各重交上指定相容的同伦。沿 [[cech-nerve|Čech 脉]]对 $F$ 取值，所得余单纯图表的极限是 $F(X)$。

$$
F(X)\simeq\lim_{[n]\in\mathbb{\Delta}}F(U^{\times_X(n+1)}).
$$

## 补充

### 逆极限为什么未必保持逐项满射？

固定素数 $p$。给定一列相容的余数 $c_n\in\mathbb Z/p^n\mathbb Z$，每一项都能选到整数代表。能否用同一个整数代表所有项？

![上下两行分别为模 p 的 n 加一次幂和 n 次幂的短正合列，竖直箭头为包含、恒等与约化。](#fig-tower)
*右列的相容性只要求 $\rho_n(c_{n+1})=c_n$。中间一列的过渡映射是恒等映射，所以相容的整数代表必须逐项相等。*

**没有共同代表的一列余数.** 对 $n\ge 1$，取

$$
\tilde c_n=\sum_{k=1}^n p^{k!},\qquad
c_n=\tilde c_n\bmod p^n.
$$

相邻两项的差 $\tilde c_n-\tilde c_{n+1}=-p^{(n+1)!}$ 属于 $p^n\mathbb Z$，故余数相容，给出了 $p$ 进整数 $c\in\mathbb Z_p=\lim_n\mathbb Z/p^n\mathbb Z$。它的 $p$ 进制展开在第 $k!$ 位取 $1$，其余各位都取 $0$，这里从第 $0$ 位开始计数。

非负整数的高位最终全是 $0$。负整数 $-m$ 在 $p^n>m$ 时可用 $p^n-m$ 代表。每当 $n$ 增加 $1$，就在高位多出一位 $p-1$，因为

$$
p^{n+1}-m=(p-1)p^n+(p^n-m).
$$

而 $c$ 有无穷多个 $0$ 和无穷多个 $1$，所以 $c$ 不在 $\mathbb Z\to\mathbb Z_p$ 的像中。

**相容性与连接同态.** 余数已经相容，但任意选出的整数代表未必相容。怎样判断能否调整这些代表，使它们逐项相等？

我们可以用相邻两项的差来检验相容性。一般地，对 Abel 群的逆系统 $r_n\colon A_{n+1}\to A_n$，记 $P_A=\prod_{n\ge 1}A_n$，定义

$$
\begin{aligned}
\theta_A\colon P_A&\longrightarrow P_A,\\
(a_n)&\longmapsto (a_n-r_n(a_{n+1})).
\end{aligned}
$$

核由相容的序列组成。对这样的可数逆系统，余核计算逆极限的一阶右导出函子。

$$
\lim_n A_n\cong\ker\theta_A,\qquad
\lim\nolimits_n^1 A_n\cong\operatorname{coker}\theta_A.
$$

现在给定逐项短正合的逆系统 $0\to A_n\to B_n\to C_n\to 0$。Abel 群的积保持正合，所以可以对下图应用蛇引理。

![两行是积的短正合列，三条竖箭头是相应的移位差。](#fig-snake)
*把 $c\in\ker\theta_C$ 提升到 $b\in P_B$。右方块交换，故 $\theta_B(b)$ 在 $P_C$ 中的像为零，可以把它看作 $P_A$ 的元素。*

把 $b$ 换成另一个提升 $b+a$，差就多出 $\theta_A(a)$。因此 $\delta(c)=[\theta_B(b)]$ 与提升的选择无关。这个类为零时，恰好能调整 $b$ 使它相容。这就解释了下列正合列中连接同态 $\delta$ 的作用。

$$
\begin{aligned}
0\to\lim A_n\to\lim B_n\to\lim C_n&\\
\xrightarrow{\ \delta\ }\lim\nolimits^1 A_n\to\lim\nolimits^1 B_n
\to\lim\nolimits^1 C_n\to 0.&
\end{aligned}
$$

回到模 $p^n$ 约化的例子。左列的逆极限是 $\bigcap_{n\ge 1}p^n\mathbb Z=0$。中间一列中，对任意整数序列 $(d_n)$，取 $b_1=0$，递推 $b_{n+1}=b_n-d_n$ 就解出了 $\theta_B(b)=d$。因此 $\lim^1_n\mathbb Z=0$，上式化为

$$
0\to\mathbb Z\to\mathbb Z_p
\xrightarrow{\ \delta\ }\lim\nolimits_n^1(p^n\mathbb Z)\to 0.
$$

开头那列余数没有共同的整数代表。取上面选定的 $\tilde c_n$，便得到一个非零的类

$$
\delta(c)=[(-p^{2!},-p^{3!},\ldots)]\ne 0.
$$

# limit

What can we say about the two remainders when we divide the same integer by $4$ and by $6$? For instance, $9$ gives the pair $(1,3)$. No integer gives $(1,2)$, since both remainders must have the same parity as the original integer.

Call a pair of residues compatible if they have the same parity, and let $L$ be the set of compatible pairs. When the residues vary with a parameter $t\in T$, compatibility means that the following square commutes.

![The two maps from T to the residue classes modulo four and six agree after reduction modulo two.](#fig-parity)
*The two composites give a single map $T\to\mathbb Z/2$. Together with $a$ and $b$, it forms a cone with vertex $T$.*

Such a cone gives a map $t\mapsto (a(t),b(t))$ into $L$. Conversely, taking the two coordinates of a map $T\to L$ recovers the cone. This correspondence holds for every set $T$, so $L$ with its projections is a **limit** of the diagram $\mathbb Z/4\to\mathbb Z/2\leftarrow\mathbb Z/6$.

In a general category a commutative square comes with a homotopy between the two composites. For a diagram with composable arrows, we must also specify how the homotopies fit together under composition. Describing a cone as a natural transformation incorporates all these data.

## Definition

Let $I$ be a small category and $D\colon I\to\mathcal C$ a [[diagram|diagram]]. The diagonal functor $\Delta\colon\mathcal C\to\mathcal F=\operatorname{Fun}(I,\mathcal C)$ sends $T$ to the constant diagram $\Delta T$. A **cone** on $D$ with vertex $T$ is a natural transformation from $\Delta T$ to $D$. Write

$$
\operatorname{Cone}(T,D)=\operatorname{Map}_{\mathcal F}(\Delta T,D).
$$

A cone $\pi\colon\Delta L\to D$ exhibits $L$ as a **limit** of $D$, written $L=\lim_I D$, if the following map is an equivalence for every $T\in\mathcal C$.

$$
\begin{aligned}
\operatorname{Map}_{\mathcal C}(T,L)&\longrightarrow\operatorname{Cone}(T,D),\\
h&\longmapsto\pi\circ\Delta h.
\end{aligned}
$$

![The arrows from T to D(i) and D(j) factor through the dashed arrow h compatibly with D(u).](#fig-1)
*The figure shows just one arrow $u\colon i\to j$. For a given cone $f$, the choices of $h$ together with a homotopy of cones $\pi\circ\Delta h\simeq f$ form a contractible anima.*

## Equivalent characterizations

Now let the vertex vary. Objects of the [[overcategory|overcategory]] $\mathcal F_{/D}$ are natural transformations into $D$. Let $s$ take a transformation to its starting diagram. Requiring that diagram to be a constant diagram $\Delta T$ gives the [[join-and-cone|category of cones]] $\mathcal C_{/D}$ by the pullback below.

![Pulling the functor that takes the starting diagram back along the diagonal gives the category of cones.](#fig-cones)
*The functor on the left takes a cone to its vertex. Adjoining that vertex to the indexing category identifies cones with extensions of $D$ to $\{-\infty\}\star I$.*

A cone $(L,\pi)$ is a limit cone if and only if it is [[terminal-object|terminal]] in $\mathcal C_{/D}$. Indeed, the fiber of the map in the definition over a cone $f$ is

$$
\operatorname{Map}_{\mathcal C_{/D}}\big((T,f),(L,\pi)\big).
$$

Contractibility of all these fibers is precisely the condition for terminality.

## Examples

**Ordinary categories.** Mapping animae are static, so compatibility reduces to equalities and each cone must factor uniquely through the limit cone. For the residues above, does matching parity suffice for the pair to come from one integer? Consider the map

$$
\begin{aligned}
\mathbb Z/12&\longrightarrow L,\\
x&\longmapsto(x\bmod 4,x\bmod 6).
\end{aligned}
$$

Two integers giving the same pair differ by a multiple of both $4$ and $6$, hence by a multiple of $12$. Thus the map is injective. Each residue modulo $4$ has three possible partners of the same parity modulo $6$, so $L$ has exactly $12$ elements. The map is therefore surjective as well. With coordinatewise operations this gives the same [[pullback-category|pullback]] in commutative rings or abelian groups.

$$
\mathbb Z/4\times_{\mathbb Z/2}\mathbb Z/6\cong\mathbb Z/12.
$$

**Loops in a circle.** In $\mathsf{An}$, consider the diagram $*\to S^1\leftarrow *$ in which both maps pick out the basepoint $1$. What else must we specify to give a point of the pullback?

![Pulling the basepoint back along itself gives the loop space. The homotopy gives a loop at each point.](#fig-loops)
*Both maps from a point to a point are unique. What remains to be chosen is a path from $1$ back to $1$, so the pullback is the loop space.*

To compute this [[loop-space|loop space]], lift each loop to $\mathbb R$ along the universal cover $t\mapsto e^{2\pi it}$, starting at $0$. The endpoint is an integer called the **winding number** of the loop.

![A helix projects to a circle. The lifts 0, 1 and 2 lie over the basepoint 1.](#fig-2)
*Each additional turn in the positive direction increases the endpoint of the lift by $1$.*

For a fixed endpoint $n$, linear interpolation contracts the space of lifts to the path $t\mapsto nt$. Thus the loops of each winding number form a contractible anima, giving

$$
*\times_{S^1}*\simeq\Omega_1 S^1\simeq\mathbb Z.
$$

In the ordinary homotopy category $\mathrm h\mathsf{An}$ we only ask that the composites agree as homotopy classes. Every $T$ admits exactly one such cone, so the pullback is a point.

## Properties

**Adjunctions and limits.** If $\mathcal C$ admits all $I$-indexed limits, the natural equivalence in the definition gives the adjunction $\Delta\dashv\lim_I$. Dually, when all such colimits exist, $\operatorname{colim}_I\dashv\Delta$.

More generally, right adjoints preserve limits. Let $L\dashv R$ with $R\colon\mathcal C\to\mathcal D$. For $T\in\mathcal D$, the anima of cones from $L(T)$ to $D$ is the limit of the mapping animae $\operatorname{Map}_{\mathcal C}(L(T),D(i))$. When $D$ has a limit in $\mathcal C$, applying the adjunction twice gives

$$
\begin{aligned}
&\operatorname{Map}_{\mathcal D}(T,R(\lim_I D))\\
&\quad\simeq\operatorname{Map}_{\mathcal C}(L(T),\lim_I D)\\
&\quad\simeq\lim_{i\in I}\operatorname{Map}_{\mathcal C}(L(T),D(i))\\
&\quad\simeq\lim_{i\in I}\operatorname{Map}_{\mathcal D}(T,R(D(i))).
\end{aligned}
$$

This is the universal property of $R(\lim_I D)$ with the cone obtained by applying $R$.

**Products and pullbacks.** The limits of the empty diagram, a discrete diagram and a diagram $X\to Z\leftarrow Y$ are a terminal object, a product and a pullback, respectively. A category with all small products and pullbacks has all small limits.

Suppose $\mathcal C$ has all small products and pullbacks. If $I$ and $\mathcal C$ are ordinary categories, we can construct the limit using two products and an equalizer. Put

$$
P=\prod_{i\in I}D(i),\qquad Q=\prod_{u\colon i\to j}D(j).
$$

For each $u$ there are two maps from $P$ to $D(j)$ to compare. Assembling the two families gives

$$
s,t\colon P\rightrightarrows Q,\qquad
s_u=D(u)\operatorname{pr}_i,\quad t_u=\operatorname{pr}_j.
$$

A map $T\to P$ equalizes $s$ and $t$ precisely when its components form a cone with vertex $T$. Thus the equalizer of $s$ and $t$ is a limit of $D$. In a general category these comparisons alone do not supply the coherences among the homotopies.

**Filtered colimits.** In $\mathsf{An}$ finite limits commute with [[filtered-colimit|filtered colimits]]. The same holds in abelian categories satisfying AB5, such as module categories. Replacing a finite product by a countable one can break this commutation.

For instance, take the sets $S_m=\{0,\ldots,m\}$ with the inclusion maps. The comparison map is

$$
\operatorname{colim}_m S_m^{\mathbb N}
\longrightarrow
(\operatorname{colim}_m S_m)^{\mathbb N}=\mathbb N^{\mathbb N}.
$$

On the left, the entries of any given sequence all lie in a single $S_m$, so they share an upper bound $m$. The right side also contains $(0,1,2,\ldots)$. Taking successive finite prefixes exhibits the countable product as the inverse limit of the finite products under the maps that forget the last entry.

## Connections

**Fiber products of schemes.** For schemes $X,Y$ over $S$, the universal property of a pullback gives the following description of the functor of points at a test scheme $T$.

$$
h_{X\times_S Y}(T)\cong h_X(T)\times_{h_S(T)}h_Y(T),
\qquad h_X(T)=\operatorname{Hom}(T,X).
$$

For affine $X,Y,S$, taking spectra turns a pushout of commutative rings into a pullback of schemes.

![The maps from R to A and B induce a pullback of spectra, with the spectrum of the tensor product at the upper left.](#fig-affine)
*A pair of $T$-points agreeing over $\operatorname{Spec}R$ specifies a unique $T$-point of the scheme at the upper left.*

**Descent.** Let $U\to X$ be a cover for which all iterated fiber products over $X$ exist. For a sheaf of sets $F$, a section on $U$ descends uniquely to $X$ if and only if its two pullbacks agree.

![Restriction from X to U exhibits the equalizer of the two pullback maps.](#fig-descent)
*$F(X)$ is the equalizer of the two pullback maps.*

For an anima-valued sheaf we also need coherent homotopies on all higher overlaps. Evaluating on the [[cech-nerve|Čech nerve]] gives a cosimplicial diagram with limit

$$
F(X)\simeq\lim_{[n]\in\mathbb{\Delta}}F(U^{\times_X(n+1)}).
$$

## Supplements

### Why can a levelwise surjection fail to induce a surjection on inverse limits?

Fix a prime $p$. Given compatible residues $c_n\in\mathbb Z/p^n\mathbb Z$, we can lift each one to an integer. Can we lift all of them to the same integer?

![Two successive short exact sequences for reduction modulo powers of p, with inclusion, identity and reduction as vertical maps.](#fig-tower)
*Compatibility on the right asks only that $\rho_n(c_{n+1})=c_n$. The transition maps in the middle tower are identities, so a compatible family of integer lifts must be constant.*

**Residues with no common representative.** For $n\ge 1$, put

$$
\tilde c_n=\sum_{k=1}^n p^{k!},\qquad
c_n=\tilde c_n\bmod p^n.
$$

The difference $\tilde c_n-\tilde c_{n+1}=-p^{(n+1)!}$ belongs to $p^n\mathbb Z$. Thus the residues are compatible and define a $p$-adic integer $c\in\mathbb Z_p=\lim_n\mathbb Z/p^n\mathbb Z$. Its digits, numbered from $0$, are $1$ in positions $k!$ and $0$ elsewhere.

The digits of a nonnegative integer are eventually zero. For a negative integer $-m$, use the representative $p^n-m$ once $p^n>m$. Each increase of $n$ adds a leading digit $p-1$, since

$$
p^{n+1}-m=(p-1)p^n+(p^n-m).
$$

Since $c$ has infinitely many zeros and infinitely many ones, it lies outside the image of $\mathbb Z\to\mathbb Z_p$.

**Compatibility and the connecting homomorphism.** The residues are compatible, but arbitrary integer lifts need not be. Can we adjust the lifts so that they all agree?

The differences between successive lifts test their compatibility. For a general tower of abelian groups $r_n\colon A_{n+1}\to A_n$, write $P_A=\prod_{n\ge 1}A_n$ and define

$$
\begin{aligned}
\theta_A\colon P_A&\longrightarrow P_A,\\
(a_n)&\longmapsto (a_n-r_n(a_{n+1})).
\end{aligned}
$$

The kernel consists of compatible sequences. For such a countable tower the cokernel computes the first right derived functor of inverse limit.

$$
\lim_n A_n\cong\ker\theta_A,\qquad
\lim\nolimits_n^1 A_n\cong\operatorname{coker}\theta_A.
$$

Now take a levelwise short exact sequence of towers $0\to A_n\to B_n\to C_n\to 0$. Products of abelian groups are exact, so we can apply the snake lemma to the following diagram.

![Two exact rows of products, with the three difference maps as vertical arrows.](#fig-snake)
*Lift $c\in\ker\theta_C$ to $b\in P_B$. The right square shows that $\theta_B(b)$ maps to zero in $P_C$, so we can view it as an element of $P_A$.*

Changing the lift from $b$ to $b+a$ changes the difference by $\theta_A(a)$. The class $\delta(c)=[\theta_B(b)]$ is therefore independent of the lift. It vanishes precisely when we can adjust $b$ to make it compatible. This gives the connecting homomorphism $\delta$ in the exact sequence

$$
\begin{aligned}
0\to\lim A_n\to\lim B_n\to\lim C_n&\\
\xrightarrow{\ \delta\ }\lim\nolimits^1 A_n\to\lim\nolimits^1 B_n
\to\lim\nolimits^1 C_n\to 0.&
\end{aligned}
$$

Return to reduction modulo $p^n$. The left tower has limit $\bigcap_{n\ge 1}p^n\mathbb Z=0$. In the middle tower, for any integer sequence $(d_n)$, setting $b_1=0$ and $b_{n+1}=b_n-d_n$ solves $\theta_B(b)=d$. Hence $\lim^1_n\mathbb Z=0$, and the sequence reduces to

$$
0\to\mathbb Z\to\mathbb Z_p
\xrightarrow{\ \delta\ }\lim\nolimits_n^1(p^n\mathbb Z)\to 0.
$$

The residues we constructed have no common integer representative. Our chosen lifts $\tilde c_n$ give the nonzero class

$$
\delta(c)=[(-p^{2!},-p^{3!},\ldots)]\ne 0.
$$

# 图源 / Figure sources

```tikz fig-parity
\begin{tikzcd}
T \arrow[r,"a"] \arrow[d,"b"'] & \mathbb Z/4 \arrow[d,"\bmod\,2"]\\
\mathbb Z/6 \arrow[r,"\bmod\,2"'] & \mathbb Z/2
\end{tikzcd}
```

```tikz fig-cones
\begin{tikzcd}
\mathcal C_{/D} \arrow[r] \arrow[d] \arrow[dr,phantom,"\lrcorner",near start] & \mathcal F_{/D} \arrow[d,"s"]\\
\mathcal C \arrow[r,"\Delta"'] & \mathcal F
\end{tikzcd}
```

```tikz fig-loops
\begin{tikzcd}
\Omega_1 S^1 \arrow[r] \arrow[d] \arrow[dr,phantom,"\simeq"] & {*} \arrow[d,"1"]\\
{*} \arrow[r,"1"'] & S^1
\end{tikzcd}
```

```tikz fig-affine
\begin{tikzcd}
\operatorname{Spec}(A\otimes_R B) \arrow[d,"\operatorname{pr}_2"'] \arrow[r,"\operatorname{pr}_1"] \arrow[dr,phantom,"\lrcorner",near start] & \operatorname{Spec}A \arrow[d]\\
\operatorname{Spec}B \arrow[r] & \operatorname{Spec}R
\end{tikzcd}
```

```tikz fig-tower
\begin{tikzcd}[column sep=1.2em]
0\arrow[r]&p^{n+1}\mathbb Z\arrow[r,hook]\arrow[d,hook] & \mathbb Z\arrow[r,two heads]\arrow[d,"\mathrm{id}"] & \mathbb Z/p^{n+1}\mathbb Z\arrow[r]\arrow[d,"\rho_n"]&0\\
0\arrow[r]&p^n\mathbb Z\arrow[r,hook] & \mathbb Z\arrow[r,two heads] & \mathbb Z/p^n\mathbb Z\arrow[r]&0
\end{tikzcd}
```

```tikz fig-descent
\begin{tikzcd}[column sep=2.8em]
F(X)\arrow[r]&F(U)\arrow[r,shift left=3pt,"\operatorname{pr}_1^*"]\arrow[r,shift right=3pt,"\operatorname{pr}_2^*"']&F(U\times_X U)
\end{tikzcd}
```

```tikz fig-snake
\begin{tikzcd}[column sep=1.7em]
0\arrow[r]&P_A\arrow[r]\arrow[d,"\theta_A"'] & P_B\arrow[r]\arrow[d,"\theta_B"] & P_C\arrow[r]\arrow[d,"\theta_C"]&0\\
0\arrow[r]&P_A\arrow[r] & P_B\arrow[r] & P_C\arrow[r]&0
\end{tikzcd}
```

```tikz fig-1
\begin{tikzcd}[column sep=2.7em, row sep=2.4em]
& T \arrow[d, dashed, "h" description] \arrow[ddl, bend right=22, "f_i"'] \arrow[ddr, bend left=22, "f_j"] & \\
& \lim_I D \arrow[dl, "\pi_i"'] \arrow[dr, "\pi_j"] & \\
D(i) \arrow[rr, "D(u)"'] & & D(j)
\end{tikzcd}
```

```tikz fig-2 zh
\begin{tikzpicture}[x=1cm,y=1cm,line cap=round,line join=round,
  every node/.style={font=\small},
  arr/.style={-{Stealth[length=4.5pt]},line width=0.7pt}]
  \filldraw[fill=teal!8,draw=teal!65!black,line width=0.8pt] (0,0) ellipse (1.55cm and 0.38cm);
  \node[teal!65!black] at (-1.95,0) {$S^1$};
  \fill[red!62!black] (1.55,0) circle (1.8pt) node[right=3pt] {$1 \in S^1$};
  \draw[dashed,red!62!black,line width=0.6pt] (1.55,0.06) -- (1.55,2.70);
  \draw[teal!65!black,line width=0.85pt,smooth,samples=130,domain=-1.2:13.8]
    plot ({1.55*cos(\x r)}, {0.90 + 0.119366*\x + 0.26*sin(\x r)});
  \fill[red!62!black] (1.55,0.90) circle (1.8pt) node[right=4pt] {$n=0$};
  \fill[red!62!black] (1.55,1.65) circle (1.8pt) node[right=4pt] {$n=1$};
  \fill[red!62!black] (1.55,2.40) circle (1.8pt) node[right=4pt] {$n=2$};
  \draw[arr] (-1.95,2.20) -- node[left] {\text{覆叠}} (-1.95,0.45);
\end{tikzpicture}
```

```tikz fig-2 en
\begin{tikzpicture}[x=1cm,y=1cm,line cap=round,line join=round,
  every node/.style={font=\small},
  arr/.style={-{Stealth[length=4.5pt]},line width=0.7pt}]
  \filldraw[fill=teal!8,draw=teal!65!black,line width=0.8pt] (0,0) ellipse (1.55cm and 0.38cm);
  \node[teal!65!black] at (-1.95,0) {$S^1$};
  \fill[red!62!black] (1.55,0) circle (1.8pt) node[right=3pt] {$1 \in S^1$};
  \draw[dashed,red!62!black,line width=0.6pt] (1.55,0.06) -- (1.55,2.70);
  \draw[teal!65!black,line width=0.85pt,smooth,samples=130,domain=-1.2:13.8]
    plot ({1.55*cos(\x r)}, {0.90 + 0.119366*\x + 0.26*sin(\x r)});
  \fill[red!62!black] (1.55,0.90) circle (1.8pt) node[right=4pt] {$n=0$};
  \fill[red!62!black] (1.55,1.65) circle (1.8pt) node[right=4pt] {$n=1$};
  \fill[red!62!black] (1.55,2.40) circle (1.8pt) node[right=4pt] {$n=2$};
  \draw[arr] (-1.95,2.20) -- node[left] {\text{cover}} (-1.95,0.45);
\end{tikzpicture}
```
