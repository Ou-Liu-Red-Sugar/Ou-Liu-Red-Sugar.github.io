+++
order = 1
catalog_order = 463
related = ["measure-and-caratheodory-extension", "lebesgue-measure", "measurable-function", "filtration-and-stopping-time", "independence-and-borel-cantelli"]
aliases = ["σ-域", "σ-field", "sigma-field"]
keywords = ["Borel σ-代数", "可测集", "π-λ 定理", "Dynkin 系", "Dynkin system"]
passages = [
  { url = "/notes/from-beta-to-conditional-expectation/#radon-nikodym", order = 5 },
  { url = "/learning/stochastic.pdf#page=9", order = 81 },
]

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=9"
zh = "随机过程与金融市场 PDF"
en = "Stochastic Processes and Financial Markets PDF"
+++

# σ-代数与可测空间

在概率论中，样本空间 $X$ 上的 **$\sigma$-代数**规定了 $X$ 的哪些子集是事件。设想把一枚硬币一直抛下去。这时 $X$ 由所有可能的正反面序列组成。把其中第 $n$ 次抛出正面的序列挑出来，所得的集合记作 $A_n$。若所选的 $\sigma$-代数包含每个 $A_n$，那么“正面出现无穷多次”也一定是事件吗？

先看从第 $m$ 次起是否至少有一次抛出正面。符合这个条件的序列恰好属于 $A_m,A_{m+1},\ldots$ 中的至少一个集合。因此，这个事件可以写成
$$
B_m=\bigcup_{n=m}^{\infty} A_n.
$$

若正面出现无穷多次，无论从哪一次算起，都还能看到正面。若正面只出现有限多次，从某一次起就再也看不到正面了。所以一条序列中有无穷多个正面，当且仅当它属于每个 $B_m$。这样的序列组成集合
$$
\bigcap_{m=1}^{\infty} B_m.
$$

这个交集的补集由那些从某一次起全是反面的序列组成。由于“从第 $m$ 次起全是反面”就是 $B_m^c$，这个补集可以写成各个 $B_m^c$ 的可列并。$\sigma$-代数对取补集和可列并封闭，再取一次补集就得到“正面出现无穷多次”这个事件。

## 定义

设 $X$ 是集合。若子集族 $\mathcal F\subseteq\mathcal P(X)$ 满足以下条件，就称 $\mathcal F$ 为 $X$ 上的 **$\sigma$-代数**。

1. $X\in\mathcal F$。

2. 若 $A\in\mathcal F$，则 $A^c=X\setminus A\in\mathcal F$。

3. 若对每个 $n\ge1$ 都有 $A_n\in\mathcal F$，则 $\bigcup_{n=1}^{\infty}A_n\in\mathcal F$。

称 $\mathcal F$ 中的集合为**可测集**，称 $(X,\mathcal F)$ 为**可测空间**。

给定 $X$ 的一族子集 $\mathcal C$，包含 $\mathcal C$ 的最小 $\sigma$-代数称为由 $\mathcal C$ **生成的 $\sigma$-代数**，记作 $\sigma(\mathcal C)$。

## 等价刻画

引言中用补集和可列并表示了可列交。一般地，由 De Morgan 律有
$$
\bigcap_{n=1}^\infty A_n=\Bigl(\bigcup_{n=1}^\infty A_n^c\Bigr)^c.
$$
所以 $\sigma$-代数对可列交也封闭。反过来，若已知对补集和可列交封闭，同样可推出对可列并封闭。

**环的刻画.** 在幂集 $\mathcal P(X)$ 上，以交为乘法，以对称差为加法。集合 $A$ 与 $B$ 的和为
$$
A\triangle B=(A\setminus B)\cup(B\setminus A).
$$
这两种运算使 $\mathcal P(X)$ 成为 Boole 环。$X$ 上的 $\sigma$-代数恰好是含乘法单位元 $X$ 且对可列交封闭的子环。

