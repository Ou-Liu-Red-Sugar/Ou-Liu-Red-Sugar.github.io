+++
order = 8
catalog_order = 363
related = ["tensor-product", "exact-sequence", "faithfully-flat", "derived-tensor-product", "tor-independence"]
tags = ["GMVX", "GCP8"]

[[references]]
author = "The Stacks Project Authors"
title = "Flat base change"
url = "https://stacks.math.columbia.edu/tag/02KH"
lang = "en"
locators = [{ locator = "Lemma 30.5.2 (Tag 02KH)" }]
+++

# 平坦性

与固定的模作[[tensor-product|张量积]]，原来的单射还会是单射吗？在整数上，乘以 $2$ 是单射。与 $\mathbb F_2$ 作张量积后，乘以 $2$ 就成了零映射。
$$
\mathbb Z\xrightarrow{\cdot2}\mathbb Z
\qquad\longmapsto\qquad
\mathbb F_2\xrightarrow{0}\mathbb F_2.
$$
如果与某个模作张量积总能保持单射，就称这个模平坦。上例说明 $\mathbb F_2$ 作为 $\mathbb Z$-模不平坦。

## 定义

设 $R$ 是交换环，$M$ 是 $R$-模。若对任意 $R$-模单射 $\iota\colon N'\to N$，映射
$$
\iota\otimes\operatorname{id}_M\colon N'\otimes_R M\longrightarrow N\otimes_R M
$$
仍是单射，则称 $M$ 为**平坦模**。

设 $R\to B$ 是交换环同态。若 $B$ 经由这个同态成为平坦 $R$-模，就称 $R\to B$ 为**平坦同态**。

设 $f\colon X\to S$ 是概形态射。若对每个 $x\in X$，局部环同态
$$
\mathcal O_{S,f(x)}\longrightarrow\mathcal O_{X,x}
$$
都平坦，则称 $f$ 为**平坦态射**。

## 例子

**原点的闭浸入.** 把整数环换成域 $k$ 上的多项式环 $k[t]$，把乘以 $2$ 换成乘以 $t$。与 $k[t]/(t)$ 作张量积后，$t$ 的作用变成零，原来的单射也就变成了 $k$ 上的零映射。商映射是把多项式在 $t=0$ 处求值，因而对应于原点的闭浸入
$$
\operatorname{Spec} k\hookrightarrow\mathbb A^1_k.
$$
即使在原点处先作局部化，乘以 $t$ 仍是单射，取商后仍变成零映射。所以这个闭浸入不平坦。

**局部化.** 与 $S^{-1}R$ 作张量积相当于对乘性子集 $S$ 作[[ring-localization|局部化]]。局部化保持单射，所以 $S^{-1}R$ 平坦。例如 $\mathbb Q$ 是平坦 $\mathbb Z$-模。这个例子还说明平坦模未必投射。

事实上，每个有理数都能除以任意正整数，所以它在群同态 $\mathbb Q\to\mathbb Z$ 下的像也应能被任意正整数整除。这样的整数只有零。逐坐标来看，从 $\mathbb Q$ 到自由交换群的同态也只能是零。若 $\mathbb Q$ 是投射模，它就能嵌入某个自由交换群，与此矛盾。

**自由模与投射模.** 与自由模作张量积相当于取若干份直和，因而保持单射。取直和项仍保持单射，所以自由模的直和项，即投射模，也平坦。

## 性质

**等价刻画.** 对任意 $R$-模 $M$，函子 $(-)\otimes_R M$ 都保持余核。因此要使它把每条[[exact-sequence|短正合列]]
$$
0\to N'\xrightarrow{\iota}N\to N''\to0
$$
仍映为短正合列，只需它保持左端的单射。每个单射都能这样补成短正合列，所以 $M$ 平坦当且仅当这个函子正合。

若想知道张量积后左端的核从哪里来，可以把 $\operatorname{Tor}$ 长正合列向左多写一项。

