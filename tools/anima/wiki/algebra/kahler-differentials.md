+++
order = 18
keywords = ["泛导子", "万有导子", "universal derivation", "Kahler 微分", "微分模"]
catalog_order = 101
related = ["derivation", "conormal-module", "cotangent-module", "cotangent-complex", "tangent-space"]
glossary = ["I:Kähler differentials"]

[[references]]
author = "The Stacks Project Authors"
title = "Differentials"
url = "https://stacks.math.columbia.edu/tag/00RM"
lang = "en"
locators = [{ locator = "§10.131 (Tag 00RM)" }]

[[references]]
author = "The Stacks Project Authors"
title = "Formal smoothness of fields"
url = "https://stacks.math.columbia.edu/tag/031U"
lang = "en"
locators = [{ locator = "Lemma 10.158.1 (Tag 031U)" }]

[[references]]
author = "The Stacks Project Authors"
title = "The fundamental triangle"
url = "https://stacks.math.columbia.edu/tag/08QR"
lang = "en"
locators = [{ locator = "§92.7 (Tag 08QR)" }]
+++

# Kähler 微分

设 $k$ 是域。要算多项式环 $k[t]$ 上的 $k$-导子 $D$，只需指定 $D(t)$，因为 Leibniz 法则给出
$$
D(f(t))=f'(t)D(t).
$$
暂不指定 $D(t)$ 的值，用符号 $dt$ 代替它，就得到 $df=f'(t)\,dt$。这些微分生成以 $dt$ 为基的自由 $k[t]$-模。

若再加上关系 $t^2=0$，原来可以任取的 $D(t)$ 就要满足 $2tD(t)=0$。因此在商环中也得给 $dt$ 加上关系 $2t\,dt=0$。**Kähler 微分模**把一个代数的元素及其关系按这种方式写成微分的生成元和关系。

## 定义

