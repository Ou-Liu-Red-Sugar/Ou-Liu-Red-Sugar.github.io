+++
order = 22
catalog_order = 60
related = ["homogeneous-localization", "irrelevant-ideal", "projective-scheme", "relative-proj", "base-change-schemes"]
glossary = ["I:eventually surjective"]

[[references]]
author = "The Stacks Project Authors"
title = "Functoriality of Proj"
url = "https://stacks.math.columbia.edu/tag/01MX"
lang = "en"
locators = [{ locator = "§27.11 (Tag 01MX)" }]
+++

# 幂次满射

令 $u$ 的次数为 $2$，$t$ 的次数为 $1$，使同态
$$
k[u]\longrightarrow k[t],\qquad u\longmapsto t^2
$$
保持次数。$t$ 没有原像，$t^2$ 却有。更一般地，每个齐次元平方后都有原像，尽管这个同态在每个奇数次分量上都不满。

把系数从域 $k$ 扩张到任意 $k$-代数后，还能这样取幂吗？这正是**幂次满射**的要求。不同的齐次元可以取不同的幂。

## 定义

设 $\varphi\colon A\to B$ 是 $\mathbb N$-分次交换环之间的保次数同态。对 $B_0$-代数 $R$，经由 $\varphi_0\colon A_0\to B_0$ 把 $R$ 看成 $A_0$-代数。记
$$
A_{R,d}=A_d\otimes_{A_0}R,\qquad B_{R,d}=B_d\otimes_{B_0}R,
$$
并记 $\varphi_{R,d}\colon A_{R,d}\to B_{R,d}$ 为 $a\otimes r\mapsto\varphi(a)\otimes r$。

若对每个 $B_0$-代数 $R$、每个 $d\ge1$ 及每个 $b\in B_{R,d}$，都存在 $n\ge1$ 使得
$$
b^n\in\operatorname{im}(\varphi_{R,nd}),
$$
就称 $\varphi$ 为**幂次满射**。

## 例子

**平方就够了.** 在开头的例子里，$A=k[u]$，$B=k[t]$。对任意 $k$-代数 $R$，$B_{R,d}$ 的元素都形如 $b=t^d\otimes r$。由于
$$
b^2=t^{2d}\otimes r^2=\varphi_{R,2d}(u^d\otimes r^2),
$$
这个同态是幂次满射。它诱导的映射 $\operatorname{Proj}k[t]\to\operatorname{Proj}k[u]$ 是同构，两边都同构于 $\operatorname{Spec}k$。

**零次系数的作用.** 对包含映射 $\mathbb R[x,y]\hookrightarrow\mathbb C[x,y]$，取 $\deg x=\deg y=1$。$(x+iy)^n$ 中 $x^{n-1}y$ 的系数为 $ni$，所以没有一个正次幂属于实多项式环。可是定义要求从下式左边取原像。
$$
\mathbb R[x,y]\otimes_{\mathbb R}\mathbb C
\xrightarrow{\sim}\mathbb C[x,y],\qquad
x\otimes1+y\otimes i\longmapsto x+iy.
$$
再对任意 $\mathbb C$-代数作基变换，仍是同构，故总可取 $n=1$。即使如此，诱导的 $\mathbb P^1_{\mathbb C}\to\mathbb P^1_{\mathbb R}$ 也不是闭浸入。两个不同的闭点 $[1:i]$ 与 $[1:-i]$ 都映到齐次素理想 $(x^2+y^2)$ 对应的闭点。

**只保留一个坐标.** 对于 $\iota\colon k[x]\hookrightarrow k[x,y]$，$y$ 的任何正次幂都没有原像。这次若用 $\iota$ 把 $[x:y]$ 的坐标限制到 $k[x]$，就只剩下 $x$。在 $[0:1]$ 处，无论取多少次幂，剩下的坐标都是零，无法生成一条线。

