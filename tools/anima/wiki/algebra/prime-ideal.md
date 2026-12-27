+++
order = 2
catalog_order = 344
related = ["prime-spectrum", "residue-field", "closed-point", "vanishing-locus", "nilpotent"]
tags = ["GWFT", "GGK7"]
keywords = ["素理想回避引理", "prime avoidance", "素理想的原像", "contraction of a prime ideal"]

[[references]]
author = "The Stacks Project Authors"
title = "The spectrum of a ring"
url = "https://stacks.math.columbia.edu/tag/00DY"
lang = "en"
locators = [{ locator = "Section 10.17" }]

[[references]]
author = "The Stacks Project Authors"
title = "Prime avoidance"
url = "https://stacks.math.columbia.edu/tag/00DS"
lang = "en"
locators = [{ locator = "Lemma 10.15.2" }]

[[references]]
author = "The Stacks Project Authors"
title = "Irreducible components of spectra"
url = "https://stacks.math.columbia.edu/tag/00ER"
lang = "en"
locators = [{ locator = "Section 10.26" }]

[[references]]
author = "Julian Quast"
title = "Derived schemes"
url = "https://www.julianquast.de/files/dSch.pdf"
lang = "en"
locators = [{ locator = "§ 3" }]
+++

# 素理想

**素理想**把素数的整除性质推广到了交换环。若素数 $p$ 整除两个整数 $a,b$ 的乘积，就至少整除其中之一。由于理想 $(p)$ 恰由 $p$ 的倍数组成，这条性质有两种写法。
$$
\begin{aligned}
p\mid ab &\ \Longrightarrow\ p\mid a\ \lor\ p\mid b,\\
ab\in(p)&\ \Longrightarrow\ a\in(p)\ \lor\ b\in(p).
\end{aligned}
$$

第二行只用到了乘法和理想，换到别的交换环里也说得通。不过，单位理想 $(1)=\mathbb Z$ 也满足这个条件，因为所有整数都在其中。正如 $1$ 不算素数，我们也把单位理想排除在素理想之外。

## 定义

设 $A$ 是交换环，$\mathfrak p$ 是 $A$ 的真理想，即 $1\notin\mathfrak p$。若对任意 $f,g\in A$ 都有
$$
fg\in\mathfrak p\ \Longrightarrow\ f\in\mathfrak p\ \lor\ g\in\mathfrak p,
$$
就称 $\mathfrak p$ 为**素理想**。

## 等价刻画

**商环.** 记 $f$ 在 $A/\mathfrak p$ 中的像为 $\bar f$。元素 $f$ 属于 $\mathfrak p$，恰好意味着 $\bar f=0$。因此定义中的两项条件可以写成
$$
\bar 1\ne0,\qquad
\bar f\bar g=0\ \Longrightarrow\ \bar f=0\ \lor\ \bar g=0.
$$
也就是说，$\mathfrak p$ 是素理想当且仅当 $A/\mathfrak p$ 是整环。

**到域的同态.** 若 $\mathfrak p$ 是素理想，就能把 $A/\mathfrak p$ 嵌入它的分式域，得到复合
$$
A\twoheadrightarrow A/\mathfrak p\hookrightarrow\underbrace{\operatorname{Frac}(A/\mathfrak p)}_{\kappa(\mathfrak p)}.
$$
这里 $\kappa(\mathfrak p)$ 称为 $\mathfrak p$ 处的[[residue-field|剩余域]]。取商映射的核是 $\mathfrak p$，再与单射复合，核仍是 $\mathfrak p$。

反过来，设 $K$ 是域，$\mathfrak p$ 是环同态 $A\to K$ 的核。商环 $A/\mathfrak p$ 同构于这个同态的像，而像是 $K$ 的子环，因而是整环。所以 $A$ 的素理想恰好是从 $A$ 到域的环同态的核。

**补集.** 记 $S=A\setminus\mathfrak p$。将乘积条件写成逆否命题，就得到
$$
f,g\in S\ \Longrightarrow\ fg\in S.
$$
而 $1\notin\mathfrak p$ 正是说 $1\in S$。所以 $\mathfrak p$ 是素理想当且仅当 $S$ 是乘性子集。