事实上，$\sigma$-代数对取补集、有限交和有限并都封闭，因而对对称差也封闭。反过来，这样的子环含有 $X$，由 $A^c=X\triangle A$ 可知它对取补集封闭。再用可列交的封闭性就得到可列并的封闭性。

## 例子

**有限并与可列并.** 若把定义中的可列并换成有限并，得到的集合族称为集合代数。它还对可列交封闭吗？

在 $[0,1)$ 上，设 $\mathcal A$ 由空集和形如 $[a,b)$ 的子区间的所有有限并组成。它含有 $[0,1)$，也对有限并封闭。再看补集。给定有限个这样的区间，把它们的端点连同 $0,1$ 从小到大排列，就能把 $[0,1)$ 分成有限个左闭右开的小区间。原来的并由其中一些小区间组成，余下的小区间合起来就是补集。因此 $\mathcal A$ 是集合代数。然而
$$
\bigcap_{n=1}^\infty[0,1/n)=\{0\}.
$$
$\mathcal A$ 中的每个非空集合都含有正长度的区间，故 $\{0\}\notin\mathcal A$。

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

**生成的 $\sigma$-代数.** 为什么存在包含 $\mathcal C$ 的最小 $\sigma$-代数？记 $X$ 上所有包含 $\mathcal C$ 的 $\sigma$-代数所成的集合为 $\mathfrak S$。由于 $\mathcal P(X)\in\mathfrak S$，$\mathfrak S$ 非空。把其中所有的 $\sigma$-代数取交，所得集合族仍包含 $\mathcal C$，也仍满足定义中的三条公理。它包含在 $\mathfrak S$ 的每个成员中，故
$$
\sigma(\mathcal C)=\bigcap_{\mathcal H\in\mathfrak S}\mathcal H.
$$

**可测映射.** 设 $(X,\mathcal F)$ 和 $(Y,\mathcal G)$ 是可测空间。若映射 $f\colon X\to Y$ 满足
$$
B\in\mathcal G\ \Longrightarrow\ f^{-1}(B)\in\mathcal F,
$$
就称 $f$ 为**可测映射**。

设 $f$ 可测，$g$ 是从 $(Y,\mathcal G)$ 到 $(Z,\mathcal H)$ 的可测映射。对每个 $E\in\mathcal H$，都有 $g^{-1}(E)\in\mathcal G$，因而
$$
(g\circ f)^{-1}(E)=f^{-1}(g^{-1}(E))\in\mathcal F.
$$
所以 $g\circ f$ 可测。恒等映射也可测，因此可测空间与可测映射构成经典范畴 $\mathsf{Meas}$。

**生成族判据.** 若 $\mathcal G=\sigma(\mathcal C)$，要判断 $f$ 是否可测，只需对每个 $B\in\mathcal C$ 验证 $f^{-1}(B)\in\mathcal F$。事实上，取原像与取补集、取并交换，且 $f^{-1}(Y)=X$，所以
$$
\{B\subseteq Y:f^{-1}(B)\in\mathcal F\}
$$
是 $Y$ 上的 $\sigma$-代数。只要它包含 $\mathcal C$，就包含 $\mathcal G$。例如，连续映射下开集的原像是开集，所以给两个拓扑空间都配上 Borel $\sigma$-代数后，连续映射就成了可测映射。

**Dynkin $\pi$-$\lambda$ 定理.** 判断两个[[measure-and-caratheodory-extension|测度]]是否相等，也只需检查它们在生成族上的取值吗？

考虑只抛两次硬币的情形，用 $H$ 表示正面，$T$ 表示反面。一个概率测度给 $HH$ 和 $TT$ 各分配一半的概率，另一个给 $HT$ 和 $TH$ 各分配一半。记 $E_1$ 为“第一次的结果是正面”，$E_2$ 为“第二次的结果是正面”。在两个测度下，$E_1$ 和 $E_2$ 的概率都是 $1/2$。

