+++
order = 1
catalog_order = 463
related = ["measure-and-caratheodory-extension", "lebesgue-measure", "measurable-function", "filtration-and-stopping-time", "independence-and-borel-cantelli"]
aliases = ["σ-域", "σ-field", "sigma-field"]
keywords = [
  "可测集", "可测映射", "集合代数", "algebra of sets", "Borel 集", "Borel σ-代数", "Borel sigma-algebra",
  "π-λ 定理", "pi-lambda theorem", "π-系", "π-system", "λ-系", "λ-system", "Dynkin 系", "Dynkin system",
]
passages = [
  { url = "/notes/from-beta-to-conditional-expectation/#radon-nikodym", order = 5 },
  { url = "/learning/stochastic.pdf#page=9", order = 81 },
  { url = "/learning/stochastic.pdf#page=10", order = 81 },
  { url = "/learning/stochastic.pdf#page=11", order = 81 },
  { url = "/learning/stochastic.pdf#page=12", order = 81 },
  { url = "/learning/stochastic.pdf#page=86", order = 112, example = true },
]

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=9"
zh = "随机过程与金融市场 PDF · 定义 1.1、1.2（σ-代数和可测空间）"
en = "Stochastic Processes and Financial Markets PDF · Definitions 1.1 and 1.2 (σ-algebras and measurable spaces)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=10"
zh = "随机过程与金融市场 PDF · 定义 1.4–1.6（生成族、Borel 集与 π-系）"
en = "Stochastic Processes and Financial Markets PDF · Definitions 1.4–1.6 (generators, Borel sets and π-systems)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=11"
zh = "随机过程与金融市场 PDF · 定义 1.7 和定理 1.8（λ-系与 Dynkin 定理）"
en = "Stochastic Processes and Financial Markets PDF · Definition 1.7 and Theorem 1.8 (λ-systems and Dynkin’s theorem)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=12"
zh = "随机过程与金融市场 PDF · 推论 1.9 和定义 1.10（测度的唯一性与可测映射）"
en = "Stochastic Processes and Financial Markets PDF · Corollary 1.9 and Definition 1.10 (uniqueness of measures and measurable maps)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=86"
zh = "随机过程与金融市场 PDF · 定义 3.10 和图 3.4（两次抛硬币所得的信息）"
en = "Stochastic Processes and Financial Markets PDF · Definition 3.10 and Figure 3.4 (information from two coin tosses)"

[[sources]]
collection = "notes"
url = "/zh/notes/from-beta-to-conditional-expectation/#radon-nikodym"
url_en = "/en/notes/from-beta-to-conditional-expectation/#radon-nikodym"
zh = "给定子 σ-代数的条件期望"
en = "Conditional expectation given a sub-σ-algebra"
+++

# σ-代数与可测空间

在概率论中，样本空间 $X$ 上的 **$\sigma$-代数**规定了 $X$ 的哪些子集是事件。例如，把一枚硬币一直抛下去，取所有由正面和反面组成的无穷序列为样本空间 $X$。从中挑出第 $n$ 次抛出正面的序列，记它们组成的集合为 $A_n$。如果每个 $A_n$ 都是事件，那么“正面出现无穷多次”也一定是事件吗？

从第 $m$ 次起至少抛出一次正面，意味着序列属于 $A_m,A_{m+1},\ldots$ 中的至少一个集合，反之亦然。这样的序列组成集合
$$
B_m=\bigcup_{n=m}^{\infty} A_n.
$$

正面若出现无穷多次，无论从哪一次算起，总还能看到正面。若正面只出现有限多次，就能找到一个起点，从此全是反面。因此，正面出现无穷多次，当且仅当序列属于每个 $B_m$，即属于
$$
\bigcap_{m=1}^{\infty} B_m.
$$

每个 $B_m$ 都是可列个事件的并，上式又取了这些集合的可列交。要保证所得的集合仍是事件，只需事件族对取补集和可列并封闭。

## 定义

设 $X$ 是集合。若子集族 $\mathcal F\subseteq\mathcal P(X)$ 满足以下条件，就称 $\mathcal F$ 为 $X$ 上的 **$\sigma$-代数**。

1. $X\in\mathcal F$。

2. 若 $A\in\mathcal F$，则 $A^c=X\setminus A\in\mathcal F$。

3. 若对每个 $n\ge1$ 都有 $A_n\in\mathcal F$，则 $\bigcup_{n=1}^{\infty}A_n\in\mathcal F$。

称 $\mathcal F$ 中的集合为**可测集**，称 $(X,\mathcal F)$ 为**可测空间**。

给定 $X$ 的一族子集 $\mathcal C$，包含 $\mathcal C$ 的最小 $\sigma$-代数称为由 $\mathcal C$ **生成的 $\sigma$-代数**，记作 $\sigma(\mathcal C)$。

