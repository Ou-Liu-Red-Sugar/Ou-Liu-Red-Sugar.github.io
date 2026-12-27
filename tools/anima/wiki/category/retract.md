+++
order = 51
catalog_order = 161
related = ["line-over-a-ring", "vector-bundle", "abelian-category", "functor", "dualizable-object", "perfect-complex", "compact-object"]
glossary = ["I:retract"]
keywords = ["收缩", "retraction", "split idempotent"]

[[references]]
author = "Jacob Lurie"
title = "Kerodon"
url = "https://kerodon.net/tag/03Y9"
lang = "en"
locators = [{locator = "§8.5, Retracts and Idempotents, Corollary 8.5.1.31 and Definition 8.5.7.3"}]

[[references]]
author = "The Stacks Project Authors"
title = "The Stacks Project, Algebra"
url = "https://stacks.math.columbia.edu/tag/00NX"
lang = "en"
locators = [{locator = "Lemma 10.78.2 (Tag 00NX)"}]

[[references]]
author = "Animarium"
title = "Stable Homotopy Theory and Higher Algebra"
url = "https://animarium.org/stable-homotopy-higher-algebra/section/duality-phenomena/dualizability-and-compactness/index.html"
lang = "en"
locators = [{locator = "Lemma 11.2.6 and Corollary 11.2.7"}]
+++

# 收缩核

把横轴看成平面里的一条直线，再把平面正交投影到横轴上。记包含映射为 $i$，投影为 $r$。从横轴出发，每个点都回到原处。从平面出发，一般就回不到原处了。

$$
\begin{aligned}
(r\circ i)(x)&=x,\\
(i\circ r)(x,y)&=(x,0).
\end{aligned}
$$

第一式就足以说明横轴是平面的**收缩核**。在一般范畴中，我们只要求这个复合与恒等态射同伦。

## 定义

设 $P,F$ 为范畴 $\mathcal C$ 的对象。若存在态射 $i\colon P\to F$、$r\colon F\to P$ 及同伦 $h\colon r\circ i\simeq\mathrm{id}_P$，则称 $P$ 为 $F$ 的**收缩核**，称 $i$ 为 $r$ 的**截面**，$r$ 为 $i$ 的**收缩**。

