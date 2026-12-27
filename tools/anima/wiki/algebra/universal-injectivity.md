+++
order = 38
keywords = ["纯单射", "pure monomorphism", "Cohn 判据", "Cohn's criterion", "泛单性"]
tags = ["GL25", "GKE5", "GNG7", "GB2X", "GX37", "GMMW"]
catalog_order = 212
related = ["tensor-product", "flatness", "extension-of-scalars", "square-zero-extension", "exact-sequence", "faithfully-flat", "cokernel"]
glossary = ["I:universal injectivity"]

[[references]]
author = "The Stacks Project Authors"
title = "Universally injective module maps"
url = "https://stacks.math.columbia.edu/tag/058H"
lang = "en"
locators = [{ locator = "Theorem 10.82.3 and Lemma 10.82.4 (Tag 058H)" }]

[[references]]
author = "The Stacks Project Authors"
title = "Universally injective morphisms"
url = "https://stacks.math.columbia.edu/tag/01S3"
lang = "en"
locators = [{ locator = "Definition 29.10.1 (Tag 01S3)" }]

[[references]]
author = "The Stacks Project Authors"
title = "Faithfully flat descent"
url = "https://stacks.math.columbia.edu/tag/03O6"
lang = "en"
locators = [{ locator = "Lemmas 59.16.3–4 (Tag 03O6)" }]
+++

# 泛单

乘以 $2$ 给出从 $\mathbb Z$ 到自身的单射。沿 $\mathbb Z\to\mathbb F_2$ 作[[extension-of-scalars|纯量扩张]]，便得到零映射。

