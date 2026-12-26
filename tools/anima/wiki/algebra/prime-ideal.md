+++
order = 2
catalog_order = 344
related = ["prime-spectrum", "residue-field", "closed-point", "vanishing-locus", "nilpotent"]
tags = ["GWFT", "GGK7"]
+++

# 素理想

素数 $p$ 若整除两个整数的乘积，就整除其中至少一个。整数 $a$ 能被 $p$ 整除，恰好是说 $a$ 属于理想 $(p)$。因此，素数的这条性质可以写成
$$
ab\in(p)\ \Longrightarrow\ a\in(p)\ \lor\ b\in(p).
$$

把 $(p)$ 换成整个整数环，右边的两个条件就总是成立。为了把这条性质推广到一般交换环，我们只考虑真理想。满足上述乘积条件的真理想就叫作**素理想**。

## 定义

设 $A$ 为交换环，$\mathfrak p$ 是 $A$ 的理想。若 $1\notin\mathfrak p$，且对任意 $f,g\in A$ 都有
$$
fg\in\mathfrak p\ \Longrightarrow\ f\in\mathfrak p\ \lor\ g\in\mathfrak p,
$$
就称 $\mathfrak p$ 为**素理想**。

## 等价刻画

在商环 $A/\mathfrak p$ 中，$1\notin\mathfrak p$ 保证 $1\ne 0$，乘积条件则说两个非零元的乘积仍然非零。因此 $\mathfrak p$ 是素理想，当且仅当 $A/\mathfrak p$ 是整环。

整环可以嵌入它的分式域。若 $\mathfrak p$ 是素理想，复合
$$
A\twoheadrightarrow A/\mathfrak p\hookrightarrow\underbrace{\operatorname{Frac}(A/\mathfrak p)}_{\kappa(\mathfrak p)}
$$
的核正是 $\mathfrak p$，其中 $\kappa(\mathfrak p)$ 是相应的[[residue-field|剩余域]]。反过来，若 $\mathfrak p$ 是某个到域的同态的核，商环就同构于这个域的子环，因而是整环。

还有一种说法。把乘积条件写成逆否命题，就得到 $A\setminus\mathfrak p$ 对乘法封闭。连同 $1\notin\mathfrak p$，这恰好是说 $A\setminus\mathfrak p$ 是乘性子集。

$A$ 的素理想组成[[prime-spectrum|素谱]] $\operatorname{Prim}(A)$，即仿射概形 $\operatorname{Spec}A$ 的底空间。点 $\mathfrak p$ 的闭包由所有包含 $\mathfrak p$ 的素理想组成。

## 例子

**整数环.** $\mathbb Z$ 的素理想除了素数生成的理想 $(p)$，还有零理想，因为 $\mathbb Z$ 本身就是整环。

**两条坐标轴.** 设 $k$ 是域。在 $A=k[x,y]/(xy)$ 中，$xy=0$，所以每个素理想都含有 $x$ 或 $y$。含 $x$ 的素理想组成纵轴 $V(x)$，含 $y$ 的组成横轴 $V(y)$。由
$$
A/(x)\cong k[y],\qquad A/(y)\cong k[x],\qquad A/(x,y)\cong k
$$
可知，$(x)$ 和 $(y)$ 分别是纵轴和横轴的[[generic-point|泛点]]，极大理想 $(x,y)$ 对应两轴的交点。包含关系 $(x)\subsetneq(x,y)$ 表示纵轴的泛点[[specialization-generalization|特化]]到原点。