## 等价刻画

在抛硬币的例子中，$B_m^c$ 表示从第 $m$ 次起全是反面。正面只出现有限多次，恰好意味着存在这样的起点 $m$。因此，先对所有 $B_m^c$ 取并，再取补集，就得到“正面出现无穷多次”这个事件。

一般地，由 De Morgan 律有
$$
\bigcap_{n=1}^\infty A_n=\Bigl(\bigcup_{n=1}^\infty A_n^c\Bigr)^c.
$$
所以 $\sigma$-代数对可列交也封闭。反过来，若一个集合族对取补集和可列交封闭，同理可知它对可列并也封闭。

**环的刻画.** 在幂集 $\mathcal P(X)$ 上，以交为乘法，以对称差为加法。集合 $A$ 与 $B$ 的和为
$$
A\triangle B=(A\setminus B)\cup(B\setminus A).
$$
这两种运算使 $\mathcal P(X)$ 成为 Boole 环。$X$ 上的 $\sigma$-代数恰好是含乘法单位元 $X$ 且对可列交封闭的子环。

事实上，$\sigma$-代数对取补集、有限交和有限并都封闭，因而对对称差也封闭。反过来，这样的子环含有 $X$，由 $A^c=X\triangle A$ 可知它对取补集封闭。再用可列交的封闭性就得到可列并的封闭性。

## 例子

**有限并与可列并.** 保留定义中的前两条，把第三条中的可列并换成有限并，就得到集合代数的定义。每个 $\sigma$-代数都对可列交封闭，集合代数却未必有这个性质。

例如，考虑 $[0,1)$ 中形如 $[a,b)$ 的子区间。这些区间的所有有限并连同空集组成集合族 $\mathcal A$。它含有 $[0,1)$，也对有限并封闭。要对这样的有限并取补集，可以把各区间的端点连同 $0,1$ 从小到大排列，将 $[0,1)$ 分成有限个左闭右开的小区间。原来的并由其中一些小区间组成，余下的小区间合起来就是补集。因此 $\mathcal A$ 是集合代数。

现在看 $\mathcal A$ 中的区间 $[0,1/n)$。随着 $n$ 增大，右端点趋于 $0$，所以
$$
\bigcap_{n=1}^\infty[0,1/n)=\{0\}.
$$
但 $\mathcal A$ 中每个非空的集合都含有正长度的区间，因而 $\{0\}\notin\mathcal A$。所以 $\mathcal A$ 不是 $\sigma$-代数。

**Borel 集.** 拓扑空间 $X$ 上由开集生成的 $\sigma$-代数称为 **Borel $\sigma$-代数**，记作 $\mathcal B(X)$，其中的集合称为 **Borel 集**。在 $\mathbb R^d$ 中，有理端点的开矩形构成可列基。每个开集都能写成这些矩形的可列并，所以只用这些矩形就能生成 $\mathcal B(\mathbb R^d)$。

在实直线上，只用闭半直线 $H_a=(-\infty,a]$ 就能生成全部 Borel 集。每个 $H_a$ 都是闭集，因而是 Borel 集。反过来，若 $a<b$，则
$$
\begin{aligned}(-\infty,b)&=\bigcup_{n=1}^\infty H_{b-1/n},\\ (a,b)&=(-\infty,b)\setminus H_a.\end{aligned}
$$
这样就得到了所有有界开区间，特别是构成可列基的有理端点开区间。于是
$$
\mathcal B(\mathbb R)=\sigma(\{H_a:a\in\mathbb R\}).
$$

## 性质

**生成的 $\sigma$-代数.** 设 $\mathfrak S$ 由 $X$ 上所有包含 $\mathcal C$ 的 $\sigma$-代数组成。由于 $\mathcal P(X)\in\mathfrak S$，$\mathfrak S$ 非空。把其中的 $\sigma$-代数取交，所得集合族仍包含 $\mathcal C$，也仍满足定义中的三条公理。它包含在 $\mathfrak S$ 的每个成员中，因而就是所求的最小 $\sigma$-代数，即
$$
\sigma(\mathcal C)=\bigcap_{\mathcal H\in\mathfrak S}\mathcal H.
$$

**可测映射.** 设 $(X,\mathcal F)$ 和 $(Y,\mathcal G)$ 是可测空间。若映射 $f\colon X\to Y$ 满足
$$
B\in\mathcal G\ \Longrightarrow\ f^{-1}(B)\in\mathcal F,
$$
就称 $f$ 为**可测映射**。

