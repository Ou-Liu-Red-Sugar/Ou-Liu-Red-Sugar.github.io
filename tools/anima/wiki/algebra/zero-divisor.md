+++
order = 42
keywords = ["非零因子", "M-正则元", "零化子模", "全分式环", "zero-divisor", "nonzerodivisor", "non-zero-divisor", "M-regular element", "total ring of fractions"]
catalog_order = 369
related = ["nilpotent", "associated-prime-ideal", "noetherian", "regular-sequence", "prime-ideal", "ring-localization", "flatness", "principal-open", "effective-cartier-divisor", "blowup", "rees-algebra", "homogeneous-localization", "effective-virtual-cartier-divisor", "cofiber", "exact-sequence"]
tags = ["GZ6B", "G2VZ", "G6A6", "G5JP", "GU6S"]

[[references]]
author = "The Stacks Project Authors"
title = "Associated primes"
url = "https://stacks.math.columbia.edu/tag/00L9"
lang = "en"
locators = [{ locator = "Lemmas 10.63.5 and 10.63.9 (Tag 00L9)" }]

[[references]]
author = "The Stacks Project Authors"
title = "Blowing up"
url = "https://stacks.math.columbia.edu/tag/01OF"
lang = "en"
locators = [{ locator = "Lemma 31.33.7 (Tag 01OF)" }]
+++

# 零因子

把非零整数乘以 $2$，结果仍然非零。在 $\mathbb Z/6\mathbb Z$ 中，$\bar 3$ 非零，却有 $2\cdot\bar 3=\bar 0$。乘数同样是 $2$，换了它所作用的模，它就可能把非零元变成零。我们说 $2$ 是 $\mathbb Z/6\mathbb Z$ 上的**零因子**。

## 定义

设 $R$ 是交换环，$M$ 是 $R$-模，$a\in R$。若存在非零元 $m\in M$ 使得 $am=0$，就称 $a$ 为 $M$ 上的**零因子**。否则称 $a$ 为 $M$ 上的**非零因子**或 **$M$-正则元**。取 $M=R$ 就得到环上的定义。

按此约定，$0$ 是每个非零模上的零因子。零模上没有零因子。

## 例子

**整数与剩余类.** 在 $\mathbb Z/6\mathbb Z$ 上，哪些剩余类乘以 $2$ 后等于零？由于
$$
2\bar n=\bar 0\iff 6\mid 2n\iff 3\mid n,
$$
只有 $\bar0$ 和 $\bar3$ 满足这个条件。两者不同，乘以 $2$ 后却相等，所以在 $2\bar m=2\bar n$ 中不能直接消去 $2$。

**两条坐标轴的并.** 设 $k$ 是域，$R=k[x,y]/(xy)$。把 $x$ 限制到横轴，把 $y$ 限制到纵轴，分别得到这两条轴上的坐标函数。因此 $x,y$ 在 $R$ 中都非零，而 $xy=0$。

在 $R_x$ 中，$x$ 可逆，故 $y=x^{-1}(xy)=0$。于是先模去 $(y)$ 再使 $x$ 可逆，得到的环不变。
$$
R_x\simeq (R/(y))_x\simeq k[x,x^{-1}].
$$
由于 $R/(y)=k[x]$ 嵌入这个环，局部化同态的核恰好是 $(y)$。

取 $X=\operatorname{Spec}R$。对任意交换 $k$-代数 $A$，$X$ 的 $A$-点是一对满足 $ab=0$ 的元素 $(a,b)$。这样的点落在[[principal-open|主开]] $D(x)$ 中当且仅当 $a$ 可逆，此时 $b=0$。于是
$$
D(x)(A)=\{(a,0)\mid a\in A^\times\}.
$$