## 例子

**整数环.** $\mathbb Z$ 的每个非零真理想都形如 $(n)$，其中 $n\ge 2$。若 $n=ab$ 且 $1<a,b<n$，则 $ab\in(n)$，但 $a,b$ 都不在 $(n)$ 中。因此非零素理想恰好是素数生成的理想。零理想也是素理想，因为 $\mathbb Z$ 是整环。

**两条坐标轴.** 交换环 $A$ 的素理想是[[prime-spectrum|素谱]] $\operatorname{Prim}(A)$ 的点。这个谱就是仿射概形 $\operatorname{Spec}A$ 的底空间。对理想 $I$，记
$$
V(I)=\{\mathfrak p\in\operatorname{Prim}(A)\mid I\subseteq\mathfrak p\}.
$$
这些集合是 Zariski 拓扑的全部闭集。若 $I=(f)$，就把 $V(I)$ 简记为 $V(f)$。点 $\mathfrak p$ 的闭包是 $V(\mathfrak p)$，即所有包含 $\mathfrak p$ 的素理想组成的集合。

设 $k$ 为域，取 $A=k[x,y]/(xy)$。由于 $xy=0$，每个素理想至少含有 $x,y$ 中的一个。因此每个点都在纵轴 $V(x)$ 或横轴 $V(y)$ 上。分别取商，得到
$$
\begin{aligned}
A/(x)&\cong k[y],\\
A/(y)&\cong k[x],\\
A/(x,y)&\cong k.
\end{aligned}
$$
前两个商环都是整环，所以 $(x)$ 和 $(y)$ 都是素理想。点 $(x)$ 的闭包是整条纵轴 $V(x)$，因而 $(x)$ 是纵轴的[[generic-point|泛点]]。同样，$(y)$ 是横轴的泛点。第三个商环是域，所以 $(x,y)$ 是极大理想，对应两轴的交点，也就是原点。原点在 $(x)$ 的闭包中，我们就说 $(x)$ [[specialization-generalization|特化]]到原点。

