+++
order = 14
keywords = ["结合素理想", "相伴点", "associated point", "嵌入素理想", "embedded prime"]
catalog_order = 12
related = ["prime-ideal", "generic-point", "schematically-dense", "noetherian", "kernel", "depth"]
glossary = ["I:associated prime ideal"]

[[references]]
author = "The Stacks Project Authors"
title = "Associated primes"
url = "https://stacks.math.columbia.edu/tag/00L9"
lang = "en"
locators = [{ locator = "§10.63 (Tag 00L9)" }]

[[references]]
author = "The Stacks Project Authors"
title = "Embedded points"
url = "https://stacks.math.columbia.edu/tag/083P"
lang = "en"
locators = [{ locator = "Lemma 31.4.5 (Tag 083P)" }]
+++

# 相伴素理想

在 $\mathbb Z/6$ 中，哪些整数乘以 $[2]$ 得零？恰好是 $3$ 的倍数。它们组成素理想 $(3)$。若把 $[2]$ 换成 $[1]$，所得的理想就是 $(6)$。由于 $2\cdot3\in(6)$，而 $2,3\notin(6)$，这个理想不是素理想。

一般地，给定模中的非零元，能把它乘成零的纯量组成一个理想。若这个理想是素理想，就称它为该模的**相伴素理想**。

## 定义

设 $A$ 是交换环，$M$ 是 $A$-模。元素 $m\in M$ 的**零化理想**是
$$
\operatorname{Ann}_A(m)=\{a\in A\mid am=0\}.
$$
若[[prime-ideal|素理想]] $\mathfrak p$ 是某个非零元 $m\in M$ 的零化理想，就称 $\mathfrak p$ 为 $M$ 的**相伴素理想**。全体相伴素理想记作 $\operatorname{Ass}_A(M)$。环 $A$ 的相伴素理想指 $A$ 作为自身的模的相伴素理想。

设 $\mathcal F$ 是概形 $X$ 上的[[quasi-coherent-sheaf|拟凝聚层]]。若局部环 $\mathcal O_{X,x}$ 的极大理想是茎 $\mathcal F_x$ 的相伴素理想，就称 $x$ 为 $\mathcal F$ 的**相伴点**。$X$ 的相伴点指结构层的相伴点。

## 等价刻画

设 $\mathfrak p$ 是 $A$ 的素理想。则 $\mathfrak p\in\operatorname{Ass}_A(M)$ 当且仅当 $M$ 中有同构于 $A/\mathfrak p$ 的子模。

事实上，将 $a\in A$ 映到 $am\in M$ 的同态以 $\operatorname{Ann}_A(m)$ 为[[kernel|核]]。若这个核是 $\mathfrak p$，同态就有下图中的分解。

