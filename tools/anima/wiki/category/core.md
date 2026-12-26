+++
order = 27
catalog_order = 35
related = ["category", "anima", "complete-segal-anima", "ordinary-category", "geometric-realization-simplicial", "kernel"]
aliases = ["群胚核", "最大子群胚", "groupoid core", "maximal subgroupoid"]
tags = ["G5LZ"]
glossary = ["I:core"]

[[references]]
author = "The Stacks Project Authors"
title = "Descent"
url = "https://stacks.math.columbia.edu/tag/023R"
lang = "en"
locators = [{locator = "Proposition 35.5.2"}]

[[references]]
author = "The Stacks Project Authors"
title = "Descent of finiteness properties of modules"
url = "https://stacks.math.columbia.edu/tag/05AY"
lang = "en"
locators = [{locator = "Lemma 35.7.6"}]
+++

# 核（范畴论）

把每个有限集看作一点，哪些映射能充当连接这些点的路径？我们希望沿用映射的复合来接续路径，又不添入新的映射。

路径可以反向走，沿原路返回，所得环路同伦于起点处的常值路径。因此，保留下来的映射必须有逆。例如在二元集上，对换可以作环路，常值映射却不行。在有限集范畴中保留所有对象和双射，得到的群胚就叫作这个范畴的**核**。

## 定义

范畴 $\mathcal C$ 的**核**（群胚核）$\mathcal C^\simeq$ 是它的最大子群胚。这个[[anima|生象]]保留 $\mathcal C$ 的所有对象、对象间的等价以及这些等价之间的全部高阶同伦。记 $\operatorname{Eq}_{\mathcal C}(x,y)$ 为映射生象中由等价组成的分支之并，则
$$
\operatorname{Map}_{\mathcal C^\simeq}(x,y)\simeq\operatorname{Eq}_{\mathcal C}(x,y).
$$

## 例子

**经典范畴.** 若 $\mathcal C$ 是[[ordinary-category|经典范畴]]，它的映射生象是静止的，等价就是同构。此时 $\mathcal C^\simeq$ 是全体对象和同构组成的群胚。取 $\pi_0(\mathcal C^\simeq)$ 才得到同构类的集合。

**有限集.** 在 $\mathsf{FinSet}$ 的核 $\mathsf{FinSet}^\simeq$ 中，两个有限集属于同一路径分支当且仅当它们有同样多的元素。每个分支都等价于只含一个代表 $S_n=\{1,\ldots,n\}$ 及其全部置换的群胚，也就是对称群 $\Sigma_n$ 的[[classifying-space|分类空间]]。于是
$$
\mathsf{FinSet}^\simeq\;\simeq\;\bigsqcup_{n\ge 0} B\Sigma_n.
$$

