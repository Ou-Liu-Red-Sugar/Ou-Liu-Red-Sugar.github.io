+++
order = 7
catalog_order = 361
related = ["equalizer", "cokernel", "exact-sequence", "core"]
tags = ["GCP8", "GGVL"]
+++

# 核（代数）

模同态 $f\colon M\to N$ 的**核**是齐次方程 $f(x)=0$ 的解所成的子模
$$
\ker f=\{x\in M\mid f(x)=0\}.
$$
若另一个模同态 $g\colon L\to M$ 满足 $f\circ g=0$，那么 $g$ 的每个值都在这个子模里。把 $g$ 的取值范围缩小到 $\ker f$，就得到同态 $\tilde g\colon L\to\ker f$。记包含映射为 $\iota$，则 $\tilde g$ 是唯一满足 $g=\iota\circ\tilde g$ 的同态。

在有零对象的范畴中，$f\circ g$ 和零态射是同一个映射生象中的两点。从前者到后者可能有多条路径。于是要分解的数据除了 $g$，还包括选定的路径 $H\colon f\circ g\simeq0$，也就是 $f\circ g$ 的一条零同伦。

## 定义

设 $\mathcal C$ 是有[[zero-object|零对象]] $0$ 的范畴，$f\colon M\to N$ 是其中的态射。若下图是[[pullback-category|拉回]]方块，就称 $K$ 连同投影 $\iota$ 及方块给出的零同伦 $\eta\colon f\circ\iota\simeq0$ 为 $f$ 的**核**，记作 $\ker f$。

