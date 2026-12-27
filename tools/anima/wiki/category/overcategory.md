+++
order = 46
catalog_order = 127
related = ["undercategory", "terminal-object", "pullback-category", "base-change-schemes", "fiber"]
glossary = ["I:overcategory (slice category)"]
aliases = ["切片范畴", "slice category"]

[[references]]
author = "Rune Haugseng"
title = "Yet another introduction to ∞-categories"
url = "https://runegha.folk.ntnu.no/naivecat_web.pdf"
lang = "en"
locators = [{page = 102, locator = "Corollary 5.6.3 and Example 5.6.5"}, {page = 103, locator = "Corollary 5.6.10 (dual)"}]
+++

# 俯范畴

给集合 $T$ 的每个元素涂上红、蓝两色中的一种，就得到一个映射 $f\colon T\to X$，其中 $X=\{\text{红},\text{蓝}\}$。若另一个集合 $S$ 也有了着色 $g\colon S\to X$，那么映射 $u\colon T\to S$ 保持颜色，恰好是说

$$
g\circ u=f.
$$

固定颜色集 $X$，带着色的集合和保色映射就组成 $X$ 上的俯范畴 $\mathsf{Set}_{/X}$。在一般范畴中也可以固定终点 $X$，把所有指向 $X$ 的态射当作对象。这时，等式 $g\circ u=f$ 要换成什么条件？

## 定义

设 $X$ 是范畴 $\mathcal C$ 中的对象。把箭头范畴 $\operatorname{Fun}([1],\mathcal C)$ 中每条箭头送到它的终点，得到函子 $\operatorname{ev}_1\colon\operatorname{Fun}([1],\mathcal C)\to\mathcal C$。它在 $X$ 处的[[fiber|纤维]]称为 $X$ 上的**俯范畴**，也叫切片范畴，
$$
\mathcal C_{/X}\coloneqq\operatorname{Fun}([1],\mathcal C)\times_{\operatorname{ev}_1,\mathcal C}\{X\}.
$$

$\mathcal C_{/X}$ 的对象是 $\mathcal C$ 中的箭头 $f\colon T\to X$。取箭头的起点，得到忘却函子 $U_X\coloneqq\operatorname{ev}_0\colon\mathcal C_{/X}\to\mathcal C$，$(T\xrightarrow{f}X)\mapsto T$。

从 $f\colon T\to X$ 到 $g\colon S\to X$ 的态射由 $u\colon T\to S$ 和指定的同伦 $\alpha\colon g\circ u\simeq f$ 组成。

