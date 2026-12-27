+++
order = 37
catalog_order = 92
related = ["category", "higher-category", "segal-condition", "simplicial-anima", "diagram"]
glossary = ["I:homotopy-coherent"]
tags = ["GQBD", "G295", "G2KC"]
keywords = ["同伦相容图表", "homotopy-coherent diagram", "Stasheff 五边形"]

[[references]]
author = "Animarium"
title = "Stable Homotopy Theory and Higher Algebra"
url = "https://animarium.org/stable-homotopy-higher-algebra/section/introduction-to-infinity-categories/composition-commutative-diagrams-and-animae/index.html"
lang = "en"
locators = [{locator = "§1.4, Axioms D.1–2 and Proposition 1.4.5"}]

[[references]]
author = "Animarium"
title = "Stable Homotopy Theory and Higher Algebra"
url = "https://animarium.org/stable-homotopy-higher-algebra/introduction/index.html"
lang = "en"
locators = [{locator = "Introduction, associativity of loop concatenation"}]

[[references]]
author = "Jacob Lurie"
title = "Kerodon"
url = "https://kerodon.net/tag/00J3"
lang = "en"
locators = [{locator = "Theorem 1.5.7.1"}]

[[references]]
author = "Animarium"
title = "Stable Homotopy Theory and Higher Algebra"
url = "https://animarium.org/stable-homotopy-higher-algebra/entry/characterizations-of-stable-infinity-categories/"
lang = "en"
locators = [{locator = "Theorem 4.2.3"}]
+++

# 同伦相容

复合同一串态射时，我们可以用结合同伦来比较不同的加括号方式。有时，从一种加括号的方式变到另一种，有好几条路可走，每条路都给出一个同伦。要使结合律**同伦相容**，还要给出这些同伦之间的同伦，并把这样的比较继续下去。

例如，考虑以同一点为基点的环路。约定 $gf$ 表示先走 $f$，再走 $g$，各用一半时间。现在依次走 $f,g,h$。若先把 $f,g$ 拼起来，它们就合占前半段时间。若先拼 $g,h$，前半段就全用来走 $f$。把总用时定为 $1$，两种拼法给三条环路分配的时间如下。
$$
\begin{array}{c|ccc}
 & f & g & h\\ \hline
 h(gf) & \tfrac14 & \tfrac14 & \tfrac12\\[3pt]
 (hg)f & \tfrac12 & \tfrac14 & \tfrac14
\end{array}
$$
让三段用时从第一行线性地变到第二行，始终按 $f,g,h$ 的次序走，就得到从 $h(gf)$ 到 $(hg)f$ 的同伦。

再添一条环路 $k$，仍按 $f,g,h,k$ 的次序走。从 $((kh)g)f$ 变到 $k(h(gf))$，可以沿下图右侧走两步，也可以沿左侧走三步。

