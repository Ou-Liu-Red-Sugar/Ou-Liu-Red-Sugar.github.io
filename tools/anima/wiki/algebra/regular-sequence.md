+++
order = 43
catalog_order = 370
related = ["zero-divisor", "depth", "regular-closed-immersion", "conormal-module", "local-complete-intersection-morphism", "noetherian", "nakayama-lemma", "normal-bundle", "homotopy-purity", "deformation-to-the-normal-cone", "thom-space"]
tags = ["G2VZ", "GHJJ", "GYBP"]

[[references]]
author = "The Stacks Project Authors"
title = "Regular sequences"
url = "https://stacks.math.columbia.edu/tag/00LF"
lang = "en"
locators = [{ locator = "Definition 10.68.1 (Tag 00LF)" }]

[[references]]
author = "The Stacks Project Authors"
title = "Koszul regular sequences"
url = "https://stacks.math.columbia.edu/tag/062D"
lang = "en"
locators = [{ locator = "§15.31 (Tag 062D)" }]
+++

# 正则序列

设 $k$ 是域。在多项式环 $k[x,y]$ 中，乘以 $xy$ 是单射。但若先模去 $x^2$，就会在商环中得到
$$
\bar x\ne0,\qquad (xy)\bar x=\overline{x^2y}=0.
$$
序列 $(x^2,xy)$ 的两项在原环里都是非零因子，模去第一项以后，第二项却成了零因子。检验一列元素是否构成**正则序列**，要看每一项在模去前面各项所得的商环里是不是非零因子。对模也可以逐项这样检验。

## 定义

设 $R$ 是交换环，$M$ 是 $R$-模，$f_1,\ldots,f_r\in R$。记
$$
M_0=M,\qquad M_i=M/(f_1,\ldots,f_i)M.
$$
若每个 $f_i$ 都是 $M_{i-1}$ 上的[[zero-divisor|非零因子]]，且 $M_r\ne0$，则称 $(f_1,\ldots,f_r)$ 为 **$M$-正则序列**。当 $M=R$ 时，简称**正则序列**。

## 例子

**首项为 $1$.** 乘以 $1$ 是恒等映射，但第一步取商就得到 $M_1=M/1M=0$。此后不论乘以什么元素，零模上的乘法映射总是单射。有些文献只要求每一步的乘法映射都是单射，因而允许首项为 $1$。这里还要求 $M_r\ne0$，就排除了这种情形。

若 $R$ 是局部环，$M$ 非零且有限生成，各 $f_i$ 都属于极大理想，则由 [[nakayama-lemma|Nakayama 引理]]，$M_r$ 自动非零。此时两种约定一致。

**把第二项换成 $y$.** 在开头的例子中，模去 $x^2$ 后，每个元素都能唯一写成
$$
a(y)+xb(y),\qquad a,b\in k[y].
$$
若这个元素乘以 $y$ 后为零，就有 $ya=yb=0$，故 $a=b=0$。最后的商环为 $k[x]/(x^2)\ne0$，所以 $(x^2,y)$ 是正则序列。

**次序的影响.** 每一项在哪个商环中检验，取决于排在它前面的各项。在 $R=k[x,y,z]$ 中，序列
$$
(x,y(1-x),z(1-x))
$$
是正则的。模去 $x$ 后只需在 $k[y,z]$ 中检验 $(y,z)$。若把 $x$ 移到最后，第二项 $z(1-x)$ 在 $R/(y(1-x))$ 中就会把非零元 $\bar y$ 乘成零。

## 性质

**检验第二项.** 设 $f_1$ 在 $M$ 上是非零因子。于是下图的两行都正合，其中 $q$ 是商映射。乘以 $f_2$ 与乘以 $f_1$ 交换，故在商模上诱导出右边的竖箭头。

