+++
order = 32
catalog_order = 105
related = ["quotient-line", "vector-bundle", "picard-group", "projective-line", "invertible-object"]
aliases = ["R-线", "R-line"]
glossary = ["I:line over a ring", "I:R-line"]
tags = ["GEL8", "G4TP", "GR8E"]
keywords = ["可逆模", "invertible module"]
+++

# 环上的线

域 $k$ 上的一维向量空间 $L$ 总有基。选定一个基向量，就能把 $L$ 与 $k$ 认作同一个空间。若把域换成交换环，常常只能在一个开覆盖的各片上分别选基。怎样在没有全局基时说明 $L$ 仍是一条线？

在域上，$L$ 与它的对偶作张量积，求值就给出一个不依赖于基的同构
$$
L\otimes_k L^\vee\xrightarrow{\sim}k,\qquad x\otimes\ell\longmapsto\ell(x).
$$
也就是说，$L$ 有张量逆。这个条件可以直接用到环上。

## 定义

设 $R$ 为交换环，$L$ 是经典 $R$-模。若存在 $R$-模 $M$ 使得
$$
L\otimes_R M\simeq R,
$$
则称 $L$ 为 **$R$ 上的线**，也叫**可逆 $R$-模**。即 $L$ 是对称幺半范畴 $(\mathsf{Mod}_R,\otimes_R,R)$ 中的[[invertible-object|可逆对象]]。

## 等价刻画

$L$ 是一条线当且仅当它是秩一的[[finite-locally-free-module|有限局部自由模]]。这一条件有两种常用的表述。

1. $L$ 是有限生成投射模，且对每个素理想 $\mathfrak p$，都有 $L_{\mathfrak p}\cong R_{\mathfrak p}$。
2. 存在生成单位理想的 $f_1,\ldots,f_r\in R$，使得每个 $L_{f_i}$ 都是秩一自由 $R_{f_i}$-模。

**从张量逆得到局部基.** 取同构 $\mu\colon L\otimes_R M\xrightarrow{\sim}R$，写成
$$
\mu^{-1}(1)=\sum_{i=1}^n e_i\otimes m_i.
$$
令 $s\colon R\to M^n$ 把 $1$ 送到 $(m_i)$。映射
$$
\beta\colon M^n\to R,\qquad (y_i)\longmapsto\sum_i\mu(e_i\otimes y_i)
$$
满足 $\beta s=\operatorname{id}_R$。把这两个映射与 $L$ 作张量积，得到交换图