![五边形从最上方的顶点到右下角有两条路线。右侧经过两条边，左侧经过三条边。](#fig-1)
*Stasheff 五边形 $K_4$ 的五个顶点对应四条环路的五种加括号方式。每条边表示一次结合同伦。*

沿这两条路线分别走一遍，就有了两种调整用时的办法。用同一个参数 $t\in[0,1]$ 表示沿各自路线走到了哪里，记此时两种办法给出的四段用时为 $a(t)$ 和 $b(t)$。固定 $t$，让另一个参数 $s$ 从 $0$ 变到 $1$，在这两种分配之间作线性插值，得到
$$
D(s,t)=(1-s)a(t)+s\,b(t).
$$
四段用时始终为正，和仍为 $1$。两条路线的起点和终点分别相同，故 $a(0)=b(0)$，$a(1)=b(1)$。因此改变 $s$ 时，$t=0$ 和 $t=1$ 处的拼法都不变。这样就得到了保持两端不动的同伦，把原来的两个同伦联系起来。环路再多些，还要使高阶同伦在各个面上与先前选定的同伦相符。

## 定义

设 $I$ 是小范畴，$\mathcal C$ 是范畴。$\mathcal C$ 中形状为 $I$ 的**同伦相容图表**是[[functor|函子]]
$$
F\colon I\longrightarrow\mathcal C.
$$
例如，若 $I$ 是经典范畴，沿 $I$ 中的两条路线复合得到同一态射，$F$ 就给出 $\mathcal C$ 中相应的两个复合之间的同伦。函子还规定了这些同伦彼此如何相容。

## 例子

**三个态射的复合.** 考虑[[diagram|图表]] $F\colon[3]\to\mathcal C$，记 $X_i=F(i)$，$f_{ij}=F(i\to j)$。除了依次可复合的 $f_{01},f_{12},f_{23}$，图表还给出四面体的另外三条边 $f_{02},f_{13},f_{03}$。

![四面体的四个顶点分别为 X₀、X₁、X₂、X₃，各条边从编号小的顶点指向编号大的顶点。](#fig-tetra)
*在每个三角面上，沿两条短边的复合与长边之间都有指定的同伦。*

记顶点 $i,j,k$ 所在的三角面给出的同伦为
$$
H_{ijk}\colon f_{jk}f_{ij}\simeq f_{ik}\qquad(i<j<k).
$$
从 $(f_{23}f_{12})f_{01}$ 到 $f_{03}$ 可以走下图中的两条路径。它们都在映射生象 $\operatorname{Map}_{\mathcal C}(X_0,X_3)$ 中。一条先用 $H_{123}$ 把 $f_{23}f_{12}$ 换成 $f_{13}$，再用 $H_{013}$。另一条先沿结合同伦 $\alpha$ 走到 $f_{23}(f_{12}f_{01})$，再依次用 $H_{012}$ 和 $H_{023}$。

![两条路径都从左上角到右下角。沿上边和右边依次用面 123 和 013。沿左边先用结合同伦，再用面 012，最后沿下边用面 023。](#fig-faces)
*四面体的内部给出这两条路径之间的同伦。变形时起点 $(f_{23}f_{12})f_{01}$ 和终点 $f_{03}$ 都保持不动。*

**四个面未必相容.** 反过来，若已给定六条边和每个面上的同伦，能否把四面体填起来？

在 $\mathsf{An}$ 中，取 $X_0=X_1=X_2=*$，$X_3=S^1$。前三个顶点之间的态射都是恒等态射，到 $X_3$ 的三个态射都取同一点 $p\colon *\to S^1$。这样就固定了六条边。此时 $H_{012}$ 是常值同伦，其余三个面上的同伦都是以 $p$ 为基点的环路。记 $H_{123},H_{013},H_{023}$ 的环绕数依次为 $m_{123},m_{013},m_{023}$。

沿上边和右边走，环绕数相加。沿左边走时，$\alpha$ 和 $H_{012}$ 都给出常值路径，所以第二条路线的环绕数只来自下边。在圆周上，环绕数相同的两条环路只要都以 $p$ 为基点，就可以保持基点不动，把一条连续变形到另一条。反过来，这样的变形保持环绕数不变。因而四个面能延拓成图表，当且仅当
$$
m_{123}+m_{013}=m_{023}.
$$

例如，三个环绕数依次为 $(1,0,0)$ 时不能延拓。若三个面上都取常值同伦，就能延拓。也可以让 $H_{123}$ 和 $H_{023}$ 取同一条绕圆周一圈的环路，$H_{013}$ 仍取常值同伦。这样，第一条路径在开头绕一圈，第二条路径在末尾绕一圈，两者的环绕数相同，因而也能延拓。

**经典范畴.** 若 $\mathcal C$ 是经典范畴，映射生象是静止的。因此能给出 $H_{ijk}$ 当且仅当 $f_{jk}f_{ij}=f_{ik}$。等式成立时，同伦的选择构成可缩的生象，也无须另选更高维的相容数据。

## 性质

**取同伦范畴.** 函子 $F$ 诱导经典范畴之间的函子
$$
\mathrm hF\colon\mathrm hI\longrightarrow\mathrm h\mathcal C.
$$
在圆周的例子中，最后两种选法的六条边完全一样，面 $123$ 和面 $023$ 上指定的同伦却不同。取同伦范畴后得到的函子相同，单凭这个函子就无法分辨 $H_{123}$ 是常值同伦，还是绕了圆周一圈。

那么，给定函子 $I\to\mathrm h\mathcal C$，能否找到某个同伦相容图表，使它诱导这个函子？当 $I$ 是由有向图自由生成的经典范畴时，这样的提升总是存在。为每个生成态射的像选取一个代表。由于生成态射之间没有额外的关系，这些代表可以延拓成同伦相容图表 $I\to\mathcal C$。例如，对伸展 $1\leftarrow 0\to 2$，只需为两个态射的像各选一个代表。

**交换方块.** 固定方块的四条边。沿对角线把方块分成两个三角形，就能看出使方块交换还要给出什么。

![从左上角到右下角的对角线 h 把方块分成两个三角形。](#fig-2)
*右上、左下两个三角形分别给出路径 $\sigma_1\colon g'f\simeq h$ 和 $\sigma_2\colon f'g\simeq h$。*

在 $\mathsf{Cat}$ 中，两个 $[2]$ 沿各自的长边 $[1]$ 作推出，得到 $[1]\times[1]$。相应地，方块组成的函子范畴可以写成拉回
$$
\begin{aligned}
&\operatorname{Fun}([1]\times[1],\mathcal C)\\
&\simeq\operatorname{Fun}([2],\mathcal C)
\times_{\operatorname{Fun}([1],\mathcal C)}
\operatorname{Fun}([2],\mathcal C).
\end{aligned}
$$
从 $g'f$ 出发，先沿 $\sigma_1$ 走到 $h$，再沿 $\sigma_2$ 反向走到 $f'g$，就得到从 $g'f$ 到 $f'g$ 的路径。反过来，给定这样的路径，取 $h=f'g$，让 $\sigma_2$ 为常值路径，$\sigma_1$ 为给定的路径即可。允许对角线 $h$ 变化时，所有 $(h,\sigma_2)$ 构成可缩的生象。因而固定四条边后，给出交换方块就相当于给出这两个复合之间的路径。

**推出方块.** 固定四条边后，方块是不是推出方块，还可能取决于选了哪条路径。例如，在[[stable-category|稳定范畴]]中取非零对象 $A$。下图的四条边全为零，两个复合也都是零。因此使方块交换的同伦 $H$ 是映射生象 $\operatorname{Map}(A,\Sigma A)$ 中以零态射为基点的环路。

![从 A 到两个零对象，再到悬挂 ΣA 的方块，内有指定同伦 H。](#fig-susp)

沿左边和上边作推出，得到 $P=0\amalg_A0\simeq\Sigma A$。推出的泛性质给出自然等价
$$
\Omega_0\operatorname{Map}(A,\Sigma A)
\simeq\operatorname{Map}(P,\Sigma A).
$$
记 $H$ 对应的比较态射为 $u_H\colon P\to\Sigma A$。

![上边和左边的推出为 P。从 P 到悬挂 ΣA 的虚线表示由 H 确定的比较态射。](#fig-compare)
*左上方的小方块是推出方块。带有指定同伦 $H$ 的外方块是推出方块，当且仅当 $u_H$ 是等价。*

把 $P$ 认作 $\Sigma A$。若选取使 $u_H$ 为恒等态射的环路 $H$，外方块就是推出方块。若取常值环路，$u_H$ 就是零态射。由于悬挂是等价函子，$\Sigma A$ 仍非零，所以这个零态射不是等价，外方块也就不是推出方块。

## 关联

**任意多个态射的复合.** 用[[complete-segal-anima|完备 Segal 生象]]分别表示 $I$ 和 $\mathcal C$。记 $N_n(I)=\operatorname{Map}_{\mathsf{Cat}}([n],I)$，对 $\mathcal C$ 也采用同样的记号。给出函子 $F\colon I\to\mathcal C$，相当于给出单纯生象的态射
$$
N_\bullet(I)\longrightarrow N_\bullet(\mathcal C).
$$
每个 $n$ 维单形都给出 $n$ 个依次可复合的态射。上式同时记录了函子如何作用于各层，以及这些作用与面映射、退化映射的相容性。

**粘合与下降.** 把经典概形沿开子概形粘合时，给出两两交上的同构 $\varphi_{ij}$ 后，还要在三重交上检验
$$
\varphi_{jk}\circ\varphi_{ij}=\varphi_{ik}.
$$
对于生象值层 $\mathcal F$，单个覆盖态射 $U\to X$ 的 Čech 脉 $U_\bullet\to X$ 给出
$$
\mathcal F(X)\simeq\lim_{[n]\in\mathbb{\Delta}}\mathcal F(U_n).
$$
右边是余单纯图表的[[totalization|整体化]]。其中的一点给出 $U$ 上的截面 $s$。沿两个投影 $p_1,p_2\colon U\times_X U\to U$ 拉回 $s$，就得到 $U\times_X U$ 上的两个截面 $p_1^*s$ 和 $p_2^*s$。整体化中的这一点还给出同伦 $p_1^*s\simeq p_2^*s$，以及三重和更高重交叠上的相容同伦。

# homotopy-coherent

When we compose a sequence of morphisms, an associativity homotopy compares two ways of grouping them. There may be several routes from one parenthesization to another, each giving a homotopy. For associativity to be **homotopy coherent**, we must also specify homotopies between these homotopies and continue the comparisons in higher dimensions.

For example, consider loops at a common basepoint. Write $gf$ for the loop that traverses $f$ and then $g$, allotting half the unit interval to each. Now traverse $f,g,h$ in that order. If we concatenate $f$ and $g$ first, they share the first half of the interval. If we concatenate $g$ and $h$ first, $f$ takes the entire first half. The two allocations of time are
$$
\begin{array}{c|ccc}
 & f & g & h\\ \hline
 h(gf) & \tfrac14 & \tfrac14 & \tfrac12\\[3pt]
 (hg)f & \tfrac12 & \tfrac14 & \tfrac14
\end{array}
$$
Interpolating linearly from the first row to the second gives a homotopy from $h(gf)$ to $(hg)f$. Throughout the homotopy we traverse the same loops in the same order.

Now add a fourth loop $k$, keeping the order $f,g,h,k$. We can go from $((kh)g)f$ to $k(h(gf))$ in two steps on the right of the pentagon or three on the left.

![Two routes lead from the top vertex to the lower right, one along two edges and one along three.](#fig-1)
*The vertices of the Stasheff pentagon $K_4$ are the five ways to parenthesize four loops. Each edge represents an associativity homotopy.*

The two routes give two ways to adjust the durations. Parametrize both routes by $t\in[0,1]$ and write $a(t)$ and $b(t)$ for the respective lists of four durations. At each $t$, use a second parameter $s\in[0,1]$ to interpolate linearly between the two lists by setting
$$
D(s,t)=(1-s)a(t)+s\,b(t).
$$
The four durations stay positive and sum to $1$. Since the routes have the same endpoints, $a(0)=b(0)$ and $a(1)=b(1)$. Varying $s$ therefore leaves the concatenations at $t=0$ and $t=1$ fixed. This gives a homotopy between the two homotopies relative to their endpoints. For longer strings of loops, the higher homotopies must agree on each face with the comparisons already chosen.

## Definition

Let $I$ be a small category and $\mathcal C$ a category. A **homotopy-coherent diagram** of shape $I$ in $\mathcal C$ is a [[functor|functor]]
$$
F\colon I\longrightarrow\mathcal C.
$$

For instance, suppose $I$ is an ordinary category. Whenever two routes in $I$ have the same composite, $F$ gives a homotopy between the corresponding composites in $\mathcal C$. It also specifies how these homotopies fit together.

## Examples

**Composing three morphisms.** Given a [[diagram|diagram]] $F\colon[3]\to\mathcal C$, write $X_i=F(i)$ and $f_{ij}=F(i\to j)$. In addition to the successive morphisms $f_{01},f_{12},f_{23}$, the diagram specifies the other three edges $f_{02},f_{13},f_{03}$ of the tetrahedron.

![The four vertices are X₀, X₁, X₂ and X₃. Each edge goes from the lower to the higher index.](#fig-tetra)
*Each face comes with a homotopy between the composite of the two short edges and the long edge.*

For the face with vertices $i,j,k$, write
$$
H_{ijk}\colon f_{jk}f_{ij}\simeq f_{ik}\qquad(i<j<k).
$$
The diagram gives two paths from $(f_{23}f_{12})f_{01}$ to $f_{03}$ in the mapping anima $\operatorname{Map}_{\mathcal C}(X_0,X_3)$. One uses $H_{123}$ to replace $f_{23}f_{12}$ by $f_{13}$ and then follows $H_{013}$. The other first follows the associativity homotopy $\alpha$ to $f_{23}(f_{12}f_{01})$, then uses $H_{012}$ and $H_{023}$ in turn.

![The upper route uses faces 123 and 013. The other route uses associativity followed by faces 012 and 023.](#fig-faces)
*The interior of the tetrahedron gives a homotopy between these paths that fixes both endpoints $(f_{23}f_{12})f_{01}$ and $f_{03}$.*

**Four faces need not fit together.** Conversely, if we specify all six edges and a homotopy on each face, can we fill the tetrahedron?

In $\mathsf{An}$ take $X_0=X_1=X_2=*$ and $X_3=S^1$. Use identity maps among the first three vertices and the same point $p\colon *\to S^1$ for each map to $X_3$. This fixes all six edges. Then $H_{012}$ is constant, and the other three face homotopies are loops based at $p$. Write $m_{123},m_{013},m_{023}$ for the winding numbers of $H_{123},H_{013},H_{023}$, respectively.

Along the top and right edges, the winding numbers add. On the left, both $\alpha$ and $H_{012}$ give constant paths, so only the bottom edge contributes to the winding number of the second path. Two loops in the circle based at $p$ are homotopic relative to the basepoint precisely when they have the same winding number. Thus the four faces extend to a diagram if and only if
$$
m_{123}+m_{013}=m_{023}.
$$
For example, the triple $(1,0,0)$ rules out an extension. If all three loops are constant, the faces do extend. We can also take the same loop winding once around the circle for $H_{123}$ and $H_{023}$, keeping $H_{013}$ constant. The first path traverses this loop at the beginning and the second at the end. Their winding numbers agree, so the faces again extend.

**Ordinary categories.** If $\mathcal C$ is ordinary, its mapping animae are discrete. Then $H_{ijk}$ exists precisely when $f_{jk}f_{ij}=f_{ik}$. In that case the choices form a contractible anima and no further coherence data are needed.

## Properties

**Passage to homotopy categories.** The functor $F$ induces a functor of ordinary categories
$$
\mathrm hF\colon\mathrm hI\longrightarrow\mathrm h\mathcal C.
$$
In the circle example, the last two choices agree on all six edges but differ in the homotopies on faces $123$ and $023$. Their extensions induce the same functor on homotopy categories. From this functor we cannot tell whether $H_{123}$ is constant or winds once around the circle.

A different question is whether a given functor $I\to\mathrm h\mathcal C$ admits any lift at all. If $I$ is the ordinary category freely generated by a directed graph, the answer is yes. Choose a representative for the image of each generating morphism. Since the generators satisfy no further relations, these choices extend to a homotopy-coherent diagram $I\to\mathcal C$. For the span $1\leftarrow 0\to 2$, for instance, it suffices to choose representatives for the two legs.

**Commutative squares.** Fix the four sides of a square. Cutting it along the diagonal shows what else we need to make the square commute.

![The diagonal h from top left to bottom right divides the square into two triangles.](#fig-2)
*The upper right triangle gives a path $\sigma_1\colon g'f\simeq h$ and the lower left one a path $\sigma_2\colon f'g\simeq h$.*

In $\mathsf{Cat}$, the pushout of two copies of $[2]$ along their long edges $[1]$ is $[1]\times[1]$. Hence we can express the functor category of squares as a pullback
$$
\begin{aligned}
&\operatorname{Fun}([1]\times[1],\mathcal C)\\
&\simeq\operatorname{Fun}([2],\mathcal C)
\times_{\operatorname{Fun}([1],\mathcal C)}
\operatorname{Fun}([2],\mathcal C).
\end{aligned}
$$
Follow $\sigma_1$ from $g'f$ to $h$ and then $\sigma_2$ in reverse to reach $f'g$. Conversely, given a path from $g'f$ to $f'g$, take $h=f'g$, let $\sigma_2$ be constant and use the given path as $\sigma_1$. As $h$ varies, the pairs $(h,\sigma_2)$ form a contractible anima. Thus giving a commutative square with the four sides fixed amounts to giving a path between the two composites.

**Pushout squares.** Even with all four sides fixed, the choice of path can determine whether a square is a pushout. For example, let $A$ be a nonzero object of a [[stable-category|stable category]]. All four morphisms below are zero, so both composites are zero. A homotopy $H$ filling the square is therefore a loop at zero in $\operatorname{Map}(A,\Sigma A)$.

![A square from A through two zero objects to the suspension of A with a specified homotopy H.](#fig-susp)

Form the pushout $P=0\amalg_A0\simeq\Sigma A$ of the top and left sides. Its universal property gives a natural equivalence
$$
\Omega_0\operatorname{Map}(A,\Sigma A)
\simeq\operatorname{Map}(P,\Sigma A).
$$
Write $u_H\colon P\to\Sigma A$ for the comparison map corresponding to $H$.

![The top and left maps have pushout P. The dashed comparison map to the suspension depends on H.](#fig-compare)
*The upper left square is a pushout. The outer square with its specified homotopy $H$ is a pushout if and only if $u_H$ is an equivalence.*

Identify $P$ with $\Sigma A$. If we choose the loop $H$ for which $u_H$ is the identity, the outer square is a pushout. If we choose the constant loop, $u_H$ is the zero morphism. Since suspension is an equivalence of categories and $A$ is nonzero, $\Sigma A$ is also nonzero. The zero morphism cannot be an equivalence, so this square is not a pushout.

## Connections

**Longer strings.** Represent $I$ and $\mathcal C$ by their [[complete-segal-anima|complete Segal animae]]. Write $N_n(I)=\operatorname{Map}_{\mathsf{Cat}}([n],I)$ and similarly for $\mathcal C$. Giving a functor $F\colon I\to\mathcal C$ amounts to giving a map of simplicial animae
$$
N_\bullet(I)\longrightarrow N_\bullet(\mathcal C).
$$
Each $n$-simplex gives a string of $n$ composable morphisms. The map above records how $F$ acts in every degree and how these actions are compatible with the face and degeneracy maps.

**Gluing and descent.** To glue ordinary schemes along open subschemes by isomorphisms $\varphi_{ij}$ on pairwise overlaps, one checks the cocycle identity on each triple overlap.
$$
\varphi_{jk}\circ\varphi_{ij}=\varphi_{ik}.
$$
For a sheaf $\mathcal F$ of animae and the Čech nerve $U_\bullet\to X$ of a single covering morphism $U\to X$, descent gives
$$
\mathcal F(X)\simeq\lim_{[n]\in\mathbb{\Delta}}\mathcal F(U_n).
$$
A point of the [[totalization|totalization]] on the right gives a section $s$ over $U$. Pulling back along the two projections $p_1,p_2\colon U\times_X U\to U$ gives two sections $p_1^*s$ and $p_2^*s$ over $U\times_X U$. The same point of the totalization also specifies a homotopy $p_1^*s\simeq p_2^*s$ and coherent higher homotopies on triple and higher overlaps.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[>=Latex, every node/.style={font=\small}]
  \coordinate (Q0) at (90:1.75);
  \coordinate (Q1) at (18:1.95);
  \coordinate (Q2) at (-54:1.85);
  \coordinate (Q3) at (-126:1.85);
  \coordinate (Q4) at (162:1.95);
  \fill[teal!8] (Q0) -- (Q1) -- (Q2) -- (Q3) -- (Q4) -- cycle;

  \node[inner sep=2pt] (N0) at (90:2.05) {$((kh)g)f$};
  \node[inner sep=2pt] (N1) at (18:2.45) {$(kh)(gf)$};
  \node[inner sep=2pt] (N2) at (-54:2.22) {$k(h(gf))$};
  \node[inner sep=2pt] (N3) at (-126:2.22) {$k((hg)f)$};
  \node[inner sep=2pt] (N4) at (162:2.45) {$(k(hg))f$};

  \draw[->, teal!65!black, line width=0.8pt] (N0) -- (N1);
  \draw[->, teal!65!black, line width=0.8pt] (N1) -- (N2);

  \draw[->, red!62!black, line width=0.75pt] (N0) -- (N4);
  \draw[->, red!62!black, line width=0.75pt] (N4) -- (N3);
  \draw[->, red!62!black, line width=0.75pt] (N3) -- (N2);

  \node[teal!65!black] at (0,-0.05) {$\Downarrow\;K_4$};
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzcd}[column sep=3.8em, row sep=3.2em]
X_{00} \arrow[r, "f"] \arrow[d, "g"'] \arrow[dr, "h" description, ""{name=Diag, inner sep=0pt}] & X_{01} \arrow[d, "g'"] \\
X_{10} \arrow[r, "f'"'] & X_{11}
\arrow[from=Diag, to=1-2, phantom, "\sigma_1"]
\arrow[from=2-1, to=Diag, phantom, "\sigma_2"]
\end{tikzcd}
```

```tikz fig-faces
\begin{tikzpicture}[>=Latex, every node/.style={font=\small}]
  \node (A) at (0,1) {$(f_{23} f_{12}) f_{01}$};
  \node (B) at (4.75,1) {$f_{13} f_{01}$};
  \node (D) at (0,-0.6) {$f_{23} (f_{12} f_{01})$};
  \node (E) at (0,-2.2) {$f_{23} f_{02}$};
  \node (C) at (4.75,-2.2) {$f_{03}$};
  \draw[->, teal!65!black,thick] (A) -- node[above] {$H_{123} f_{01}$} (B);
  \draw[->, teal!65!black,thick] (B) -- node[right] {$H_{013}$} (C);
  \draw[->, red!62!black,thick] (A) -- node[left] {$\alpha$} (D);
  \draw[->, red!62!black,thick] (D) -- node[left] {$f_{23} H_{012}$} (E);
  \draw[->, red!62!black,thick] (E) -- node[below] {$H_{023}$} (C);
\end{tikzpicture}
```

```tikz fig-tetra
\begin{tikzpicture}[>=Latex, every node/.style={font=\small}]
  \node (A) at (-3.0,0) {$X_0$};
  \node (B) at (0,3.6) {$X_1$};
  \node (C) at (0,1.15) {$X_2$};
  \node (D) at (3.0,0) {$X_3$};
  \draw[->,teal!65!black,thick] (A) -- node[above left] {$f_{01}$} (B);
  \draw[->,teal!65!black,thick] (B) -- node[right] {$f_{12}$} (C);
  \draw[->,teal!65!black,thick] (C) -- node[above right] {$f_{23}$} (D);
  \draw[->] (A) -- node[above left] {$f_{02}$} (C);
  \draw[->] (B) -- node[above right] {$f_{13}$} (D);
  \draw[->] (A) -- node[below] {$f_{03}$} (D);
\end{tikzpicture}
```

```tikz fig-susp
\begin{tikzcd}[column sep=3em,row sep=2.4em]
A \arrow[r] \arrow[d] \arrow[dr,phantom,"H" description] & 0 \arrow[d] \\
0 \arrow[r] & \Sigma A
\end{tikzcd}
```

```tikz fig-compare
\begin{tikzcd}[column sep=2.2em, row sep=1.65em]
 A\arrow[r]\arrow[d]&0\arrow[d]\arrow[ddr,bend left=24,"0"]&\\
 0\arrow[r]\arrow[drr,bend right=22,"0"']&P\arrow[dr,dashed,teal!65!black,"u_H"']&\\
 &&\Sigma A
\end{tikzcd}
```