![沿 f 拉回从零对象到 N 的零态射，得到从 K 到 M 的投影 ι。](#fig-1)
*沿方块的上边再走右边，得到从 $K$ 到 $N$ 的零态射。两条路径之间的同伦就是 $\eta$。*

因此核就是 $f$ 在零点处的[[fiber|纤维]]。

## 等价刻画

对任意对象 $L$，从 $L$ 到 $0$ 的态射组成可缩生象。因而上图是拉回方块，当且仅当下列由 $\iota$ 和 $\eta$ 诱导的映射对每个 $L$ 都是等价。
$$
\begin{aligned}
\operatorname{Map}(L,K)&\longrightarrow
\operatorname{Map}(L,M)\times_{\operatorname{Map}(L,N)}\{0\},\\
u&\longmapsto(\iota\circ u,\eta u).
\end{aligned}
$$
右边的一点就是开头给出的 $(g,H)$。要把它提升到左边，先要给出 $u$ 和同伦 $h\colon\iota\circ u\simeq g$。这时从 $f\circ\iota\circ u$ 到零态射有两条路径。一条是 $\eta u$，另一条先走 $fh$，再走 $H$。还需指定这两条路径之间保持端点不动的同伦。所有这些选择组成可缩生象。

## 例子

**经典范畴.** 此时映射生象是静止的。路径 $H$ 存在当且仅当 $f\circ g=0$，一旦存在便没有别的选择。提升的相容条件也就只剩下等式 $\iota\circ\tilde g=g$。可缩的静止生象恰有一个元素，所以图中的虚线唯一存在。

![从 L 到 M 的态射 g 通过 K 唯一分解，M 到 N 的两条平行箭头分别是 f 和零态射。](#fig-2)
*实线表示已知态射。虚线表示所求的 $\tilde g$，满足 $\iota\circ\tilde g=g$。*

从而 $\iota$ 是单态射，因为若 $\iota\circ u=\iota\circ v$，则 $u,v$ 是同一态射的两种分解，必有 $u=v$。在有零态射的经典范畴中，即使没有零对象，也可以用上图的唯一分解来定义核。

**整系数方程.** 考虑同态 $f\colon\mathbb Z^2\to\mathbb Z$，$f(a,b)=2a+3b$。若 $2a=-3b$，则 $b$ 是偶数。写成 $b=-2t$，就有 $a=3t$，故可取
$$
K=\mathbb Z,\qquad \iota(t)=(3t,-2t).
$$
怎样从解 $(a,b)$ 找回 $t$？把两个坐标相加，恰好得到 $t$。因此对满足 $2g_1+3g_2=0$ 的群同态 $g=(g_1,g_2)\colon L\to\mathbb Z^2$，图中的分解由下式给出。
$$
\tilde g=g_1+g_2,\qquad (3\tilde g,-2\tilde g)=(g_1,g_2).
$$

**非负整数解.** 同一个公式 $2a+3b$ 也定义了加法幺半群同态 $f_+\colon\mathbb N^2\to\mathbb N$。此时只有原点映到零，但图中的两个红点都映到 $6$。

![直线 2a+3b=0 在非负象限只经过原点，平行线 2a+3b=6 经过非负格点 (3,0) 与 (0,2)。](#fig-3)
*绿色直线上的格点组成 $\ker f$。浅绿色象限内及其边界上的格点组成 $\mathbb N^2$。*

两个红点的差 $(3,0)-(0,2)=(3,-2)$ 正好生成 $\ker f$，却不属于 $\mathbb N^2$。因此，虽然 $\ker f_+=0$，$f_+$ 仍然不是单射。

## 性质

**等化子.** 对任意 $g\colon L\to M$，零态射与 $g$ 的复合仍是零态射。因此给出 $f\circ g$ 的零同伦就等于给出同伦 $f\circ g\simeq0\circ g$。由上面的等价刻画，核也是 $f$ 与零态射的[[equalizer|等化子]]。

**右伴随保持核.** 有零对象的范畴之间的右伴随函子 $G$ 保持终对象，因而把零对象送到零对象。将 $G$ 作用于定义中的拉回方块，所得方块仍为拉回，故有自然等价
$$
G(\ker f)\xrightarrow{\sim}\ker G(f).
$$

例如，固定左 $R$-模 $P$ 时的函子 $\operatorname{Hom}_R(P,-)$ 和交换群层的整体截面函子 $\Gamma(X,-)$ 都保持核。

**逐项取核与拟同构.** 记 $\mathbb Z[n]$ 为只在 $-n$ 次有一项 $\mathbb Z$ 的上链复形。令 $E$ 只在 $-1,0$ 次有非零项，微分为 $\mathbb Z\xrightarrow{1}\mathbb Z$。投影 $p\colon E\to\mathbb Z[1]$ 在 $-1$ 次是恒等映射。在下图的两行中，分别对右边的态射逐项取核，得到左边一列。

![比较从零复形到 Z[1] 的零映射和从 E 到 Z[1] 的投影。中列和右列为拟同构，左列从零复形到 Z[0]。](#fig-4)
*$p$ 在 $0$ 次的核是 $\mathbb Z$，在其余次数的核都是零。*

由于 $E$ 的上同调全为零，中间的竖箭头是拟同构，右边的恒等映射当然也是。左边的竖箭头却在零次上同调上诱导 $0\to\mathbb Z$，所以逐项取核未必保持拟同构。

在[[derived-category|导出范畴]]中，拟同构成为等价，所以上图右边两列所比较的态射有等价的核。具体而言，
$$
\operatorname{fib}(p)\simeq
\operatorname{fib}(0\to\mathbb Z[1])
\simeq\Omega\mathbb Z[1]\simeq\mathbb Z[0].
$$
中间的等价来自环路对象的定义。两条从零对象到 $\mathbb Z[1]$ 的态射的拉回，恰好记录了零态射到自身的同伦。这个例子也说明，一般范畴中的核投影未必是单态射。这里的投影 $\mathbb Z[0]\to0$ 就把恒等态射和零态射映到一起。

## 关联

**单射与方程的解.** 对模同态 $f\colon M\to N$，可以在 $M$ 中作减法，于是
$$
f(x)=f(x')\quad\Longleftrightarrow\quad x-x'\in\ker f.
$$
所以 $f$ 是单射当且仅当 $\ker f=0$。若已知 $f(x_0)=y$，则 $f(x)=y$ 的全体解组成陪集 $x_0+\ker f$。

**正合列与纯量扩张.** 模同态列 $L\xrightarrow{g}M\xrightarrow{f}N$ 在 $M$ 处[[exact-sequence|正合]]，是指 $\operatorname{im}g=\ker f$。若[[extension-of-scalars|纯量扩张]]保持正合列，对正合列
$$
0\to\ker f\xrightarrow{\iota}M\xrightarrow{f}N
$$
作纯量扩张，就知道它也保持核。

乘以 $2$ 的映射说明，这个条件不能省去。沿 $\mathbb Z\to\mathbb F_2$ 作纯量扩张后，原来的单射变成了零映射。
$$
\begin{aligned}
\ker(\mathbb Z\xrightarrow{2}\mathbb Z)\otimes_{\mathbb Z}\mathbb F_2&=0,\\
\ker(\mathbb F_2\xrightarrow{0}\mathbb F_2)&=\mathbb F_2.
\end{aligned}
$$

**同名术语.** 书中还用“核”指[[core|范畴的核]]（core），记作 $\mathcal C^\simeq$。它保留 $\mathcal C$ 的所有对象，态射只保留等价。

# kernel (algebra)

The **kernel** of a module homomorphism $f\colon M\to N$ is the submodule of solutions of the homogeneous equation $f(x)=0$,
$$
\ker f=\{x\in M\mid f(x)=0\}.
$$
If a homomorphism $g\colon L\to M$ satisfies $f\circ g=0$, every value of $g$ lies in this submodule. Viewing $g$ as a map into $\ker f$ gives a homomorphism $\tilde g\colon L\to\ker f$. With $\iota$ denoting the inclusion, $\tilde g$ is the unique homomorphism satisfying $g=\iota\circ\tilde g$.

In a category with a zero object, $f\circ g$ and the zero morphism are points of the same mapping anima. There may be several paths between them. The data to be factored now include both $g$ and a chosen path $H\colon f\circ g\simeq0$, called a nullhomotopy of $f\circ g$.

## Definition

Let $\mathcal C$ be a category with a [[zero-object|zero object]] $0$, and let $f\colon M\to N$ be a morphism. If the square below is a [[pullback-category|pullback]], the object $K$ together with the projection $\iota$ and the nullhomotopy $\eta\colon f\circ\iota\simeq0$ supplied by the square is a **kernel** of $f$, written $\ker f$.

![Pulling back the map from the zero object to N along f gives the projection from K to M.](#fig-1)
*The top and right arrows compose to the zero map from $K$ to $N$. The homotopy between the two composites is $\eta$.*

Thus the kernel is the [[fiber|fiber]] of $f$ over zero.

## Equivalent characterizations

For every object $L$, the anima of maps from $L$ to $0$ is contractible. Thus the square is a pullback if and only if the following map induced by $\iota$ and $\eta$ is an equivalence for every $L$.
$$
\begin{aligned}
\operatorname{Map}(L,K)&\longrightarrow
\operatorname{Map}(L,M)\times_{\operatorname{Map}(L,N)}\{0\},\\
u&\longmapsto(\iota\circ u,\eta u).
\end{aligned}
$$
A point on the right is a pair $(g,H)$ as in the introduction. To lift it, first choose $u$ and a homotopy $h\colon\iota\circ u\simeq g$. There are now two paths from $f\circ\iota\circ u$ to zero, namely $\eta u$ and the path that follows $fh$ and then $H$. A lift also specifies a homotopy between these paths relative to their endpoints. The anima of such lifts is contractible.

## Examples

**Ordinary categories.** Mapping anima are discrete. A path $H$ exists exactly when $f\circ g=0$ and then involves no further choice. Compatibility reduces to $\iota\circ\tilde g=g$. A contractible discrete anima has a single element, so there is exactly one dashed arrow.

![The map g from L to M factors uniquely through K. The two parallel arrows from M to N are f and the zero morphism.](#fig-2)
*The solid arrows are given. The dashed arrow is the unique map $\tilde g$ satisfying $\iota\circ\tilde g=g$.*

In particular, $\iota$ is a monomorphism. If $\iota\circ u=\iota\circ v$, uniqueness of the factorization gives $u=v$. This diagram also defines a kernel in an ordinary category with zero morphisms even when there is no zero object.

**An equation over the integers.** Consider $f\colon\mathbb Z^2\to\mathbb Z$ given by $f(a,b)=2a+3b$. If $2a=-3b$, then $b$ is even. Writing $b=-2t$ gives $a=3t$, so we may take
$$
K=\mathbb Z,\qquad \iota(t)=(3t,-2t).
$$
How can we recover $t$ from a solution $(a,b)$? Simply add the two coordinates. Thus for every group homomorphism $g=(g_1,g_2)\colon L\to\mathbb Z^2$ with $2g_1+3g_2=0$, the factorization in the diagram is given by
$$
\tilde g=g_1+g_2,\qquad (3\tilde g,-2\tilde g)=(g_1,g_2).
$$

**Nonnegative integer solutions.** The same formula $2a+3b$ defines a homomorphism of additive monoids $f_+\colon\mathbb N^2\to\mathbb N$. Only the origin maps to zero, yet the two red points in the picture both map to $6$.

![The line 2a+3b=0 meets the nonnegative quadrant only at the origin. The parallel line 2a+3b=6 contains (3,0) and (0,2).](#fig-3)
*The lattice points on the green line form $\ker f$. The lattice points in the shaded quadrant, including its boundary, form $\mathbb N^2$.*

The difference $(3,0)-(0,2)=(3,-2)$ generates $\ker f$ but lies outside $\mathbb N^2$. Thus $f_+$ has trivial kernel even though it is not injective.

## Properties

**Equalizer.** For $g\colon L\to M$, the composite $0\circ g$ is again zero. Giving a nullhomotopy of $f\circ g$ therefore amounts to giving a homotopy $f\circ g\simeq0\circ g$. By the mapping property above, the kernel is also the [[equalizer|equalizer]] of $f$ and zero.

**Preservation by right adjoints.** A right adjoint $G$ between categories with zero objects preserves terminal objects, so it takes a zero object to a zero object. Applying $G$ to the defining square again gives a pullback, hence a natural equivalence
$$
G(\ker f)\xrightarrow{\sim}\ker G(f).
$$

Examples include $\operatorname{Hom}_R(P,-)$ for a fixed left $R$-module $P$ and the global sections functor $\Gamma(X,-)$ on sheaves of abelian groups.

**Termwise kernels and quasi-isomorphisms.** Write $\mathbb Z[n]$ for the cochain complex with $\mathbb Z$ in degree $-n$ and zero elsewhere. Let $E$ have just two nonzero terms, with differential $\mathbb Z\xrightarrow{1}\mathbb Z$ in degrees $-1,0$. The projection $p\colon E\to\mathbb Z[1]$ is the identity in degree $-1$. Taking the termwise kernel of the right-hand map in each row gives the left column.

![The zero map from zero to Z[1] and the projection from E to Z[1] are compared by quasi-isomorphisms. Their kernels are zero and Z[0].](#fig-4)
*The kernel of $p$ is $\mathbb Z$ in degree $0$ and zero in every other degree.*

The middle vertical map is a quasi-isomorphism because $E$ has zero cohomology. The identity on the right is a quasi-isomorphism as well. But the left vertical map induces $0\to\mathbb Z$ on degree-zero cohomology, so taking termwise kernels need not preserve quasi-isomorphisms.

In the [[derived-category|derived category]], quasi-isomorphisms become equivalences, so the two maps compared by the right-hand square have equivalent kernels. In fact,
$$
\operatorname{fib}(p)\simeq
\operatorname{fib}(0\to\mathbb Z[1])
\simeq\Omega\mathbb Z[1]\simeq\mathbb Z[0].
$$
The middle equivalence is the definition of the loop object. Pulling back the two maps from zero to $\mathbb Z[1]$ retains the homotopies from the zero map to itself. The projection $\mathbb Z[0]\to0$ identifies the identity and zero endomorphisms of $\mathbb Z[0]$, so a kernel projection need not be a monomorphism in general.

## Connections

**Injectivity and solutions of equations.** For a module homomorphism $f\colon M\to N$, subtraction in $M$ gives
$$
f(x)=f(x')\quad\Longleftrightarrow\quad x-x'\in\ker f.
$$
Thus $f$ is injective if and only if $\ker f=0$. If $f(x_0)=y$, the solutions of $f(x)=y$ form the coset $x_0+\ker f$.

**Exactness and extension of scalars.** A sequence of module homomorphisms $L\xrightarrow{g}M\xrightarrow{f}N$ is [[exact-sequence|exact]] at $M$ if $\operatorname{im}g=\ker f$. If [[extension-of-scalars|extension of scalars]] preserves exact sequences, applying it to
$$
0\to\ker f\xrightarrow{\iota}M\xrightarrow{f}N
$$
shows that it also preserves kernels.

For example, multiplication by $2$ on $\mathbb Z$ is injective but becomes the zero map after extending scalars along $\mathbb Z\to\mathbb F_2$.
$$
\begin{aligned}
\ker(\mathbb Z\xrightarrow{2}\mathbb Z)\otimes_{\mathbb Z}\mathbb F_2&=0,\\
\ker(\mathbb F_2\xrightarrow{0}\mathbb F_2)&=\mathbb F_2.
\end{aligned}
$$

**Related terminology.** The book uses the same Chinese word for the [[core|core of a category]] $\mathcal C^\simeq$. It retains every object of $\mathcal C$ and only the equivalences between them.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=3.4em,row sep=2.1em]
K \arrow[r,"0"] \arrow[d,"\iota"'] \arrow[dr,phantom,very near start,"\lrcorner"] & 0 \arrow[d,"0"] \\
M \arrow[r,"f"'] & N
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[column sep=3.6em, row sep=2.5em]
L \arrow[dr, "{g\ (f \circ g = 0)}"] \arrow[d, dashed, draw=teal!65!black, text=teal!65!black, "{\exists!\,\tilde{g}}"'] & & \\
K \arrow[r, "\iota"'] & M \arrow[r, shift left=0.8ex, "f"] \arrow[r, shift right=0.8ex, "0"'] & N
\end{tikzcd}
```

```tikz fig-3
\begin{tikzpicture}[scale=0.68, >=Latex]
  \fill[teal!8, rounded corners=2pt] (0,0) rectangle (3.55,2.55);
  \node[font=\small, text=teal!65!black] at (2.95,2.22) {$\mathbb{N}^2$};
  \draw[->, black!45, line width=0.6pt] (-3.55,0) -- (3.75,0) node[right, font=\small, text=black] {$a$};
  \draw[->, black!45, line width=0.6pt] (0,-2.45) -- (0,2.75) node[above, font=\small, text=black] {$b$};
  \foreach \x in {-3,-2,-1,0,1,2,3} {
    \foreach \y in {-2,-1,0,1,2} {
      \fill[black!28] (\x,\y) circle (1.3pt);
    }
  }
  \draw[teal!65!black, very thick] (-3.3,2.2) -- (3.3,-2.2);
  \foreach \x/\y in {-3/2, 0/0, 3/-2} {
    \fill[teal!65!black] (\x,\y) circle (3.0pt);
  }
  \node[fill=white, inner sep=1pt, font=\small, text=teal!65!black] at (-2.35,0.74) {$\ker f$};
  \node[right, font=\small, text=teal!65!black] at (3.08,-2.05) {$(3,-2)$};
  \draw[red!62!black, thick, dashed] (-0.45,2.3) -- (3.45,-0.3);
  \fill[red!62!black] (0,2) circle (3.0pt);
  \fill[red!62!black] (3,0) circle (3.0pt);
  \node[above right, font=\small, text=red!62!black] at (0.08,2.02) {$(0,2)$};
  \node[above right, font=\small, text=red!62!black] at (3.02,0.06) {$(3,0)$};
  \node[right, font=\small, text=red!62!black] at (1.45,1.55) {$2a+3b=6$};
\end{tikzpicture}
```

```tikz fig-4
\begin{tikzcd}[column sep=2.6em,row sep=2.4em]
0 \arrow[r,hook] \arrow[d,draw=red!70!black,"0"'] & 0 \arrow[r,"0"] \arrow[d,"\sim"] & \mathbb Z[1] \arrow[d,"\mathrm{id}"] \\
\mathbb Z[0] \arrow[r,hook,"\iota"'] & E \arrow[r,"p"'] & \mathbb Z[1]
\end{tikzcd}
```