可测映射的复合仍然可测。设 $f$ 可测，$g$ 是从 $(Y,\mathcal G)$ 到 $(Z,\mathcal H)$ 的可测映射。对每个 $E\in\mathcal H$，都有 $g^{-1}(E)\in\mathcal G$，因而
$$
(g\circ f)^{-1}(E)=f^{-1}(g^{-1}(E))\in\mathcal F.
$$
恒等映射也可测，因此可测空间与[[measurable-function|可测映射]]构成经典范畴 $\mathsf{Meas}$。

**生成族判据.** 若 $\mathcal G=\sigma(\mathcal C)$，要判断 $f$ 是否可测，只需对每个 $B\in\mathcal C$ 验证 $f^{-1}(B)\in\mathcal F$。事实上，取原像与取补集、取并可交换，且 $f^{-1}(Y)=X$，所以
$$
\{B\subseteq Y:f^{-1}(B)\in\mathcal F\}
$$
是 $Y$ 上的 $\sigma$-代数。只要它包含 $\mathcal C$，就包含 $\mathcal G$。例如，连续映射下开集的原像是开集，所以给两个拓扑空间都配上 Borel $\sigma$-代数后，连续映射就成了可测映射。

**生成族上的取值.** 检验映射的可测性，只需检查生成族中的集合。要判断两个[[measure-and-caratheodory-extension|测度]]是否相等，也只需比较它们在生成族上的取值吗？

只抛两次硬币，用 $H$ 表示正面，$T$ 表示反面。设概率测度 $P$ 把全部概率平分给 $HH$ 和 $TT$，概率测度 $Q$ 把全部概率平分给 $HT$ 和 $TH$。记 $E_i$ 为第 $i$ 次抛出正面的事件。无论看第一次还是第二次，$P$ 和 $Q$ 给出的正面概率都相同。但在“两次都是正面”这个事件上，它们的取值不同。

$$
\begin{aligned}
P(E_i)&=Q(E_i)=1/2\quad(i=1,2),\\
P(E_1\cap E_2)&=1/2,\\
Q(E_1\cap E_2)&=0.
\end{aligned}
$$

这两个事件 $E_1,E_2$ 已经生成整个幂集。从 $E_1,E_1^c$ 中选一个集合，从 $E_2,E_2^c$ 中也选一个，再取交，就指定了两次抛掷的结果。四个单点集都能这样得到，任取其中若干个作并就能得到所有事件。

上例中的生成族 $\{E_1,E_2\}$ 不含 $E_1\cap E_2$。如果生成族对两两取交封闭，两个概率测度只要在生成族上一致，就在所有事件上一致。

为了说明这一点，先考察两个概率测度取值相同的事件组成的集合族。全空间在其中，因为它的概率总是 $1$。若其中两个事件有包含关系，用较大事件的概率减去较小事件的概率，就得到差集的概率。若其中一列事件两两不交，把它们的概率相加，就得到并集的概率。因此两个测度在这些差集和并集上仍然一致。

**$\pi$-系与 $\lambda$-系.** 设 $\mathcal P$ 是 $X$ 的一族子集。如果 $\mathcal P$ 对两两取交封闭，就称它为 **$\pi$-系**。

若 $X$ 的子集族 $\mathcal D$ 满足以下三条，就称它为 **$\lambda$-系**，也称 **Dynkin 系**。

1. $X\in\mathcal D$。

2. 若 $A,B\in\mathcal D$ 且 $A\subseteq B$，则 $B\setminus A\in\mathcal D$。

3. 若 $A_1,A_2,\ldots\in\mathcal D$ 两两不交，则 $\bigcup_{n=1}^\infty A_n\in\mathcal D$。

**Dynkin $\pi$-$\lambda$ 定理.** 对任意 $\pi$-系 $\mathcal P$ 和 $\lambda$-系 $\mathcal D$，都有
$$
\mathcal P\subseteq\mathcal D\ \Longrightarrow\ \sigma(\mathcal P)\subseteq\mathcal D.
$$

**证明.** 设 $\mathcal P\subseteq\mathcal D$。把所有包含 $\mathcal P$ 的 $\lambda$-系取交，所得集合族仍满足上面三条，因而是其中最小的 $\lambda$-系，记作 $\mathcal L$。于是 $\mathcal L\subseteq\mathcal D$。只要证明 $\mathcal L$ 是 $\sigma$-代数，它就必定包含 $\sigma(\mathcal P)$。

先证对任意 $A,B\in\mathcal L$ 都有 $A\cap B\in\mathcal L$。若 $A,B$ 都属于 $\mathcal P$，结论由 $\mathcal P$ 对两两取交封闭得到。现在分两步扩大它们的取值范围。