![虚线从纵轴的泛点 (x) 和横轴的泛点 (y) 分别指向两轴的交点 (x,y)。](#fig-1)
*向下的虚线表示纵轴泛点的特化，对应于 $(x)\subsetneq(x,y)$。向左的虚线表示横轴泛点的特化，对应于 $(y)\subsetneq(x,y)$。*

每条轴都不含另一条轴的泛点，所以两条轴都是全谱的真闭子集。它们的并却是全谱，故这个谱可约。此时零理想也不素，因为 $x,y$ 都非零，乘积却为零。

**只有一点的谱.** 零理想不素，谱就一定可约吗？

取 $B=k[t]/(t^2)$。由于 $t\ne0$ 而 $t^2=0$，零理想仍不素。可是每个素理想都含 $t$，而 $B/(t)\cong k$ 是域，所以 $(t)$ 已是极大理想。整个谱只有 $(t)$ 这一个点，因而不可约。

## 性质

**素理想的原像.** 设 $\varphi\colon A\to B$ 是环同态，$\mathfrak q$ 是 $B$ 的素理想。在 $\mathfrak q$ 处取值，得到同态 $\operatorname{ev}_{\mathfrak q}\colon B\to\kappa(\mathfrak q)$。它的核是 $\mathfrak q$，所以复合 $\operatorname{ev}_{\mathfrak q}\circ\varphi$ 的核是 $\varphi^{-1}(\mathfrak q)$。

![两条竖箭头是取商映射。下排先将左边的商环嵌入中间的商环，再嵌入剩余域。沿斜箭头可从 B 直接映到剩余域。](#fig-2)
*下排两条箭头都是单射。若 $\varphi(a)$ 在 $B/\mathfrak q$ 中的像为零，则 $a\in\varphi^{-1}(\mathfrak q)$，所以第一条箭头 $\bar\varphi$ 的核为零。第二条箭头是整环到分式域的嵌入。*

由于 $\kappa(\mathfrak q)$ 是域，复合的核 $\varphi^{-1}(\mathfrak q)$ 是素理想。因此 $\varphi$ 在素谱上诱导反向的映射
$$
\begin{aligned}
h\colon\operatorname{Prim}(B)&\longrightarrow\operatorname{Prim}(A),\\
\mathfrak q&\longmapsto\varphi^{-1}(\mathfrak q).
\end{aligned}
$$
要验证 $h$ 连续，取 $A$ 的理想 $I$，把 $\varphi(I)$ 在 $B$ 中生成的理想记为 $IB$。由
$$
I\subseteq\varphi^{-1}(\mathfrak q)
\ \Longleftrightarrow\ IB\subseteq\mathfrak q
$$
便知 $h^{-1}(V(I))=V(IB)$，所以闭集的原像仍是闭集。

**极大理想.** 非零交换环总有极大理想。模去极大理想得到域，所以极大理想都是素理想。那么极大理想的原像是否也极大？

沿嵌入 $\mathbb Z\hookrightarrow\mathbb Q$，域 $\mathbb Q$ 的极大理想 $(0)$ 的原像是 $\mathbb Z$ 的零理想。由于 $(0)\subsetneq(2)\subsetneq\mathbb Z$，这个原像并不极大。若只取极大理想作点，这里的 $h$ 就无从定义。

**素理想回避引理.** 设 $I$ 是交换环 $A$ 的理想，$\mathfrak p_1,\ldots,\mathfrak p_r$ 是 $A$ 的有限多个素理想。若对每个 $i$ 都能在 $I$ 中找到不属于 $\mathfrak p_i$ 的元素，就能在 $I$ 中找到一个同时避开所有这些素理想的元素。换言之，
$$
I\not\subseteq\mathfrak p_i\ (\forall i)
\ \Longrightarrow\
I\not\subseteq\bigcup_{i=1}^r\mathfrak p_i.
$$

**不可约闭集.** 两条坐标轴各有唯一的泛点。一般地，素谱中任意一点 $\mathfrak p$ 的闭包 $V(\mathfrak p)$ 都不可约。若两个闭集覆盖 $V(\mathfrak p)$，其中至少有一个含有 $\mathfrak p$，从而包含它的整个闭包。

反过来，给定非空不可约闭集 $C$，令
$$
\mathfrak p_C=\bigcap_{\mathfrak q\in C}\mathfrak q.
$$
若 $fg\in\mathfrak p_C$，则 $C\subseteq V(f)\cup V(g)$。由不可约性，$C$ 包含在其中一个闭集里，故 $f$ 或 $g$ 属于 $\mathfrak p_C$。又因为 $C$ 非空，$\mathfrak p_C$ 不含 $1$，所以它是素理想。

把 $C$ 写成 $V(I)$。由 $I\subseteq\mathfrak p_C$ 得 $V(\mathfrak p_C)\subseteq C$。反过来，$C$ 中的每个素理想都含有 $\mathfrak p_C$，所以 $C\subseteq V(\mathfrak p_C)$。这就证明了 $V(\mathfrak p_C)=C$。

另一方面，$\mathfrak p$ 本身就是 $V(\mathfrak p)$ 中最小的素理想，所以这些素理想的交是 $\mathfrak p$。于是素理想和非空不可约闭集之间有反序双射
$$
\mathfrak p\longmapsto V(\mathfrak p),\qquad
C\longmapsto\mathfrak p_C.
$$
每个非空不可约闭集 $C$ 都有唯一的泛点 $\mathfrak p_C$，所以素谱是[[sober-spatial|清醒空间]]。

## 关联

**局部化.** 在素理想 $\mathfrak p$ 处作[[ring-localization|局部化]]，就是以 $S=A\setminus\mathfrak p$ 中的元素作分母，得到局部环 $A_{\mathfrak p}=S^{-1}A$。

**[[nilpotent|幂零根]].** 交换环 $A$ 的所有素理想的交就是幂零根 $\operatorname{Nil}(A)$。把不可约闭集的判据用于整个谱，就知道谱不可约当且仅当 $\operatorname{Nil}(A)$ 是素理想。

在两条坐标轴的例子中，$(x)\cap(y)=(0)$，所以幂零根是零理想，它不素。在单点的例子中，幂零根是唯一的素理想 $(t)$。每个素理想都含有幂零根，所以模去幂零根作[[reduction|既约化]]不改变底空间。

**生象交换环的谱.** 从[[animated-commutative-ring|生象交换环]] $A$ 到普通域的同态只取决于 $\pi_0 A$。因此 $\operatorname{Spec}A$ 的底空间仍可用素理想描述，即
$$
|\operatorname{Spec}A|=\operatorname{Prim}(\pi_0 A).
$$
高阶同伦群则保留在导出结构层中。取 $f\in\pi_0 A$，相应的主开集 $D(f)$ 由不含 $f$ 的素理想组成。结构层在 $D(f)$ 上的截面环是 $A[f^{-1}]$，其第 $i$ 个同伦群为 $(\pi_i A)_f$。

## 补充

### 怎样找到同时避开这些素理想的元素？

设 $I$ 是交换环 $A$ 的理想，$\mathfrak p_1,\ldots,\mathfrak p_r$ 是 $A$ 的有限多个素理想，且对每个 $i$ 都有 $I\not\subseteq\mathfrak p_i$。去掉重复项和被其他素理想严格包含的项，并集不变。给余下的素理想重新编号。它们两两互不包含，所以只要 $j\ne i$，就能在 $\mathfrak p_j$ 中找到不属于 $\mathfrak p_i$ 的元素。结合对 $I$ 的假设，我们可以选取
$$
\begin{aligned}
a_i&\in I\setminus\mathfrak p_i,\\
b_{ij}&\in\mathfrak p_j\setminus\mathfrak p_i\quad(j\ne i).
\end{aligned}
$$
令
$$
c_i=a_i\prod_{j\ne i}b_{ij},\qquad c=\sum_i c_i.
$$
每个 $c_i$ 都是 $a_i$ 的倍数，所以 $c\in I$。固定 $i$，模去 $\mathfrak p_i$ 后，和式中只有第 $i$ 项非零。事实上，$c_i$ 的各个因子都不属于素理想 $\mathfrak p_i$，而每个 $c_j$（$j\ne i$）都有因子 $b_{ji}\in\mathfrak p_i$。因此 $c$ 同时避开了所有这些素理想。

# prime ideal

A **prime ideal** generalizes a divisibility property of prime numbers. If a prime number $p$ divides the product of two integers $a$ and $b$, it divides at least one of them. Since the multiples of $p$ form the ideal $(p)$, we can express this fact in either of two ways.
$$
\begin{aligned}
p\mid ab &\ \Longrightarrow\ p\mid a\ \lor\ p\mid b,\\
ab\in(p)&\ \Longrightarrow\ a\in(p)\ \lor\ b\in(p).
\end{aligned}
$$

The second line makes sense for an ideal in any commutative ring. The unit ideal $(1)=\mathbb Z$ also satisfies this condition, since it contains every integer. Just as we exclude $1$ from the primes, we exclude the unit ideal from the prime ideals.

## Definition

Let $\mathfrak p$ be a proper ideal of a commutative ring $A$, so $1\notin\mathfrak p$. We call $\mathfrak p$ a **prime ideal** if for all $f,g\in A$ we have
$$
fg\in\mathfrak p\ \Longrightarrow\ f\in\mathfrak p\ \lor\ g\in\mathfrak p.
$$

## Equivalent characterizations

**Quotient ring.** Write $\bar f$ for the image of $f$ in $A/\mathfrak p$. Since $f\in\mathfrak p$ means $\bar f=0$, the two conditions in the definition become
$$
\bar 1\ne0,\qquad
\bar f\bar g=0\ \Longrightarrow\ \bar f=0\ \lor\ \bar g=0.
$$
Thus $\mathfrak p$ is prime if and only if $A/\mathfrak p$ is an integral domain.

**Maps to fields.** If $\mathfrak p$ is prime, we can embed $A/\mathfrak p$ in its fraction field. This gives the composite
$$
A\twoheadrightarrow A/\mathfrak p\hookrightarrow\underbrace{\operatorname{Frac}(A/\mathfrak p)}_{\kappa(\mathfrak p)}.
$$
The field $\kappa(\mathfrak p)$ is the [[residue-field]] at $\mathfrak p$. The quotient map has kernel $\mathfrak p$, and composing with the embedding leaves the kernel unchanged.

Conversely, suppose $\mathfrak p$ is the kernel of a ring map $A\to K$ to a field. Then $A/\mathfrak p$ is isomorphic to the image of the map, which is a subring of $K$ and hence a domain. Thus the prime ideals of $A$ are exactly the kernels of ring maps from $A$ to fields.

**Complement.** Set $S=A\setminus\mathfrak p$. The contrapositive of the product condition reads
$$
f,g\in S\ \Longrightarrow\ fg\in S.
$$
The condition $1\notin\mathfrak p$ says that $1\in S$. Thus $\mathfrak p$ is prime if and only if $S$ is a multiplicative subset.

## Examples

**Integers.** Every nonzero proper ideal in $\mathbb Z$ has the form $(n)$ with $n\ge 2$. If $n=ab$ with $1<a,b<n$, then $ab\in(n)$ but neither factor belongs to $(n)$. Thus the nonzero prime ideals are precisely the ideals generated by prime numbers. The zero ideal is prime as well, since $\mathbb Z$ is a domain.

**The two coordinate axes.** The prime ideals of a commutative ring $A$ are the points of its [[prime-spectrum]] $\operatorname{Prim}(A)$, the underlying space of the affine scheme $\operatorname{Spec}A$. For an ideal $I$, set
$$
V(I)=\{\mathfrak p\in\operatorname{Prim}(A)\mid I\subseteq\mathfrak p\}.
$$
These are exactly the closed sets in the Zariski topology. For a principal ideal $I=(f)$, we write $V(f)$ for $V(I)$. The closure of a point $\mathfrak p$ is $V(\mathfrak p)$, the set of all primes containing $\mathfrak p$.

Let $k$ be a field and take $A=k[x,y]/(xy)$. Since $xy=0$, each prime contains at least one of $x,y$. Thus every point lies on the vertical axis $V(x)$ or the horizontal axis $V(y)$. The quotients are
$$
\begin{aligned}
A/(x)&\cong k[y],\\
A/(y)&\cong k[x],\\
A/(x,y)&\cong k.
\end{aligned}
$$
The first two quotients are domains, so $(x)$ and $(y)$ are prime. The closure of $(x)$ is the whole vertical axis $V(x)$, so $(x)$ is its [[generic-point|generic point]]. Similarly, $(y)$ is the generic point of the horizontal axis. The third quotient is a field, so $(x,y)$ is maximal. It represents the origin, where the axes meet. The origin lies in the closure of $(x)$, so we say that $(x)$ [[specialization-generalization|specializes]] to the origin.

![The generic points of the vertical and horizontal axes correspond to (x) and (y). Both specialize to the origin.](#fig-1)
*The downward arrow shows the specialization corresponding to $(x)\subsetneq(x,y)$. The leftward arrow corresponds to $(y)\subsetneq(x,y)$.*

Each axis misses the generic point of the other, so both are proper closed subsets. Together they cover the spectrum, which is therefore reducible. The zero ideal is not prime, since $x$ and $y$ are nonzero but $xy=0$.

**A one-point spectrum.** Must the spectrum be reducible whenever the zero ideal is not prime? In $B=k[t]/(t^2)$ we have $t\ne0$ and $t^2=0$, so the zero ideal again fails to be prime. But every prime contains $t$, and $(t)$ is already maximal because $B/(t)\cong k$ is a field. Thus $\operatorname{Prim}(B)$ has just one point $(t)$ and is irreducible.

## Properties

**Preimages of primes.** Let $\varphi\colon A\to B$ be a ring map and $\mathfrak q$ a prime ideal of $B$. Evaluation at $\mathfrak q$ gives a map $\operatorname{ev}_{\mathfrak q}\colon B\to\kappa(\mathfrak q)$ with kernel $\mathfrak q$. The composite $\operatorname{ev}_{\mathfrak q}\circ\varphi$ therefore has kernel $\varphi^{-1}(\mathfrak q)$.

![The vertical arrows are quotient maps. The two bottom arrows embed the first quotient in the second and the second in its fraction field. The diagonal is evaluation at the prime of B.](#fig-2)
*Both maps in the bottom row are injective. If $\varphi(a)$ vanishes in $B/\mathfrak q$, then $a\in\varphi^{-1}(\mathfrak q)$, so the induced map $\bar\varphi$ has zero kernel. The second map embeds a domain in its fraction field.*

Since $\kappa(\mathfrak q)$ is a field, the kernel $\varphi^{-1}(\mathfrak q)$ of the composite is prime. Thus $\varphi$ induces a map of spectra in the reverse direction,
$$
\begin{aligned}
h\colon\operatorname{Prim}(B)&\longrightarrow\operatorname{Prim}(A),\\
\mathfrak q&\longmapsto\varphi^{-1}(\mathfrak q).
\end{aligned}
$$
To see that $h$ is continuous, let $I$ be an ideal of $A$ and write $IB$ for the ideal generated by $\varphi(I)$ in $B$. The equivalence
$$
I\subseteq\varphi^{-1}(\mathfrak q)
\ \Longleftrightarrow\ IB\subseteq\mathfrak q
$$
gives $h^{-1}(V(I))=V(IB)$.

**Maximal ideals.** Every nonzero commutative ring has a maximal ideal. Every maximal ideal is prime, since the quotient is a field. Is the preimage of a maximal ideal still maximal?

Under the inclusion $\mathbb Z\hookrightarrow\mathbb Q$, the maximal ideal $(0)$ of $\mathbb Q$ pulls back to the zero ideal of $\mathbb Z$. Since $(0)\subsetneq(2)\subsetneq\mathbb Z$, this preimage is not maximal. If we took only maximal ideals as points, $h$ would be undefined here.

**Prime avoidance.** Let $I$ be an ideal of a commutative ring $A$ and let $\mathfrak p_1,\ldots,\mathfrak p_r$ be finitely many prime ideals of $A$. If for each $i$ we can find an element of $I$ outside $\mathfrak p_i$, then we can find a single element of $I$ outside all of them.
$$
I\not\subseteq\mathfrak p_i\ (\forall i)
\ \Longrightarrow\
I\not\subseteq\bigcup_{i=1}^r\mathfrak p_i.
$$

**Irreducible closed sets.** Each coordinate axis has a unique generic point. More generally, the closure $V(\mathfrak p)$ of a prime $\mathfrak p$ is irreducible. If two closed sets cover it, one contains $\mathfrak p$ and therefore all of $V(\mathfrak p)$.

Conversely, for a nonempty irreducible closed set $C$, put
$$
\mathfrak p_C=\bigcap_{\mathfrak q\in C}\mathfrak q.
$$
If $fg\in\mathfrak p_C$, then $C\subseteq V(f)\cup V(g)$. Since $C$ is irreducible, it lies in one of these two closed sets. Thus $f$ or $g$ belongs to $\mathfrak p_C$. The intersection excludes $1$ because $C$ is nonempty, so $\mathfrak p_C$ is prime.

Write $C=V(I)$. Since $I\subseteq\mathfrak p_C$, we have $V(\mathfrak p_C)\subseteq C$. Conversely, every prime in $C$ contains $\mathfrak p_C$, so $C\subseteq V(\mathfrak p_C)$. Hence $V(\mathfrak p_C)=C$.

On the other hand, $\mathfrak p$ is the smallest prime in $V(\mathfrak p)$ and hence the intersection of all the primes in it. This gives an order-reversing bijection between prime ideals and nonempty irreducible closed subsets,
$$
\mathfrak p\longmapsto V(\mathfrak p),\qquad
C\longmapsto\mathfrak p_C.
$$
Each nonempty irreducible closed set $C$ has a unique generic point $\mathfrak p_C$, so the spectrum is [[sober-spatial|sober]].

## Connections

**Localization.** To [[ring-localization|localize]] at a prime $\mathfrak p$, take the elements of $S=A\setminus\mathfrak p$ as denominators. This gives the local ring $A_{\mathfrak p}=S^{-1}A$.

**The [[nilpotent|nilradical]].** The intersection of all the prime ideals of $A$ is its nilradical $\operatorname{Nil}(A)$. Applying the criterion for irreducible closed sets to the whole spectrum shows that the spectrum is irreducible if and only if $\operatorname{Nil}(A)$ is prime.

On the union of the axes, $(x)\cap(y)=(0)$, so the nilradical is the zero ideal, which is not prime. In the one-point example the nilradical is the prime $(t)$. Since every prime contains the nilradical, passing to the [[reduction]] preserves the underlying space.

**The spectrum of an animated ring.** Maps from an [[animated-commutative-ring|animated commutative ring]] $A$ to ordinary fields depend only on $\pi_0 A$. Thus prime ideals still describe the underlying space,
$$
|\operatorname{Spec}A|=\operatorname{Prim}(\pi_0 A).
$$
The higher homotopy groups appear in the derived structure sheaf. For $f\in\pi_0 A$, the principal open $D(f)$ consists of the primes that do not contain $f$. The ring of sections over $D(f)$ is $A[f^{-1}]$, whose $i$th homotopy group is $(\pi_i A)_f$.

## Supplements

### How can one element avoid all the primes at once?

Let $I$ be an ideal of a commutative ring $A$, and let $\mathfrak p_1,\ldots,\mathfrak p_r$ be prime ideals with $I\not\subseteq\mathfrak p_i$ for every $i$. Discard repeated primes and those strictly contained in others. This leaves the union unchanged. Renumber the remaining primes. For each $i$, we can now find elements outside $\mathfrak p_i$ both in $I$ and in every other $\mathfrak p_j$. Choose
$$
\begin{aligned}
a_i&\in I\setminus\mathfrak p_i,\\
b_{ij}&\in\mathfrak p_j\setminus\mathfrak p_i\quad(j\ne i).
\end{aligned}
$$
Set
$$
c_i=a_i\prod_{j\ne i}b_{ij},\qquad c=\sum_i c_i.
$$
Each $c_i$ is a multiple of $a_i$, so $c\in I$. Fix $i$ and reduce the sum modulo $\mathfrak p_i$. Only the $i$th term survives. Indeed, no factor of $c_i$ belongs to the prime ideal $\mathfrak p_i$, whereas every $c_j$ with $j\ne i$ has a factor $b_{ji}\in\mathfrak p_i$. Thus $c$ avoids every prime in the original list.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[scale=1.0, >=Latex]
  \fill[teal!8, rounded corners=5pt] (-2.42,-1.57) rectangle (2.62,2.18);
  % Horizontal axis V(y)
  \draw[teal!65!black, very thick] (-2.15,0) -- (2.35,0);
  \node[above right, font=\small, text=teal!65!black] at (1.31,0.06) {$V(y)$};
  % Vertical axis V(x)
  \draw[teal!65!black, very thick] (0,-1.35) -- (0,1.95);
  \node[right, font=\small, text=teal!65!black] at (0.08,1.52) {$V(x)$};
  % Specialization dashed arrows toward origin
  \draw[->, red!62!black!80, dashed, thick] (1.36,-0.24) node[right, font=\small] {$(y)$} -- (0.24,-0.24);
  \draw[->, red!62!black!80, dashed, thick] (-0.24,1.25) node[above, font=\small] {$(x)$} -- (-0.24,0.24);
  % Origin closed point (x,y)
  \fill[red!62!black] (0,0) circle (2.5pt);
  \node[below left, font=\small, text=red!62!black] at (-0.06,-0.06) {$\mathfrak{m}=(x,y)$};
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzcd}[column sep=3.3em, row sep=2.4em]
A \arrow[r, "\varphi"] \arrow[d, two heads] & B \arrow[d, two heads] \arrow[dr, "{\operatorname{ev}_{\mathfrak{q}}}"] & \\
A/\varphi^{-1}(\mathfrak{q}) \arrow[r, hook, draw=teal!65!black, text=teal!65!black, "\bar{\varphi}"'] & B/\mathfrak{q} \arrow[r, hook] & \kappa(\mathfrak{q})
\end{tikzcd}
```
