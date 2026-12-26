+++
order = 10
catalog_order = 367
related = ["flatness", "fpqc-covering", "effective-descent", "ring-localization", "exact-sequence"]
tags = ["GYCP", "G9A6"]
passages = [
  { url = "/notes/sheaf-cohomology-as-sheafification/#faithfully-flat-descent", order = 56 },
]

[illustration]
model = "residues"
section = 2
zh = "选哪两个主开集，才能从两处的像确定原来的剩余类？"
en = "Which pair of principal opens lets us recover the original residue class?"
+++

# 忠实平坦

一个模局部化后为零，原来的模也一定为零吗？取 $M=\mathbb Z/2\mathbb Z$。让 $2$ 可逆后，$M$ 就变成了零模。但若让 $3$ 可逆，$M$ 并不改变，因为乘以 $3$ 在 $M$ 上就是恒等映射。

能否用这两次局部化共同检验一个交换群是否为零？两次局部化都保持正合列。如果每个非零交换群至少在一处局部化后仍非零，就说乘积环 $\mathbb Z[1/2]\times\mathbb Z[1/3]$ 在 $\mathbb Z$ 上**忠实平坦**。

## 定义

设 $A\to B$ 是交换环同态，记 $M_B=M\otimes_A B$。若 $B$ 作为 $A$-模[[flatness|平坦]]，且对每个 $A$-模 $M$ 都有
$$
M_B=0\quad\Longrightarrow\quad M=0,
$$
就称 $A\to B$ 为**忠实平坦同态**，也称 $B$ 为**忠实平坦 $A$-代数**。

若概形态射 $Y\to X$ 平坦，且在底空间上诱导满射，就称它**忠实平坦**。

## 例子

**两个主开集.** 对任意交换群 $M$，取 $B=\mathbb Z[1/2]\times\mathbb Z[1/3]$，有
$$
M_B\cong M[1/2]\times M[1/3].
$$
若 $m\in M$ 在两边的像都为零，就有 $r,s\ge0$ 使 $2^r m=3^s m=0$。由于 $2^r$ 与 $3^s$ 互素，Bézout 等式给出 $m=0$。这两个局部化都平坦，所以 $\mathbb Z\to B$ 忠实平坦。