![两行都是模去第一项的短正合列，乘以第二项诱导商模上的自同态。](#fig-1)
*检验第二项时，要看右侧竖箭头的核是否为零。*

**Koszul 同调.** 右边竖箭头的核就是 $H_1(K_\bullet(f_1,f_2;M))$。一般地，记 $K_i$ 为前 $i$ 项以 $M$ 为系数的 Koszul 复形，$K_0$ 为集中在零次的 $M$。复形 $K_i$ 是 $K_{i-1}$ 上乘以 $f_i$ 的映射锥。由于 $H_0(K_{i-1})=M_{i-1}$，同调长正合列给出短正合列
$$
\begin{aligned}
&0\to H_1(K_{i-1})/f_i H_1(K_{i-1})\to H_1(K_i)\\
&\hspace{2em}\to\ker(f_i\colon M_{i-1}\to M_{i-1})\to0.
\end{aligned}
$$
从 $K_0$ 开始归纳。若 $K_{i-1}$ 的正次同调都为零，上式左端的商模就是零，所以 $H_1(K_i)$ 恰是这一步乘法的核。再看长正合列中次数更高的部分，可知 $K_i$ 的二次及更高次同调也都为零。对 $M$-正则序列，每一步的乘法都是单射，因而
$$
H_j(K_r)=0\ (j>0),\qquad H_0(K_r)=M_r.
$$

**局部判据与重排.** 设 $(R,\mathfrak m)$ 是 Noether 局部环，$M$ 非零且有限生成，所有 $f_i$ 都属于 $\mathfrak m$。这时 $H_1(K_r)=0$ 就能推出正则性。事实上，若 $H_1(K_i)=0$，上面的短正合列说明 $f_i$ 在 $M_{i-1}$ 上是非零因子，且
$$
H_1(K_{i-1})=f_i H_1(K_{i-1}).
$$
因为 $R$ 是 Noether 环，且 $K_{i-1}$ 的各项都是有限生成模，其同调也有限生成。由 Nakayama 引理，$H_1(K_{i-1})=0$。这样从末项倒推，就逐项得到了所需的单射。同一引理还保证最后的商模非零。重排各项只会把 Koszul 复形换成同构的复形，因此在这些假设下，任意重排仍然正则。

**深度与维数.** 在上述假设下，$\mathfrak m$ 中不能再延长的 $M$-正则序列都有相同的长度。这个长度就是 $M$ 的[[depth|深度]]，也可以用剩余域 $\kappa=R/\mathfrak m$ 算出。
$$
\operatorname{depth}_R M=\min\{j\ge0\mid \operatorname{Ext}^j_R(\kappa,M)\ne0\}.
$$
取 $M=R$ 时，每模去正则序列中的下一项，维数就降低一维，故
$$
\dim R/(f_1,\ldots,f_r)=\dim R-r.
$$

## 关联

**正则闭浸入.** 若 $I$ 由正则序列 $f_1,\ldots,f_r$ 生成，则各 $f_i$ 的像构成[[conormal-module|余法模]] $I/I^2$ 的一组 $R/I$-基。在局部 Noether 情形，[[regular-closed-immersion|正则闭浸入]]可逐点用这样的方程刻画。对一般底环，卷一采用 Koszul 正则性，要求局部有一组生成元使 Koszul 复形的正次同调为零。

**同伦纯性.** 对正则闭浸入，取余法层的对偶就得到[[normal-bundle|法丛]]。要应用卷二的[[homotopy-purity|同伦纯性]]定理，还需考察底概形和光滑性。设 $S$ 拟紧且拟分离，$Z\hookrightarrow X$ 是两个光滑 $S$-概形之间的闭浸入。记法丛的 [[thom-space|Thom 空间]]为 $\operatorname{Th}_Z(N_{Z/X})$。[[deformation-to-the-normal-cone|形变到法锥]]在 $\mathsf H_*(S)$ 中给出等价
$$
X/(X\setminus Z)\simeq\operatorname{Th}_Z(N_{Z/X}).
$$

## 补充

### 交换相邻两项

任意置换都可以分解成相邻对调。交换相邻两项 $f,g$ 不改变它们生成的理想，后面各项仍在原来的商环中检验。先模去排在 $f,g$ 之前的各项，记所得商环为 $R$。现在只需看正则序列 $(f,g)$ 换成 $(g,f)$ 后是否仍然正则。

交换后排在第二位的 $f$ 在 $R/gR$ 上一定是非零因子。事实上，若 $fr=gs$，则 $gs\in fR$。因为 $g$ 在 $R/fR$ 上是非零因子，所以 $s=ft$。代回去得 $fr=fgt$，消去 $f$ 就有 $r=gt$。

这样一来，只需检验 $g$ 能否在 $R$ 中消去，也就是看 $K=\operatorname{Ann}_R(g)$ 是否为零。任取 $x\in K$，由 $gx=0$ 和 $g$ 在 $R/fR$ 上的正则性得 $x=fx_1$。于是 $f(gx_1)=0$，消去 $f$ 得 $x_1\in K$。这就证明了 $K=fK$。若 $R$ 是 Noether 环且 $f$ 属于 Jacobson 根，则 $K$ 有限生成，由 Nakayama 引理得 $K=0$，故 $(g,f)$ 仍正则。

**交换后出现零因子.** 在 $k[x,y,z]$ 中考虑序列
$$
(x(y-1),y,z(y-1)).
$$
首项非零，且 $y$ 与 $x(y-1)$ 没有公共不可约因子，故模去首项后仍可消去 $y$。前两项生成 $(x,y)$，末项在商环 $k[z]$ 中化为 $-z$，所以原序列正则。若交换后两项，$z(y-1)$ 在 $k[x,y,z]/(x(y-1))$ 中却是零因子，因为 $\bar{x}\ne0$ 而 $z(y-1)\bar{x}=0$。

首个方程 $x(y-1)=0$ 的零点集是两个平面 $V(x)$ 与 $V(y-1)$ 的并。

![两个平面交成直线，第二个方程可能只留一条直线，也可能保留一个平面。](#fig-2)
*添上 $y=0$ 只剩直线 $V(x,y)$。改添 $z(y-1)=0$，则留下平面 $V(y-1)$ 和直线 $V(x,z)$。*

# regular sequence

Let $k$ be a field. Multiplication by $xy$ is injective on $k[x,y]$. After we quotient by $x^2$, however, we have
$$
\bar x\ne0,\qquad (xy)\bar x=\overline{x^2y}=0.
$$
Both terms of $(x^2,xy)$ are nonzerodivisors in the original ring, but the second becomes a zero divisor modulo the first. In a **regular sequence**, each term must be a nonzerodivisor modulo the preceding terms. We can impose the same condition on a module.

## Definition

Let $R$ be a commutative ring, $M$ a module over $R$, and $f_1,\ldots,f_r\in R$. Write
$$
M_0=M,\qquad M_i=M/(f_1,\ldots,f_i)M.
$$
The sequence $(f_1,\ldots,f_r)$ is **$M$-regular** if each $f_i$ is a [[zero-divisor|nonzerodivisor]] on $M_{i-1}$ and $M_r\ne0$. When $M=R$ we simply call it a **regular sequence**.

## Examples

**Starting with $1$.** Multiplication by $1$ is the identity, but the first quotient is $M_1=M/1M=0$. Every subsequent multiplication map is injective on the zero module. Authors who require only injectivity at each step therefore allow a sequence to start with $1$. Our condition $M_r\ne0$ rules this out.

If $R$ is local, $M$ is nonzero and finitely generated, and all $f_i$ lie in the maximal ideal, [[nakayama-lemma|Nakayama's lemma]] gives $M_r\ne0$. The two conventions then agree.

**Replacing the second term by $y$.** In the opening example, every element of the quotient by $x^2$ has a unique expression
$$
a(y)+xb(y),\qquad a,b\in k[y].
$$
If multiplication by $y$ gives zero, then $ya=yb=0$ in $k[y]$, so $a=b=0$. The final quotient is $k[x]/(x^2)\ne0$, so $(x^2,y)$ is regular.

**Order matters.** The preceding terms determine the quotient in which we test each term. In $R=k[x,y,z]$, the sequence
$$
(x,y(1-x),z(1-x))
$$
is regular. Modulo $x$ it suffices to test $(y,z)$ in $k[y,z]$. Move $x$ to the end and the second term $z(1-x)$ kills the nonzero class $\bar y$ in $R/(y(1-x))$.

## Properties

**Testing a pair.** Suppose $f_1$ is a nonzerodivisor on $M$. Both rows below are exact, with quotient map $q$. Multiplication by $f_2$ commutes with multiplication by $f_1$, so it induces the rightmost vertical map on the quotient.

![Multiplication by the second term induces an endomorphism of the quotient by the first.](#fig-1)
*The second test asks whether the rightmost vertical map has zero kernel.*

**Koszul homology.** This kernel identifies with $H_1(K_\bullet(f_1,f_2;M))$. More generally, let $K_i$ denote the Koszul complex of the first $i$ elements with coefficients in $M$, with $K_0=M$ in degree zero. The complex $K_i$ is the mapping cone of multiplication by $f_i$ on $K_{i-1}$. Since $H_0(K_{i-1})=M_{i-1}$, the long exact homology sequence gives a short exact sequence
$$
\begin{aligned}
&0\to H_1(K_{i-1})/f_i H_1(K_{i-1})\to H_1(K_i)\\
&\hspace{2em}\to\ker(f_i\colon M_{i-1}\to M_{i-1})\to0.
\end{aligned}
$$
We argue by induction starting with $K_0$. If $K_{i-1}$ has no positive homology, the quotient on the left vanishes, so $H_1(K_i)$ is precisely the kernel at this step. The long exact sequence also gives vanishing in all higher degrees. For an $M$-regular sequence each multiplication map is injective, so
$$
H_j(K_r)=0\ (j>0),\qquad H_0(K_r)=M_r.
$$

**A local criterion and permutations.** Suppose $(R,\mathfrak m)$ is Noetherian local, $M$ is nonzero and finitely generated, and all $f_i$ lie in $\mathfrak m$. Then $H_1(K_r)=0$ implies regularity. Indeed, if $H_1(K_i)=0$, the short exact sequence shows that $f_i$ is a nonzerodivisor on $M_{i-1}$ and that
$$
H_1(K_{i-1})=f_i H_1(K_{i-1}).
$$
Since $R$ is Noetherian and each term of $K_{i-1}$ is finitely generated, its homology is finitely generated as well. Nakayama's lemma now gives $H_1(K_{i-1})=0$. Working backwards proves injectivity at every step. The same lemma ensures that the final quotient is nonzero. Permuting the terms gives an isomorphic Koszul complex, so under these hypotheses every permutation is regular.

**Depth and dimension.** Under the same hypotheses, all maximal $M$-regular sequences in $\mathfrak m$ have the same length. This length is the [[depth|depth]] of $M$, which we can also compute using the residue field $\kappa=R/\mathfrak m$.
$$
\operatorname{depth}_R M=\min\{j\ge0\mid \operatorname{Ext}^j_R(\kappa,M)\ne0\}.
$$
When $M=R$, quotienting by each successive term of a regular sequence lowers the dimension by one. Thus
$$
\dim R/(f_1,\ldots,f_r)=\dim R-r.
$$

## Connections

**Regular closed immersions.** If a regular sequence $f_1,\ldots,f_r$ generates $I$, the classes of the $f_i$ form an $R/I$-basis of the conormal module $I/I^2$. In the locally Noetherian case, such equations characterize regular closed immersions at each point. Over general rings, Volume I uses Koszul regularity, requiring a local choice of generators whose Koszul complex has no positive homology.

**Homotopy purity.** The dual of the conormal sheaf of a regular closed immersion gives its [[normal-bundle|normal bundle]]. The [[homotopy-purity|homotopy purity]] theorem of Volume II also imposes conditions on the base and on smoothness. Let $S$ be quasi-compact and quasi-separated, and let $Z\hookrightarrow X$ be a closed immersion between smooth $S$-schemes. Write $\operatorname{Th}_Z(N_{Z/X})$ for the [[thom-space|Thom space]] of the normal bundle. [[deformation-to-the-normal-cone|Deformation to the normal cone]] gives an equivalence in $\mathsf H_*(S)$
$$
X/(X\setminus Z)\simeq\operatorname{Th}_Z(N_{Z/X}).
$$

## Supplements

### Swapping adjacent terms

Every permutation is a product of adjacent transpositions. Swapping two adjacent terms $f,g$ leaves the ideal they generate unchanged, so all later tests take place in the same quotients as before. Write $R$ for the quotient by the terms preceding $f,g$. We need only decide whether the regular pair $(f,g)$ in $R$ stays regular after the swap.

The new second term $f$ is always a nonzerodivisor on $R/gR$. Indeed, if $fr=gs$ then $gs\in fR$. Since $g$ is a nonzerodivisor on $R/fR$, we have $s=ft$. Substitution gives $fr=fgt$, and cancelling $f$ gives $r=gt$.

It remains to check whether $K=\operatorname{Ann}_R(g)$ vanishes. For $x\in K$, the equality $gx=0$ and regularity of $g$ on $R/fR$ imply $x=fx_1$. Thus $f(gx_1)=0$, so cancellation gives $x_1\in K$. This proves $K=fK$. If $R$ is Noetherian and $f$ lies in its Jacobson radical, then $K$ is finitely generated and Nakayama's lemma gives $K=0$. Hence $(g,f)$ is regular.

**A zero divisor after a swap.** In $k[x,y,z]$ consider the sequence
$$
(x(y-1),y,z(y-1)).
$$
The first term is nonzero, and $y$ shares no irreducible factor with $x(y-1)$, so it remains cancellable modulo the first term. The first two terms generate $(x,y)$ and the last reduces to $-z$ in $k[z]$, so the sequence is regular. Swapping the last two terms makes $z(y-1)$ come second. It is a zero divisor in $k[x,y,z]/(x(y-1))$ since $\bar{x}\ne0$ but $z(y-1)\bar{x}=0$.

The first equation $x(y-1)=0$ cuts out the union of the two planes $V(x)$ and $V(y-1)$.

![Two planes meet in a line. The next equation may retain an entire plane.](#fig-2)
*Adding $y=0$ leaves only the line $V(x,y)$. Adding $z(y-1)=0$ instead leaves the plane $V(y-1)$ together with the line $V(x,z)$.*

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=3.2em, row sep=2.4em]
0 \arrow[r] & M \arrow[r, "{\cdot f_1}"] \arrow[d, "{\cdot f_2}"'] & M \arrow[r, two heads,"q"] \arrow[d, "{\cdot f_2}"] & M/f_1 M \arrow[r] \arrow[d, draw=teal!65!black, text=teal!65!black, "{\cdot \bar{f}_2}"] & 0 \\
0 \arrow[r] & M \arrow[r, "{\cdot f_1}"'] & M \arrow[r, two heads,"q"'] & M/f_1 M \arrow[r] & 0
\end{tikzcd}
```

```tikz fig-2 zh
\begin{tikzpicture}[scale=1.0, >=Latex]
  % Vertical plane V(x): x = 0
  \fill[teal!8] (-2.25,-1.25) -- (1.85,-1.25) -- (2.45,1.35) -- (-1.65,1.35) -- cycle;
  \draw[teal!65!black, thick] (-2.25,-1.25) -- (1.85,-1.25) -- (2.45,1.35) -- (-1.65,1.35) -- cycle;
  \node[anchor=north, font=\small, text=teal!65!black] at (0.42,1.26) {$V(x)\colon x=0$};
  % Parallel slice y = 0 cutting V(x) along the z-axis line V(x,y)
  \draw[teal!65!black, very thick] (-0.95,-1.25) -- (-0.35,1.35);
  \node[above, font=\scriptsize, text=teal!65!black] at (-0.35,1.38) {$V(x,y)\ \text{（维数降为 $1$）}$};
  \node[below, font=\scriptsize, text=teal!65!black] at (-0.95,-1.30) {$y = 0\ \text{（避开 $y=1$）}$};
  % Transverse red plane V(y-1): y = 1
  \fill[red!62!black!12] (0.85,-1.55) -- (2.05,-0.85) -- (2.65,1.75) -- (1.45,1.05) -- cycle;
  \draw[red!62!black, very thick] (0.85,-1.55) -- (2.05,-0.85) -- (2.65,1.75) -- (1.45,1.05) -- cycle;
  \draw[red!65!black,very thick] (-1.96,0) -- (2.14,0);
  \node[below right,font=\scriptsize,text=red!65!black] at (-0.38,0) {$V(x,z)$};
  \fill[red!68!black] (1.59,0) circle(1.9pt);
  % Intersection line x=0, y=1
  \draw[red!62!black, dashed, thick] (1.30,-1.25) -- (1.90,1.35);
  \node[right, font=\small, text=red!62!black] at (2.58,0.78) {$V(y-1)\colon y=1$};
  \node[right, font=\scriptsize, text=red!62!black] at (2.50,0.28) {$z(y-1) \equiv 0$};
  \node[right, font=\scriptsize, text=red!62!black] at (2.42,-0.22) {$\text{（维数仍为 $2$）}$};
\end{tikzpicture}
```

```tikz fig-2 en
\begin{tikzpicture}[scale=1.0, >=Latex]
  % Vertical plane V(x): x = 0
  \fill[teal!8] (-2.25,-1.25) -- (1.85,-1.25) -- (2.45,1.35) -- (-1.65,1.35) -- cycle;
  \draw[teal!65!black, thick] (-2.25,-1.25) -- (1.85,-1.25) -- (2.45,1.35) -- (-1.65,1.35) -- cycle;
  \node[anchor=north, font=\small, text=teal!65!black] at (0.42,1.26) {$V(x)\colon x=0$};
  % Parallel slice y = 0 cutting V(x) along the z-axis line V(x,y)
  \draw[teal!65!black, very thick] (-0.95,-1.25) -- (-0.35,1.35);
  \node[above, font=\scriptsize, text=teal!65!black] at (-0.35,1.38) {$V(x,y)\ \text{(dim drops to $1$)}$};
  \node[below, font=\scriptsize, text=teal!65!black] at (-0.95,-1.30) {$y = 0\ \text{(misses $y=1$)}$};
  % Transverse red plane V(y-1): y = 1
  \fill[red!62!black!12] (0.85,-1.55) -- (2.05,-0.85) -- (2.65,1.75) -- (1.45,1.05) -- cycle;
  \draw[red!62!black, very thick] (0.85,-1.55) -- (2.05,-0.85) -- (2.65,1.75) -- (1.45,1.05) -- cycle;
  \draw[red!65!black,very thick] (-1.96,0) -- (2.14,0);
  \node[below right,font=\scriptsize,text=red!65!black] at (-0.38,0) {$V(x,z)$};
  \fill[red!68!black] (1.59,0) circle(1.9pt);
  % Intersection line x=0, y=1
  \draw[red!62!black, dashed, thick] (1.30,-1.25) -- (1.90,1.35);
  \node[right, font=\small, text=red!62!black] at (2.58,0.78) {$V(y-1)\colon y=1$};
  \node[right, font=\scriptsize, text=red!62!black] at (2.50,0.28) {$z(y-1) \equiv 0$};
  \node[right, font=\scriptsize, text=red!62!black] at (2.42,-0.22) {$\text{(dimension remains $2$)}$};
\end{tikzpicture}
```
