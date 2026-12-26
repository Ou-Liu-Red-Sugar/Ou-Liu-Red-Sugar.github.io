+++
order = 31
catalog_order = 99
related = ["projective-scheme", "homogeneous-localization", "eventually-surjective", "saturation", "projective-space"]
glossary = ["I:irrelevant ideal"]
tags = ["GWRG", "GA4H", "G4NW"]

[[references]]
author = "The Stacks Project Authors"
title = "Functoriality of Proj"
url = "https://stacks.math.columbia.edu/tag/01MX"
lang = "en"
locators = [{ locator = "§27.11 (Tag 01MX)" }]
+++

# 无关理想

为什么 $[0:0:0]$ 不能表示射影平面上的点？在域上，三个齐次坐标必须张成一条线，因而不能同时为零。在交换环 $R$ 上，相应的要求是给出一条商线 $R^3\twoheadrightarrow L$，其中 $L$ 是[[line-over-a-ring|环上的线]]。

当 $L$ 已平凡化时，记三个基向量的像为 $a,b,c\in R$。满射的条件就是 $(a,b,c)=R$。例如在 $\mathbb Z$ 上，$(2,3,0)$ 满足这个条件，因为 $3-2=1$。而 $(2,4,0)$ 模 $2$ 后三个坐标都为零。

将 $a,b,c$ 代入 $R[X,Y,Z]$ 中的 $X,Y,Z$，理想 $(X,Y,Z)$ 的像就生成了 $(a,b,c)$。这个多项式环里的 $(X,Y,Z)$ 由全体正次数齐次元生成，称为**无关理想**。

## 定义

设 $A=\bigoplus_{n\ge0}A_n$ 为 $\mathbb N$-[[graded-ring|分次交换环]]。$A$ 的**无关理想**是正次分量的直和
$$
A_+=\bigoplus_{n>0} A_n.
$$
它是理想，因为 $m\ge0$、$n>0$ 时有 $A_m A_n\subseteq A_{m+n}\subseteq A_+$。

## 例子

**射影平面.** 设 $k$ 是域，$A=k[X,Y,Z]$，三个变元的次数都是 $1$。$A_+$ 的零点就是仿射三维空间的原点。去掉原点后，可以把剩下的点投影到[[projective-space|射影平面]]。