![只有在 x 不为零的开集上，保留 x 才能给出射影坐标。](#fig-1)
*在 $[0:1]$ 处，齐次素理想 $(x)$ 的原像就是 $k[x]$ 的无关理想。*

失效的是这个坐标构造。所得的态射仍能延拓，因为 $\operatorname{Proj}k[x]\cong\operatorname{Spec}k$，整条射影直线都有到它的结构态射。

## 性质

**基变换与复合.** 若 $A\otimes_{A_0}B_0\to B$ 满射，张量积的右正合性保证对任意 $R$ 都可取 $n=1$。一般地，对零次环作基变换后，幂次满射仍是幂次满射，因为新的测试代数也都是 $B_0$-代数。

这个条件也对复合封闭。设 $\varphi\colon A\to B$ 和 $\psi\colon B\to C$ 都是幂次满射。取 $C_0$-代数 $R$ 和 $c\in C_{R,d}$，$d>0$。先取 $m\ge1$ 使 $c^m=\psi_{R,md}(b)$。这里的 $b$ 可能是若干纯张量之和。正因为定义允许任意 $B_0$-代数 $R$，我们仍能取 $n\ge1$ 和 $a\in A_{R,mnd}$ 使 $b^n=\varphi_{R,mnd}(a)$。于是
$$
c^{mn}=\psi_{R,mnd}(b^n)=(\psi\circ\varphi)_{R,mnd}(a).
$$

**射影点的像.** 设 $\varphi$ 是幂次满射。取 $\operatorname{Proj}B$ 的一个 $R$-点，其零次部分给出 $B_0\to R$。选取代表这个点的次数 $d>0$，记 $B^{(d)}=\bigoplus_{j\ge0}B_{jd}$，其中 $B_d$ 视为一次部分。这个代表由一条 [[line-over-a-ring|$R$-线]] $L$ 和分次代数同态
$$
q\colon B^{(d)}\otimes_{B_0}R\longrightarrow\operatorname{Sym}_R(L)
$$
给出，要求一次分量 $B_{R,d}\to L$ 满射。若直接与 $\varphi$ 复合，一次分量未必仍满。开头的 $k[u]\to k[t]$ 在 $d=1$ 时就是这样。

选有限多个 $b_i\in B_{R,d}$ 使 $q(b_i)$ 生成 $L$。对每个 $b_i$ 选取满足定义的指数，再取这些指数的公倍数 $n$。这样，每个 $b_i^n$ 在 $A_{R,nd}=A_{nd}\otimes_{A_0}R$ 中都有原像。因此只需把代表换到次数 $nd$，再作复合
$$
A^{(nd)}\otimes_{A_0}R\longrightarrow B^{(nd)}\otimes_{B_0}R
\xrightarrow{q^{(n)}}\operatorname{Sym}_R(L^{\otimes n}).
$$
局部选基后，生成 $L$ 意味着在每个点附近总有一个 $q(b_i)$ 是基。它的 $n$ 次幂仍是 $L^{\otimes n}$ 的基。因此复合的一次分量满射，给出 $\operatorname{Proj}A$ 的一个 $R$-点。把不同的代表都换到适当的公倍数次数后，所得商线可由保持商映射的同构认同。

对环同态 $R\to S$，把 $q$ 和 $L$ 一起作基变换，原来的 $n$ 仍然可用。

![两行分别在 R 和 S 上取射影点的像，纵箭头由基变换给出。](#fig-2)
*两条路径给出的商线由 $(L^{\otimes n})\otimes_R S\simeq(L\otimes_R S)^{\otimes n}$ 自然认同，且此同构保持商映射。*

## 关联

**标准开集上的构造.** 对任意保次数同态 $\varphi$，齐次素理想 $\mathfrak q$ 的原像给出 $\operatorname{Proj}A$ 的点，当且仅当它不包含[[irrelevant-ideal|无关理想]] $A_+$。所以取原像的构造定义在开集
$$
G(\varphi)=\operatorname{Proj}B\setminus V_+(\varphi(A_+)B).
$$
在 $A$ 的每个正次齐次元 $a$ 对应的开集上，由[[homogeneous-localization|齐次局部化]]得到 $A_{(a)}\to B_{(\varphi(a))}$。这些映射在交上相容，取谱后粘合得到下图的底边。

![局部化的环映射反向给出标准开集间的态射，两侧为开浸入。](#fig-3)
*左上角正是右侧标准开集的原像。*

**处处有定义的判据.** 由开集的描述，
$$
G(\varphi)=\operatorname{Proj}B\quad\Longleftrightarrow\quad
B_+\subseteq\sqrt{\varphi(A_+)B}.
$$
若 $\varphi$ 是幂次满射，取 $R=B_0$，每个正次齐次元 $b$ 都有某个幂是 $\varphi(A_+)$ 中元素的 $B_0$-线性组合，因而满足此判据。反过来，此判据并不保证幂次满射。例如，在特征零的域 $k$ 上考虑
$$
k[x^2,y^2]\hookrightarrow k[x,y],\qquad \deg x=\deg y=1.
$$
$(x^2,y^2)$ 的根是 $(x,y)$，但每个 $(x+y)^n$ 都含有非零项 $nx^{n-1}y$，所以 $x+y$ 没有正次幂落在左边的子环中。

**[[relative-proj|相对 Proj]].** 设 $\mathcal A\to\mathcal B$ 是概形 $X$ 上拟凝聚分次代数之间的映射。若在每个测试点上求值都得到幂次满射，商线构造与基变换的相容性就给出态射
$$
\operatorname{Proj}_X\mathcal B\longrightarrow\operatorname{Proj}_X\mathcal A.
$$

# eventually surjective

Give $u$ degree $2$ and $t$ degree $1$ so that the map
$$
k[u]\longrightarrow k[t],\qquad u\longmapsto t^2
$$
preserves degrees. The element $t$ has no preimage, but $t^2$ does. In fact the square of every homogeneous element has a preimage, even though the map misses every nonzero element of odd degree.

Can we still find such powers after extending scalars from the field $k$ to any $k$-algebra? The term **eventually surjective** incorporates this requirement. The power may depend on the homogeneous element.

## Definition

Let $\varphi\colon A\to B$ be a degree-preserving homomorphism of $\mathbb N$-graded commutative rings. Regard each $B_0$-algebra $R$ as an $A_0$-algebra via $\varphi_0\colon A_0\to B_0$. Write
$$
A_{R,d}=A_d\otimes_{A_0}R,\qquad B_{R,d}=B_d\otimes_{B_0}R,
$$
and let $\varphi_{R,d}\colon A_{R,d}\to B_{R,d}$ send $a\otimes r$ to $\varphi(a)\otimes r$.

We call $\varphi$ **eventually surjective** if for every $B_0$-algebra $R$, every $d\ge1$ and every $b\in B_{R,d}$ there is an $n\ge1$ such that
$$
b^n\in\operatorname{im}(\varphi_{R,nd}).
$$


## Examples

**Squaring suffices.** In the opening example take $A=k[u]$ and $B=k[t]$. For any $k$-algebra $R$, every element of $B_{R,d}$ has the form $b=t^d\otimes r$. Since
$$
b^2=t^{2d}\otimes r^2=\varphi_{R,2d}(u^d\otimes r^2),
$$
the map is eventually surjective. It induces an isomorphism $\operatorname{Proj}k[t]\to\operatorname{Proj}k[u]$, both schemes being isomorphic to $\operatorname{Spec}k$.

**Coefficients in degree zero.** Consider the inclusion $\mathbb R[x,y]\hookrightarrow\mathbb C[x,y]$ with both variables of degree one. The coefficient of $x^{n-1}y$ in $(x+iy)^n$ is $ni$, so no positive power belongs to the real polynomial ring. The definition, however, allows preimages on the left of
$$
\mathbb R[x,y]\otimes_{\mathbb R}\mathbb C
\xrightarrow{\sim}\mathbb C[x,y],\qquad
x\otimes1+y\otimes i\longmapsto x+iy.
$$
This remains an isomorphism after any further base change to a $\mathbb C$-algebra, so $n=1$ always works. Yet the induced map $\mathbb P^1_{\mathbb C}\to\mathbb P^1_{\mathbb R}$ is not a closed immersion. The distinct closed points $[1:i]$ and $[1:-i]$ both map to the closed point corresponding to the homogeneous prime $(x^2+y^2)$.

**Keeping just one coordinate.** For $\iota\colon k[x]\hookrightarrow k[x,y]$, no positive power of $y$ has a preimage. Restricting the coordinates of $[x:y]$ along $\iota$ leaves only $x$. At $[0:1]$ all positive powers of this coordinate vanish, so they cannot generate a line.

![Keeping x gives a projective coordinate only on the open where x does not vanish.](#fig-1)
*At $[0:1]$ the homogeneous prime $(x)$ contracts to the irrelevant ideal of $k[x]$.*

Only the coordinate construction fails here. The morphism itself extends since $\operatorname{Proj}k[x]\cong\operatorname{Spec}k$ and the whole projective line has a structure map to this point.

## Properties

**Base change and composition.** If $A\otimes_{A_0}B_0\to B$ is surjective, right exactness of tensor products gives $n=1$ for every $R$. More generally, eventual surjectivity survives base change in degree zero because each new test algebra is also a $B_0$-algebra.

The condition is also closed under composition. Suppose $\varphi\colon A\to B$ and $\psi\colon B\to C$ are eventually surjective. Take a $C_0$-algebra $R$ and $c\in C_{R,d}$ with $d>0$. Choose $m\ge1$ such that $c^m=\psi_{R,md}(b)$. This $b$ may be a sum of pure tensors. Since the definition allows any $B_0$-algebra $R$, we can still choose $n\ge1$ and $a\in A_{R,mnd}$ with $b^n=\varphi_{R,mnd}(a)$. Thus
$$
c^{mn}=\psi_{R,mnd}(b^n)=(\psi\circ\varphi)_{R,mnd}(a).
$$

**Images of projective points.** Suppose $\varphi$ is eventually surjective. An $R$-point of $\operatorname{Proj}B$ gives a map $B_0\to R$. Choose a representative in degree $d>0$ and write $B^{(d)}=\bigoplus_{j\ge0}B_{jd}$, placing $B_d$ in degree one. The representative consists of an [[line-over-a-ring|$R$-line]] $L$ and a graded algebra map
$$
q\colon B^{(d)}\otimes_{B_0}R\longrightarrow\operatorname{Sym}_R(L)
$$
whose degree-one part $B_{R,d}\to L$ is surjective. Precomposing with $\varphi$ may destroy this surjectivity, as happens for $k[u]\to k[t]$ when $d=1$.

Choose finitely many $b_i\in B_{R,d}$ whose images generate $L$. For each $b_i$ choose an exponent as in the definition. Taking a common multiple $n$ gives preimages of all $b_i^n$ in $A_{R,nd}=A_{nd}\otimes_{A_0}R$. Pass to degree $nd$ and form the composite
$$
A^{(nd)}\otimes_{A_0}R\longrightarrow B^{(nd)}\otimes_{B_0}R
\xrightarrow{q^{(n)}}\operatorname{Sym}_R(L^{\otimes n}).
$$
Locally near each point, one of the $q(b_i)$ is a basis of $L$. Its $n$th power is a basis of $L^{\otimes n}$. The composite is therefore surjective in degree one and defines an $R$-point of $\operatorname{Proj}A$. After passing to a suitable common multiple, the resulting representatives agree up to an isomorphism of lines compatible with the quotient maps.

For a ring map $R\to S$, the same $n$ works after base change of $q$ and $L$ to $S$.

![The rows take images of projective points over R and S. The vertical arrows change scalars.](#fig-2)
*The quotient maps agree under the natural isomorphism $(L^{\otimes n})\otimes_R S\simeq(L\otimes_R S)^{\otimes n}$.*

## Connections

**Construction on standard opens.** For any degree-preserving $\varphi$, the contraction of a homogeneous prime $\mathfrak q$ represents a point of $\operatorname{Proj}A$ exactly when it does not contain the [[irrelevant-ideal|irrelevant ideal]] $A_+$. Thus contraction is defined on the open
$$
G(\varphi)=\operatorname{Proj}B\setminus V_+(\varphi(A_+)B).
$$
For each homogeneous $a\in A$ of positive degree, [[homogeneous-localization|homogeneous localization]] gives $A_{(a)}\to B_{(\varphi(a))}$. These maps agree on overlaps, so their spectra glue to give the bottom arrow.

![The localized ring map induces a morphism of standard opens in the opposite direction. The vertical maps are open immersions.](#fig-3)
*The upper left is the inverse image of the standard open on the right.*

**Criterion for a global map.** The description of this open gives
$$
G(\varphi)=\operatorname{Proj}B\quad\Longleftrightarrow\quad
B_+\subseteq\sqrt{\varphi(A_+)B}.
$$
If $\varphi$ is eventually surjective, take $R=B_0$. Some power of each positive-degree homogeneous $b$ is a $B_0$-linear combination of elements of $\varphi(A_+)$, which proves the inclusion. The converse fails. For instance, over a field $k$ of characteristic zero consider
$$
k[x^2,y^2]\hookrightarrow k[x,y],\qquad \deg x=\deg y=1.
$$
The radical of $(x^2,y^2)$ is $(x,y)$, yet $(x+y)^n$ contains the nonzero term $nx^{n-1}y$ for every $n\ge1$. No positive power of $x+y$ lies in the subring.

**[[relative-proj|Relative Proj]].** Suppose a map $\mathcal A\to\mathcal B$ of quasi-coherent graded algebras on $X$ is eventually surjective at each test point. Since the quotient-line construction commutes with base change, we obtain a morphism
$$
\operatorname{Proj}_X\mathcal B\longrightarrow\operatorname{Proj}_X\mathcal A.
$$

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[>=Latex]
  \fill[teal!8,rounded corners=3pt] (-2.35,1.52) rectangle (1.30,2.10);
  \draw[teal!65!black,very thick] (-2.18,1.81)--(1.52,1.81);
  \node[teal!65!black] at (-.55,2.44) {$D_+(x)\subset\mathbb P^1_k$};
  \draw[red!65!black,very thick,fill=white] (1.68,1.81) circle (3.3pt);
  \node[red!65!black] at (1.68,2.44) {$[0:1]$};
  \foreach \x in {-1.9,-.72,.46}{\draw[->,teal!65!black,thick] (\x,1.44)--(-.72,0.13);}
  \fill[teal!65!black] (-.72,0) circle (2.6pt);
  \node[below] at (-.72,-.10) {$\operatorname{Proj} k[x]$};
  \draw[red!65!black,thick,dashed] (1.68,1.55)--(1.68,0.38);
  \node[red!65!black,fill=white] at (1.68,.87) {$\times$};
  \node[red!65!black] at (1.68,-.12) {$(x)=k[x]_+$};
\end{tikzpicture}
```


```tikz fig-2
\begin{tikzcd}[column sep=3.4em,row sep=2.1em]
(\operatorname{Proj}B)(R)\arrow[r,"{(\operatorname{Proj}\varphi)_R}"]\arrow[d] & (\operatorname{Proj}A)(R)\arrow[d]\\
(\operatorname{Proj}B)(S)\arrow[r,"{(\operatorname{Proj}\varphi)_S}"'] & (\operatorname{Proj}A)(S)
\end{tikzcd}
```

```tikz fig-3
\begin{tikzcd}[column sep=3.8em,row sep=2.2em]
D_+(\varphi(a))\arrow[r,"{\operatorname{Spec}\varphi_{(a)}}"]\arrow[d,hook]\arrow[dr,phantom,"\lrcorner",very near start] & D_+(a)\arrow[d,hook]\\
G(\varphi)\arrow[r] & \operatorname{Proj}A
\end{tikzcd}
```
