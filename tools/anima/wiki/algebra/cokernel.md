+++
order = 11
catalog_order = 368
related = ["kernel", "coequalizer", "exact-sequence", "cofiber"]
tags = ["GGVL", "GDTF"]

[[references]]
author = "The Stacks Project Authors"
title = "The abelian category of sheaves of modules"
url = "https://stacks.math.columbia.edu/tag/01AF"
lang = "en"
locators = [{ locator = "§17.3 (Tag 01AF)" }]
+++

# 余核

给定整数 $y$，方程 $4a+6b=y$ 什么时候有整数解？左边总是偶数。反过来，由于 $4(-1)+6=2$，只要把 $(-1,1)$ 乘以适当的整数，就能得到任意偶数作为左边的值。因此只需看 $y$ 除以 $2$ 的余数。余数为零，方程就有整数解。

把左边看成同态 $f\colon\mathbb Z^2\to\mathbb Z$，偶数就组成它的像。把像中的元素都看作零，得到的商群 $\mathbb Z/2\mathbb Z$ 就是 $f$ 的**余核**。

为什么要取这个商？只要同态 $h\colon\mathbb Z\to P$ 把偶数都送到零，它在奇数上就只能取一个值，因为任意两个奇数之差是偶数。于是 $h(y)$ 只依赖于 $y$ 的剩余类。换言之，$h$ 唯一地经由商映射分解。

把偶数都送到零，可以写成 $h\circ f=0$。在有零对象的范畴中，从 $h\circ f$ 到零态射可能有多条路径。给定其中一条 $H$，怎样把 $h$ 连同这条零同伦一起分解？

## 定义

设 $\mathcal C$ 是有[[zero-object|零对象]] $0$ 的范畴，$f\colon M\to N$ 是其中的态射。若下图是[[pushout|推出]]方块，就称 $Q$ 连同态射 $q$ 及方块给出的零同伦 $\eta\colon q\circ f\simeq0$ 为 $f$ 的**余核**，记作 $\operatorname{coker}f$。

