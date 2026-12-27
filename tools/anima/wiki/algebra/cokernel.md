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

模同态 $f\colon M\to N$ 的**余核**是商模 $N/\operatorname{im}f$。给定 $y\in N$，怎样用这个商模判断方程 $f(x)=y$ 是否有解？

例如，考虑同态
$$
f\colon\mathbb Z^2\longrightarrow\mathbb Z,\qquad
(a,b)\longmapsto 4a+6b.
$$
两个系数都是偶数，而 $f(-t,t)=2t$，所以 $f$ 的像恰好是 $2\mathbb Z$。余核就是 $\mathbb Z/2\mathbb Z$。记商映射为 $q$，则
$$
q(y)=[y],\qquad \ker q=2\mathbb Z.
$$

因此 $4a+6b=y$ 有整数解当且仅当 $q(y)=0$。

商映射 $q$ 把所有偶数都送到零。若另有同态 $h\colon\mathbb Z\to P$ 也把偶数送到零，它还能区分两个奇数吗？任意两个奇数之差都是偶数，所以 $h$ 在奇数上也只取一个值。这样一来，两个剩余类的像就都确定了。

![从整数群到 P 的同态 h 经商映射 q 分解，虚线表示从商群到 P 的同态。](#fig-parity)
*令 $\tilde h([0])=0$，$\tilde h([1])=h(1)$，便得到唯一满足 $\tilde h\circ q=h$ 的同态。*

在这个例子中，$h$ 把所有偶数送到零，恰好是说 $h\circ f=0$。在有零对象的范畴中，给定态射 $f\colon M\to N$ 和 $h\colon N\to P$，复合 $h\circ f$ 与零态射都是映射生象 $\operatorname{Map}(M,P)$ 中的点。若这两点之间有路径，就说 $h\circ f$ 零同伦。

这样的路径可能不止一条。用余核的泛性质分解 $h$ 时，我们先指定一条零同伦 $H\colon h\circ f\simeq0$，再要求分解与 $H$ 相容。

## 定义

设 $\mathcal C$ 是有[[zero-object|零对象]] $0$ 的范畴，$f\colon M\to N$ 是其中的态射。若下图是[[pushout|推出]]方块，就称 $Q$ 连同态射 $q$ 及方块给出的零同伦 $\eta\colon q\circ f\simeq0$ 为 $f$ 的**余核**，记作 $\operatorname{coker}f$。

![将从 M 到零对象的态射沿 f 推出，得到从 N 到 Q 的态射 q。](#fig-1)
*从 $M$ 经 $0$ 到 $Q$ 的复合是零态射。方块给出从 $q\circ f$ 到这个零态射的路径 $\eta$。*

在同伦论中，这个推出称为 $f$ 的[[cofiber|余纤维]]。

## 等价刻画

对任意对象 $P$，映射生象 $\operatorname{Map}(0,P)$ 都可缩。因此上图是推出方块，当且仅当下列映射对每个 $P$ 都是等价。
$$
\begin{aligned}
\operatorname{Map}(Q,P)&\longrightarrow
\operatorname{Map}(N,P)\times_{\operatorname{Map}(M,P)}\{0\},\\
u&\longmapsto(u\circ q,u\eta).
\end{aligned}
$$
这里 $\{0\}\to\operatorname{Map}(M,P)$ 选出零态射 $M\to0\to P$。右边的一点由态射 $h\colon N\to P$ 和零同伦 $H\colon h\circ f\simeq0$ 组成。

怎样使 $h$ 经 $q$ 的分解与 $H$ 相容？若取态射 $u\colon Q\to P$ 和同伦 $a\colon u\circ q\simeq h$，在 $\operatorname{Map}(M,P)$ 中便有两条从 $uqf$ 到 $0$ 的路径。一条是把 $a$ 与 $f$ 复合，再接上 $H$。另一条是把 $u$ 与推出方块中的 $\eta$ 复合。

![上方先沿 af 从 uqf 到 hf，再沿 H 到零。下方沿 uη 直接到零。双箭头表示两条路径之间固定端点的同伦。](#fig-paths)
*要使分解与 $H$ 相容，还须给出图中双箭头所示的同伦。它连接上、下两条路径，并保持两个端点不动。*

固定 $(h,H)$ 后，所有这样的分解（包括 $u$、$a$ 和图中的同伦）组成可缩生象，因为这正是上述等价在 $(h,H)$ 处的纤维。

## 例子

**经典范畴.** 这时映射生象都是静止的。路径 $H$ 存在当且仅当 $h\circ f=0$，一旦存在便是唯一的。可缩的静止生象恰有一个元素，所以每个满足 $h\circ f=0$ 的 $h$ 都能唯一地经 $q$ 分解。

![从 M 到 N 的平行箭头是 f 和零态射。从 N 到 P 的 h 经 q 唯一分解。](#fig-2)
*虚线表示唯一满足 $\tilde h\circ q=h$ 的态射 $\tilde h\colon Q\to P$。*

若 $u\circ q=v\circ q$，则 $u,v$ 给出同一态射的两种分解，故 $u=v$。因此 $q$ 是满态射。在有零态射的经典范畴中，即使没有零对象，也可以用 $q\circ f=0$ 和上述唯一分解性质来定义余核。

**模.** 对 $R$-模同态 $f\colon M\to N$，取商映射
$$
q\colon N\twoheadrightarrow N/\operatorname{im}f,\qquad y\longmapsto[y].
$$
设 $h\colon N\to P$ 是满足 $h\circ f=0$ 的 $R$-模同态。为什么可以用 $\tilde h([y])=h(y)$ 来定义 $\tilde h$？若 $[y]=[y']$，就有 $y-y'\in\operatorname{im}f$，因而 $h(y)=h(y')$。所以这个定义与代表元的选取无关。每个类都有代表元，故满足 $\tilde h\circ q=h$ 的同态也只有这一个。这就证明了 $q$ 是 $f$ 的余核。和开头一样，方程 $f(x)=y$ 有解当且仅当 $q(y)=0$。

**无挠交换群.** 回到开头的例子。若 $h\colon\mathbb Z\to P$ 把偶数送到零，而 $P$ 是无挠交换群，$h$ 还能把奇数送到非零元吗？由
$$
2h(1)=h(2)=0
$$
可知 $h(1)=0$，所以 $h=0$。因此在无挠交换群组成的满子范畴中，$f$ 的余核是 $\mathbb Z\to0$。原来的商群 $\mathbb Z/2\mathbb Z$ 有非零挠元，不属于这个范畴。此时 $1$ 在余核中的像也为零，但 $4a+6b=1$ 仍然没有整数解。

乘以 $2$ 的同态 $\mathbb Z\to\mathbb Z$ 的像也是 $2\mathbb Z$。若两个从 $\mathbb Z$ 到无挠交换群的同态在偶数上相等，对它们的差应用上面的论证，就知道它们处处相等。因此乘以 $2$ 在这个范畴中是满态射，尽管它并非满射。

**模层.** 设 $f\colon\mathcal M\to\mathcal N$ 是概形 $X$ 上的 $\mathcal O_X$-模层态射。在各个开集上分别取商，得到的预层 $\mathcal Q$ 未必是层。它的[[sheafification|层化]]才是模层范畴中的余核。
$$
\mathcal Q(U)=\mathcal N(U)/\operatorname{im}(f_U),\qquad
\operatorname{coker} f=\mathcal Q^\#.
$$
层化不改变茎，所以 $(\operatorname{coker} f)_x\cong\operatorname{coker}(f_x)$。

例如，设 $k$ 是域，$A=k[x,y]$。在挖去原点的仿射平面 $X=\mathbb A^2_k\setminus\{0\}$ 上考虑态射
$$
f\colon\mathcal O_X^2\to\mathcal O_X,\qquad (a,b)\longmapsto ax+by.
$$
在 $D(x)$ 和 $D(y)$ 上，截面 $1$ 分别有原像 $(1/x,0)$ 和 $(0,1/y)$。将这两个原像分别乘以相应开集上的正则函数，就得到该函数的原像。这两个开集覆盖 $X$，所以余核层为零。

不过，这两个原像在交集上并不相等。能不能另找一组解，使 $ax+by=1$ 在整个 $X$ 上成立？

在 $D(x)$ 和 $D(y)$ 上，正则函数分别属于 $A_x$ 和 $A_y$。要粘成整体截面，它们就得在交集上给出同一个有理函数。约分后，分母既整除 $x$ 的某次幂，又整除 $y$ 的某次幂，只能是常数。因此在 $k(x,y)$ 中有
$$
\Gamma(X,\mathcal O_X)=A_x\cap A_y=A.
$$
原点虽不在 $X$ 中，但整体截面 $a,b$ 都是多项式，截面 $1$ 就是常数多项式 $1$。若有整体解，$ax+by=1$ 就是 $A$ 中的多项式恒等式。代入 $x=y=0$ 便得到 $0=1$，矛盾。

![前两列把整体截面分别限制到两个主开集上。右列是余核之间的映射，把 k 中的非零类 [1] 送到零。](#fig-presheaf)
*每行最右项都是本行第一个同态的余核。上行的 $[1]\in A/(x,y)\cong k$ 非零，限制到 $D(x)$ 和 $D(y)$ 上却都为零。*

这样，$\mathcal Q(X)$ 中的 $[1]$ 和 $[0]$ 就是同一族局部截面的两种粘合。因此商预层 $\mathcal Q$ 不是层。先取整体截面再取余核，与先取余核层再取整体截面，得到的结果分别是
$$
\begin{aligned}
\operatorname{coker}(\Gamma(X,f))&=\mathcal Q(X)=A/(x,y)\cong k,\\
\Gamma(X,\operatorname{coker} f)&=0.
\end{aligned}
$$

## 性质

**余等化子.** 记从 $M$ 到 $N$ 的零态射为 $0$。对任意 $h\colon N\to P$，复合 $h\circ0$ 仍是零态射。所以给出 $h\circ f$ 的零同伦相当于给出同伦 $h\circ f\simeq h\circ0$。由上面的等价刻画，余核是 $f$ 与零态射的[[coequalizer|余等化子]]。

**左伴随保持余核.** 在有零对象的范畴之间，左伴随函子保持始对象，因而把零对象送到零对象。它又保持推出，所以保持余核。

**纯量扩张.** 设 $R$ 是交换环，$L$ 是 $R$-模。函子 $-\otimes_R L$ 是 $\operatorname{Hom}_R(L,-)$ 的左伴随。因此，若给定 $M$ 的自由表现
$$
R^{(I)}\xrightarrow{T}R^{(J)}\longrightarrow M\longrightarrow0,
$$
就有 $M\otimes_R L\cong\operatorname{coker}(T\otimes\operatorname{id}_L)$。

当 $L$ 是交换 $R$-代数时，这就给出了[[extension-of-scalars|纯量扩张]]后的自由表现。例如，对 $\operatorname{Spec}\mathbb Z$ 的每个测试环 $R$，取乘以 $2$ 的同态 $R\to R$，它的余核是 $R/2R$。沿环同态 $\varphi\colon R\to S$ 作纯量扩张，得到下图的上行。

![上行把乘二同态及其余核扩张到 S，下行在 S 上对乘二取余核。](#fig-scalar)
*前两列都把 $r\otimes s$ 送到 $\varphi(r)s$。因此右列的比较映射 $\alpha_\varphi$ 也是同构。*

具体地，
$$
\begin{aligned}
\alpha_\varphi\colon (R/2R)\otimes_R S&\xrightarrow{\sim} S/2S,\\
{}[r]\otimes s &\longmapsto[\varphi(r)s].
\end{aligned}
$$
逆映射把 $[s]$ 送到 $[1]\otimes s$。若再沿 $\psi\colon S\to T$ 作纯量扩张，按张量积的结合律将两次扩张与沿复合的一次扩张等同起来，就有
$$
\alpha_{\psi\circ\varphi}=\alpha_\psi\circ(\alpha_\varphi\otimes_S\operatorname{id}_T).
$$
因此这些比较同构与环同态的复合相容，逐点取余核就得到 $\operatorname{Spec}\mathbb Z$ 上的[[quasi-coherent-module|拟凝聚模]]。这里不要求 $S$ 在 $R$ 上平坦。

**正合性.** 在 [[abelian-category|Abel 范畴]]中，每个满态射都是自身的[[kernel|核]]的余核。任给态射 $f\colon M\to N$，记其余核为 $q\colon N\to Q$，就有[[exact-sequence|正合列]]
$$
0\to\ker f\to M\xrightarrow{f}N\xrightarrow{q}Q\to0.
$$
特别地，$f$ 是满态射当且仅当 $Q=0$。固定对象 $P$，余核的唯一分解性质也可以写成下面的正合列
$$
0\to\operatorname{Hom}(Q,P)\xrightarrow{q^*}\operatorname{Hom}(N,P)
\xrightarrow{f^*}\operatorname{Hom}(M,P).
$$

**左正合函子.** 左正合函子保持核，却未必保持余核。例如，在挖去原点的平面上，$\mathcal O_X^2\to\mathcal O_X$ 是满态射。取整体截面后，$1$ 却不在像中。

## 关联

**逐项取余核与拟同构.** 记 $\mathbb Z[n]$ 为只在 $-n$ 次有一项 $\mathbb Z$ 的上链复形。令 $E$ 在 $-1,0$ 次为 $\mathbb Z\xrightarrow{1}\mathbb Z$，其余各项为零。包含映射 $\iota\colon\mathbb Z[0]\to E$ 在零次是恒等映射。对下图每行的第一个态射逐项取余核，得到最右边一列。

![上行包含映射的逐项余核是 Z[1]，下行零映射的逐项余核是零复形。右列红箭头比较这两个逐项余核。](#fig-3)
*上行的投影 $p$ 只保留 $-1$ 次的 $\mathbb Z$，下行的余核为零。由于 $E$ 的上同调全为零，左边两条竖箭头都是拟同构。右边的红箭头却在 $H^{-1}$ 上诱导 $\mathbb Z\to0$。*

**导出范畴中的余核.** 在保留映射生象的[[derived-category|导出范畴]] $D(\mathbb Z)$ 中，拟同构成为等价。于是左边方块中的 $\iota$ 与 $\mathbb Z[0]\to0$ 有等价的余核。对后者，定义中的推出就是 $\mathbb Z[0]$ 的纬悬 $\mathbb Z[1]$。因此这两个态射的余纤维都等价于 $\mathbb Z[1]$。

这里的余核映射 $0\to\mathbb Z[1]$ 不是满态射。$\mathbb Z[1]$ 的恒等态射和零态射在 $H^{-1}$ 上诱导不同的同态，但与 $0\to\mathbb Z[1]$ 复合后都给出零态射。

对一般的复形态射 $f\colon M\to N$，在定义余纤维的推出方块右边再作一次推出，就得到连接态射 $\partial$。

![左边的推出给出余纤维。右边方块的下边是从余纤维到 M[1] 的连接态射。](#fig-4)
*两个推出方块拼起来，外框也是推出方块。因此右下角是 $0\sqcup_M0\simeq M[1]$。*

在导出范畴中，可以用 $f$ 的映射锥表示这个余纤维。当 $M,N$ 是集中在零次的模时，映射锥在 $-1,0$ 次就是 $M\xrightarrow f N$。于是
$$
H^{-1}(\operatorname{cofib} f)\cong\ker f,\qquad
H^0(\operatorname{cofib} f)\cong\operatorname{coker} f.
$$
右边的核与余核都在模的经典范畴中取。回到方程 $f(x)=y$，它有解当且仅当 $y$ 在 $H^0$ 中的类为零。若有解，任意两解之差所成的子模就是 $H^{-1}$。

## 补充

### 固定第一个变元后，Hom 函子为什么未必保持余核？

令 $B=\mathbb Z/2\mathbb Z$，取 $F=\operatorname{Hom}_{\mathbb Z}(B,-)$。对短正合列
$$
0\longrightarrow\mathbb Z\xrightarrow{2}\mathbb Z
\longrightarrow B\longrightarrow0
$$
应用 $F$。因为 $\mathbb Z$ 无挠，$F(\mathbb Z)=0$。又因为 $B$ 的自同态由 $[1]$ 的像决定，$F(B)\cong B$。因此乘以 $2$ 的同态变成 $0\to0$，余核为零。若先取余核再应用 $F$，得到的却是 $F(B)\cong B$。

在相应的长正合列中，$F(B)$ 后面紧接着什么？把上面的短正合列看作 $B$ 的自由分解，用 $\operatorname{Hom}_{\mathbb Z}(-,\mathbb Z)$ 计算，得到
$$
\operatorname{Ext}^1_{\mathbb Z}(B,\mathbb Z)
\cong\operatorname{coker}(\mathbb Z\xrightarrow{2}\mathbb Z)\cong B.
$$
记这个群为 $T$。回到函子 $F=\operatorname{Hom}_{\mathbb Z}(B,-)$，相应的长正合列含有一段
$$
0\longrightarrow F(B)\xrightarrow{\delta}T\xrightarrow{2}T.
$$
由于 $F(B)$ 左边是零群，连接同态 $\delta$ 是单射。又因为 $T\cong B$，乘以 $2$ 在 $T$ 上为零，由正合性可知 $\delta$ 也是满射，因而是同构。

### 取群作用下的不变量能保持满射吗？

设 $G$ 是有限群，$k$ 是域，且 $\operatorname{char} k$ 整除 $|G|$。让 $G$ 在群代数 $k[G]$ 上作左正则作用，在 $k$ 上作平凡作用。增广映射 $\varepsilon\colon k[G]\to k$ 把每个 $g\in G$ 都送到 $1$，因而是满射。

任意两个群元素都能通过左乘互相得到，所以不变元的各个系数都相等。于是
$$
k[G]^G=k\cdot\sum_{g\in G}g,\qquad
\varepsilon\left(\sum_{g\in G}g\right)=|G|\cdot1=0.
$$
取不变量后，$\varepsilon$ 就变成从 $k[G]^G$ 到 $k$ 的零映射，不再是满射。由此也可见，取不变量的函子未必保持余核。

# cokernel

The **cokernel** of a module homomorphism $f\colon M\to N$ is the quotient of $N$ by the image of $f$. How can we tell from this quotient whether $f(x)=y$ has a solution for a given $y\in N$?

Consider the homomorphism
$$
f\colon\mathbb Z^2\longrightarrow\mathbb Z,\qquad
(a,b)\longmapsto 4a+6b.
$$
Both coefficients are even, and $f(-t,t)=2t$. Thus the image of $f$ is exactly $2\mathbb Z$ and the cokernel is $\mathbb Z/2\mathbb Z$. The quotient map $q$ satisfies
$$
q(y)=[y],\qquad \ker q=2\mathbb Z.
$$
Hence $4a+6b=y$ has an integer solution if and only if $q(y)=0$.

The quotient map $q$ sends every even integer to zero. Can another homomorphism $h\colon\mathbb Z\to P$ with this property distinguish two odd integers? Their difference is even, so $h$ takes the same value on all odd integers. This determines the images of both residue classes.

![The homomorphism h from the integers to P factors through reduction modulo two via the dashed map.](#fig-parity)
*Setting $\tilde h([0])=0$ and $\tilde h([1])=h(1)$ gives the unique homomorphism with $\tilde h\circ q=h$.*

In this example, $h$ vanishes on the even integers precisely when $h\circ f=0$. Now let $f\colon M\to N$ and $h\colon N\to P$ be morphisms in a category with a zero object. The composite $h\circ f$ and the zero morphism are points of the mapping anima $\operatorname{Map}(M,P)$. If a path connects them, $h\circ f$ is nullhomotopic.

There may be many such paths. To apply the universal property of the cokernel, we choose a nullhomotopy $H\colon h\circ f\simeq0$ and ask for a factorization of $h$ compatible with $H$.

## Definition

Let $\mathcal C$ be a category with a [[zero-object|zero object]] $0$ and $f\colon M\to N$ a morphism. If the following square is a [[pushout|pushout]], the object $Q$ together with $q$ and the nullhomotopy $\eta\colon q\circ f\simeq0$ supplied by the square is a **cokernel** of $f$, denoted by $\operatorname{coker}f$.

![The pushout of the map from M to zero along f gives the map q from N to Q.](#fig-1)
*The composite from $M$ to $Q$ through the zero object is the zero map. The square supplies a path $\eta$ from $q\circ f$ to this map.*

In homotopy theory this pushout is called the [[cofiber|cofiber]] of $f$.

## Equivalent characterizations

For any object $P$, the mapping anima $\operatorname{Map}(0,P)$ is contractible. Thus the square is a pushout if and only if the following map is an equivalence for every $P$.
$$
\begin{aligned}
\operatorname{Map}(Q,P)&\longrightarrow
\operatorname{Map}(N,P)\times_{\operatorname{Map}(M,P)}\{0\},\\
u&\longmapsto(u\circ q,u\eta).
\end{aligned}
$$
Here $\{0\}\to\operatorname{Map}(M,P)$ picks out the zero map $M\to0\to P$. A point on the right consists of a map $h\colon N\to P$ and a nullhomotopy $H\colon h\circ f\simeq0$.

What makes a factorization of $h$ through $q$ compatible with $H$? A map $u\colon Q\to P$ and a homotopy $a\colon u\circ q\simeq h$ give two paths from $uqf$ to $0$ in $\operatorname{Map}(M,P)$. For the first, we precompose $a$ with $f$ and then follow $H$. For the second, we postcompose $\eta$ with $u$.

![The upper path from uqf to zero follows af and then H. The lower path is uη. The double arrow denotes a homotopy fixing both endpoints.](#fig-paths)
*The double arrow indicates the homotopy required for compatibility with $H$. It connects the two paths while keeping their endpoints fixed.*

For fixed $(h,H)$, the choices of $u$, $a$ and this homotopy form the fiber of the equivalence above at $(h,H)$. This anima is contractible.

## Examples

**Ordinary categories.** Mapping animae are discrete. A path $H$ exists exactly when $h\circ f=0$ and is then unique. Since a contractible discrete anima has a single element, every $h$ satisfying $h\circ f=0$ factors uniquely through $q$.

![The parallel arrows from M to N are f and zero. The map h from N to P factors uniquely through q.](#fig-2)
*The dashed arrow is the unique map $\tilde h\colon Q\to P$ with $\tilde h\circ q=h$.*

If $u\circ q=v\circ q$, uniqueness of the factorization gives $u=v$. Thus $q$ is an epimorphism. The equation $q\circ f=0$ together with this unique factorization property defines cokernels in ordinary categories with zero morphisms even in the absence of a zero object.

**Modules.** For a map of $R$-modules $f\colon M\to N$, take the quotient map
$$
q\colon N\twoheadrightarrow N/\operatorname{im}f,\qquad y\longmapsto[y].
$$
Suppose $h\colon N\to P$ is an $R$-module map with $h\circ f=0$. Why is $\tilde h([y])=h(y)$ well defined? If $[y]=[y']$, then $y-y'\in\operatorname{im}f$, so $h(y)=h(y')$. Every class has a representative, so this is the only homomorphism with $\tilde h\circ q=h$. Thus $q$ is a cokernel of $f$. As in the opening example, $f(x)=y$ has a solution precisely when $q(y)=0$.

**Torsion-free abelian groups.** Return to the opening example and suppose $h$ takes values in a torsion-free abelian group. If it vanishes on the even integers, can it send the odd integers to a nonzero element? Since
$$
2h(1)=h(2)=0,
$$
we have $h(1)=0$ and hence $h=0$. In the full subcategory of torsion-free abelian groups, the cokernel of $f$ is therefore $\mathbb Z\to0$. The original quotient $\mathbb Z/2\mathbb Z$ has nonzero torsion and does not belong to this subcategory. Now $1$ maps to zero in the cokernel, yet $4a+6b=1$ still has no integer solution.

Multiplication by $2$ on $\mathbb Z$ has the same image. If two homomorphisms to a torsion-free abelian group agree on the even integers, applying the argument to their difference shows that they agree everywhere. Thus multiplication by $2$ is an epimorphism here, although it is not surjective.

**Sheaves of modules.** Let $f\colon\mathcal M\to\mathcal N$ be a map of $\mathcal O_X$-modules on a scheme $X$. Taking quotients on each open set gives a presheaf $\mathcal Q$, which need not be a sheaf. Its [[sheafification|sheafification]] is the cokernel in the category of sheaves of modules.
$$
\mathcal Q(U)=\mathcal N(U)/\operatorname{im}(f_U),\qquad
\operatorname{coker} f=\mathcal Q^\#.
$$
Sheafification preserves stalks, so $(\operatorname{coker} f)_x\cong\operatorname{coker}(f_x)$.

For example, let $k$ be a field and set $A=k[x,y]$. On the punctured affine plane $X=\mathbb A^2_k\setminus\{0\}$, consider the map
$$
f\colon\mathcal O_X^2\to\mathcal O_X,\qquad (a,b)\longmapsto ax+by.
$$
On $D(x)$ and $D(y)$ the section $1$ lifts to $(1/x,0)$ and $(0,1/y)$, respectively. Multiplying each lift by a regular function on the corresponding open gives a lift of that function. Since these opens cover $X$, the cokernel sheaf vanishes.

The two lifts disagree on the intersection. Could some other choice solve $ax+by=1$ on all of $X$?

The rings of regular functions on $D(x)$ and $D(y)$ are $A_x$ and $A_y$, respectively. For two functions to glue, they must agree as rational functions on the intersection. In lowest terms the denominator must divide both a power of $x$ and a power of $y$, so it is constant. Thus, inside $k(x,y)$,
$$
\Gamma(X,\mathcal O_X)=A_x\cap A_y=A.
$$
The origin does not belong to $X$, but every global regular function is a polynomial, and the section $1$ is the constant polynomial $1$. A global solution would make $ax+by=1$ a polynomial identity in $A$. Substituting $x=y=0$ in this identity gives the contradiction $0=1$.

![The first two vertical maps restrict global sections to the two principal opens. The induced map on cokernels sends the nonzero class of 1 to zero.](#fig-presheaf)
*The last term in each row is the cokernel of its first map. The class $[1]\in A/(x,y)\cong k$ in the top row is nonzero but restricts to zero on both $D(x)$ and $D(y)$.*

Thus $[1]$ and $[0]$ in $\mathcal Q(X)$ are two distinct gluings of the same local sections. The quotient presheaf $\mathcal Q$ is not a sheaf. Taking the cokernel of the map on global sections and taking global sections of the cokernel sheaf give different results.
$$
\begin{aligned}
\operatorname{coker}(\Gamma(X,f))&=\mathcal Q(X)=A/(x,y)\cong k,\\
\Gamma(X,\operatorname{coker} f)&=0.
\end{aligned}
$$

## Properties

**Coequalizer.** Write $0$ for the zero morphism from $M$ to $N$. For any $h\colon N\to P$, the composite $h\circ0$ is again zero. A nullhomotopy of $h\circ f$ thus amounts to a homotopy $h\circ f\simeq h\circ0$. By the mapping property above, the cokernel is a [[coequalizer|coequalizer]] of $f$ and zero.

**Preservation by left adjoints.** A left adjoint between categories with zero objects preserves initial objects, so it takes a zero object to a zero object. It also preserves pushouts and hence cokernels.

**Extension of scalars.** Let $L$ be a module over a commutative ring $R$. The functor $-\otimes_R L$ is left adjoint to $\operatorname{Hom}_R(L,-)$. Thus a free presentation
$$
R^{(I)}\xrightarrow{T}R^{(J)}\longrightarrow M\longrightarrow0
$$
gives $M\otimes_R L\cong\operatorname{coker}(T\otimes\operatorname{id}_L)$.

When $L$ is a commutative $R$-algebra, this gives a free presentation after [[extension-of-scalars|extension of scalars]]. For example, take the cokernel $R/2R$ of multiplication by $2$ on each test ring $R$ of $\operatorname{Spec}\mathbb Z$. Extending scalars along a ring homomorphism $\varphi\colon R\to S$ gives the top row below.

![The top row extends multiplication by two and its cokernel to S. The bottom row takes the cokernel of multiplication by two over S.](#fig-scalar)
*The first two vertical isomorphisms send $r\otimes s$ to $\varphi(r)s$. Hence the comparison map $\alpha_\varphi$ on cokernels is also an isomorphism.*

Explicitly,
$$
\begin{aligned}
\alpha_\varphi\colon (R/2R)\otimes_R S&\xrightarrow{\sim} S/2S,\\
{}[r]\otimes s &\longmapsto[\varphi(r)s].
\end{aligned}
$$
The inverse sends $[s]$ to $[1]\otimes s$. Suppose we extend scalars again along $\psi\colon S\to T$. Identifying successive extensions with extension along the composite by associativity of the tensor product, we obtain
$$
\alpha_{\psi\circ\varphi}=\alpha_\psi\circ(\alpha_\varphi\otimes_S\operatorname{id}_T).
$$
The comparison isomorphisms are therefore compatible with composition. These pointwise cokernels define a [[quasi-coherent-module|quasi-coherent module]] on $\operatorname{Spec}\mathbb Z$. No flatness assumption on $S$ over $R$ is needed.

**Exactness.** In an [[abelian-category|abelian category]], every epimorphism is a cokernel of its own [[kernel|kernel]]. Any morphism $f\colon M\to N$ with cokernel $q\colon N\to Q$ gives an [[exact-sequence|exact sequence]]
$$
0\to\ker f\to M\xrightarrow{f}N\xrightarrow{q}Q\to0.
$$
In particular, $f$ is an epimorphism if and only if $Q=0$. For fixed $P$, the unique factorization property of the cokernel can also be expressed by the exact sequence
$$
0\to\operatorname{Hom}(Q,P)\xrightarrow{q^*}\operatorname{Hom}(N,P)
\xrightarrow{f^*}\operatorname{Hom}(M,P).
$$

**Left exact functors.** Left exact functors preserve kernels but need not preserve cokernels. On the punctured plane the map $\mathcal O_X^2\to\mathcal O_X$ is an epimorphism, yet $1$ does not lie in the image of the map on global sections.

## Connections

**Termwise cokernels and quasi-isomorphisms.** Write $\mathbb Z[n]$ for $\mathbb Z$ placed in cochain degree $-n$. Let $E$ be $\mathbb Z\xrightarrow{1}\mathbb Z$ in degrees $-1,0$ and zero elsewhere. The inclusion $\iota\colon\mathbb Z[0]\to E$ is the identity in degree zero. Taking the termwise cokernel of the first map in each row gives the rightmost column.

![The termwise cokernel in the top row is Z[1]. In the bottom row it is the zero complex. The red arrow compares these two termwise cokernels.](#fig-3)
*The projection $p$ retains only the copy of $\mathbb Z$ in degree $-1$. Since $E$ is acyclic, the first two vertical maps are quasi-isomorphisms. The red arrow, however, induces $\mathbb Z\to0$ on $H^{-1}$.*

**Cokernels in the derived category.** Quasi-isomorphisms become equivalences in the [[derived-category|derived category]] $D(\mathbb Z)$, where we retain the mapping animae. Hence the two horizontal maps in the left square, $\iota$ and $\mathbb Z[0]\to0$, have equivalent cokernels. For the latter, the defining pushout is the suspension of $\mathbb Z[0]$, namely $\mathbb Z[1]$. Thus both cofibers are equivalent to $\mathbb Z[1]$.

The cokernel map $0\to\mathbb Z[1]$ in this example is not an epimorphism. The identity and zero endomorphisms of $\mathbb Z[1]$ induce different maps on $H^{-1}$, yet precomposing either with $0\to\mathbb Z[1]$ gives the zero map.

For any map of complexes $f\colon M\to N$, adjoining a second pushout square on the right gives a connecting morphism $\partial$.

![The first pushout gives the cofiber. The bottom arrow of the second pushout is the connecting map to M[1].](#fig-4)
*Pasting the two pushout squares gives an outer pushout square. Its lower right corner is therefore $0\sqcup_M0\simeq M[1]$.*

In the derived category the mapping cone of $f$ represents this cofiber. When $M,N$ are modules in degree zero, the mapping cone is $M\xrightarrow f N$ in degrees $-1,0$. Thus
$$
H^{-1}(\operatorname{cofib} f)\cong\ker f,\qquad
H^0(\operatorname{cofib} f)\cong\operatorname{coker} f.
$$
The kernel and cokernel on the right are taken in the ordinary category of modules. The original equation $f(x)=y$ has a solution exactly when the class of $y$ in $H^0$ vanishes. If a solution exists, $H^{-1}$ is the submodule of all differences between solutions.

## Supplements

### Does Hom preserve cokernels in its second argument?

Put $B=\mathbb Z/2\mathbb Z$ and $F=\operatorname{Hom}_{\mathbb Z}(B,-)$. Apply $F$ to the short exact sequence
$$
0\longrightarrow\mathbb Z\xrightarrow{2}\mathbb Z
\longrightarrow B\longrightarrow0.
$$
Since $\mathbb Z$ is torsion-free, $F(\mathbb Z)=0$. Evaluation at $[1]$ identifies $F(B)$ with $B$. Thus multiplication by $2$ becomes the map $0\to0$. Its cokernel vanishes, whereas applying $F$ to the original cokernel gives $B$.

What follows $F(B)$ in the associated long exact sequence? To find out, view the short exact sequence above as a free resolution of $B$ and apply $\operatorname{Hom}_{\mathbb Z}(-,\mathbb Z)$. This gives
$$
\operatorname{Ext}^1_{\mathbb Z}(B,\mathbb Z)
\cong\operatorname{coker}(\mathbb Z\xrightarrow{2}\mathbb Z)\cong B.
$$
Write $T$ for this group. Returning to $F=\operatorname{Hom}_{\mathbb Z}(B,-)$, we obtain the following part of the long exact sequence.
$$
0\longrightarrow F(B)\xrightarrow{\delta}T\xrightarrow{2}T.
$$
The zero group to the left of $F(B)$ makes the connecting map $\delta$ injective. Since $T\cong B$, multiplication by $2$ on $T$ is zero. Exactness therefore makes $\delta$ surjective as well, so it is an isomorphism.

### Does taking invariants preserve surjections?

Let $G$ be a finite group and $k$ a field whose characteristic divides $|G|$. Let $G$ act on $k[G]$ by the left regular action and trivially on $k$. The augmentation $\varepsilon\colon k[G]\to k$ sends each $g$ to $1$, so it is surjective.

Left multiplication acts transitively on the basis indexed by $G$, so all coefficients of an invariant element agree. Thus
$$
k[G]^G=k\cdot\sum_{g\in G}g,\qquad
\varepsilon\left(\sum_{g\in G}g\right)=|G|\cdot1=0.
$$
After taking invariants, $\varepsilon$ becomes the zero map from $k[G]^G$ to $k$, which is no longer surjective. Hence the invariants functor need not preserve cokernels.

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
M \arrow[r,"f"] \arrow[d,"0"'] & N \arrow[d,"q"'] \arrow[r,"0"] & 0 \arrow[d,"0"] \\
0 \arrow[r,"0"'] & \operatorname{cofib}(f) \arrow[ul, phantom, "\ulcorner", very near start] \arrow[r,"\partial"'] & M[1]\arrow[ul,phantom,"\ulcorner",very near start]
\end{tikzcd}
```

```tikz fig-parity
\begin{tikzcd}[column sep=3.2em,row sep=2.45em]
\mathbb Z^2 \arrow[r,"f"] & \mathbb Z \arrow[r,two heads,"q"] \arrow[dr,"h"'] & \mathbb Z/2\mathbb Z \arrow[d,dashed,draw=teal!70!black,text=teal!70!black,"{\tilde h}"]\\
&& P
\end{tikzcd}
```

```tikz fig-paths
\begin{tikzpicture}[>=Latex]
\node (a) at (0,0) {$uqf$};
\node (b) at (2,1.55) {$hf$};
\node (c) at (4,0) {$0$};
\draw[->] (a) -- node[above left] {$af$} (b);
\draw[->] (b) -- node[above right] {$H$} (c);
\draw[->,teal!70!black] (a) -- node[below] {$u\eta$} (c);
\node[teal!70!black] at (2,0.57) {$\Downarrow$};
\end{tikzpicture}
```

```tikz fig-presheaf
\begin{tikzcd}[column sep=2.15em,row sep=2.4em]
A^2 \arrow[r,"{(x,y)}"] \arrow[d] & A\arrow[d]\arrow[r,two heads]& k \arrow[d,draw=teal!70!black,text=teal!70!black,"0"]\\
A_x^2\times A_y^2 \arrow[r,two heads] & A_x\times A_y\arrow[r]& 0
\end{tikzcd}
```

```tikz fig-scalar
\begin{tikzcd}[column sep=1.8em,row sep=2.4em]
R\otimes_R S\arrow[r,"2"] \arrow[d,"\sim"'] & R\otimes_R S\arrow[r,two heads] \arrow[d,"\sim"'] &(R/2R)\otimes_R S \arrow[d,draw=teal!70!black,text=teal!70!black,"{\alpha_\varphi}"]\\
S \arrow[r,"2"'] & S\arrow[r,two heads] & S/2S
\end{tikzcd}
```