![纵轴的泛点对应理想 (x)，横轴的泛点对应理想 (y)，它们都特化到原点。](#fig-1)
*虚线表示特化。原点对应的极大理想 $(x,y)$ 同时包含 $(x)$ 和 $(y)$。*

在这个例子中，零理想不素，因为 $x$ 和 $y$ 都非零，乘积却是零。两条坐标轴都是整个谱的真闭子集，合起来覆盖全谱，所以这个谱可约。

**只有一个点的谱.** 零理想不素，谱就一定可约吗？在 $B=k[t]/(t^2)$ 中，$t\ne0$ 而 $t^2=0$，因此零理想仍不素。可是每个素理想都含 $t$，且 $B/(t)=k$，所以 $\operatorname{Prim}(B)$ 只有一个点 $(t)$，是不可约的。

## 性质

**素理想的原像.** 给定环同态 $\varphi\colon A\to B$。在 $B$ 的素理想 $\mathfrak q$ 处取值，得到从 $B$ 到剩余域的同态。它与 $\varphi$ 的复合以 $\varphi^{-1}(\mathfrak q)$ 为核。

![将环同态依次与取商、嵌入剩余域复合。下方的单射从 A 对原像理想的商出发。](#fig-2)
*两条竖箭头都是取商映射。下方的 $\bar\varphi$ 是单射，因为 $\varphi(a)$ 在 $B/\mathfrak q$ 中为零恰好意味着 $a\in\varphi^{-1}(\mathfrak q)$。*

由域值点的刻画，这个原像也是素理想。于是 $\varphi$ 在素谱上诱导映射
$$
\begin{aligned}\operatorname{Prim}(B)&\longrightarrow\operatorname{Prim}(A),\\ \mathfrak q&\longmapsto\varphi^{-1}(\mathfrak q).\end{aligned}
$$
记包含理想 $I$ 的素理想所成的闭集为 $V(I)$。它的原像是 $V(IB)$，因而上面的映射连续。

**极大理想的原像未必极大.** 沿嵌入 $\mathbb Z\hookrightarrow\mathbb Q$，域 $\mathbb Q$ 的极大理想 $(0)$ 的原像是 $\mathbb Z$ 的零理想。这个理想是素理想，却不极大。如果只用极大理想，谱上的映射在这个例子中就没有定义。

**极大理想的存在与素理想回避引理.** 非零交换环至少有一个极大理想，因而也有素理想。对理想 $I$ 及有限个素理想 $\mathfrak p_1,\ldots,\mathfrak p_r$，素理想回避引理给出
$$
I\subseteq\bigcup_{i=1}^r\mathfrak p_i\quad\Longrightarrow\quad \exists i\in\{1,\ldots,r\},\quad I\subseteq\mathfrak p_i.
$$

**不可约闭集.** 在 $\operatorname{Prim}(A)$ 的 Zariski 拓扑中，闭集形如 $V(I)=\{\mathfrak p\mid I\subseteq\mathfrak p\}$。映射 $\mathfrak p\mapsto V(\mathfrak p)=\overline{\{\mathfrak p\}}$ 给出素理想与非空不可约闭集之间的反序双射。因此每个非空不可约闭集都有唯一的泛点，素谱是[[sober-spatial|清醒空间]]。

## 关联

**局部化与幂零根.** 取乘性子集 $S=A\setminus\mathfrak p$ 得局部环 $A_{\mathfrak p}=S^{-1}A$。全体素理想的交是幂零根 $\mathfrak N(A)$，所以[[reduction|既约化]]不改变素谱的底空间。若 $A\ne0$，由泛点的刻画可知，$\operatorname{Prim}(A)$ 不可约当且仅当 $\mathfrak N(A)$ 是素理想。在上述单点的例子中，$B$ 的幂零根正是 $(t)$。

**生象交换环的谱.** 可以把[[animated-commutative-ring|生象交换环]]写成保持有限积的函子 $A\colon\mathsf{Poly}_{\mathbb Z}^{\mathrm{op}}\to\mathsf{An}$，其中 $\mathsf{Poly}_{\mathbb Z}$ 由有限变元的整系数多项式环组成。$\operatorname{Spec}A$ 的底空间是 $\operatorname{Prim}(\pi_0 A)$，高阶同伦群则反映在导出结构层中。

# prime ideal

If a prime number $p$ divides a product of two integers, it divides at least one factor. Divisibility by $p$ means membership in the ideal $(p)$, so we can write this property as
$$
ab\in(p)\ \Longrightarrow\ a\in(p)\text{ or }b\in(p).
$$

If we replace $(p)$ by the entire ring of integers, both conditions on the right hold automatically. In extending the property to arbitrary commutative rings, we therefore restrict attention to proper ideals. A proper ideal satisfying this product condition is a **prime ideal**.

## Definition

An ideal $\mathfrak p$ of a commutative ring $A$ is a **prime ideal** if $1\notin\mathfrak p$ and for every $f,g\in A$ we have
$$
fg\in\mathfrak p\ \Longrightarrow\ f\in\mathfrak p\ \lor\ g\in\mathfrak p.
$$

## Equivalent characterizations

In the quotient $A/\mathfrak p$, the condition $1\notin\mathfrak p$ ensures that $1\ne0$. The product condition says that the product of two nonzero elements is nonzero. Thus $\mathfrak p$ is prime if and only if $A/\mathfrak p$ is an integral domain.

A domain embeds in its fraction field. When $\mathfrak p$ is prime, the composite
$$
A\twoheadrightarrow A/\mathfrak p\hookrightarrow\underbrace{\operatorname{Frac}(A/\mathfrak p)}_{\kappa(\mathfrak p)}
$$
has kernel $\mathfrak p$. Here $\kappa(\mathfrak p)$ is the corresponding [[residue-field]]. Conversely, if $\mathfrak p$ is the kernel of a map to a field, the quotient is isomorphic to a subring of that field, hence is a domain.

Taking the contrapositive of the product condition gives a further criterion. The complement $A\setminus\mathfrak p$ is closed under multiplication and contains $1$, which is to say that it is a multiplicative subset.

The prime ideals of $A$ form the [[prime-spectrum]] $\operatorname{Prim}(A)$, the underlying space of the affine scheme $\operatorname{Spec}A$. The closure of a point $\mathfrak p$ consists of the primes containing $\mathfrak p$.

## Examples

**Integers.** Besides the ideals $(p)$ generated by prime numbers, $\mathbb Z$ has the zero ideal as a prime ideal since $\mathbb Z$ itself is a domain.

**The two coordinate axes.** Let $k$ be a field. In $A=k[x,y]/(xy)$ the relation $xy=0$ forces every prime to contain $x$ or $y$. The primes containing $x$ form the vertical axis $V(x)$ and those containing $y$ form the horizontal axis $V(y)$. The quotients
$$
A/(x)\cong k[y],\qquad A/(y)\cong k[x],\qquad A/(x,y)\cong k
$$
identify $(x)$ and $(y)$ as the [[generic-point|generic points]] of the vertical and horizontal axes, respectively, and $(x,y)$ as their intersection. The inclusion $(x)\subsetneq(x,y)$ describes [[specialization-generalization|specialization]] from the generic point of the vertical axis to the origin.

![The generic points of the vertical and horizontal axes correspond to (x) and (y). Both specialize to the origin.](#fig-1)
*The dashed arrows indicate specialization. The maximal ideal $(x,y)$ at the origin contains both $(x)$ and $(y)$.*

The zero ideal is not prime since $x$ and $y$ are nonzero but $xy=0$. The two axes are proper closed subsets whose union is the whole spectrum, so the spectrum is reducible.

**A one-point spectrum.** Must the spectrum be reducible whenever the zero ideal is not prime? In $B=k[t]/(t^2)$ we have $t\ne0$ and $t^2=0$, so the zero ideal again fails to be prime. But every prime contains $t$, and $B/(t)=k$. Thus $\operatorname{Prim}(B)$ has just one point $(t)$ and is irreducible.

## Properties

**Preimages of primes.** Let $\varphi\colon A\to B$ be a ring map. A prime $\mathfrak q$ of $B$ gives an evaluation map to its residue field. Composing with $\varphi$ gives a map with kernel $\varphi^{-1}(\mathfrak q)$.

![The ring map is followed by passage to the quotient and then to the residue field. The lower left quotient embeds in the lower middle ring.](#fig-2)
*Both vertical arrows are quotient maps. The induced map $\bar\varphi$ is injective because $\varphi(a)$ vanishes in $B/\mathfrak q$ exactly when $a\in\varphi^{-1}(\mathfrak q)$.*

By the field criterion, this preimage is prime. On underlying spaces the induced map of spectra is
$$
\begin{aligned}\operatorname{Prim}(B)&\longrightarrow\operatorname{Prim}(A),\\ \mathfrak q&\longmapsto\varphi^{-1}(\mathfrak q).\end{aligned}
$$
It is continuous because the preimage of $V(I)$ is $V(IB)$, where $V(I)$ consists of the primes containing $I$.

**Preimages of maximal ideals.** The inclusion $\mathbb Z\hookrightarrow\mathbb Q$ pulls the maximal ideal $(0)$ of $\mathbb Q$ back to the zero ideal of $\mathbb Z$. This ideal is prime but not maximal. Restricting to maximal ideals would leave the map of spectra undefined here.

**Maximal ideals and prime avoidance.** Every nonzero commutative ring has a maximal ideal and hence a prime ideal. For an ideal $I$ and finitely many primes $\mathfrak p_1,\ldots,\mathfrak p_r$, prime avoidance gives
$$
I\subseteq\bigcup_{i=1}^r\mathfrak p_i\quad\Longrightarrow\quad \exists i\in\{1,\ldots,r\},\quad I\subseteq\mathfrak p_i.
$$

**Irreducible closed subsets.** In the Zariski topology on $\operatorname{Prim}(A)$ the closed subsets are $V(I)=\{\mathfrak p\mid I\subseteq\mathfrak p\}$. The map $\mathfrak p\mapsto V(\mathfrak p)=\overline{\{\mathfrak p\}}$ gives an order-reversing bijection between primes and nonempty irreducible closed sets. Each such set therefore has a unique generic point, making the spectrum [[sober-spatial|sober]].

## Connections

**Localization and the nilradical.** Taking $S=A\setminus\mathfrak p$ gives the local ring $A_{\mathfrak p}=S^{-1}A$. All primes contain their intersection, the nilradical $\mathfrak N(A)$, so [[reduction]] preserves the underlying space. For $A\ne0$, the description of generic points shows that $\operatorname{Prim}(A)$ is irreducible if and only if $\mathfrak N(A)$ is prime. In the one-point example above, the nilradical of $B$ is $(t)$.

**The spectrum of an animated ring.** One can describe an [[animated-commutative-ring|animated commutative ring]] as a finite-product-preserving functor $A\colon\mathsf{Poly}_{\mathbb Z}^{\mathrm{op}}\to\mathsf{An}$, where $\mathsf{Poly}_{\mathbb Z}$ consists of polynomial rings in finitely many variables over $\mathbb Z$. The underlying space of $\operatorname{Spec}A$ is $\operatorname{Prim}(\pi_0 A)$. The derived structure sheaf retains the higher homotopy groups.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[scale=1.0, >=Latex]
  \fill[teal!8, rounded corners=5pt] (-2.55,-1.65) rectangle (3.38,2.25);
  % Horizontal axis V(y)
  \draw[teal!65!black, very thick] (-2.15,0) -- (2.35,0);
  \node[above right, font=\small, text=teal!65!black] at (0.85,0.06) {$V(y):\ \eta_x=(y)$};
  % Vertical axis V(x)
  \draw[teal!65!black, very thick] (0,-1.35) -- (0,1.95);
  \node[right, font=\small, text=teal!65!black] at (0.08,1.52) {$V(x):\ \eta_y=(x)$};
  % Specialization dashed arrows toward origin
  \draw[->, red!62!black!80, dashed, thick] (1.15,-0.22) -- (0.24,-0.22);
  \draw[->, red!62!black!80, dashed, thick] (-0.24,1.15) -- (-0.24,0.24);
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
