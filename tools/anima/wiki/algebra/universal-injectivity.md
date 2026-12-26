+++
order = 38
keywords = ["纯单射", "pure monomorphism"]
catalog_order = 212
related = ["tensor-product", "flatness", "extension-of-scalars", "square-zero-extension", "exact-sequence", "faithfully-flat", "cokernel"]
glossary = ["I:universal injectivity"]

[[references]]
author = "The Stacks Project Authors"
title = "Universally injective module maps"
url = "https://stacks.math.columbia.edu/tag/058H"
lang = "en"
locators = [{ locator = "§10.82 (Tag 058H)" }]

[[references]]
author = "The Stacks Project Authors"
title = "Universally injective morphisms"
url = "https://stacks.math.columbia.edu/tag/01S3"
lang = "en"
locators = [{ locator = "Definition 29.10.1 (Tag 01S3)" }]
+++

# 泛单

乘以 $2$ 给出从 $\mathbb Z$ 到自身的单射。沿 $\mathbb Z\to\mathbb F_2$ 作[[extension-of-scalars|纯量扩张]]，便得到零映射。

![取模与乘以二交换，下面一行是零映射。](#fig-1)
*模 $2$ 后，$\bar 0$ 和 $\bar 1$ 仍是不同的元素，乘以 $2$ 却都得到 $\bar 0$。*

一条模同态若在任意纯量扩张后都是单射，就称它**泛单**。

## 定义

设 $R$ 是交换环，$f\colon M\to N$ 是 $R$-模同态。若对每个交换 $R$-代数 $S$，映射
$$
f_S=f\otimes_R\operatorname{id}_S\colon M\otimes_R S\longrightarrow N\otimes_R S
$$
都是单射，就称 $f$ **泛单**，也称 $f$ 是**纯单射**。

## 等价刻画

**与任意模作张量积.** 设 $f$ 泛单。取 $S=R$ 可知 $f$ 本身是单射。若将 $S$ 换成任意 $R$-模 $Q$，所得映射 $f_Q=f\otimes_R\operatorname{id}_Q$ 也都是单射。为此，把 $Q$ 作为直和项放进分裂[[square-zero-extension|平方为零扩张]] $S=R\oplus Q$，乘法为
$$
(r,q)(r',q')=(rr',rq'+r'q).
$$

![竖直同构将上方的纯量扩张分解为原映射与其张量积的直和。](#fig-2)
*$f_S$ 若是单射，下方直和的第二项 $f_Q$ 也必是单射。*

反过来，每个 $R$-代数本身也是 $R$-模。要检验所有的 $f_Q$ 是否都是单射，只需检验有限表现的 $Q$。这是因为每个模都是有限表现模的滤过余极限，而[[tensor-product|张量积]]与滤过余极限交换，模的滤过余极限又保持单射。

**Cohn 判据.** 设 $M\subseteq N$。把有限表现模 $Q$ 写成矩阵的[[cokernel|余核]]，就能用线性方程组来检验这个包含映射是否泛单。取 $R$ 上的 $m\times n$ 矩阵 $A$，令 $Q=\operatorname{coker}(A\colon R^n\to R^m)$。由张量积的右正合性，$f_Q$ 就是自然映射
$$
M^m/AM^n\longrightarrow N^m/AN^n.
$$
给定 $b\in M^m$，它的类在右边为零，恰好说 $Ax=b$ 在 $N$ 中有解，在左边为零则表示在 $M$ 中有解。因此，包含映射泛单当且仅当对所有这样的 $A,b$ 都有
$$
b\in AN^n\quad\Longrightarrow\quad b\in AM^n.
$$

## 例子

**分裂单射.** 若 $f$ 有左逆 $r$，则 $r_Q$ 仍是 $f_Q$ 的左逆，所以 $f$ 泛单。例如，直和项的包含 $M\hookrightarrow M\oplus C$ 总是泛单的，即使 $C$ 不平坦。

**不分裂的例子.** 令 $p$ 遍历所有素数，考察
$$
\iota\colon\bigoplus_p\mathbb Z/p\hookrightarrow\prod_p\mathbb Z/p.
$$
考虑有限线性方程组 $Ax=b$。若 $b$ 的各项都在直和里，它们合起来也只用到有限多个坐标。只要 $Ax=b$ 在直积中有解，把解在其余坐标上都改成零，就得到直和中的解。由 Cohn 判据，$\iota$ 泛单。

但 $\iota$ 不分裂。在余核中，改变有限个坐标不影响元素的类。对任意正整数 $n$，除去满足 $p\mid n$ 的有限多个坐标，乘以 $n$ 在其余坐标上都可逆。因此乘以 $n$ 在余核上是双射。全为 $1$ 的元组给出余核中的非零元，它能被每个正整数整除。若包含映射分裂，商映射就有截面。这个类的像仍是能被每个正整数整除的非零元。但直积中没有这样的元素，因为第 $p$ 个坐标非零的元素不能被 $p$ 整除。

## 性质

**余核有限表现时的分裂.** 设 $M\hookrightarrow N$ 泛单，$C=N/M$ 有有限表现。把 $C$ 的一组有限生成元提升为 $y\in N^n$，把每条定义关系的系数写成矩阵 $A$ 的一行。由于这些关系在 $C$ 中成立，$b=Ay$ 的各项都在 $M$ 中。由 Cohn 判据，存在 $x\in M^n$ 使 $Ax=b$。于是
$$
A(y-x)=0.
$$
修正后的提升 $y-x$ 满足全部关系，因而给出商映射 $N\to C$ 的截面。

**余核的平坦性.** 给定[[exact-sequence|短正合列]] $0\to M\xrightarrow{f} N\to C\to 0$，考察与 $Q$ 作张量积所得的 $\operatorname{Tor}$ 长正合列。

![连接同态的像等于张量积映射的核。](#fig-3)
*由 $\ker f_Q=\operatorname{im}\delta_Q$ 可知，$f$ 泛单恰好要求每个 $\delta_Q$ 都为零。*

若 $C$ 平坦，$\operatorname{Tor}_1^R(C,Q)=0$，所以 $f$ 泛单。若 $N$ 平坦，则每个 $\delta_Q$ 都是单射，此时 $f$ 泛单也能推出 $C$ 平坦。

**复合与基变换.** 泛单映射在复合、任意基变换和滤过余极限下封闭。若 $g\circ f$ 泛单，则 $f$ 也泛单。

## 关联

**忠实平坦.** 检验[[flatness|平坦性]]时，固定一个模，让单射变化。检验泛单性时，固定一条模同态，让与它作张量积的模变化。若 $R\to S$ [[faithfully-flat|忠实平坦]]，要证它作为模同态泛单，只需检验每个 $R$-模 $M$ 上的自然映射
$$
\eta_M\colon M\longrightarrow M\otimes_R S,\qquad m\longmapsto m\otimes1
$$
是否为单射。

![将自然映射再与 S 作张量积，乘法给出左逆。](#fig-4)
*沿上边走，$m\otimes s$ 变为 $m\otimes 1\otimes s$。右边的乘法 $\mu$ 把它送回 $m\otimes s$。*

因此 $\eta_M$ 与 $S$ 作张量积后是单射。忠实平坦性保证 $\eta_M$ 本身也是单射。

**忠实平坦下降.** 设 $R\to S$ 忠实平坦，$M$ 是经典 $R$-模。把增广 Amitsur 复形再与 $S$ 作张量积，将新增的因子放在最右边。取插入 $1$ 的交错和为微分，图中的左逆就延拓为收缩同伦
$$
h^n=(-1)^n\operatorname{id}_{M\otimes_R S^{\otimes_R n}}\otimes_R\mu
\qquad(n\geq0).
$$
这里 $\mu$ 将末两个因子相乘。这就证明了与 $S$ 作张量积后的复形正合。由忠实平坦性，原复形也正合。在导出范畴中，这给出整体化公式
$$
M\simeq\lim_{[n]\in\mathbb{\Delta}}\left(M\otimes_R S^{\otimes_R(n+1)}\right).
$$

**概形的泛单射.** 对概形态射，泛单射要求任意基变换后底空间的映射都是单射。例如，设 $k$ 是域。对角同态 $k\to k\times k$ 以第一投影为左逆，因而作为 $k$-模同态泛单。相应的概形态射却把两个点映到同一点。

# universal injectivity

Multiplication by $2$ is injective on $\mathbb Z$. Extending scalars along $\mathbb Z\to\mathbb F_2$ turns it into the zero map.

![Reduction modulo two commutes with multiplication by two. The bottom map is zero.](#fig-1)
*The distinct elements $\bar 0$ and $\bar 1$ both map to $\bar 0$.*

A module map that remains injective under every extension of scalars is **universally injective**.

## Definition

Let $R$ be a commutative ring and $f\colon M\to N$ a map of $R$-modules. We call $f$ **universally injective** if the map
$$
f_S=f\otimes_R\operatorname{id}_S\colon M\otimes_R S\longrightarrow N\otimes_R S
$$
is injective for every commutative $R$-algebra $S$. Such a map is also called a **pure monomorphism**.

## Equivalent characterizations

**Tensoring with arbitrary modules.** Suppose $f$ is universally injective. Taking $S=R$ shows that $f$ is injective. In fact, $f_Q=f\otimes_R\operatorname{id}_Q$ is injective for every $R$-module $Q$. To see this, realize $Q$ as a summand of the split [[square-zero-extension|square-zero extension]] $S=R\oplus Q$ with multiplication
$$
(r,q)(r',q')=(rr',rq'+r'q).
$$

![The vertical isomorphisms decompose the map after extension of scalars into a direct sum.](#fig-2)
*If $f_S$ is injective, so is the second summand $f_Q$.*

Conversely, every $R$-algebra is an $R$-module. To test injectivity of all $f_Q$, it suffices to test finitely presented $Q$. Every module is a filtered colimit of finitely presented modules, [[tensor-product|tensor products]] commute with filtered colimits, and filtered colimits of modules preserve injections.

**Cohn's criterion.** Suppose $f$ is the inclusion $M\subseteq N$. Presenting $Q$ as the [[cokernel|cokernel]] of a matrix turns the test into a question about linear equations. Let $A$ be an $m\times n$ matrix over $R$ and $Q=\operatorname{coker}(A\colon R^n\to R^m)$. By right exactness of tensor products, $f_Q$ identifies with the natural map
$$
M^m/AM^n\longrightarrow N^m/AN^n.
$$
For $b\in M^m$, its class vanishes on the right precisely when $Ax=b$ has a solution in $N$, and on the left precisely when there is one in $M$. Thus the inclusion is universally injective if and only if, for all such $A,b$,
$$
b\in AN^n\quad\Longrightarrow\quad b\in AM^n.
$$

## Examples

**Split injections.** If $r$ is a left inverse of $f$, then $r_Q$ is a left inverse of $f_Q$, so $f$ is universally injective. For example, $M\hookrightarrow M\oplus C$ is universally injective even if $C$ is not flat.

**A nonsplit example.** Let $p$ range over the primes and consider
$$
\iota\colon\bigoplus_p\mathbb Z/p\hookrightarrow\prod_p\mathbb Z/p.
$$
Consider a finite linear system $Ax=b$. If the entries of $b$ belong to the direct sum, their supports have finite union. Given a solution of $Ax=b$ in the product, set all its coordinates outside that union to zero. This gives a solution in the direct sum, so $\iota$ is universally injective by Cohn's criterion.

Yet $\iota$ does not split. Changing finitely many coordinates does not affect a class in the cokernel. For any positive integer $n$, multiplication by $n$ is invertible away from the finitely many coordinates with $p\mid n$, hence bijective on the cokernel. The tuple of all ones represents a nonzero class divisible by every positive integer. If $\iota$ split, the quotient map would have a section. The image of this class would be a nonzero element divisible by every positive integer. This is impossible in the product, since no element with nonzero $p$-coordinate is divisible by $p$.

## Properties

**Splitting for a finitely presented cokernel.** Suppose $M\hookrightarrow N$ is universally injective and $C=N/M$ is finitely presented. Lift a finite generating tuple of $C$ to $y\in N^n$ and let the rows of $A$ record the finitely many defining relations. Since they hold in $C$, all entries of $b=Ay$ lie in $M$. By Cohn's criterion there is an $x\in M^n$ with $Ax=b$. Thus
$$
A(y-x)=0.
$$
The corrected lifts $y-x$ satisfy all relations and hence define a section of $N\to C$.

**Flatness of the cokernel.** Given a [[exact-sequence|short exact sequence]] $0\to M\xrightarrow{f} N\to C\to 0$, consider the long exact sequence of $\operatorname{Tor}$ with $Q$.

![The image of the connecting map is the kernel of the map after tensoring.](#fig-3)
*Since $\ker f_Q=\operatorname{im}\delta_Q$, universal injectivity amounts to the vanishing of every $\delta_Q$.*

If $C$ is flat, then $\operatorname{Tor}_1^R(C,Q)=0$, so $f$ is universally injective. If $N$ is flat, each $\delta_Q$ is injective, so the converse holds too.

**Composition and base change.** Universally injective maps are closed under composition, arbitrary base change and filtered colimits. If $g\circ f$ is universally injective, so is $f$.

## Connections

**Faithful flatness.** To test [[flatness|flatness]], fix a module and vary the injection. To test universal injectivity, fix a map and vary the module we tensor with. To prove that a [[faithfully-flat|faithfully flat]] ring map $R\to S$ is universally injective as a module map, it suffices to check that the natural map
$$
\eta_M\colon M\longrightarrow M\otimes_R S,\qquad m\longmapsto m\otimes1
$$
is injective for every $R$-module $M$.

![After tensoring again with S, multiplication gives a left inverse.](#fig-4)
*The top map sends $m\otimes s$ to $m\otimes 1\otimes s$. Multiplication $\mu$ returns it to $m\otimes s$.*

Thus $\eta_M$ is injective after tensoring with $S$. Faithful flatness implies that it was already injective.

**Faithfully flat descent.** Let $R\to S$ be faithfully flat and $M$ a classical $R$-module. Tensor the augmented Amitsur complex with an extra copy of $S$ on the right. With the alternating sum of insertions of $1$ as differential, the retraction in the diagram extends to the contracting homotopy
$$
h^n=(-1)^n\operatorname{id}_{M\otimes_R S^{\otimes_R n}}\otimes_R\mu
\qquad(n\geq0).
$$
Here $\mu$ multiplies the last two factors. Faithful flatness then implies exactness of the original complex. In the derived category this gives the totalization formula
$$
M\simeq\lim_{[n]\in\mathbb{\Delta}}\left(M\otimes_R S^{\otimes_R(n+1)}\right).
$$

**Universal injectivity of schemes.** A morphism of schemes is universally injective if it is injective on underlying spaces after every base change. Over a field $k$, the diagonal $k\to k\times k$ is split by the first projection, hence universally injective as a module map. The corresponding morphism of schemes sends two points to one.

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
