+++
order = 2
catalog_order = 464
related = ["sigma-algebra-and-measurable-space", "lebesgue-measure", "product-measure-and-fubini-tonelli", "independence-and-borel-cantelli"]
aliases = ["Carathéodory 扩张定理", "Carathéodory 延拓定理", "Carathéodory's extension theorem"]
keywords = [
  "可数可加性", "可列可加性", "测度空间", "可列次可加性", "计数测度", "Dirac 测度",
  "预测度", "premeasure", "外测度", "outer measure", "Carathéodory 可测性条件",
  "σ-有限测度", "sigma-finite",
  "从下连续性", "下连续性", "continuity from below",
  "从上连续性", "上连续性", "continuity from above",
]
passages = [
  { url = "/learning/stochastic.pdf#page=13", order = 82 },
  { url = "/learning/stochastic.pdf#page=17", order = 84 },
]

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=13"
zh = "随机过程与金融市场 PDF · 定义 1.12（测度）"
en = "Stochastic Processes and Financial Markets PDF · Definition 1.12 (measure)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=17"
zh = "随机过程与金融市场 PDF · 定理 1.23（Carathéodory 扩张定理）"
en = "Stochastic Processes and Financial Markets PDF · Theorem 1.23 (Carathéodory's extension theorem)"
+++

# 测度与 Carathéodory 延拓

测度给可测集指定大小。若把可测集 $E$ 分成两个不相交的可测集，这两部分的测度之和就应当等于 $E$ 的测度。

设 $X=\{a,b\}$，只给定空集的测度为 $0$，$X$ 的测度为 $1$。若想把这个测度延拓到 $X$ 的所有子集上，可以把质量平分给两点，也可以全给 $a$。单凭总量，分不出两点各占多少。不过，我们能给单点的测度找一个上界。

在已知测度的集合中，能盖住 $\{a\}$ 的只有 $X$。由于 $\{a\}\subseteq X$，把测度延拓到幂集后，$\{a\}$ 的测度至多是 $1$。对 $\{b\}$ 也是如此。两个上界能同时取到吗？如果两个单点集的测度都是 $1$，它们的并 $X$ 的测度就得是 $2$。

Carathéodory 延拓也从覆盖入手。给定 $X$ 的任意子集 $E$，用一列已知大小的集合覆盖它，再把这些集合的大小加起来。对所有这样的覆盖取总和的下确界，就得到 $E$ 的外测度。

在两点的例子中，两个单点集的外测度都是 $1$，可见外测度对不交并未必可加。要从外测度得到测度，可以用一个集合 $A$ 把 $E$ 分成两部分，一部分在 $A$ 内，另一部分在 $A$ 外。我们要找出这样的 $A$，使得无论怎样选取 $E$，这两部分的外测度之和都等于 $E$ 的外测度。

## 定义

设 $(X,\mathcal F)$ 是[[sigma-algebra-and-measurable-space|可测空间]]。若映射 $\mu\colon\mathcal F\to[0,\infty]$ 满足 $\mu(\varnothing)=0$，且对任意一列两两不交的集合 $A_1,A_2,\ldots\in\mathcal F$ 都有
$$
\mu\!\left(\bigsqcup_{n=1}^{\infty} A_n\right)=\sum_{n=1}^{\infty}\mu(A_n),
$$
就称 $\mu$ 为**测度**，称 $(X,\mathcal F,\mu)$ 为**测度空间**。上式所表示的性质称为**可列可加性**。

若 $\mu(X)<\infty$，称 $\mu$ 为**有限测度**。若 $\mu(X)=1$，称它为**概率测度**。若有一列 $E_m\in\mathcal F$ 满足
$$
X=\bigcup_{m=1}^{\infty}E_m,\qquad \mu(E_m)<\infty,
$$
称 $\mu$ 为 **$\sigma$-有限测度**。

**预测度.** 设 $\mathcal A$ 是 $X$ 上的集合环，即含空集且对有限并和差集封闭的子集族。若它还含 $X$，就称它为集合代数。

集合环未必对可列并封闭。设 $\mu_0\colon\mathcal A\to[0,\infty]$ 满足 $\mu_0(\varnothing)=0$。若对 $\mathcal A$ 中任意一列两两不交的集合，只要它们的并仍属于 $\mathcal A$，$\mu_0$ 就满足可列可加性，则称 $\mu_0$ 为**预测度**。若 $X$ 可由一列满足 $\mu_0(E_m)<\infty$ 的 $E_m\in\mathcal A$ 覆盖，就称 $\mu_0$ 为 **$\sigma$-有限的**。

**外测度.** 若映射 $\mu^*\colon\mathcal P(X)\to[0,\infty]$ 满足 $\mu^*(\varnothing)=0$，具有单调性且满足可列次可加性，就称 $\mu^*$ 为**外测度**。后两个条件分别指对任意 $E\subseteq B\subseteq X$ 和任意一列子集 $B_n\subseteq X$ 有
$$
\begin{aligned}\mu^*(E)&\le\mu^*(B),\\\mu^*\!\left(\bigcup_n B_n\right)&\le\sum_n\mu^*(B_n).\end{aligned}
$$

设 $\mu_0$ 是集合环 $\mathcal A$ 上的预测度，且 $X$ 可由 $\mathcal A$ 中的一列集合覆盖。对任意 $E\subseteq X$，记 $\mathscr C(E)$ 为所有满足下列条件的序列 $(A_n)_{n\ge1}$ 所成的集合。
$$
A_n\in\mathcal A,\qquad E\subseteq\bigcup_{n=1}^{\infty}A_n.
$$
由 $\mu_0$ 诱导的外测度定义为
$$
\mu^*(E)=\inf_{(A_n)\in\mathscr C(E)}\sum_{n=1}^{\infty}\mu_0(A_n).
$$