![去掉锥顶后，沿同一条直线的非零向量映到同一个射影点。](#fig-1)
*在通常分次的多项式环中，$A_+$ 定义零截面。去掉零截面后，$\pi$ 把相差一个非零倍数的几何点映到同一个射影点。*

例如齐次素理想 $(X,Y)$ 不含 $Z$，因而对应的点在 $D_+(Z)$ 中。这张卡上的坐标 $X/Z,Y/Z$ 都在该点取值为零，所以它就是 $[0:0:1]$。

**整数环上的零截面.** 投影到零次分量给出 $A/A_+\cong A_0$。因此对任意这样的分次环，$A_+$ 在仿射锥 $\operatorname{Spec} A$ 中定义了零截面 $\operatorname{Spec} A_0$。这条零截面未必只有一点。

对按通常次数分次的 $\mathbb Z[x,y]$，商环 $\mathbb Z[x,y]/(x,y)\simeq\mathbb Z$ 是整环，所以 $(x,y)$ 是素理想。零截面上除了泛点 $(x,y)$，还有每个素数 $p$ 对应的闭点 $(p,x,y)$。它们都不属于 $\operatorname{Proj}\mathbb Z[x,y]$。

**一次分量为零.** 在前两例中，一次元已生成无关理想。现在给 $B=k[t]$ 赋予分次 $\deg t=2$。虽然 $B_1=0$，但 $B_+=(t)$。$k[t,t^{-1}]$ 的零次部分是 $k$，所以
$$
\operatorname{Proj} B=D_+(t)\simeq\operatorname{Spec} k.
$$

## 性质

**标准开覆盖.** $\operatorname{Proj} A$ 的底空间由不包含 $A_+$ 的[[prime-ideal|齐次素理想]]组成。每个这样的素理想都不含某个正次数齐次元 $f$。因此由[[homogeneous-localization|齐次局部化]]给出的标准开集覆盖整个齐次谱。
$$
\operatorname{Proj} A=\bigcup_{d>0,\,f\in A_d}D_+(f),\qquad D_+(f)=\operatorname{Spec} A_{(f)}.
$$
当且仅当 $f$ 幂零时，$A_f$ 中的 $1$ 才为零，因而 $A_{(f)}$ 为零环。故 $\operatorname{Proj} A$ 为空当且仅当 $A_+$ 中的元素都幂零。这里用到了有限个幂零元的和仍然幂零。

**饱和与高次分量.** 假设 $A$ 是 Noether 环，且 $A$ 作为 $A_0$-代数由 $A_1$ 生成。对齐次理想 $I,J$，下列条件等价。

1. $I,J$ 在 $\operatorname{Proj} A$ 上定义同一个闭子概形。
2. 两者的[[saturation|饱和化]]相等，即 $I^{\mathrm{sat}}=J^{\mathrm{sat}}$。
3. 对充分大的 $n$，有 $I_n=J_n$。

这里，$a\in I^{\mathrm{sat}}$ 意味着对每个 $f\in A_+$，都有某个正整数 $m$ 使 $f^m a\in I$，其中 $m$ 可以随 $f$ 而变。取有限多个一次元 $f_i$ 生成 $A_+$，就能把这些指数合成一个。为此，给定 $a\in A_n$，先看它在各张卡上的限制。
$$
a/f_i^n\in I_{(f_i)}
\quad\Longleftrightarrow\quad
\exists r_i\ge1,\ f_i^{r_i}a\in I.
$$
若各张卡上都成立，取 $r>\sum_i r_i$，则 $A_+^r a\subseteq I$。反过来，若 $a\in I^{\mathrm{sat}}$，按定义每个 $f_i$ 都有某个幂把 $a$ 乘入 $I$。于是各张卡上的理想恰好决定饱和化，且饱和化不改变这些理想。这就证明了前两项等价。

若饱和化相等，对 $I$ 的有限个齐次生成元分别应用上面的论证，取共同的指数 $r$ 就有 $A_+^r I\subseteq J$。由于 $A$ 由一次元生成，一旦 $n$ 不小于 $r$ 加上这些生成元的最高次数，就有 $I_n\subseteq J_n$。交换 $I,J$ 即得第三项。反过来，若高次分量相等，将分式的分子、分母同乘 $f_i$ 的充分高次幂，便知每张卡上的理想相等。

**分次的影响.** 取 $A=k[t,e]/(e^2)$，其中 $\deg t=2$，$\deg e=1$。在 $A$ 和 $A/(e)$ 上，乘以 $t$ 都是单射，所以 $(0)$ 与 $(e)$ 都已饱和。可是 $D_+(t)$ 覆盖了整个齐次谱，而含 $e$ 的非零齐次项次数为奇数，除以 $t$ 的任何幂都得不到零次项。因此 $A$ 和 $A/(e)$ 在这张坐标卡上的零次环都是 $k$，两个理想定义的闭子概形相同。

**无穷多个生成元.** 在 $A=k[x_1,x_2,\ldots]$ 中取 $\deg x_i=i$。$A_+$ 和 $A_+^2$ 的饱和理想都是 $A$，但任意次数 $i\ge1$ 都有 $x_i\notin A_+^2$。

若改取 $\deg x_i=1$，令 $I=(x_1,x_2^2,x_3^3,\ldots)$，则每个 $f\in A_+$ 在 $A/I$ 中都幂零，因为 $f$ 只涉及有限多个变量。因此 $I^{\mathrm{sat}}=A$，$\operatorname{Proj}(A/I)$ 为空。可是 $\bigcup_{r\ge1}(I:A_+^r)=I$。事实上，给定 $a\notin I$ 和 $r\ge1$，选一个未在 $a$ 中出现的变量 $x_i$，使 $i>r$，就有 $x_i^r a\notin I$。

## 关联

**分次同态诱导的态射.** 若 $\varphi\colon A\to B$ 保次数，齐次素理想 $\mathfrak q$ 的原像仍是齐次素理想。要让它给出 $\operatorname{Proj} A$ 的点，还须 $\varphi(A_+)B\not\subseteq\mathfrak q$。因此取原像的映射定义在开集
$$
G(\varphi)=\operatorname{Proj}B\setminus V_+(\varphi(A_+)B).
$$
在 $D_+(\varphi(f))$ 上，对应的环同态是 $A_{(f)}\to B_{(\varphi(f))}$，这些同态在交叠处相容。

![左上角的开集映到 Proj A，幂次满射时开集是整个 Proj B。](#fig-2)
*当开浸入 $j$ 是同构时，沿 $j^{-1}$ 便得到虚线所示的态射。*

若 $\varphi$ 是[[eventually-surjective|幂次满射]]，在定义中取测试环 $B_0$，便知每个正次数齐次元 $b\in B$ 的某个正次幂属于 $\varphi(A_+)B$。这时 $G(\varphi)=\operatorname{Proj} B$。若 $\varphi$ 本身满射，各张卡上的环同态也满射，所得态射就是闭浸入。

**[[punctured-affine-space|挖点仿射空间]].** 给 $A=k[x_0,\ldots,x_n]$ 赋予通常的分次。在每个坐标开集 $D_+(x_i)$ 上，令 $x_i=1$ 就为每个点选出了唯一满足这个条件的代表。其余代表恰好相差一个单位，所以这是一个 $\mathbb G_m$-主丛。
$$
\mathbb A_k^{n+1}\setminus\{0\}\longrightarrow\mathbb P_k^n.
$$
以 $(1,\ldots,1)$ 为基点，在带基点的母题同伦范畴中有
$$
\mathbb A_k^{n+1}\setminus\{0\}\simeq S^{2n+1,n+1}.
$$

回到 $\deg t=2$ 的例子。在挖点仿射直线上，$\lambda$ 把坐标 $t$ 乘以 $\lambda^2$。每个几何点的稳定子群概形都是 $\mu_2$。在特征 $2$ 下，方程 $\lambda^2=1$ 变成 $(\lambda-1)^2=0$。稳定子是商叠对角态射的纤维。在这里它有非零切向量，因而对角态射不满足非分歧条件，商叠也就不是 Deligne–Mumford 叠。

# irrelevant ideal

Why does $[0:0:0]$ fail to give a point of the projective plane? Over a field the three homogeneous coordinates have to span a line, so they cannot all vanish. Over a commutative ring $R$ we ask for a quotient $R^3\twoheadrightarrow L$ with $L$ a [[line-over-a-ring|line over $R$]].

After trivializing $L$, write $a,b,c\in R$ for the images of the basis vectors. Surjectivity amounts to $(a,b,c)=R$. Over $\mathbb Z$ the triple $(2,3,0)$ works since $3-2=1$, whereas all three entries of $(2,4,0)$ vanish modulo $2$.

Evaluating $X,Y,Z$ at $a,b,c$ sends the ideal $(X,Y,Z)$ of $R[X,Y,Z]$ to $(a,b,c)$. The ideal $(X,Y,Z)$ is generated by all homogeneous polynomials of positive degree. It is called the **irrelevant ideal**.

## Definition

Let $A=\bigoplus_{n\ge0} A_n$ be a commutative [[graded-ring|graded ring]] concentrated in nonnegative degrees. Its **irrelevant ideal** is the direct sum of the positive-degree components
$$
A_+=\bigoplus_{n>0} A_n.
$$
This is an ideal since $A_m A_n\subseteq A_{m+n}\subseteq A_+$ for $m\ge0$ and $n>0$.

## Examples

**The projective plane.** Let $A=k[X,Y,Z]$ over a field $k$ with all three variables of degree one. The ideal $A_+$ cuts out the origin in affine three-space. Removing the origin makes the projection to the [[projective-space|projective plane]] well defined.

![Nonzero vectors on a line through the origin project to the same point.](#fig-1)
*For a polynomial ring with its usual grading, $A_+$ defines the zero section. After removing that section, $\pi$ sends nonzero scalar multiples of a geometric point to the same projective point.*

For instance, the homogeneous prime $(X,Y)$ omits $Z$, so it gives a point of $D_+(Z)$. The coordinates $X/Z,Y/Z$ on this chart both vanish there, giving $[0:0:1]$.

**The zero section over the integers.** Projection to degree zero induces $A/A_+\cong A_0$. For any such graded ring, $A_+$ thus cuts out the zero section $\operatorname{Spec} A_0$ in the affine cone $\operatorname{Spec} A$. This section can have more than one point.

In $\mathbb Z[x,y]$ with the usual grading, the ideal $(x,y)$ is prime since the quotient is the domain $\mathbb Z$. The zero section consists of its generic point $(x,y)$ and one closed point $(p,x,y)$ for each prime number $p$. None of these belongs to $\operatorname{Proj}\mathbb Z[x,y]$.

**Vanishing degree one.** In the first two examples, the elements of degree one generate the irrelevant ideal. Now grade $B=k[t]$ by $\deg t=2$. Although $B_1=0$, we have $B_+=(t)$. The degree-zero part of $k[t,t^{-1}]$ is $k$, so
$$
\operatorname{Proj} B=D_+(t)\simeq\operatorname{Spec} k.
$$

## Properties

**Standard open cover.** The points of $\operatorname{Proj} A$ are the [[prime-ideal|homogeneous prime ideals]] that do not contain $A_+$. Each omits some homogeneous element $f$ of positive degree, so the standard opens defined by [[homogeneous-localization|homogeneous localization]] cover the homogeneous spectrum.
$$
\operatorname{Proj} A=\bigcup_{d>0,\,f\in A_d}D_+(f),\qquad D_+(f)=\operatorname{Spec} A_{(f)}.
$$
The element $1$ vanishes in $A_f$, and hence also in $A_{(f)}$, exactly when $f$ is nilpotent. Thus $\operatorname{Proj} A$ is empty if and only if every element of $A_+$ is nilpotent, since a finite sum of nilpotents is nilpotent.

**Saturation and high degrees.** Suppose $A$ is Noetherian and generated by $A_1$ over $A_0$. For homogeneous ideals $I,J$ the following conditions are equivalent.

1. $I,J$ define the same closed subscheme of $\operatorname{Proj} A$.
2. Their [[saturation|saturations]] agree, that is, $I^{\mathrm{sat}}=J^{\mathrm{sat}}$.
3. We have $I_n=J_n$ for all sufficiently large $n$.

Here $a\in I^{\mathrm{sat}}$ means that for each $f\in A_+$ there is some $m\ge1$ with $f^m a\in I$. The exponent may depend on $f$. We can combine the exponents using a finite generating set. Choose finitely many degree-one generators $f_i$ of $A_+$. For $a\in A_n$ the membership test on each chart is
$$
a/f_i^n\in I_{(f_i)}
\quad\Longleftrightarrow\quad
\exists r_i\ge1,\ f_i^{r_i}a\in I.
$$
If this holds on every chart, then $A_+^r a\subseteq I$ for $r>\sum_i r_i$. Conversely, if $a\in I^{\mathrm{sat}}$, by definition a power of each $f_i$ sends $a$ into $I$. Thus the ideals on the charts determine the saturation, and saturation leaves these ideals unchanged. This proves the equivalence of the first two conditions.

If the saturations agree, apply the argument to a finite set of homogeneous generators of $I$ to get a common exponent $r$ with $A_+^r I\subseteq J$. Since $A$ is generated in degree one, we have $I_n\subseteq J_n$ once $n$ exceeds every generator degree by at least $r$. Interchanging $I$ and $J$ gives the third condition. Conversely, if the high-degree components agree, multiply the numerator and denominator of each fraction by a sufficiently high power of $f_i$ to see that the ideals on each chart agree.

**The grading matters.** Take $A=k[t,e]/(e^2)$ with $\deg t=2$ and $\deg e=1$. Multiplication by $t$ is injective on both $A$ and $A/(e)$, so $(0)$ and $(e)$ are saturated. Yet $D_+(t)$ covers the whole homogeneous spectrum, and each nonzero homogeneous term involving $e$ has odd degree. Dividing it by a power of $t$ can never give degree zero. The degree-zero rings on this chart are both $k$, so the ideals define the same closed subscheme.

**Infinitely many generators.** In $A=k[x_1,x_2,\ldots]$ graded by $\deg x_i=i$, both $A_+$ and $A_+^2$ have saturation $A$, but $x_i\notin A_+^2$ in every degree $i\ge1$.

Now set $\deg x_i=1$ and take $I=(x_1,x_2^2,x_3^3,\ldots)$. Every $f\in A_+$ involves only finitely many variables and is nilpotent modulo $I$. Thus $I^{\mathrm{sat}}=A$ and $\operatorname{Proj}(A/I)$ is empty, yet $\bigcup_{r\ge1}(I:A_+^r)=I$. Indeed, for $a\notin I$ and $r\ge1$, choose $i>r$ such that $x_i$ does not occur in $a$. Then $x_i^r a\notin I$.

## Connections

**Morphisms induced by graded maps.** Under a degree-preserving map $\varphi\colon A\to B$, the contraction of a homogeneous prime $\mathfrak q$ is again a homogeneous prime. To give a point of $\operatorname{Proj} A$ it must omit some element of $A_+$, so contraction defines a map on the open
$$
G(\varphi)=\operatorname{Proj}B\setminus V_+(\varphi(A_+)B).
$$
On $D_+(\varphi(f))$ the corresponding ring map is $A_{(f)}\to B_{(\varphi(f))}$. These maps agree on overlaps.

![The top left open maps to Proj A. For an eventually surjective map this open is all of Proj B.](#fig-2)
*When the open immersion $j$ is an isomorphism, precomposition with $j^{-1}$ gives the dashed arrow.*

If $\varphi$ is [[eventually-surjective|eventually surjective]], taking $B_0$ as test ring shows that some positive power of each homogeneous $b\in B$ of positive degree lies in $\varphi(A_+)B$. Thus $G(\varphi)=\operatorname{Proj} B$. If $\varphi$ is surjective, the ring maps on the charts are surjective as well, giving a closed immersion.

**[[punctured-affine-space|Punctured affine space]].** Give $A=k[x_0,\ldots,x_n]$ its usual grading. On each coordinate open $D_+(x_i)$ the projection admits a section given by $x_i=1$. The other representatives differ by a unit, so the projection is a $\mathbb G_m$-torsor.
$$
\mathbb A_k^{n+1}\setminus\{0\}\longrightarrow\mathbb P_k^n.
$$
With base point $(1,\ldots,1)$, the pointed motivic homotopy type is
$$
\mathbb A_k^{n+1}\setminus\{0\}\simeq S^{2n+1,n+1}.
$$

With $\deg t=2$ as above, the action on the punctured affine line scales $t$ by $\lambda^2$. Every geometric point has stabilizer group scheme $\mu_2$. In characteristic $2$ the equation $\lambda^2=1$ becomes $(\lambda-1)^2=0$. The stabilizer is a fiber of the diagonal of the quotient stack. Here it has a nonzero tangent vector, so the diagonal fails to be unramified and the stack is not Deligne–Mumford.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[scale=0.98, >=Latex]
  % Left: Punctured affine cone Spec A \setminus V(A_+)
  \fill[teal!8] (-1.55,1.85) -- (0,0) -- (1.55,1.85) -- cycle;
  \fill[teal!8] (0,1.85) ellipse (1.55 and 0.34);
  \draw[teal!65!black, thick] (-1.55,1.85) -- (0,0);
  \draw[teal!65!black, thick] (1.55,1.85) -- (0,0);
  \draw[teal!65!black, thick] (0,1.85) ellipse (1.55 and 0.34);
  % G_m-scaling rays
  \draw[->, teal!65!black, dashed, line width=0.75pt] (0,0) -- (-0.88,1.62);
  \draw[->, teal!65!black, dashed, line width=0.75pt] (0,0) -- (-0.18,1.54);
  \draw[->, teal!65!black, dashed, line width=0.75pt] (0,0) -- (0.68,1.58);
  \node[above, font=\small, text=teal!65!black] at (0,2.24) {$\operatorname{Spec} A \setminus V(A_+)$};
  % Excised zero-section vertex V(A_+)
  \draw[red!62!black, very thick] (-0.52,0) -- (-0.11,0);
  \draw[red!62!black, very thick] (0.11,0) -- (0.52,0);
  \draw[red!62!black, very thick, fill=white] (0,0) circle (2.8pt);
  \node[below, font=\small, text=red!62!black] at (0,-0.10) {$V(A_+) \simeq \operatorname{Spec} A_0\ \text{（切除零截面）}$};
  % Quotient arrow
  \draw[->, thick, teal!65!black] (1.92,1.02) -- node[above, font=\small] {$\pi$} (3.18,1.02);
  % Right: Projective scheme Proj A
  \fill[teal!8] (4.55,1.02) ellipse (1.05 and 0.56);
  \draw[teal!65!black, very thick] (4.55,1.02) ellipse (1.05 and 0.56);
  \fill[teal!65!black] (4.10,1.14) circle (2.1pt);
  \fill[teal!65!black] (4.72,0.88) circle (2.1pt);
  \node[right, font=\scriptsize, text=teal!65!black] at (4.76,0.88) {$\mathfrak{p}$};
  \node[below, font=\small] at (4.55,0.38) {$\operatorname{Proj} A\ \ (A_+ \not\subseteq \mathfrak{p})$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[scale=0.98, >=Latex]
  % Left: Punctured affine cone Spec A \setminus V(A_+)
  \fill[teal!8] (-1.55,1.85) -- (0,0) -- (1.55,1.85) -- cycle;
  \fill[teal!8] (0,1.85) ellipse (1.55 and 0.34);
  \draw[teal!65!black, thick] (-1.55,1.85) -- (0,0);
  \draw[teal!65!black, thick] (1.55,1.85) -- (0,0);
  \draw[teal!65!black, thick] (0,1.85) ellipse (1.55 and 0.34);
  % G_m-scaling rays
  \draw[->, teal!65!black, dashed, line width=0.75pt] (0,0) -- (-0.88,1.62);
  \draw[->, teal!65!black, dashed, line width=0.75pt] (0,0) -- (-0.18,1.54);
  \draw[->, teal!65!black, dashed, line width=0.75pt] (0,0) -- (0.68,1.58);
  \node[above, font=\small, text=teal!65!black] at (0,2.24) {$\operatorname{Spec} A \setminus V(A_+)$};
  % Excised zero-section vertex V(A_+)
  \draw[red!62!black, very thick] (-0.52,0) -- (-0.11,0);
  \draw[red!62!black, very thick] (0.11,0) -- (0.52,0);
  \draw[red!62!black, very thick, fill=white] (0,0) circle (2.8pt);
  \node[below, font=\small, text=red!62!black] at (0,-0.10) {$V(A_+) \simeq \operatorname{Spec} A_0\ \text{(excised zero section)}$};
  % Quotient arrow
  \draw[->, thick, teal!65!black] (1.92,1.02) -- node[above, font=\small] {$\pi$} (3.18,1.02);
  % Right: Projective scheme Proj A
  \fill[teal!8] (4.55,1.02) ellipse (1.05 and 0.56);
  \draw[teal!65!black, very thick] (4.55,1.02) ellipse (1.05 and 0.56);
  \fill[teal!65!black] (4.10,1.14) circle (2.1pt);
  \fill[teal!65!black] (4.72,0.88) circle (2.1pt);
  \node[right, font=\scriptsize, text=teal!65!black] at (4.76,0.88) {$\mathfrak{p}$};
  \node[below, font=\small] at (4.55,0.38) {$\operatorname{Proj} A\ \ (A_+ \not\subseteq \mathfrak{p})$};
\end{tikzpicture}
```


```tikz fig-2
\begin{tikzcd}[column sep=3.2em]
G(\varphi)\arrow[r,hook,"j"] \arrow[dr,"r_{\varphi}"']&\operatorname{Proj}B\arrow[d,dashed,"\operatorname{Proj}(\varphi)",teal!65!black]\\
&\operatorname{Proj}A
\end{tikzcd}
```