![上行的复合为恒等映射，竖直同构将这个分解转到下行。](#fig-1)
*下行的复合 $uv=\operatorname{id}_L$ 表明 $L$ 是 $R^n$ 的直和项。*

所以 $L$ 是有限生成投射模，交换两因子可知 $M$ 也是。在每个素理想处局部化，两个模都自由，秩的乘积为 $1$，因而各自的秩都是 $1$。有限生成投射模在每个素理想处的基都能延拓到一个主开邻域，再由仿射概形的拟紧性取出有限子覆盖。

**从局部基得到张量逆.** 反过来，若第二项成立，按有限局部自由模的判据，$L$ 是有限生成投射模。令 $L^\vee=\operatorname{Hom}_R(L,R)$。由于 $L$ 有限表示，取对偶与局部化交换。于是在每张卡上用一组基及其对偶基计算，便知求值与余求值都是同构。
$$
L\otimes_R L^\vee\xrightarrow{\sim}R,\qquad R\xrightarrow{\sim}L^\vee\otimes_R L.
$$

## 例子

**没有全局基的线.** 令 $\alpha=\sqrt{-5}$，在 $R=\mathbb Z[\alpha]$ 中取理想 $I=(2,1+\alpha)$。$D(2)$ 与 $D(3)$ 覆盖 $\operatorname{Spec}R$。在 $D(2)$ 上，$2$ 可逆，所以它生成 $I_2$。在 $D(3)$ 上，由于
$$
2=\frac{1-\alpha}{3}(1+\alpha),
$$
故 $1+\alpha$ 生成 $I_3$。环 $R$ 是整环，所以这两个非零生成元分别是各自所在开集上的基。

![两张主开集上的基在交集上相差一个单位。](#fig-2)
*取 $f_1=2$、$f_2=3$，红箭头表示从基 $e_1=2$ 换到基 $e_2=1+\alpha=u_{12}e_1$，其中 $u_{12}=(1+\alpha)/2$，逆元为 $(1-\alpha)/3$。同一元素的坐标则乘以 $u_{12}^{-1}$。*

能否在 $I$ 中选出一个元素，限制到这两个开集上都成为基？若能，$I$ 就是主理想，设 $I=(a+b\alpha)$。在 $\mathbb Z$-基 $1,\alpha$ 下，乘以 $a+b\alpha$ 的矩阵和行列式分别为
$$
\begin{pmatrix}a&-5b\\ b&a\end{pmatrix},\qquad a^2+5b^2.
$$
行列式的绝对值给出子群 $I$ 在 $R$ 中的指数。由于 $R/I\simeq\mathbb F_2$，这个指数为 $2$。但 $a^2+5b^2=2$ 没有整数解，故 $I$ 没有全局基。

这条线与自身作张量积却有基。由 $(1+\alpha)^2=2(\alpha-2)$ 得 $I^2\subseteq(2)$。又有 $1-\alpha=2-(1+\alpha)\in I$，所以
$$
2=(1+\alpha)(1-\alpha)-4\in I^2.
$$
因此 $I^2=(2)$。乘法 $I\otimes_R I\to I^2$ 在两张卡上都把基送到基，故 $I\otimes_R I\cong (2)\cong R$。

**主理想未必是线.** 设 $k$ 是域。在 $S=k[x,y]/(xy)$ 中，非零元 $y$ 消掉了理想 $(x)$。它在 $\mathfrak m=(x,y)$ 处局部化后仍非零，因为它的零化理想 $(x)$ 包含在 $\mathfrak m$ 中。所以 $(x)_{\mathfrak m}$ 不同构于 $S_{\mathfrak m}$。

**秩随分支而变.** 在 $R=k\times k$ 上，$L=k\times k^2$ 是有限生成投射模，但在两个连通分支上的秩分别为 $1$ 和 $2$。这时 $L\otimes_R L^\vee\simeq k\times k^4\not\simeq R$。

## 性质

**自同态.** 对一条线 $L$，每个自同态都是乘以唯一的纯量。事实上，有限投射性给出下面的第一个同构，求值给出第二个。
$$
\operatorname{End}_R(L)\simeq L^\vee\otimes_R L\simeq R.
$$
其中可逆的自同态恰好对应单位，故 $\operatorname{Aut}_R(L)\cong R^\times$。

**[[extension-of-scalars|纯量扩张]].** 沿任意环同态 $R\to S$ 扩张纯量，互为张量逆的 $L,M$ 仍互为张量逆。
$$
(S\otimes_R L)\otimes_S(S\otimes_R M)\simeq S\otimes_R(L\otimes_R M)\simeq S.
$$

## 关联

**[[quotient-line|商线]]与[[projective-line|射影直线]].** 线的同构类在张量积下构成 [[picard-group|Picard 群]] $\operatorname{Pic}(R)$。令 $\alpha=\sqrt{-5}$，取 $R=\mathbb Z[\alpha]$ 和 $I=(2,1+\alpha)$。由于 $I\not\cong R$ 而 $I\otimes_R I\cong R$，故 $[I]$ 在 $\operatorname{Pic}(R)$ 中的阶为 $2$。$I$ 的两个生成元给出一条商线，代表射影直线的一个 $R$-点。
$$
p\colon R^2\twoheadrightarrow I,\qquad (a,b)\longmapsto 2a+(1+\alpha)b.
$$
在 $D(2)$ 上以 $2$ 为基，在 $D(3)$ 上以 $1+\alpha$ 为基，得到这个点的两组坐标。
$$
\begin{aligned}
D(2)&\colon [1:(1+\alpha)/2],\\
D(3)&\colon [(1-\alpha)/3:1].
\end{aligned}
$$
在交集 $D(6)$ 上，第二对坐标同乘 $u_{12}=(1+\alpha)/2$ 就得到第一对。若有一对生成单位理想的全局坐标表示同一个点，相应的商线就会给出 $I\cong R$，这与 $I$ 没有全局基矛盾。

把 $2,1+\alpha$ 看成 $R$ 中的数，模 $I$ 后两者都为零。若对商线 $p$ 作同样的基变换，则要在 $I/I^2$ 中看它们的像。

![沿 R 到剩余域的商映射扩张纯量，商线仍满射到 I 除以 I 的平方。](#fig-3)
*因 $I^2=(2)$ 且 $1+\alpha\notin(2)$，第一个标准基向量的像为零，第二个的像非零，故得到 $[0:1]$。*

**线的分类叠.** 保留线之间的同构，就得到线的群胚。每条线的局部基组成一个 $\mathbb G_m$-主丛，反过来可以沿这个主丛粘合平凡线。由忠实平坦下降，线的群胚随 $R$ 变化给出分类叠 $B\mathbb G_m$。在线 $L$ 处取环路得到自同构群 $R^\times$。对 $\mathbb E_\infty$-环谱，相应的 Picard 生象由全体张量可逆模和它们之间的等价组成。

# line over a ring

A one-dimensional vector space $L$ over a field $k$ always has a basis. Choosing a basis vector identifies $L$ with $k$. Over a commutative ring we may only have bases on the members of an open cover. How can we recognize a line without a global basis?

Over a field, tensoring $L$ with its dual gives a canonical isomorphism by evaluation
$$
L\otimes_k L^\vee\xrightarrow{\sim}k,\qquad x\otimes\ell\longmapsto\ell(x).
$$
In other words, $L$ has a tensor inverse. This condition makes sense over any commutative ring.

## Definition

Let $R$ be a commutative ring and $L$ a classical $R$-module. If there is an $R$-module $M$ with
$$
L\otimes_R M\simeq R,
$$
we call $L$ a **line over $R$** or an **invertible $R$-module**. Thus $L$ is an [[invertible-object|invertible object]] in the symmetric monoidal category $(\mathsf{Mod}_R,\otimes_R,R)$.

## Equivalent characterizations

A module $L$ is a line if and only if it is a [[finite-locally-free-module|finite locally free module]] of rank one. There are two useful ways to state this condition.

1. $L$ is finitely generated projective and $L_{\mathfrak p}\cong R_{\mathfrak p}$ for every prime $\mathfrak p$.
2. There are $f_1,\ldots,f_r\in R$ generating the unit ideal such that each $L_{f_i}$ is free of rank one.

**From a tensor inverse to local bases.** Fix an isomorphism $\mu\colon L\otimes_R M\xrightarrow{\sim}R$ and write
$$
\mu^{-1}(1)=\sum_{i=1}^n e_i\otimes m_i.
$$
Let $s\colon R\to M^n$ send $1$ to $(m_i)$. The map
$$
\beta\colon M^n\to R,\qquad (y_i)\longmapsto\sum_i\mu(e_i\otimes y_i)
$$
satisfies $\beta s=\operatorname{id}_R$. Tensoring both maps with $L$ gives a commutative diagram.

![Vertical isomorphisms transport the factorization of the identity from the top row to the bottom row.](#fig-1)
*The lower composite $uv=\operatorname{id}_L$ exhibits $L$ as a direct summand of $R^n$.*

Thus $L$ is finitely generated projective, and by symmetry so is $M$. At every prime both modules become free. Their ranks multiply to one, so each has rank one. A basis for a finite projective module at a prime extends to a principal open neighborhood. Quasi-compactness then gives a finite subcover.

**From local bases to a tensor inverse.** Conversely, condition 2 makes $L$ finitely generated projective by the criterion for finite local freeness. Write $L^\vee=\operatorname{Hom}_R(L,R)$. Dualization commutes with localization because $L$ is finitely presented. Computing with a basis and its dual on each chart shows that evaluation and coevaluation are isomorphisms.
$$
L\otimes_R L^\vee\xrightarrow{\sim}R,\qquad R\xrightarrow{\sim}L^\vee\otimes_R L.
$$

## Examples

**A line without a global basis.** Put $\alpha=\sqrt{-5}$ and take the ideal $I=(2,1+\alpha)$ of $R=\mathbb Z[\alpha]$. The opens $D(2)$ and $D(3)$ cover $\operatorname{Spec}R$. On $D(2)$ the element $2$ is a unit, so it generates $I_2$. On $D(3)$ we have
$$
2=\frac{1-\alpha}{3}(1+\alpha),
$$
so $1+\alpha$ generates $I_3$. As $R$ is a domain, each nonzero generator is a basis on its open set.

![The two local bases differ by a unit on the overlap.](#fig-2)
*For $f_1=2$ and $f_2=3$, the red arrow changes the basis from $e_1=2$ to $e_2=1+\alpha=u_{12}e_1$ with $u_{12}=(1+\alpha)/2$ and $u_{12}^{-1}=(1-\alpha)/3$. The coordinate of a fixed element changes by $u_{12}^{-1}$.*

Can one element of $I$ be a basis on both opens? If so, $I$ would be principal, say $I=(a+b\alpha)$. In the $\mathbb Z$-basis $1,\alpha$, multiplication by $a+b\alpha$ has matrix and determinant
$$
\begin{pmatrix}a&-5b\\ b&a\end{pmatrix},\qquad a^2+5b^2.
$$
The absolute determinant gives the index of $I$ in $R$. This index is $2$ since $R/I\simeq\mathbb F_2$. But $a^2+5b^2=2$ has no integer solutions, so $I$ has no global basis.

Its tensor square does have a basis. Since $(1+\alpha)^2=2(\alpha-2)$, we have $I^2\subseteq(2)$. Also $1-\alpha=2-(1+\alpha)\in I$, so
$$
2=(1+\alpha)(1-\alpha)-4\in I^2.
$$
Thus $I^2=(2)$. Multiplication $I\otimes_R I\to I^2$ sends a basis to a basis on each chart, so $I\otimes_R I\cong (2)\cong R$.

**A principal ideal need not be a line.** Over a field $k$ let $S=k[x,y]/(xy)$. The nonzero element $y$ annihilates the ideal $(x)$. It remains nonzero after localization at $\mathfrak m=(x,y)$ because its annihilator $(x)$ is contained in $\mathfrak m$. Thus $(x)_{\mathfrak m}$ cannot be isomorphic to $S_{\mathfrak m}$.

**Rank can vary across components.** Over $R=k\times k$, the finitely generated projective module $L=k\times k^2$ has ranks $1$ and $2$ on the two components. Here $L\otimes_R L^\vee\simeq k\times k^4\not\simeq R$.

## Properties

**Endomorphisms.** Every endomorphism of a line $L$ is multiplication by a unique scalar. Finite projectivity gives the first isomorphism below and evaluation the second.
$$
\operatorname{End}_R(L)\simeq L^\vee\otimes_R L\simeq R.
$$
The invertible endomorphisms correspond to units, so $\operatorname{Aut}_R(L)\cong R^\times$.

**[[extension-of-scalars|Extension of scalars]].** Extending scalars along any ring map $R\to S$ preserves a pair of tensor inverses $L,M$.
$$
(S\otimes_R L)\otimes_S(S\otimes_R M)\simeq S\otimes_R(L\otimes_R M)\simeq S.
$$

## Connections

**[[quotient-line|Quotient lines]] and the [[projective-line|projective line]].** Isomorphism classes of lines form the [[picard-group|Picard group]] $\operatorname{Pic}(R)$ under tensor product. Let $\alpha=\sqrt{-5}$, $R=\mathbb Z[\alpha]$ and $I=(2,1+\alpha)$. Since $I\not\cong R$ and $I\otimes_R I\cong R$, the class $[I]$ has order two in $\operatorname{Pic}(R)$. The two generators of $I$ give a quotient line representing an $R$-point of the projective line.
$$
p\colon R^2\twoheadrightarrow I,\qquad (a,b)\longmapsto 2a+(1+\alpha)b.
$$
Using $2$ as a basis on $D(2)$ and $1+\alpha$ on $D(3)$, we obtain the following coordinates for this point.
$$
\begin{aligned}
D(2)&\colon [1:(1+\alpha)/2],\\
D(3)&\colon [(1-\alpha)/3:1].
\end{aligned}
$$
On $D(6)$ multiplying the second pair by $u_{12}=(1+\alpha)/2$ gives the first. A single pair of coordinates generating the unit ideal of $R$ would identify the quotient line with $R$, contradicting the absence of a global basis.

As elements of $R$, both $2$ and $1+\alpha$ vanish modulo $I$. Base change of the quotient line $p$, however, takes their images in $I/I^2$.

![Extending scalars to the residue field gives a surjection onto I modulo its square.](#fig-3)
*Since $I^2=(2)$ and $1+\alpha\notin(2)$, the first basis vector maps to zero and the second generates the line. The resulting point is $[0:1]$.*

**The classifying stack of lines.** Keeping the isomorphisms between lines gives a groupoid. Local bases of a line form a $\mathbb G_m$-torsor. Conversely, one can descend the trivial line along such a torsor. By faithfully flat descent these groupoids define the classifying stack $B\mathbb G_m$ as $R$ varies. The loop space at $L$ is its automorphism group $R^\times$. For an $\mathbb E_\infty$-ring spectrum the analogous Picard anima consists of all tensor-invertible modules and the equivalences between them.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=3.6em, row sep=2.4em]
L \otimes_R R \arrow[r, "{\operatorname{id}_L \otimes s}"] \arrow[d, "\sim"'] & (L \otimes_R M)^n \arrow[r, "{\operatorname{id}_L \otimes \beta}"] \arrow[d, "\mu^n"', "\sim"] & L \otimes_R R \arrow[d, "\sim"] \\
L \arrow[r, "v"'] \arrow[rr, bend right=22, "\operatorname{id}_L"'] & R^n \arrow[r, "u"'] & L
\end{tikzcd}
```

```tikz fig-2
\begin{tikzpicture}[scale=0.95, >=Latex]
  % Base open charts D(f_1) and D(f_2)
  \fill[teal!8, rounded corners=6pt] (-3.55,-1.05) rectangle (0.72,-0.35);
  \fill[teal!8, rounded corners=6pt] (-0.72,-1.05) rectangle (3.55,-0.35);
  \draw[teal!65!black, thick, rounded corners=6pt] (-3.55,-1.05) rectangle (0.72,-0.35);
  \draw[teal!65!black, thick, rounded corners=6pt] (-0.72,-1.05) rectangle (3.55,-0.35);
  \fill[red!62!black!12] (-0.72,-1.05) rectangle (0.72,-0.35);
  \draw[red!62!black, thick, dashed] (-0.72,-1.05) rectangle (0.72,-0.35);
  \node[font=\small, text=teal!65!black] at (-2.15,-0.70) {$D(f_1)$};
  \node[font=\small, text=teal!65!black] at (2.15,-0.70) {$D(f_2)$};
  \node[font=\footnotesize, text=red!62!black] at (0,-0.70) {$D(f_1 f_2)$};
  % Left trivialized rank-1 fibers
  \fill[teal!8, rounded corners=4pt] (-3.55,0.25) rectangle (-0.82,1.68);
  \draw[teal!65!black, thick, rounded corners=4pt] (-3.55,0.25) rectangle (-0.82,1.68);
  \foreach \x in {-3.12,-2.50,-1.88,-1.26} {
    \draw[teal!65!black!55, line width=0.7pt] (\x,0.38) -- (\x,1.55);
  }
  \draw[teal!65!black, very thick] (-3.35,0.96) -- (-1.02,0.96);
  \node[above, font=\small, text=teal!65!black] at (-2.18,1.72) {$L_{f_1} \cong R_{f_1}$};
  % Right trivialized rank-1 fibers
  \fill[teal!8, rounded corners=4pt] (0.82,0.25) rectangle (3.55,1.68);
  \draw[teal!65!black, thick, rounded corners=4pt] (0.82,0.25) rectangle (3.55,1.68);
  \foreach \x in {1.26,1.88,2.50,3.12} {
    \draw[teal!65!black!55, line width=0.7pt] (\x,0.38) -- (\x,1.55);
  }
  \draw[teal!65!black, very thick] (1.02,0.68) .. controls (1.85,1.30) and (2.55,0.88) .. (3.35,1.24);
  \node[above, font=\small, text=teal!65!black] at (2.18,1.72) {$L_{f_2} \cong R_{f_2}$};
  % Overlap transition unit cleanly centered in gap
  \draw[->, red!62!black, very thick] (-0.68,0.88) .. controls (-0.25,1.24) and (0.25,1.24) .. (0.68,0.88);
  \node[above, font=\footnotesize, text=red!62!black] at (0,1.22) {$\cdot\, u_{12}$};
  \node[below, font=\scriptsize, text=red!62!black] at (0,0.82) {$u_{12}\in R_{f_1 f_2}^\times$};
  % Projection arrows
  \draw[->, teal!65!black, thick] (-2.18,0.18) -- (-2.18,-0.28);
  \draw[->, teal!65!black, thick] (2.18,0.18) -- (2.18,-0.28);
  \node[below, font=\footnotesize] at (0,-1.12) {$\operatorname{Spec} R = D(f_1)\cup D(f_2)$};
\end{tikzpicture}
```

```tikz fig-3
\begin{tikzcd}[column sep=4.5em,row sep=2.7em]
R^2\arrow[r,two heads,"p"]\arrow[d,two heads,"\bmod I"']&I\arrow[d,two heads,"q"]\\
(R/I)^2\arrow[r,two heads,"{p\otimes_R R/I}"']&I/I^2
\end{tikzcd}
```