**Carathéodory 可测性条件.** 给定外测度 $\mu^*$ 和子集 $A\subseteq X$。若对每个 $E\subseteq X$ 都有
$$
\mu^*(E)=\mu^*(E\cap A)+\mu^*(E\setminus A),
$$
则称 $A$ 为 **$\mu^*$-可测集**。记所有这样的集合所成的集合族为 $\mathcal M(\mu^*)$。

## 例子

**两点上的测度.** 回到 $X=\{a,b\}$。取 $\mathcal A=\{\varnothing,X\}$ 和 $\mu_0(X)=1$。每个非空集合的覆盖都要用到 $X$，用一次就够了，故非空集合的外测度都是 $1$。用 $E=X$ 检验 $\{a\}$，得到
$$
\mu^*(X)=1<2=\mu^*(\{a\})+\mu^*(\{b\}).
$$
两个单点集都不满足可测性条件，所以 $\mathcal M(\mu^*)=\sigma(\mathcal A)=\mathcal A$。在这个例子里，Carathéodory 的构造没有增加可测集。

若把全部质量给 $a$，仍能得到幂集上的延拓。这就是 $a$ 处的 **Dirac 测度**。一般地，在可测空间 $(X,\mathcal F)$ 中固定 $x\in X$，令
$$
\delta_x(A)=\mathbf 1_A(x),\qquad A\in\mathcal F.
$$
一列两两不交的集合中至多有一个含 $x$，所以 $\delta_x$ 可列可加。

**计数测度.** 在 $\mathcal P(X)$ 上，**计数测度**把有限集 $A$ 的测度 $\#(A)$ 定为 $A$ 的元素个数，对无限集则取值 $\infty$。由于测度有限的集合恰是有限集，计数测度是 $\sigma$-有限的当且仅当 $X$ 至多可数。

## 性质

**覆盖给出的上界.** 设 $A,B$ 可测且 $A\subseteq B$。由不交分解 $B=A\sqcup(B\setminus A)$ 得到**单调性** $\mu(A)\le\mu(B)$。若一列可测集 $A_n$ 覆盖可测集 $E$，依次去掉 $E$ 外和前面已覆盖的部分，令
$$
B_n=(E\cap A_n)\setminus\bigcup_{j<n}A_j.
$$
这些集合两两不交，并集是 $E$，故
$$
\mu(E)=\sum_n\mu(B_n)\le\sum_n\mu(A_n).
$$
取 $E=\bigcup_n A_n$，就得到**可列次可加性**。特别地，可列个零测集的并仍是零测集。

若 $E$ 和各个 $A_n$ 都属于集合环 $\mathcal A$，这个分解还可以用来估计预测度。集合环对有限交封闭，因为 $U\cap V=U\setminus(U\setminus V)$。构造每个 $B_n$ 只用到有限交、有限并和差集，所以 $B_n\in\mathcal A$。这些集合的并恰好是 $E$，也在环中，因此可以用预测度的可列可加性。对所有覆盖取下确界，得到 $\mu_0(E)\le\mu^*(E)$。反过来，用 $E$ 自己覆盖 $E$ 就得到相反的不等式。于是
$$
\mu^*(E)=\mu_0(E)\qquad(E\in\mathcal A).
$$

**覆盖构造给出外测度.** 用空集覆盖空集可知 $\mu^*(\varnothing)=0$。一个集合的覆盖也覆盖它的任意子集，所以 $\mu^*$ 单调。

再取任意一列子集 $B_n\subseteq X$。若 $\sum_n\mu^*(B_n)=\infty$，可列次可加性的不等式自然成立。否则每个 $B_n$ 的外测度都有限。给定 $\varepsilon>0$，由下确界的定义，对每个 $n\ge1$ 都能选取一列环中的集合覆盖 $B_n$，使其预测度之和不超过 $\mu^*(B_n)+\varepsilon 2^{-n}$。把这些覆盖合在一起就得到并集的可列覆盖，故
$$
\mu^*\!\left(\bigcup_n B_n\right)\le\sum_n\mu^*(B_n)+\varepsilon.
$$
令 $\varepsilon\downarrow0$ 即得所需的不等式。

**Carathéodory 延拓定理.** 设 $\mu_0$ 是集合环 $\mathcal A$ 上的预测度，且 $\mathcal A$ 中有可列个集合覆盖 $X$。则 $\mathcal M(\mu^*)$ 是包含 $\mathcal A$ 的 $\sigma$-代数，$\mu^*$ 限制在其上得到完备测度 $\bar\mu$。再限制到 $\sigma(\mathcal A)$ 上，就得到 $\mu_0$ 的延拓 $\mu$。