![从 A、B 都属于 π-系 P 出发。先让 B 取遍包含 P 的最小 λ-系 L，再让 A 也取遍 L。每一步的交集都在 L 中。](#fig-1)
*每行标出 $A$ 和 $B$ 各自的取值范围。箭头表示固定一个集合，扩大另一个集合的取值范围。每一步都要保证 $A\cap B\in\mathcal L$。*

用 $C$ 表示图中固定的那个集合。对每个 $C\in\mathcal L$，令
$$
\mathcal L_C=\{E\subseteq X:C\cap E\in\mathcal L\}.
$$
由于 $C\cap X=C$，有 $X\in\mathcal L_C$。若 $E,F\in\mathcal L_C$ 且 $E\subseteq F$，则 $C\cap E\subseteq C\cap F$，故

$$
\begin{aligned}
C\cap(F\setminus E)
&=(C\cap F)\setminus(C\cap E)\\
&\in\mathcal L.
\end{aligned}
$$

若 $E_n\in\mathcal L_C$ 两两不交，则 $C\cap E_n$ 也两两不交，所以

$$
C\cap\bigcup_n E_n=\bigcup_n(C\cap E_n)\in\mathcal L.
$$

因此 $\mathcal L_C$ 是 $\lambda$-系。

先固定 $A\in\mathcal P$。由于 $\mathcal P$ 对两两取交封闭，$\mathcal L_A$ 包含 $\mathcal P$。由 $\mathcal L$ 的最小性，$\mathcal L_A$ 也包含 $\mathcal L$。因此对每个 $B\in\mathcal L$ 都有 $A\cap B\in\mathcal L$。

现在固定 $B\in\mathcal L$。上一步的结论对每个 $A\in\mathcal P$ 都成立，所以 $\mathcal P\subseteq\mathcal L_B$。再用一次 $\mathcal L$ 的最小性，便得 $\mathcal L\subseteq\mathcal L_B$。这就证明了任意 $A,B\in\mathcal L$ 都满足 $A\cap B\in\mathcal L$。

由于 $\mathcal L$ 是 $\lambda$-系，对任意 $A\in\mathcal L$ 都有 $X\setminus A\in\mathcal L$。有了补集和有限交，就可以把一般的可列并写成可列不交并。给定 $A_1,A_2,\ldots\in\mathcal L$，从每个集合中去掉前面已经出现的点，令
$$
\begin{aligned}B_1&=A_1,\\ B_n&=A_n\cap\bigcap_{k=1}^{n-1} A_k^c\quad(n\ge2).\end{aligned}
$$
这些 $B_n$ 都在 $\mathcal L$ 中，两两不交，且与原来那列集合有相同的并。因此 $\mathcal L$ 对可列并封闭，确是 $\sigma$-代数。由 $\sigma(\mathcal P)$ 的最小性，
$$
\sigma(\mathcal P)\subseteq\mathcal L\subseteq\mathcal D.
$$

## 关联

**测度的唯一性.** 两个概率测度只要在生成全体事件的 $\pi$-系上一致，就在所有事件上一致。下面对总量相等的有限测度证明这一结论。设 $\mu,\nu$ 是 $(X,\mathcal F)$ 上的测度，且 $\mu(X)=\nu(X)<\infty$。令
$$
\mathcal D=\{A\in\mathcal F:\mu(A)=\nu(A)\}.
$$
两个测度的总量相等，故 $X\in\mathcal D$。若 $A,B\in\mathcal D$ 且 $A\subseteq B$，则 $B$ 是 $A$ 与 $B\setminus A$ 的不交并。由于两个测度的总量都有限，可以从 $B$ 的测度中减去 $A$ 的测度，得到
$$
\begin{aligned}\mu(B\setminus A)&=\mu(B)-\mu(A)\\&=\nu(B)-\nu(A)\\&=\nu(B\setminus A).\end{aligned}
$$
可列可加性又保证 $\mathcal D$ 对可列不交并封闭，所以 $\mathcal D$ 是 $\lambda$-系。若两个测度在生成 $\mathcal F$ 的 $\pi$-系 $\mathcal P$ 上一致，就有 $\mathcal P\subseteq\mathcal D$。由 Dynkin 定理，$\mathcal F=\sigma(\mathcal P)\subseteq\mathcal D$，所以 $\mu=\nu$。

例如，闭半直线 $H_a=(-\infty,a]$ 满足 $H_a\cap H_b=H_{\min(a,b)}$。所以实直线上的两个 Borel 概率测度只要在所有 $H_a$ 上相等，就在所有 Borel 集上相等。

在乘积空间中，两个可测矩形的交仍是可测矩形，

$$
(A\times B)\cap(C\times D)=(A\cap C)\times(B\cap D).
$$

又因为可测矩形生成乘积 $\sigma$-代数，两个概率测度只要在可测矩形上一致，就在整个乘积 $\sigma$-代数上一致。

**滤流.** 回到引言中无限次抛硬币的例子。单凭前 $n$ 次的结果就能判定的事件组成 $\sigma$-代数
$$
\mathcal F_n=\sigma(\{A_1,\ldots,A_n\}).
$$
和只抛两次硬币时一样，要指定前 $n$ 次的结果，只需对每个 $1\le i\le n$ 选定 $A_i$ 或 $A_i^c$，再取这 $n$ 个集合的交。只看前 $n$ 次的结果，能确定序列属于哪个交集，却无法区分同一交集里的两条序列。因此能判定的事件恰好是这些交集的并。

“正面出现无穷多次”属于由全部 $A_i$ 生成的 $\sigma$-代数，却不属于任何一个 $\mathcal F_n$。无论前 $n$ 次结果如何，后面都可以全是正面，也可以全是反面。单凭这 $n$ 次的结果，无法判定这个事件是否发生。

随着抛掷次数增加，已知的信息越来越多，$\mathcal F_n\subseteq\mathcal F_{n+1}$。一般地，随时间递增（允许相等）的一族子 $\sigma$-代数称为[[filtration-and-stopping-time|滤流]]（也称滤过）。

# σ-algebra and measurable space

In probability, a **$\sigma$-algebra** on a sample space $X$ specifies which subsets of $X$ are events. Imagine tossing a coin indefinitely. Let $X$ be the set of all infinite sequences of heads and tails, and let $A_n$ be the set of sequences with a head on toss $n$. If each $A_n$ is an event, must the set of sequences with infinitely many heads also be an event?

Pick a starting toss $m$. A sequence has at least one head on or after toss $m$ precisely when it belongs to at least one of the sets $A_m,A_{m+1},\ldots$. This gives the set
$$
B_m=\bigcup_{n=m}^{\infty}A_n.
$$

If there are infinitely many heads, we can start at any toss and still see a head. If there are only finitely many, every toss from some point on is a tail. Thus a sequence has infinitely many heads exactly when it belongs to every $B_m$. These sequences form the set
$$
\bigcap_{m=1}^{\infty} B_m.
$$

Each $B_m$ is a countable union of events, and we have taken a countable intersection of these unions. Closure under complements and countable unions alone guarantees that the resulting set is an event.

## Definition

Let $X$ be a set. A family $\mathcal F\subseteq\mathcal P(X)$ is a **$\sigma$-algebra** on $X$ if it satisfies the following conditions.

1. $X\in\mathcal F$.

2. If $A\in\mathcal F$, then $A^c=X\setminus A\in\mathcal F$.

3. If $A_n\in\mathcal F$ for each $n\ge1$, then $\bigcup_{n=1}^\infty A_n\in\mathcal F$.

The members of $\mathcal F$ are the **measurable sets**. The pair $(X,\mathcal F)$ is a **measurable space**.

The **$\sigma$-algebra generated by** a family $\mathcal C$ of subsets of $X$ is the smallest $\sigma$-algebra on $X$ containing $\mathcal C$. We denote it by $\sigma(\mathcal C)$.

## Equivalent characterizations

In the coin example, $B_m^c$ is the event of getting only tails from toss $m$ onwards. There are only finitely many heads exactly when such a starting point $m$ exists. Taking the union of the sets $B_m^c$ and then its complement gives the event of infinitely many heads.

In general, De Morgan's laws give
$$
\bigcap_{n=1}^\infty A_n=\Bigl(\bigcup_{n=1}^\infty A_n^c\Bigr)^c.
$$
Thus a $\sigma$-algebra is closed under countable intersections. Conversely, closure under complements and countable intersections gives closure under countable unions.

**Ring characterization.** On the power set $\mathcal P(X)$, take intersection as multiplication and symmetric difference as addition. The sum of $A$ and $B$ is
$$
A\triangle B=(A\setminus B)\cup(B\setminus A).
$$
These operations make $\mathcal P(X)$ a Boolean ring. The $\sigma$-algebras on $X$ are precisely its subrings that contain the multiplicative identity $X$ and are closed under countable intersections.

Indeed, a $\sigma$-algebra is closed under complements, finite intersections and finite unions, hence also under symmetric differences. Conversely, a subring containing $X$ is closed under complements since $A^c=X\triangle A$. If it is also closed under countable intersections, it is closed under countable unions.

## Examples

**Finite and countable unions.** If we keep the first two axioms and replace countable unions by finite unions in the third, we obtain the definition of an algebra of sets. An algebra of sets need not be closed under countable intersections.

On $[0,1)$ let $\mathcal A$ consist of the empty set and all finite unions of subintervals of the form $[a,b)$. It contains $[0,1)$ and is closed under finite unions. To take the complement of such a union, use the endpoints of its intervals, together with $0$ and $1$, to partition $[0,1)$ into finitely many intervals of the same form. The union consists of some of these pieces and its complement consists of the rest. Thus $\mathcal A$ is an algebra of sets.

Each interval $[0,1/n)$ belongs to $\mathcal A$. As $n$ increases, its right endpoint tends to $0$, so
$$
\bigcap_{n=1}^\infty[0,1/n)=\{0\}.
$$
But every nonempty member of $\mathcal A$ contains an interval of positive length. Thus $\{0\}\notin\mathcal A$, and $\mathcal A$ is not a $\sigma$-algebra.

**Borel sets.** The open sets of a topological space $X$ generate its **Borel $\sigma$-algebra** $\mathcal B(X)$. Its members are the **Borel sets**. In $\mathbb R^d$, open boxes with rational endpoints form a countable basis. Every open set is a countable union of such boxes, so they alone generate $\mathcal B(\mathbb R^d)$.

On the real line, the half-lines $H_a=(-\infty,a]$ generate all the Borel sets. Each $H_a$ is closed and hence Borel. Conversely, for $a<b$ we have
$$
\begin{aligned}(-\infty,b)&=\bigcup_{n=1}^\infty H_{b-1/n},\\ (a,b)&=(-\infty,b)\setminus H_a.\end{aligned}
$$
This recovers all bounded open intervals, including those with rational endpoints that form a countable basis. Hence
$$
\mathcal B(\mathbb R)=\sigma(\{H_a:a\in\mathbb R\}).
$$

## Properties

**Generated $\sigma$-algebras.** Let $\mathfrak S$ be the collection of all $\sigma$-algebras on $X$ containing $\mathcal C$. It is nonempty since $\mathcal P(X)\in\mathfrak S$. The intersection of its members contains $\mathcal C$ and satisfies all three axioms. Since it is contained in every member of $\mathfrak S$, it is the smallest $\sigma$-algebra containing $\mathcal C$. Thus
$$
\sigma(\mathcal C)=\bigcap_{\mathcal H\in\mathfrak S}\mathcal H.
$$

**Measurable maps.** Let $(X,\mathcal F)$ and $(Y,\mathcal G)$ be measurable spaces. A map $f\colon X\to Y$ is **measurable** if
$$
B\in\mathcal G\ \Longrightarrow\ f^{-1}(B)\in\mathcal F.
$$

The composite of two measurable maps is measurable. Indeed, suppose $f$ is measurable and $g$ is a measurable map from $(Y,\mathcal G)$ to $(Z,\mathcal H)$. For each $E\in\mathcal H$ we have $g^{-1}(E)\in\mathcal G$, so
$$
(g\circ f)^{-1}(E)=f^{-1}(g^{-1}(E))\in\mathcal F.
$$
Identity maps are also measurable, so measurable spaces and [[measurable-function|measurable maps]] form the ordinary category $\mathsf{Meas}$.

**Checking generators.** If $\mathcal G=\sigma(\mathcal C)$, we can test measurability of $f$ by checking that $f^{-1}(B)\in\mathcal F$ for every $B\in\mathcal C$. Indeed, preimages commute with complements and unions, and $f^{-1}(Y)=X$. Hence
$$
\{B\subseteq Y:f^{-1}(B)\in\mathcal F\}
$$
is a $\sigma$-algebra on $Y$. If it contains $\mathcal C$, it contains $\mathcal G$. For example, the preimage of an open set under a continuous map is open, so every continuous map is measurable when both spaces carry their Borel $\sigma$-algebras.

**Agreement on a generating family.** For measurability, checking the generators suffices. If two [[measure-and-caratheodory-extension|measures]] agree on a generating family, must they agree on every measurable set?

Consider two coin tosses, writing $H$ for heads and $T$ for tails. Let the probability measure $P$ split its mass equally between $HH$ and $TT$, and let $Q$ split its mass equally between $HT$ and $TH$. Write $E_i$ for the event of a head on toss $i$. The two measures agree on the probability of a head on each individual toss, but disagree on the probability of two heads.

$$
\begin{aligned}
P(E_i)&=Q(E_i)=1/2\quad(i=1,2),\\
P(E_1\cap E_2)&=1/2,\\
Q(E_1\cap E_2)&=0.
\end{aligned}
$$

The two events $E_1,E_2$ generate the entire power set. To specify an outcome, choose $E_1$ or $E_1^c$ for the first toss and $E_2$ or $E_2^c$ for the second, then intersect the two chosen sets. We can obtain all four singletons in this way, and every event is a union of singletons.

The generating family $\{E_1,E_2\}$ does not contain $E_1\cap E_2$. If a generating family is closed under pairwise intersections, two probability measures that agree on the family agree on every event.

To see why, consider the family of events on which two probability measures agree. It contains the whole space, since both measures give it probability $1$. For two nested events in the family, subtraction gives the probability of their difference. For a sequence of pairwise disjoint events in the family, addition gives the probability of their union. In each case the two measures still agree.

**$\pi$-systems and $\lambda$-systems.** A family $\mathcal P$ of subsets of $X$ is a **$\pi$-system** if it is closed under pairwise intersections.

A family $\mathcal D$ of subsets of $X$ is a **$\lambda$-system**, also called a **Dynkin system**, if it satisfies the following three conditions.

1. $X\in\mathcal D$.

2. If $A,B\in\mathcal D$ and $A\subseteq B$, then $B\setminus A\in\mathcal D$.

3. If $A_1,A_2,\ldots\in\mathcal D$ are pairwise disjoint, then $\bigcup_{n=1}^\infty A_n\in\mathcal D$.

**Dynkin's $\pi$-$\lambda$ theorem.** For any $\pi$-system $\mathcal P$ and $\lambda$-system $\mathcal D$ on $X$,
$$
\mathcal P\subseteq\mathcal D\ \Longrightarrow\ \sigma(\mathcal P)\subseteq\mathcal D.
$$

**Proof.** Suppose $\mathcal P\subseteq\mathcal D$. The intersection of all $\lambda$-systems containing $\mathcal P$ again satisfies the three conditions above. It is therefore the smallest such system, which we denote by $\mathcal L$. In particular, $\mathcal L\subseteq\mathcal D$. If we can show that $\mathcal L$ is a $\sigma$-algebra, it must contain $\sigma(\mathcal P)$.

We first show that $A\cap B\in\mathcal L$ for all $A,B\in\mathcal L$. This holds for $A,B\in\mathcal P$ since $\mathcal P$ is closed under pairwise intersections. We extend the range of $A$ and $B$ in two steps.

![Initially A and B both belong to the pi-system P. First B and then A can range over the smallest lambda-system L containing P. Their intersection stays in L throughout.](#fig-1)
*Each row shows the families from which we may choose $A$ and $B$. Each arrow extends one range while the other set stays fixed. At each step we want $A\cap B$ to remain in $\mathcal L$.*

Let $C$ denote the set held fixed in either step. For each $C\in\mathcal L$, define
$$
\mathcal L_C=\{E\subseteq X:C\cap E\in\mathcal L\}.
$$
Since $C\cap X=C$, we have $X\in\mathcal L_C$. If $E,F\in\mathcal L_C$ and $E\subseteq F$, then $C\cap E\subseteq C\cap F$, so

$$
\begin{aligned}
C\cap(F\setminus E)
&=(C\cap F)\setminus(C\cap E)\\
&\in\mathcal L.
\end{aligned}
$$

If the sets $E_n\in\mathcal L_C$ are pairwise disjoint, so are the sets $C\cap E_n$. Hence

$$
C\cap\bigcup_n E_n=\bigcup_n(C\cap E_n)\in\mathcal L.
$$

Thus $\mathcal L_C$ is a $\lambda$-system.

First fix $A\in\mathcal P$. Since $\mathcal P$ is closed under pairwise intersections, $\mathcal L_A$ contains $\mathcal P$. By the minimality of $\mathcal L$, the system $\mathcal L_A$ contains $\mathcal L$. Thus $A\cap B\in\mathcal L$ for every $B\in\mathcal L$.

Now fix $B\in\mathcal L$. Since the preceding argument works for every $A\in\mathcal P$, each such $A$ belongs to $\mathcal L_B$. Applying the minimality of $\mathcal L$ again gives $\mathcal L\subseteq\mathcal L_B$. Thus $A\cap B\in\mathcal L$ for all $A,B\in\mathcal L$.

Since $\mathcal L$ is a $\lambda$-system, it contains $X\setminus A$ whenever it contains $A$. With complements and finite intersections we can rewrite any countable union as a countable disjoint union. Given $A_1,A_2,\ldots\in\mathcal L$, remove from each set the points already covered by its predecessors. Set
$$
\begin{aligned}B_1&=A_1,\\ B_n&=A_n\cap\bigcap_{k=1}^{n-1} A_k^c\quad(n\ge2).\end{aligned}
$$
The $B_n$ belong to $\mathcal L$, are pairwise disjoint and have the same union as the $A_n$. Thus $\mathcal L$ is closed under countable unions and is a $\sigma$-algebra. By the minimality of $\sigma(\mathcal P)$,
$$
\sigma(\mathcal P)\subseteq\mathcal L\subseteq\mathcal D.
$$

## Connections

**Uniqueness of measures.** Two probability measures that agree on a generating $\pi$-system agree on every event. We prove this more generally for finite measures of equal total mass. Let $\mu,\nu$ be measures on $(X,\mathcal F)$ with $\mu(X)=\nu(X)<\infty$ and set
$$
\mathcal D=\{A\in\mathcal F:\mu(A)=\nu(A)\}.
$$
Since the measures have the same total mass, $X\in\mathcal D$. If $A,B\in\mathcal D$ and $A\subseteq B$, then $B$ is the disjoint union of $A$ and $B\setminus A$. Both measures are finite, so we can subtract the measure of $A$ from that of $B$ to obtain
$$
\begin{aligned}\mu(B\setminus A)&=\mu(B)-\mu(A)\\&=\nu(B)-\nu(A)\\&=\nu(B\setminus A).\end{aligned}
$$
Countable additivity gives closure under countable disjoint unions, so $\mathcal D$ is a $\lambda$-system. If the measures agree on a $\pi$-system $\mathcal P$ generating $\mathcal F$, then $\mathcal P\subseteq\mathcal D$. Dynkin's theorem gives $\mathcal F=\sigma(\mathcal P)\subseteq\mathcal D$, so $\mu=\nu$.

For example, the half-lines $H_a=(-\infty,a]$ satisfy $H_a\cap H_b=H_{\min(a,b)}$. Two Borel probability measures on the real line that agree on all $H_a$ therefore agree on every Borel set.

In a product space the intersection of two measurable rectangles is again a measurable rectangle,

$$
(A\times B)\cap(C\times D)=(A\cap C)\times(B\cap D).
$$

Since measurable rectangles generate the product $\sigma$-algebra, two probability measures that agree on these rectangles agree on the entire product $\sigma$-algebra.

**Filtrations.** Return to the infinite sequence of coin tosses. The events whose occurrence we can determine from the first $n$ tosses form the $\sigma$-algebra
$$
\mathcal F_n=\sigma(\{A_1,\ldots,A_n\}).
$$
As in the two-toss example, we can specify the first $n$ outcomes by choosing either $A_i$ or $A_i^c$ for each $1\le i\le n$ and intersecting the chosen sets. The first $n$ tosses tell us which of these intersections contains the sequence, but cannot distinguish sequences within the same intersection. The events we can determine are therefore precisely the unions of these intersections.

The event of infinitely many heads belongs to the $\sigma$-algebra generated by all the $A_i$, but to none of the $\mathcal F_n$. Any initial string of $n$ tosses can be followed by all heads or all tails. Thus an event can be measurable even if no finite number of observations tells us whether it occurs.

Each further toss adds information, so $\mathcal F_n\subseteq\mathcal F_{n+1}$. A nondecreasing family of sub-$\sigma$-algebras indexed by time is called a [[filtration-and-stopping-time|filtration]].

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[>=Stealth,font=\small]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \tikzset{entry/.style={rounded corners=3pt,draw=black!35,fill=black!3,minimum width=1.85cm,minimum height=0.68cm}}
  \node[entry] (a) at (0,0) {$A\in\mathcal P$};
  \node[entry] (b) at (2.18,0) {$B\in\mathcal P$};
  \node[entry] (a1) at (0,-1.35) {$A\in\mathcal P$};
  \node[entry,draw=sea,fill=sea!7,text=sea] (b1) at (2.18,-1.35) {$B\in\mathcal L$};
  \node[entry,draw=rust,fill=rust!7,text=rust] (a2) at (0,-2.7) {$A\in\mathcal L$};
  \node[entry,draw=sea,fill=sea!7,text=sea] (b2) at (2.18,-2.7) {$B\in\mathcal L$};
  \draw[->,thick,sea] (b.south) -- (b1.north);
  \draw[->,thick,rust] (a1.south) -- (a2.north);
  \node[font=\footnotesize] at (0,-0.675) {固定 $A$};
  \node[font=\footnotesize] at (2.18,-2.025) {固定 $B$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[>=Stealth,font=\small]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \tikzset{entry/.style={rounded corners=3pt,draw=black!35,fill=black!3,minimum width=1.85cm,minimum height=0.68cm}}
  \node[entry] (a) at (0,0) {$A\in\mathcal P$};
  \node[entry] (b) at (2.18,0) {$B\in\mathcal P$};
  \node[entry] (a1) at (0,-1.35) {$A\in\mathcal P$};
  \node[entry,draw=sea,fill=sea!7,text=sea] (b1) at (2.18,-1.35) {$B\in\mathcal L$};
  \node[entry,draw=rust,fill=rust!7,text=rust] (a2) at (0,-2.7) {$A\in\mathcal L$};
  \node[entry,draw=sea,fill=sea!7,text=sea] (b2) at (2.18,-2.7) {$B\in\mathcal L$};
  \draw[->,thick,sea] (b.south) -- (b1.north);
  \draw[->,thick,rust] (a1.south) -- (a2.north);
  \node[font=\footnotesize] at (0,-0.675) {Fix $A$};
  \node[font=\footnotesize] at (2.18,-2.025) {Fix $B$};
\end{tikzpicture}
```