![从 P 经 i 到 F 再经 r 回到 P，同伦 h 将这个复合与恒等态射联系起来](#fig-1)
*同伦 $h$ 是 $\operatorname{Map}_{\mathcal C}(P,P)$ 中从 $ri$ 到 $\mathrm{id}_P$ 的路径。*

## 例子

在经典范畴中，映射生象都是静止的。因此 $h$ 的存在就等于说 $ri=\mathrm{id}_P$。此时 $i$ 是分裂单态射，$r$ 是分裂满态射。

**Möbius 线丛.** 让开头的直线绕原点转半圈。直线回到原位，沿着它一起转动的单位向量却指向相反方向。具体地，记

$$
v_\theta=(\cos\theta,\sin\theta),\qquad
L_\theta=\mathbb R v_\theta.
$$

![依次画出水平直线、竖直直线和回到水平的直线，单位向量从向右转到向左](#fig-turn)
*直线满足 $L_\pi=L_0$，而 $v_\pi=-v_0$。*

将 $[0,\pi]$ 的两端粘起来，就得到圆周。以 $L_\theta$ 为纤维，得到圆周上的 Möbius 线丛 $L$。正交投影

$$
r_\theta(w)=\langle w,v_\theta\rangle v_\theta
$$

随 $\theta$ 连续变化，且 $r_\pi=r_0$，因而给出包含映射 $L\hookrightarrow S^1\times\mathbb R^2$ 的收缩。

把固定向量 $(1,0)$ 投影到各条直线上，就得到了一个不恒为零的全局截面。但 $L$ 没有处处非零的全局截面。事实上，任一截面在区间上都写成 $a(\theta)v_\theta$。两端的取值相同，故 $a(\pi)=-a(0)$，连续函数 $a$ 必有零点。

**自由模的收缩核.** 取 $R=\mathbb Z/6\mathbb Z$，把 $P=\mathbb Z/2\mathbb Z$ 看成 $R$-模。模 $2$ 的剩余类有三个模 $6$ 的原像。把代表元乘以 $3$，就能从中选出一个。

$$
\begin{aligned}
i\colon P&\longrightarrow R,& [a]_2&\longmapsto[3a]_6,\\
r\colon R&\longrightarrow P,& [x]_6&\longmapsto[x]_2.
\end{aligned}
$$

把 $a$ 换成 $a+2$，$3a$ 就增加 $6$，所以 $i$ 定义良好。这两个映射都是 $R$-线性的，且 $[3a]_2=[a]_2$，故 $ri=\mathrm{id}_P$。可见 $P$ 是 $R$ 的收缩核。它却不是自由模，因为非零自由 $R$-模至少含有 $6$ 个元素，而 $P$ 只有两个。

## 性质

**函子保持收缩核.** 将[[functor|函子]] $H\colon\mathcal C\to\mathcal D$ 应用于定义中的三角形，就得到

$$
H(r)H(i)\simeq H(ri)\simeq H(\mathrm{id}_P)\simeq\mathrm{id}_{H(P)}.
$$

因此，只要找到一个函子，使 $H(P)$ 不是 $H(F)$ 的收缩核，就能排除原来的收缩。比如，当 $n\geq 1$ 时，假如 $S^{n-1}$ 是圆盘 $D^n$ 的收缩核，取 $\widetilde H_{n-1}(-\,;\mathbb Z)$ 就得到下面的交换三角形。

![整数群上的恒等映射经零群分解](#fig-homology)
*圆盘可缩，故下方的群为零。这样一来，$\mathbb Z$ 上的恒等映射就得是零映射，矛盾。*

**等价的收缩核.** 设态射 $f$ 在箭头范畴 $\operatorname{Fun}([1],\mathcal C)$ 中是 $g$ 的收缩核。若 $g$ 是等价，就能用它的逆给出 $f$ 的逆。

![两个横排都是收缩核图表，三个竖箭头依次是 f、g、f，虚线表示 g 的逆](#fig-arrow)
*沿 $Y$ 到 $Y'$、$X'$、$X$ 的路径取 $s=r_X g^{-1}i_Y$。*

由左右两个方块的交换同伦分别得到

$$
\begin{aligned}
sf&\simeq r_Xg^{-1}g i_X\simeq\mathrm{id}_X,\\
fs&\simeq r_Yg g^{-1}i_Y\simeq\mathrm{id}_Y.
\end{aligned}
$$

**幂等态射.** 把定义中的两条态射反过来复合，令 $e=ir$。给定的同伦 $h$ 使我们可以把中间的 $ri$ 换成恒等态射，因而

$$
e^2\simeq i(ri)r\simeq ir=e.
$$

这说明 $e$ 在同伦范畴中幂等。要在 $\mathcal C$ 中指定相容的幂等数据，需给出函子 $\mathsf{Idem}\to\mathcal C$。这里 $\mathsf{Idem}$ 只有一个对象，除恒等态射外只有一条态射 $u$，满足 $u^2=u$。单独写出 $e^2\simeq e$ 还没有说明多次复合时各个同伦怎样相容。

从收缩核出发，所需的相容性可以一并得到。记 $\mathsf{Ret}$ 为由两条态射 $i\colon P\to F$、$r\colon F\to P$ 和关系 $ri=\mathrm{id}_P$ 生成的经典范畴。定义中的三角形可延拓为函子 $\mathsf{Ret}\to\mathcal C$。将它限制到 $F$ 这一个对象组成的满子范畴 $\mathsf{Idem}$，就得到 $ir$ 的相容幂等数据。

即使在经典范畴中，幂等态射也未必分裂。回到模 $6$ 的例子，$e([x]_6)=[3x]_6$。若 $e$ 在自由 $R$-模范畴中分裂，分裂所得的自由模就必须同构于 $\operatorname{im}e\cong\mathbb Z/2\mathbb Z$。但我们已经看到，这个模不自由。

**直和分解.** 在 [[abelian-category|Abel 范畴]]中，给定 $ri=\mathrm{id}_P$，记 $j\colon K\to F$ 为 $r$ 的核。由于 $r$ 有截面，下面的短正合列分裂。

![从 K 经 j 到 F 再经 r 到 P，虚线 i 是 r 的截面](#fig-2)
*由 $r(\mathrm{id}_F-ir)=0$，存在唯一的 $q\colon F\to K$ 使 $jq=\mathrm{id}_F-ir$。*

将等式 $jq=\mathrm{id}_F-ir$ 分别与 $i,j$ 预复合，再利用 $j$ 是单态射，就得到 $qi=0$、$qj=\mathrm{id}_K$。因此下列态射互逆。

$$
P\oplus K\ \underset{\binom{r}{q}}{\overset{(i\;\;j)}{\rightleftarrows}}\ F
$$

在此分解下，$e=ir$ 是投到第一项的投影，故 $i$ 也是 $\mathrm{id}_F-e$ 的核。

## 关联

设 $R$ 为交换环。若 $P$ 是有限生成投射 $R$-模，选一组有限生成元便得到满射 $R^m\to P$。投射性保证这个满射有截面，所以 $P$ 是 $R^m$ 的收缩核。反过来，有限自由模的直和项仍然有限生成且投射。

这些模对应于 $\operatorname{Spec} R$ 上的[[vector-bundle|向量丛]]，其中处处秩为 $1$ 的就是[[line-over-a-ring|环上的线]]。在经典 $R$-模范畴中，有限生成投射模也恰好是关于 $\otimes_R$ 的[[dualizable-object|可对偶对象]]。

在导出范畴 $\mathcal D(R)$ 中，各项均为有限自由模的有界复形的收缩核恰好是[[perfect-complex|完美复形]]。在谱范畴 $\mathsf{Sp}$ 中，有限胞腔谱的收缩核恰好是[[compact-object|紧对象]]。

## 补充

### 有限自由模与对偶

设 $P$ 是 $R^m$ 的收缩核，$ri=\mathrm{id}_P$。记 $e_k$ 为第 $k$ 个标准基向量，$e_k^*$ 为相应的坐标函数。令 $p_k=r(e_k)$，$\lambda_k=e_k^*i$。将 $i(p)$ 按坐标展开再作用 $r$，得到

$$
p=\sum_{k=1}^m\lambda_k(p)p_k.
$$

取 $P^\vee=\operatorname{Hom}_R(P,R)$，用通常的求值和下式给出的余求值。

$$
R\longrightarrow P\otimes_R P^\vee,\qquad
1\longmapsto\sum_{k=1}^m p_k\otimes\lambda_k.
$$

上面的展开式正是 $P$ 上的三角恒等式。对两边作用 $\mu\in P^\vee$，就得到另一条三角恒等式 $\mu=\sum_k\mu(p_k)\lambda_k$。

反过来，若 $P$ 有对偶 $Q$，把余求值在 $1$ 处的像写成有限和 $\sum_{k=1}^m p_k\otimes q_k$，取 $\lambda_k(p)=\operatorname{ev}(q_k\otimes p)$。三角恒等式给出同一个展开式，因而下面两个映射使 $P$ 成为 $R^m$ 的收缩核。

$$
i(p)=(\lambda_k(p))_{k=1}^m,\qquad
r((a_k))=\sum_{k=1}^m a_kp_k
$$

# retract

Include the horizontal axis in the plane by $i$ and project orthogonally onto it by $r$. Starting on the axis, every point returns to where it started. Starting in the plane, a point can lose its second coordinate.

$$
\begin{aligned}
(r\circ i)(x)&=x,\\
(i\circ r)(x,y)&=(x,0).
\end{aligned}
$$

The first identity alone makes the axis a **retract** of the plane. In a general category, we only require this composite to be homotopic to the identity.

## Definition

Let $P$ and $F$ be objects of a category $\mathcal C$. We call $P$ a **retract** of $F$ if there are morphisms $i\colon P\to F$ and $r\colon F\to P$ together with a homotopy $h\colon r\circ i\simeq\mathrm{id}_P$. We call $i$ a **section** of $r$ and $r$ a **retraction** of $i$.

![The path from P through F and back to P is related to the identity by h](#fig-1)
*The homotopy $h$ is a path from $ri$ to $\mathrm{id}_P$ in $\operatorname{Map}_{\mathcal C}(P,P)$.*

## Examples

In an ordinary category the mapping animae are discrete, so such an $h$ exists exactly when $ri=\mathrm{id}_P$. Then $i$ is a split monomorphism and $r$ is a split epimorphism.

**The Möbius line bundle.** Rotate the line through half a turn about the origin. The line returns to its original position, but a unit vector rotating with it now points the other way. Write

$$
v_\theta=(\cos\theta,\sin\theta),\qquad
L_\theta=\mathbb R v_\theta.
$$

![The line turns from horizontal to vertical and back to horizontal. Its unit vector turns from right to left.](#fig-turn)
*The lines satisfy $L_\pi=L_0$, whereas $v_\pi=-v_0$.*

Identify the endpoints of $[0,\pi]$ to form a circle. The lines $L_\theta$ are the fibers of the Möbius line bundle $L$ over this circle. The orthogonal projections

$$
r_\theta(w)=\langle w,v_\theta\rangle v_\theta
$$

vary continuously with $\theta$ and satisfy $r_\pi=r_0$. They therefore define a retraction of the inclusion of $L$ into the trivial bundle $S^1\times\mathbb R^2$.

Projecting the fixed vector $(1,0)$ onto each line gives a global section that is not identically zero. Yet every global section of $L$ vanishes somewhere. On the interval, any section has the form $a(\theta)v_\theta$. Its values at the endpoints agree, so $a(\pi)=-a(0)$ and the continuous function $a$ must vanish somewhere.

**A retract of a free module.** Let $R=\mathbb Z/6\mathbb Z$ and regard $P=\mathbb Z/2\mathbb Z$ as an $R$-module. Each residue class modulo $2$ has three lifts modulo $6$. Multiplying a representative by $3$ selects one of them.

$$
\begin{aligned}
i\colon P&\longrightarrow R,& [a]_2&\longmapsto[3a]_6,\\
r\colon R&\longrightarrow P,& [x]_6&\longmapsto[x]_2.
\end{aligned}
$$

Replacing $a$ by $a+2$ increases $3a$ by $6$, so $i$ is well defined. Both maps are $R$-linear, and $[3a]_2=[a]_2$ gives $ri=\mathrm{id}_P$. Thus $P$ is a retract of $R$. It cannot be free, since a nonzero free $R$-module has at least six elements and $P$ has only two.

## Properties

**Functors preserve retracts.** Applying a [[functor|functor]] $H\colon\mathcal C\to\mathcal D$ to the triangle in the definition gives

$$
H(r)H(i)\simeq H(ri)\simeq H(\mathrm{id}_P)\simeq\mathrm{id}_{H(P)}.
$$

Consequently, a single functor for which $H(P)$ fails to be a retract of $H(F)$ rules out a retraction. For instance, if $S^{n-1}$ were a retract of the disk $D^n$ for $n\geq 1$, applying $\widetilde H_{n-1}(-\,;\mathbb Z)$ would give the following commutative triangle.

![The identity of the integers would factor through the zero group](#fig-homology)
*The disk is contractible, so the bottom group vanishes. This would make the identity of $\mathbb Z$ the zero map, a contradiction.*

**Retracts of equivalences.** Suppose $f$ is a retract of $g$ in the arrow category $\operatorname{Fun}([1],\mathcal C)$. If $g$ is an equivalence, we can use its inverse to construct an inverse for $f$.

![The rows are retraction diagrams. The vertical arrows are f, g and f, with a dashed inverse for g.](#fig-arrow)
*Follow the path from $Y$ through $Y'$ and $X'$ to $X$ to obtain $s=r_Xg^{-1}i_Y$.*

The homotopies in the left and right squares give, respectively,

$$
\begin{aligned}
sf&\simeq r_Xg^{-1}g i_X\simeq\mathrm{id}_X,\\
fs&\simeq r_Yg g^{-1}i_Y\simeq\mathrm{id}_Y.
\end{aligned}
$$

**Idempotents.** Compose the maps of the definition in the opposite order and put $e=ir$. Applying this projection twice is homotopic to applying it once, since

$$
e^2\simeq i(ri)r\simeq ir=e.
$$

Thus $e$ is idempotent in the homotopy category. A coherent idempotent in $\mathcal C$ is a functor $\mathsf{Idem}\to\mathcal C$, where $\mathsf{Idem}$ has one object and just one nonidentity map $u$, with $u^2=u$. Writing down $e^2\simeq e$ alone does not specify how the homotopies for longer composites fit together.

A retraction diagram supplies the required coherence. Let $\mathsf{Ret}$ be the ordinary category generated by $i\colon P\to F$ and $r\colon F\to P$ subject to $ri=\mathrm{id}_P$. The triangle in the definition extends to a functor $\mathsf{Ret}\to\mathcal C$. Its restriction to the full subcategory $\mathsf{Idem}$ on $F$ exhibits $ir$ as a coherent idempotent.

Even in an ordinary category, an idempotent need not split. In the example modulo $6$, we have $e([x]_6)=[3x]_6$. This is still an idempotent in the full subcategory of free $R$-modules. Any splitting would exhibit its retract as a module isomorphic to $\operatorname{im}e\cong\mathbb Z/2\mathbb Z$, which is not free. Hence $e$ does not split in this subcategory.

**Direct sums.** In an [[abelian-category|abelian category]], suppose $ri=\mathrm{id}_P$ and let $j\colon K\to F$ be the kernel of $r$. The section of $r$ splits the short exact sequence below.

![The short exact sequence has maps j and r, with a dashed section i of r](#fig-2)
*Since $r(\mathrm{id}_F-ir)=0$, there is a unique $q\colon F\to K$ with $jq=\mathrm{id}_F-ir$.*

Precomposing $jq=\mathrm{id}_F-ir$ with $i$ and $j$ and cancelling the monomorphism $j$ gives $qi=0$ and $qj=\mathrm{id}_K$. Hence the following maps are inverse to each other.

$$
P\oplus K\ \underset{\binom{r}{q}}{\overset{(i\;\;j)}{\rightleftarrows}}\ F
$$

Under this decomposition $e=ir$ projects onto the first summand, so $i$ is also a kernel of $\mathrm{id}_F-e$.

## Connections

Let $R$ be a commutative ring. For a finitely generated projective $R$-module $P$, choosing finitely many generators gives a surjection $R^m\to P$. Projectivity supplies a section, making $P$ a retract of $R^m$. Conversely, a direct summand of a finite free module is finitely generated and projective.

These modules correspond to [[vector-bundle|vector bundles]] on $\operatorname{Spec}R$. Those of rank one everywhere are [[line-over-a-ring|lines over the ring]]. In the ordinary category of $R$-modules, the finitely generated projectives are precisely the [[dualizable-object|dualizable objects]] for $\otimes_R$.

In the derived category $\mathcal D(R)$, the retracts of bounded complexes of finite free modules are exactly the [[perfect-complex|perfect complexes]]. In spectra, the retracts of finite cell spectra are exactly the [[compact-object|compact objects]] of $\mathsf{Sp}$.

## Supplements

### Finite free modules and duality

Suppose $P$ is a retract of $R^m$ with $ri=\mathrm{id}_P$. Write $e_k$ for the standard basis vectors and $e_k^*$ for the coordinate functions. Put $p_k=r(e_k)$ and $\lambda_k=e_k^*i$. Expanding $i(p)$ in coordinates and applying $r$ gives

$$
p=\sum_{k=1}^m\lambda_k(p)p_k.
$$

Take $P^\vee=\operatorname{Hom}_R(P,R)$ with the usual evaluation and the following coevaluation.

$$
R\longrightarrow P\otimes_R P^\vee,\qquad
1\longmapsto\sum_{k=1}^m p_k\otimes\lambda_k.
$$

The expansion of $p$ is the triangle identity on $P$. Applying $\mu\in P^\vee$ gives the other triangle identity, $\mu=\sum_k\mu(p_k)\lambda_k$.

Conversely, if $P$ has a dual $Q$, write the image of $1$ under coevaluation as a finite sum $\sum_{k=1}^m p_k\otimes q_k$. Set $\lambda_k(p)=\operatorname{ev}(q_k\otimes p)$. The triangle identity gives the same expansion, so the following maps exhibit $P$ as a retract of $R^m$.

$$
i(p)=(\lambda_k(p))_{k=1}^m,\qquad
r((a_k))=\sum_{k=1}^m a_kp_k
$$

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=2em,row sep=2.2em]
P \arrow[dr, "i"'] \arrow[rr, "\mathrm{id}_P"] & \phantom{P} \arrow[d,phantom,"{\scriptstyle h\ \simeq}" description,pos=.25] & P\\
& F \arrow[ur, "r"'] &
\end{tikzcd}
```

```tikz fig-turn
\begin{tikzpicture}[scale=1.03,>=stealth]
\foreach \x/\t/\a in {0/0/0,3/{\pi/2}/90,6/{\pi}/180}{
 \begin{scope}[shift={(\x,0)}]
 \draw[gray!60,->] (-1.16,0)--(1.19,0);
 \draw[gray!60,->] (0,-1.05)--(0,1.15);
 \draw[teal!65!black,thick] (\a:-1.1)--(\a:1.1);
 \draw[red!70!black,very thick,->] (0,0)--(\a:0.9);
 \fill (0,0) circle (1.2pt);
 \node at (0,-1.45) {$\theta=\t$};
 \end{scope}
}
\end{tikzpicture}
```

```tikz fig-homology
\begin{tikzcd}[column sep=2.7em,row sep=2.3em]
\mathbb Z\arrow[rr,"\mathrm{id}_{\mathbb Z}"]\arrow[dr,"i_*"']&&\mathbb Z\\
&0\arrow[ur,"r_*"']&
\end{tikzcd}
```

```tikz fig-arrow
\begin{tikzcd}[column sep=3.8em,row sep=3.0em]
X\arrow[r,"i_X"]\arrow[d,"f"']&X'\arrow[r,"r_X"]\arrow[d,shift right=0.85ex,"g"']&X\arrow[d,"f"]\\
Y\arrow[r,"i_Y"']&Y'\arrow[r,"r_Y"']\arrow[u,dashed,shift right=0.85ex,"g^{-1}"']&Y
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[column sep=2em]
0\arrow[r]&K\arrow[r,"j"]&F\arrow[r,shift left=0.65ex,"r"]&P\arrow[l,shift left=0.65ex,dashed,"i"]\arrow[r]&0
\end{tikzcd}
```
