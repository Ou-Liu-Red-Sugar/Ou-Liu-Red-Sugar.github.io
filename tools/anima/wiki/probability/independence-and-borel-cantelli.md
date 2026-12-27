+++
order = 13
catalog_order = 474
related = ["sigma-algebra-and-measurable-space", "product-measure-and-fubini-tonelli", "pushforward-measure-and-distribution", "modes-of-convergence-and-limit-theorems", "conditional-expectation", "two-layer-portfolio-protection"]
aliases = ["independence and Borel–Cantelli lemmas", "独立性与 Borel-Cantelli 引理"]
keywords = [
  "事件独立性", "σ-代数独立性", "独立随机变量", "两两独立", "相互独立", "互相独立", "pairwise independence", "mutual independence",
  "Borel–Cantelli 引理", "Borel-Cantelli 引理", "Borel-Cantelli lemma", "Borel–Cantelli lemma", "第一 Borel–Cantelli 引理", "第二 Borel–Cantelli 引理",
  "事件列的上极限", "limsup of events", "infinitely often", "i.o.", "无穷多次", "Kolmogorov 0-1 律", "Kolmogorov 零一律", "Kolmogorov's zero-one law",
  "尾事件", "尾 σ-代数", "tail sigma-algebra", "不相关", "联合正态", "jointly Gaussian", "共同风险敞口",
]
passages = [
  { url = "/learning/stochastic.pdf#page=58", order = 101, example = true },
  { url = "/learning/stochastic.pdf#page=60", order = 102 },
  { url = "/learning/stochastic.pdf#page=61", order = 103 },
  { url = "/learning/stochastic.pdf#page=72", order = 110 },
  { url = "/learning/stochastic.pdf#page=73", order = 110 },
]

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=58"
zh = "随机过程与金融市场 PDF · 均匀随机变量与它的平方"
en = "Stochastic Processes and Financial Markets PDF · A uniform random variable and its square"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=60"
zh = "随机过程与金融市场 PDF · 定义 2.37–2.39（独立性与抛硬币的例子）"
en = "Stochastic Processes and Financial Markets PDF · Definitions 2.37–2.39 (independence and the coin example)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=61"
zh = "随机过程与金融市场 PDF · 定义 2.39 续与定义 2.40（联合分布、乘积期望与条件概率）"
en = "Stochastic Processes and Financial Markets PDF · Definition 2.39 continued and Definition 2.40 (joint laws, products and conditional probability)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=72"
zh = "随机过程与金融市场 PDF · 引理 2.60（第一 Borel–Cantelli 引理）"
en = "Stochastic Processes and Financial Markets PDF · Lemma 2.60 (first Borel–Cantelli lemma)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=73"
zh = "随机过程与金融市场 PDF · 注 2.61 与定理 2.62（相互独立时的反向结论与几乎必然收敛的子列）"
en = "Stochastic Processes and Financial Markets PDF · Remark 2.61 and Theorem 2.62 (converse under mutual independence and almost sure convergence along a subsequence)"

[[references]]
title = "Probability: Theory and Examples (5th ed., January 11, 2019)"
author = "Rick Durrett"
url = "https://services.math.duke.edu/~rtd/PTE/PTE5_011119.pdf"
lang = "en"
locators = [
  { page = 51, locator = "Theorem 2.1.1 (independence)" },
  { page = 54, locator = "Theorems 2.1.6–7 (extension from generating classes)" },
  { page = 55, locator = "Theorem 2.1.9 (disjoint blocks)" },
  { page = 56, locator = "Theorem 2.1.11 (joint law)" },
  { page = 76, locator = "Theorems 2.3.1–2 (first lemma and subsequences)" },
  { page = 78, locator = "Theorem 2.3.7 (second lemma)" },
  { page = 79, locator = "Theorem 2.3.9 (a stronger result under pairwise independence)" },
  { page = 89, locator = "Theorem 2.5.3 (Kolmogorov’s zero–one law)" },
  { page = 134, locator = "Theorem 3.3.2 (characteristic functions of sums)" },
  { page = 210, locator = "§3.10 (characteristic function of a multivariate normal distribution)" },
]

[[references]]
title = "Probability Theory 1 Lecture Notes"
author = "John Pike"
url = "https://pi.math.cornell.edu/~jerison/math6710/notes.pdf"
lang = "en"
locators = [
  { page = 26, locator = "Pairwise independence in two coin tosses" },
  { page = 55, locator = "Theorem 10.1 (independence of tail events)" },
]

[[references]]
title = "The Use of Counterexamples in Learning Probability and Statistics"
author = "Jordan Stoyanov"
url = "https://fpce.uc.pt/iase-web/documents/papers/icots2/Stoyanov.pdf"
lang = "en"
locators = [
  { page = 5, locator = "Example A (Bernstein’s four tickets)" },
]
+++

# 独立性与 Borel–Cantelli 引理

用一枚公平硬币做两列记录。第一列只抛一次，把结果一行行抄下去。第二列每写一行都重新抛一次，各次抛掷相互独立。

无论看哪一列，第 $n$ 行出现正面的概率都是 $1/2$。若问正面出现无穷多次的概率，两列的答案也一样吗？第一列要么全是正面，要么全是反面。正面出现无穷多次的概率就是那一次抛出正面的概率 $1/2$。

在第二列中，如果正面只出现有限多次，从某一行起就全是反面。由于各次抛掷相互独立，从指定的一行起连续 $k$ 行都是反面的概率为 $2^{-k}$。令 $k\to\infty$，可知从这一行起一直都是反面的概率为零。起点只有可列多个，所以正面几乎必然出现无穷多次。

在每一列中，用 $A_n$ 表示“第 $n$ 行出现正面”。对于任意事件列 $(A_n)$，我们都可以考察有无穷多项发生的概率。两条 **Borel–Cantelli 引理**分别给出了这个概率等于 $0$ 和等于 $1$ 的充分条件。

## 定义