![取模与乘以二交换，下面一行是零映射。](#fig-1)
*模 $2$ 后，$\bar 0$ 和 $\bar 1$ 仍是不同的元素，乘以 $2$ 却都得到 $\bar 0$。*

一条模同态若在任意纯量扩张后仍是单射，就称它**泛单**。

## 定义

设 $R$ 是交换环，$f\colon M\to N$ 是 $R$-模同态。对交换 $R$-代数 $S$，记 $f_S=f\otimes_R\operatorname{id}_S$，即
$$
\begin{aligned}
f_S\colon M\otimes_R S &\to N\otimes_R S,\\
m\otimes s &\mapsto f(m)\otimes s.
\end{aligned}
$$
若对每个这样的 $S$，$f_S$ 都是单射，就称 $f$ **泛单**，也称 $f$ 是**纯单射**。

## 等价刻画

**与任意模作张量积.** 取 $S=R$ 可知，泛单的 $f$ 本身是单射。定义还要求 $S$ 有乘法。如果把 $S$ 换成任意 $R$-模 $Q$，映射 $f_Q=f\otimes_R\operatorname{id}_Q$ 还会是单射吗？

把 $Q$ 作为直和项放进分裂的[[square-zero-extension|平方为零扩张]] $S=R\oplus Q$。这里的乘法为
$$
(r,q)(r',q')=(rr',rq'+r'q).
$$
于是 $f_S$ 作为 $R$-模同态分解如下。

![竖直同构将上方的纯量扩张分解为原映射与其张量积的直和。](#fig-2)
*$f_S$ 若是单射，下方直和的第二项 $f_Q$ 也必是单射。*

反过来，若每个 $f_Q$ 都是单射，取 $Q$ 为任意 $R$-代数的底层模，就得到定义中的条件。

还可以把检验范围缩小到[[finite-presentation|有限表现]]的 $Q$。每个模都是有限表现模的[[filtered-colimit|滤过余极限]]，[[tensor-product|张量积]]与滤过余极限交换，模的滤过余极限又保持单射。

**Cohn 判据.** 设 $f$ 是包含映射 $M\hookrightarrow N$。有限表现模都可以写成有限矩阵的[[cokernel|余核]]。如果把这个矩阵看成线性方程组的系数矩阵，$f_Q$ 的单射性说明了什么？

取 $R$ 上的 $m\times n$ 矩阵 $A$，令 $Q=\operatorname{coker}(A\colon R^n\to R^m)$。由张量积的右正合性，有下列交换图。

![两边的张量积分别同构于 M 和 N 的 m 次幂对矩阵 A 的像取商。下边的映射由包含诱导。](#fig-cohn)
*对 $b\in M^m$，它的类在右下角为零，恰好说 $Ax=b$ 在 $N$ 中有解。在左下角为零则表示在 $M$ 中有解。*

因此 $M\hookrightarrow N$ 泛单，当且仅当每个常数项在 $M$ 中的有限线性方程组，只要在 $N$ 中有解，就在 $M$ 中有解。用矩阵写就是对所有这样的 $A$ 都有
$$
M^m\cap AN^n=AM^n.
$$

把开头乘以 $2$ 的映射看成包含 $2\mathbb Z\hookrightarrow\mathbb Z$。方程 $2x=2$ 的右端属于 $2\mathbb Z$，但它的唯一整数解 $x=1$ 不在 $2\mathbb Z$ 中。

## 例子

**乘以环中的元素.** 更一般地，对 $a\in R$，乘以 $a$ 的映射 $R\to R$ 泛单当且仅当 $a$ 可逆。事实上，沿 $R\to R/(a)$ 作纯量扩张后得到零映射。它若是单射，就有 $R/(a)=0$，即 $a$ 可逆。反过来，乘以可逆元在任何纯量扩张后仍是同构。

**分裂单射.** 若 $f$ 有左逆 $r$，则 $r_Q$ 仍是 $f_Q$ 的左逆，所以 $f$ 泛单。例如，直和项的包含 $M\hookrightarrow M\oplus C$ 总是泛单的，即使 $C$ 不平坦。

**不分裂的例子.** 反过来，泛单的映射是否一定有左逆？令 $p$ 遍历所有素数，考察
$$
\iota\colon\bigoplus_p\mathbb Z/p\hookrightarrow\prod_p\mathbb Z/p.
$$
考虑有限线性方程组 $Ax=b$。若 $b$ 的各项都在直和里，它们合起来也只用到有限多个坐标。给定直积中的一组解，把其余坐标都改成零。在这些坐标上，方程两边现在都为零，所以我们得到了直和中的解。由 Cohn 判据，$\iota$ 泛单。

但 $\iota$ 不分裂。记它的余核为 $C$。在 $C$ 中，改变有限个坐标不影响元素的类。给定正整数 $n$，对每个 $p\nmid n$ 都可在 $\mathbb Z/p$ 中除以 $n$。对其余有限多个 $p$，把相应坐标都取为零。这就给出了 $C$ 上乘以 $n$ 的逆映射。

全为 $1$ 的元组在 $C$ 中代表一个非零元，它能被每个正整数整除。若 $\iota$ 分裂，商映射就有截面，这个截面会把它送到直积中同样能被每个正整数整除的非零元。但只要第 $p$ 个坐标非零，这个元素就不能被 $p$ 整除。

## 性质

**余核有限表现时的分裂.** 设 $M\hookrightarrow N$ 泛单，且 $C=N/M$ 有限表现。选定一个有限表现，把生成元提升为 $y_1,\ldots,y_n\in N$，将它们排成列向量 $y$。它们在 $C$ 中满足的关系，提升到 $N$ 后未必还成立。

把每条定义关系的系数写成矩阵 $A$ 的一行。这些关系在 $C$ 中成立，说明 $b=Ay$ 的各项都在 $M$ 中。方程 $Ax=b$ 在 $N$ 中已有解 $y$，由 Cohn 判据，它在 $M$ 中也有解 $x$。于是
$$
A(y-x)=0.
$$
从 $y$ 中减去 $x$ 不改变各生成元在 $C$ 中的像。修正后的提升满足全部关系，因而给出商映射 $N\to C$ 的截面。

**余核的平坦性.** 给定[[exact-sequence|短正合列]] $0\to M\xrightarrow{f} N\to C\to 0$，考察与 $R$-模 $Q$ 作张量积所得的 $\operatorname{Tor}$ 长正合列中的一段。

![连接同态的像等于张量积映射的核。](#fig-3)
*由 $\ker f_Q=\operatorname{im}\delta_Q$ 可知，$f$ 泛单恰好要求每个 $\delta_Q$ 都为零。*

若 $C$ 平坦，$\operatorname{Tor}_1^R(C,Q)=0$，所以 $f$ 泛单。若 $N$ 平坦，图中第一项为零，故 $\delta_Q$ 是单射。这时若 $f$ 泛单，$\delta_Q$ 又是零映射，因而每个 $\operatorname{Tor}_1^R(C,Q)$ 都为零，$C$ 平坦。

**复合与基变换.** 张量积保持复合。因而两条泛单映射的复合仍泛单，若 $g\circ f$ 泛单，则 $f$ 也泛单。对 $R$-代数 $S$ 和 $S$-模 $P$，有
$$
(f\otimes_R S)\otimes_S P\simeq f\otimes_R P.
$$
于是泛单性在基变换下保持。上面用过的滤过余极限的正合性也说明，泛单映射的滤过余极限仍泛单。

**忠实平坦.** 检验[[flatness|平坦性]]时，固定一个模，让单射变化。检验泛单性时，固定一条模同态，让与它作张量积的模变化。例如，要证明[[faithfully-flat|忠实平坦]]同态 $R\to S$ 作为 $R$-模同态泛单，就要对每个 $R$-模 $M$ 证明下列映射是单射。
$$
\begin{aligned}
\eta_M\colon M&\longrightarrow M\otimes_R S,\\
m&\longmapsto m\otimes1.
\end{aligned}
$$
再与 $S$ 作一次张量积，乘法 $\mu\colon S\otimes_R S\to S$ 就给出左逆。

![将自然映射再与 S 作张量积，乘法给出左逆。](#fig-4)
*沿上边走，$m\otimes s$ 变为 $m\otimes 1\otimes s$。右边的乘法 $\mu$ 把它送回 $m\otimes s$。*

因此 $\eta_M$ 与 $S$ 作张量积后是单射。忠实平坦性保证 $\eta_M$ 本身也是单射。

## 关联

**概形的泛单射.** 对概形态射，泛单射要求任意[[base-change-schemes|基变换]]后底空间的映射都是单射。这个条件与环同态作为模同态泛单有区别。

例如，设 $k$ 是域。对角同态 $k\to k\times k$ 以第一投影为左逆，因而作为 $k$-模同态泛单。相应的概形态射
$$
\operatorname{Spec}(k\times k)\longrightarrow\operatorname{Spec}k
$$
却把两个点映到同一点。

## 补充

### 忠实平坦下降

设 $R\to S$ 忠实平坦，$M$ 是经典 $R$-模。证明 $\eta_M$ 是单射时，我们把两个 $S$ 因子相乘。这个乘法也能用来证明整个增广 Amitsur 复形正合。

以下张量积都在 $R$ 上取。令 $C^{-1}=M$。对 $n\ge0$，令
$$
C^n=M\otimes S^{\otimes(n+1)}.
$$
只给 $S$ 因子编号，从 $0$ 起算。记 $\partial^i$ 为在第 $i$ 个位置插入 $1$ 的映射。微分为
$$
\mathrm{d}^n=\sum_{i=0}^{n+1}(-1)^i\partial^i,\qquad n\ge-1.
$$
特别地，$\mathrm{d}^{-1}=\eta_M$。

把复形再与 $S$ 作张量积，将新增的因子放在最右边。记 $D^n=C^n\otimes S$，微分为 $\mathrm{d}_D^n=\mathrm{d}^n\otimes\operatorname{id}_S$。将末两个因子相乘，按次数配上符号，得到
$$
\begin{gathered}
h^n\colon D^n\longrightarrow D^{n-1},\\
h^n=(-1)^n\operatorname{id}_{M\otimes S^{\otimes n}}\otimes\mu,
\end{gathered}
$$
其中 $n\ge0$。在 $0$ 次，$h^0$ 就是前面的左逆。一般地，对 $n\ge0$ 有
$$
\mathrm{d}_D^{n-1}h^n+h^{n+1}\mathrm{d}_D^n=\operatorname{id}_{D^n}.
$$
事实上，在前 $n+1$ 个位置插入 $1$ 与合并末两个因子可以交换次序，相应两项符号相反，恰好抵消。只剩在新增因子前插入 $1$ 的那一项，随即乘回去便得到恒等映射。第 $-1$ 次的等式是 $h^0\mathrm{d}_D^{-1}=\operatorname{id}_{D^{-1}}$。这说明 $D^\bullet$ 可缩，因而正合。由忠实平坦性，原复形也正合。

去掉增广项后，插入单位元的余面映射和合并相邻因子的余退化映射使 $C^\bullet$ 成为[[cosimplicial-object|余单纯对象]]。在[[derived-category|导出范畴]] $\mathsf D(R)$ 中，它的[[totalization|整体化]]可用归一化上链复形计算。归一化不改变上同调，所以刚才证明的正合性给出
$$
M\xrightarrow{\sim}\lim_{[n]\in\mathbb{\Delta}} C^n.
$$

# universal injectivity

Multiplication by $2$ is injective on $\mathbb Z$. [[extension-of-scalars|Extending scalars]] along $\mathbb Z\to\mathbb F_2$ turns it into the zero map.

![Reduction modulo two commutes with multiplication by two. The bottom map is zero.](#fig-1)
*The distinct elements $\bar 0$ and $\bar 1$ both map to $\bar 0$.*

A module map that remains injective under every extension of scalars is **universally injective**.

## Definition

Let $R$ be a commutative ring and $f\colon M\to N$ a map of $R$-modules. For a commutative $R$-algebra $S$, write $f_S=f\otimes_R\operatorname{id}_S$. Explicitly,
$$
\begin{aligned}
f_S\colon M\otimes_R S &\to N\otimes_R S,\\
m\otimes s &\mapsto f(m)\otimes s.
\end{aligned}
$$
We call $f$ **universally injective**, or a **pure monomorphism**, if $f_S$ is injective for every such $S$.

## Equivalent characterizations

**Tensoring with arbitrary modules.** Taking $S=R$ shows that a universally injective map $f$ is injective. The definition uses algebras $S$. If we replace $S$ by an arbitrary $R$-module $Q$, is $f_Q=f\otimes_R\operatorname{id}_Q$ still injective?

Realize $Q$ as a summand of the split [[square-zero-extension|square-zero extension]] $S=R\oplus Q$ with multiplication
$$
(r,q)(r',q')=(rr',rq'+r'q).
$$
As a map of $R$-modules, $f_S$ then decomposes as follows.

![The vertical isomorphisms decompose the map after extension of scalars into a direct sum.](#fig-2)
*If $f_S$ is injective, so is the second summand $f_Q$.*

Conversely, if every $f_Q$ is injective, taking $Q$ to be the underlying module of any $R$-algebra gives the condition in the definition.

It suffices to test [[finite-presentation|finitely presented]] modules $Q$. Every module is a [[filtered-colimit|filtered colimit]] of finitely presented modules, [[tensor-product|tensor products]] commute with filtered colimits, and filtered colimits of modules preserve injections.

**Cohn's criterion.** Suppose $f$ is the inclusion $M\hookrightarrow N$. A finitely presented module is the [[cokernel|cokernel]] of a finite matrix. If we use that matrix as the coefficient matrix of a linear system, what does the injectivity of $f_Q$ tell us?

Let $A$ be an $m\times n$ matrix over $R$ and set $Q=\operatorname{coker}(A\colon R^n\to R^m)$. Right exactness of tensor products gives a commutative square.

![The two tensor products identify with quotients by the image of A. Inclusion induces the lower map.](#fig-cohn)
*For $b\in M^m$, the class of $b$ vanishes on the lower right precisely when $Ax=b$ has a solution in $N$, and on the lower left precisely when it has a solution in $M$.*

Thus the inclusion is universally injective if and only if every finite linear system with constants in $M$ that has a solution in $N$ already has one in $M$. Equivalently, for every such $A$,
$$
M^m\cap AN^n=AM^n.
$$

Identify multiplication by $2$ in the opening example with the inclusion $2\mathbb Z\hookrightarrow\mathbb Z$. The right-hand side of $2x=2$ belongs to $2\mathbb Z$, but the unique integer solution $x=1$ does not.

## Examples

**Multiplication by an element.** More generally, multiplication by $a\in R$ on $R$ is universally injective if and only if $a$ is a unit. Indeed, extending scalars to $R/(a)$ gives the zero map. If this map is injective, then $R/(a)=0$, so $a$ is a unit. Conversely, multiplication by a unit remains an isomorphism after any extension of scalars.

**Split injections.** If $r$ is a left inverse of $f$, then $r_Q$ is a left inverse of $f_Q$, so $f$ is universally injective. For example, $M\hookrightarrow M\oplus C$ is universally injective even if $C$ is not flat.

**A nonsplit example.** Does every universally injective map admit a left inverse? Let $p$ range over the primes and consider
$$
\iota\colon\bigoplus_p\mathbb Z/p\hookrightarrow\prod_p\mathbb Z/p.
$$
Take a finite system $Ax=b$ with entries of $b$ in the direct sum. The union of their supports is finite. Given a solution in the product, set all coordinates outside that union to zero. Both sides now vanish in these coordinates, so we have a solution in the direct sum. By Cohn's criterion, $\iota$ is universally injective.

Yet $\iota$ does not split. Write $C$ for its cokernel. Changing finitely many coordinates does not change a class in $C$. Given a positive integer $n$, we can divide by $n$ in $\mathbb Z/p$ whenever $p\nmid n$. Set the finitely many remaining coordinates to zero. This defines an inverse to multiplication by $n$ on $C$.

The tuple of all ones represents a nonzero class in $C$ divisible by every positive integer. If $\iota$ split, the quotient map would have a section. Its value on this class would be a nonzero element of the product divisible by every positive integer. But an element with nonzero $p$-coordinate cannot be divisible by $p$.

## Properties

**Splitting for a finitely presented cokernel.** Suppose $M\hookrightarrow N$ is universally injective and $C=N/M$ is finitely presented. Fix a finite presentation and lift its generators to a column vector $y$ with entries $y_1,\ldots,y_n\in N$. The lifts need not satisfy the relations that hold in $C$.

Let each row of a matrix $A$ record the coefficients of one defining relation. Since these relations hold in $C$, all entries of $b=Ay$ lie in $M$. The system $Ax=b$ already has the solution $y$ in $N$, so Cohn's criterion gives a solution $x$ in $M$. Thus
$$
A(y-x)=0.
$$
Subtracting $x$ does not change the images of the lifts in $C$. The corrected lifts satisfy all the relations and hence define a section of $N\to C$.

**Flatness of the cokernel.** Given a [[exact-sequence|short exact sequence]] $0\to M\xrightarrow{f} N\to C\to 0$, consider the following part of the long exact sequence of $\operatorname{Tor}$ with an $R$-module $Q$.

![The image of the connecting map is the kernel of the map after tensoring.](#fig-3)
*Since $\ker f_Q=\operatorname{im}\delta_Q$, universal injectivity amounts to the vanishing of every $\delta_Q$.*

If $C$ is flat, then $\operatorname{Tor}_1^R(C,Q)=0$, so $f$ is universally injective. If $N$ is flat, the first term vanishes and $\delta_Q$ is injective. In this case universal injectivity of $f$ makes $\delta_Q$ both zero and injective, so $\operatorname{Tor}_1^R(C,Q)=0$ for all $Q$ and $C$ is flat.

**Composition and base change.** Tensoring preserves composition. Thus a composite of universally injective maps is universally injective, and if $g\circ f$ is universally injective, so is $f$. For an $R$-algebra $S$ and an $S$-module $P$ we have
$$
(f\otimes_R S)\otimes_S P\simeq f\otimes_R P.
$$
Universal injectivity is therefore preserved by base change. Exactness of filtered colimits also shows that a filtered colimit of universally injective maps is universally injective.

**Faithful flatness.** To test [[flatness|flatness]], fix a module and vary the injection. To test universal injectivity, fix a map and vary the module we tensor with. For example, to show that a [[faithfully-flat|faithfully flat]] ring map $R\to S$ is universally injective as a map of $R$-modules, we need to prove that the following map is injective for every $R$-module $M$.
$$
\begin{aligned}
\eta_M\colon M&\longrightarrow M\otimes_R S,\\
m&\longmapsto m\otimes1.
\end{aligned}
$$
Tensor once more with $S$. Multiplication $\mu\colon S\otimes_R S\to S$ gives a left inverse.

![After tensoring again with S, multiplication gives a left inverse.](#fig-4)
*The top map sends $m\otimes s$ to $m\otimes 1\otimes s$. Multiplication $\mu$ returns it to $m\otimes s$.*

Thus $\eta_M$ is injective after tensoring with $S$. Faithful flatness implies that it was already injective.

## Connections

**Universally injective morphisms of schemes.** A morphism of schemes is universally injective if it is injective on underlying spaces after every [[base-change-schemes|base change]]. This condition differs from universal injectivity of a ring map viewed as a module map.

For example, over a field $k$ the diagonal $k\to k\times k$ is split by the first projection, hence universally injective as a map of $k$-modules. Yet the corresponding morphism of schemes
$$
\operatorname{Spec}(k\times k)\longrightarrow\operatorname{Spec}k
$$
sends two points to one.

## Supplements

### Faithfully flat descent

Let $R\to S$ be faithfully flat and $M$ a classical $R$-module. In proving injectivity of $\eta_M$, we multiplied two copies of $S$ together. The same multiplication proves exactness of the entire augmented Amitsur complex.

Take all tensor products over $R$. Set $C^{-1}=M$ and, for $n\ge0$, put
$$
C^n=M\otimes S^{\otimes(n+1)}.
$$
Number the $S$-factors starting at zero. Write $\partial^i$ for insertion of $1$ in position $i$. The differential is
$$
\mathrm{d}^n=\sum_{i=0}^{n+1}(-1)^i\partial^i,\qquad n\ge-1.
$$
In particular, $\mathrm{d}^{-1}=\eta_M$.

Tensor the complex with an extra copy of $S$ on the right. Write $D^n=C^n\otimes S$ and $\mathrm{d}_D^n=\mathrm{d}^n\otimes\operatorname{id}_S$. For $n\ge0$, multiply the last two factors with a sign depending on the degree to obtain
$$
\begin{gathered}
h^n\colon D^n\longrightarrow D^{n-1},\\
h^n=(-1)^n\operatorname{id}_{M\otimes S^{\otimes n}}\otimes\mu.
\end{gathered}
$$
In degree zero $h^0$ is the left inverse above. For all $n\ge0$,
$$
\mathrm{d}_D^{n-1}h^n+h^{n+1}\mathrm{d}_D^n=\operatorname{id}_{D^n}.
$$
Indeed, inserting $1$ in any of the first $n+1$ positions commutes with multiplying the last two factors. Each such term occurs twice with opposite signs. This leaves only the insertion of $1$ just before the extra factor, followed by multiplication, which gives the identity. In degree $-1$ the identity reads $h^0\mathrm{d}_D^{-1}=\operatorname{id}_{D^{-1}}$. Hence $D^\bullet$ is contractible and therefore exact. Faithful flatness implies that the original complex is exact as well.

Omit the augmentation. The cofaces inserting units and the codegeneracies multiplying adjacent factors make $C^\bullet$ a [[cosimplicial-object|cosimplicial object]]. In the [[derived-category|derived category]] $\mathsf D(R)$ its [[totalization|totalization]] is computed by the normalized cochain complex. Normalization preserves cohomology, so the exactness just proved gives
$$
M\xrightarrow{\sim}\lim_{[n]\in\mathbb{\Delta}} C^n.
$$

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[row sep=1.6em]
\mathbb Z\arrow[r,"\times 2"]\arrow[d,two heads,"\pi"']&\mathbb Z\arrow[d,two heads,"\pi"]\\
\mathbb F_2\arrow[r,"0"',draw=red!60!black]&\mathbb F_2
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[column sep=4.4em, row sep=2.5em]
M \otimes_R (R \oplus Q) \arrow[r, "{f \otimes_R \operatorname{id}_S}"] \arrow[d, "\wr"'] & N \otimes_R (R \oplus Q) \arrow[d, "\wr"] \\
M \oplus (M \otimes_R Q) \arrow[r, draw=teal!65!black, text=teal!65!black, "{f \oplus (f \otimes_R \operatorname{id}_Q)}"'] & N \oplus (N \otimes_R Q)
\end{tikzcd}
```

```tikz fig-cohn
\begin{tikzcd}[column sep=large,row sep=large]
M\otimes_R Q \arrow[r,"f_Q"]\arrow[d,"\wr"']&N\otimes_R Q\arrow[d,"\wr"]\\
M^m/AM^n\arrow[r,"{\bar f}"']&N^m/AN^n
\end{tikzcd}
```

```tikz fig-3
\begin{tikzcd}[column sep=2em, row sep=2.2em]
\operatorname{Tor}_1^R(N,Q) \arrow[r] & \operatorname{Tor}_1^R(C,Q) \arrow[r, "\delta_Q", draw=red!62!black, text=red!62!black] & M \otimes_R Q \arrow[r, "f_Q", draw=teal!65!black, text=teal!65!black] & N \otimes_R Q
\end{tikzcd}
```

```tikz fig-4
\begin{tikzcd}[column sep=4em,row sep=1.75em]
M\otimes_R S\arrow[r,"{\eta_M\otimes_R 1}"]\arrow[dr,equals]& M\otimes_R S\otimes_R S \arrow[d,"{1\otimes_R\mu}",draw=teal!65!black]\\
& M\otimes_R S
\end{tikzcd}
```