![左图为横轴 V(y) 与纵轴 V(x) 的并。右图横轴在原点处留空，开浸入 j 从右向左。](#fig-1)
*从 $X$ 去掉纵轴 $V(x)$ 时，原点也一起去掉了。剩下的 $D(x)$ 就是去掉原点的横轴。*

**直线上的嵌入点.** 上例中，$x$ 在整条纵轴上为零。若底空间只有一个不可约分支，环里还会有非零的零因子吗？取
$$
R=k[x,\varepsilon]/(x\varepsilon,\varepsilon^2).
$$
模去幂零根 $(\varepsilon)$ 后得到 $k[x]$，所以 $\operatorname{Spec}R$ 的底空间仍是一条不可约的直线。可是 $\varepsilon\ne0$，而 $x\varepsilon=0$。

每个元素都能唯一地写成 $g(x)+c\varepsilon$，其中 $g\in k[x]$、$c\in k$。分别乘以 $x$ 和 $\varepsilon$，得到
$$
\begin{aligned}
x(g(x)+c\varepsilon)&=xg(x),\\
\varepsilon(g(x)+c\varepsilon)&=g(0)\varepsilon.
\end{aligned}
$$
所以乘以 $x$ 的核是 $(\varepsilon)$，而 $\varepsilon$ 的零化理想是极大理想 $(x,\varepsilon)$。后者是 $R$ 的[[associated-prime-ideal|相伴素理想]]，又严格包含极小素理想 $(\varepsilon)$，故原点是嵌入点。

## 性质

**乘法的核与消去律.** 记 $\mu_a\colon M\to M$ 为乘以 $a$ 的映射，记
$$
\operatorname{Ann}_M(a)=\{m\in M\mid am=0\}.
$$
这正是 $\mu_a$ 的核。由此得到[[exact-sequence|正合列]]

![乘以 a 的核是 Ann_M(a)，余核是商模 M/aM。](#fig-2)
*在开头的例子里，$\mu_2$ 的核是 $\{\bar0,\bar3\}$。*

由于 $am=an$ 等价于 $a(m-n)=0$，能在等式中消去 $a$，恰好是说 $\mu_a$ 是单射，也就是 $a$ 是 $M$ 上的非零因子。

**全分式环.** 在两条坐标轴的例子里，拿 $x$ 作分母使 $y$ 变成了零。哪些元素可以作分母而不让非零元变成零？

设 $T\subseteq R$ 是乘性子集。由[[ring-localization|局部化]]的定义，$r/1=0$ 当且仅当有 $a\in T$ 使 $ar=0$，故
$$
\ker(R\to T^{-1}R)=\bigcup_{a\in T}\operatorname{Ann}_R(a).
$$
因此 $R\to T^{-1}R$ 是单射当且仅当 $T$ 中每个元素都是 $R$ 上的非零因子。

对任意 $R$-模 $M$，记 $S_M$ 为 $M$ 上全体非零因子组成的集合。恒等映射是单射，两个单射的复合仍是单射。由 $\mu_1=\mathrm{id}$ 和 $\mu_{ab}=\mu_a\circ\mu_b$ 可知 $S_M$ 是乘性子集。取 $M=R$，所得的 $S_R^{-1}R$ 称为 $R$ 的**全分式环**。

**平坦基变换.** 设 $\varphi\colon R\to A$ 是[[flatness|平坦环同态]]。将乘法映射与 $A$ 作张量积，记 $\lambda(m)=m\otimes1$。

![两条竖直映射把 m 送到 m 张量 1。下方的乘法映射由上方的乘法映射作纯量扩张得到。](#fig-3)
*若上边的 $\mu_a$ 是单射，由平坦性，下边的 $\mu_{\varphi(a)}$ 也是单射。*

因此非零因子在平坦基变换后仍是非零因子。若 $a$ 是 $M$ 上的零因子，它在 $A$ 中的像却可能是可逆元。以开头的模为例，沿平坦环同态 $\mathbb Z\to\mathbb Z[1/2]$ 作纯量扩张，得到
$$
(\mathbb Z/6\mathbb Z)\otimes_{\mathbb Z}\mathbb Z[1/2]
\simeq \mathbb Z/3\mathbb Z.
$$
原来被 $2$ 零化的 $\bar 3$ 映到零，乘以 $2$ 在新模上是同构。

**零因子与素理想.** 对任意交换环 $R$ 和 $R$-模 $M$，$M$ 上的零因子总能写成若干[[prime-ideal|素理想]]的并。若 $M=0$，这里取空并。

若 $a$ 零化了非零元 $m$，则在 $S_M^{-1}M$ 中仍有 $m/1\ne0$，因为 $S_M$ 中的元素都不能零化 $m$。所以 $a/1$ 在 $S_M^{-1}R$ 中不可逆。取一个含 $a/1$ 的极大理想，把它收缩到 $R$，便得到含 $a$ 且与 $S_M$ 不交的素理想。这个素理想里的每个元素都是 $M$ 上的零因子。

**相伴素理想.** 设 $R$ 是 [[noetherian|Noether 环]]，$M$ 是任意 $R$-模。这时每个零因子 $a$ 都属于某个相伴素理想。事实上，在非零子模 $\operatorname{Ann}_M(a)$ 中取非零元 $m$，使得
$$
\mathfrak p=\operatorname{Ann}_R(m)=\{r\in R\mid rm=0\}
$$
在这些零化理想中极大。理想的升链条件保证可以这样选。

若 $bc\in\mathfrak p$ 而 $c\notin\mathfrak p$，则 $cm$ 仍是 $\operatorname{Ann}_M(a)$ 中的非零元。它的零化理想包含 $\mathfrak p$，由极大性只好等于 $\mathfrak p$。又因 $b(cm)=0$，便有 $b\in\mathfrak p$。这就证明了 $\mathfrak p$ 是含 $a$ 的素理想。

反过来，任一相伴素理想中的元素都零化某个非零元。因此
$$
\{a\in R\mid\operatorname{Ann}_M(a)\ne0\}
=\bigcup_{\mathfrak p\in\operatorname{Ass}_R(M)}\mathfrak p.
$$
若进一步假设 $M$ 有限生成，则相伴素理想只有有限个。此时由素理想回避引理，只要理想 $I$ 不包含在任何一个相伴素理想中，就能在 $I$ 中找到 $M$ 上的非零因子。

**没有相伴素理想的环.** 去掉 Noether 条件后，零因子集未必能表为相伴素理想之并。设 $k$ 是域，取
$$
R=k[x_1,x_2,\ldots]/(x_1^2,x_2^2,\ldots).
$$
每个素理想都含有所有 $x_i$，而模去它们所得的商环是 $k$，所以 $\mathfrak m=(x_1,x_2,\ldots)$ 是唯一的素理想。

任取 $a\in\mathfrak m$，它只涉及有限多个变元。不妨设 $a\in(x_1,\ldots,x_N)$。从这 $N$ 个变元中取 $N+1$ 个因子相乘，必有一个因子重复出现，所以 $a^{N+1}=0$。$\mathfrak m$ 中每个元素都是[[nilpotent|幂零元]]，因而都是零因子。

然而，给定非零元 $f$，总能找到一个没有在 $f$ 中出现的变元 $x_j$。不含平方因子的单项式构成 $R$ 的一组 $k$-基。在 $f$ 的基展开中，各个单项式乘以 $x_j$ 后仍是互不相同的基元素，故 $x_j f\ne0$。因此 $\mathfrak m$ 不是任何非零元的零化理想。由于 $\mathfrak m$ 以外的元素都是可逆元，零因子恰好组成素理想 $\mathfrak m$，而 $\operatorname{Ass}_R(R)=\varnothing$。

## 关联

**有效 Cartier 除子与爆破.** 设 $X=\operatorname{Spec}R$。沿主理想 $(f)$ 定义的闭子概形 $V(f)$ 作[[blowup|爆破]]，会保留 $X$ 的哪一部分？

[[rees-algebra|Rees 代数]] $R[ft]\subseteq R[t]$ 由一个一次齐次元 $ft$ 生成。故爆破只需一张标准仿射图，其坐标环是[[homogeneous-localization|齐次局部化]] $B=(R[ft]_{ft})_0$。每个零次分式都能写成
$$
\frac{a(ft)^n}{(ft)^n},\qquad a\in R.
$$
所以 $R\to B$ 是满射。一个元素 $a$ 映到零，当且仅当某个 $(ft)^n$ 零化 $a$，即 $f^na=0$。这与 $a$ 映到 $R_f$ 后为零的条件相同，故
$$
B\cong R/\ker(R\to R_f).
$$

若 $f$ 是非零因子，核就为零，爆破态射是同构。[[effective-cartier-divisor|有效 Cartier 除子]]局部由这样的 $f$ 定义，所以沿有效 Cartier 除子爆破也是同构。

回到两条坐标轴的并 $X$，取 $f=x$。前面算过局部化的核为 $(y)$，故 $B=R/(y)=k[x]$。记 $i$ 为从 $D(x)$ 到横轴 $V(y)$ 的开浸入，$b$ 为爆破态射。

![从去掉原点的横轴 D(x) 到两条坐标轴之并 X 的开浸入 j 经由整条横轴 V(y) 分解，后者到 X 的闭浸入就是爆破态射 b。](#fig-4)
*开浸入 $j$ 分解为 $b\circ i$。空心圆表示 $D(x)$ 缺少原点，右上角的实心圆表示爆破后留下的整条横轴 $V(y)$ 包含原点。*

**导出零点.** 在带嵌入点的直线上，$x$ 是零因子。但 $R/(x)=k[\varepsilon]/(\varepsilon^2)$ 的维数为 $0$，仍比 $R$ 低一维。怎样从 $x$ 的零点看出乘以 $x$ 有非零的核？

设 $R$ 是经典交换环，$f\in R$。取两个环同态 $\mathbb Z[z]\to R$ 和 $\mathbb Z[z]\to\mathbb Z$，分别把 $z$ 送到 $f$ 和 $0$。单个方程 $f=0$ 的导出零点的坐标环为
$$
K=R\otimes^{\mathbf L}_{\mathbb Z[z]}\mathbb Z.
$$
对生象交换环 $A$，取 $A$-点得到以下拉回方块。图中 $|A|$ 是 $A$ 的底层生象，映射生象取在生象交换环范畴中。

![导出零点在 A 上的点构成右下角两条映射的拉回，右边选出零，下面在 f 处取值。](#fig-5)
*给定 $\varphi\colon R\to A$，把它提升到左上角还要给出从 $\varphi(f)$ 到 $0$ 的路径。若 $A$ 是经典环，这一条件就简化为 $\varphi(f)=0$。*

为计算这个导出张量积，用二项复形 $\mathbb Z[z]\xrightarrow{\cdot z}\mathbb Z[z]$ 消解 $\mathbb Z$。与 $R$ 作张量积后，乘以 $z$ 就变成乘以 $f$。因此 $K$ 作为导出 $R$-模是乘以 $f$ 的[[cofiber|余纤维]]。下图把它和经典商环作比较。

![上行是乘以 f 的映射和它的余纤维，下行是乘以 f 的映射和经典商映射，竖直截断从 K 指向 R 模去 f。](#fig-6)
*截断保留 $\pi_0 K=R/(f)$。二项复形在同调次数 $1$ 上还给出 $\pi_1 K=\operatorname{Ann}_R(f)$。*

这条方程定义的[[effective-virtual-cartier-divisor|有效虚拟 Cartier 除子]]的余法对象是秩 $1$ 的自由模，故虚拟余维数为 $1$。它的坐标环 $K$ 等价于经典商环，当且仅当 $f$ 是非零因子。在带嵌入点的直线上取 $f=x$，前面算出的核给出 $\pi_1 K=(\varepsilon)\ne0$。

# zero divisor

Multiplication by $2$ never sends a nonzero integer to zero. In $\mathbb Z/6\mathbb Z$, however, $\bar 3\ne\bar 0$ and $2\cdot\bar 3=\bar 0$. The same integer acts on a different module and now kills a nonzero element. We say that $2$ is a **zero divisor** on $\mathbb Z/6\mathbb Z$.

## Definition

Let $R$ be a commutative ring and $M$ an $R$-module. An element $a\in R$ is a **zero divisor on $M$** if $am=0$ for some nonzero $m\in M$. Otherwise it is a **nonzerodivisor on $M$** or an **$M$-regular element**. Taking $M=R$ gives the definition for rings.

With this convention, $0$ is a zero divisor on every nonzero module. The zero module has no zero divisors.

## Examples

**Integers and residue classes.** Which classes in $\mathbb Z/6\mathbb Z$ does multiplication by $2$ send to zero? Since
$$
2\bar n=\bar 0\iff 6\mid 2n\iff 3\mid n,
$$
there are exactly two, $\bar 0$ and $\bar 3$. Thus we cannot cancel $2$ in $2\bar m=2\bar n$ to conclude that $\bar m=\bar n$.

**The union of the coordinate axes.** Let $k$ be a field and $R=k[x,y]/(xy)$. The functions $x$ and $y$ restrict to the coordinate functions on the horizontal and vertical axes, respectively. Both are nonzero in $R$, yet $xy=0$.

In $R_x$, the element $x$ is invertible, so $y=x^{-1}(xy)=0$. Thus quotienting by $(y)$ before inverting $x$ gives the same ring.
$$
R_x\simeq (R/(y))_x\simeq k[x,x^{-1}].
$$
Since $R/(y)=k[x]$ embeds in this ring, the kernel of localization is exactly $(y)$.

Put $X=\operatorname{Spec}R$. For a commutative $k$-algebra $A$, an $A$-point of $X$ is a pair $(a,b)$ of elements of $A$ with $ab=0$. It lies in the [[principal-open|principal open]] $D(x)$ precisely when $a$ is invertible, in which case $b=0$. Thus
$$
D(x)(A)=\{(a,0)\mid a\in A^\times\}.
$$

![The open immersion j points from the punctured horizontal axis on the right to the union of the two axes on the left.](#fig-1)
*Removing the vertical axis $V(x)$ from $X$ also removes the origin. What remains is the punctured horizontal axis $D(x)$.*

**An embedded point on a line.** In the preceding example, $x$ vanishes on the entire vertical axis. Can a ring have nonzero zero divisors when its spectrum is irreducible? Take
$$
R=k[x,\varepsilon]/(x\varepsilon,\varepsilon^2).
$$
The quotient by the nilradical $(\varepsilon)$ is $k[x]$, so the underlying space of $\operatorname{Spec}R$ is still an irreducible line. Yet $\varepsilon\ne0$ and $x\varepsilon=0$.

Every element has a unique expression $g(x)+c\varepsilon$ with $g\in k[x]$ and $c\in k$. Multiplying by $x$ and by $\varepsilon$ gives
$$
\begin{aligned}
x(g(x)+c\varepsilon)&=xg(x),\\
\varepsilon(g(x)+c\varepsilon)&=g(0)\varepsilon.
\end{aligned}
$$
Thus the kernel of multiplication by $x$ is $(\varepsilon)$, while the annihilator of $\varepsilon$ is the maximal ideal $(x,\varepsilon)$. The latter is an [[associated-prime-ideal|associated prime]] of $R$. It strictly contains the minimal prime $(\varepsilon)$, so the origin is an embedded point.

## Properties

**The kernel of multiplication and cancellation.** Write $\mu_a\colon M\to M$ for multiplication by $a$ and put
$$
\operatorname{Ann}_M(a)=\{m\in M\mid am=0\}.
$$
This is the kernel of $\mu_a$, giving the [[exact-sequence|exact sequence]] below.

![Multiplication by a has kernel Ann_M(a) and cokernel M/aM.](#fig-2)
*In the opening example, $\mu_2$ has kernel $\{\bar0,\bar3\}$.*

Since $am=an$ is equivalent to $a(m-n)=0$, we can cancel $a$ precisely when $\mu_a$ is injective, or equivalently when $a$ is a nonzerodivisor on $M$.

**Total ring of fractions.** On the union of the two axes, inverting $x$ killed $y$. Which denominators can we allow without killing any nonzero element?

Let $T\subseteq R$ be a multiplicative subset. By the definition of [[ring-localization|localization]], $r/1=0$ if and only if $ar=0$ for some $a\in T$. Thus
$$
\ker(R\to T^{-1}R)=\bigcup_{a\in T}\operatorname{Ann}_R(a).
$$
It follows that $R\to T^{-1}R$ is injective if and only if every element of $T$ is a nonzerodivisor on $R$.

For any $R$-module $M$, let $S_M$ be the set of nonzerodivisors on $M$. Since $\mu_1=\mathrm{id}$ and $\mu_{ab}=\mu_a\circ\mu_b$, the set $S_M$ contains $1$ and is closed under multiplication. Indeed, a composite of injections is injective. For $M=R$, the localization $S_R^{-1}R$ is the **total ring of fractions** of $R$.

**Flat base change.** Let $\varphi\colon R\to A$ be a [[flatness|flat ring map]]. Tensor the map $\mu_a$ with $A$ and write $\lambda(m)=m\otimes1$.

![The vertical maps send m to m tensor 1. Extending scalars in the top row gives multiplication by the image of a in the bottom row.](#fig-3)
*Flatness ensures that if $\mu_a$ is injective, then so is $\mu_{\varphi(a)}$.*

Thus nonzerodivisors remain nonzerodivisors under flat base change. If $a$ is a zero divisor on $M$, its image in $A$ may even be a unit. In the opening example, extending scalars along $\mathbb Z\to\mathbb Z[1/2]$ gives
$$
(\mathbb Z/6\mathbb Z)\otimes_{\mathbb Z}\mathbb Z[1/2]
\simeq \mathbb Z/3\mathbb Z.
$$
The class $\bar 3$ maps to zero, and multiplication by $2$ on the new module is an isomorphism.

**Zero divisors and prime ideals.** For any commutative ring $R$ and $R$-module $M$, the zero divisors on $M$ form a union of [[prime-ideal|prime ideals]]. For $M=0$, this is the empty union.

If $a$ kills a nonzero element $m$, then $m/1$ is still nonzero in $S_M^{-1}M$, since no element of $S_M$ kills $m$. Thus $a/1$ is not a unit in $S_M^{-1}R$. Contracting a maximal ideal containing $a/1$ gives a prime ideal of $R$ containing $a$ and disjoint from $S_M$. Every element of this prime ideal is a zero divisor on $M$.

**Associated primes.** Suppose $R$ is [[noetherian|Noetherian]] and let $M$ be any $R$-module. Every zero divisor $a$ on $M$ belongs to an associated prime. To see this, choose a nonzero element $m$ of $\operatorname{Ann}_M(a)$ such that
$$
\mathfrak p=\operatorname{Ann}_R(m)=\{r\in R\mid rm=0\}
$$
is maximal among the annihilators of such elements. The ascending chain condition on ideals makes this choice possible.

If $bc\in\mathfrak p$ and $c\notin\mathfrak p$, then $cm$ is again a nonzero element of $\operatorname{Ann}_M(a)$. Its annihilator contains $\mathfrak p$, so maximality forces equality. Since $b(cm)=0$, we have $b\in\mathfrak p$. Thus $\mathfrak p$ is a prime ideal containing $a$.

Conversely, every element of an associated prime annihilates a nonzero element of $M$. Hence
$$
\{a\in R\mid\operatorname{Ann}_M(a)\ne0\}
=\bigcup_{\mathfrak p\in\operatorname{Ass}_R(M)}\mathfrak p.
$$
If $M$ is also finitely generated, there are only finitely many associated primes. By prime avoidance, any ideal contained in none of them contains a nonzerodivisor on $M$.

**A ring with no associated primes.** Without the Noetherian hypothesis, the union of the associated primes need not contain all the zero divisors. Let $k$ be a field and put
$$
R=k[x_1,x_2,\ldots]/(x_1^2,x_2^2,\ldots).
$$
Every prime ideal contains all the $x_i$, and the quotient by these variables is $k$. Thus $\mathfrak m=(x_1,x_2,\ldots)$ is the unique prime ideal. Every $a\in\mathfrak m$ belongs to $(x_1,\ldots,x_N)$ for some $N$. Any product of $N+1$ of these $N$ variables repeats at least one factor, so $a^{N+1}=0$. Every element of $\mathfrak m$ is therefore [[nilpotent|nilpotent]] and hence a zero divisor.

Yet for every nonzero $f$ we can find a variable $x_j$ that does not occur in $f$. The squarefree monomials form a $k$-basis of $R$. Multiplying the monomials in the expansion of $f$ by $x_j$ still gives distinct basis elements, so $x_j f\ne0$. Thus $\mathfrak m$ is not the annihilator of any nonzero element. Since every element outside $\mathfrak m$ is a unit, the zero divisors form the prime ideal $\mathfrak m$, yet $\operatorname{Ass}_R(R)=\varnothing$.

## Connections

**Effective Cartier divisors and blowups.** Let $X=\operatorname{Spec}R$. How much of $X$ remains when we [[blowup|blow up]] the closed subscheme $V(f)$ defined by a principal ideal $(f)$?

The [[rees-algebra|Rees algebra]] $R[ft]\subseteq R[t]$ has a single generator $ft$ in degree one. A single standard affine chart therefore covers the blowup. Its coordinate ring is the [[homogeneous-localization|homogeneous localization]] $B=(R[ft]_{ft})_0$. Every degree-zero fraction has the form
$$
\frac{a(ft)^n}{(ft)^n},\qquad a\in R.
$$
Thus $R\to B$ is surjective. An element $a$ maps to zero if and only if some power $(ft)^n$ annihilates it, that is, if $f^na=0$ for some $n$. This is exactly the condition for $a$ to vanish in $R_f$, so
$$
B\cong R/\ker(R\to R_f).
$$

If $f$ is a nonzerodivisor, this kernel vanishes and the blowup map is an isomorphism. An [[effective-cartier-divisor|effective Cartier divisor]] is locally given by such an equation, so blowing up an effective Cartier divisor is also an isomorphism.

Return to the union $X$ of the two axes and take $f=x$. We computed the kernel of localization to be $(y)$, so $B=R/(y)=k[x]$. Write $i$ for the open immersion of $D(x)$ into the horizontal axis $V(y)$ and $b$ for the blowup map.

![The open immersion j from the punctured horizontal axis D(x) to X factors through the whole horizontal axis V(y). Its closed immersion into X is the blowup map b.](#fig-4)
*The open immersion $j$ factors as $b\circ i$. The open circle marks the origin missing from $D(x)$. The filled dot at the upper right shows that the blowup retains the whole horizontal axis $V(y)$, including the origin.*

**Derived zero loci.** On the line with an embedded point, $x$ is a zero divisor. Yet $R/(x)=k[\varepsilon]/(\varepsilon^2)$ has dimension zero, one less than $R$. How can the zero locus of $x$ tell us that multiplication by $x$ has nonzero kernel?

Let $R$ be a classical commutative ring and $f\in R$. Use the maps $\mathbb Z[z]\to R$ and $\mathbb Z[z]\to\mathbb Z$ sending $z$ to $f$ and $0$, respectively. The derived zero locus of the equation $f=0$ has coordinate ring
$$
K=R\otimes^{\mathbf L}_{\mathbb Z[z]}\mathbb Z.
$$
For an animated commutative ring $A$, taking $A$-points gives a pullback square. Write $|A|$ for the underlying anima of $A$ and take mapping animae in the category of animated commutative rings.

![The anima of A-points of the derived zero locus is the pullback of evaluation at f along the map selecting zero.](#fig-5)
*Lifting $\varphi\colon R\to A$ to the upper left requires a path from $\varphi(f)$ to $0$. For a classical ring $A$ this reduces to the equality $\varphi(f)=0$.*

To compute the derived tensor product, resolve $\mathbb Z$ over $\mathbb Z[z]$ by the two-term complex given by multiplication by $z$. Tensoring with $R$ replaces $z$ by $f$. As a derived $R$-module, $K$ is therefore the [[cofiber|cofiber]] of multiplication by $f$. The diagram compares it with the classical quotient.

![The cofiber of multiplication by f in the top row maps to the classical quotient in the bottom row by truncation.](#fig-6)
*Truncation retains $\pi_0 K=R/(f)$. In homological degree $1$ the two-term complex also gives $\pi_1 K=\operatorname{Ann}_R(f)$.*

This equation defines an [[effective-virtual-cartier-divisor|effective virtual Cartier divisor]] of virtual codimension $1$, since its conormal object is free of rank $1$. Its coordinate ring $K$ is equivalent to the classical quotient exactly when $f$ is a nonzerodivisor. On the line with an embedded point, taking $f=x$ recovers the kernel computed above, $\pi_1 K=(\varepsilon)\ne0$.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[>=Latex,line cap=round]
  \draw[teal!65!black,very thick] (-1.2,0)--(1.2,0);
  \draw[red!65!black,very thick] (0,-.9)--(0,.9);
  \fill[red!65!black] (0,0) circle (2pt);
  \node[anchor=south west,text=red!65!black] at (0,.27) {$V(x)$};
  \node[anchor=north west,text=teal!65!black] at (.08,0) {$V(y)$};
  \node at (0,1.28) {$X$};
  \draw[->,thick] (2.6,0)--node[above] {$j$} (1.52,0);
  \node at (4.12,1.28) {$D(x)$};
  \draw[teal!65!black,very thick] (2.92,0)--(5.32,0);
  \draw[red!65!black,thick,fill=white] (4.12,0) circle (2.5pt);
  \node[anchor=north] at (4.12,-.14) {$0$};
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzcd}[column sep=1.15em,cells={nodes={inner xsep=.18em}}]
0\arrow[r]&\operatorname{Ann}_M(a)\arrow[r,hook]&M\arrow[r,"\mu_a",draw=teal!65!black,text=teal!65!black]&M\arrow[r,two heads]&M/aM\arrow[r]&0
\end{tikzcd}
```

```tikz fig-3
\begin{tikzcd}[column sep=3.2em,row sep=2.5em]
M\arrow[r,"\mu_a"]\arrow[d,"\lambda"']&M\arrow[d,"\lambda"]\\
M\otimes_R A\arrow[r,"{\mu_{\varphi(a)}}"',draw=teal!65!black,text=teal!65!black]&M\otimes_R A
\end{tikzcd}
```

```tikz fig-4
\begin{tikzpicture}[>=Latex,line cap=round]
  \draw[teal!65!black,very thick] (-2.82,0)--(-.82,0);
  \draw[red!65!black,thick,fill=white] (-1.82,0) circle (2.5pt);
  \node[above] at (-1.82,.08) {$D(x)$};
  \draw[teal!65!black,very thick] (.82,0)--(2.82,0);
  \fill[red!65!black] (1.82,0) circle (2.2pt);
  \node[above] at (1.82,.08) {$V(y)$};
  \draw[teal!65!black,very thick] (.82,-2.02)--(2.82,-2.02);
  \draw[red!65!black,very thick] (1.82,-2.66)--(1.82,-1.38);
  \fill[red!65!black] (1.82,-2.02) circle (2.2pt);
  \node[below right] at (1.96,-2.05) {$X$};
  \draw[->,thick] (-.6,0)--node[above] {$i$} (.6,0);
  \draw[->,thick] (1.82,-.22)--node[right] {$b$} (1.82,-1.16);
  \draw[->,thick] (-1.59,-.19)--node[below left] {$j$} (.64,-1.86);
\end{tikzpicture}
```

```tikz fig-5
\begin{tikzcd}[column sep=3.6em,row sep=2.6em]
\operatorname{Map}(K,A)\arrow[r]\arrow[d]\arrow[dr,phantom,"\lrcorner"{pos=.19}] & *\arrow[d,"0"]\\
\operatorname{Map}(R,A)\arrow[r,"{\varphi\mapsto\varphi(f)}"',draw=teal!65!black,text=teal!65!black]& \lvert A\rvert
\end{tikzcd}
```

```tikz fig-6
\begin{tikzcd}[column sep=2.8em]
R\arrow[r,"\mu_f"]\arrow[d,equal]& R\arrow[r,"q"]\arrow[d,equal]&K\arrow[d,"\tau_{\le0}",draw=teal!65!black,text=teal!65!black]\\
R\arrow[r,"\mu_f"']& R\arrow[r,two heads,"\pi"']&R/(f)
\end{tikzcd}
```