![从 A 到 M 的同态经商映射分解，诱导从 A 模 p 到 M 的单射。](#fig-1)
*虚线是单射 $[a]\mapsto am$，其像为循环子模 $Am$。*

反过来，给定这样的单射，取 $m$ 为 $[1]$ 的像，就有 $\operatorname{Ann}_A(m)=\mathfrak p$。

## 例子

**带嵌入点的直线.** 取域 $k$ 和环 $A=k[x,y]/(x^2,xy)$。每个元素都能唯一地写成 $a=f(y)+cx$，其中 $f\in k[y]$，$c\in k$。由 $ax=f(0)x$ 和 $ay=yf(y)$ 得到
$$
\operatorname{Ann}_A(x)=(x,y),\qquad
\operatorname{Ann}_A(y)=(x).
$$
这两个理想都是素理想，因为相应的商环分别是 $k$ 和 $k[y]$。还有别的相伴素理想吗？

任取非零元 $a=f(y)+cx$。若 $f=0$，则 $a$ 是 $x$ 的非零常数倍，零化理想仍为 $(x,y)$。若 $f\ne0$，则 $a$ 在整环 $A/(x)=k[y]$ 中的像非零。于是，能零化 $a$ 的元素在这个商环中都映到零，也就是都属于 $(x)$。

由于 $(x)=kx$，这时只需检验 $x$ 能否零化 $a$。利用 $ax=f(0)x$，把几种情形合在一起就得到
$$
\operatorname{Ann}_A(a)=
\begin{cases}
(x,y), & f=0,\\
(x), & f\ne0,\ f(0)=0,\\
(0), & f(0)\ne0.
\end{cases}
$$
零理想不是素理想，因为 $x\ne0$，而 $x^2=0$。

因此，$\operatorname{Ass}_A(A)=\{(x),(x,y)\}$。由前面的等价刻画，$Ay\cong A/(x)$，$Ax\cong A/(x,y)$。利用等式 $\operatorname{Supp}(A/J)=V(J)$，就能看出这两个子模的支撑。

![绿线是泛点的闭包。原点处的红色标记表示支撑在该点的幂零函数 x。](#fig-2)
*两个相伴素理想给出的支撑虽然不同，却都含有原点。*

整条直线是 $Ay$ 的支撑，$(x)$ 对应它的[[generic-point|泛点]]。非零函数 $x$ 却只支撑在原点。事实上，由 $yx=0$ 可知，在 $y$ 可逆处 $x$ 就变成零。

在 Noether 环上，若相伴素理想在模的支撑中不是极小元，就称它为**嵌入素理想**。这里 $(x)\subsetneq(x,y)$，所以原点是嵌入点。

**没有相伴素理想的非零环.** 令
$$
B=k[t_1,t_2,\ldots]/(t_1^2,t_2^2,\ldots).
$$
不含平方因子的单项式构成 $B$ 的一组 $k$-基。给定非零元 $b$，取一个在 $b$ 中没有出现的变量 $t_i$。于是 $t_i b\ne0$，但 $t_i^2b=0$。这说明 $\operatorname{Ann}_B(b)$ 不可能是素理想，故 $\operatorname{Ass}_B(B)=\varnothing$。

## 性质

**存在性与零因子.** 在这个有无穷多个变元的例子中，理想链 $(t_1)\subsetneq(t_1,t_2)\subsetneq\cdots$ 严格递增。若 $A$ 是 [[noetherian|Noether 环]]，理想满足升链条件。此时每个非零 $A$-模 $M$ 都有相伴素理想。

任取非零元 $m_0\in M$。在所有非零元的零化理想中，升链条件保证存在一个极大元 $I=\operatorname{Ann}_A(m)$，使得 $\operatorname{Ann}_A(m_0)\subseteq I$。若 $ab\in I$ 而 $b\notin I$，则 $bm\ne0$，且
$$
I\subseteq\operatorname{Ann}_A(bm),\qquad
a\in\operatorname{Ann}_A(bm).
$$
由极大性，两个理想相等，故 $a\in I$。这就证明了 $I$ 是素理想。

每个零化 $m_0$ 的元素都属于刚找到的相伴素理想。反过来，每个相伴素理想中的元素都零化某个非零元。因此 $M$ 上的[[zero-divisor|零因子]]恰好组成下列并集。
$$
\{a\in A\mid \exists\,m\ne0,\ am=0\}
=\bigcup_{\mathfrak p\in\operatorname{Ass}_A(M)}\mathfrak p.
$$

**短正合列.** 在任意交换环上，给定[[exact-sequence|短正合列]]
$$
0\longrightarrow M'\longrightarrow M\longrightarrow M''\longrightarrow 0,
$$
就有
$$
\begin{aligned}
\operatorname{Ass}_A(M')&\subseteq\operatorname{Ass}_A(M)\\
&\subseteq\operatorname{Ass}_A(M')\cup\operatorname{Ass}_A(M'').
\end{aligned}
$$
第一处包含关系来自 $M'\subseteq M$。要看第二处，取 $M$ 中同构于 $A/\mathfrak p$ 的子模 $N$。若 $N\cap M'=0$，则 $N$ 嵌入 $M''$。否则取交中的非零元，由于 $A/\mathfrak p$ 是整环，这个元素的零化理想仍是 $\mathfrak p$。

商模还可能有新的相伴素理想。例如，若 $p$ 是素数，则 $\mathbb Z/p$ 的相伴素理想是 $(p)$，而 $\mathbb Z$ 只有相伴素理想 $(0)$。

**有限性.** 设 $A$ 是 Noether 环，$M$ 是有限生成 $A$-模。为证明 $\operatorname{Ass}_A(M)$ 有限，从 $M_0=0$ 开始构造一条子模链。若 $M_i\ne M$，非零商模 $M/M_i$ 就有相伴素理想 $\mathfrak p_{i+1}$。在这个商模中取同构于 $A/\mathfrak p_{i+1}$ 的子模，记它在 $M$ 中的原像为 $M_{i+1}$。

每次构造都使子模严格增大。由于 $M$ 的子模满足升链条件，有限步后就得到
$$
0=M_0\subsetneq\cdots\subsetneq M_r=M,\qquad
M_i/M_{i-1}\cong A/\mathfrak p_i.
$$
每个 $A/\mathfrak p_i$ 作为 $A$-模只有一个相伴素理想 $\mathfrak p_i$。逐次对 $M_{i-1}\subset M_i$ 应用短正合列的结论，便有 $\operatorname{Ass}_A(M)\subseteq\{\mathfrak p_1,\ldots,\mathfrak p_r\}$。

**局部化与支撑.** 设 $A$ 是 Noether 环，$S\subseteq A$ 是乘性子集。作[[ring-localization|局部化]]后，只有与 $S$ 不相交的相伴素理想留下来。对任意与 $S$ 不相交的素理想 $\mathfrak p$，有
$$
\begin{aligned}
&\mathfrak p\in\operatorname{Ass}_A(M)\\
&\quad\Longleftrightarrow\quad
S^{-1}\mathfrak p\in\operatorname{Ass}_{S^{-1}A}(S^{-1}M).
\end{aligned}
$$
正向只需将单射 $A/\mathfrak p\hookrightarrow M$ 局部化。反过来，设 $m/u$ 的零化理想是 $S^{-1}\mathfrak p$。乘以单位 $u/1$ 后，$m/1$ 也有相同的零化理想。

由于 $A$ 是 Noether 环，可用有限个元素生成 $\mathfrak p$，记 $\mathfrak p=(a_1,\ldots,a_r)$。每个 $a_i/1$ 都零化 $m/1$，故存在 $s_i\in S$ 使得 $s_ia_im=0$。取 $s=\prod_i s_i$，就得到
$$
\mathfrak p\subseteq\operatorname{Ann}_A(sm).
$$
若 $asm=0$，由于 $s/1$ 可逆，就有 $a/1\in S^{-1}\mathfrak p$。而 $\mathfrak p$ 与 $S$ 不相交，故 $a\in\mathfrak p$。这就证明了反向包含。

取 $S=A\setminus\mathfrak p$，就得到 $\operatorname{Spec}A$ 上 $\widetilde M$ 的相伴点与 $M$ 的相伴素理想一一对应。它们都在 $M$ 的支撑中，即 $M_{\mathfrak p}\ne0$。

若 $\mathfrak p$ 在支撑中极小，则 $M_{\mathfrak p}$ 的支撑只有极大理想 $\mathfrak p A_{\mathfrak p}$。由存在性，它只能以这个理想为相伴素理想，故 $\mathfrak p\in\operatorname{Ass}_A(M)$。

## 关联

**概形论稠密性.** 带嵌入点的直线去掉原点后，所得的[[principal-open|主开集]] $D(y)$ 包含泛点，因而在拓扑上稠密。但非零函数 $x$ 限制到 $D(y)$ 后为零，故限制映射 $A\to A_y$ 不是单射，$D(y)$ 在这条直线中并不概形论稠密。一般地，局部 Noether 概形 $X$ 的开子概形 $U$ 在 $X$ 中[[schematically-dense|概形论稠密]]，当且仅当 $U$ 包含 $X$ 的所有相伴点。

**深度为零.** 设 $(R,\mathfrak m)$ 是 Noether 局部环，$M$ 是非零有限生成 $R$-模。则
$$
\operatorname{depth}_R M=0
\quad\Longleftrightarrow\quad
\mathfrak m\in\operatorname{Ass}_R(M).
$$
若 $\mathfrak m$ 是相伴素理想，它的所有元素都零化同一个非零元。于是 $\mathfrak m$ 中没有 $M$-正则元，故[[depth|深度]]为零。

反过来，若深度为零，$\mathfrak m$ 中的每个元素都是 $M$ 上的零因子。否则，取其中的 $M$-正则元 $a$，由 [[nakayama-lemma|Nakayama 引理]]有 $M/aM\ne0$，这样 $(a)$ 就是长度为一的 $M$-[[regular-sequence|正则序列]]，与深度为零矛盾。

由上面的零因子刻画和有限性，$\mathfrak m$ 包含在有限多个相伴素理想的并中。由素理想回避引理，$\mathfrak m$ 包含在其中一个素理想中，由极大性只能与之相等。

**导出交的同伦层.** 设 $B,C$ 是经典交换 $A$-代数。仿射导出交 $\operatorname{Spec}(B\otimes_A^{\mathbf L} C)$ 的结构层的第 $i$ 个同伦层是经典截断上的拟凝聚层，对应于 $B\otimes_A C$-模 $\operatorname{Tor}_i^A(B,C)$。

例如，在域 $k$ 上的仿射直线中，原点由 $t=0$ 给出。为计算原点与自身的导出交，取 $k$ 作为 $k[t]$-模的自由消解
$$
0\to k[t]\xrightarrow{\cdot t} k[t]\to k\to0.
$$
去掉增广，再在 $k[t]$ 上与 $k$ 作张量积，乘以 $t$ 就变成零映射。由此算出[[derived-tensor-product|导出张量积]]及其一次同调
$$
\begin{aligned}
k\otimes_{k[t]}^{\mathbf L} k&\simeq[k\xrightarrow{\,0\,}k],\\
\operatorname{Tor}^{k[t]}_1(k,k)&\cong k.
\end{aligned}
$$
因此第一同伦层的唯一相伴点就是原点。

# associated prime ideal

Which integers annihilate $[2]$ in $\mathbb Z/6$? Precisely the multiples of $3$, which form the prime ideal $(3)$. Replacing $[2]$ by $[1]$ gives the ideal $(6)$. This ideal is not prime since $2\cdot3\in(6)$ but neither factor belongs to $(6)$.

More generally, each nonzero element of a module gives an ideal consisting of the scalars that annihilate it. Those ideals that are prime are the **associated primes** of the module.

## Definition

Let $A$ be a commutative ring and $M$ an $A$-module. The **annihilator** of $m\in M$ is the ideal
$$
\operatorname{Ann}_A(m)=\{a\in A\mid am=0\}.
$$
A [[prime-ideal|prime ideal]] $\mathfrak p$ is an **associated prime ideal** of $M$ if $\mathfrak p=\operatorname{Ann}_A(m)$ for some nonzero $m\in M$. Write $\operatorname{Ass}_A(M)$ for the set of associated primes. The associated primes of $A$ are those of $A$ as a module over itself.

For a [[quasi-coherent-sheaf|quasi-coherent sheaf]] $\mathcal F$ on a scheme $X$, a point $x$ is **associated** to $\mathcal F$ if the maximal ideal of the local ring $\mathcal O_{X,x}$ is associated to the stalk $\mathcal F_x$. The associated points of $X$ are those of its structure sheaf.

## Equivalent characterizations

Let $\mathfrak p$ be a prime ideal of $A$. Then $\mathfrak p\in\operatorname{Ass}_A(M)$ if and only if $M$ contains a submodule isomorphic to $A/\mathfrak p$.

Indeed, the map $A\to M$ sending $a$ to $am$ has [[kernel|kernel]] $\operatorname{Ann}_A(m)$. If this is $\mathfrak p$, the map factors as shown below.

![The map from A to M factors through the quotient and induces an injection from A modulo the prime into M.](#fig-1)
*The dashed arrow is the injection $[a]\mapsto am$ with image the cyclic submodule $Am$.*

Conversely, given such an injection, take $m$ to be the image of $[1]$. Then $\operatorname{Ann}_A(m)=\mathfrak p$.

## Examples

**A line with an embedded point.** Let $k$ be a field and put $A=k[x,y]/(x^2,xy)$. Every element has a unique expression $a=f(y)+cx$ with $f\in k[y]$ and $c\in k$. From $ax=f(0)x$ and $ay=yf(y)$ we get
$$
\operatorname{Ann}_A(x)=(x,y),\qquad
\operatorname{Ann}_A(y)=(x).
$$
Both ideals are prime, since the corresponding quotients are $k$ and $k[y]$, respectively. Are there any other associated primes?

Take a nonzero element $a=f(y)+cx$. If $f=0$, then $a$ is a nonzero scalar multiple of $x$ and has annihilator $(x,y)$. If $f\ne0$, then $a$ has nonzero image in the domain $A/(x)=k[y]$. Every element annihilating $a$ must map to zero in this quotient and hence belong to $(x)$.

Since $(x)=kx$, it now suffices to check whether $x$ annihilates $a$. Combining the cases using $ax=f(0)x$, we obtain
$$
\operatorname{Ann}_A(a)=
\begin{cases}
(x,y), & f=0,\\
(x), & f\ne0,\ f(0)=0,\\
(0), & f(0)\ne0.
\end{cases}
$$
The zero ideal is not prime because $x\ne0$ but $x^2=0$.

Thus $\operatorname{Ass}_A(A)=\{(x),(x,y)\}$. The characterization above identifies $Ay$ with $A/(x)$ and $Ax$ with $A/(x,y)$. We can now find their supports using $\operatorname{Supp}(A/J)=V(J)$.

![The green line is the closure of the generic point. The red mark at the origin indicates the nilpotent function x supported there.](#fig-2)
*The two cyclic submodules have different supports, but both supports contain the origin.*

The support of $Ay$ is the whole line, with [[generic-point|generic point]] $(x)$. In contrast, the nonzero function $x$ is supported only at the origin. Indeed, $yx=0$ forces $x$ to vanish wherever $y$ is invertible.

Over a Noetherian ring an associated prime that is not minimal in the support is an **embedded prime**. Here $(x)\subsetneq(x,y)$, so the origin is an embedded point.

**A nonzero ring without associated primes.** Set
$$
B=k[t_1,t_2,\ldots]/(t_1^2,t_2^2,\ldots).
$$
The squarefree monomials form a $k$-basis of $B$. For any nonzero $b$, choose a variable $t_i$ that does not occur in $b$. Then $t_i b\ne0$ but $t_i^2 b=0$. The annihilator of $b$ cannot be prime, so $\operatorname{Ass}_B(B)=\varnothing$.

## Properties

**Existence and zero divisors.** In the example with infinitely many variables, the chain of ideals $(t_1)\subsetneq(t_1,t_2)\subsetneq\cdots$ is strictly increasing. In a [[noetherian|Noetherian ring]] $A$, ideals satisfy the ascending chain condition. In this case every nonzero $A$-module $M$ has an associated prime.

Indeed, fix a nonzero element $m_0\in M$. By the ascending chain condition, among annihilators of nonzero elements we can choose a maximal one $I=\operatorname{Ann}_A(m)$ containing $\operatorname{Ann}_A(m_0)$. If $ab\in I$ and $b\notin I$, then $bm\ne0$ and
$$
I\subseteq\operatorname{Ann}_A(bm),\qquad
a\in\operatorname{Ann}_A(bm).
$$
Maximality forces equality, so $a\in I$. This proves that $I$ is prime.

Every element annihilating $m_0$ lies in the associated prime we just found. Conversely, each element of an associated prime annihilates a nonzero element of $M$. Thus the [[zero-divisor|zero divisors]] on $M$ form the following union.
$$
\{a\in A\mid \exists\,m\ne0,\ am=0\}
=\bigcup_{\mathfrak p\in\operatorname{Ass}_A(M)}\mathfrak p.
$$

**Short exact sequences.** Over any commutative ring, a [[exact-sequence|short exact sequence]]
$$
0\longrightarrow M'\longrightarrow M\longrightarrow M''\longrightarrow 0,
$$
gives
$$
\begin{aligned}
\operatorname{Ass}_A(M')&\subseteq\operatorname{Ass}_A(M)\\
&\subseteq\operatorname{Ass}_A(M')\cup\operatorname{Ass}_A(M'').
\end{aligned}
$$
The first inclusion follows from $M'\subseteq M$. For the second, take a submodule $N$ of $M$ isomorphic to $A/\mathfrak p$. If $N\cap M'=0$, then $N$ embeds in $M''$. Otherwise any nonzero element of the intersection has annihilator $\mathfrak p$ because $A/\mathfrak p$ is a domain.

The quotient can acquire new associated primes. For instance, if $p$ is prime, the only associated prime of $\mathbb Z/p$ is $(p)$, whereas that of $\mathbb Z$ is $(0)$.

**Finiteness.** Suppose $A$ is Noetherian and $M$ is finitely generated. To show that $\operatorname{Ass}_A(M)$ is finite, start with $M_0=0$. Whenever $M_i\ne M$, the nonzero quotient $M/M_i$ has an associated prime $\mathfrak p_{i+1}$. Take a submodule of this quotient isomorphic to $A/\mathfrak p_{i+1}$ and let $M_{i+1}$ be its preimage in $M$.

Each step strictly enlarges the submodule. By the ascending chain condition on submodules of $M$, we obtain a finite filtration
$$
0=M_0\subsetneq\cdots\subsetneq M_r=M,\qquad
M_i/M_{i-1}\cong A/\mathfrak p_i.
$$
The only associated prime of the $A$-module $A/\mathfrak p_i$ is $\mathfrak p_i$. Applying the result on short exact sequences at each step gives $\operatorname{Ass}_A(M)\subseteq\{\mathfrak p_1,\ldots,\mathfrak p_r\}$.

**Localization and support.** Let $A$ be Noetherian and let $S\subseteq A$ be a multiplicative subset. The associated primes that survive [[ring-localization|localization]] are precisely those disjoint from $S$. For each prime $\mathfrak p$ disjoint from $S$,
$$
\begin{aligned}
&\mathfrak p\in\operatorname{Ass}_A(M)\\
&\quad\Longleftrightarrow\quad
S^{-1}\mathfrak p\in\operatorname{Ass}_{S^{-1}A}(S^{-1}M).
\end{aligned}
$$
For the forward implication, localize an injection $A/\mathfrak p\hookrightarrow M$. Conversely, suppose $m/u$ has annihilator $S^{-1}\mathfrak p$. Multiplying by the unit $u/1$ gives $m/1$ with the same annihilator.

Since $A$ is Noetherian, we can write $\mathfrak p=(a_1,\ldots,a_r)$. Each $a_i/1$ annihilates $m/1$, so there is an $s_i\in S$ with $s_ia_im=0$. Taking $s=\prod_i s_i$ gives
$$
\mathfrak p\subseteq\operatorname{Ann}_A(sm).
$$
If $asm=0$, the fact that $s/1$ is a unit implies $a/1\in S^{-1}\mathfrak p$. Since $\mathfrak p$ is disjoint from $S$, this forces $a\in\mathfrak p$, proving the reverse inclusion.

Taking $S=A\setminus\mathfrak p$ identifies the associated points of $\widetilde M$ on $\operatorname{Spec}A$ with the associated primes of $M$. Each such prime lies in the support of $M$, meaning $M_{\mathfrak p}\ne0$.

If $\mathfrak p$ is minimal in the support, the only prime in the support of $M_{\mathfrak p}$ is the maximal ideal $\mathfrak p A_{\mathfrak p}$ of $A_{\mathfrak p}$. By existence, this must be an associated prime, so $\mathfrak p\in\operatorname{Ass}_A(M)$.

## Connections

**Schematic density.** Removing the origin from the line with an embedded point leaves the [[principal-open|principal open]] $D(y)$. It contains the generic point, so it is topologically dense. Yet the nonzero function $x$ restricts to zero on $D(y)$, so the restriction $A\to A_y$ is not injective. Thus $D(y)$ is not schematically dense. In general, an open subscheme $U$ of a locally Noetherian scheme $X$ is [[schematically-dense|schematically dense]] in $X$ if and only if it contains all associated points of $X$.

**Depth zero.** For a nonzero finitely generated module $M$ over a Noetherian local ring $(R,\mathfrak m)$,
$$
\operatorname{depth}_R M=0
\quad\Longleftrightarrow\quad
\mathfrak m\in\operatorname{Ass}_R(M).
$$
If $\mathfrak m$ is associated, all its elements annihilate the same nonzero element of $M$. Thus $\mathfrak m$ contains no $M$-regular element and the [[depth|depth]] is zero.

Conversely, if the depth is zero, every element of $\mathfrak m$ is a zero divisor on $M$. Indeed, if $a\in\mathfrak m$ were $M$-regular, [[nakayama-lemma|Nakayama's lemma]] would give $M/aM\ne0$, so $(a)$ would be an $M$-[[regular-sequence|regular sequence]] of length one, contradicting depth zero.

By the description of zero divisors and the finiteness result above, $\mathfrak m$ lies in a finite union of associated primes. By prime avoidance it lies in one of them, hence equals it by maximality.

**Homotopy sheaves of derived intersections.** Let $B,C$ be classical commutative $A$-algebras. The $i$th homotopy sheaf of the structure sheaf of the affine derived intersection $\operatorname{Spec}(B\otimes_A^{\mathbf L} C)$ is a quasi-coherent sheaf on the classical truncation. It corresponds to the $B\otimes_A C$-module $\operatorname{Tor}_i^A(B,C)$.

For example, consider the derived self-intersection of the origin $t=0$ in the affine line over a field $k$. Take the free resolution
$$
0\to k[t]\xrightarrow{\cdot t} k[t]\to k\to0
$$
of $k$ over $k[t]$. Omit the augmentation and tensor the remaining complex with $k$ over $k[t]$. Multiplication by $t$ becomes the zero map, so the [[derived-tensor-product|derived tensor product]] and its first homology are
$$
\begin{aligned}
k\otimes_{k[t]}^{\mathbf L} k&\simeq[k\xrightarrow{\,0\,}k],\\
\operatorname{Tor}^{k[t]}_1(k,k)&\cong k.
\end{aligned}
$$
Thus the only associated point of the first homotopy sheaf is the origin.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=3.0em, row sep=2.3em]
0 \arrow[r] & \mathfrak{p} = \operatorname{Ann}_A(m) \arrow[r, hook] & A \arrow[r, "{1 \mapsto m}"] \arrow[d, two heads, "q"'] & M \\
& & A/\mathfrak{p} \arrow[ur, hook, dashed, "{\bar{m}}"', draw=teal!65!black, text=teal!65!black] &
\end{tikzcd}
```


```tikz fig-2
\begin{tikzpicture}[>=Latex]
\fill[teal!6,rounded corners=4pt] (-1.2,-1.16) rectangle (4.3,1.55);
\node[font=\small,text=teal!65!black] at (-.71,1.24) {$\mathbb A^2_k$};
\draw[gray!45,dashed] (-.98,0) -- (4.04,0);
\draw[teal!65!black,very thick] (0,-1.02) -- (0,1.40);
\node[right,font=\small,text=teal!65!black] at (.08,.90) {$V(x)=\operatorname{Supp}(Ay)$};
\fill[red!62!black,opacity=.16] (0,0) ellipse (.49 and .16);
\fill[red!62!black] (0,0) circle (2.4pt);
\node[right,font=\small,text=red!62!black] at (.08,-.61) {$V(x,y)=\operatorname{Supp}(Ax)$};
\end{tikzpicture}
```