![一元集、二元集和三元集各占一个分支。取连通分支集时，每个分支都变成一个点。](#fig-1)
*图中只画出二元集上的对换。取 $\pi_0$ 后，对换和恒等映射给出同一条常值路径。*

**圆周上的覆叠.** 只记基数，便分不清沿圆周走一圈后各点如何置换。圆周上的 $n$ 叶[[covering-space|覆叠]]的同构类对应于分类映射 $S^1\to B\Sigma_n$ 的自由同伦类。给一个纤维的各点编号，从各点出发提升绕圆周正向一圈的环路，所得终点便给出这些点的一个置换。改换编号只会把它换成共轭置换。例如平凡二叶覆叠给出恒等置换，而 $z\mapsto z^2$ 给出对换。这两个覆叠不同构，但将它们的分类映射 $c$ 与取分支的映射复合，得到的都是常值映射 $2$。
$$
S^1\xrightarrow{c} B\Sigma_2\hookrightarrow\mathsf{FinSet}^\simeq
\longrightarrow\pi_0(\mathsf{FinSet}^\simeq)\cong\mathbb N.
$$

## 性质

**泛性质.** 记 $\iota\colon\mathsf{An}\hookrightarrow\mathsf{Cat}$ 为包含函子。给定生象 $K$，函子 $F\colon\iota K\to\mathcal C$ 把每条路径都送到等价，因而经由 $\mathcal C^\simeq$ 分解。

![从生象 K 到范畴 C 的函子 F 经由群胚核分解。虚线是由 F 确定的函子。](#fig-2)

这样的分解连同相容同伦构成可缩的生象。换言之，包含 $\varepsilon_{\mathcal C}$ 诱导自然等价
$$
\operatorname{Map}_{\mathsf{An}}(K,\mathcal C^\simeq)\xrightarrow{\sim}\operatorname{Map}_{\mathsf{Cat}}(\iota K,\mathcal C).
$$
因此取核是 $\iota$ 的右伴随。

**取核保持小极限.** 作为右伴随，$(-)^\simeq\colon\mathsf{Cat}\to\mathsf{An}$ 保持小极限，包括积、纤维积与余单纯对象的整体化。
$$
\left(\lim_{i\in I}\mathcal C_i\right)^{\!\simeq}\;\xrightarrow{\;\sim\;}\;\lim_{i\in I}\left(\mathcal C_i^\simeq\right).
$$

**群胚化.** 包含 $\iota\colon\mathsf{An}\hookrightarrow\mathsf{Cat}$ 还有左伴随 $|\mathcal C|\coloneqq\mathcal C[\mathcal C^{-1}]$，把所有态射形式地求逆。于是
$$
|\cdot|\dashv\iota\dashv(-)^\simeq.
$$
例如 $[1]$ 的群胚化可缩，而它的核由两个离散点组成。

**取核未必保持推出.** 在 $[1]=\{0\xrightarrow{f}1\}$ 中分别自由添加 $f$ 的左逆和右逆，得到经典范畴 $A$ 和 $B$。在 $\mathsf{Cat}$ 中作推出。

![范畴 A 中 rf 等于零号对象的恒等态射，范畴 B 中 fs 等于一号对象的恒等态射。沿共同的箭头范畴作推出 P。](#fig-3)
*方块给出的自然等价把 $f$ 在 $P$ 中的两个像联系起来。*

在 $A$ 中，$fr$ 是非恒等的幂等态射，在 $B$ 中，$sf$ 也是如此。因此三个范畴的核都是离散二点集，先取核再作推出仍得两点。

到了 $P$ 中，沿方块给出的等价把左右逆移到同一条态射上，就能在同伦范畴中用 $r=r(fs)=(rf)s=s$ 认出它的逆。因此 $0$ 和 $1$ 的像在 $P^\simeq$ 中属于同一分支。下列比较映射在 $\pi_0$ 上不单射。
$$
A^\simeq\amalg_{[1]^\simeq}B^\simeq\longrightarrow P^\simeq.
$$

## 关联

若用[[complete-segal-anima|完备 Segal 生象]] $X_\bullet$ 表示 $\mathcal C$，则取核给出第零层 $X_0$，群胚化给出 $X_\bullet$ 的[[geometric-realization-simplicial|几何实现]]。

在模问题中，给每个测试概形 $T$ 配上 $T$ 上的有限秩向量丛范畴，再逐个取群胚核，得到向量丛的模预层。每个丛的自同构都保留为环路。有限秩向量丛满足 fpqc 下降，因此这个预层是叠。

“核”也用来翻译 kernel。它是对一个态射取的，例如模同态 $f\colon M\to N$ 的[[kernel|核]]就是 $f^{-1}(0)$。

# core (categories)

Think of each finite set as a point. Which maps can serve as paths between these points if we concatenate paths by composing maps and allow no new maps?

A path can be reversed, and the round trip contracts to the starting point. Each map we retain must therefore have an inverse. On a two-element set, a transposition can serve as a loop, but a constant map cannot. Keeping all finite sets and just the bijections gives a groupoid called the **core** of the category of finite sets.

## Definition

The **core** $\mathcal C^\simeq$ of a category $\mathcal C$ is its largest subgroupoid. This [[anima|anima]] retains every object, every equivalence and all higher homotopies between equivalences. Write $\operatorname{Eq}_{\mathcal C}(x,y)$ for the union of the components of the mapping anima consisting of equivalences. Then
$$
\operatorname{Map}_{\mathcal C^\simeq}(x,y)\simeq\operatorname{Eq}_{\mathcal C}(x,y).
$$

## Examples

**Ordinary categories.** In an [[ordinary-category|ordinary category]] the mapping animae are discrete and the equivalences are the isomorphisms. Thus $\mathcal C^\simeq$ is the groupoid of all objects and isomorphisms. Passing to $\pi_0(\mathcal C^\simeq)$ gives the set of isomorphism classes.

**Finite sets.** Two finite sets lie in the same path component of $\mathsf{FinSet}^\simeq$ precisely when they have the same cardinality. Each component is equivalent to the groupoid with one object $S_n=\{1,\ldots,n\}$ and all its permutations, the [[classifying-space|classifying space]] of the symmetric group $\Sigma_n$. Thus
$$
\mathsf{FinSet}^\simeq\;\simeq\;\bigsqcup_{n\ge 0} B\Sigma_n.
$$

![Sets of sizes one, two and three occupy separate components. Taking components collapses each to a point.](#fig-1)
*Only the transposition of two elements is drawn. Under $\pi_0$ it gives the same constant path as the identity.*

**Covers of a circle.** Cardinality alone cannot tell us how a trip around the circle permutes the sheets. Isomorphism classes of $n$-sheeted [[covering-space|covers]] of the circle correspond to free homotopy classes of classifying maps $S^1\to B\Sigma_n$. Number the points in one fiber. Lift a positively oriented loop going once around the circle from each numbered point of the fiber. The endpoints determine a permutation. Renumbering conjugates this permutation. The trivial double cover gives the identity, while $z\mapsto z^2$ gives the transposition. The two covers are not isomorphic, yet either classifying map $c$ gives the same constant map with value $2$ on passing to components.
$$
S^1\xrightarrow{c} B\Sigma_2\hookrightarrow\mathsf{FinSet}^\simeq
\longrightarrow\pi_0(\mathsf{FinSet}^\simeq)\cong\mathbb N.
$$

## Properties

**Universal property.** Write $\iota\colon\mathsf{An}\hookrightarrow\mathsf{Cat}$ for the inclusion. A functor $F\colon\iota K\to\mathcal C$ from an anima $K$ sends every path to an equivalence, so it factors through the core.

![A dashed arrow factors the functor F from the anima K through the core of C.](#fig-2)

The anima of such factorizations, including the witnessing homotopies, is contractible. Equivalently, composition with $\varepsilon_{\mathcal C}$ induces a natural equivalence
$$
\operatorname{Map}_{\mathsf{An}}(K,\mathcal C^\simeq)\xrightarrow{\sim}\operatorname{Map}_{\mathsf{Cat}}(\iota K,\mathcal C).
$$
Taking cores is therefore right adjoint to $\iota$.

**Preservation of small limits.** As a right adjoint, $(-)^\simeq\colon\mathsf{Cat}\to\mathsf{An}$ preserves all small limits of categories, including pullbacks and totalizations. In general,
$$
\left(\lim_{i\in I}\mathcal C_i\right)^{\!\simeq}\;\xrightarrow{\;\sim\;}\;\lim_{i\in I}\left(\mathcal C_i^\simeq\right).
$$

**Groupoidification and the core.** The inclusion $\iota\colon\mathsf{An}\hookrightarrow\mathsf{Cat}$ also has a left adjoint $|\mathcal C|\coloneqq\mathcal C[\mathcal C^{-1}]$, which formally inverts all morphisms. Thus
$$
|\cdot|\dashv\iota\dashv(-)^\simeq.
$$
For example, the groupoidification of $[1]$ is contractible, and its core consists of two discrete points.

**Cores need not preserve pushouts.** Starting with $[1]=\{0\xrightarrow{f}1\}$, freely adjoin a left inverse of $f$ to form the ordinary category $A$, and separately a right inverse to form $B$. Take the pushout in $\mathsf{Cat}$.

![The arrow category maps to A, where rf is the identity at zero, and to B, where fs is the identity at one. Their pushout is P.](#fig-3)
*The natural equivalence in the square identifies the two images of $f$ in $P$.*

In $A$ the composite $fr$ is a nonidentity idempotent, as is $sf$ in $B$. The three cores are discrete two-point sets, and so is their pushout.

In $P$, transport the two inverses along the equivalence in the square so that both apply to the same arrow. In the homotopy category, $r=r(fs)=(rf)s=s$, so this arrow is invertible there. Thus the images of $0$ and $1$ belong to the same component of $P^\simeq$. The comparison map below fails to be injective on $\pi_0$.
$$
A^\simeq\amalg_{[1]^\simeq}B^\simeq\longrightarrow P^\simeq.
$$

## Connections

The core of a category $\mathcal C$ is degree zero of its [[complete-segal-anima|complete Segal anima]] $X_\bullet$. Groupoidification gives the [[geometric-realization-simplicial|geometric realization]] of $X_\bullet$.

In a moduli problem, assign to each test scheme $T$ the category of finite rank vector bundles on $T$ and then take its core. This gives the moduli presheaf of vector bundles. Every automorphism of a bundle survives as a loop. Finite rank vector bundles satisfy fpqc descent, so the presheaf is a stack.

The Chinese term for a core can also mean the [[kernel|kernel]] of a morphism. For a module map $f\colon M\to N$, this is $f^{-1}(0)$.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[>=stealth,thick]
\foreach \x/\n in {0/1,2.9/2,5.8/3}{
  \node at (\x,1.3) {$B\Sigma_{\n}$};
  \fill[teal!75!black] (\x,0.72) circle(2.1pt);
  \draw[->,densely dashed,thin] (\x,0.56)--(\x,-0.25);
  \fill (\x,-0.4) circle(2.1pt);
  \node[below] at (\x,-0.45) {$\n$};
}
\draw[teal!75!black,->] (2.96,.72) .. controls (4.12,1.35) and (4.12,.09) .. (2.96,.68) node[midway,right,font=\scriptsize] {$(12)$};
\node[anchor=east] at (-0.58,.72) {$\mathsf{FinSet}^{\simeq}$};
\node[anchor=east] at (-0.58,-.4) {$\pi_0$};
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzcd}[column sep=3.0em, row sep=2.3em]
\iota K \arrow[r, dashed, "\iota(\tilde{F})"] \arrow[dr, "F"'] & \iota(\mathcal C^\simeq) \arrow[d, hook, "\varepsilon_{\mathcal C}"] \\
& \mathcal C
\end{tikzcd}
```

```tikz fig-3
\begin{tikzcd}[column sep=4em,row sep=3em]
{[1]} \arrow[r,"u"] \arrow[d,"v"'] &
 A\ {(rf=\mathrm{id}_0)} \arrow[d,"a"]\\
 B\ {(fs=\mathrm{id}_1)}\arrow[r,"b"'] & P \arrow[ul,phantom,very near start,"\ulcorner"]
\end{tikzcd}
```