![D(2) 漏掉闭点 (2)，D(3) 漏掉闭点 (3)，每个点都在至少一片中。](#fig-1)
*红色空圈标出各片遗漏的点。两片合起来覆盖 $\operatorname{Spec}\mathbb Z$。*

**两种完备化.** 设 $(A,\mathfrak m)$ 是 Noether 局部环。它的 $\mathfrak m$-进完备化 $A\to\widehat A$ 平坦，且 $\widehat A/\mathfrak m\widehat A\cong A/\mathfrak m\ne0$。由下文的极大理想判据，这个同态忠实平坦。

对域 $k$，多项式环的 $(x)$-进完备化 $k[x]\to k[[x]]$ 也平坦。但 $x-1$ 在 $k[[x]]$ 中可逆，所以非零模 $k[x]/(x-1)$ 经纯量扩张后变为零。

**尖点的正规化.** 反过来，素谱上一个点也不漏，能否保证平坦？取 $A=k[t^2,t^3]$，$B=k[t]$。在 $t^2$ 可逆处，$t=t^3/t^2$。剩下的原点也只有一个原像。又因 $A\to B$ 有限，素谱上的连续双射是闭映射，因而是同胚。

由于 $t\notin A$，有 $t^3\notin t^2A$。所以 $t^3$ 在 $A/t^2A$ 中的类非零，但乘以 $t^2$ 或 $t^3$ 都得零。因此有单射
$$
k=A/(t^2,t^3)\hookrightarrow A/t^2A,\qquad 1\longmapsto[t^3].
$$
与 $B$ 作张量积后，两端都变成 $B/(t^2)$。由于此时 $t^3=t\cdot t^2$，所得映射是零映射，故 $A\to B$ 不平坦。

**模 $6$ 的余数.** 回到整数环上的两个主开集。取 $M=\mathbb Z/6\mathbb Z$，一个元素在 $D(2)$ 和 $D(3)$ 上的像分别是它模 $3$ 和模 $2$ 的余数。若把其中一片换成 $D(6)$，在这片上整个模都变为零。

## 性质

**等价刻画.** 设 $A\to B$ 平坦，下列条件都与忠实平坦等价。

1. [[extension-of-scalars|纯量扩张]]是忠实函子。换言之，若 $A$-模同态 $u$ 满足 $u_B=u\otimes\operatorname{id}_B=0$，则 $u=0$。

2. 任意 $A$-模序列 $L\to M\to N$ 在 $M$ 处正合，当且仅当 $L_B\to M_B\to N_B$ 在 $M_B$ 处正合。

3. [[prime-spectrum|素谱]]上的映射 $\operatorname{Prim}(B)\to\operatorname{Prim}(A)$ 满射。

4. 对每个极大理想 $\mathfrak m\subset A$，都有 $B/\mathfrak m B\ne0$。

平坦性保证纯量扩张保持核与像。于是检验同态是否为零只需检验它的像是否为零。检验正合性时，先检验复合是否为零，再检验中间的同调模是否为零。反过来，取 $M$ 的恒等映射或序列 $0\to M\to0$，就从前两条中的任一条得到定义中的条件。后两条的证明见补充。

同理，若 $A\to B$ 忠实平坦，要判断 $u$ 是否为同构，只需判断 $u_B$ 是否为同构。对 $u$ 的核和余核分别用一次零模判据即可。

**Amitsur 复形的前几项.** 设 $A\to B$ 忠实平坦。对任意 $M$，自然映射 $\eta_M\colon M\to M_B$，$m\mapsto m\otimes1$ 是单射。事实上，再与 $B$ 作张量积后，它有左逆
$$
M_B\otimes_A B\longrightarrow M_B,\qquad m\otimes b\otimes c\longmapsto m\otimes bc.
$$
再由正合性判据可知 $\eta_M$ 是单射。取 $M=A$，得到 $A\to B$ 是单射。

原来的元素由它的像唯一确定。反过来，$M_B$ 中哪些元素来自 $M$？考虑两种插入单位元的方法。
$$
\begin{aligned}
d^0(m\otimes b)&=m\otimes1\otimes b,\\
d^1(m\otimes b)&=m\otimes b\otimes1.
\end{aligned}
$$
若 $x$ 来自 $M$，显然 $d^0x=d^1x$。反过来，设两者相等，记 $Q=M_B/\eta_M(M)$。对等式两边的前两个因子取商，得到 $Q\otimes_A B$ 中的等式 $0=[x]\otimes1$。由于 $\eta_Q$ 是单射，$[x]=0$。这就证明了下列序列正合。
$$
0\to M\xrightarrow{\eta_M}M_B\xrightarrow{d^0-d^1}M_B\otimes_A B.
$$

**基变换与下降.** 忠实平坦同态的复合仍忠实平坦。若 $A\to B$ 忠实平坦，沿任意 $A\to C$ 作基变换所得的 $C\to B\otimes_A C$ 也忠实平坦，因为对 $C$-模 $P$ 有
$$
P\otimes_C(B\otimes_A C)\cong P\otimes_A B.
$$
此外，$A$-模 $M$ 的平坦性、有限生成性和有限表现性都可以在忠实平坦的纯量扩张后检验。

## 关联

**忠实平坦下降.** 在仿射景上取有限族平坦同态 $A\to B_i$。若相应的素谱联合覆盖 $\operatorname{Prim}(A)$，就得到 [[fpqc-covering|fpqc 覆盖]]。此时 $A\to B=\prod_i B_i$ 忠实平坦，每个 $A\to B_i$ 却未必如此，开头的两个局部化就是例子。

给定 $B$-模 $N$，要把它下降到 $A$ 上，就要比较它沿两个典范同态 $p_1,p_2\colon B\to B\otimes_A B$ 作纯量扩张所得的模。记 $p_1(b)=b\otimes1$、$p_2(b)=1\otimes b$。选定 $B\otimes_A B$-线性同构
$$
\alpha\colon p_1^*N\xrightarrow{\sim}p_2^*N.
$$
在 $B\otimes_A B\otimes_A B$ 上，记从第 $i$ 个因子扩张得到的模为 $N_i$，沿第 $i,j$ 个因子扩张得到的比较同构为 $\alpha_{ij}$。

![在三重交叠上，从第一份模经第二份到第三份的比较等于直接比较。](#fig-2)
*三角形交换就是上闭链条件 $\alpha_{23}\circ\alpha_{12}=\alpha_{13}$。*

模满足[[effective-descent|有效下降]]。若上闭链条件成立，就存在 $A$-模 $M$ 和同构 $M_B\cong N$，使 $M_B$ 的典范比较对应于 $\alpha$。对交换代数也成立，因而可以下降仿射态射。

**Čech 下降.** 若 $\mathcal F$ 是生象值或范畴值预层，则它沿覆盖 $Y\to X$ 满足下降，是指由 Čech 脉诱导的比较映射为等价
$$
\mathcal F(X)\xrightarrow{\simeq}\lim_{[n]\in\mathbb{\Delta}}\mathcal F(Y^{\times_X(n+1)}).
$$

## 补充

### 为什么平坦时只需检验极大理想处的纤维？

**从剩余域到素谱.** 若 $A\to B$ 忠实平坦，对每个素理想 $\mathfrak p$，[[residue-field|剩余域]] $\kappa(\mathfrak p)$ 非零，故纤维环 $B\otimes_A\kappa(\mathfrak p)$ 非零。它有素理想，因而 $B$ 中有素理想收缩到 $\mathfrak p$。若素谱上的映射满射，每个极大理想 $\mathfrak m$ 上方都有素理想 $\mathfrak q$，故 $\mathfrak m B\subseteq\mathfrak q\ne B$，即 $B/\mathfrak m B\ne0$。

**反过来检验非零模.** 设 $B$ 在 $A$ 上平坦，且所有极大理想处的纤维环都非零。任取 $0\ne x\in M$，令 $I=\operatorname{Ann}_A(x)$。这个真理想包含在某个极大理想 $\mathfrak m$ 中。将包含映射 $\iota\colon A/I\cong Ax\hookrightarrow M$ 和商映射 $\pi\colon A/I\twoheadrightarrow A/\mathfrak m$ 与 $B$ 作张量积。

![从 B/IB 到 M_B 的单射与到 B/mB 的满射有同一个起点。](#fig-3)
*左边的满射由张量积的右正合性得到。横向映射仍是单射，这一步用到了平坦性。*

左下角非零，所以左上角也非零。于是 $M_B\ne0$。这里没有要求 $M$ 有限生成。

**去掉平坦性.** 取素数 $p$，令 $A=\mathbb Z_{(p)}$，$B=\mathbb Q\times\mathbb F_p$。素谱上的映射是双射，两点分别映到 $(0)$ 与 $pA$。但在非零模 $M=\mathbb Q/A$ 中，每个元素都被 $p$ 的某次幂零化，乘以 $p$ 又是满射，所以
$$
M\otimes_A B\cong (M\otimes_A\mathbb Q)\times(M/pM)=0.
$$
由 $[1/p]$ 生成的子模 $\mathbb F_p$ 经纯量扩张后仍非零，嵌入 $\mathbb F_p\hookrightarrow M$ 却变为零映射。上图中横向映射的单射性正是在这里失效。

# faithfully flat

If a module becomes zero after localization, was it zero to begin with? Take $M=\mathbb Z/2\mathbb Z$. Inverting $2$ kills $M$. Inverting $3$ leaves it unchanged, since multiplication by $3$ acts as the identity on $M$.

Can the two localizations together detect whether an arbitrary abelian group is zero? Each preserves exact sequences. If every nonzero group stays nonzero under at least one of them, we say that the product ring $\mathbb Z[1/2]\times\mathbb Z[1/3]$ is **faithfully flat** over $\mathbb Z$.

## Definition

Let $A\to B$ be a map of commutative rings and write $M_B=M\otimes_A B$. The map is **faithfully flat** if $B$ is [[flatness|flat]] over $A$ and every $A$-module $M$ satisfies
$$
M_B=0\quad\Longrightarrow\quad M=0,
$$
in which case $B$ is a **faithfully flat $A$-algebra**.

A morphism of schemes $Y\to X$ is **faithfully flat** if it is flat and surjective on underlying topological spaces.

## Examples

**Two principal opens.** For an abelian group $M$ and $B=\mathbb Z[1/2]\times\mathbb Z[1/3]$, we have
$$
M_B\cong M[1/2]\times M[1/3].
$$
If $m\in M$ vanishes in both factors, then $2^r m=3^s m=0$ for some $r,s\ge0$. Since $2^r$ and $3^s$ are coprime, Bézout's identity gives $m=0$. Both localizations are flat, so $\mathbb Z\to B$ is faithfully flat.

![The point (2) is missing from D(2) and (3) from D(3). Every point belongs to at least one of the two opens.](#fig-1)
*Red open circles mark the missing points. Together the two opens cover $\operatorname{Spec}\mathbb Z$.*

**Two completions.** For a Noetherian local ring $(A,\mathfrak m)$ the $\mathfrak m$-adic completion $A\to\widehat A$ is flat and $\widehat A/\mathfrak m\widehat A\cong A/\mathfrak m\ne0$. By the maximal ideal criterion below, this map is faithfully flat.

For a field $k$, the $(x)$-adic completion $k[x]\to k[[x]]$ is also flat. But $x-1$ is a unit in $k[[x]]$, so extension of scalars kills the nonzero module $k[x]/(x-1)$.

**Normalizing a cusp.** Can surjectivity on prime spectra guarantee flatness? Let $A=k[t^2,t^3]$ and $B=k[t]$. Where $t^2$ is invertible, we recover $t=t^3/t^2$. The remaining point, the origin, has just one preimage. Since $A\to B$ is finite, the continuous bijection on spectra is closed and hence a homeomorphism.

Since $t\notin A$, we have $t^3\notin t^2A$. Its class in $A/t^2A$ is therefore nonzero, but both $t^2$ and $t^3$ annihilate it. Thus there is an injection
$$
k=A/(t^2,t^3)\hookrightarrow A/t^2A,\qquad 1\longmapsto[t^3].
$$
Tensoring with $B$ turns both modules into $B/(t^2)$. Now $t^3=t\cdot t^2$, so the resulting map is zero and $A\to B$ is not flat.

**Residues modulo $6$.** Return to the two principal opens over the integers. An element of $M=\mathbb Z/6\mathbb Z$ restricts to its residues modulo $3$ and $2$ on $D(2)$ and $D(3)$, respectively. If we replace either open by $D(6)$, the entire module vanishes on that open.

## Properties

**Equivalent characterizations.** Suppose $A\to B$ is flat. Each condition below is equivalent to faithful flatness.

1. [[extension-of-scalars|Extension of scalars]] is faithful. In other words, if an $A$-module map $u$ satisfies $u_B=u\otimes\operatorname{id}_B=0$, then $u=0$.

2. A sequence of $A$-modules $L\to M\to N$ is exact at $M$ if and only if $L_B\to M_B\to N_B$ is exact at $M_B$.

3. The map $\operatorname{Prim}(B)\to\operatorname{Prim}(A)$ on [[prime-spectrum|prime spectra]] is surjective.

4. For every maximal ideal $\mathfrak m\subset A$ we have $B/\mathfrak m B\ne0$.

Flatness ensures that extension of scalars preserves kernels and images. To test vanishing of a map, test vanishing of its image. For exactness, first test whether the composite vanishes, then whether the middle homology vanishes. Conversely, the identity of $M$ or the sequence $0\to M\to0$ recovers the condition in the definition from the first or second criterion, respectively. The supplement proves the last two criteria.

Likewise, if $A\to B$ is faithfully flat, $u$ is an isomorphism precisely when $u_B$ is, as one sees by testing its kernel and cokernel.

**The first terms of the Amitsur complex.** Let $A\to B$ be faithfully flat. For every $M$, the natural map $\eta_M\colon M\to M_B$ sending $m$ to $m\otimes1$ is injective. Indeed, after tensoring once more with $B$, it has a left inverse
$$
M_B\otimes_A B\longrightarrow M_B,\qquad m\otimes b\otimes c\longmapsto m\otimes bc.
$$
The exactness criterion gives injectivity of $\eta_M$. Taking $M=A$ shows that $A\to B$ is injective.

An element of $M$ is therefore determined by its image. Which elements of $M_B$ come from $M$? Consider the two ways to insert a unit.
$$
\begin{aligned}
d^0(m\otimes b)&=m\otimes1\otimes b,\\
d^1(m\otimes b)&=m\otimes b\otimes1.
\end{aligned}
$$
If $x$ comes from $M$, then $d^0x=d^1x$. Conversely, suppose these agree and put $Q=M_B/\eta_M(M)$. Applying the quotient map to the first two factors gives $0=[x]\otimes1$ in $Q\otimes_A B$. Since $\eta_Q$ is injective, $[x]=0$. This proves exactness of
$$
0\to M\xrightarrow{\eta_M}M_B\xrightarrow{d^0-d^1}M_B\otimes_A B.
$$

**Base change and descent.** Composites of faithfully flat maps are faithfully flat. Base change along any $A\to C$ also preserves faithful flatness of $A\to B$, since for every $C$-module $P$ we have
$$
P\otimes_C(B\otimes_A C)\cong P\otimes_A B.
$$
Flatness, finite generation and finite presentation of an $A$-module $M$ can each be checked after faithfully flat extension of scalars.

## Connections

**Faithfully flat descent.** On the affine site, a finite family of flat maps $A\to B_i$ gives an [[fpqc-covering|fpqc covering]] if the prime spectra jointly cover $\operatorname{Prim}(A)$. Then $A\to B=\prod_i B_i$ is faithfully flat, even if the individual maps are not, as in the opening example.

To descend a $B$-module $N$ to $A$, compare its extensions along the two maps $p_1,p_2\colon B\to B\otimes_A B$ given by $p_1(b)=b\otimes1$ and $p_2(b)=1\otimes b$. Choose a $B\otimes_A B$-linear isomorphism
$$
\alpha\colon p_1^*N\xrightarrow{\sim}p_2^*N.
$$
Over $B\otimes_A B\otimes_A B$, write $N_i$ for the extension along the $i$th factor and $\alpha_{ij}$ for the isomorphism induced by $\alpha$ using factors $i,j$.

![On the triple overlap, comparing the first module with the third through the second agrees with the direct comparison.](#fig-2)
*The triangle commutes precisely when the cocycle condition $\alpha_{23}\circ\alpha_{12}=\alpha_{13}$ holds.*

We have [[effective-descent|effective descent]] for modules. If the cocycle condition holds, there are an $A$-module $M$ and an isomorphism $M_B\cong N$ identifying the canonical comparison on $M_B$ with $\alpha$. The same holds for commutative algebras and hence for affine morphisms.

**Čech descent.** An anima-valued or category-valued presheaf $\mathcal F$ satisfies descent along a cover $Y\to X$ if the comparison map induced by the Čech nerve is an equivalence
$$
\mathcal F(X)\xrightarrow{\simeq}\lim_{[n]\in\mathbb{\Delta}}\mathcal F(Y^{\times_X(n+1)}).
$$

## Supplements

### Why do the fibers at maximal ideals suffice in the flat case?

**From residue fields to prime spectra.** If $A\to B$ is faithfully flat, then for every prime $\mathfrak p$ its [[residue-field|residue field]] $\kappa(\mathfrak p)$ is nonzero, hence so is the fiber ring $B\otimes_A\kappa(\mathfrak p)$. A prime of this ring gives a prime of $B$ contracting to $\mathfrak p$. If the map on spectra is surjective, each maximal ideal $\mathfrak m$ has a prime $\mathfrak q$ above it. Hence $\mathfrak m B\subseteq\mathfrak q\ne B$, giving $B/\mathfrak m B\ne0$.

**Detecting nonzero modules.** Conversely, suppose $B$ is flat over $A$ and the fiber rings at all maximal ideals are nonzero. Choose $0\ne x\in M$ and put $I=\operatorname{Ann}_A(x)$. This proper ideal lies in a maximal ideal $\mathfrak m$. Tensor the inclusion $\iota\colon A/I\cong Ax\hookrightarrow M$ and the quotient $\pi\colon A/I\twoheadrightarrow A/\mathfrak m$ with $B$.

![The injection into the extended module and the surjection onto the closed fiber both start at B/IB.](#fig-3)
*Right exactness gives the vertical surjection. Flatness ensures the horizontal map is still injective.*

The lower left term is nonzero, so the upper left term is nonzero as well. Thus $M_B\ne0$ without any finite generation assumption on $M$.

**Without flatness.** For a prime $p$, take $A=\mathbb Z_{(p)}$ and $B=\mathbb Q\times\mathbb F_p$. The map on prime spectra is bijective, with the two points mapping to $(0)$ and $pA$. But every element of $M=\mathbb Q/A$ is killed by a power of $p$, and multiplication by $p$ is surjective. Thus
$$
M\otimes_A B\cong (M\otimes_A\mathbb Q)\times(M/pM)=0.
$$
The submodule $\mathbb F_p$ generated by $[1/p]$ remains nonzero after extension of scalars, yet the inclusion $\mathbb F_p\hookrightarrow M$ becomes the zero map. This is exactly where injectivity of the horizontal map fails.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[scale=0.95]
  \node[anchor=east, teal!65!black] at (-2.75, 1.85) {$D(2)=\operatorname{Spec}\mathbb{Z}[1/2]$};
  \draw[thick, teal!65!black] (-2.55, 1.85) -- (2.95, 1.85);
  \node[anchor=east, teal!65!black] at (-2.75, 1.00) {$D(3)=\operatorname{Spec}\mathbb{Z}[1/3]$};
  \draw[thick, teal!65!black] (-2.55, 1.00) -- (2.95, 1.00);
  \node[anchor=east, black!80] at (-2.75, 0) {$\operatorname{Spec}\mathbb{Z}$};
  \draw[thick, black!75] (-2.55, 0) -- (2.95, 0);
  \draw[-stealth, dashed, teal!65!black] (-2.0, 0.90) -- (-2.0, 0.12);
  \draw[-stealth, dashed, teal!65!black] (-0.7, 1.75) .. controls (-0.42, 1.00) .. (-0.7, 0.12);
  \draw[-stealth, dashed, teal!65!black] (0.6, 0.90) -- (0.6, 0.12);
  \draw[-stealth, dashed, teal!65!black] (2.4, 0.90) -- (2.4, 0.12);
  \filldraw[fill=white, draw=red!62!black, thick] (-2.0, 1.85) circle (2.2pt);
  \node[red!62!black] at (-2.0, 2.22) {$\text{遗漏}$};
  \fill[teal!65!black] (-0.7, 1.85) circle (2.0pt);
  \fill[teal!65!black] (0.6, 1.85) circle (2.0pt);
  \fill[teal!65!black] (2.4, 1.85) circle (2.0pt);
  \fill[teal!65!black] (-2.0, 1.00) circle (2.0pt);
  \filldraw[fill=white, draw=red!62!black, thick] (-0.7, 1.00) circle (2.2pt);
  \fill[teal!65!black] (0.6, 1.00) circle (2.0pt);
  \fill[teal!65!black] (2.4, 1.00) circle (2.0pt);
  \fill[black!80] (-2.0, 0) circle (2.0pt);
  \node at (-2.0, -0.38) {$(2)$};
  \fill[black!80] (-0.7, 0) circle (2.0pt);
  \node at (-0.7, -0.38) {$(3)$};
  \fill[black!80] (0.6, 0) circle (2.0pt);
  \node at (0.6, -0.38) {$(5)$};
  \node at (1.5, -0.38) {$\cdots$};
  \filldraw[fill=teal!8, draw=black!80, thick] (2.4, 0) circle (2.2pt);
  \node at (2.4, -0.38) {$(0)$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[scale=0.95]
  \node[anchor=east, teal!65!black] at (-2.75, 1.85) {$D(2)=\operatorname{Spec}\mathbb{Z}[1/2]$};
  \draw[thick, teal!65!black] (-2.55, 1.85) -- (2.95, 1.85);
  \node[anchor=east, teal!65!black] at (-2.75, 1.00) {$D(3)=\operatorname{Spec}\mathbb{Z}[1/3]$};
  \draw[thick, teal!65!black] (-2.55, 1.00) -- (2.95, 1.00);
  \node[anchor=east, black!80] at (-2.75, 0) {$\operatorname{Spec}\mathbb{Z}$};
  \draw[thick, black!75] (-2.55, 0) -- (2.95, 0);
  \draw[-stealth, dashed, teal!65!black] (-2.0, 0.90) -- (-2.0, 0.12);
  \draw[-stealth, dashed, teal!65!black] (-0.7, 1.75) .. controls (-0.42, 1.00) .. (-0.7, 0.12);
  \draw[-stealth, dashed, teal!65!black] (0.6, 0.90) -- (0.6, 0.12);
  \draw[-stealth, dashed, teal!65!black] (2.4, 0.90) -- (2.4, 0.12);
  \filldraw[fill=white, draw=red!62!black, thick] (-2.0, 1.85) circle (2.2pt);
  \node[red!62!black] at (-2.0, 2.22) {$\text{missed}$};
  \fill[teal!65!black] (-0.7, 1.85) circle (2.0pt);
  \fill[teal!65!black] (0.6, 1.85) circle (2.0pt);
  \fill[teal!65!black] (2.4, 1.85) circle (2.0pt);
  \fill[teal!65!black] (-2.0, 1.00) circle (2.0pt);
  \filldraw[fill=white, draw=red!62!black, thick] (-0.7, 1.00) circle (2.2pt);
  \fill[teal!65!black] (0.6, 1.00) circle (2.0pt);
  \fill[teal!65!black] (2.4, 1.00) circle (2.0pt);
  \fill[black!80] (-2.0, 0) circle (2.0pt);
  \node at (-2.0, -0.38) {$(2)$};
  \fill[black!80] (-0.7, 0) circle (2.0pt);
  \node at (-0.7, -0.38) {$(3)$};
  \fill[black!80] (0.6, 0) circle (2.0pt);
  \node at (0.6, -0.38) {$(5)$};
  \node at (1.5, -0.38) {$\cdots$};
  \filldraw[fill=teal!8, draw=black!80, thick] (2.4, 0) circle (2.2pt);
  \node at (2.4, -0.38) {$(0)$};
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzcd}[column sep=1.7em,row sep=2.5em]
&N_2\arrow[dr,"\alpha_{23}"]&\\
N_1\arrow[ur,"\alpha_{12}"]\arrow[rr,"\alpha_{13}"']&&N_3
\end{tikzcd}
```

```tikz fig-3
\begin{tikzcd}[column sep=3.6em,row sep=2.5em]
B/IB\arrow[r,hook,"\iota_B"]\arrow[d,two heads,"\pi_B"']& M_B\\
B/\mathfrak m B\ne0&
\end{tikzcd}
```
