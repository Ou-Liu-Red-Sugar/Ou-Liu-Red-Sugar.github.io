+++
order = 42
keywords = ["非零因子", "nonzerodivisor", "全分式环", "total ring of fractions"]
catalog_order = 369
related = ["nilpotent", "associated-prime-ideal", "regular-sequence", "effective-cartier-divisor", "blowup", "prime-ideal", "ring-localization", "cofiber", "principal-open", "exact-sequence", "rees-algebra"]
tags = ["GZ6B", "G2VZ"]

[[references]]
author = "The Stacks Project Authors"
title = "Associated primes"
url = "https://stacks.math.columbia.edu/tag/00L9"
lang = "en"
locators = [{ locator = "§10.63 (Tag 00L9)" }]
+++

# 零因子

一个非零整数乘以 $2$，结果仍不为零。改在 $\mathbb Z/6\mathbb Z$ 中算，却有 $2\cdot\bar3=\bar0$。乘数同样是 $2$，换了它所作用的模，它就可能把非零元变成零。我们说 $2$ 是 $\mathbb Z/6\mathbb Z$ 上的**零因子**。

## 定义

设 $R$ 是交换环，$M$ 是 $R$-模，$a\in R$。若存在非零元 $m\in M$ 使得 $am=0$，就称 $a$ 为 $M$ 上的**零因子**。否则称 $a$ 为 $M$ 上的**非零因子**或 **$M$-正则元**。取 $M=R$ 就得到环上的定义。

按此约定，$0$ 是每个非零模上的零因子。零模上没有零因子。

## 例子

**两条坐标轴的并.** 设 $k$ 是域。在 $R=k[x,y]/(xy)$ 中，$x$ 和 $y$ 都非零，乘积却为零。一旦使 $x$ 可逆，便有 $y=x^{-1}(xy)=0$。于是局部化同态的核包含 $(y)$。反过来，商环 $R/(y)=k[x]$ 嵌入 $k[x,x^{-1}]$，故
$$
R_x\simeq k[x,x^{-1}],\qquad \ker(R\to R_x)=(y).
$$

