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

在交换群 $\mathbb Z/6$ 中，哪些整数乘以 $[2]$ 得零？恰好是 $3$ 的倍数。它们组成素理想 $(3)$。能把 $[1]$ 乘成零的整数恰好是 $6$ 的倍数。这些整数也组成理想 $(6)$，但 $2\cdot3$ 能把 $[1]$ 乘成零，单用 $2$ 或 $3$ 却都不行，所以 $(6)$ 不是素理想。

一般地，取模中的非零元，考察哪些纯量把它乘成零。这样得到的理想中，凡是素理想的，都称为这个模的**相伴素理想**。

## 定义

设 $A$ 是交换环，$M$ 是 $A$-模。元素 $m\in M$ 的**零化理想**是
$$
\operatorname{Ann}_A(m)=\{a\in A\mid am=0\}.
$$
若[[prime-ideal|素理想]] $\mathfrak p$ 是某个非零元 $m\in M$ 的零化理想，就称 $\mathfrak p$ 为 $M$ 的**相伴素理想**。全体相伴素理想记作 $\operatorname{Ass}_A(M)$。环 $A$ 的相伴素理想指 $A$ 作为自身的模的相伴素理想。

设 $\mathcal F$ 是概形 $X$ 上的[[quasi-coherent-sheaf|拟凝聚层]]。若局部环 $\mathcal O_{X,x}$ 的极大理想是茎 $\mathcal F_x$ 的相伴素理想，就称 $x$ 为 $\mathcal F$ 的**相伴点**。$X$ 的相伴点指结构层的相伴点。

## 等价刻画

设 $\mathfrak p$ 是 $A$ 的素理想。则 $\mathfrak p\in\operatorname{Ass}_A(M)$ 当且仅当 $M$ 中有同构于 $A/\mathfrak p$ 的子模。事实上，若 $\mathfrak p=\operatorname{Ann}_A(m)$，则将 $1$ 送到 $m$ 的同态的[[kernel|核]]正是 $\mathfrak p$。