::: definition [事件的独立性] {#def-independent-events}
设 $(A_i)_{i\in I}$ 是概率空间 $(\Omega,\mathcal F,P)$ 上的一族事件。若对每个非空有限集 $J\subseteq I$ 都有

$$
P\!\left(\bigcap_{i\in J}A_i\right)=\prod_{i\in J}P(A_i),
$$

就称这些事件**相互独立**。若只对含两个下标的 $J$ 作此要求，就称这些事件**两两独立**。
:::

::: definition [子 σ-代数与随机变量的独立性] {#def-independent-random-variables}
设 $(\mathcal G_i)_{i\in I}$ 是概率空间 $(\Omega,\mathcal F,P)$ 上的一族子 [[sigma-algebra-and-measurable-space|$\sigma$-代数]]。若从每个 $\mathcal G_i$ 中任取一个事件 $A_i$，所得事件总是相互独立，就称这些子 $\sigma$-代数**相互独立**。

设 $(X_i)_{i\in I}$ 是同一概率空间上的一族随机变量。每个 $X_i$ 生成的 $\sigma$-代数 $\sigma(X_i)$ 由所有形如 $\{X_i\in D\}$ 的事件组成，其中 $D$ 遍历取值空间中的可测集。若这些 $\sigma(X_i)$ 相互独立，就称这族随机变量**相互独立**。

在这两个定义中，只对任意两个不同的下标作相应的要求，就得到**两两独立**的定义。
:::

::: definition [事件列的上极限] {#def-limsup-events}
设 $A_1,A_2,\ldots$ 是同一概率空间上的事件。用 $B_m$ 表示“从第 $m$ 项起至少有一个事件发生”，即

$$
B_m=\bigcup_{n\ge m}A_n.
$$

有无穷多项发生，恰好意味着无论从哪一项开始，总还有事件发生。这个事件称为事件列的**上极限**，记作

$$
L=\limsup_{n\to\infty}A_n
=\bigcap_{m\ge1}B_m=\{A_n\ \mathrm{i.o.}\},
$$

其中 $\mathrm{i.o.}$ 是 infinitely often 的缩写。给定样本点 $\omega$，我们数的是满足 $\omega\in A_n$ 的下标 $n$。即使几个下标对应同一个事件，也分别计数。
:::

## 例子

**两两独立与相互独立.** 独立地抛两次公平硬币，就像填写第二列的前两行。正面记为 $\mathrm H$，反面记为 $\mathrm T$。令 $A$ 表示第一次正面朝上，$B$ 表示第二次正面朝上，$C$ 表示两次结果相同。四种结果等可能。

![两次抛掷的结果按行排列，上排是 HH、HT，下排是 TH、TT。A 是上排，B 是左列，C 由 HH 和 TT 组成。只有 HH 同时属于三个事件。](#fig-1)
*事件 $A$ 占第一行，$B$ 占第一列，$C$ 占对角线上两个着色的格子。任意两者的交集和三者的交集都是左上角框出的一格。*

每个事件的概率都是 $1/2$，任意两个同时发生的概率都是 $1/4$，所以它们两两独立。可是一旦知道两次都是正面，就知道 $C$ 也发生了。于是

$$
\begin{aligned}
P(A\cap B\cap C)&=\tfrac14,\\
P(A)P(B)P(C)&=\tfrac18.
\end{aligned}
$$

三者不相互独立。把 $C$ 换成“两次结果不同”，就得到 Bernstein 四张票反例的抛硬币版本，此时三个事件不可能同时发生。

**不相关与独立.** 设两个实值随机变量的二阶矩都有限。若它们的协方差为零，就称它们**不相关**。即使如此，其中一个变量的值仍可能完全确定另一个变量的值。设 $U$ 在 $(-1,1)$ 上均匀分布。由对称性，$\mathbb E[U]=\mathbb E[U^3]=0$，所以

$$
\operatorname{Cov}(U,U^2)=\mathbb E[U^3]-\mathbb E[U]\mathbb E[U^2]=0.
$$

要说明 $U$ 和 $U^2$ 不独立，只需各选一个取值条件，使相应的事件不满足乘法公式。这里 $|U|<1/2$ 和 $U^2<1/4$ 描述的是同一个事件。两者同时成立的概率为 $1/2$，而各自概率的乘积只有 $1/4$。

## 性质

**等价刻画.** 设 $A,B$ 是同一概率空间上的事件。当 $P(B)>0$ 时，$A,B$ 独立当且仅当得知 $B$ 已发生后，$A$ 发生的概率保持不变，即

$$
P(A\mid B)=\frac{P(A\cap B)}{P(B)}=P(A).
$$

若 $P(B)=0$，这个比值没有定义，乘法公式却对任意事件 $A$ 都成立。

对一族实值随机变量，相互独立等价于每个有限子族的[[pushforward-measure-and-distribution|联合分布]]都是边缘分布的[[product-measure-and-fubini-tonelli|乘积测度]]。任取其中一个有限子族，重新编号为 $X_1,\ldots,X_k$，记 $X_j$ 的分布为 $\mu_j$。对 Borel 集 $D_1,\ldots,D_k$，独立性给出

$$
P\!\left(\bigcap_{j=1}^k\{X_j\in D_j\}\right)
=\prod_{j=1}^k\mu_j(D_j).
$$

这表明联合分布与乘积测度在所有 Borel 矩形上一致。由 [[sigma-algebra-and-measurable-space|$\pi$-$\lambda$ 定理]]，它们在 $\mathbb R^k$ 的所有 Borel 集上一致。反过来，若联合分布是边缘分布的乘积测度，在矩形上取值就得到独立性所要求的乘法公式。

**第一 Borel–Cantelli 引理.** 对任意事件列 $(A_n)_{n\ge1}$，记 $p_n=P(A_n)$，$L=\{A_n\ \mathrm{i.o.}\}$。若 $\sum_{n\ge1}p_n<\infty$，则 $P(L)=0$。

若有无穷多项发生，从第 $m$ 项起就至少有一项发生。因此对每个 $m$ 都有 $L\subseteq B_m=\bigcup_{n\ge m}A_n$，从而

$$
P(L)\le P(B_m)\le\sum_{n\ge m}p_n
\xrightarrow[m\to\infty]{}0.
$$

第二个不等式只用到了概率的可列次可加性，不要求事件独立。

**第二 Borel–Cantelli 引理.** 对事件列 $(A_n)_{n\ge1}$，仍记 $p_n=P(A_n)$，$L=\{A_n\ \mathrm{i.o.}\}$。若 $\sum_{n\ge1}p_n=\infty$ 且事件 $A_n$ 两两独立，则 $P(L)=1$。

先假定这些事件相互独立。和抛硬币时一样，若只有有限多项发生，从某一项起就再也没有事件发生。固定起点 $m$，先考虑从第 $m$ 项到第 $N$ 项这一段（$N\ge m$）。记

$$
D_{m,N}=\bigcap_{n=m}^N A_n^c,\qquad
a_{m,N}=\sum_{n=m}^N p_n.
$$

这里 $D_{m,N}$ 表示这一段内的事件都没发生。相互独立的事件换成补事件后仍相互独立（见补充）。再用 $1-x\le\mathrm e^{-x}$，得到

$$
\begin{aligned}
P(D_{m,N})&=\prod_{n=m}^N(1-p_n)\\
&\le\mathrm e^{-a_{m,N}}\longrightarrow0.
\end{aligned}
$$

由于 $\sum_n p_n$ 发散，固定 $m$ 让 $N\to\infty$ 时，$a_{m,N}\to\infty$。同时 $D_{m,N}$ 递减到 $B_m^c$，由概率的上连续性，$P(B_m^c)=0$。起点只有可列多个，所以 $L^c=\bigcup_{m\ge1}B_m^c$ 的概率也是零。

**两两独立的情形.** 回看四格图，其中 $C$ 表示两次抛掷的结果相同。若 $A$ 和 $B$ 都不发生，结果只能是 $\mathrm{TT}$，这时 $C$ 发生。因此

$$
P(A^c\cap B^c\cap C^c)=0\ne(1/2)^3.
$$

可见两两独立并不保证所有补事件同时发生的概率等于各自概率的乘积。为了估计 $P(D_{m,N})$，我们改用 $A_m,\ldots,A_N$ 中发生的事件个数

$$
Z_{m,N}=\sum_{n=m}^N\mathbf 1_{A_n}.
$$

发生次数的期望是 $a_{m,N}$。计算方差时，交叉项只涉及两个不同下标的指示变量。由两两独立性，它们的协方差为零，所以

$$
\operatorname{Var}(Z_{m,N})
=\sum_{n=m}^N p_n(1-p_n)\le a_{m,N}.
$$

若一次也没发生，$Z_{m,N}$ 与它的期望就相差 $a_{m,N}$。固定 $m$，当 $N$ 充分大时，$a_{m,N}>0$。由 Chebyshev 不等式，

$$
\begin{aligned}
P(D_{m,N})&=P(Z_{m,N}=0)\\
&\le\frac{\operatorname{Var}(Z_{m,N})}{a_{m,N}^2}\\
&\le\frac{1}{a_{m,N}}\longrightarrow0.
\end{aligned}
$$

和前面一样，对每个起点都有 $P(B_m^c)=0$，从而 $P(L)=1$。

**两列记录.** 抛硬币的两列记录中，每行都有 $p_n=1/2$，所以 $\sum_n p_n$ 在两列中都发散。第二列各次抛掷相互独立，第二引理给出 $P(L)=1$。第一列各行记录的却是同一次抛掷，所有 $A_n$ 都是同一个事件 $A$。这时 $L=A$，所以 $P(L)=1/2$。

若 $p_n$ 随 $n$ 增大而趋于零，两列的答案还会不同吗？这次从 $(0,1)$ 上的均匀分布抽取随机数。两列的第 $n$ 行都记录抽到的数是否小于阈值 $r_n=1/(n+1)$，相应事件的概率都是 $p_n=r_n$。

第一列只抽一次，各行都用同一个数 $U$，即 $A_n=\{U<r_n\}$。只要 $U>0$，从某一行起就有 $r_n<U$。由于 $P(U>0)=1$，可知 $P(L)=0$。

第二列每行都独立地重抽一个数 $U_n$，即 $A_n=\{U_n<r_n\}$。从第 $m$ 行到第 $N$ 行，每个数都不小于相应阈值的概率为

$$
\prod_{n=m}^N\frac{n}{n+1}=\frac{m}{N+1}.
$$

固定 $m$，让 $N\to\infty$，右边趋于零。和第二引理的证明一样，这就给出 $P(L)=1$。

若把两列中第 $n$ 行的阈值都改成 $r_n^2$，则 $p_n=1/(n+1)^2$，概率之和收敛。由第一引理，无论抽一次还是逐行重抽，几乎必然都只有有限多行的数小于相应阈值。

**Kolmogorov 零一律.** 删去开头任意有限行，都不影响我们判断正面是否出现了无穷多次。一般地，设第 $n$ 项提供的信息由子 $\sigma$-代数 $\mathcal G_n$ 表示。对于某个事件，若无论 $m$ 多大，只凭第 $m$ 项及以后的信息都能判断它是否发生，就称它为**尾事件**。所有尾事件构成**尾 $\sigma$-代数**

$$
\mathcal T=\bigcap_{m\ge1}\sigma\!\left(\bigcup_{n\ge m}\mathcal G_n\right).
$$

若这些 $\mathcal G_n$ 相互独立，则每个尾事件的概率只能是 $0$ 或 $1$。

设 $A\in\mathcal T$。对每个 $m$，$A$ 都属于从第 $m+1$ 项起生成的 $\sigma$-代数。前 $m$ 项和此后的各项分属两组，下标不重叠。由相互独立性和补充中的分组结论，$A$ 独立于 $\mathcal F_m=\sigma(\mathcal G_1\cup\cdots\cup\mathcal G_m)$。

这些 $\mathcal F_m$ 递增，所以 $\bigcup_m\mathcal F_m$ 是一个 $\pi$-系。它和 $\bigcup_n\mathcal G_n$ 生成同一个 $\sigma$-代数。由 $\pi$-$\lambda$ 定理，$A$ 也独立于这个 $\sigma$-代数，特别地独立于自身。于是

$$
P(A)=P(A\cap A)=P(A)^2.
$$

取 $\mathcal G_n=\sigma(A_n)$，则 $L$ 是尾事件。开头的第二列满足零一律的独立性假设，第一列不满足。对相互独立的事件列，零一律给出两种可能，两条 Borel–Cantelli 引理再根据 $\sum_n p_n$ 是否收敛，判定 $P(L)$ 究竟取哪个值。

设 $X_n$ 是实值随机变量，取 $\mathcal G_n=\sigma(X_n)$。级数 $\sum_n X_n$ 收敛也是尾事件，即使各项不独立也如此。若 $X_n$ 相互独立，则每个 $\mathcal T$-可测的实值随机变量都几乎必然等于常数。这两个结论的证明见补充。

## 关联

**乘积期望与特征函数.** 设 $X,Y$ 是独立可积的实值随机变量。它们的联合分布是乘积测度。先由 [[product-measure-and-fubini-tonelli|Tonelli 定理]]验证 $XY$ 可积，再用 Fubini 定理分解期望，得到

$$
\begin{aligned}
\mathbb E|XY|&=\mathbb E|X|\mathbb E|Y|<\infty,\\
\mathbb E[XY]&=\mathbb E[X]\mathbb E[Y].
\end{aligned}
$$

若 $X,Y$ 的二阶矩都有限，第二个等式就说明它们不相关。

对独立的实值随机变量 $X,Y$，计算和的特征函数并不要求 $X,Y$ 可积。事实上，对任意 $u\in\mathbb R$，$\mathrm e^{\mathrm iuX}$ 和 $\mathrm e^{\mathrm iuY}$ 也相互独立，且模都等于 $1$。对这两个有界的复值随机变量应用乘积期望公式，得到

$$
\begin{aligned}
\varphi_{X+Y}(u)
&=\mathbb E[\mathrm e^{\mathrm iuX}\mathrm e^{\mathrm iuY}]\\
&=\varphi_X(u)\varphi_Y(u).
\end{aligned}
$$

**联合正态与独立.** 若随机向量 $X=(X_1,\ldots,X_d)$ 服从联合正态分布且各分量两两不相关，协方差矩阵就是对角阵。记第 $j$ 个分量的均值和方差为 $\mu_j,\sigma_j^2$。对 $u=(u_1,\ldots,u_d)\in\mathbb R^d$，联合特征函数便分解为

$$
\begin{aligned}
\varphi_X(u)
&=\prod_{j=1}^d\mathrm e^{\mathrm i\mu_j u_j-\sigma_j^2u_j^2/2}\\
&=\prod_{j=1}^d\varphi_{X_j}(u_j).
\end{aligned}
$$

这也是各边缘分布的乘积测度的特征函数。由特征函数的唯一性，联合分布就是这个乘积测度，故各分量相互独立。这个论证允许有的分量方差为零。

若只知道各分量分别服从正态分布，两两不相关就不再保证独立。设 $X$ 服从标准正态分布，$\varepsilon$ 独立于 $X$，等概率取 $\pm1$。由对称性，$\varepsilon X$ 也服从标准正态分布。$X$ 与 $\varepsilon X$ 的协方差是 $\mathbb E[\varepsilon X^2]=0$。但 $|X|<1$ 和 $|\varepsilon X|<1$ 是同一个事件，概率严格介于 $0$ 和 $1$ 之间，所以 $X$ 与 $\varepsilon X$ 不独立。

**两笔持仓的收益率.** 同一个因素可以决定两笔持仓的收益率是否为零。一旦有涨跌，两笔持仓各自的涨跌方向仍可以彼此独立。设它们在同一持有期的简单收益率为

$$
R_1=aZU,\qquad R_2=aZV,\qquad 0<a<1.
$$

其中 $Z$ 以概率 $p\in(0,1)$ 取 $1$，否则取 $0$。$U,V$ 各以相同概率取 $\pm1$，且 $Z,U,V$ 相互独立。两个收益率的均值都是零，又有

$$
\mathbb E[R_1R_2]=a^2\mathbb E[Z^2]\mathbb E[U]\mathbb E[V]=0.
$$

所以它们不相关。每笔持仓亏损的概率都是 $p/2$。两笔同时亏损，当且仅当 $Z=1$ 且 $U=V=-1$。两笔持仓受同一个 $Z$ 影响，所以计算联合概率时，因子 $p$ 只出现一次。于是

$$
\begin{aligned}
P(R_1<0,R_2<0)&=p\cdot\tfrac12\cdot\tfrac12\\
&=\tfrac p4>\tfrac{p^2}4.
\end{aligned}
$$

忽略两笔持仓对 $Z$ 的[[two-layer-portfolio-protection|共同暴露]]，把两个亏损概率相乘，就会低估同时亏损的概率。

**几乎必然收敛的子列.** 若 $X_n$ [[modes-of-convergence-and-limit-theorems|依概率收敛]]到 $X$，先取一列递减到零的误差限 $2^{-k}$。对每个固定的 $k$，误差超过 $2^{-k}$ 的概率随 $n\to\infty$ 趋于零，所以可以依次选取严格递增的下标 $n_k$，使

$$
P(|X_{n_k}-X|>2^{-k})\le 2^{-k}.
$$

右边可求和。由第一 Borel–Cantelli 引理，对几乎每个 $\omega$，从某个 $k$ 起都有 $|X_{n_k}(\omega)-X(\omega)|\le 2^{-k}$。于是 $X_{n_k}$ 几乎必然收敛到 $X$。

## 补充

### 从生成族到独立的 σ-代数

设 $(\mathcal P_i)_{i\in I}$ 是同一概率空间 $(\Omega,\mathcal F,P)$ 上的一族 $\pi$-系，每个都含 $\Omega$。假定对任意非空有限下标集 $J\subseteq I$，从每个 $\mathcal P_j$（$j\in J$）各取一个事件 $A_j$，交集的概率总等于各项概率的乘积。要证明各个 $\sigma(\mathcal P_i)$ 相互独立，可以逐个扩大 $A_j$ 的选取范围。

选定 $i\in J$，固定其余各项，记 $D=\bigcap_{j\in J\setminus\{i\}}A_j$。先在乘法公式中取 $A_i=\Omega$，得到

$$
P(D)=\prod_{j\in J\setminus\{i\}}P(A_j).
$$

再让 $A_i$ 取遍 $\mathcal P_i$，就知道下列两个有限测度

$$
A\longmapsto P(A\cap D),\qquad
A\longmapsto P(A)P(D)
$$

在 $\mathcal P_i$ 上一致。由 $\pi$-$\lambda$ 定理，它们在 $\sigma(\mathcal P_i)$ 上也一致。因此第 $i$ 个事件可以从整个 $\sigma(\mathcal P_i)$ 中选取，乘法公式仍然成立。对 $J$ 中的下标逐个做这一步，就得到了这些 $\sigma$-代数的独立性。

对相互独立的事件 $A_i$ 取 $\mathcal P_i=\{\Omega,A_i\}$，就知道 $\sigma(A_i)$ 相互独立。因 $A_i^c\in\sigma(A_i)$，任意几项都可以换成补事件。

还可以把相互独立的 $\mathcal G_i$ 按互不相交的下标集分组。在下标集为 $J$ 的一组中，取有限个不同的下标 $i\in J$，从对应的每个 $\mathcal G_i$ 中各取一个事件，再取交。这样的交集连同 $\Omega$ 构成一个 $\pi$-系，生成 $\sigma(\bigcup_{i\in J}\mathcal G_i)$。各组下标不重叠，所以这些 $\pi$-系之间满足乘法公式。由上面的论证，各组生成的 $\sigma$-代数相互独立。

### 尾事件与尾可测随机变量

设 $X_n$ 是实值随机变量，$\mathcal G_n=\sigma(X_n)$。由 Cauchy 收敛准则，级数 $\sum_n X_n$ 收敛当且仅当对每个正整数 $k$ 都存在 $m$，使得

$$
\left|\sum_{j=p}^q X_j\right|<\frac1k
\qquad(q\ge p\ge m).
$$

给定任意起点 $r$，都可以要求 $m\ge r$。这时每个不等式只涉及下标不小于 $r$ 的变量，所有量词都只涉及可列并或可列交。因此收敛事件属于每个 $\sigma(\bigcup_{n\ge r}\mathcal G_n)$，是尾事件。这一步无须独立性。

现在假设 $\mathcal G_n$ 相互独立，记它们的尾 $\sigma$-代数为 $\mathcal T$。若 $Y$ 是 $\mathcal T$-可测的实值随机变量，对每个有理数 $q$，$\{Y\le q\}$ 都是尾事件。由零一律，$P(Y\le q)$ 只能取 $0$ 或 $1$。令

$$
c=\inf\{q\in\mathbb Q:P(Y\le q)=1\}.
$$

分布函数在负无穷和正无穷处的极限分别为 $0$ 和 $1$，所以 $c$ 是有限实数。对每个有理数 $q<c$，$P(Y\le q)=0$，而对每个有理数 $q>c$，$P(Y>q)=0$。利用有理数的稠密性，分别取可列并，得到 $P(Y<c)=P(Y>c)=0$，故 $Y=c$ 几乎必然成立。

# Independence and the Borel–Cantelli lemmas

Use a fair coin to fill two columns. Toss it once and copy the result down the entire first column. For the second column, make a fresh independent toss for each row.

In either column the probability of heads in row $n$ is $1/2$. Is the probability of seeing heads infinitely often also the same? In the first column we see heads infinitely often if and only if that one toss comes up heads, so the probability is $1/2$.

In the second column, if we see heads only finitely often, every entry from some row onward must be tails. For any fixed starting row, the probability of $k$ consecutive tails starting there is $2^{-k}$ by independence. Letting $k\to\infty$ shows that the probability of seeing nothing but tails from that row onward is zero. There are only countably many possible starting rows, so we see heads infinitely often almost surely.

For either column, let $A_n$ be the event that row $n$ shows heads. More generally, for any sequence of events $(A_n)$, what is the probability that infinitely many of them occur? The first of the two **Borel–Cantelli lemmas** gives a sufficient condition for this probability to be zero. The second gives a sufficient condition for it to be one.

## Definition

::: definition [Independence of events] {#def-independent-events}
Let $(A_i)_{i\in I}$ be a family of events on a probability space $(\Omega,\mathcal F,P)$. The events are **mutually independent** if, for every nonempty finite set $J\subseteq I$, we have

$$
P\!\left(\bigcap_{i\in J}A_i\right)=\prod_{i\in J}P(A_i),
$$

whereas **pairwise independence** requires this equality only when $J$ has two elements.
:::

::: definition [Independence of σ-algebras and random variables] {#def-independent-random-variables}
A family $(\mathcal G_i)_{i\in I}$ of [[sigma-algebra-and-measurable-space|sub-$\sigma$-algebras]] on $(\Omega,\mathcal F,P)$ is **mutually independent** if every choice of one event $A_i$ from each $\mathcal G_i$ gives a mutually independent family of events.

Let $(X_i)_{i\in I}$ be random variables on the same probability space. The $\sigma$-algebra $\sigma(X_i)$ generated by $X_i$ consists of all events $\{X_i\in D\}$ with $D$ measurable in the state space of $X_i$. The variables are **mutually independent** if the $\sigma$-algebras $\sigma(X_i)$ are mutually independent.

In both definitions, restricting the requirement to pairs of distinct indices gives **pairwise independence**.
:::

::: definition [Limsup of a sequence of events] {#def-limsup-events}
Let $A_1,A_2,\ldots$ be events on the same probability space. The event that at least one of $A_m,A_{m+1},\ldots$ occurs is

$$
B_m=\bigcup_{n\ge m}A_n.
$$

Infinitely many of the $A_n$ occur if and only if every $B_m$ occurs. We call this event the **limsup** of the sequence and write

$$
L=\limsup_{n\to\infty}A_n
=\bigcap_{m\ge1}B_m=\{A_n\ \mathrm{i.o.}\},
$$

where $\mathrm{i.o.}$ stands for “infinitely often”. For a given outcome $\omega$, we count the indices $n$ for which $\omega\in A_n$, even if the same event appears at several indices.
:::

## Examples

**Pairwise and mutual independence.** Toss a fair coin twice independently, as in the first two rows of the second column. Write $\mathrm H$ for heads and $\mathrm T$ for tails. Let $A$ be heads on the first toss, $B$ heads on the second and $C$ matching outcomes. The four outcomes are equally likely.

![Two tosses give HH and HT in the top row, TH and TT in the bottom row. A is the top row, B the left column and C the pair HH and TT. Only HH belongs to all three.](#fig-1)
*Event $A$ occupies the top row, $B$ the left column and $C$ the shaded diagonal. Each pair intersects in the outlined cell at the top left, as do all three events.*

Each event has probability $1/2$, and the probability that any given pair occurs together is $1/4$. Thus the events are pairwise independent. Yet if both tosses come up heads, $C$ is certain to occur. In fact,

$$
\begin{aligned}
P(A\cap B\cap C)&=\tfrac14,\\
P(A)P(B)P(C)&=\tfrac18.
\end{aligned}
$$

The three events are not mutually independent. Replacing $C$ by “the outcomes differ” gives a coin-toss version of Bernstein’s four-ticket example, in which the three events have empty intersection.

**Zero covariance and independence.** Two real random variables with finite second moments are **uncorrelated** if their covariance is zero. Even then, the value of one variable may determine the other completely. Let $U$ be uniform on $(-1,1)$. By symmetry $\mathbb E[U]=\mathbb E[U^3]=0$, so

$$
\operatorname{Cov}(U,U^2)=\mathbb E[U^3]-\mathbb E[U]\mathbb E[U^2]=0.
$$

To rule out independence, it suffices to find one event determined by $U$ and one by $U^2$ for which the product formula fails. The conditions $|U|<1/2$ and $U^2<1/4$ describe the same event. The probability that both hold is $1/2$, while the product of their probabilities is only $1/4$.

## Properties

**Equivalent characterizations.** Let $A$ and $B$ be events on the same probability space. When $P(B)>0$, they are independent if and only if conditioning on $B$ leaves the probability of $A$ unchanged. In symbols,

$$
P(A\mid B)=\frac{P(A\cap B)}{P(B)}=P(A).
$$

If $P(B)=0$, the ratio is undefined, but the product formula holds for every event $A$.

Real random variables are mutually independent if and only if the [[pushforward-measure-and-distribution|joint law]] of every finite subfamily is the [[product-measure-and-fubini-tonelli|product of its marginals]]. Take any finite subfamily, relabel its members $X_1,\ldots,X_k$ and write $\mu_j$ for the law of $X_j$. For Borel sets $D_1,\ldots,D_k$, independence gives

$$
P\!\left(\bigcap_{j=1}^k\{X_j\in D_j\}\right)
=\prod_{j=1}^k\mu_j(D_j).
$$

Thus the joint law and the product measure agree on all Borel rectangles. By the [[sigma-algebra-and-measurable-space|$\pi$-$\lambda$ theorem]] they agree on every Borel set in $\mathbb R^k$. Conversely, evaluating the product measure on rectangles gives precisely the equalities required for independence.

**First Borel–Cantelli lemma.** For any sequence of events $(A_n)_{n\ge1}$, put $p_n=P(A_n)$ and $L=\{A_n\ \mathrm{i.o.}\}$. If $\sum_{n\ge1}p_n<\infty$, then $P(L)=0$.

Indeed, $L$ is contained in every tail union $B_m=\bigcup_{n\ge m}A_n$, so

$$
P(L)\le P(B_m)\le\sum_{n\ge m}p_n
\xrightarrow[m\to\infty]{}0.
$$

The second inequality uses only countable subadditivity. No independence is required.

**Second Borel–Cantelli lemma.** For a sequence of events $(A_n)_{n\ge1}$, again put $p_n=P(A_n)$ and $L=\{A_n\ \mathrm{i.o.}\}$. If $\sum_{n\ge1}p_n=\infty$ and the events $A_n$ are pairwise independent, then $P(L)=1$.

First assume mutual independence. As in the coin example, we need to show that the probability of no occurrences from some point onward is zero. Fix a starting index $m$. For $N\ge m$, put

$$
D_{m,N}=\bigcap_{n=m}^N A_n^c,\qquad
a_{m,N}=\sum_{n=m}^N p_n.
$$

The event $D_{m,N}$ occurs when none of $A_m,\ldots,A_N$ occurs. Taking complements preserves mutual independence, as shown in the supplement. Using $1-x\le\mathrm e^{-x}$, we obtain

$$
\begin{aligned}
P(D_{m,N})&=\prod_{n=m}^N(1-p_n)\\
&\le\mathrm e^{-a_{m,N}}\longrightarrow0.
\end{aligned}
$$

Since $\sum_n p_n$ diverges, $a_{m,N}\to\infty$ as $N\to\infty$ with $m$ fixed. The events $D_{m,N}$ decrease to $B_m^c$, so continuity from above gives $P(B_m^c)=0$. There are only countably many starting indices, so $L^c=\bigcup_{m\ge1}B_m^c$ also has probability zero.

**Pairwise independence.** Recall the four outcomes in the diagram, where $C$ is the event that the tosses match. If neither $A$ nor $B$ occurs, the outcome must be $\mathrm{TT}$, so $C$ occurs. Thus

$$
P(A^c\cap B^c\cap C^c)=0\ne(1/2)^3.
$$

Pairwise independence does not justify multiplying the probabilities of all the complements. To estimate $P(D_{m,N})$, let $Z_{m,N}$ count how many of $A_m,\ldots,A_N$ occur. Then

$$
Z_{m,N}=\sum_{n=m}^N\mathbf 1_{A_n}.
$$

Its mean is $a_{m,N}$. Pairwise independence makes the covariance of any two distinct indicators zero, so

$$
\operatorname{Var}(Z_{m,N})
=\sum_{n=m}^N p_n(1-p_n)\le a_{m,N}.
$$

If none of the events occurs, the count differs from its mean by $a_{m,N}$. For fixed $m$ and sufficiently large $N$, $a_{m,N}>0$. Chebyshev’s inequality gives

$$
\begin{aligned}
P(D_{m,N})&=P(Z_{m,N}=0)\\
&\le\frac{\operatorname{Var}(Z_{m,N})}{a_{m,N}^2}\\
&\le\frac{1}{a_{m,N}}\longrightarrow0.
\end{aligned}
$$

As before, $P(B_m^c)=0$ for every $m$ and hence $P(L)=1$.

**The two columns.** In the coin example, $p_n=1/2$ for every row, so $\sum_n p_n$ diverges in both columns. The tosses in the second column are independent, so the second lemma gives $P(L)=1$. In the first column each row records the same toss. All the $A_n$ are the same event $A$, so $L=A$ and $P(L)=1/2$.

Can the answers still differ when $p_n\to0$? This time draw numbers uniformly from $(0,1)$. In both columns, row $n$ records whether the number falls below the threshold $r_n=1/(n+1)$. In either case $p_n=r_n$.

For the first column, draw a single number $U$ and reuse it in every row, so $A_n=\{U<r_n\}$. Whenever $U>0$, eventually $r_n<U$. Since $P(U>0)=1$, we have $P(L)=0$.

For the second column, draw a fresh independent number $U_n$ for each row, so $A_n=\{U_n<r_n\}$. The probability that no number from row $m$ through row $N$ falls below its threshold is

$$
\prod_{n=m}^N\frac{n}{n+1}=\frac{m}{N+1}.
$$

For each fixed $m$ the right-hand side tends to zero as $N\to\infty$. As in the proof of the second lemma, this gives $P(L)=1$.

Now replace the threshold in row $n$ of both columns by $r_n^2$. The probabilities $p_n=1/(n+1)^2$ are summable. By the first lemma, almost surely only finitely many rows in each column have a value below the corresponding threshold.

**Kolmogorov’s zero–one law.** Discarding any finite number of initial rows has no effect on whether we see heads infinitely often. We can decide this question using only the information from row $m$ onward, no matter how large $m$ is. More generally, let a sub-$\sigma$-algebra $\mathcal G_n$ represent the information at index $n$. The **tail $\sigma$-algebra** is

$$
\mathcal T=\bigcap_{m\ge1}\sigma\!\left(\bigcup_{n\ge m}\mathcal G_n\right)
$$

and its members are **tail events**. If the $\mathcal G_n$ are mutually independent, every tail event has probability zero or one.

Take $A\in\mathcal T$. For every $m$, it belongs to the $\sigma$-algebra generated by $\mathcal G_{m+1},\mathcal G_{m+2},\ldots$. The first $m$ indices and all subsequent indices form disjoint groups. By mutual independence and the grouping argument in the supplement, $A$ is independent of $\mathcal F_m=\sigma(\mathcal G_1\cup\cdots\cup\mathcal G_m)$.

As the $\mathcal F_m$ increase, their union is a $\pi$-system generating the same $\sigma$-algebra as all the $\mathcal G_n$ together. By the $\pi$-$\lambda$ theorem, $A$ is independent of this entire $\sigma$-algebra, in particular of itself. Thus

$$
P(A)=P(A\cap A)=P(A)^2.
$$

For $\mathcal G_n=\sigma(A_n)$, the event $L$ is a tail event. Of the original two columns, only the second meets the independence hypothesis of the zero–one law. For mutually independent events the law leaves two possible values for $P(L)$, and the Borel–Cantelli lemmas tell us which one holds according to whether $\sum_n p_n$ converges.

For real random variables $X_n$, put $\mathcal G_n=\sigma(X_n)$. Convergence of the series $\sum_n X_n$ is a tail event even without independence. If the variables are mutually independent, every real-valued $\mathcal T$-measurable random variable is almost surely constant. The supplement gives both arguments.

## Connections

**Products and characteristic functions.** Let $X,Y$ be independent integrable real random variables. Their joint law is a product measure. Applying [[product-measure-and-fubini-tonelli|Tonelli’s theorem]] to $|XY|$ and then Fubini’s theorem to $XY$ gives

$$
\begin{aligned}
\mathbb E|XY|&=\mathbb E|X|\mathbb E|Y|<\infty,\\
\mathbb E[XY]&=\mathbb E[X]\mathbb E[Y].
\end{aligned}
$$

If $X$ and $Y$ have finite second moments, the second identity shows that they are uncorrelated.

To compute the characteristic function of $X+Y$ for independent real random variables $X$ and $Y$, we can drop the integrability assumption. For each real $u$, the complex random variables $\mathrm e^{\mathrm iuX}$ and $\mathrm e^{\mathrm iuY}$ are independent and have modulus one. Factoring the expectation of their product gives

$$
\begin{aligned}
\varphi_{X+Y}(u)
&=\mathbb E[\mathrm e^{\mathrm iuX}\mathrm e^{\mathrm iuY}]\\
&=\varphi_X(u)\varphi_Y(u).
\end{aligned}
$$

**Joint normality and independence.** If $X=(X_1,\ldots,X_d)$ is **jointly Gaussian** and its components are pairwise uncorrelated, its covariance matrix is diagonal. Write $\mu_j$ and $\sigma_j^2$ for the mean and variance of $X_j$. For $u=(u_1,\ldots,u_d)\in\mathbb R^d$ the joint characteristic function factors as

$$
\begin{aligned}
\varphi_X(u)
&=\prod_{j=1}^d\mathrm e^{\mathrm i\mu_j u_j-\sigma_j^2u_j^2/2}\\
&=\prod_{j=1}^d\varphi_{X_j}(u_j).
\end{aligned}
$$

This is also the characteristic function of the product of the marginal laws. Uniqueness of characteristic functions gives equality of the laws, so the components are mutually independent. The argument allows variances of zero.

With only marginal normality, uncorrelated variables can still be dependent. Let $X$ be standard normal and let $\varepsilon$ be an independent random sign taking the values $\pm1$ with equal probability. By symmetry $\varepsilon X$ is also standard normal. The covariance of $X$ and $\varepsilon X$ is $\mathbb E[\varepsilon X^2]=0$. But $|X|<1$ and $|\varepsilon X|<1$ describe the same event of probability strictly between zero and one, so $X$ and $\varepsilon X$ are dependent.

**Returns on two positions.** A single factor can determine whether two returns are zero. Conditional on a move, their signs can still be independent. Suppose the simple returns over the same holding period are

$$
R_1=aZU,\qquad R_2=aZV,\qquad 0<a<1.
$$

Here $Z$ equals $1$ with probability $p\in(0,1)$ and $0$ otherwise. Both $U$ and $V$ take the values $\pm1$ with equal probability, and $Z,U,V$ are mutually independent. The two returns have mean zero, and

$$
\mathbb E[R_1R_2]=a^2\mathbb E[Z^2]\mathbb E[U]\mathbb E[V]=0.
$$

Thus the returns are uncorrelated. Each position loses money with probability $p/2$. Both lose money if and only if $Z=1$ and $U=V=-1$. Since the two positions share the same $Z$, the factor $p$ enters the joint probability only once. We get

$$
\begin{aligned}
P(R_1<0,R_2<0)&=p\cdot\tfrac12\cdot\tfrac12\\
&=\tfrac p4>\tfrac{p^2}4.
\end{aligned}
$$

Multiplying the two loss probabilities ignores the [[two-layer-portfolio-protection|shared exposure]] to $Z$ and underestimates the chance of simultaneous losses.

**Almost sure convergence along a subsequence.** Suppose $X_n$ [[modes-of-convergence-and-limit-theorems|converges in probability]] to $X$. Choose error tolerances $2^{-k}$ decreasing to zero. For fixed $k$, the probability that the error exceeds $2^{-k}$ tends to zero as $n\to\infty$. We can therefore choose strictly increasing indices $n_k$ such that

$$
P(|X_{n_k}-X|>2^{-k})\le 2^{-k}.
$$

The bounds are summable. By the first Borel–Cantelli lemma, for almost every $\omega$ we have $|X_{n_k}(\omega)-X(\omega)|\le 2^{-k}$ for all sufficiently large $k$. Thus $X_{n_k}$ converges to $X$ almost surely.

## Supplements

### From generating classes to independent σ-algebras

Let $(\mathcal P_i)_{i\in I}$ be a family of $\pi$-systems on the same probability space $(\Omega,\mathcal F,P)$, each containing $\Omega$. Suppose that for any nonempty finite set $J\subseteq I$, the product formula holds whenever we choose one event $A_j$ from each $\mathcal P_j$ with $j\in J$. To show that the $\sigma(\mathcal P_i)$ are mutually independent, we extend the range of choices one index at a time.

Choose $i\in J$ and hold the other events fixed. Write $D=\bigcap_{j\in J\setminus\{i\}}A_j$. First take $A_i=\Omega$ in the product formula to obtain

$$
P(D)=\prod_{j\in J\setminus\{i\}}P(A_j).
$$

Now let $A_i$ range over $\mathcal P_i$. The two finite measures

$$
A\longmapsto P(A\cap D),\qquad
A\longmapsto P(A)P(D)
$$

agree on $\mathcal P_i$. By the $\pi$-$\lambda$ theorem they agree on $\sigma(\mathcal P_i)$. The product formula therefore still holds when the event at index $i$ is chosen from all of $\sigma(\mathcal P_i)$. Repeating this step for every $i\in J$ proves independence of the generated $\sigma$-algebras.

For mutually independent events $A_i$, take $\mathcal P_i=\{\Omega,A_i\}$. Then the $\sigma(A_i)$ are mutually independent. Since $A_i^c\in\sigma(A_i)$, we may replace any of the events by their complements.

We may also group mutually independent $\mathcal G_i$ by disjoint sets of indices. Within each group take finite intersections using one event from each of finitely many distinct indices. Together with $\Omega$ these intersections form a $\pi$-system generating the $\sigma$-algebra of that group. Disjointness of the index sets gives the product formula across groups. The preceding argument then proves independence of the $\sigma$-algebras generated by the groups.

### Tail events and tail-measurable random variables

Let $X_n$ be real random variables and put $\mathcal G_n=\sigma(X_n)$. By the Cauchy criterion, the series $\sum_n X_n$ converges if and only if for each positive integer $k$ there is an $m$ such that

$$
\left|\sum_{j=p}^q X_j\right|<\frac1k
\qquad(q\ge p\ge m).
$$

For any starting index $r$ we can require $m\ge r$. Each inequality then involves only variables from index $r$ onward, and the quantifiers give countable unions and intersections. Thus the convergence event belongs to every $\sigma(\bigcup_{n\ge r}\mathcal G_n)$ and is a tail event. This step requires no independence.

Now suppose the $\mathcal G_n$ are mutually independent and write $\mathcal T$ for their tail $\sigma$-algebra. If $Y$ is a real-valued $\mathcal T$-measurable random variable, $\{Y\le q\}$ is a tail event for every rational $q$. By the zero–one law, $P(Y\le q)$ is either zero or one. Define

$$
c=\inf\{q\in\mathbb Q:P(Y\le q)=1\}.
$$

The distribution function tends to zero at $-\infty$ and to one at $+\infty$, so $c$ is finite. For each rational $q<c$, $P(Y\le q)=0$. For each rational $q>c$, $P(Y>q)=0$. By density of the rationals, taking countable unions on the two sides gives $P(Y<c)=P(Y>c)=0$. Thus $Y=c$ almost surely.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[every node/.style={font=\large}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \fill[sea!15] (0,1.2) rectangle (1.8,2.4);
  \fill[sea!15] (1.8,0) rectangle (3.6,1.2);
  \draw[black!55,line width=.65pt] (0,0) rectangle (3.6,2.4) (1.8,0)--(1.8,2.4) (0,1.2)--(3.6,1.2);
  \draw[rust,line width=1.1pt] (.09,1.29) rectangle (1.71,2.31);
  \node[text=rust] at (.9,1.8) {$\mathrm{HH}$};
  \node at (2.7,1.8) {$\mathrm{HT}$};
  \node at (.9,.6) {$\mathrm{TH}$};
  \node[text=sea] at (2.7,.6) {$\mathrm{TT}$};
  \draw[sea,line width=.8pt] (-.08,2.4)--(-.18,2.4)--(-.18,1.2)--(-.08,1.2);
  \draw[sea,line width=.8pt] (0,2.48)--(0,2.58)--(1.8,2.58)--(1.8,2.48);
  \node[left=1pt,text=sea] at (-.18,1.8) {$A$};
  \node[above=1pt,text=sea] at (.9,2.58) {$B$};
  \node[below=4pt,text=sea] at (1.8,0) {$C=\{\mathrm{HH},\mathrm{TT}\}$};
\end{tikzpicture}
```