设 $\iota\colon A\to B$ 是交换环同态。$B$ 在 $A$ 上的 **Kähler 微分模**（也称[[cotangent-module|相对余切模]]）是由符号 $db$（$b\in B$）生成的 $B$-模 $\Omega_{B/A}$，关系为
$$
\begin{aligned}
d(b+b')&=db+db',\\
d(bb')&=b\,db'+b'\,db,\\
d(\iota(a))&=0
\end{aligned}
$$
其中 $b,b'\in B$，$a\in A$。

## 等价刻画

给定 $B$-模 $M$ 和映射 $D\colon B\to M$，把每个 $db$ 送到 $D(b)\in M$。这条规则能延拓为 $B$-线性映射，恰好要求 $D$ 满足上述三条关系，也就是要求 $D$ 是 $A$-[[derivation|导子]]。称 $d\colon b\mapsto db$ 为**万有导子**。

![从 B 到 M 的导子先经 d 到微分模，再沿虚线经唯一的 B 线性映射到 M。](#fig-1)
*给定 $D$ 后，万有导子 $d$ 使 $D$ 经由微分模唯一地分解。图中的虚线在生成元 $db$ 上的值只能是 $D(b)$。*

与 $d$ 复合给出关于 $M$ 的自然同构
$$
\begin{aligned}
\operatorname{Hom}_B(\Omega_{B/A},M)&\xrightarrow{\sim}
\operatorname{Der}_A(B,M),\\
\varphi&\longmapsto\varphi\circ d.
\end{aligned}
$$

## 例子

**对偶数环.** 回到 $B=k[t]/(t^2)$。设 $M$ 是 $B$-模。给定满足 $2tm=0$ 的 $m\in M$，令 $D(t)=m$，则 $k[t]$ 上的导子 $D$ 在理想 $(t^2)$ 上为零，因而经 $B$ 分解。所以只需这一条关系，
$$
\Omega_{B/k}\cong B\,dt/(2tB\,dt).
$$
若 $\operatorname{char}k\ne2$，可以约去 $2$，得到 $t\,dt=0$。此时 $\Omega_{B/k}\cong k\,dt$ 在 $k$ 上是一维的，在 $B$ 上不自由。若 $\operatorname{char}k=2$，关系自动成立，微分模在 $B$ 上以 $dt$ 为自由基，在 $k$ 上以 $dt,t\,dt$ 为基。

**有限扩张的可分性.** 域的有限扩张 $K/F$ 可分当且仅当 $\Omega_{K/F}=0$。对于单扩张 $K=F[u]$，设 $u$ 的极小多项式为 $f$。像上例一样，只有一条关系 $f'(u)\,du=0$。

在 $\mathbb C/\mathbb R$ 中，由 $i^2+1=0$ 得到 $2i\,di=0$。由于 $2i$ 可逆，$di=0$。再看 $F=\mathbb F_p(t)$，$K=\mathbb F_p(u)$，其中 $u^p=t$。极小多项式 $T^p-t$ 的导数为零，故 $\Omega_{K/F}=K\,du$。

若一直开 $p$ 次方，得到无限纯不可分扩张
$$
L=\bigcup_{n\ge0}\mathbb F_p(t^{1/p^n}).
$$
$L$ 中的每个元素在下一层都有 $p$ 次根，故其微分为零。于是 $\Omega_{L/F}=0$，可见去掉有限性假设后，微分模为零不能保证可分。

## 性质

**Jacobi 矩阵.** 设 $P=A[x_1,\ldots,x_n]$，$J=(f_\alpha)$，$B=P/J$。若 $g=\sum_\alpha g_\alpha f_\alpha$，则将系数模去 $J$ 后，$dg$ 中的 $f_\alpha\,dg_\alpha$ 全部消失。因此只需加入各个 $df_\alpha$ 给出的关系，
$$
\begin{aligned}
\Omega_{B/A}&\cong
\Big(\bigoplus_i B\,dx_i\Big)\Big/\sum_\alpha B\,df_\alpha,\\
df_\alpha&=\sum_i\overline{\frac{\partial f_\alpha}{\partial x_i}}\,dx_i.
\end{aligned}
$$

**对角的余法模.** 设 $I_\Delta$ 为乘法映射 $B\otimes_A B\to B$ 的核。元素 $1\otimes b-b\otimes1$ 属于 $I_\Delta$。将这样的差模去 $I_\Delta^2$，它们的乘积就为零，因而 $b$ 到这个差的类的映射满足 Leibniz 法则。它诱导同构
$$
\Omega_{B/A}\xrightarrow{\sim} I_\Delta/I_\Delta^2,
\qquad db\longmapsto[1\otimes b-b\otimes1].
$$

**基变换与局部化.** 给定 $A\to A'$，令 $B'=B\otimes_A A'$。若 $S$ 是 $B$ 的乘性子集，则有
$$
\begin{aligned}
\Omega_{B'/A'}&\cong\Omega_{B/A}\otimes_A A',\\
\Omega_{S^{-1}B/A}&\cong S^{-1}\Omega_{B/A}.
\end{aligned}
$$
第一式用到 $A'$-导子在 $A'$ 上取零，因而由它在 $B$ 上的限制决定。第二式用到 $d(s^{-1})=-s^{-2}ds$。

**第一基本正合列.** 设 $A\to B\to C$ 是交换环同态。要使 $C$ 上的 $A$-导子成为 $B$-导子，恰好要它在 $B$ 的像上为零。因此有右正合列
$$
\Omega_{B/A}\otimes_B C\xrightarrow{\alpha}
\Omega_{C/A}\longrightarrow\Omega_{C/B}\longrightarrow0.
$$
若 $B\to C$ 形式光滑，$\alpha$ 是分裂单射。一般情形下它可以有核。例如沿 $k\to k[t]\to k$ 令 $t$ 映到零，得到 $\alpha\colon k\,dt\to0$。

**余法正合列.** 若 $C=B/J$，则 $\Omega_{C/B}=0$。$\alpha$ 的核由理想 $J$ 中元素的微分生成，引入[[conormal-module|余法模]]就得到
$$
J/J^2\xrightarrow{\delta}
\Omega_{B/A}\otimes_B C\xrightarrow{\alpha}
\Omega_{C/A}\longrightarrow0.
$$
在上例中，$\delta$ 把 $t$ 的类送到 $dt$，是同构。若改取 $C=k[t]/(t^p)$，$k$ 的特征为 $p>0$，则 $[t^p]$ 在 $(t^p)/(t^{2p})$ 中非零，$\delta$ 却把它送到 $pt^{p-1}dt=0$。

## 关联

**相对余切层.** 利用基变换与局部化公式，在概形态射 $X\to S$ 的仿射坐标卡上粘合 Kähler 微分模，得到相对余切层 $\Omega^1_{X/S}$。在点 $x$ 处取纤维，再取对偶，就得到[[tangent-space|相对切空间]]。
$$
T_x(X/S)\cong
\operatorname{Hom}_{\kappa(x)}(\Omega^1_{X/S,x}\otimes_{\mathcal O_{X,x}}\kappa(x),\kappa(x)).
$$
若态射光滑，这个层局部自由，秩等于相对维数。

**余切复形.** 对经典交换环同态 $A\to B\to C$，[[cotangent-complex|余切复形]]的传递序列为
$$
\mathbb L_{B/A}\otimes_B^{\mathbf L}C
\longrightarrow\mathbb L_{C/A}
\longrightarrow\mathbb L_{C/B}.
$$
由于 $\pi_0\mathbb L_{B/A}\cong\Omega_{B/A}$，取同伦群就能在长正合列的末段看到 $\alpha$ 及其前一条映射。

![长正合列从左上角读起。连接同态从 C 在 B 上的余切复形的第一同伦群映到纯量扩张后的微分模。](#fig-2)
*连接同态 $\partial$ 的像就是 $\ker\alpha$。*

特别地，若 $C=B/J$，则 $\pi_1\mathbb L_{C/B}\cong J/J^2$。在这个同构下，$\partial$ 就是余法映射 $\delta$。

## 补充

### Kähler 微分的余法正合列怎样证明？左端映射为何不一定是单射？

为便于代入多项式环的例子，以下把正文中的 $A$-代数满射 $B\to C$ 改记为 $P\to B=P/J$。

1. **余法映射.** 我们要定义 $B$-线性映射 $\delta\colon J/J^2\to\Omega_{P/A}\otimes_P B$，把 $[f]$ 送到 $df\otimes 1$。对 $f,g\in J$ 和 $p\in P$，由 Leibniz 法则得
$$
\begin{aligned}
d(fg)\otimes1&=dg\otimes\bar f+df\otimes\bar g=0,\\
d(pf)\otimes1&=df\otimes\bar p+dp\otimes\bar f\\
&=\bar p\,(df\otimes1).
\end{aligned}
$$
第一个等式说明映射与代表元的选择无关，第二个说明它是 $B$-线性的。

2. **右正合性.** 任取 $B$-模 $M$，对序列 $J/J^2\xrightarrow{\delta}\Omega_{P/A}\otimes_P B\to\Omega_{B/A}\to 0$ 施加函子 $\operatorname{Hom}_B(-,M)$。由张量积与 Hom 的伴随和微分模的泛性质，所得序列可写成
$$
0\longrightarrow\operatorname{Der}_A(B,M)\longrightarrow\operatorname{Der}_A(P,M)\xrightarrow{\;\delta^*\;}\operatorname{Hom}_B(J/J^2,M).
$$
由于 $JM=0$，任意导子 $D\in\operatorname{Der}_A(P,M)$ 在 $J^2$ 上为零，限制到 $J$ 后给出 $\delta^*(D)\colon[f]\mapsto D(f)$。而 $D$ 经由商环 $B=P/J$ 分解当且仅当 $D|_J=0$，即 $\delta^*(D)=0$。所以对一切 $M$，这列在两个导子模处正合，由 Yoneda 引理推出原序列右正合。

3. **三条坐标轴的并.** 取非零交换环 $A$ 上的三元多项式环 $P=A[x,y,z]$、理想 $J=(xy,yz,zx)$ 与商环 $B=P/J$（对应三维仿射空间中三条坐标轴的并）。因 $J$ 由二次齐次元生成，$J^2$ 完全落在四次及更高次分量中，三次齐次元 $w\coloneqq xyz=z(xy)\in J$ 满足 $w\notin J^2$，给出非零类 $[w]\in J/J^2$。但在以 $dx,dy,dz$ 为基的自由 $B$-模 $\Omega_{P/A}\otimes_P B$ 中直接求微分得
$$
\delta([w]) = (yz)\,dx\otimes 1 + (zx)\,dy\otimes 1 + (xy)\,dz\otimes 1 = 0,
$$
因为三个系数都属于 $J$。对多项式表现有 $\ker(\delta)\cong \pi_1\mathbb L_{B/A}$，故 $[w]$ 给出余切复形的一个非零同调类。光滑代数的余切复形集中在零次，所以这个 $B$ 在 $A$ 上不光滑。

# Kähler differentials

Let $k$ be a field. To specify a $k$-derivation $D$ on $k[t]$ it suffices to choose $D(t)$, since the Leibniz rule gives
$$
D(f(t))=f'(t)D(t).
$$
Leaving the value of $D(t)$ unspecified and writing $dt$ in its place gives $df=f'(t)\,dt$. These differentials generate the free $k[t]$-module with basis $dt$.

Imposing $t^2=0$ now requires $2tD(t)=0$. Accordingly, over the quotient ring we must impose the relation $2t\,dt=0$. The **module of Kähler differentials** translates the generators and relations of an algebra into generators and relations for its differentials.

## Definition

Let $\iota\colon A\to B$ be a map of commutative rings. The **module of Kähler differentials** of $B$ over $A$, also called the [[cotangent-module|relative cotangent module]], is the $B$-module $\Omega_{B/A}$ generated by the symbols $db$ for $b\in B$, subject to the relations
$$
\begin{aligned}
d(b+b')&=db+db',\\
d(bb')&=b\,db'+b'\,db,\\
d(\iota(a))&=0
\end{aligned}
$$
for $b,b'\in B$ and $a\in A$.

## Equivalent characterizations

For a $B$-module $M$ and a map $D\colon B\to M$, consider the assignment $db\mapsto D(b)\in M$. It extends to a $B$-linear map exactly when $D$ satisfies the three relations above, that is, when $D$ is an $A$-[[derivation|derivation]]. The map $d\colon b\mapsto db$ is called the **universal derivation**.

![A derivation from B to M factors through d followed by a unique B-linear map to M.](#fig-1)
*Once $D$ is given, the dashed arrow must send each generator $db$ to $D(b)$.*

Thus the universal property of $d\colon b\mapsto db$ is expressed by the following isomorphism, natural in $M$.
$$
\begin{aligned}
\operatorname{Hom}_B(\Omega_{B/A},M)&\xrightarrow{\sim}
\operatorname{Der}_A(B,M),\\
\varphi&\longmapsto\varphi\circ d.
\end{aligned}
$$

## Examples

**The dual numbers.** Return to $B=k[t]/(t^2)$, and let $M$ be a $B$-module. For any $m\in M$ with $2tm=0$, the derivation on $k[t]$ given by $D(t)=m$ vanishes on the ideal $(t^2)$ and so factors through $B$. There is just one relation to impose.
$$
\Omega_{B/k}\cong B\,dt/(2tB\,dt).
$$
If $\operatorname{char} k\ne2$, we can cancel $2$, leaving $t\,dt=0$. Then $\Omega_{B/k}\cong k\,dt$ has dimension one over $k$ and is not free over $B$. In characteristic $2$ the relation is automatic, so the module has basis $dt$ over $B$ and basis $dt,t\,dt$ over $k$.

**Separability of finite extensions.** A finite field extension $K/F$ is separable if and only if $\Omega_{K/F}=0$. For a simple extension $K=F[u]$ with minimal polynomial $f$, the only relation is $f'(u)\,du=0$, just as in the previous example.

For $\mathbb C/\mathbb R$ the equation $i^2+1=0$ gives $2i\,di=0$. Since $2i$ is a unit, $di=0$. By contrast, for $F=\mathbb F_p(t)$ and $K=\mathbb F_p(u)$ with $u^p=t$, the minimal polynomial $T^p-t$ has zero derivative, so $\Omega_{K/F}=K\,du$.

Adjoining successive $p$th roots gives an infinite purely inseparable extension
$$
L=\bigcup_{n\ge0}\mathbb F_p(t^{1/p^n}).
$$
Every element of a given stage has a $p$th root at the next, so its differential vanishes. Thus $\Omega_{L/F}=0$, showing that vanishing alone does not imply separability without the finiteness hypothesis.

## Properties

**The Jacobian matrix.** Write $P=A[x_1,\ldots,x_n]$, $J=(f_\alpha)$ and $B=P/J$. For $g=\sum_\alpha g_\alpha f_\alpha$, the terms $f_\alpha\,dg_\alpha$ in $dg$ vanish after reducing the coefficients modulo $J$. Hence the relations $df_\alpha$ suffice.
$$
\begin{aligned}
\Omega_{B/A}&\cong
\Big(\bigoplus_i B\,dx_i\Big)\Big/\sum_\alpha B\,df_\alpha,\\
df_\alpha&=\sum_i\overline{\frac{\partial f_\alpha}{\partial x_i}}\,dx_i.
\end{aligned}
$$

**The conormal module of the diagonal.** Let $I_\Delta$ be the kernel of multiplication $B\otimes_A B\to B$. The differences $1\otimes b-b\otimes1$ lie in $I_\Delta$, so their products vanish modulo $I_\Delta^2$. Consequently the map sending $b$ to the class of its difference obeys the Leibniz rule and induces an isomorphism
$$
\Omega_{B/A}\xrightarrow{\sim} I_\Delta/I_\Delta^2,
\qquad db\longmapsto[1\otimes b-b\otimes1].
$$

**Base change and localization.** Given $A\to A'$, put $B'=B\otimes_A A'$. For a multiplicative subset $S$ of $B$ we have
$$
\begin{aligned}
\Omega_{B'/A'}&\cong\Omega_{B/A}\otimes_A A',\\
\Omega_{S^{-1}B/A}&\cong S^{-1}\Omega_{B/A}.
\end{aligned}
$$
For the first identity, an $A'$-derivation kills $A'$ and is therefore determined by its restriction to $B$. The second uses $d(s^{-1})=-s^{-2}ds$.

**First fundamental sequence.** Let $A\to B\to C$ be maps of commutative rings. An $A$-derivation on $C$ is a $B$-derivation precisely when it vanishes on the image of $B$. This gives a right exact sequence
$$
\Omega_{B/A}\otimes_B C\xrightarrow{\alpha}
\Omega_{C/A}\longrightarrow\Omega_{C/B}\longrightarrow0.
$$
If $B\to C$ is formally smooth, $\alpha$ is split injective. In general it can have a kernel. For $k\to k[t]\to k$ with $t\mapsto0$, the map is $\alpha\colon k\,dt\to0$.

**Conormal sequence.** If $C=B/J$, then $\Omega_{C/B}=0$. Differentials of elements of $J$ generate the kernel of $\alpha$. Using the [[conormal-module|conormal module]] gives the exact sequence
$$
J/J^2\xrightarrow{\delta}
\Omega_{B/A}\otimes_B C\xrightarrow{\alpha}
\Omega_{C/A}\longrightarrow0.
$$
In the preceding example $\delta$ is an isomorphism sending the class of $t$ to $dt$. If instead $C=k[t]/(t^p)$ in characteristic $p>0$, the class $[t^p]$ in $(t^p)/(t^{2p})$ is nonzero but $\delta$ sends it to $pt^{p-1}dt=0$.

## Connections

**The relative cotangent sheaf.** For a morphism of schemes $X\to S$, the base change and localization formulas allow the modules of Kähler differentials on affine charts to glue to the relative cotangent sheaf $\Omega^1_{X/S}$. The dual of its fiber at $x$ is the [[tangent-space|relative tangent space]].
$$
T_x(X/S)\cong
\operatorname{Hom}_{\kappa(x)}(\Omega^1_{X/S,x}\otimes_{\mathcal O_{X,x}}\kappa(x),\kappa(x)).
$$
For a smooth morphism this sheaf is locally free of rank equal to the relative dimension.

**The cotangent complex.** For maps of classical commutative rings $A\to B\to C$, the transitivity sequence for the [[cotangent-complex|cotangent complex]] is
$$
\mathbb L_{B/A}\otimes_B^{\mathbf L}C
\longrightarrow\mathbb L_{C/A}
\longrightarrow\mathbb L_{C/B}.
$$
Since $\pi_0\mathbb L_{B/A}\cong\Omega_{B/A}$, the end of the long exact sequence of homotopy groups contains both $\alpha$ and the map preceding it.

![Read the long exact sequence from the upper left. The connecting map takes the first homotopy group of the relative cotangent complex to the module of differentials after extension of scalars.](#fig-2)
*The connecting map $\partial$ has image $\ker\alpha$.*

In particular, if $C=B/J$, then $\pi_1\mathbb L_{C/B}\cong J/J^2$. Under this identification $\partial$ is the conormal map $\delta$.

## Supplements

### How is the conormal exact sequence for Kähler differentials proved, and when does its leading map have a nonzero kernel?

In the proof we write $P\twoheadrightarrow B=P/J$ for the surjection of $A$-algebras denoted by $B\twoheadrightarrow C$ above.

1. **The conormal map.** We want a $B$-linear map $\delta\colon J/J^2\to\Omega_{P/A}\otimes_P B$ sending the class of $f$ to $df\otimes 1$. For $f,g\in J$ and $p\in P$, the Leibniz rule gives
$$
\begin{aligned}
d(fg)\otimes1&=dg\otimes\bar f+df\otimes\bar g=0,\\
d(pf)\otimes1&=df\otimes\bar p+dp\otimes\bar f\\
&=\bar p\,(df\otimes1).
\end{aligned}
$$
The first identity shows that the map is well defined and the second proves $B$-linearity.

2. **Right exactness.** For any $B$-module $M$, applying $\operatorname{Hom}_B(-,M)$ to $J/J^2\xrightarrow{\delta}\Omega_{P/A}\otimes_P B\to\Omega_{B/A}\to 0$ combines tensor-Hom adjunction with universal derivations to yield
$$
0\longrightarrow\operatorname{Der}_A(B,M)\longrightarrow\operatorname{Der}_A(P,M)\xrightarrow{\;\delta^*\;}\operatorname{Hom}_B(J/J^2,M).
$$
Since $JM=0$, every $D\in\operatorname{Der}_A(P,M)$ vanishes on $J^2$ and induces $\delta^*(D)\colon [f]\mapsto D(f)$. This induced map is zero precisely when $D$ vanishes on $J$, that is, when it factors through $B=P/J$. Left-exactness for all $M$ implies right-exactness of the original sequence by Yoneda's lemma.

3. **The union of three coordinate axes.** Take $P=A[x,y,z]$ over a nonzero commutative ring $A$ with $J=(xy,yz,zx)$ and $B=P/J$, cutting out the union of the three coordinate axes. Because $J$ is generated in degree $2$, $J^2$ lies in degrees $4$ and above, so $w\coloneqq xyz=z(xy)\in J\setminus J^2$ defines a nonzero class $[w]\in J/J^2$. Yet in the free $B$-module $\Omega_{P/A}\otimes_P B$ with basis $dx,dy,dz$,
$$
\delta([w]) = (yz)\,dx\otimes 1 + (zx)\,dy\otimes 1 + (xy)\,dz\otimes 1 = 0,
$$
since all three coefficients lie in $J$. For polynomial presentations $\ker(\delta)\cong \pi_1\mathbb L_{B/A}$, so $[w]$ defines a nonzero homology class. A smooth algebra has cotangent complex concentrated in degree zero. Thus $B$ is not smooth over $A$.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=3.0em,row sep=2.7em]
B\arrow[r,"d"]\arrow[dr,"D"']&\Omega_{B/A}\arrow[d,dashed,"{\exists!\,\varphi}",teal!65!black]\\
&M
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[column sep=2.4em,row sep=2.4em]
\pi_1\mathbb L_{C/A}\arrow[r]&\pi_1\mathbb L_{C/B}\arrow[r,"\partial",teal!65!black]&\Omega_{B/A}\otimes_B C\arrow[d,"\alpha",red!60!black]\\
0 &\Omega_{C/B}\arrow[l] & \Omega_{C/A}\arrow[l]
\end{tikzcd}
```