![从 A 到 M 的同态经商映射分解，诱导从 A 模 p 到 M 的单射。](#fig-1)
*虚线是单射 $[a]\mapsto am$，其像为循环子模 $Am$。*

反过来，给定这样的单射，取 $m$ 为 $[1]$ 的像，就有 $\operatorname{Ann}_A(m)=\mathfrak p$。

## 例子

**带嵌入点的直线.** 取域 $k$ 和环 $A=k[x,y]/(x^2,xy)$。每个元素都能唯一地写成 $a=f(y)+cx$，其中 $f\in k[y]$，$c\in k$。由 $ax=f(0)x$ 和 $ay=yf(y)$ 得到
$$
\operatorname{Ann}_A(x)=(x,y),\qquad
\operatorname{Ann}_A(y)=(x).
$$
这两个理想都是素理想。还有别的相伴素理想吗？若 $f\ne0$，则 $a$ 在整环 $A/(x)=k[y]$ 中的像非零，故零化 $a$ 的元素只能在 $(x)$ 中。又因为 $ax=f(0)x$，当 $f(0)=0$ 时，零化理想就是 $(x)$。当 $f(0)\ne0$ 时，零化理想是 $(0)$，它因 $x^2=0$ 且 $x\ne0$ 而不是素理想。若 $f=0$ 且 $a\ne0$，则 $a$ 是 $x$ 的非零常数倍。

因此相伴素理想恰好是 $(x)$ 和 $(x,y)$。前者对应整条直线的[[generic-point|泛点]]。后者是非零函数 $x$ 的零化理想。由于 $yx=0$，在 $y$ 可逆处 $x$ 变成零，它的支撑只有原点。

![绿线是泛点的闭包。原点处的红色标记表示支撑在该点的幂零函数 x。](#fig-2)
*两个循环子模 $Ay$ 和 $Ax$ 的支撑分别是整条直线和原点。*

在 Noether 环上，若相伴素理想在模的支撑中并非极小元，就称它为**嵌入素理想**。这里 $(x)\subsetneq(x,y)$，所以原点是嵌入点。

**没有相伴素理想的非零环.** 令
$$
B=k[t_1,t_2,\ldots]/(t_1^2,t_2^2,\ldots).
$$
不含平方因子的单项式构成 $B$ 的一组 $k$-基。给定非零元 $b$，取一个在 $b$ 中没有出现的变量 $t_i$。于是 $t_i b\ne0$，但 $t_i^2b=0$。这说明 $\operatorname{Ann}_B(b)$ 不可能是素理想，故 $\operatorname{Ass}_B(B)=\varnothing$。

## 性质

**存在性与零因子.** 上一例中，$B$ 有严格递增的理想链 $(t_1)\subsetneq(t_1,t_2)\subsetneq\cdots$，所以 $B$ 不是 Noether 环。若 $A$ 是 [[noetherian|Noether 环]]，则每个非零 $A$-模 $M$ 都有相伴素理想。事实上，在非零元的零化理想中，每个都包含在这个集合的某个极大元里。取这样一个极大元 $I=\operatorname{Ann}_A(m)$。若 $ab\in I$ 而 $b\notin I$，则 $bm\ne0$，且
$$
I\subseteq\operatorname{Ann}_A(bm),\qquad
a\in\operatorname{Ann}_A(bm).
$$
由极大性，两个理想相等，故 $a\in I$。这就证明了 $I$ 是素理想。于是，$M$ 上的零因子恰好是各相伴素理想中的元素。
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

**有限性.** 设 $A$ 是 Noether 环，$M$ 有限生成。只要 $M_i\ne M$，非零商模 $M/M_i$ 就有相伴素理想 $\mathfrak p_{i+1}$。取其中同构于 $A/\mathfrak p_{i+1}$ 的子模，记它在 $M$ 中的原像为 $M_{i+1}$。从 $M_0=0$ 开始，由于 $M$ 的子模满足升链条件，有限步后就得到
$$
0=M_0\subsetneq\cdots\subsetneq M_r=M,\qquad
M_i/M_{i-1}\cong A/\mathfrak p_i.
$$
逐次对 $M_{i-1}\subset M_i$ 用上面的短正合列结论，便有 $\operatorname{Ass}_A(M)\subseteq\{\mathfrak p_1,\ldots,\mathfrak p_r\}$。

**局部化与支撑.** 设 $A$ 是 Noether 环，$S\subseteq A$ 是乘性子集。作[[ring-localization|局部化]]后，只有与 $S$ 不相交的相伴素理想留下来。对任意与 $S$ 不相交的素理想 $\mathfrak p$，有
$$
\begin{aligned}
&\mathfrak p\in\operatorname{Ass}_A(M)\\
&\quad\Longleftrightarrow\quad
S^{-1}\mathfrak p\in\operatorname{Ass}_{S^{-1}A}(S^{-1}M).
\end{aligned}
$$
正向只需将单射 $A/\mathfrak p\hookrightarrow M$ 局部化。反过来，若 $m/u$ 的零化理想是 $S^{-1}\mathfrak p$，则乘以单位 $u/1$ 得到的 $m/1$ 也有相同的零化理想。于是对 $\mathfrak p$ 的每个生成元 $a_i$ 都有 $s_i a_i m=0$，其中 $s_i\in S$。只需取有限多个生成元，令 $s=\prod_i s_i$，便有 $\mathfrak p\subseteq\operatorname{Ann}_A(sm)$。又因为 $s/1$ 可逆，零化 $sm$ 的元素都属于 $S^{-1}\mathfrak p$ 在 $A$ 中的原像 $\mathfrak p$。

取 $S=A\setminus\mathfrak p$，就得到 $\operatorname{Spec}A$ 上 $\widetilde M$ 的相伴点与 $M$ 的相伴素理想一一对应。它们都在 $M$ 的支撑中，即 $M_{\mathfrak p}\ne0$。反过来，若 $\mathfrak p$ 在支撑中极小，则 $M_{\mathfrak p}$ 的支撑只有极大理想 $\mathfrak p A_{\mathfrak p}$。由存在性，它只能以这个理想为相伴素理想，故 $\mathfrak p\in\operatorname{Ass}_A(M)$。

## 关联

**概形论稠密性.** 带嵌入点的直线去掉原点后，所得的[[principal-open|主开集]] $D(y)$ 包含泛点，因而在拓扑上稠密。但非零函数 $x$ 限制到 $D(y)$ 后为零，故限制映射 $A\to A_y$ 不是单射。一般地，局部 Noether 概形 $X$ 的开子概形 $U$ 在 $X$ 中[[schematically-dense|概形论稠密]]，当且仅当 $U$ 包含 $X$ 的所有相伴点。

**深度为零.** 设 $(R,\mathfrak m)$ 是 Noether 局部环，$M$ 是非零有限生成 $R$-模。则
$$
\operatorname{depth}_R M=0
\quad\Longleftrightarrow\quad
\mathfrak m\in\operatorname{Ass}_R(M).
$$
若 $\mathfrak m$ 是相伴素理想，它的所有元素都零化同一个非零元，因而没有 $M$-正则元。反过来，若[[depth|深度]]为零，$\mathfrak m$ 就包含在有限多个相伴素理想的并中。由素理想回避引理，它包含在其中一个素理想中，由极大性只能与之相等。

**导出交的同伦层.** 给定经典交换 $A$-代数 $B,C$，仿射导出交 $\operatorname{Spec}(B\otimes_A^{\mathbf L} C)$ 的结构层的第 $i$ 个同伦层，视为经典截断上的拟凝聚层，对应于 $B\otimes_A C$-模 $\operatorname{Tor}_i^A(B,C)$。例如，取直线上的原点与自身作导出交。用乘以 $t$ 的映射给出 $k$ 的自由消解，再与 $k$ 作张量积，得到
$$
[k\xrightarrow{\,0\,} k],\qquad
\operatorname{Tor}^{k[t]}_1(k,k)\cong k.
$$
因此第一同伦层的唯一相伴点就是原点。

# associated prime ideal

Which integers annihilate $[2]$ in the abelian group $\mathbb Z/6$? Precisely the multiples of $3$, which form the prime ideal $(3)$. For $[1]$, the integers that work are precisely the multiples of $6$. The product $2\cdot3$ annihilates $[1]$ but neither factor does, so $(6)$ is not prime.

More generally, each nonzero element of a module gives an ideal consisting of the scalars that annihilate it. Those ideals that are prime are the **associated primes** of the module.

## Definition

Let $A$ be a commutative ring and $M$ an $A$-module. The **annihilator** of $m\in M$ is the ideal
$$
\operatorname{Ann}_A(m)=\{a\in A\mid am=0\}.
$$
A [[prime-ideal|prime ideal]] $\mathfrak p$ is an **associated prime ideal** of $M$ if $\mathfrak p=\operatorname{Ann}_A(m)$ for some nonzero $m\in M$. Write $\operatorname{Ass}_A(M)$ for the set of associated primes. The associated primes of $A$ are those of $A$ as a module over itself.

For a [[quasi-coherent-sheaf|quasi-coherent sheaf]] $\mathcal F$ on a scheme $X$, a point $x$ is **associated** to $\mathcal F$ if the maximal ideal of the local ring $\mathcal O_{X,x}$ is associated to the stalk $\mathcal F_x$. The associated points of $X$ are those of its structure sheaf.

## Equivalent characterizations

Let $\mathfrak p$ be a prime of $A$. Then $\mathfrak p\in\operatorname{Ass}_A(M)$ if and only if $M$ contains a submodule isomorphic to $A/\mathfrak p$. Indeed, if $\mathfrak p=\operatorname{Ann}_A(m)$, then the map sending $1$ to $m$ has [[kernel|kernel]] $\mathfrak p$.

![The map from A to M factors through the quotient and induces an injection from A modulo the prime into M.](#fig-1)
*The dashed arrow is the injection $[a]\mapsto am$ with image the cyclic submodule $Am$.*

Conversely, given such an injection, take $m$ to be the image of $[1]$. Then $\operatorname{Ann}_A(m)=\mathfrak p$.

## Examples

**A line with an embedded point.** Let $k$ be a field and put $A=k[x,y]/(x^2,xy)$. Every element has a unique expression $a=f(y)+cx$ with $f\in k[y]$ and $c\in k$. From $ax=f(0)x$ and $ay=yf(y)$ we get
$$
\operatorname{Ann}_A(x)=(x,y),\qquad
\operatorname{Ann}_A(y)=(x).
$$
Both ideals are prime. Are there any other associated primes? If $f\ne0$, then $a$ has nonzero image in the domain $A/(x)=k[y]$, so its annihilator is contained in $(x)$. Since $ax=f(0)x$, the annihilator is $(x)$ when $f(0)=0$ and $(0)$ otherwise. The zero ideal is not prime because $x\ne0$ but $x^2=0$. If $f=0$ and $a\ne0$, then $a$ is a nonzero scalar multiple of $x$.

Thus the associated primes are exactly $(x)$ and $(x,y)$. The former gives the [[generic-point|generic point]] of the line. The latter annihilates the nonzero function $x$. Since $yx=0$, this function vanishes wherever $y$ is invertible. Its support is just the origin.

![The green line is the closure of the generic point. The red mark at the origin indicates the nilpotent function x supported there.](#fig-2)
*The cyclic submodules $Ay$ and $Ax$ are supported on the whole line and at the origin, respectively.*

Over a Noetherian ring an associated prime that is not minimal in the support is an **embedded prime**. Here $(x)\subsetneq(x,y)$, so the origin is an embedded point.

**A nonzero ring without associated primes.** Set
$$
B=k[t_1,t_2,\ldots]/(t_1^2,t_2^2,\ldots).
$$
The squarefree monomials form a $k$-basis of $B$. For any nonzero $b$, choose a variable $t_i$ that does not occur in $b$. Then $t_i b\ne0$ but $t_i^2 b=0$. The annihilator of $b$ cannot be prime, so $\operatorname{Ass}_B(B)=\varnothing$.

## Properties

**Existence and zero divisors.** In the preceding example, the strictly ascending chain of ideals $(t_1)\subsetneq(t_1,t_2)\subsetneq\cdots$ shows that $B$ is not Noetherian. Over a [[noetherian|Noetherian ring]] $A$, every nonzero $A$-module $M$ has an associated prime. Indeed, in the set of annihilators of nonzero elements, each member is contained in a maximal one. Fix such a maximal member $I=\operatorname{Ann}_A(m)$. If $ab\in I$ and $b\notin I$, then $bm\ne0$ and
$$
I\subseteq\operatorname{Ann}_A(bm),\qquad
a\in\operatorname{Ann}_A(bm).
$$
Maximality forces equality, so $a\in I$. This proves that $I$ is prime. It follows that the zero divisors on $M$ form the union of its associated primes.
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

**Finiteness.** Suppose $A$ is Noetherian and $M$ is finitely generated. Whenever $M_i\ne M$, the nonzero quotient $M/M_i$ has an associated prime $\mathfrak p_{i+1}$. Let $M_{i+1}$ be the preimage in $M$ of a submodule isomorphic to $A/\mathfrak p_{i+1}$. Starting from $M_0=0$, the ascending chain condition on submodules of $M$ gives a finite filtration
$$
0=M_0\subsetneq\cdots\subsetneq M_r=M,\qquad
M_i/M_{i-1}\cong A/\mathfrak p_i.
$$
Applying the short exact sequence result at each step gives $\operatorname{Ass}_A(M)\subseteq\{\mathfrak p_1,\ldots,\mathfrak p_r\}$.

**Localization and support.** Let $A$ be Noetherian and let $S\subseteq A$ be a multiplicative subset. The associated primes that survive [[ring-localization|localization]] are precisely those disjoint from $S$. For each prime $\mathfrak p$ disjoint from $S$,
$$
\begin{aligned}
&\mathfrak p\in\operatorname{Ass}_A(M)\\
&\quad\Longleftrightarrow\quad
S^{-1}\mathfrak p\in\operatorname{Ass}_{S^{-1}A}(S^{-1}M).
\end{aligned}
$$
For the forward implication, localize an injection $A/\mathfrak p\hookrightarrow M$. Conversely, if $m/u$ has annihilator $S^{-1}\mathfrak p$, multiplying by the unit $u/1$ gives $m/1$ with the same annihilator. For each generator $a_i$ of $\mathfrak p$ there exists $s_i\in S$ with $s_i a_i m=0$. We can take finitely many generators, so $s=\prod_i s_i$ gives $\mathfrak p\subseteq\operatorname{Ann}_A(sm)$. Since $s/1$ is a unit, every element annihilating $sm$ lies in the contraction of $S^{-1}\mathfrak p$, which is $\mathfrak p$.

Taking $S=A\setminus\mathfrak p$ identifies the associated points of $\widetilde M$ on $\operatorname{Spec}A$ with the associated primes of $M$. Each such prime lies in the support of $M$, meaning $M_{\mathfrak p}\ne0$. Conversely, if $\mathfrak p$ is minimal in the support, the only prime in the support of $M_{\mathfrak p}$ is the maximal ideal $\mathfrak p A_{\mathfrak p}$ of $A_{\mathfrak p}$. By existence, this must be an associated prime, so $\mathfrak p\in\operatorname{Ass}_A(M)$.

## Connections

**Schematic density.** Removing the origin from the line with an embedded point leaves the [[principal-open|principal open]] $D(y)$. It contains the generic point, so it is topologically dense. Yet the nonzero function $x$ restricts to zero on $D(y)$, so the restriction $A\to A_y$ is not injective. In general, an open subscheme $U$ of a locally Noetherian scheme $X$ is [[schematically-dense|schematically dense]] in $X$ if and only if it contains all associated points of $X$.

**Depth zero.** For a nonzero finitely generated module $M$ over a Noetherian local ring $(R,\mathfrak m)$,
$$
\operatorname{depth}_R M=0
\quad\Longleftrightarrow\quad
\mathfrak m\in\operatorname{Ass}_R(M).
$$
If $\mathfrak m$ is associated, all its elements annihilate the same nonzero element, so none is $M$-regular. Conversely, if the [[depth|depth]] is zero, $\mathfrak m$ lies in the finite union of the associated primes. By prime avoidance it lies in one of them, hence equals it by maximality.

**Homotopy sheaves of derived intersections.** For classical commutative $A$-algebras $B,C$, the $i$-th homotopy sheaf of the structure sheaf of the affine derived intersection $\operatorname{Spec}(B\otimes_A^{\mathbf L} C)$ is a quasi-coherent sheaf on the classical truncation. It corresponds to the $B\otimes_A C$-module $\operatorname{Tor}_i^A(B,C)$. For the derived self-intersection of the origin on the line, resolve $k$ over $k[t]$ using multiplication by $t$ and tensor the resolution with $k$. This gives
$$
[k\xrightarrow{\,0\,} k],\qquad
\operatorname{Tor}^{k[t]}_1(k,k)\cong k.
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