![集合环 A 依次包含于它生成的 σ-代数、Carathéodory 可测集族和幂集。从这四个集合族到非负扩充实数的映射分别是预测度、延拓测度、外测度在可测集上的限制和外测度。每个映射都是下一个的限制。](#fig-1)
*钩箭头表示包含映射。对 $A\in\mathcal A$，沿图中任一路径计算都得到 $\mu_0(A)$。$\mu^*$ 在整个幂集上有定义，在 $\mathcal M(\mu^*)$ 上的限制 $\bar\mu$ 是完备测度。*

先看原来环中的集合 $A$ 为什么满足可测性条件。任取 $E\subseteq X$ 和覆盖它的 $(A_n)\in\mathscr C(E)$。把每个 $A_n$ 沿 $A$ 分成两块。各个 $A_n\cap A$ 覆盖 $E\cap A$，各个 $A_n\setminus A$ 覆盖 $E\setminus A$，所以
$$
\begin{aligned}\mu^*(E\cap A)&\le\sum_n\mu_0(A_n\cap A),\\\mu^*(E\setminus A)&\le\sum_n\mu_0(A_n\setminus A).\end{aligned}
$$
把这两个估计相加，再用预测度的有限可加性，得到
$$
\mu^*(E\cap A)+\mu^*(E\setminus A)\le\sum_n\mu_0(A_n).
$$
对所有覆盖取下确界，右边就成了 $\mu^*(E)$。反向不等式直接来自外测度的可列次可加性，因为 $E$ 是 $E\cap A$ 和 $E\setminus A$ 的并。

**可测集的可列并.** 空集满足可测性条件。把可测集换成它的补集，等号右边的两项只交换了位置，所以补集也可测。

设 $A_1,A_2,\ldots$ 都是 $\mu^*$-可测集，记
$$
U_0=\varnothing,\qquad U_n=\bigcup_{k=1}^n A_k,\qquad U=\bigcup_{k=1}^\infty A_k.
$$
要验证 $U$ 可测，任取 $E\subseteq X$。先从 $E$ 中取出 $E\cap A_1$，再从 $E\setminus A_1$ 中取出落在 $A_2$ 里的部分，依此类推。

记 $B_k=A_k\setminus U_{k-1}$。第 $k$ 步，把 $A_k$ 的可测性条件用在余下的 $E\setminus U_{k-1}$ 上。这样分出的两部分是 $E\cap B_k$ 和 $E\setminus U_k$，它们的外测度之和等于分割前的外测度。分割 $n$ 次后有
$$
\begin{aligned}
\mu^*(E)
 &=\sum_{k=1}^n\mu^*(E\cap B_k)+\mu^*(E\setminus U_n)\\
 &\ge\sum_{k=1}^n\mu^*(E\cap B_k)+\mu^*(E\setminus U).
\end{aligned}
$$
这里 $E\setminus U\subseteq E\setminus U_n$，由单调性可知余项不小于 $\mu^*(E\setminus U)$。换成这个固定的下界后，右边只有部分和随 $n$ 递增。各次取出的部分合起来恰是 $E\cap U$。先令 $n\to\infty$，再对这些部分的并用可列次可加性，得到
$$
\begin{aligned}
\mu^*(E)
 &\ge\sum_{k=1}^{\infty}\mu^*(E\cap B_k)+\mu^*(E\setminus U)\\
 &\ge\mu^*(E\cap U)+\mu^*(E\setminus U).
\end{aligned}
$$
另一方面，对 $E=(E\cap U)\sqcup(E\setminus U)$ 用次可加性可知，最后一行的和不小于 $\mu^*(E)$。因此两个不等号都可改为等号，$U$ 满足可测性条件。于是 $\mathcal M(\mu^*)$ 就是包含 $\mathcal A$ 的 $\sigma$-代数，因而也包含 $\sigma(\mathcal A)$。

若各 $A_k$ 两两不交，则 $B_k=A_k$。取 $E=U$，第 $k$ 步取出的恰是 $A_k$，而 $E\setminus U$ 为空集，所以上式给出
$$
\mu^*(U)=\sum_{k=1}^\infty\mu^*(A_k).
$$
这就证明了 $\mu^*$ 在 $\mathcal M(\mu^*)$ 上的限制 $\bar\mu$ 可列可加，因而是测度。

完备性是指零测集的任意子集也可测。事实上，若 $\mu^*(N)=0$ 且 $A\subseteq N$，则对每个 $E$ 都有
$$
\mu^*(E\cap A)=0,\qquad\mu^*(E\setminus A)\le\mu^*(E).
$$
两部分的外测度之和不超过 $\mu^*(E)$。反向不等式仍由次可加性得到，故 $A$ 满足可测性条件。

**测度的连续性.** 设一列可测集 $F_n$ 递增到 $X$。给定可测集 $B$，若两个延拓在每个 $B\cap F_n$ 上的取值相同，怎样推出它们在 $B$ 上的取值也相同？

由于 $B\cap F_n$ 递增到 $B$，只需看测度怎样随集合递增。一般地，设一列可测集 $A_n$ 递增，并集为 $A$，记作 $A_n\uparrow A$。令 $A_0=\varnothing$。各次的增量 $A_n\setminus A_{n-1}$ 两两不交，前 $n$ 个增量的并恰是 $A_n$。由可列可加性得
$$
\begin{aligned}\mu(A)&=\sum_{n=1}^\infty\mu(A_n\setminus A_{n-1})\\&=\lim_{n\to\infty}\mu(A_n).\end{aligned}
$$
所以 $A_n\uparrow A$ 时，$\mu(A_n)\uparrow\mu(A)$。这称为测度的**从下连续性**，无需假设各项的测度有限。

若一列可测集 $A_n$ 递减，交集为 $A$，记作 $A_n\downarrow A$。只要有一项 $\mu(A_k)<\infty$，就可以在 $A_k$ 中取补集。此时对 $n\ge k$ 有 $A_k\setminus A_n\uparrow A_k\setminus A$，由从下连续性得
$$
\begin{aligned}\lim_n\mu(A_n)&=\mu(A_k)-\mu(A_k\setminus A)\\&=\mu(A).\end{aligned}
$$
因此，只要有一项的测度有限，$A_n\downarrow A$ 就蕴含 $\mu(A_n)\downarrow\mu(A)$。这称为测度的**从上连续性**。有限性条件排除了 $\infty-\infty$。例如，实直线上的 $[n,\infty)$ 递减到空集，每一项的 [[lebesgue-measure|Lebesgue 测度]]却都是 $\infty$。

**延拓的唯一性.** 设 $\mu_0$ 是 $\sigma$-有限的预测度，$\mu,\nu$ 是它在 $\sigma(\mathcal A)$ 上的两个延拓。选一列 $E_m\in\mathcal A$ 覆盖 $X$，使每个 $\mu_0(E_m)$ 都有限。令
$$
F_n=\bigcup_{m=1}^n E_m.
$$
由于集合环对有限并封闭，$F_n\in\mathcal A$。这些集合满足 $F_n\uparrow X$，且由覆盖给出的上界可知 $\mu_0(F_n)<\infty$。

固定 $n$，对 $B\in\sigma(\mathcal A)$ 令
$$
\begin{aligned}\mu_n(B)&=\mu(B\cap F_n),\\\nu_n(B)&=\nu(B\cap F_n).\end{aligned}
$$
这两个有限测度的总量都是 $\mu_0(F_n)$。若 $B\in\mathcal A$，则 $B\cap F_n\in\mathcal A$，所以 $\mu_n(B)=\nu_n(B)$。集合环对两两取交封闭，由 $\pi$-$\lambda$ 定理，$\mu_n,\nu_n$ 在 $\sigma(\mathcal A)$ 上相等。对其中任意 $B$，有 $B\cap F_n\uparrow B$。由从下连续性得
$$
\mu(B)=\lim_n\mu_n(B)=\lim_n\nu_n(B)=\nu(B).
$$

**完备化.** 当 $\mu_0$ 是 $\sigma$-有限的，图中的 $\bar\mu$ 恰好是 $\mu$ 的完备化，即给 $\sigma(\mathcal A)$ 添入所有 $\mu$-零测集的子集后得到的测度。

先设 $E\in\mathcal M(\mu^*)$ 且 $\bar\mu(E)<\infty$。对每个 $k\ge1$ 都能用环中的一列集合来覆盖 $E$，使其预测度之和不超过 $\bar\mu(E)+1/k$。把第 $k$ 个覆盖中的集合取并，记作 $G_k$。这是环中集合的可列并，所以 $G_k\in\sigma(\mathcal A)$。于是
$$
G=\bigcap_{k\ge1}G_k\in\sigma(\mathcal A),\quad E\subseteq G.
$$
由 $E\subseteq G\subseteq G_k$ 和第 $k$ 个覆盖给出的上界可知
$$
\bar\mu(E)\le\mu(G)\le\mu(G_k)\le\bar\mu(E)+1/k.
$$
令 $k\to\infty$ 得 $\mu(G)=\bar\mu(E)<\infty$，故 $\bar\mu(G\setminus E)=0$。对 $G\setminus E$ 再用一次上述构造，就得到包含它的 $\mu$-零测集 $N$。于是
$$
G\setminus N\subseteq E\subseteq G,
$$
所以 $E$ 在 $\mu$ 的完备化中可测。

对一般的 $E\in\mathcal M(\mu^*)$，取唯一性证明中的 $F_n$。每个 $E\cap F_n$ 的测度都有限，因而在完备化中可测。它们的可列并 $E$ 也在完备化中可测。反过来，$\bar\mu$ 是 $\mu$ 的完备延拓，所以 $\mu$ 的完备化中的每个可测集都属于 $\mathcal M(\mu^*)$。

**不唯一的延拓.** 若去掉 $\sigma$-有限性，延拓可能不唯一。在 $[0,1)$ 上，取左闭右开子区间的有限并组成的集合代数。计数测度和它的两倍在这个代数中的每个非空集合上都取值 $\infty$，因而限制到这个代数上是同一个预测度。只有空集的预测度有限，无法用这样的集合覆盖 $[0,1)$。然而
$$
\{0\}=\bigcap_{n\ge1}[0,1/n)
$$
属于生成的 $\sigma$-代数，两个延拓在这个单点集上分别取值 $1$ 和 $2$。

## 关联

**从区间到 Borel 集.** 给实直线上的有界区间 $[a,b)$ 指定长度 $b-a$。将有限个两两不交的这类区间的长度相加，就在它们的有限并组成的集合环上得到预测度。这些区间生成 Borel $\sigma$-代数。区间 $[-n,n)$ 覆盖整条实直线，每个区间的长度都有限，因而到 Borel $\sigma$-代数的延拓唯一。把这个测度完备化，就得到 Lebesgue 测度。

若用右连续非减函数 $F\colon\mathbb R\to\mathbb R$ 的增量定义 Lebesgue–Stieltjes 测度，就要注意跳跃点算在哪个区间里。此时取左开右闭区间，规定
$$
\mu_F((a,b])=F(b)-F(a).
$$
例如，$F=\mathbf 1_{[0,\infty)}$ 在 $0$ 处跳跃，所得测度是 $\delta_0$。区间 $(-1,0]$ 的测度为 $1$，$[-1,0)$ 的测度为 $0$。

**乘积测度.** 设 $(X,\mathcal F,\mu)$ 和 $(Y,\mathcal G,\nu)$ 是两个 $\sigma$-有限测度空间。对 $A\in\mathcal F$ 和 $B\in\mathcal G$，规定可测矩形 $A\times B$ 的测度为
$$
(\mu\otimes\nu)(A\times B)=\mu(A)\nu(B),
$$
其中约定 $0\cdot\infty=0$。这些取值唯一确定了乘积 $\sigma$-代数上的[[product-measure-and-fubini-tonelli|乘积测度]]。

**柱集上的概率.** 要构造以 $T$ 为指标集的实值随机过程，设对每个有限集 $J\subseteq T$ 都给出了 $\mathbb R^J$ 上的 Borel 概率测度 $\mu_J$。用 $\pi_J$ 表示从 $\mathbb R^T$ 取出 $J$ 中各坐标的映射。对 $B\in\mathcal B(\mathbb R^J)$，给柱集 $\pi_J^{-1}(B)$ 指定概率
$$
P\bigl(\pi_J^{-1}(B)\bigr)=\mu_J(B).
$$
若给定的分布在坐标投影下相容，同一个柱集无论用哪组坐标表示，得到的概率都一样，而且这个赋值有限可加。若要用 Carathéodory 定理证明 Kolmogorov 延拓定理，还须验证可列可加性。这里要检验的是那些两两不交且并集仍为柱集的柱集列。这样才能把 $P$ 延拓到柱集生成的 $\sigma$-代数上。

**[[independence-and-borel-cantelli|第一 Borel–Cantelli 引理]].** 给定一列可测集 $A_n$，记属于无穷多个 $A_n$ 的点所成的集合为 $L$。由于
$$
L=\bigcap_{m=1}^\infty\bigcup_{n\ge m}A_n,
$$
$L$ 包含在每个 $\bigcup_{n\ge m}A_n$ 中。由单调性和可列次可加性，对每个 $m$ 都有
$$
\mu(L)\le\mu\!\left(\bigcup_{n\ge m}A_n\right)\le\sum_{n\ge m}\mu(A_n).
$$
若 $\sum_n\mu(A_n)<\infty$，右边的尾和趋于零，故 $\mu(L)=0$。

# measure and Carathéodory extension

A measure assigns sizes to measurable sets. If we split a measurable set $E$ into two disjoint measurable pieces, their measures must add up to the measure of $E$.

Take $X=\{a,b\}$ and assign mass $0$ to the empty set and mass $1$ to $X$. To extend this measure to all subsets of $X$ we could split the mass equally or give it all to $a$. The total mass alone does not determine the mass of either point, but it does give an upper bound.

Of the two sets whose measures we know, only $X$ covers $\{a\}$. Since $\{a\}\subseteq X$, any extension to the power set must assign mass at most $1$ to $\{a\}$. The same bound holds for $\{b\}$. Can both singletons attain this bound at once? If each had mass $1$, their union $X$ would have mass $2$.

Carathéodory's construction also starts with covers. Given any subset $E$ of $X$, take a countable cover of $E$ by sets of known size and add up their sizes. The infimum of these sums over all such covers is the outer measure of $E$.

In the two-point example, both singletons have outer measure $1$, so outer measure need not be additive on disjoint sets. To obtain a measure we look for sets $A$ with the following property. Whenever we split a set $E$ into the part inside $A$ and the part outside $A$, the outer measures of the two pieces add up to the outer measure of $E$.

## Definition

Let $(X,\mathcal F)$ be a [[sigma-algebra-and-measurable-space|measurable space]]. A **measure** is a map $\mu\colon\mathcal F\to[0,\infty]$ such that $\mu(\varnothing)=0$ and, for every sequence of pairwise disjoint sets $A_1,A_2,\ldots\in\mathcal F$,
$$
\mu\!\left(\bigsqcup_{n=1}^{\infty} A_n\right)=\sum_{n=1}^{\infty}\mu(A_n).
$$
This identity expresses **countable additivity**. The triple $(X,\mathcal F,\mu)$ is a **measure space**.

A measure is **finite** if $\mu(X)<\infty$ and is a **probability measure** if $\mu(X)=1$. It is **$\sigma$-finite** if there are sets $E_m\in\mathcal F$ with
$$
X=\bigcup_{m=1}^{\infty}E_m,\qquad\mu(E_m)<\infty.
$$

**Premeasure.** A ring of sets $\mathcal A$ on $X$ is a family of subsets containing the empty set and closed under finite unions and differences. If it contains $X$ as well, it is an algebra of sets.

A ring need not be closed under countable unions. A map $\mu_0\colon\mathcal A\to[0,\infty]$ is a **premeasure** if it vanishes on the empty set and is countably additive on every pairwise disjoint sequence in $\mathcal A$ whose union also belongs to $\mathcal A$. It is **$\sigma$-finite** if a sequence of sets $E_m\in\mathcal A$ with $\mu_0(E_m)<\infty$ covers $X$.

**Outer measure.** An **outer measure** is a map $\mu^*\colon\mathcal P(X)\to[0,\infty]$ that vanishes on the empty set and is monotone and countably subadditive. The last two conditions say that for any $E\subseteq B$ and any sequence of subsets $(B_n)$ we have, respectively,
$$
\begin{aligned}\mu^*(E)&\le\mu^*(B),\\\mu^*\!\left(\bigcup_n B_n\right)&\le\sum_n\mu^*(B_n).\end{aligned}
$$

Let $\mu_0$ be a premeasure on a ring $\mathcal A$, and suppose $X$ has a countable cover by members of $\mathcal A$. For any $E\subseteq X$, let $\mathscr C(E)$ consist of all sequences $(A_n)_{n\ge1}$ satisfying
$$
A_n\in\mathcal A,\qquad E\subseteq\bigcup_{n=1}^{\infty}A_n.
$$
The outer measure induced by $\mu_0$ is
$$
\mu^*(E)=\inf_{(A_n)\in\mathscr C(E)}\sum_{n=1}^{\infty}\mu_0(A_n).
$$

**Carathéodory criterion.** A set $A\subseteq X$ is **$\mu^*$-measurable** if every $E\subseteq X$ satisfies
$$
\mu^*(E)=\mu^*(E\cap A)+\mu^*(E\setminus A).
$$
Write $\mathcal M(\mu^*)$ for the family of all such sets.

## Examples

**Measures on two points.** Return to $X=\{a,b\}$ with $\mathcal A=\{\varnothing,X\}$ and $\mu_0(X)=1$. Every cover of a nonempty set must use $X$, and one copy suffices. Thus every nonempty set has outer measure $1$. Testing $\{a\}$ with $E=X$ gives
$$
\mu^*(X)=1<2=\mu^*(\{a\})+\mu^*(\{b\}).
$$
Neither singleton passes the test, so $\mathcal M(\mu^*)=\sigma(\mathcal A)=\mathcal A$. In this case Carathéodory's construction adds no new measurable sets.

Giving all the mass to $a$ still yields an extension to the entire power set, the **Dirac measure** at $a$. In general, fix a point $x$ in a measurable space $(X,\mathcal F)$ and set
$$
\delta_x(A)=\mathbf 1_A(x),\qquad A\in\mathcal F.
$$
At most one set in a pairwise disjoint sequence contains $x$, so $\delta_x$ is countably additive.

**Counting measure.** For $A\subseteq X$, the **counting measure** $\#(A)$ is the number of elements of $A$ if $A$ is finite and $\infty$ otherwise. Its sets of finite measure are precisely the finite sets, so it is $\sigma$-finite exactly when $X$ is at most countable.

## Properties

**An upper bound from a cover.** For measurable sets $A\subseteq B$, the disjoint decomposition $B=A\sqcup(B\setminus A)$ gives **monotonicity**, $\mu(A)\le\mu(B)$. Suppose measurable sets $A_n$ cover a measurable set $E$. Keep only the points of $E$ not covered earlier, setting
$$
B_n=(E\cap A_n)\setminus\bigcup_{j<n}A_j.
$$
The $B_n$ are pairwise disjoint with union $E$, so
$$
\mu(E)=\sum_n\mu(B_n)\le\sum_n\mu(A_n).
$$
Taking $E=\bigcup_n A_n$ gives **countable subadditivity**. In particular, a countable union of null sets is null.

The same decomposition works for a premeasure if $E$ and all the $A_n$ belong to the ring $\mathcal A$. A ring is closed under finite intersections because $U\cap V=U\setminus(U\setminus V)$. Forming each $B_n$ uses only finite intersections, finite unions and differences. Hence the $B_n$ belong to the ring, as does their union $E$. Countable additivity of the premeasure now gives the same bound. Taking the infimum over covers gives $\mu_0(E)\le\mu^*(E)$. Covering $E$ by itself gives the reverse inequality. Thus
$$
\mu^*(E)=\mu_0(E)\qquad(E\in\mathcal A).
$$

**Why covers give an outer measure.** Covering the empty set by empty sets shows that $\mu^*(\varnothing)=0$. Every cover of a set also covers each of its subsets, so $\mu^*$ is monotone.

Now take any sequence of subsets $B_n\subseteq X$. If $\sum_n\mu^*(B_n)=\infty$, the subadditivity inequality holds automatically. Otherwise each $B_n$ has finite outer measure. Given $\varepsilon>0$, the definition of the infimum lets us cover each $B_n$ by a sequence of sets in the ring whose premeasures sum to at most $\mu^*(B_n)+\varepsilon 2^{-n}$. Together these covers form a countable cover of the union. Hence
$$
\mu^*\!\left(\bigcup_n B_n\right)\le\sum_n\mu^*(B_n)+\varepsilon.
$$
Let $\varepsilon\downarrow0$.

**Carathéodory's extension theorem.** Let $\mu_0$ be a premeasure on a ring of sets $\mathcal A$ admitting a countable cover of $X$. Then $\mathcal M(\mu^*)$ is a $\sigma$-algebra containing $\mathcal A$. Restricting $\mu^*$ to it gives a complete measure $\bar\mu$. Restricting further to $\sigma(\mathcal A)$ gives a measure $\mu$ extending $\mu_0$.

![The ring A, its generated sigma-algebra, the Carathéodory measurable sets and the power set form an increasing chain. Their maps to the extended nonnegative reals are the premeasure, its extension, the restriction of outer measure to measurable sets and the outer measure. Each map restricts to the preceding one.](#fig-1)
*The hooked arrows are inclusions. For $A\in\mathcal A$ every path gives the value $\mu_0(A)$. The outer measure $\mu^*$ is defined on the whole power set. Its restriction $\bar\mu$ to $\mathcal M(\mu^*)$ is a complete measure.*

Why does each $A\in\mathcal A$ satisfy the measurability criterion? Take any $E\subseteq X$ and a cover $(A_n)\in\mathscr C(E)$. Split each $A_n$ along $A$. The sets $A_n\cap A$ cover $E\cap A$ and the sets $A_n\setminus A$ cover $E\setminus A$. Thus
$$
\begin{aligned}\mu^*(E\cap A)&\le\sum_n\mu_0(A_n\cap A),\\\mu^*(E\setminus A)&\le\sum_n\mu_0(A_n\setminus A).\end{aligned}
$$
Adding the bounds and using finite additivity of the premeasure gives
$$
\mu^*(E\cap A)+\mu^*(E\setminus A)\le\sum_n\mu_0(A_n).
$$
Taking the infimum over all covers gives $\mu^*(E)$ on the right. The reverse inequality follows from subadditivity of the outer measure, since $E$ is the union of $E\cap A$ and $E\setminus A$.

**Countable unions of measurable sets.** The empty set is measurable. Replacing a measurable set by its complement merely interchanges the two terms on the right of the measurability criterion, so the complement is measurable as well.

Let $A_1,A_2,\ldots$ be $\mu^*$-measurable and put
$$
U_0=\varnothing,\qquad U_n=\bigcup_{k=1}^n A_k,\qquad U=\bigcup_{k=1}^\infty A_k.
$$
To test $U$ for measurability, fix any $E\subseteq X$. First remove $E\cap A_1$ from $E$. Then remove the part of $E\setminus A_1$ that lies in $A_2$, and continue in this way.

Write $B_k=A_k\setminus U_{k-1}$. At step $k$, apply the measurability criterion for $A_k$ to the remainder $E\setminus U_{k-1}$. The outer measures of the two pieces, $E\cap B_k$ and $E\setminus U_k$, add up to the outer measure of that remainder. After $n$ steps we have
$$
\begin{aligned}
\mu^*(E)
 &=\sum_{k=1}^n\mu^*(E\cap B_k)+\mu^*(E\setminus U_n)\\
 &\ge\sum_{k=1}^n\mu^*(E\cap B_k)+\mu^*(E\setminus U).
\end{aligned}
$$
Since $E\setminus U_n$ contains $E\setminus U$, monotonicity gives the fixed lower bound $\mu^*(E\setminus U)$ for the last term. With this bound in place, only the partial sum depends on $n$. The pieces removed at successive steps have union $E\cap U$. We let $n\to\infty$ and then apply countable subadditivity to this union to obtain
$$
\begin{aligned}
\mu^*(E)
 &\ge\sum_{k=1}^{\infty}\mu^*(E\cap B_k)+\mu^*(E\setminus U)\\
 &\ge\mu^*(E\cap U)+\mu^*(E\setminus U).
\end{aligned}
$$
Applying subadditivity to $E=(E\cap U)\sqcup(E\setminus U)$ shows that the sum on the last line is at least $\mu^*(E)$. Both inequalities are therefore equalities, so $U$ is measurable. Thus $\mathcal M(\mu^*)$ is a $\sigma$-algebra containing $\mathcal A$, hence also $\sigma(\mathcal A)$.

If the $A_k$ are pairwise disjoint, then $B_k=A_k$. Taking $E=U$, we remove exactly $A_k$ at step $k$ and have $E\setminus U=\varnothing$. The equalities above give
$$
\mu^*(U)=\sum_{k=1}^\infty\mu^*(A_k).
$$
Thus the restriction $\bar\mu$ of $\mu^*$ to $\mathcal M(\mu^*)$ is countably additive and hence is a measure.

Completeness means that every subset of a null set is measurable. Indeed, if $\mu^*(N)=0$ and $A\subseteq N$, then for every $E$ we have
$$
\mu^*(E\cap A)=0,\qquad\mu^*(E\setminus A)\le\mu^*(E).
$$
The sum of the outer measures of the two pieces is therefore at most $\mu^*(E)$. Subadditivity again gives the reverse inequality, so $A$ is measurable.

**Continuity of measures.** Suppose the measurable sets $F_n$ increase to $X$. For a given measurable set $B$, how can we show that two extensions that agree on each $B\cap F_n$ also agree on $B$?

Since the sets $B\cap F_n$ increase to $B$, it suffices to see how a measure behaves on an increasing sequence. In general, write $A_n\uparrow A$ when the measurable sets $A_n$ increase to their union $A$. Let $A_0=\varnothing$. The increments $A_n\setminus A_{n-1}$ are pairwise disjoint, and the first $n$ have union $A_n$. By countable additivity,
$$
\begin{aligned}\mu(A)&=\sum_{n=1}^\infty\mu(A_n\setminus A_{n-1})\\&=\lim_{n\to\infty}\mu(A_n).\end{aligned}
$$
Thus $A_n\uparrow A$ implies $\mu(A_n)\uparrow\mu(A)$. This is **continuity from below**. It requires no finiteness assumption.

Write $A_n\downarrow A$ when the measurable sets $A_n$ decrease to their intersection $A$. If $\mu(A_k)<\infty$ for some $k$, take complements in $A_k$ for $n\ge k$. Then $A_k\setminus A_n\uparrow A_k\setminus A$, so continuity from below gives
$$
\begin{aligned}\lim_n\mu(A_n)&=\mu(A_k)-\mu(A_k\setminus A)\\&=\mu(A).\end{aligned}
$$
Thus $A_n\downarrow A$ implies $\mu(A_n)\downarrow\mu(A)$ provided some $A_k$ has finite measure. This is **continuity from above**. Finiteness rules out $\infty-\infty$. For example, the intervals $[n,\infty)$ decrease to the empty set, yet each has infinite [[lebesgue-measure|Lebesgue measure]].

**Uniqueness of the extension.** Let $\mu$ and $\nu$ be two extensions of a $\sigma$-finite premeasure $\mu_0$ to $\sigma(\mathcal A)$. Choose a cover of $X$ by sets $E_m\in\mathcal A$ with $\mu_0(E_m)<\infty$. Put
$$
F_n=\bigcup_{m=1}^n E_m.
$$
The ring is closed under finite unions, so $F_n\in\mathcal A$. These sets increase to $X$, and the bound for covers gives $\mu_0(F_n)<\infty$.

Fix $n$ and for $B\in\sigma(\mathcal A)$ set
$$
\begin{aligned}\mu_n(B)&=\mu(B\cap F_n),\\\nu_n(B)&=\nu(B\cap F_n).\end{aligned}
$$
These finite measures have the same total mass $\mu_0(F_n)$. They agree on $\mathcal A$ because $B\cap F_n\in\mathcal A$ whenever $B\in\mathcal A$. Since a ring is closed under pairwise intersections, the $\pi$-$\lambda$ theorem gives agreement on $\sigma(\mathcal A)$. For any $B$ in this $\sigma$-algebra, $B\cap F_n\uparrow B$. By continuity from below,
$$
\mu(B)=\lim_n\mu_n(B)=\lim_n\nu_n(B)=\nu(B).
$$

**Completion.** When $\mu_0$ is $\sigma$-finite, $\bar\mu$ in the diagram is the completion of $\mu$, obtained by adjoining all subsets of $\mu$-null sets to $\sigma(\mathcal A)$.

First take $E\in\mathcal M(\mu^*)$ with $\bar\mu(E)<\infty$. For each $k\ge1$ choose a cover of $E$ by sets in the ring with total premeasure at most $\bar\mu(E)+1/k$. Let $G_k$ be the union of the sets in this cover. As a countable union of sets in the ring, $G_k$ belongs to $\sigma(\mathcal A)$. Thus
$$
G=\bigcap_{k\ge1}G_k\in\sigma(\mathcal A),\quad E\subseteq G.
$$
The inclusions $E\subseteq G\subseteq G_k$ and the bound for the $k$th cover give
$$
\bar\mu(E)\le\mu(G)\le\mu(G_k)\le\bar\mu(E)+1/k.
$$
Letting $k\to\infty$ gives $\mu(G)=\bar\mu(E)<\infty$, so $\bar\mu(G\setminus E)=0$. Applying the same construction to $G\setminus E$ gives a $\mu$-null set $N$ containing it. Thus
$$
G\setminus N\subseteq E\subseteq G,
$$
so $E$ is measurable in the completion of $\mu$.

For a general $E\in\mathcal M(\mu^*)$, take the sets $F_n$ from the uniqueness proof. Each $E\cap F_n$ has finite measure and is therefore measurable in the completion, as is their countable union $E$. Conversely, since $\bar\mu$ is a complete extension of $\mu$, every set measurable in the completion belongs to $\mathcal M(\mu^*)$.

**Nonunique extensions.** Without $\sigma$-finiteness the extension need not be unique. On $[0,1)$ take the algebra of finite unions of intervals $[a,b)$. Both counting measure and twice counting measure give every nonempty member of this algebra infinite mass, so they restrict to the same premeasure. Only the empty set has finite premeasure, so no countable family of sets of finite premeasure can cover $[0,1)$. Yet
$$
\{0\}=\bigcap_{n\ge1}[0,1/n)
$$
belongs to the generated $\sigma$-algebra, and the two extensions assign it masses $1$ and $2$.

## Connections

**From intervals to Borel sets.** Assign length $b-a$ to each bounded interval $[a,b)$ on the real line and add the lengths of disjoint intervals. This gives a premeasure on the ring of finite unions of such intervals. These intervals generate the Borel $\sigma$-algebra. The intervals $[-n,n)$ give a cover by sets of finite length, so the extension to the Borel sets is unique. Its completion is Lebesgue measure.

For the Lebesgue–Stieltjes measure of a right-continuous nondecreasing function $F\colon\mathbb R\to\mathbb R$, we switch to intervals closed on the right and prescribe
$$
\mu_F((a,b])=F(b)-F(a).
$$
For example, $F=\mathbf 1_{[0,\infty)}$ jumps at zero and gives the measure $\delta_0$. The interval $(-1,0]$ has mass $1$, whereas $[-1,0)$ has mass $0$.

**Product measure.** Let $(X,\mathcal F,\mu)$ and $(Y,\mathcal G,\nu)$ be $\sigma$-finite measure spaces. For $A\in\mathcal F$ and $B\in\mathcal G$ prescribe
$$
(\mu\otimes\nu)(A\times B)=\mu(A)\nu(B),
$$
with $0\cdot\infty=0$. These values uniquely determine the [[product-measure-and-fubini-tonelli|product measure]] on the product $\sigma$-algebra.

**Probabilities of cylinder sets.** To construct a real-valued process indexed by $T$, suppose we are given a Borel probability measure $\mu_J$ on $\mathbb R^J$ for each finite $J\subseteq T$. Let $\pi_J$ project $\mathbb R^T$ onto the coordinates in $J$. For $B\in\mathcal B(\mathbb R^J)$ assign the cylinder set $\pi_J^{-1}(B)$ the probability
$$
P\bigl(\pi_J^{-1}(B)\bigr)=\mu_J(B).
$$
Consistency under coordinate projections makes this assignment independent of the representation of a cylinder set and ensures finite additivity. To prove Kolmogorov's extension theorem via Carathéodory's theorem, one must also verify countable additivity whenever a sequence of pairwise disjoint cylinder sets has a cylinder set as its union. Then $P$ extends to the $\sigma$-algebra generated by the cylinder sets.

**[[independence-and-borel-cantelli|First Borel–Cantelli lemma]].** Let $A_n$ be a sequence of measurable sets and let $L$ consist of the points belonging to infinitely many of them. We have
$$
L=\bigcap_{m=1}^\infty\bigcup_{n\ge m}A_n.
$$
Since each of these unions contains $L$, monotonicity and countable subadditivity give, for every $m$,
$$
\mu(L)\le\mu\!\left(\bigcup_{n\ge m}A_n\right)\le\sum_{n\ge m}\mu(A_n).
$$
If $\sum_n\mu(A_n)<\infty$, the tail tends to zero, so $\mu(L)=0$.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=3.15em, row sep=2.75em]
\mathcal A \arrow[r,hook,"\iota_0"] \arrow[dr,"\mu_0"'] & \sigma(\mathcal A) \arrow[r,hook,"\iota_1"] \arrow[d,"\mu",draw=teal!65!black,text=teal!65!black] & \mathcal M(\mu^*) \arrow[d,hook,"\iota_2"] \arrow[dl,"\bar\mu",draw=teal!65!black,text=teal!65!black] \\
& {[0,\infty]} & \mathcal P(X) \arrow[l,"\mu^*"']
\end{tikzcd}
```