要指定两次抛掷的结果，第一次选 $E_1$ 或 $E_1^c$，第二次选 $E_2$ 或 $E_2^c$，再把选出的两个集合取交。这样就能得到四个单点集，所以 $E_1,E_2$ 生成整个幂集。可是“两次都抛出正面”这个事件 $E_1\cap E_2$ 在第一个测度下的概率是 $1/2$，在第二个测度下却是 $0$。

这里的生成族没有包含两个事件的交。假设两个概率测度在某个生成族上一致。如果这个生成族还对两两取交封闭，能否断定这两个测度相等？要从生成族推到所有可测集，还得处理可列并。若一列事件两两不交，求它们的并的概率时就可以把各项概率相加。下面的定理把两种运算联系起来，一种是两两取交，另一种是取可列不交并。

设 $\mathcal P,\mathcal D$ 是 $X$ 的两个子集族。若 $\mathcal P$ 对两两取交封闭，就称它为 **$\pi$-系**。若 $\mathcal D$ 含有 $X$，对可列不交并封闭，并且当 $A,B\in\mathcal D$ 且 $A\subseteq B$ 时有 $B\setminus A\in\mathcal D$，就称它为 **$\lambda$-系**，也称 **Dynkin 系**。

Dynkin 定理断言，对这样的 $\pi$-系和 $\lambda$-系，
$$
\mathcal P\subseteq\mathcal D\ \Longrightarrow\ \sigma(\mathcal P)\subseteq\mathcal D.
$$

**证明.** 设 $\mathcal P\subseteq\mathcal D$。把所有包含 $\mathcal P$ 的 $\lambda$-系取交，得到其中最小的一个，记作 $\mathcal L$。于是 $\mathcal L\subseteq\mathcal D$。只要证明 $\mathcal L$ 是 $\sigma$-代数，它就必定包含 $\sigma(\mathcal P)$。我们先证明 $\mathcal L$ 对两两取交封闭。