![环同态由左向右，取谱后右边去掉原点的横轴向左嵌入两轴之并。](#fig-1)
*去掉纵轴 $V(x)$ 后，剩下的是横轴去掉原点所得的主开集 $D(x)$。*

**直线上的嵌入点.** 即使 $\operatorname{Spec}R$ 不可约，$R$ 中也可能有非零的零因子。取
$$
R=k[x,\varepsilon]/(x\varepsilon,\varepsilon^2).
$$
模去幂零根 $(\varepsilon)$ 后得到 $k[x]$，所以 $\operatorname{Spec}R$ 的底空间仍然不可约。但 $\varepsilon\ne0$ 且 $x\varepsilon=0$。极大理想 $(x,\varepsilon)$ 是 $\varepsilon$ 的零化子，因而是 $R$ 的相伴素理想。它严格包含极小素理想 $(\varepsilon)$，所以对应的原点是嵌入点。

## 性质

**乘法的核.** 记 $\mu_a\colon M\to M$ 为乘以 $a$ 的映射。它的核为 $\operatorname{Ann}_M(a)=\{m\in M\mid am=0\}$。因此 $a$ 是非零因子恰好意味着下列[[exact-sequence|正合列]]中的 $\mu_a$ 是单射。
$$
0\to\operatorname{Ann}_M(a)\to M\xrightarrow{\mu_a}M\to M/aM\to0.
$$

**全分式环.** 哪些元素可以用作分母而不使非零元变成零？对乘性子集 $T\subseteq R$，由[[ring-localization|局部化]]的定义，
$$
\ker(R\to T^{-1}R)=\bigcup_{a\in T}\operatorname{Ann}_R(a).
$$
所以 $R\to T^{-1}R$ 是单射当且仅当 $T$ 中每个元素都是非零因子。全体非零因子组成的集合 $S$ 含有 $1$，又因两个单射的复合仍是单射，$S$ 对乘法封闭。取 $T=S$ 得到的 $S^{-1}R$ 称为**全分式环**。

**平坦基变换.** 若 $a$ 在 $M$ 上是非零因子，且 $\varphi\colon R\to A$ 平坦，则将单射 $M\xrightarrow{\cdot a}M$ 与 $A$ 作张量积仍得到单射。故 $\varphi(a)$ 在 $M\otimes_R A$ 上是非零因子。这尤其适用于局部化。

**相伴素理想.** 设 $R$ 是 Noether 环，$M$ 是有限生成模。若 $\operatorname{Ann}_M(a)\ne0$，就可以在其中选取非零元 $m$，使其零化子 $\operatorname{Ann}_R(m)$ 是素理想 $\mathfrak p$，于是 $a\in\mathfrak p\in\operatorname{Ass}_R(M)$。反过来，任一相伴素理想中的元素都是 $M$ 上的零因子。因此
$$
\{a\in R\mid\operatorname{Ann}_M(a)\ne0\}=\bigcup_{\mathfrak p\in\operatorname{Ass}_R(M)}\mathfrak p.
$$
这是有限并。由素理想回避引理，若理想 $I$ 不包含在任何相伴素理想中，$I$ 就含有 $M$ 上的非零因子。

**没有相伴素理想的环.** 去掉 Noether 条件后，零因子集未必能表为相伴素理想之并。设 $k$ 是域，取
$$
R=k[x_1,x_2,\ldots]/(x_1^2,x_2^2,\ldots).
$$
每个素理想都含有各个 $x_i$，所以 $\mathfrak m=(x_1,x_2,\ldots)$ 是唯一的素理想。它的元素都是幂零元，因而都是零因子。

然而，任何非零元 $f\in R$ 都只涉及有限个变元，设为 $x_1,\ldots,x_N$。把 $f$ 写成互不相同的无平方因子单项式的线性组合。乘以 $x_{N+1}$ 后，这些单项式仍互不相同且不含平方因子，故 $x_{N+1}f\ne0$。于是 $\operatorname{Ann}_R(f)\ne\mathfrak m$，从而 $\operatorname{Ass}_R(R)=\varnothing$。

## 关联

**有效 Cartier 除子与爆破.** [[effective-cartier-divisor|有效 Cartier 除子]]的局部方程是非零因子。沿这样的除子[[blowup|爆破]]得到的态射是同构。回到两轴之并 $R=k[x,y]/(xy)$，取理想 $(x)$ 为中心。它的 [[rees-algebra|Rees 代数]]由一次齐次元 $xt$ 生成，故一张标准开集就覆盖整个爆破。将 Rees 代数在 $xt$ 处局部化，再取零次分量，便得到坐标环
$$
(R[xt]_{xt})_0\simeq R/\ker(R\to R_x)=R/(y).
$$
这里每个零次分式都能写成 $a(xt)^n/(xt)^n$，其值就是 $a$ 在 $R_x$ 中的像。因此爆破得到整条横轴，连同在[[principal-open|主开集]] $D(x)$ 中去掉的原点。

**导出零点.** 在带嵌入点的直线上，$x$ 是零因子，但商环 $R/(x)=k[\varepsilon]/(\varepsilon^2)$ 仍比 $R$ 低一维。只看维数无法判断 $x$ 是否为零因子。

一般地，单个方程 $f=0$ 的导出零点有虚余维数 $1$。它的结构环 $K$ 作为导出 $R$-模是乘以 $f$ 的[[cofiber|余纤维]]，由二项 Koszul 复形表示。

![上行是乘法及其余纤维，下行是经典商映射，竖直截断从导出商到经典商。](#fig-2)
*截断保留 $\pi_0 K=R/(f)$，却丢掉了 $\pi_1 K=\operatorname{Ann}_R(f)$。*

在上例中，取 $f=x$ 就得到 $\pi_1 K=(\varepsilon)\ne0$。

# zero divisor

Multiplication by $2$ never sends a nonzero integer to zero. In $\mathbb Z/6\mathbb Z$, however, $2\cdot\bar3=\bar0$. The same integer acts on a different module and now kills a nonzero element. We say that $2$ is a **zero divisor** on $\mathbb Z/6\mathbb Z$.

## Definition

Let $R$ be a commutative ring and $M$ an $R$-module. An element $a\in R$ is a **zero divisor on $M$** if $am=0$ for some nonzero $m\in M$. Otherwise it is a **nonzerodivisor on $M$** or an **$M$-regular element**. Taking $M=R$ gives the definition for rings.

With this convention, $0$ is a zero divisor on every nonzero module. The zero module has no zero divisors.

## Examples

**The union of the coordinate axes.** Let $k$ be a field. In $R=k[x,y]/(xy)$ both $x$ and $y$ are nonzero, yet their product vanishes. Inverting $x$ forces $y=x^{-1}(xy)=0$, so the kernel of localization contains $(y)$. Conversely, the quotient $R/(y)=k[x]$ embeds in $k[x,x^{-1}]$, giving
$$
R_x\simeq k[x,x^{-1}],\qquad \ker(R\to R_x)=(y).
$$

![The ring map points right. The open immersion of the punctured horizontal axis points left.](#fig-1)
*On spectra, the principal open $D(x)$ omits the entire vertical axis $V(x)$, including the origin.*

**An embedded point on a line.** Even when $\operatorname{Spec}R$ is irreducible, $R$ may have nonzero zero divisors. Take
$$
R=k[x,\varepsilon]/(x\varepsilon,\varepsilon^2).
$$
Quotienting by the nilradical $(\varepsilon)$ gives $k[x]$, so the underlying space of $\operatorname{Spec}R$ is irreducible. Yet $\varepsilon\ne0$ and $x\varepsilon=0$. The maximal ideal $(x,\varepsilon)$ is an associated prime of $R$ since it is the annihilator of $\varepsilon$. It strictly contains the minimal prime $(\varepsilon)$, so the origin is an embedded point.

## Properties

**Kernel of multiplication.** Write $\mu_a\colon M\to M$ for multiplication by $a$. Its kernel is $\operatorname{Ann}_M(a)=\{m\in M\mid am=0\}$. Thus $a$ is a nonzerodivisor precisely when $\mu_a$ is injective in the following [[exact-sequence|exact sequence]].
$$
0\to\operatorname{Ann}_M(a)\to M\xrightarrow{\mu_a}M\to M/aM\to0.
$$

**Total ring of fractions.** Which denominators can we allow without killing any nonzero element? For a multiplicative subset $T\subseteq R$, the definition of [[ring-localization|localization]] gives
$$
\ker(R\to T^{-1}R)=\bigcup_{a\in T}\operatorname{Ann}_R(a).
$$
Thus $R\to T^{-1}R$ is injective if and only if every element of $T$ is a nonzerodivisor. The set $S$ of all nonzerodivisors contains $1$ and is closed under multiplication because a composite of injections is injective. Taking $T=S$ gives the **total ring of fractions** $S^{-1}R$.

**Flat base change.** If $a$ is a nonzerodivisor on $M$ and $\varphi\colon R\to A$ is flat, tensoring the injection $M\xrightarrow{\cdot a}M$ with $A$ gives an injection. Thus $\varphi(a)$ is a nonzerodivisor on $M\otimes_R A$. This applies in particular to localization.

**Associated primes.** Let $M$ be a finite module over a Noetherian ring $R$. If $\operatorname{Ann}_M(a)\ne0$, it contains a nonzero element with prime annihilator $\mathfrak p$, so $a\in\mathfrak p\in\operatorname{Ass}_R(M)$. Conversely, every element of an [[associated-prime-ideal|associated prime]] is a zero divisor on $M$. Thus
$$
\{a\in R\mid\operatorname{Ann}_M(a)\ne0\}=\bigcup_{\mathfrak p\in\operatorname{Ass}_R(M)}\mathfrak p.
$$
The union is finite. By prime avoidance, an ideal contained in none of these primes contains a nonzerodivisor on $M$.

**A ring with no associated primes.** Without the Noetherian hypothesis, the union of the associated primes need not contain all the zero divisors. Let $k$ be a field and put
$$
R=k[x_1,x_2,\ldots]/(x_1^2,x_2^2,\ldots).
$$
Every prime ideal contains all the $x_i$, so $\mathfrak m=(x_1,x_2,\ldots)$ is the unique prime ideal. Its elements are nilpotent and hence are zero divisors.

Yet each nonzero $f\in R$ involves only finitely many variables, say $x_1,\ldots,x_N$. Write $f$ as a linear combination of distinct squarefree monomials. Multiplication by $x_{N+1}$ leaves them distinct and squarefree, so $x_{N+1}f\ne0$. Thus $\operatorname{Ann}_R(f)\ne\mathfrak m$ and $\operatorname{Ass}_R(R)=\varnothing$.

## Connections

**Effective Cartier divisors and blowups.** Local equations of an [[effective-cartier-divisor|effective Cartier divisor]] are nonzerodivisors. The [[blowup|blowup]] along such a divisor is an isomorphism. Return to the two axes $R=k[x,y]/(xy)$ and blow up the ideal $(x)$. Its [[rees-algebra|Rees algebra]] has a single degree-one generator $xt$, so one standard open covers the blowup. Localize the Rees algebra at $xt$ and take the degree-zero part. The resulting coordinate ring is
$$
(R[xt]_{xt})_0\simeq R/\ker(R\to R_x)=R/(y).
$$
Every degree-zero fraction has the form $a(xt)^n/(xt)^n$ and represents the image of $a$ in $R_x$. Thus the blowup gives the entire horizontal axis, including the origin missing from the [[principal-open|principal open]] $D(x)$.

**Derived zero loci.** On the line with an embedded point, $x$ is a zero divisor even though $R/(x)=k[\varepsilon]/(\varepsilon^2)$ has dimension one less than $R$. Dimension alone does not detect the zero divisor.

In general, the derived zero locus of one equation $f=0$ has virtual codimension $1$. As a derived $R$-module, its structure ring $K$ is the [[cofiber|cofiber]] of multiplication by $f$, represented by the two-term Koszul complex.

![The cofiber in the top row maps to the classical quotient in the bottom row by truncation.](#fig-2)
*Truncation retains $\pi_0 K=R/(f)$ but loses $\pi_1 K=\operatorname{Ann}_R(f)$.*

In the example above, taking $f=x$ gives $\pi_1 K=(\varepsilon)\ne0$.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[scale=0.95, >=Latex]
  % Left: Spec k[x,y]/(xy) = V(y) union V(x)
  \fill[teal!8, rounded corners=4pt] (-2.10,-1.55) rectangle (2.10,1.65);
  \node[anchor=north west, font=\small, text=teal!65!black] at (-1.98,1.55) {$\operatorname{Spec} k[x,y]/(xy)$};
  \draw[teal!65!black, very thick] (-1.80,-0.15) -- (1.80,-0.15);
  \node[below right, font=\scriptsize, text=teal!65!black] at (0.15,-0.20) {$V(y)\colon y=0$};
  \draw[red!62!black, very thick] (-0.15,-1.35) -- (-0.15,1.12);
  \fill[red!62!black] (-0.15,-0.15) circle (2.2pt);
  \node[right, font=\scriptsize, text=red!62!black] at (-0.05,0.78) {$V(x)\colon x=0$};

  % Localization arrow
  \draw[->, thick] (2.35,0.45) -- node[above, font=\small] {$R \to R_x$} (4.10,0.45);
  \draw[->,thick,teal!65!black] (4.10,-0.35) -- node[below,font=\scriptsize] {$\operatorname{Spec} R\hookleftarrow D(x)$} (2.35,-0.35);
  % Right: D(x) = Spec k[x, x^{-1}]
  \begin{scope}[shift={(6.45,0)}]
    \fill[teal!8, rounded corners=4pt] (-2.10,-1.55) rectangle (2.10,1.65);
    \node[anchor=north west, font=\small, text=teal!65!black] at (-1.98,1.55) {$D(x) \cong \operatorname{Spec} k[x,x^{-1}]$};
    \draw[red!62!black!35, dashed, line width=0.8pt] (-0.15,-1.15) -- (-0.15,1.12);
    \draw[teal!65!black, very thick] (-1.80,-0.15) -- (-0.25,-0.15);
    \draw[teal!65!black, very thick] (-0.05,-0.15) -- (1.80,-0.15);
    \draw[red!62!black, thick, fill=white] (-0.15,-0.15) circle (2.4pt);
    \node[right, font=\scriptsize, text=red!62!black] at (-0.02,0.58) {$y = x^{-1}(xy) = 0$};
    \node[below, font=\scriptsize, text=red!62!black] at (0,-1.18) {$\text{去掉纵轴}$};
  \end{scope}
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[scale=0.95, >=Latex]
  % Left: Spec k[x,y]/(xy) = V(y) union V(x)
  \fill[teal!8, rounded corners=4pt] (-2.10,-1.55) rectangle (2.10,1.65);
  \node[anchor=north west, font=\small, text=teal!65!black] at (-1.98,1.55) {$\operatorname{Spec} k[x,y]/(xy)$};
  \draw[teal!65!black, very thick] (-1.80,-0.15) -- (1.80,-0.15);
  \node[below right, font=\scriptsize, text=teal!65!black] at (0.15,-0.20) {$V(y)\colon y=0$};
  \draw[red!62!black, very thick] (-0.15,-1.35) -- (-0.15,1.12);
  \fill[red!62!black] (-0.15,-0.15) circle (2.2pt);
  \node[right, font=\scriptsize, text=red!62!black] at (-0.05,0.78) {$V(x)\colon x=0$};

  % Localization arrow
  \draw[->, thick] (2.35,0.45) -- node[above, font=\small] {$R \to R_x$} (4.10,0.45);
  \draw[->,thick,teal!65!black] (4.10,-0.35) -- node[below,font=\scriptsize] {$\operatorname{Spec} R\hookleftarrow D(x)$} (2.35,-0.35);
  % Right: D(x) = Spec k[x, x^{-1}]
  \begin{scope}[shift={(6.45,0)}]
    \fill[teal!8, rounded corners=4pt] (-2.10,-1.55) rectangle (2.10,1.65);
    \node[anchor=north west, font=\small, text=teal!65!black] at (-1.98,1.55) {$D(x) \cong \operatorname{Spec} k[x,x^{-1}]$};
    \draw[red!62!black!35, dashed, line width=0.8pt] (-0.15,-1.15) -- (-0.15,1.12);
    \draw[teal!65!black, very thick] (-1.80,-0.15) -- (-0.25,-0.15);
    \draw[teal!65!black, very thick] (-0.05,-0.15) -- (1.80,-0.15);
    \draw[red!62!black, thick, fill=white] (-0.15,-0.15) circle (2.4pt);
    \node[right, font=\scriptsize, text=red!62!black] at (-0.02,0.58) {$y = x^{-1}(xy) = 0$};
    \node[below, font=\scriptsize, text=red!62!black] at (0,-1.18) {$\text{vertical axis deleted}$};
  \end{scope}
\end{tikzpicture}
```


```tikz fig-2
\begin{tikzcd}[column sep=2.8em]
R\arrow[r,"\mu_f"]\arrow[d,equal]& R\arrow[r,"q"]\arrow[d,equal]&K\arrow[d,"\tau_{\le0}"]\\
R\arrow[r,"\mu_f"']& R\arrow[r,two heads,"\pi"']&R/(f)
\end{tikzcd}
```
