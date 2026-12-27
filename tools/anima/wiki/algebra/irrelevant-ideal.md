+++
order = 31
catalog_order = 99
related = ["projective-scheme", "homogeneous-localization", "eventually-surjective", "saturation", "projective-space"]
glossary = ["I:irrelevant ideal"]
tags = ["GT6S", "GWRG", "G4BP", "GA4H", "G4NW"]

[[references]]
author = "The Stacks Project Authors"
title = "Functoriality of Proj"
url = "https://stacks.math.columbia.edu/tag/01MX"
lang = "en"
locators = [{ locator = "Lemmas 27.11.1 and 27.11.3 (Tag 01MX)" }]
+++

# 无关理想

在域上，三个齐次坐标只要不同时为零，就能给出[[projective-space|射影平面]]上的点。换到整数环上，$(2,3,0)$ 可以作一个整点的齐次坐标，$(2,4,0)$ 却不行。这两组数差在哪里？

设 $R$ 是交换环。射影平面的 $R$-点由一条商线 $R^3\twoheadrightarrow L$ 给出，三个坐标是标准基向量在 $L$ 中的像。如果这条[[line-over-a-ring|环上的线]]有基，选定基后就能把坐标写成 $a,b,c\in R$。它们要生成整条线，也就是要满足 $(a,b,c)=R$。一般情形可以局部选基，逐片检验。

回到整数环上，$3-2=1$，所以 $(2,3,0)$ 生成单位理想。第二组数都是偶数，模 $2$ 后就同时变成了零。一般地，三个整数生成单位理想，当且仅当它们模任何素数都不同时为零。

把 $X,Y,Z$ 分别代成 $a,b,c$，多项式环 $R[X,Y,Z]$ 中的理想 $(X,Y,Z)$ 就映到 $(a,b,c)$。在通常的分次下，$(X,Y,Z)$ 恰由所有正次齐次多项式生成。这个理想叫作**无关理想**。

## 定义

设 $A$ 是交换环，带有[[graded-ring|非负分次]] $A=\bigoplus_{n\ge0}A_n$。称各正次分量的直和为 $A$ 的**无关理想**，记作
$$
A_+=\bigoplus_{n>0} A_n.
$$
正次齐次元乘以任意齐次元仍在 $A_+$ 中，因为 $m\ge0$、$n>0$ 时有 $m+n>0$。

## 例子

**射影平面.** 设 $k$ 是域，$A=k[X,Y,Z]$，三个变元的次数都是 $1$。$A_+=(X,Y,Z)$ 在仿射三维空间中只定义出原点。去掉原点，投影 $\pi$ 就处处有定义。