![连接同态从 Tor 一次项到 N' 与 M 的张量积，随后是由 iota 诱导的映射。](#fig-1)
*由正合性，$\ker(\iota\otimes\operatorname{id}_M)=\operatorname{im}\delta$。*

若对所有 $N''$ 都有 $\operatorname{Tor}_1^R(N'',M)=0$，这个核便总是零。反过来，给定 $N''$，可选自由模 $N$ 满射到 $N''$。此时 $\operatorname{Tor}_1^R(N,M)=0$，所以 $\delta$ 是单射。若 $M$ 平坦，$\delta$ 的像又为零，故 $\operatorname{Tor}_1^R(N'',M)=0$。事实上，用平坦模作张量积保持自由消解的正合性，所以所有正次数的 $\operatorname{Tor}$ 都为零。

**有限生成理想判据.** 检验平坦性时，只需检验有限生成理想 $I\subseteq R$ 的包含映射，即检验下列乘法映射是否为单射。
$$
\mu_I\colon I\otimes_R M\longrightarrow M,\qquad a\otimes m\longmapsto am.
$$
每个理想都是其有限生成子理想的滤过并。张量积与滤过余极限交换，而模的滤过余极限保持正合，故上述条件给出任意理想 $I$ 的单射。取 $N=R$、$N'=I$，上图便给出
$$
\operatorname{Tor}_1^R(R/I,M)\cong\ker\mu_I=0.
$$

若 $P$ 由 $x_1,\ldots,x_r$ 生成，令 $P_j=Rx_1+\cdots+Rx_j$，$P_0=0$。每一步只添入一个生成元，所以 $P_j/P_{j-1}$ 由 $x_j$ 的像生成，同构于某个 $R/I$。由正合列
$$
\operatorname{Tor}_1^R(P_{j-1},M)\to\operatorname{Tor}_1^R(P_j,M)\to\operatorname{Tor}_1^R(P_j/P_{j-1},M)
$$
归纳可知 $\operatorname{Tor}_1^R(P,M)=0$。任意模都是有限生成子模的滤过并，而 $\operatorname{Tor}_1$ 与滤过余极限交换，所以结论对任意模成立。

**无挠与平坦.** 设 $R$ 是主理想整环。对 $0\ne a\in R$，通过同构 $R\xrightarrow{\cdot a}(a)$ 把理想 $(a)$ 看作 $R$ 本身，$\mu_{(a)}$ 就是 $M$ 上乘以 $a$ 的映射。所以此时平坦等价于无挠。

若 $k$ 是域，取 $R=k[x,y]$，则理想 $\mathfrak m=(x,y)$ 作为整环的子模无挠。但取 $M=I=\mathfrak m$ 时，
$$
x\otimes y-y\otimes x\in\ker\mu_{\mathfrak m}
$$
是非零元。它在 $(\mathfrak m/\mathfrak m^2)\otimes_k(\mathfrak m/\mathfrak m^2)$ 中的像是两个不同基向量之差。因此 $\mathfrak m$ 不平坦。

**纯量扩张与局部性.** 对任意交换 $R$-代数 $B$ 和 $B$-模 $P$，有自然同构
$$
P\otimes_B(B\otimes_R M)\cong P\otimes_R M.
$$
故 $M$ 在 $R$ 上平坦时，$B\otimes_R M$ 在 $B$ 上平坦。两次纯量扩张若都保持单射，复合也保持单射，所以平坦同态的复合平坦。

特别地，平坦模的局部化仍然平坦。反过来，若对每个极大理想 $\mathfrak m$，$M_{\mathfrak m}$ 在 $R_{\mathfrak m}$ 上都平坦，则定义中映射的核在每个极大理想处的局部化都是零，故核本身也是零。

## 关联

**平坦基变换.** 设 $g\colon S'\to S$ 平坦。沿 $g$ 对概形态射 $f\colon X\to S$ 作[[base-change-schemes|基变换]]，得到拉回方块。

![上边 g' 从 X' 到 X，下边 g 从 S' 到 S，左右两边分别是 f' 和 f。](#fig-2)
*左上角是 $X'=X\times_S S'$。上边的 $g'$ 是 $g$ 沿 $f$ 的基变换，因而也平坦。*

若 $f$ [[quasi-compact-and-quasi-separated|拟紧拟分离]]，$\mathcal F$ 是 $X$ 上的[[quasi-coherent-sheaf|拟凝聚层]]，则对每个 $i\ge0$，基变换映射都是同构
$$
g^*R^if_*\mathcal F\xrightarrow{\sim} R^if'_*(g')^*\mathcal F.
$$

**[[tor-independence|Tor-无关性]].** 在仿射情形 $X=\operatorname{Spec}A$、$S=\operatorname{Spec}R$、$S'=\operatorname{Spec}B$ 下，导出纤维积的坐标环为 $A\otimes_R^{\mathbf L}B$。导出纤维积与经典纤维积一致，恰好要求所有 $i>0$ 都有 $\operatorname{Tor}_i^R(A,B)=0$。要使这些 $\operatorname{Tor}$ 群消失，只需 $f,g$ 中有一个平坦。

## 补充

### 张量积后的列正合，原来的列也正合吗？

**非零模的检验.** 设 $M$ 是平坦 $R$-模。若要从张量积后的正合性反推原列正合，每个非零模 $N$ 都必须满足 $N\otimes_R M\ne0$，否则 $0\to N\to0$ 就给出反例。满足这项条件的平坦模称为[[faithfully-flat|忠实平坦模]]。

反过来，设 $L'\xrightarrow{u} L\xrightarrow{v}L''$ 与这样的 $M$ 作张量积后在中间正合。记 $u_M=u\otimes\operatorname{id}_M$，对 $v$ 也用同样的记号。平坦性保证张量积保持核与像，因而
$$
\operatorname{im}(vu)\otimes_R M\cong\operatorname{im}(v_Mu_M)=0.
$$
于是 $vu=0$，可以取商 $H=\ker v/\operatorname{im}u$。再用一次正合性，
$$
H\otimes_R M\cong\ker v_M/\operatorname{im}u_M=0,
$$
故 $H=0$，原列在中间正合。

**极大理想处的纤维.** 只需对每个极大理想 $\mathfrak m$ 检验 $M/\mathfrak mM\ne0$。事实上，任取 $0\ne x\in N$，它的零化子 $I$ 包含在某个极大理想 $\mathfrak m$ 中。将 $R/I\cong Rx\hookrightarrow N$ 和 $R/I\twoheadrightarrow R/\mathfrak m$ 与 $M$ 作张量积，得到
$$
N\otimes_R M\ \hookleftarrow\ M/IM\ \twoheadrightarrow\ M/\mathfrak mM.
$$
右端非零，中间和左端就都非零。反向只需取 $N=R/\mathfrak m$。

**整数上的例子.** $\mathbb Q$ 虽然平坦，对每个素数 $p$ 却都有 $\mathbb Q/p\mathbb Q=0$。改取
$$
M=\mathbb Z[1/2]\oplus\mathbb Z[1/3].
$$
没有素数能同时整除 $2$ 和 $3$，所以至少有一个直和项模 $p$ 后仍非零，故 $M$ 忠实平坦。

![整数环的素谱上，D(2) 和 D(3) 各遗漏一个不同的闭点，有理数域的谱只映到泛点。](#fig-3)
*末列的 $p$ 代表任意大于 $5$ 的素数，空圈表示不在像里的点。$D(2)$ 与 $D(3)$ 合起来覆盖整个素谱，而 $\operatorname{Spec}\mathbb Q$ 的像只有泛点。*

# flatness

Does tensoring with a fixed module preserve injections? Multiplication by $2$ on the integers is injective, but after tensoring with $\mathbb F_2$ it becomes zero.
$$
\mathbb Z\xrightarrow{\cdot2}\mathbb Z
\qquad\longmapsto\qquad
\mathbb F_2\xrightarrow{0}\mathbb F_2.
$$
A module is flat if tensoring with it preserves every injection. Thus $\mathbb F_2$ is not flat over $\mathbb Z$.

## Definition

Let $R$ be a commutative ring. An $R$-module $M$ is **flat** if for every injection $\iota\colon N'\to N$ of $R$-modules, the map
$$
\iota\otimes\operatorname{id}_M\colon N'\otimes_R M\longrightarrow N\otimes_R M
$$
is injective.

A map of commutative rings $R\to B$ is **flat** if $B$ is flat as an $R$-module via this map.

A morphism of schemes $f\colon X\to S$ is **flat** if for each $x\in X$ the local ring map
$$
\mathcal O_{S,f(x)}\longrightarrow\mathcal O_{X,x}
$$
is flat.

## Examples

**The inclusion of the origin.** Replace the integers by the polynomial ring $k[t]$ over a field $k$, and multiplication by $2$ by multiplication by $t$. Tensoring with $k[t]/(t)$ turns this injection into the zero map on $k$. The quotient map evaluates polynomials at $t=0$, so it corresponds to the closed immersion
$$
\operatorname{Spec} k\hookrightarrow\mathbb A^1_k.
$$
Even after localizing at the origin, multiplication by $t$ is injective and becomes zero upon reduction modulo $t$. Thus this immersion is not flat.

**Localizations.** Tensoring with $S^{-1}R$ amounts to [[ring-localization|localization]] at the multiplicative subset $S$. Localization preserves injections, so $S^{-1}R$ is flat. For instance, $\mathbb Q$ is flat over $\mathbb Z$. This example also shows that a flat module need not be projective.

Indeed, every rational number is divisible by every positive integer. Its image under a homomorphism $\mathbb Q\to\mathbb Z$ must have the same property, so the image is zero. Applying this to each coordinate shows that every map from $\mathbb Q$ to a free abelian group vanishes. If $\mathbb Q$ were projective, it would embed in such a group.

**Free and projective modules.** Tensoring with a free module takes a direct sum of copies of the given map and thus preserves injections. The same holds for any direct summand of a free module, so projective modules are flat.

## Properties

**Equivalent characterizations.** For every $R$-module $M$, the functor $(-)\otimes_R M$ preserves cokernels. To check that a [[exact-sequence|short exact sequence]]
$$
0\to N'\xrightarrow{\iota}N\to N''\to0
$$
remains exact after tensoring, it therefore suffices to check that the map on the left stays injective. Every injection fits into such a sequence, so $M$ is flat precisely when this functor is exact.

To see where a kernel could arise on the left, look one term further back in the long exact sequence of $\operatorname{Tor}$.

![The connecting map goes from the first Tor group to N' tensored with M, followed by the map induced by iota.](#fig-1)
*Exactness gives $\ker(\iota\otimes\operatorname{id}_M)=\operatorname{im}\delta$.*

If $\operatorname{Tor}_1^R(N'',M)=0$ for every $N''$, this kernel always vanishes. Conversely, given $N''$, choose a free module $N$ surjecting onto it. Then $\operatorname{Tor}_1^R(N,M)=0$, so $\delta$ is injective. If $M$ is flat, the image of $\delta$ is also zero, giving $\operatorname{Tor}_1^R(N'',M)=0$. In fact, tensoring with a flat module preserves exactness of free resolutions, so all positive $\operatorname{Tor}$ groups vanish.

**The finitely generated ideal criterion.** To test flatness, it suffices to consider inclusions of finitely generated ideals $I\subseteq R$. The map to test for injectivity is multiplication
$$
\mu_I\colon I\otimes_R M\longrightarrow M,\qquad a\otimes m\longmapsto am.
$$
Every ideal is a filtered union of finitely generated ideals. Tensor products commute with filtered colimits and filtered colimits of modules are exact, so the condition gives injectivity for every ideal $I$. Setting $N=R$ and $N'=I$ in the diagram gives
$$
\operatorname{Tor}_1^R(R/I,M)\cong\ker\mu_I=0.
$$

If $P$ is generated by $x_1,\ldots,x_r$, put $P_j=Rx_1+\cdots+Rx_j$ and $P_0=0$. Each step adds one generator, so the image of $x_j$ generates $P_j/P_{j-1}$, which is therefore isomorphic to some $R/I$. The exact sequence
$$
\operatorname{Tor}_1^R(P_{j-1},M)\to\operatorname{Tor}_1^R(P_j,M)\to\operatorname{Tor}_1^R(P_j/P_{j-1},M)
$$
gives $\operatorname{Tor}_1^R(P,M)=0$ by induction. Every module is a filtered union of finitely generated submodules, and $\operatorname{Tor}_1$ commutes with filtered colimits, so the conclusion holds for all modules.

**Torsion-freeness and flatness.** Over a principal ideal domain, identify a nonzero ideal $(a)$ with $R$ via $R\xrightarrow{\cdot a}(a)$. Then $\mu_{(a)}$ is multiplication by $a$ on $M$. Thus flatness is equivalent to torsion-freeness in this case.

For a field $k$ and $R=k[x,y]$, the ideal $\mathfrak m=(x,y)$ is torsion-free as a submodule of a domain. But for $M=I=\mathfrak m$ the element
$$
x\otimes y-y\otimes x\in\ker\mu_{\mathfrak m}
$$
is nonzero. Its image in $(\mathfrak m/\mathfrak m^2)\otimes_k(\mathfrak m/\mathfrak m^2)$ is the difference of two distinct basis vectors. Hence $\mathfrak m$ is not flat.

**Extension of scalars and locality.** For any commutative $R$-algebra $B$ and any $B$-module $P$ there is a natural isomorphism
$$
P\otimes_B(B\otimes_R M)\cong P\otimes_R M.
$$
Hence if $M$ is flat over $R$, then $B\otimes_R M$ is flat over $B$. If two successive extensions of scalars preserve injections, so does their composite. Thus composites of flat ring maps are flat.

In particular, localizations of flat modules are flat. Conversely, suppose $M_{\mathfrak m}$ is flat over $R_{\mathfrak m}$ for every maximal ideal $\mathfrak m$. Then the kernel of the map in the definition vanishes after localization at every maximal ideal, so it vanishes.

## Connections

**Flat base change.** Let $g\colon S'\to S$ be flat and form the [[base-change-schemes|base change]] of a scheme morphism $f\colon X\to S$ along $g$.

![In this pullback square the horizontal maps are g' from X' to X and g from S' to S. The vertical maps are f' and f.](#fig-2)
*Here $X'=X\times_S S'$. The top map $g'$ is flat as the base change of $g$ along $f$.*

If $f$ is [[quasi-compact-and-quasi-separated|quasi-compact and quasi-separated]] and $\mathcal F$ is a [[quasi-coherent-sheaf|quasi-coherent sheaf]] on $X$, then for every $i\ge0$ the base change map is an isomorphism
$$
g^*R^if_*\mathcal F\xrightarrow{\sim} R^if'_*(g')^*\mathcal F.
$$

**[[tor-independence|Tor-independence]].** In the affine case $X=\operatorname{Spec}A$, $S=\operatorname{Spec}R$, $S'=\operatorname{Spec}B$, the derived fiber product has coordinate ring $A\otimes_R^{\mathbf L}B$. It agrees with the classical fiber product precisely when $\operatorname{Tor}_i^R(A,B)=0$ for every $i>0$. For this vanishing, it suffices that either $f$ or $g$ be flat.

## Supplements

### If a sequence is exact after tensoring, was it exact to begin with?

**Testing nonzero modules.** Let $M$ be a flat $R$-module. For tensoring with $M$ to reflect exactness, we must have $N\otimes_R M\ne0$ whenever $N\ne0$. Otherwise $0\to N\to0$ is a counterexample. A flat module with this property is [[faithfully-flat|faithfully flat]].

Conversely, suppose $L'\xrightarrow{u} L\xrightarrow{v}L''$ becomes exact at the middle term after tensoring with such an $M$. Write $u_M=u\otimes\operatorname{id}_M$, and similarly for $v$. Flatness ensures that tensoring preserves kernels and images, so
$$
\operatorname{im}(vu)\otimes_R M\cong\operatorname{im}(v_Mu_M)=0.
$$
Thus $vu=0$ and we can form $H=\ker v/\operatorname{im}u$. Applying exactness once more gives
$$
H\otimes_R M\cong\ker v_M/\operatorname{im}u_M=0.
$$
Hence $H=0$, so the original sequence is exact at the middle term.

**Fibers at maximal ideals.** It suffices to check $M/\mathfrak mM\ne0$ at every maximal ideal $\mathfrak m$. Indeed, choose $0\ne x\in N$. Its annihilator $I$ lies in some maximal ideal $\mathfrak m$. Tensoring $R/I\cong Rx\hookrightarrow N$ and $R/I\twoheadrightarrow R/\mathfrak m$ with $M$ gives
$$
N\otimes_R M\ \hookleftarrow\ M/IM\ \twoheadrightarrow\ M/\mathfrak mM.
$$
If the right term is nonzero, so are the middle and left terms. The converse follows by taking $N=R/\mathfrak m$.

**Examples over the integers.** Although $\mathbb Q$ is flat, $\mathbb Q/p\mathbb Q=0$ for every prime $p$. Consider instead
$$
M=\mathbb Z[1/2]\oplus\mathbb Z[1/3].
$$
No prime divides both $2$ and $3$, so at least one summand survives reduction modulo $p$. Thus $M$ is faithfully flat.

![On the prime spectrum of the integers, D(2) and D(3) omit different closed points. The spectrum of the rationals maps only to the generic point.](#fig-3)
*In the last column $p$ is any prime greater than $5$. Open circles mark the missing points. Together $D(2)$ and $D(3)$ cover the whole spectrum, whereas the image of $\operatorname{Spec}\mathbb Q$ consists only of the generic point.*

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=3em]
\operatorname{Tor}_1^R(N'',M)\arrow[r,"\delta",draw=red!70!black] & N'\otimes_R M \arrow[r,"{\iota\otimes\mathrm{id}_M}"] & N\otimes_R M
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[column sep=3em,row sep=2em]
X' \arrow[r,"g'"]\arrow[d,"f'"']\arrow[dr,phantom,"\lrcorner",very near start] & X\arrow[d,"f"] \\
S'\arrow[r,"g"'] & S
\end{tikzcd}
```

```tikz fig-3
\begin{tikzpicture}[x=1.06cm,y=0.8cm]
\foreach \i/\t in {1/{(0)},2/{(2)},3/{(3)},4/{(5)},5/{(p)}}{
\node at (\i,3.1){$\t$};
}
\node[left] at (0.46,2.18){$D(2)$};
\node[left] at (0.46,1.18){$D(3)$};
\node[left] at (0.46,0.18){$\operatorname{Spec}\mathbb Q$};
\foreach \i in {1,2,3,4,5}{
\foreach \j in {1,2}{\fill[teal!68!black](\i,{\j+0.18}) circle (3pt);}
\draw[red!68!black] (\i,0.18) circle (3pt);}
\foreach \x/\y in {2/2.18,3/1.18}{\draw[teal!68!black,fill=white,thick] (\x,\y) circle (3pt);}
\fill[red!68!black](1,0.18) circle (3pt);
\end{tikzpicture}
```