![将从 M 到零对象的态射沿 f 推出，得到从 N 到 Q 的 q。](#fig-1)
*经零对象的复合是零态射。方块给出从 $q\circ f$ 到这个复合的路径 $\eta$。*

在同伦论中，这个推出称为 $f$ 的[[cofiber|余纤维]]。

## 等价刻画

对任意对象 $P$，从 $0$ 到 $P$ 的态射组成可缩生象。因此推出的泛性质等价于要求下列映射对每个 $P$ 都是等价。
$$
\begin{aligned}
\operatorname{Map}(Q,P)&\longrightarrow
\operatorname{Map}(N,P)\times_{\operatorname{Map}(M,P)}\{0\},\\
u&\longmapsto(u\circ q,u\eta).
\end{aligned}
$$
右边的一点由 $h\colon N\to P$ 和零同伦 $H\colon h\circ f\simeq0$ 组成。给定 $u\colon Q\to P$ 和同伦 $a\colon u\circ q\simeq h$，从 $u\circ q\circ f$ 到零就有两条路径。一条是 $u\eta$，另一条先走 $af$，再走 $H$。还需给出这两条路径之间保持端点不动的同伦。这样得到的分解组成可缩生象。

## 例子

**经典范畴.** 这时映射生象是静止的，给定 $H$ 就是要求 $h\circ f=0$。相容条件简化为等式 $\tilde h\circ q=h$，而可缩性意味着满足这个等式的 $\tilde h$ 唯一存在。

![从 M 到 N 的平行箭头是 f 和零态射。从 N 到 P 的 h 经 q 唯一分解。](#fig-2)
*虚线标出所求的态射，它满足 $\tilde h\circ q=h$。*

若 $u\circ q=v\circ q$，则 $u,v$ 是同一态射的两种分解，故 $u=v$。因此 $q$ 是满态射。只要有零态射，即使经典范畴没有零对象，也可以用这种唯一分解来定义余核。

**模.** 对 $R$-模同态 $f\colon M\to N$，取商映射
$$
q\colon N\twoheadrightarrow N/\operatorname{im}f,\qquad y\longmapsto[y].
$$
给定 $R$-模同态 $h\colon N\to P$。若 $h\circ f=0$，则 $y-y'\in\operatorname{im} f$ 蕴含 $h(y)=h(y')$，故 $\tilde h([y])=h(y)$ 给出良定义的同态。每个类都有代表元，所以这样的 $\tilde h$ 只有一个。这就证明了 $q$ 是余核。和开头一样，方程 $f(x)=y$ 有解当且仅当 $q(y)=0$。

**无挠交换群.** 在交换群中，乘 $2$ 的同态 $\mathbb Z\xrightarrow{2}\mathbb Z$ 也有余核 $\mathbb Z/2\mathbb Z$。这个商群有非零挠元，若只考虑无挠交换群，就不能再用它作余核。

再看唯一分解中的 $h$。若 $P$ 无挠，$2h(1)=h(2)=0$ 就推出 $h(1)=0$，因而 $h=0$。于是这个范畴中的余核是 $\mathbb Z\to0$。同样，两个同态若在偶数上相等，它们的差就为零。因此乘 $2$ 在这里是满态射，尽管它并非满射。

**模层.** 设 $f\colon\mathcal M\to\mathcal N$ 是概形 $X$ 上的 $\mathcal O_X$-模层态射。逐开集取商得到预层 $\mathcal Q$。取它的[[sheafification|层化]]才得到模层的余核。
$$
\mathcal Q(U)=\mathcal N(U)/\operatorname{im}(f_U),\qquad
\operatorname{coker} f=\mathcal Q^\#.
$$
层化不改变茎，所以 $(\operatorname{coker} f)_x\cong\operatorname{coker}(f_x)$。

例如，取域 $k$，令 $A=k[x,y]$，$X=\mathbb A^2_k\setminus\{0\}$。考虑映射
$$
\mathcal O_X^2\to\mathcal O_X,\qquad (a,b)\longmapsto ax+by.
$$
在 $D(x)$ 和 $D(y)$ 上，$1$ 分别有原像 $(1/x,0)$ 和 $(0,1/y)$。这两片覆盖 $X$，所以余核层为零。

可是，这两片上的正则函数要拼成整体截面，就得在交集上给出同一个有理函数。约分后，它的分母既整除 $x$ 的某次幂，又整除 $y$ 的某次幂，只能是常数。因此
$$
\Gamma(X,\mathcal O_X)=A_x\cap A_y=A,\qquad
\mathcal Q(X)=A/(x,y)=k.
$$
在 $\mathcal Q$ 中，$1$ 的类局部为零，却在整体上非零。

## 性质

**余等化子.** 对任意 $h\colon N\to P$，$h\circ0$ 就是零态射。所以给出 $h\circ f$ 的零同伦相当于给出同伦 $h\circ f\simeq h\circ0$。由上面的等价刻画，余核是 $f$ 与零态射的[[coequalizer|余等化子]]。

**左伴随保持余核.** 在有零对象的范畴之间，左伴随函子保持始对象，因而把零对象送到零对象。它又保持推出，所以保持余核。

**纯量扩张.** 例如，对交换环 $R$ 上的自由表现 $R^{(I)}\xrightarrow{T}R^{(J)}\to M\to0$，与 $R$-模 $L$ 作张量积得到
$$
M\otimes_R L\cong\operatorname{coker}(T\otimes\operatorname{id}_L).
$$
当 $L$ 是交换 $R$-代数时，这就给出了[[extension-of-scalars|纯量扩张]]后的自由表现。例如，在每个测试环 $R$ 上取乘 $2$ 的余核。沿任意环同态 $R\to S$ 都有
$$
(R/2R)\otimes_R S\xrightarrow{\sim} S/2S,\qquad [r]\otimes s\longmapsto[rs].
$$
这里 $rs$ 用的是 $R$ 在 $S$ 上的作用。因此这些逐点余核给出 $\operatorname{Spec}\mathbb Z$ 上的[[quasi-coherent-module|拟凝聚模]]。

**正合性.** 在 [[abelian-category|Abel 范畴]]中，每个满态射都是自身的[[kernel|核]]的余核。任意态射 $f$ 都给出[[exact-sequence|正合列]]
$$
0\to\ker f\to M\xrightarrow{f}N\xrightarrow{q}Q\to0.
$$
特别地，$f$ 是满态射当且仅当 $Q=0$。固定 $P$，在 Abel 范畴中，余核的唯一分解性质也可以写成下列正合列
$$
0\to\operatorname{Hom}(Q,P)\xrightarrow{q^*}\operatorname{Hom}(N,P)
\xrightarrow{f^*}\operatorname{Hom}(M,P).
$$

**左正合函子.** 取整体截面未必保持余核，去掉原点的平面就是一例。另一个例子是固定 $\operatorname{Hom}$ 的第一个变元。令 $F=\operatorname{Hom}_{\mathbb Z}(\mathbb Z/2,-)$。
$$
\bigl(\mathbb Z\xrightarrow{2}\mathbb Z\twoheadrightarrow\mathbb Z/2\bigr)
\ \xmapsto{F}\ (0\to0\to\mathbb Z/2).
$$
右边第一个映射的余核是零，最后一项却非零。相应长正合列的连接同态把它同构地映到 $\operatorname{Ext}^1_{\mathbb Z}(\mathbb Z/2,\mathbb Z)$，因为这个群也等于 $\mathbb Z/2$，乘 $2$ 为零。

取有限群 $G$ 的不变量也有类似现象。设域 $k$ 的特征整除 $|G|$，令 $G$ 在 $k[G]$ 上作左正则作用，在 $k$ 上作平凡作用。增广映射 $k[G]\to k$ 把每个 $g$ 送到 $1$，因而是满射。不变元都是 $\sum_{g\in G}g$ 的倍数，这个和的像却是 $|G|\cdot1=0$。于是取不变量后，增广映射变成了到 $k$ 的零映射，不再是满射。

## 关联

**逐项取余核与拟同构.** 记 $\mathbb Z[n]$ 为只在 $-n$ 次有一项 $\mathbb Z$ 的上链复形。令 $E$ 在 $-1,0$ 次为 $\mathbb Z\xrightarrow{1}\mathbb Z$，其余各项为零。包含 $\iota\colon\mathbb Z[0]\to E$ 在零次是恒等映射。对下图每行的第一个映射逐项取余核，得到最右边一列。

![左边两条竖箭头都是拟同构，右边从 Z[1] 到零复形的箭头却不是。](#fig-3)
*$p$ 是投影。由于 $E$ 的上同调为零，左边两条竖箭头都是拟同构。红色箭头却把 $-1$ 次上同调 $\mathbb Z$ 映到零。*

**导出范畴中的余核.** 在[[derived-category|导出范畴]]中，拟同构成为等价，所以上图中的 $\iota$ 和 $\mathbb Z[0]\to0$ 有等价的余核。对后者，定义中的推出是 $\mathbb Z[0]$ 的纬悬 $\mathbb Z[1]$。于是两者的余核都是 $\mathbb Z[1]$。此时的典范态射 $0\to\mathbb Z[1]$ 不是满态射，因为与它复合不能区分 $\mathbb Z[1]$ 上的恒等态射和零态射。

对一般的复形态射 $f\colon M\to N$，把推出方块再向右延长，就得到连接态射。

![左方块推出得到余纤维，右方块沿从 N 到零的态射作推出，下边是从余纤维到 M[1] 的连接态射。](#fig-4)
*两个推出方块拼起来，外框也是推出方块。因此右下角是 $0\sqcup_M0\simeq M[1]$。*

在导出范畴中，可以用 $f$ 的映射锥表示这个余纤维。当 $M,N$ 是集中在零次的模时，映射锥在 $-1,0$ 次就是 $M\xrightarrow f N$。于是
$$
H^{-1}(\operatorname{cofib} f)\cong\ker f,\qquad
H^0(\operatorname{cofib} f)\cong\operatorname{coker} f.
$$
右边的核与余核都在模的经典范畴中取。

# cokernel

For which integers $y$ does $4a+6b=y$ have an integer solution? The left side is always even. Conversely, since $4(-1)+6=2$, integer multiples of $(-1,1)$ give every even value. Thus the equation has a solution precisely when the remainder of $y$ modulo $2$ is zero.

View the left side as a homomorphism $f\colon\mathbb Z^2\to\mathbb Z$. Its image is the subgroup of even integers. The quotient by this subgroup, $\mathbb Z/2\mathbb Z$, is the **cokernel** of $f$.

Why take this quotient? Any homomorphism $h\colon\mathbb Z\to P$ that vanishes on even integers takes the same value on all odd integers, since their differences are even. Thus $h(y)$ depends only on the residue class of $y$, so $h$ factors uniquely through the quotient map.

Vanishing on the even integers means $h\circ f=0$. In a category with a zero object, there may be several paths from $h\circ f$ to zero. Given one such path $H$, how can we factor $h$ together with this nullhomotopy?

## Definition

Let $\mathcal C$ be a category with a [[zero-object|zero object]] $0$ and $f\colon M\to N$ a morphism. If the following square is a [[pushout|pushout]], the object $Q$ together with $q$ and the nullhomotopy $\eta\colon q\circ f\simeq0$ supplied by the square is a **cokernel** of $f$, denoted by $\operatorname{coker}f$.

![Pushing the map from M to the zero object out along f gives q from N to Q.](#fig-1)
*The composite through the zero object is zero. The square supplies a path $\eta$ from $q\circ f$ to this composite.*

In homotopy theory this pushout is called the [[cofiber|cofiber]] of $f$.

## Equivalent characterizations

For every object $P$, the anima of maps from $0$ to $P$ is contractible. Thus the universal property of the pushout amounts to requiring the following map to be an equivalence for every $P$.
$$
\begin{aligned}
\operatorname{Map}(Q,P)&\longrightarrow
\operatorname{Map}(N,P)\times_{\operatorname{Map}(M,P)}\{0\},\\
u&\longmapsto(u\circ q,u\eta).
\end{aligned}
$$
A point on the right consists of $h\colon N\to P$ and a nullhomotopy $H\colon h\circ f\simeq0$. Given $u\colon Q\to P$ and a homotopy $a\colon u\circ q\simeq h$, we have two paths from $u\circ q\circ f$ to zero. One is $u\eta$, and the other follows $af$ and then $H$. A factorization also specifies a homotopy between these paths relative to their endpoints. The anima of factorizations is contractible.

## Examples

**Ordinary categories.** Here the mapping anima are discrete, so specifying $H$ amounts to requiring $h\circ f=0$. Compatibility reduces to the equality $\tilde h\circ q=h$, and contractibility gives exactly one such $\tilde h$.

![The parallel arrows from M to N are f and zero. The map h from N to P factors uniquely through q.](#fig-2)
*The dashed arrow is the required morphism, characterized by $\tilde h\circ q=h$.*

If $u\circ q=v\circ q$, uniqueness of the factorization gives $u=v$. Thus $q$ is an epimorphism. The same factorization property defines cokernels in ordinary categories with zero morphisms even in the absence of a zero object.

**Modules.** For a map of $R$-modules $f\colon M\to N$, take the quotient map
$$
q\colon N\twoheadrightarrow N/\operatorname{im}f,\qquad y\longmapsto[y].
$$
Let $h\colon N\to P$ be an $R$-module map. If $h\circ f=0$, then $y-y'\in\operatorname{im} f$ implies $h(y)=h(y')$. Hence $\tilde h([y])=h(y)$ defines a homomorphism. Every class has a representative, so this is the only possible $\tilde h$. Thus $q$ is a cokernel. As in the opening example, $f(x)=y$ has a solution precisely when $q(y)=0$.

**Torsion-free abelian groups.** In abelian groups, multiplication by $2$ on $\mathbb Z$ also has cokernel $\mathbb Z/2\mathbb Z$. This group has nonzero torsion, so it is no longer available in the full subcategory of torsion-free abelian groups.

Return to the map $h$ in the factorization above. For torsion-free $P$, the equality $2h(1)=h(2)=0$ forces $h(1)=0$, so $h=0$. The cokernel in this category is therefore $\mathbb Z\to0$. If two maps agree on the even integers, their difference must vanish by the same argument. Thus multiplication by $2$ is an epimorphism here, although it is not surjective.

**Sheaves of modules.** Let $f\colon\mathcal M\to\mathcal N$ be a map of $\mathcal O_X$-modules on a scheme $X$. Taking quotients on open sets gives a presheaf $\mathcal Q$. Its [[sheafification|sheafification]] is the cokernel in sheaves of modules.
$$
\mathcal Q(U)=\mathcal N(U)/\operatorname{im}(f_U),\qquad
\operatorname{coker} f=\mathcal Q^\#.
$$
Sheafification preserves stalks, so $(\operatorname{coker} f)_x\cong\operatorname{coker}(f_x)$.

For example, let $k$ be a field, $A=k[x,y]$ and $X=\mathbb A^2_k\setminus\{0\}$. Consider
$$
\mathcal O_X^2\to\mathcal O_X,\qquad (a,b)\longmapsto ax+by.
$$
On $D(x)$ and $D(y)$ the section $1$ lifts to $(1/x,0)$ and $(0,1/y)$, respectively. These opens cover $X$, so the cokernel sheaf vanishes.

To glue to a global section, regular functions on the two opens must agree as rational functions on their intersection. The reduced denominator divides both a power of $x$ and a power of $y$, so it must be a unit. Thus
$$
\Gamma(X,\mathcal O_X)=A_x\cap A_y=A,\qquad
\mathcal Q(X)=A/(x,y)=k.
$$
In $\mathcal Q$ the class of $1$ is locally zero but globally nonzero.

## Properties

**Coequalizer.** For any $h\colon N\to P$, the composite $h\circ0$ is zero. A nullhomotopy of $h\circ f$ thus amounts to a homotopy $h\circ f\simeq h\circ0$. By the mapping property above, the cokernel is a [[coequalizer|coequalizer]] of $f$ and zero.

**Preservation by left adjoints.** A left adjoint between categories with zero objects preserves initial objects, so it takes a zero object to a zero object. It also preserves pushouts and hence cokernels.

**Extension of scalars.** For example, tensoring a free presentation $R^{(I)}\xrightarrow{T}R^{(J)}\to M\to0$ over a commutative ring $R$ with an $R$-module $L$ gives
$$
M\otimes_R L\cong\operatorname{coker}(T\otimes\operatorname{id}_L).
$$
For a commutative $R$-algebra $L$, this is a free presentation after [[extension-of-scalars|extension of scalars]]. For example, take the cokernel of multiplication by $2$ at each test ring $R$. For every ring map $R\to S$ we have
$$
(R/2R)\otimes_R S\xrightarrow{\sim} S/2S,\qquad [r]\otimes s\longmapsto[rs].
$$
Here $rs$ uses the action of $R$ on $S$. Thus these pointwise cokernels form a [[quasi-coherent-module|quasi-coherent module]] on $\operatorname{Spec}\mathbb Z$.

**Exactness.** In an [[abelian-category|abelian category]], every epimorphism is a cokernel of its own [[kernel|kernel]]. Any morphism $f$ gives an [[exact-sequence|exact sequence]]
$$
0\to\ker f\to M\xrightarrow{f}N\xrightarrow{q}Q\to0.
$$
In particular, $f$ is an epimorphism if and only if $Q=0$. For fixed $P$, the universal property of the cokernel in an abelian category gives the exact sequence
$$
0\to\operatorname{Hom}(Q,P)\xrightarrow{q^*}\operatorname{Hom}(N,P)
\xrightarrow{f^*}\operatorname{Hom}(M,P).
$$

**Left exact functors.** Global sections need not preserve cokernels, as the punctured plane shows. For another example, fix the first argument of $\operatorname{Hom}$ and put $F=\operatorname{Hom}_{\mathbb Z}(\mathbb Z/2,-)$.
$$
\bigl(\mathbb Z\xrightarrow{2}\mathbb Z\twoheadrightarrow\mathbb Z/2\bigr)
\ \xmapsto{F}\ (0\to0\to\mathbb Z/2).
$$
On the right, the first map has zero cokernel but the last term is nonzero. The connecting map in the long exact sequence identifies that term with $\operatorname{Ext}^1_{\mathbb Z}(\mathbb Z/2,\mathbb Z)$, which is also $\mathbb Z/2$ and hence killed by $2$.

The invariants of a finite group $G$ give a similar example. Suppose the characteristic of a field $k$ divides $|G|$. Let $G$ act on $k[G]$ by the left regular action and trivially on $k$. The augmentation $k[G]\to k$ is surjective since it sends every $g$ to $1$. Every invariant is a multiple of $\sum_{g\in G}g$, which maps to $|G|\cdot1=0$. Taking invariants thus gives the zero map to $k$, which is no longer surjective.

## Connections

**Termwise cokernels and quasi-isomorphisms.** Write $\mathbb Z[n]$ for $\mathbb Z$ placed in cochain degree $-n$. Let $E$ be $\mathbb Z\xrightarrow{1}\mathbb Z$ in degrees $-1,0$ and zero elsewhere. The inclusion $\iota\colon\mathbb Z[0]\to E$ is the identity in degree zero. Taking the termwise cokernel of the first map in each row gives the rightmost column.

![The two left vertical maps are quasi-isomorphisms. The induced map from Z[1] to zero is not.](#fig-3)
*Here $p$ is the projection. Since $E$ is acyclic, the first two vertical arrows are quasi-isomorphisms. The red arrow sends $\mathbb Z$ to zero on $H^{-1}$.*

**Cokernels in the derived category.** Quasi-isomorphisms become equivalences in the [[derived-category|derived category]], so $\iota$ and $\mathbb Z[0]\to0$ in the diagram have equivalent cokernels. For the latter, the defining pushout is the suspension of $\mathbb Z[0]$, namely $\mathbb Z[1]$. Thus both cokernels are $\mathbb Z[1]$. The canonical map $0\to\mathbb Z[1]$ is not an epimorphism, since precomposing with it identifies the identity and zero maps of $\mathbb Z[1]$.

For a general map of complexes $f\colon M\to N$, extending the pushout square to the right gives a connecting morphism.

![The first pushout gives the cofiber. The bottom arrow of the second pushout is the connecting map to M[1].](#fig-4)
*Pasting the two pushout squares gives an outer pushout square. Its lower right corner is therefore $0\sqcup_M0\simeq M[1]$.*

In the derived category the mapping cone of $f$ represents this cofiber. When $M,N$ are modules in degree zero, the mapping cone is $M\xrightarrow f N$ in degrees $-1,0$. Thus
$$
H^{-1}(\operatorname{cofib} f)\cong\ker f,\qquad
H^0(\operatorname{cofib} f)\cong\operatorname{coker} f.
$$
The kernel and cokernel on the right are taken in the ordinary category of modules.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[row sep=2.2em,column sep=3.4em]
M \arrow[r,"f"] \arrow[d,"0"'] & N \arrow[d,"q"] \\
0 \arrow[r,"0"'] & Q \arrow[ul,phantom,very near start,"\ulcorner"]
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[row sep=2.6em,column sep=3.5em]
M \arrow[r, shift left=0.8ex, "f"] \arrow[r, shift right=0.8ex, "0"']
  & N \arrow[r, "q"] \arrow[dr, "{h\; (h \circ f = 0)}"']
  & Q \arrow[d, dashed,draw=teal!65!black,text=teal!65!black, "{\exists!\,\tilde{h}}"] \\
  & & P
\end{tikzcd}
```

```tikz fig-3
\begin{tikzcd}[column sep=2.75em,row sep=2.4em]
\mathbb Z[0] \arrow[r,hook,"\iota"] \arrow[d,"\mathrm{id}"'] & E \arrow[r,two heads,"p"] \arrow[d,"\sim"] & \mathbb Z[1] \arrow[d,draw=red!70!black,"0"] \\
\mathbb Z[0] \arrow[r,"0"'] & 0 \arrow[r,two heads] & 0
\end{tikzcd}
```

```tikz fig-4
\begin{tikzcd}[row sep=2.5em,column sep=3.4em]
M \arrow[r,"f"] \arrow[d,"0"'] & N \arrow[d,"j"'] \arrow[r,"0"] & 0 \arrow[d,"0"] \\
0 \arrow[r,"0"'] & \operatorname{cofib}(f) \arrow[ul, phantom, "\ulcorner", very near start] \arrow[r,"\partial"'] & M[1]\arrow[ul,phantom,"\ulcorner",very near start]
\end{tikzcd}
```