![去掉原点后，Z 轴上两个不同的几何点投影到射影平面上的同一点。](#fig-1)
*取 $\lambda\in\bar k^\times$ 且 $\lambda\ne 1$。向量 $v$ 和 $\lambda v$ 给出相同的射影点，$Z$ 轴上任意非零向量也都映到这一点。*

在坐标卡 $D_+(Z)$ 上，这个点的两个坐标 $X/Z,Y/Z$ 都是零。它对应的齐次素理想是 $(X,Y)$，正是 $Z$ 轴的理想。

**零截面.** 对于一般的非负分次环 $A$，投影到零次分量给出 $A/A_+\cong A_0$。因此，$A_+$ 在仿射锥 $\operatorname{Spec} A$ 中定义了零截面 $\operatorname{Spec} A_0$。这条零截面未必只有一点。

例如，给 $\mathbb Z[x,y]$ 配上通常的分次，模掉 $(x,y)$ 就得到 $\mathbb Z$。因而零截面上既有泛点 $(x,y)$，也有每个素数 $p$ 对应的闭点 $(p,x,y)$。这些素理想都包含整个无关理想，所以在取齐次谱时都要去掉。

**一次分量为零.** 前两例的无关理想都由一次元生成。现在取 $B=k[t]$，规定 $\deg t=2$。虽然 $B_1=0$，但 $B_+=(t)$。只要避开零截面，$t$ 就可逆。局部化后，$k[t,t^{-1}]$ 的零次部分是 $k$，所以
$$
\operatorname{Proj} B=D_+(t)\simeq\operatorname{Spec} k.
$$

## 性质

**标准开覆盖.** 齐次谱 $\operatorname{Proj} A$ 的点对应于满足 $A_+\not\subseteq\mathfrak p$ 的[[prime-ideal|齐次素理想]] $\mathfrak p$。对这样的 $\mathfrak p$，总能找到正次齐次元 $f\notin\mathfrak p$。所以由[[homogeneous-localization|齐次局部化]]得到的标准开集覆盖整个齐次谱。
$$
\begin{aligned}
D_+(f)&=\operatorname{Spec} A_{(f)},\\
\operatorname{Proj} A&=\bigcup_{d>0,\,f\in A_d}D_+(f).
\end{aligned}
$$
什么时候 $D_+(f)$ 为空？这等价于 $1=0$ 在 $A_{(f)}$ 中成立。由于 $1$ 的次数是零，只要在 $A_f$ 里检验这个等式，也就是看 $f$ 是否幂零。因此，$\operatorname{Proj} A$ 为空当且仅当 $A_+$ 的每个元素都幂零。最后一步用到了每个元素都只有有限个非零齐次分量，而有限个幂零元之和仍幂零。

**饱和化.** 设 $I\subseteq A$ 是齐次理想。对 $a\in A$，若每个 $f\in A_+$ 都有某个正次幂 $f^m$ 使 $f^m a\in I$，就称 $a$ 属于 $I$ 的[[saturation|饱和化]]。这里的指数可以随 $f$ 而变。换句话说，要在每个 $A_f$ 里检验 $a$ 是否落在 $IA_f$ 中。
$$
I^{\mathrm{sat}}
=\bigcap_{f\in A_+}\ker(A\longrightarrow A_f/IA_f).
$$
只用正次齐次元 $f$ 检验就够了。事实上，把任意 $f\in A_+$ 写成有限个齐次分量之和。若各分量都有一个幂把 $a$ 乘入 $I$，则把 $f$ 的充分高次幂展开后，每一项都含有其中一个这样的幂。

对齐次的 $f$，映射 $A\to A_f/IA_f$ 保持分次，故其核是齐次理想。只对这些 $f$ 取交便得到 $I^{\mathrm{sat}}$，所以它也是齐次理想。

**命题（饱和化与高次分量）.** 设 $A$ 是 [[noetherian|Noether 环]]，并且作为 $A_0$-代数由 $A_1$ 生成。对齐次理想 $I,J\subseteq A$，下列条件等价。

1. $I,J$ 在 $\operatorname{Proj} A$ 上定义同一个闭子概形。
2. $I^{\mathrm{sat}}=J^{\mathrm{sat}}$。
3. 对充分大的 $n$，有 $I_n=J_n$。

**证明.** 取有限多个一次元 $f_1,\ldots,f_s$ 生成 $A_+$。记 $I_{(f_i)}=(IA_{f_i})_0$。要在 $D_+(f_i)$ 上检验齐次方程 $a=0$ 是否由 $I$ 推出，先把 $a\in A_n$ 除以 $f_i^n$，使分式的次数为零。清去分母就得到
$$
\frac{a}{f_i^n}\in I_{(f_i)}
\Longleftrightarrow
\exists r_i\ge1,\ f_i^{r_i}a\in I.
$$
若每张卡上都成立，令 $r=1+\sum_i(r_i-1)$。任取 $r$ 个生成元相乘，必有某个 $f_i$ 至少出现 $r_i$ 次。因此 $A_+^r a\subseteq I$，从而 $a\in I^{\mathrm{sat}}$。反过来，若 $a\in I^{\mathrm{sat}}$，对每个 $f_i$ 用定义就得到上式右边的条件。

这说明各张卡上的理想决定了哪些齐次元属于 $I^{\mathrm{sat}}$，因而决定了这个齐次理想。反过来，若 $a/f_i^n$ 的分子属于 $I^{\mathrm{sat}}$，将分子、分母同乘 $f_i^{r_i}$ 就能使分子落入 $I$。所以
$$
(I^{\mathrm{sat}})_{(f_i)}=I_{(f_i)}.
$$
两个闭子概形相等，当且仅当它们在每张卡上的理想相等。这就证明了前两项等价。

再假设饱和化相等。取 $I$ 的一组有限齐次生成元 $a_j$，记其次数为 $d_j$。每个 $a_j$ 都属于 $J^{\mathrm{sat}}$。由刚才的论证，取各个指数的最大值 $r$，就有 $A_+^r a_j\subseteq J$ 对所有 $j$ 成立。若 $n$ 充分大，则每个 $n-d_j\ge r$。由于 $A$ 由一次元生成，$A_{n-d_j}\subseteq A_+^r$，所以
$$
I_n=\sum_j A_{n-d_j}a_j\subseteq J_n.
$$
交换 $I,J$ 得到反向包含。最后，若高次分量相等，只要将分式的分子、分母同乘 $f_i$ 的充分高次幂，就能使分子的次数足够大。此时它属于 $I$ 当且仅当它属于 $J$，故两理想在每张卡上都相等。这就证明了第三项也能推出第一项。

若 $A$ 不由一次元生成，就未必能把方程化成零次分式。若 $A_+$ 没有有限生成集，前面合并指数的做法也未必可行。

## 关联

**分次同态诱导的态射.** 设 $\varphi\colon A\to B$ 保持次数。给定 $\mathfrak q\in\operatorname{Proj}B$，原像 $\varphi^{-1}(\mathfrak q)$ 仍是齐次素理想，但可能包含整个 $A_+$。例如，对 $k[x]\hookrightarrow k[x,y]$，射影点 $[0:1]$ 对应的素理想 $(x)$ 的原像就是 $k[x]$ 的无关理想。只保留第一个坐标，留下的恰好是零。

所以，取原像在下列开集上给出到 $\operatorname{Proj} A$ 的态射。
$$
G(\varphi)=\operatorname{Proj}B\setminus V_+(\varphi(A_+)B).
$$
在 $D_+(\varphi(f))$ 上，态射 $r_\varphi$ 由环同态 $A_{(f)}\to B_{(\varphi(f))}$ 给出。这些同态在交叠处相容。

![左上角的开集映到 Proj A，幂次满射时开集是整个 Proj B。](#fig-2)
*当开浸入 $j$ 是同构时，沿 $j^{-1}$ 便得到虚线所示的态射。*

若 $\varphi$ 是[[eventually-surjective|幂次满射]]，在定义中取测试环 $B_0$，便知每个正次齐次元 $b\in B$ 的某个正次幂属于 $\varphi(A_+)B$。包含这个理想的素理想必然包含 $B_+$，因而不在 $\operatorname{Proj} B$ 中。于是 $G(\varphi)=\operatorname{Proj} B$。若 $\varphi$ 本身满射，各张卡上的环同态也满射，所得态射就是闭浸入。

**投影的纤维.** 设 $k$ 是域。给 $k[x_0,\ldots,x_n]$ 配上通常的分次，去掉零截面就得到从[[punctured-affine-space|挖点仿射空间]]出发的投影
$$
\mathbb A_k^{n+1}\setminus\{0\}\longrightarrow\mathbb P_k^n.
$$
在坐标卡 $D_+(x_i)$ 上，第 $i$ 个坐标给商线选定了基。用这个基写出坐标，第 $i$ 项就是 $1$。其余的基都与它相差唯一一个单位，所以投影是 $\mathbb G_m$-[[torsor|挠子]]。

以 $(1,\ldots,1)$ 为基点，在带基点的母题同伦范畴中有
$$
\mathbb A_k^{n+1}\setminus\{0\}\simeq S^{2n+1,n+1}.
$$

回到 $\deg t=2$ 的例子。此时 $\mathbb G_m$ 的元素 $\lambda$ 把 $t$ 乘以 $\lambda^2$，所以每个几何点的稳定子群概形都是 $\mu_2$。这个作用不再自由。在特征 $2$ 下，方程 $\lambda^2=1$ 变成 $(\lambda-1)^2=0$。稳定子是商叠对角态射的纤维，这时它有非零切向量。这违反了 Deligne–Mumford 叠的对角态射须为非分歧态射的条件。

## 补充

### 次数怎样影响坐标卡上的方程？

取 $A=k[t,e]/(e^2)$，规定 $\deg t=2$，$\deg e=1$。在 $A$ 和 $A/(e)$ 中，乘以 $t$ 都是单射，所以 $(0)$ 与 $(e)$ 是两个不同的饱和理想。

由于 $e$ 幂零，$D_+(t)$ 就是整个齐次谱。含 $e$ 的非零单项式次数都是奇数，除以 $t$ 的任何幂都得不到零次项。因此两环在这张卡上的零次部分都是 $k$，两个理想定义同一个闭子概形。

### 生成元有无穷多个时，能取统一的指数吗？

在 $A=k[x_1,x_2,\ldots]$ 中取 $\deg x_i=i$。$A_+$ 和 $A_+^2$ 的饱和化都是 $A$，但任意次数 $i\ge1$ 都有 $x_i\notin A_+^2$。两个理想始终没有相同的高次分量。

即使所有变元的次数都是 $1$，把每个 $f$ 的幂换成整个 $A_+$ 的幂也会遇到困难。取
$$
I=(x_1,x_2^2,x_3^3,\ldots).
$$
每个 $f\in A_+$ 只涉及有限多个变元，在 $A/I$ 中都幂零，故 $I^{\mathrm{sat}}=A$，$\operatorname{Proj}(A/I)$ 为空。可是
$$
\bigcup_{r\ge1}(I:A_+^r)=I.
$$
事实上，若 $a\notin I$，给定 $r\ge1$，选一个没在 $a$ 中出现的变元 $x_i$，使 $i>r$。在 $a$ 里总有一个单项式不属于 $I$，乘以 $x_i^r$ 后它仍不属于 $I$。因此 $A_+^r a\not\subseteq I$。特别地，$I$ 与 $A$ 的饱和化相同，高次分量却一直不同。

# irrelevant ideal

Over a field, three homogeneous coordinates give a point of the [[projective-space|projective plane]] as long as they do not all vanish. Over the integers, $(2,3,0)$ represents a point but $(2,4,0)$ does not. What distinguishes these triples?

For a commutative ring $R$, an $R$-point of the projective plane is given by a quotient $R^3\twoheadrightarrow L$ with $L$ a [[line-over-a-ring|line over $R$]]. The coordinates are the images of the standard basis vectors. If $L$ is free, choosing a basis identifies them with elements $a,b,c\in R$. They must generate $L$, which amounts to $(a,b,c)=R$. In general, we can choose bases and check this condition locally.

Over $\mathbb Z$ the triple $(2,3,0)$ generates the unit ideal since $3-2=1$. The entries of $(2,4,0)$ are all even and hence all vanish modulo $2$. In fact, three integers generate the unit ideal exactly when no prime divides all three.

Evaluating $X,Y,Z$ at $a,b,c$ sends the ideal $(X,Y,Z)$ of $R[X,Y,Z]$ to $(a,b,c)$. With the usual grading, $(X,Y,Z)$ is the ideal generated by all homogeneous polynomials of positive degree. It is called the **irrelevant ideal**.

## Definition

Let $A$ be a commutative ring with a [[graded-ring|nonnegative grading]] $A=\bigoplus_{n\ge0}A_n$. The **irrelevant ideal** of $A$ is the sum of its positive-degree components,
$$
A_+=\bigoplus_{n>0} A_n.
$$
This is an ideal since $A_m A_n\subseteq A_{m+n}\subseteq A_+$ for $m\ge0$ and $n>0$.

## Examples

**The projective plane.** Let $A=k[X,Y,Z]$ over a field $k$, with all three variables of degree one. The ideal $A_+=(X,Y,Z)$ cuts out the origin in affine three-space. Removing the origin makes the projection $\pi$ to the projective plane well defined.

![Two distinct geometric points on the punctured Z-axis project to the same point of the projective plane.](#fig-1)
*Take $\lambda\in\bar k^\times$ with $\lambda\ne 1$. The vectors $v$ and $\lambda v$ give the same projective point, as does every nonzero vector on the $Z$-axis.*

On the chart $D_+(Z)$, both coordinates $X/Z,Y/Z$ vanish at this point. The corresponding homogeneous prime is $(X,Y)$, the ideal of the $Z$-axis.

**The zero section.** For any nonnegatively graded ring $A$, projection to degree zero induces $A/A_+\cong A_0$. Thus $A_+$ cuts out the zero section $\operatorname{Spec} A_0$ in the affine cone $\operatorname{Spec} A$. This section can have more than one point.

For instance, the quotient of $\mathbb Z[x,y]$ by $(x,y)$ is $\mathbb Z$. With the usual grading, the zero section therefore consists of the generic point $(x,y)$ and one closed point $(p,x,y)$ for each prime number $p$. All these primes contain the irrelevant ideal, so none gives a point of $\operatorname{Proj}\mathbb Z[x,y]$.

**A vanishing degree-one component.** In the first two examples, the elements of degree one generate the irrelevant ideal. Now grade $B=k[t]$ by $\deg t=2$. Although $B_1=0$, we have $B_+=(t)$. Away from the zero section, $t$ is invertible. The degree-zero part of $k[t,t^{-1}]$ is $k$, so
$$
\operatorname{Proj} B=D_+(t)\simeq\operatorname{Spec} k.
$$

## Properties

**Standard open cover.** Points of $\operatorname{Proj} A$ correspond to [[prime-ideal|homogeneous prime ideals]] $\mathfrak p$ satisfying $A_+\not\subseteq\mathfrak p$. Each such $\mathfrak p$ omits some homogeneous element $f$ of positive degree, so the standard opens defined by [[homogeneous-localization|homogeneous localization]] cover $\operatorname{Proj} A$.
$$
\begin{aligned}
D_+(f)&=\operatorname{Spec} A_{(f)},\\
\operatorname{Proj} A&=\bigcup_{d>0,\,f\in A_d}D_+(f).
\end{aligned}
$$
When is $D_+(f)$ empty? This happens exactly when $1=0$ in $A_{(f)}$. Since $1$ has degree zero, we can check this equality in $A_f$, where it holds precisely when $f$ is nilpotent. Thus $\operatorname{Proj} A$ is empty if and only if every element of $A_+$ is nilpotent. Here we use the fact that each element has only finitely many nonzero homogeneous components and that a finite sum of nilpotents is nilpotent.

**Saturation.** For a homogeneous ideal $I\subseteq A$, an element $a\in A$ belongs to the [[saturation|saturation]] of $I$ if for every $f\in A_+$ there is an $m\ge1$ such that $f^m a\in I$. The exponent may depend on $f$. Equivalently, $a$ must belong to $IA_f$ in each localization $A_f$.
$$
I^{\mathrm{sat}}
=\bigcap_{f\in A_+}\ker(A\longrightarrow A_f/IA_f).
$$
It suffices to test homogeneous $f$ of positive degree. Indeed, write any $f\in A_+$ as a finite sum of homogeneous components. If a power of each component carries $a$ into $I$, then every term in the expansion of a sufficiently high power of $f$ contains one of these powers as a factor.

For homogeneous $f$, the map $A\to A_f/IA_f$ preserves degrees, so its kernel is homogeneous. Since these kernels alone suffice to compute the intersection, $I^{\mathrm{sat}}$ is homogeneous as well.

**Proposition (saturation and high degrees).** Suppose $A$ is [[noetherian|Noetherian]] and generated by $A_1$ over $A_0$. For homogeneous ideals $I,J\subseteq A$ the following conditions are equivalent.

1. $I,J$ define the same closed subscheme of $\operatorname{Proj} A$.
2. $I^{\mathrm{sat}}=J^{\mathrm{sat}}$.
3. We have $I_n=J_n$ for all sufficiently large $n$.

**Proof.** Choose finitely many degree-one generators $f_1,\ldots,f_s$ of $A_+$. Write $I_{(f_i)}=(IA_{f_i})_0$. When does the homogeneous equation $a=0$ follow from the equations in $I$ on $D_+(f_i)$? For $a\in A_n$, divide by $f_i^n$ to obtain a fraction of degree zero. Clearing denominators gives the test
$$
\frac{a}{f_i^n}\in I_{(f_i)}
\Longleftrightarrow
\exists r_i\ge1,\ f_i^{r_i}a\in I.
$$
If this holds on every chart, put $r=1+\sum_i(r_i-1)$. In any product of $r$ generators, some $f_i$ occurs at least $r_i$ times. Thus $A_+^r a\subseteq I$, so $a\in I^{\mathrm{sat}}$. Conversely, if $a\in I^{\mathrm{sat}}$, applying the definition to each $f_i$ gives the condition on the right.

The ideals on the charts determine which homogeneous elements lie in $I^{\mathrm{sat}}$ and hence determine this homogeneous ideal. Conversely, if the numerator of $a/f_i^n$ lies in $I^{\mathrm{sat}}$, multiply the numerator and denominator by $f_i^{r_i}$ to bring the numerator into $I$. Thus
$$
(I^{\mathrm{sat}})_{(f_i)}=I_{(f_i)}.
$$
Two closed subschemes agree exactly when their ideals agree on every chart. This proves the equivalence of the first two conditions.

Now suppose the saturations agree. Take a finite set of homogeneous generators $a_j$ of $I$, of degrees $d_j$. Each $a_j$ lies in $J^{\mathrm{sat}}$. Taking the largest of the exponents obtained above gives $A_+^r a_j\subseteq J$ for all $j$. For $n$ sufficiently large we have $n-d_j\ge r$ for every $j$. Since $A$ is generated in degree one, $A_{n-d_j}\subseteq A_+^r$, and hence
$$
I_n=\sum_j A_{n-d_j}a_j\subseteq J_n.
$$
Interchange $I$ and $J$ for the reverse inclusion. Finally, if $I$ and $J$ agree in high degrees, multiply the numerator and denominator of a fraction by a sufficiently high power of $f_i$. The numerator then lies in $I$ if and only if it lies in $J$, so the ideals agree on every chart. This proves that the third condition implies the first.

Without generation in degree one, we may be unable to turn an equation into a fraction of degree zero. Without finite generation of $A_+$, a common exponent may not exist.

## Connections

**Morphisms induced by graded maps.** Let $\varphi\colon A\to B$ be a degree-preserving ring map. For $\mathfrak q\in\operatorname{Proj}B$, the contraction $\varphi^{-1}(\mathfrak q)$ is a homogeneous prime but may contain all of $A_+$. For example, under $k[x]\hookrightarrow k[x,y]$ the ideal $(x)$ of $[0:1]$ contracts to the irrelevant ideal of $k[x]$. Keeping only the first coordinate leaves us with zero.

Thus contraction gives a morphism to $\operatorname{Proj} A$ on the open set
$$
G(\varphi)=\operatorname{Proj}B\setminus V_+(\varphi(A_+)B).
$$
On $D_+(\varphi(f))$ the morphism $r_\varphi$ is given by the ring map $A_{(f)}\to B_{(\varphi(f))}$. These maps agree on overlaps.

![The top left open maps to Proj A. For an eventually surjective map this open is all of Proj B.](#fig-2)
*When the open immersion $j$ is an isomorphism, precomposition with $j^{-1}$ gives the dashed arrow.*

If $\varphi$ is [[eventually-surjective|eventually surjective]], taking $B_0$ as the test ring shows that some positive power of each positive-degree homogeneous $b\in B$ lies in $\varphi(A_+)B$. Every prime containing this ideal must contain $B_+$ and hence lies outside $\operatorname{Proj}B$. Thus $G(\varphi)=\operatorname{Proj} B$. If $\varphi$ is surjective, the ring maps on the charts are also surjective, giving a closed immersion.

**Fibers of the projection.** Let $k$ be a field and give $k[x_0,\ldots,x_n]$ its usual grading. Removing the zero section gives the projection from [[punctured-affine-space|punctured affine space]]
$$
\mathbb A_k^{n+1}\setminus\{0\}\longrightarrow\mathbb P_k^n.
$$
On $D_+(x_i)$ the $i$th coordinate gives a basis of the quotient line. In this basis the $i$th entry of the tuple is $1$. Every other basis differs by a unique unit, so the projection is a $\mathbb G_m$-[[torsor|torsor]].

With base point $(1,\ldots,1)$, the pointed motivic homotopy type is
$$
\mathbb A_k^{n+1}\setminus\{0\}\simeq S^{2n+1,n+1}.
$$

Return to the example with $\deg t=2$. Now $\lambda\in\mathbb G_m$ scales $t$ by $\lambda^2$, so every geometric point has stabilizer group scheme $\mu_2$. The action is no longer free. In characteristic $2$ the equation $\lambda^2=1$ becomes $(\lambda-1)^2=0$. The stabilizer is a fiber of the diagonal of the quotient stack and has a nonzero tangent vector. Thus the diagonal fails to be unramified and the stack is not Deligne–Mumford.

## Supplements

### How does the grading affect the equations on a chart?

Take $A=k[t,e]/(e^2)$ with $\deg t=2$ and $\deg e=1$. Multiplication by $t$ is injective on both $A$ and $A/(e)$, so $(0)$ and $(e)$ are distinct saturated ideals.

Since $e$ is nilpotent, $D_+(t)$ covers all of $\operatorname{Proj} A$. Every nonzero monomial involving $e$ has odd degree, so dividing it by a power of $t$ can never give degree zero. The degree-zero rings on this chart are both $k$, and the ideals define the same closed subscheme.

### Is there a common exponent for infinitely many generators?

In $A=k[x_1,x_2,\ldots]$ with $\deg x_i=i$, both $A_+$ and $A_+^2$ have saturation $A$, but $x_i\notin A_+^2$ in every degree $i\ge1$. The ideals never agree in high degrees.

Even when every variable has degree one, a power of the whole ideal $A_+$ may not work in place of individual powers of $f$. Take
$$
I=(x_1,x_2^2,x_3^3,\ldots).
$$
Each $f\in A_+$ involves only finitely many variables and is nilpotent modulo $I$. Thus $I^{\mathrm{sat}}=A$ and $\operatorname{Proj}(A/I)$ is empty. Yet
$$
\bigcup_{r\ge1}(I:A_+^r)=I.
$$
Indeed, given $a\notin I$ and $r\ge1$, choose a variable $x_i$ not occurring in $a$ with $i>r$. Some monomial of $a$ lies outside $I$ and still does so after multiplication by $x_i^r$. Hence $A_+^r a\not\subseteq I$. In particular, $I$ and $A$ have the same saturation but differ in arbitrarily high degrees.

# 图源 / Figure sources

```tikz fig-1
  \begin{tikzpicture}[scale=.92,>=Latex]
    \node at (0,2.63) {$\mathbb A^3_k\setminus\{0\}$};
    \node at (4.0,2.63) {$\mathbb P^2_k$};
    \draw[teal!66!black,thick] (0,2.28) -- (0,.1);
    \draw[teal!66!black,thick] (0,-.1) -- (0,-.48);
    \draw[red!65!black,thick,fill=white] (0,0) circle (2.6pt) node[left=4pt] {$0$};
    \node[left] at (-.08,.75) {$v=(0,0,1)$};
    \node[left] at (-.08,1.85) {$\lambda v$};
    \fill[teal!66!black] (0,.75) circle (2.2pt) (0,1.85) circle (2.2pt);
    \filldraw[draw=teal!60!black,fill=teal!6] (4.0,1.26) ellipse (1.15 and .68);
    \fill[teal!66!black] (3.36,1.26) circle(2.2pt);
    \node[right] at (3.43,1.26) {$[0:0:1]$};
    \draw[->,teal!66!black,thick] (.12,1.85) to[out=9,in=135] node[above] {$\pi$} (3.24,1.36);
    \draw[->,teal!66!black,thick] (.12,.75) to[out=-9,in=-135] node[below] {$\pi$} (3.24,1.16);
    \node[below] at (4.0,.28) {$\mathfrak p=(X,Y)$};
  \end{tikzpicture}
```


```tikz fig-2
\begin{tikzcd}[column sep=3.2em]
G(\varphi)\arrow[r,hook,"j"] \arrow[dr,"r_{\varphi}"']&\operatorname{Proj}B\arrow[d,dashed,"\operatorname{Proj}(\varphi)",teal!65!black]\\
&\operatorname{Proj}A
\end{tikzcd}
```