![上边为 u，两条斜边为 f 和 g，三角形内的 α 从复合指向 f](#fig-1)
*固定 $u$ 以后，使三角形交换的同伦 $\alpha$ 仍是态射的一部分。*

因此，映射生象是后复合映射 $g_*(u)=g\circ u$ 在 $f$ 处的纤维，

$$
\begin{aligned}
g_*&\colon\operatorname{Map}_{\mathcal C}(T,S)\to\operatorname{Map}_{\mathcal C}(T,X),\\
\operatorname{Map}_{\mathcal C_{/X}}(f,g)&\simeq\operatorname{fib}_f(g_*).
\end{aligned}
$$

## 例子

**经典范畴.** 若 $\mathcal C$ 是经典范畴，则只有 $g\circ u=f$ 时才能选到 $\alpha$，这时所有选择构成可缩生象。因此

$$
\operatorname{Hom}_{\mathcal C_{/X}}(f,g)
=\{u\in\operatorname{Hom}_{\mathcal C}(T,S)\mid g\circ u=f\}.
$$

**保色映射和同色点对.** 回到着色的例子。设 $T$ 中有一个红点和两个蓝点，$S$ 中有两个红点和三个蓝点。要给出保色映射 $T\to S$，就得为 $T$ 中每个点各选一个同色的像。红点的像有两种选法，每个蓝点的像有三种选法，故

$$
\lvert\operatorname{Hom}_{\mathsf{Set}_{/X}}(f,g)\rvert=2\cdot 3^2=18.
$$

若只从 $T,S$ 中各取一个点，要求两点同色，就得到[[pullback-category|拉回]] $T\times_X S$ 的一个元素。红红和蓝蓝两种情形互不相交，所以

$$
\lvert T\times_X S\rvert=1\cdot 2+2\cdot 3=8.
$$

**圆周上的基点.** 使三角形交换的同伦有时会改变答案。把 $p\colon *\to S^1$ 看作 $\mathsf{An}_{/S^1}$ 的对象。给出它的自态射时，$*\to *$ 的选择构成可缩生象，剩下的选择恰好是以 $p$ 为基点的一条环路。

$$
\begin{aligned}
\operatorname{Map}_{\mathsf{An}_{/S^1}}(p,p)&\simeq *\times_{S^1}*\\
&\simeq\Omega_p S^1\simeq\mathbb Z.
\end{aligned}
$$

这里的整数是环路的环绕数。若先取同伦范畴，再作俯范畴 $(\mathrm h\mathsf{An})_{/S^1}$，就只需检验同伦类相等，无需指定同伦。此时 $p$ 只有恒等自态射。

## 性质

**终对象与积.** 在映射生象的公式中取 $g=\operatorname{id}_X$，得到恒等映射在 $f$ 处的纤维，它是可缩的。故 $\operatorname{id}_X$ 是 $\mathcal C_{/X}$ 的[[terminal-object|终对象]]。

若拉回存在，$f$ 和 $g$ 在俯范畴中的积就是 $T\times_X S\to X$。例如上述八个同色点对按两点的共同颜色着色，就得到两个带着色集合的积。

**基变换.** 给定 $h\colon X'\to X$，与 $h$ 后复合给出函子

$$
\begin{aligned}
h_!\colon\mathcal C_{/X'}&\longrightarrow\mathcal C_{/X},\\
(q\colon Y'\to X')&\longmapsto(h\circ q\colon Y'\to X).
\end{aligned}
$$

设 $\mathcal C$ 中沿 $h$ 的拉回都存在。将 $f\colon T\to X$ 沿 $h$ 拉回，得到 $h^*f\colon X'\times_X T\to X'$。

![将 f 沿 h 拉回，q 和 v 连同外方块的同伦给出指向拉回的虚线箭头](#fig-2)
*给定 $v$ 及同伦 $f\circ v\simeq h\circ q$，拉回的泛性质给出 $X'$ 上的态射 $\tilde v$。*

反过来，令 $v=p_2\circ\tilde v$。将拉回方块的同伦与 $\tilde v$ 所带的同伦合成，就得到

$$
f v=f p_2\tilde v\simeq h p_1\tilde v\simeq hq.
$$

这两个构造互逆，给出自然等价

$$
\operatorname{Map}_{\mathcal C_{/X}}(h_!q,f)
\simeq\operatorname{Map}_{\mathcal C_{/X'}}(q,h^*f).
$$

因此 $h_!\dashv h^*$。在生象范畴以及一般的[[infinity-topos|意象]]中，$h^*$ 还有右伴随 $h_*$，称为**依值积**。

## 关联

**仰范畴与仿射概形.** 固定态射的起点 $A$，就得到[[undercategory|仰范畴]] $\mathcal C_{A/}$。例如取谱把环同态 $R\to B$ 变成概形态射 $\operatorname{Spec}B\to\operatorname{Spec}R$。相应的对偶给出

$$
\mathsf{Aff}_{/\operatorname{Spec}R}\simeq(\mathsf{CRing}_{R/})^{\mathrm{op}}.
$$

**光滑前推.** 设 $X$ 是拟紧拟分离概形，$h\colon X'\to X$ 光滑且有限表现。在母题空间范畴中，$h^*$ 的左伴随记作 $h_\sharp$。它把光滑有限表现态射 $Y'\to X'$ 所对应的母题空间送到复合 $Y'\to X'\to X$ 所对应的母题空间。

当 $h$ 还分离时，稳定母题同伦论中的 $h_!$ 表示[[exceptional-pushforward|反常前推]]，它的右伴随是反常拉回 $h^!$。在俯范畴中，记作 $h_!$ 的后复合的右伴随是 $h^*$。

## 补充

### 忘却函子与极限

忘却函子 $U_X\colon\mathcal C_{/X}\to\mathcal C$ 是由 $T\mapsto\operatorname{Map}_{\mathcal C}(T,X)$ 分类的[[right-fibration|右纤维化]]。设 $D\colon I\to\mathcal C_{/X}$，记 $F=U_XD$。结构映射给出从 $F$ 到 $X$ 的余锥。

若 $F$ 有余极限 $L$，这个余锥诱导 $L\to X$，它就是 $D$ 的余极限。若要计算 $D$ 的极限，则要把 $X$ 和结构映射也纳入图表。设 $\lim_I F$ 和 $\lim_I\operatorname{const}_I X$ 都存在。若下图中的拉回存在，它连同到 $X$ 的投影就给出 $D$ 的极限。

![左上为俯范畴中极限的起点，右上为 F 的极限，下边为从 X 到常值图表极限的对角映射](#fig-limit)
*下边的对角映射 $\delta$ 要求锥中各分量经结构映射复合后，彼此相容地来自同一个到 $X$ 的态射。*

若 $I$ 的几何实现可缩，则 $\delta$ 是等价，因而可先在 $\mathcal C$ 中求极限。仅有连通性还不够。在 $\mathcal C=\mathsf{An}$ 中取 $X=S^1$，让 $I=S^1$ 作指标群胚，令 $D$ 恒取终对象 $\operatorname{id}_{S^1}$。俯范畴中的极限仍是终对象，而

$$
\lim_I F\simeq\operatorname{Map}(S^1,S^1),
\qquad \pi_0\operatorname{Map}(S^1,S^1)\cong\mathbb Z.
$$

按映射的度数，$\operatorname{Map}(S^1,S^1)$ 分成无穷多个连通分支，而俯范畴中的极限忘掉结构映射后得到的是连通的 $S^1$。

### 光滑流形中不存在的拉回

设 $\mathcal C$ 是无边界光滑流形的经典范畴，令 $m(x,y)=xy$。若 $m$ 与 $0$ 在 $\mathcal C_{/\mathbb R}$ 中有积，就有下列拉回方块。

![假设 P 是实平面到实直线的乘积函数在零点的纤维，从 P 到实平面的映射为 j](#fig-axes)
*两条坐标轴的参数曲线 $a(t)=(t,0)$、$b(t)=(0,t)$ 都满足 $m\circ a=m\circ b=0$。*

由泛性质，$a,b$ 提升到 $P$ 中的两条曲线。对单点应用同一个泛性质，两条提升在 $t=0$ 时经过同一点 $z$。对提升曲线求导可知，$\mathrm d j_z$ 的像包含两个坐标向量，故它是满射。由浸没定理，$j(P)$ 包含原点的一个邻域，这与 $j(P)\subseteq\{(x,y)\mid xy=0\}$ 矛盾。

# overcategory (slice category)

Coloring each element of a set $T$ red or blue amounts to giving a map $f\colon T\to X$, where $X=\{\text{red},\text{blue}\}$. Given a coloring $g\colon S\to X$ of another set, a map $u\colon T\to S$ preserves colors exactly when

$$
g\circ u=f.
$$

For a fixed set of colors $X$, colored sets and color-preserving maps form the slice category $\mathsf{Set}_{/X}$. In any category we can likewise fix an object $X$ and take all arrows ending at $X$ as objects of a new category. What replaces the equality $g\circ u=f$ in a general category?

## Definition

Let $X\in\mathcal C$. Evaluation at the endpoint of an arrow gives a functor $\operatorname{ev}_1\colon\operatorname{Fun}([1],\mathcal C)\to\mathcal C$. Its [[fiber|fiber]] at $X$ is the **overcategory**, or slice category, over $X$,
$$
\mathcal C_{/X}\coloneqq\operatorname{Fun}([1],\mathcal C)\times_{\operatorname{ev}_1,\mathcal C}\{X\}.
$$

An object of $\mathcal C_{/X}$ is an arrow $f\colon T\to X$ in $\mathcal C$. Evaluation at the starting point gives the forgetful functor $U_X\coloneqq\operatorname{ev}_0\colon\mathcal C_{/X}\to\mathcal C$ sending $(T\xrightarrow{f}X)\mapsto T$.

A morphism from $f\colon T\to X$ to $g\colon S\to X$ consists of a map $u\colon T\to S$ and a specified homotopy $\alpha\colon g\circ u\simeq f$.

![The homotopy inside the triangle goes from the composite of u and g to f](#fig-1)
*Even after fixing $u$, the homotopy $\alpha$ making the triangle commute is part of the morphism.*

Thus the mapping anima is the fiber over $f$ of postcomposition by $g$, given by $g_*(u)=g\circ u$.

$$
\begin{aligned}
g_*&\colon\operatorname{Map}_{\mathcal C}(T,S)\to\operatorname{Map}_{\mathcal C}(T,X),\\
\operatorname{Map}_{\mathcal C_{/X}}(f,g)&\simeq\operatorname{fib}_f(g_*).
\end{aligned}
$$

## Examples

**Ordinary categories.** If $\mathcal C$ is ordinary, a homotopy $\alpha$ exists only when $g\circ u=f$, and then the anima of choices is contractible. Hence

$$
\operatorname{Hom}_{\mathcal C_{/X}}(f,g)
=\{u\in\operatorname{Hom}_{\mathcal C}(T,S)\mid g\circ u=f\}.
$$

**Color-preserving maps and pairs of like color.** Suppose $T$ has one red and two blue points, and $S$ has two red and three blue points. A color-preserving map $T\to S$ chooses an image of the same color for each point of $T$. There are two choices for the red point and three for each blue point, so

$$
\lvert\operatorname{Hom}_{\mathsf{Set}_{/X}}(f,g)\rvert=2\cdot 3^2=18.
$$

Picking just one point from each set, both of the same color, gives an element of the [[pullback-category|pullback]] $T\times_X S$. The red pairs and the blue pairs are disjoint, so

$$
\lvert T\times_X S\rvert=1\cdot 2+2\cdot 3=8.
$$

**A basepoint on the circle.** The choice of homotopy making the triangle commute can affect the answer. Regard $p\colon *\to S^1$ as an object of $\mathsf{An}_{/S^1}$. For an endomorphism of $p$ the choice of a map $*\to *$ is contractible. What remains to be chosen is a loop based at $p$.

$$
\begin{aligned}
\operatorname{Map}_{\mathsf{An}_{/S^1}}(p,p)&\simeq *\times_{S^1}*\\
&\simeq\Omega_p S^1\simeq\mathbb Z.
\end{aligned}
$$

The integer is the winding number of the loop. If we first pass to the homotopy category and then form the slice $(\mathrm h\mathsf{An})_{/S^1}$, only equality of homotopy classes is required. There is then just one endomorphism of $p$, the identity.

## Properties

**Terminal object and products.** Setting $g=\operatorname{id}_X$ in the mapping formula gives the fiber of the identity over $f$, which is contractible. Thus $\operatorname{id}_X$ is [[terminal-object|terminal]] in $\mathcal C_{/X}$.

Whenever the pullback exists, the product of $f$ and $g$ in the slice is $T\times_X S\to X$. For instance, coloring each of the eight pairs above by its common color gives the product of the two colored sets.

**Base change.** For $h\colon X'\to X$, postcomposition with $h$ gives a functor

$$
\begin{aligned}
h_!\colon\mathcal C_{/X'}&\longrightarrow\mathcal C_{/X},\\
(q\colon Y'\to X')&\longmapsto(h\circ q\colon Y'\to X).
\end{aligned}
$$

Suppose $\mathcal C$ admits pullbacks along $h$. Pulling back $f\colon T\to X$ along $h$ gives $h^*f\colon X'\times_X T\to X'$.

![Pullback of f along h, with a dashed arrow induced by q, v and a homotopy filling the outer square](#fig-2)
*The universal property of the pullback takes $v$ and a homotopy $f\circ v\simeq h\circ q$ to a map $\tilde v$ over $X'$.*

Conversely, put $v=p_2\circ\tilde v$. Combining the homotopy in the pullback square with the one supplied by $\tilde v$ gives

$$
f v=f p_2\tilde v\simeq h p_1\tilde v\simeq hq.
$$

These constructions are mutually inverse and give a natural equivalence

$$
\operatorname{Map}_{\mathcal C_{/X}}(h_!q,f)
\simeq\operatorname{Map}_{\mathcal C_{/X'}}(q,h^*f).
$$

Thus $h_!\dashv h^*$. In the category of animae, and more generally in any [[infinity-topos|$\infty$-topos]], $h^*$ has a further right adjoint $h_*$, the **dependent product**.

## Connections

**Undercategories and affine schemes.** Fixing the starting point $A$ gives the [[undercategory|undercategory]] $\mathcal C_{A/}$. For instance, taking spectra turns a ring map $R\to B$ into a morphism $\operatorname{Spec}B\to\operatorname{Spec}R$. The resulting duality gives

$$
\mathsf{Aff}_{/\operatorname{Spec}R}\simeq(\mathsf{CRing}_{R/})^{\mathrm{op}}.
$$

**Smooth pushforward.** Let $X$ be a quasi-compact, quasi-separated scheme and let $h\colon X'\to X$ be smooth and finitely presented. On motivic spaces the left adjoint to $h^*$ is denoted by $h_\sharp$. It sends the motivic space associated to a smooth finitely presented map $Y'\to X'$ to the one associated to the composite $Y'\to X'\to X$.

When $h$ is also separated, $h_!$ in stable motivic homotopy theory denotes the [[exceptional-pushforward|exceptional pushforward]], whose right adjoint is the exceptional pullback $h^!$. In the slice categories the functor denoted by $h_!$ is postcomposition, with right adjoint $h^*$.

## Supplements

### Limits and the forgetful functor

The forgetful functor $U_X\colon\mathcal C_{/X}\to\mathcal C$ is the [[right-fibration|right fibration]] classified by $T\mapsto\operatorname{Map}_{\mathcal C}(T,X)$. Let $D\colon I\to\mathcal C_{/X}$ and write $F=U_XD$. The structure maps form a cocone on $F$ with vertex $X$.

If $F$ has a colimit $L$, the cocone induces a map $L\to X$ exhibiting the colimit of $D$ in the slice. To compute the limit of $D$, we must also include $X$ and the structure maps in the diagram. Assume that $\lim_I F$ and $\lim_I\operatorname{const}_I X$ exist. If the pullback below exists, it gives the limit of $D$ together with its projection to $X$.

![The limit in the slice maps to the limit of F over the diagonal from X to the limit of the constant diagram](#fig-limit)
*The diagonal $\delta$ ensures that the composites with the structure maps come coherently from a single map to $X$.*

If the realization of $I$ is contractible, $\delta$ is an equivalence, so the limit can be computed in $\mathcal C$. Connectedness alone does not suffice. In $\mathcal C=\mathsf{An}$, take $X=S^1$, index by the groupoid $I=S^1$, and let $D$ be constant at the terminal object $\operatorname{id}_{S^1}$. Its limit in the slice is still terminal, whereas

$$
\lim_I F\simeq\operatorname{Map}(S^1,S^1),
\qquad \pi_0\operatorname{Map}(S^1,S^1)\cong\mathbb Z.
$$

The degree distinguishes infinitely many components of the mapping anima, while the circle itself is connected.

### A pullback that does not exist in smooth manifolds

Let $\mathcal C$ be the ordinary category of smooth manifolds without boundary and put $m(x,y)=xy$. If $m$ and $0$ had a product in $\mathcal C_{/\mathbb R}$, we would have a pullback square as follows.

![The putative fiber P of multiplication over zero maps to the plane by j](#fig-axes)
*Both coordinate curves $a(t)=(t,0)$ and $b(t)=(0,t)$ satisfy $m\circ a=m\circ b=0$.*

By the universal property, $a$ and $b$ lift to curves in $P$. Applying the same property to a point shows that the lifts meet at a single point $z$ at $t=0$. Differentiating the curves shows that the image of $\mathrm d j_z$ contains both coordinate vectors. The submersion theorem then implies that $j(P)$ contains a neighborhood of the origin, contradicting $j(P)\subseteq\{(x,y)\mid xy=0\}$.

# 图源 / Figure sources

```tikz fig-limit
\begin{tikzcd}
U_X(\lim_I D)\arrow[r]\arrow[d] \arrow[dr,phantom,"\lrcorner",very near start] & \lim_I F \arrow[d]\\
X\arrow[r,"\delta"'] & \lim_I\operatorname{const}_I X
\end{tikzcd}
```

```tikz fig-axes
\begin{tikzcd}
P \arrow[r,"j"]\arrow[d] & \mathbb R^2\arrow[d,"m"]\\
* \arrow[r,"0"'] & \mathbb R
\end{tikzcd}
```

```tikz fig-1
\begin{tikzcd}[column sep=2.3em, row sep=2.6em]
T \arrow[rr, "u"] \arrow[dr, "f"'] & {} \arrow[d, Rightarrow, "{\alpha}", shorten <=0.35em, shorten >=0.55em] & S \arrow[dl, "g"] \\
& X &
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[column sep=3.0em, row sep=2.4em]
Y' \arrow[drr, bend left=16, "v"] \arrow[ddr, bend right=18, "q"'] \arrow[dr, dashed, "\tilde{v}" description] & & \\
& X' \times_X T \arrow[r, "p_2"] \arrow[d, "p_1"'] \arrow[dr, phantom, "\lrcorner", very near start] & T \arrow[d, "f"] \\
& X' \arrow[r, "h"'] & X
\end{tikzcd}
```