![从 A、B 都属于 π-系 P 出发。先让 B 取遍包含 P 的最小 λ-系 L，再让 A 也取遍 L。每一步的交集都在 L 中。](#fig-1)
*第一行中，$\mathcal P$ 对两两取交封闭，故 $A\cap B\in\mathcal L$。要让 $A,B$ 都能取遍 $\mathcal L$ 而交集仍属于 $\mathcal L$，先固定 $A$，再固定 $B$。*

图中两步要回答同一个问题。固定 $C\in\mathcal L$ 后，哪些集合与 $C$ 的交仍在 $\mathcal L$ 中？为此，令
$$
\mathcal L_C=\{E\subseteq X:C\cap E\in\mathcal L\}.
$$
由于 $C\cap X=C$，有 $X\in\mathcal L_C$。与 $C$ 取交保持包含关系和不交性，也与作差、取并交换，因此 $\mathcal L_C$ 也是 $\lambda$-系。

先固定 $A\in\mathcal P$。由于 $\mathcal P$ 对两两取交封闭，$\mathcal L_A$ 包含 $\mathcal P$。由 $\mathcal L$ 的最小性，$\mathcal L_A$ 包含 $\mathcal L$。这就证明了对每个 $B\in\mathcal L$ 都有 $A\cap B\in\mathcal L$。

现在固定 $B\in\mathcal L$。刚才的结论对所有 $A\in\mathcal P$ 都成立，所以 $\mathcal L_B$ 包含 $\mathcal P$。再用一次 $\mathcal L$ 的最小性，便得 $\mathcal L\subseteq\mathcal L_B$。这就证明了任意 $A,B\in\mathcal L$ 都满足 $A\cap B\in\mathcal L$。

由于 $\mathcal L$ 是 $\lambda$-系，对任意 $A\in\mathcal L$ 都有 $X\setminus A\in\mathcal L$。有了补集和有限交，就可以把一般的可列并写成可列不交并。给定 $A_1,A_2,\ldots\in\mathcal L$，从每个集合中去掉前面已经出现的点，令
$$
\begin{aligned}B_1&=A_1,\\ B_n&=A_n\cap\bigcap_{k=1}^{n-1} A_k^c\quad(n\ge2).\end{aligned}
$$
这些 $B_n$ 都在 $\mathcal L$ 中，两两不交，且与原来那列集合有相同的并。因此 $\mathcal L$ 对可列并封闭，确是 $\sigma$-代数。由 $\sigma(\mathcal P)$ 的最小性，
$$
\sigma(\mathcal P)\subseteq\mathcal L\subseteq\mathcal D.
$$

## 关联

**测度的唯一性.** 设 $\mu,\nu$ 是 $(X,\mathcal F)$ 上的测度，且 $\mu(X)=\nu(X)<\infty$。考虑
$$
\mathcal D=\{A\in\mathcal F:\mu(A)=\nu(A)\}.
$$
两个测度的总量相等，故 $X\in\mathcal D$。若 $A,B\in\mathcal D$ 且 $A\subseteq B$，则 $B$ 是 $A$ 与 $B\setminus A$ 的不交并。由于两个测度的总量都有限，可以从 $B$ 的测度中减去 $A$ 的测度，得到
$$
\begin{aligned}\mu(B\setminus A)&=\mu(B)-\mu(A)\\&=\nu(B)-\nu(A)\\&=\nu(B\setminus A).\end{aligned}
$$
可列可加性又保证 $\mathcal D$ 对可列不交并封闭，所以 $\mathcal D$ 是 $\lambda$-系。若两个测度在生成 $\mathcal F$ 的 $\pi$-系 $\mathcal P$ 上一致，就有 $\mathcal P\subseteq\mathcal D$。由 Dynkin 定理，$\mathcal F=\sigma(\mathcal P)\subseteq\mathcal D$，所以 $\mu=\nu$。

例如，闭半直线 $H_a=(-\infty,a]$ 满足 $H_a\cap H_b=H_{\min(a,b)}$。于是实直线上的两个 Borel 概率测度只要在所有 $H_a$ 上相等，就在所有 Borel 集上相等。在乘积空间上，可测矩形也对两两取交封闭，且生成乘积 $\sigma$-代数，因而两个概率测度只要在可测矩形上一致，就在整个乘积 $\sigma$-代数上一致。

**滤流.** 回到引言中无限次抛硬币的例子。只知道前 $n$ 次的结果时，我们能判断哪些事件是否发生？这些事件组成的 $\sigma$-代数是
$$
\mathcal F_n=\sigma(\{A_1,\ldots,A_n\}).
$$
和只抛两次硬币时一样，要指定前 $n$ 次的结果，只需对每个 $1\le i\le n$ 选定 $A_i$ 或 $A_i^c$，再取这 $n$ 个集合的交。每个交集里的序列都有相同的前 $n$ 项。只看这 $n$ 项，无法区分同一个交集里的两条序列，所以能判断的事件恰好是这些交集的并。

“正面出现无穷多次”不属于任何一个 $\mathcal F_n$。无论前 $n$ 次结果如何，后面可以全是正面，也可以全是反面。但这个事件属于由全部 $A_n$ 生成的 $\sigma$-代数。

随着抛掷次数增加，已知的信息越来越多，$\mathcal F_n\subseteq\mathcal F_{n+1}$。一般地，随时间递增（允许相等）的一族子 $\sigma$-代数称为[[filtration-and-stopping-time|滤流]]（也称滤过）。

# σ-algebra and measurable space

In probability, a **$\sigma$-algebra** on a sample space $X$ specifies which subsets of $X$ count as events. Imagine tossing a coin indefinitely. Here $X$ consists of all possible sequences of heads and tails. Let $A_n$ be the set of sequences with a head on toss $n$. Choose a $\sigma$-algebra containing all the $A_n$. Must it also contain the set of sequences with infinitely many heads?

Fix $m$. A sequence has at least one head on or after toss $m$ precisely when it belongs to at least one of the sets $A_m,A_{m+1},\ldots$. This event is
$$
B_m=\bigcup_{n=m}^{\infty}A_n.
$$

If there are infinitely many heads, we can start at any toss and still see a head. If there are only finitely many heads, all tosses from some point on are tails. Thus a sequence has infinitely many heads exactly when it belongs to $B_m$ for every $m$. The set of all such sequences is
$$
\bigcap_{m=1}^{\infty} B_m.
$$

A sequence lies in the complement of this intersection precisely when all tosses from some point on are tails. If we fix the starting toss $m$, this condition describes $B_m^c$. Allowing all starting points gives the countable union of the sets $B_m^c$. Since a $\sigma$-algebra is closed under complements and countable unions, taking the complement once more gives the event we wanted.

## Definition

Let $X$ be a set. A family $\mathcal F\subseteq\mathcal P(X)$ is a **$\sigma$-algebra** on $X$ if it satisfies the following conditions.

1. $X\in\mathcal F$.

2. If $A\in\mathcal F$, then $A^c=X\setminus A\in\mathcal F$.

3. If $A_n\in\mathcal F$ for each $n\ge1$, then $\bigcup_{n=1}^\infty A_n\in\mathcal F$.

The members of $\mathcal F$ are the **measurable sets**. The pair $(X,\mathcal F)$ is a **measurable space**.

The **$\sigma$-algebra generated by** a family $\mathcal C$ of subsets of $X$ is the smallest $\sigma$-algebra on $X$ containing $\mathcal C$. We denote it by $\sigma(\mathcal C)$.

## Equivalent characterizations

In the coin example we expressed a countable intersection in terms of complements and a countable union. In general, De Morgan's laws give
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

**Finite and countable unions.** Replacing countable unions by finite unions in the definition gives an algebra of sets. Is it still closed under countable intersections?

On $[0,1)$ let $\mathcal A$ consist of the empty set and all finite unions of subintervals of the form $[a,b)$. It contains $[0,1)$ and is closed under finite unions. To take the complement of such a union, use the endpoints of its intervals, together with $0$ and $1$, to partition $[0,1)$ into finitely many half-open intervals. The union consists of some of these pieces and its complement consists of the rest. Thus $\mathcal A$ is an algebra of sets. Yet
$$
\bigcap_{n=1}^\infty[0,1/n)=\{0\}.
$$
Every nonempty member of $\mathcal A$ contains an interval of positive length, so $\{0\}\notin\mathcal A$.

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

**Generated $\sigma$-algebras.** Why is there a smallest $\sigma$-algebra containing $\mathcal C$? Let $\mathfrak S$ be the collection of all $\sigma$-algebras on $X$ containing $\mathcal C$. It is nonempty since $\mathcal P(X)\in\mathfrak S$. The intersection of all members of $\mathfrak S$ still contains $\mathcal C$ and satisfies all three axioms. It is contained in every member of $\mathfrak S$, so
$$
\sigma(\mathcal C)=\bigcap_{\mathcal H\in\mathfrak S}\mathcal H.
$$

**Measurable maps.** Let $(X,\mathcal F)$ and $(Y,\mathcal G)$ be measurable spaces. A map $f\colon X\to Y$ is **measurable** if
$$
B\in\mathcal G\ \Longrightarrow\ f^{-1}(B)\in\mathcal F.
$$

Suppose $f$ is measurable and $g$ is a measurable map from $(Y,\mathcal G)$ to $(Z,\mathcal H)$. For each $E\in\mathcal H$ we have $g^{-1}(E)\in\mathcal G$, so
$$
(g\circ f)^{-1}(E)=f^{-1}(g^{-1}(E))\in\mathcal F.
$$
Thus $g\circ f$ is measurable. Identity maps are also measurable, so measurable spaces and measurable maps form the ordinary category $\mathsf{Meas}$.

**Checking generators.** If $\mathcal G=\sigma(\mathcal C)$, we can test measurability of $f$ by checking that $f^{-1}(B)\in\mathcal F$ for every $B\in\mathcal C$. Indeed, preimages commute with complements and unions, and $f^{-1}(Y)=X$. Hence
$$
\{B\subseteq Y:f^{-1}(B)\in\mathcal F\}
$$
is a $\sigma$-algebra on $Y$. If it contains $\mathcal C$, it contains $\mathcal G$. For example, the preimage of an open set under a continuous map is open, so every continuous map is measurable when both spaces carry their Borel $\sigma$-algebras.

**Dynkin's $\pi$-$\lambda$ theorem.** If two [[measure-and-caratheodory-extension|measures]] agree on a generating family, must they agree on every measurable set?

Consider just two coin tosses, writing $H$ for heads and $T$ for tails. One probability measure splits its mass equally between $HH$ and $TT$, while another splits its mass equally between $HT$ and $TH$. Let $E_1$ be the event of a head on the first toss and $E_2$ the event of a head on the second. Both measures assign probability $1/2$ to each of these events.

To specify an outcome, choose $E_1$ or $E_1^c$ for the first toss and $E_2$ or $E_2^c$ for the second, then intersect the two chosen sets. This gives all four singletons, so $E_1$ and $E_2$ generate the entire power set. Yet $E_1\cap E_2$, the event of two heads, has probability $1/2$ under the first measure and $0$ under the second.

The generating family in this example does not contain the intersection of its two members. What if two probability measures agree on a generating family closed under pairwise intersections? To extend agreement to all measurable sets, we also have to handle countable unions. Countable additivity applies to pairwise disjoint sets. The following theorem relates closure under pairwise intersections to closure under countable disjoint unions.

Let $\mathcal P$ and $\mathcal D$ be families of subsets of $X$. We call $\mathcal P$ a **$\pi$-system** if it is closed under pairwise intersections. We call $\mathcal D$ a **$\lambda$-system** or **Dynkin system** if it contains $X$, is closed under countable disjoint unions and contains $B\setminus A$ whenever $A,B\in\mathcal D$ and $A\subseteq B$.

For such a $\pi$-system and $\lambda$-system, Dynkin's theorem states that
$$
\mathcal P\subseteq\mathcal D\ \Longrightarrow\ \sigma(\mathcal P)\subseteq\mathcal D.
$$

**Proof.** Suppose $\mathcal P\subseteq\mathcal D$. The intersection of all $\lambda$-systems containing $\mathcal P$ is the smallest such system, denoted by $\mathcal L$. In particular, $\mathcal L\subseteq\mathcal D$. If we can show that $\mathcal L$ is a $\sigma$-algebra, it must contain $\sigma(\mathcal P)$. We first show that $\mathcal L$ is closed under pairwise intersections.

![Initially A and B both belong to the pi-system P. First B and then A can range over the smallest lambda-system L containing P. Their intersection stays in L throughout.](#fig-1)
*In the first row, $A\cap B\in\mathcal L$ because $\mathcal P$ is closed under pairwise intersections. To extend this conclusion to all $A,B\in\mathcal L$, first fix $A$ and then fix $B$.*

Both steps in the diagram involve the same question. Once we fix $C\in\mathcal L$, which sets $E$ satisfy $C\cap E\in\mathcal L$? Consider the family
$$
\mathcal L_C=\{E\subseteq X:C\cap E\in\mathcal L\}.
$$
Since $C\cap X=C$, we have $X\in\mathcal L_C$. Intersecting with $C$ preserves inclusions and disjointness and commutes with differences and unions. Hence $\mathcal L_C$ is itself a $\lambda$-system.

First fix $A\in\mathcal P$. Since $\mathcal P$ is closed under pairwise intersections, $\mathcal L_A$ contains $\mathcal P$. By the minimality of $\mathcal L$, the system $\mathcal L_A$ contains $\mathcal L$. Thus $A\cap B\in\mathcal L$ for every $B\in\mathcal L$.

Now fix $B\in\mathcal L$. The previous conclusion holds for every $A\in\mathcal P$, so $\mathcal L_B$ contains $\mathcal P$. Applying the minimality of $\mathcal L$ again gives $\mathcal L\subseteq\mathcal L_B$. Thus $A\cap B\in\mathcal L$ for all $A,B\in\mathcal L$.

Since $\mathcal L$ is a $\lambda$-system, it contains $X\setminus A$ whenever it contains $A$. With complements and finite intersections we can rewrite any countable union as a countable disjoint union. Given $A_1,A_2,\ldots\in\mathcal L$, remove from each set the points already covered by its predecessors. Set
$$
\begin{aligned}B_1&=A_1,\\ B_n&=A_n\cap\bigcap_{k=1}^{n-1} A_k^c\quad(n\ge2).\end{aligned}
$$
The $B_n$ belong to $\mathcal L$, are pairwise disjoint and have the same union as the $A_n$. Thus $\mathcal L$ is closed under countable unions and is a $\sigma$-algebra. By the minimality of $\sigma(\mathcal P)$,
$$
\sigma(\mathcal P)\subseteq\mathcal L\subseteq\mathcal D.
$$

## Connections

**Uniqueness of measures.** Let $\mu,\nu$ be measures on $(X,\mathcal F)$ with $\mu(X)=\nu(X)<\infty$. Consider
$$
\mathcal D=\{A\in\mathcal F:\mu(A)=\nu(A)\}.
$$
Since the measures have the same total mass, $X\in\mathcal D$. If $A,B\in\mathcal D$ and $A\subseteq B$, then $B$ is the disjoint union of $A$ and $B\setminus A$. Both measures are finite, so we can subtract the measure of $A$ from that of $B$ to obtain
$$
\begin{aligned}\mu(B\setminus A)&=\mu(B)-\mu(A)\\&=\nu(B)-\nu(A)\\&=\nu(B\setminus A).\end{aligned}
$$
Countable additivity gives closure under countable disjoint unions, so $\mathcal D$ is a $\lambda$-system. If the measures agree on a $\pi$-system $\mathcal P$ generating $\mathcal F$, then $\mathcal P\subseteq\mathcal D$. Dynkin's theorem gives $\mathcal F=\sigma(\mathcal P)\subseteq\mathcal D$, so $\mu=\nu$.

For example, the half-lines $H_a=(-\infty,a]$ satisfy $H_a\cap H_b=H_{\min(a,b)}$. Two Borel probability measures on the real line that agree on all $H_a$ therefore agree on every Borel set. Measurable rectangles are also closed under pairwise intersections and generate the product $\sigma$-algebra. Hence two probability measures that agree on these rectangles agree on the entire product $\sigma$-algebra.

**Filtrations.** Return to the infinite sequence of coin tosses. The events whose occurrence we can determine from the first $n$ tosses form the $\sigma$-algebra
$$
\mathcal F_n=\sigma(\{A_1,\ldots,A_n\}).
$$
As in the two-toss example, we can specify the first $n$ outcomes by choosing either $A_i$ or $A_i^c$ for each $1\le i\le n$ and intersecting the chosen sets. All sequences in one such intersection agree on the first $n$ tosses. Since these tosses cannot distinguish any two sequences in the same intersection, the events we can decide at this point are precisely the unions of such intersections.

The event of infinitely many heads belongs to none of the $\mathcal F_n$. Any first $n$ tosses can be followed by all heads or all tails. Yet the event belongs to the $\sigma$-algebra generated by all the $A_n$.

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
