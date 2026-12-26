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
locators = [{locator = "§1.4, Proposition 1.4.5 and Axiom D.2"}]
+++

# 同伦相容

把两条以同一点为基点的环路各压缩到半个单位时间，再首尾相接，就得到一条环路。按这个办法依次走完 $f,g,h$ 三条环路，先拼哪两条会影响每一条分到的时间。
$$
\begin{aligned}
h(gf)&\colon\quad (\tfrac14,\tfrac14,\tfrac12),\\
(hg)f&\colon\quad (\tfrac12,\tfrac14,\tfrac14).
\end{aligned}
$$
让各段用时从第一组线性地变到第二组，就得到两种拼法之间的同伦。

再添一条环路 $k$，从 $((kh)g)f$ 变到 $k(h(gf))$ 已经有两条路线。

![五边形上从最上方到右下方的两条路线分别经过两条边和三条边。](#fig-1)
*Stasheff 五边形的五个顶点对应四条环路的五种加括号方式。每条边改变一次括号的位置。*

沿五边形两侧各得到一条同伦。怎样再把这两条同伦变到一起？在同一时刻，两条同伦各给出一组用时。对这两组数作线性插值，四段用时仍为正，和仍为 $1$。两条路线在起点和终点的用时分别相同，因而插值给出了保持端点不动的同伦。复合、比较复合的同伦以及这些同伦之间的比较要这样一层层相容下去。

## 定义

设 $I$ 是小范畴，$\mathcal C$ 是范畴。$\mathcal C$ 中形状为 $I$ 的**同伦相容图表**是[[functor|函子]]
$$
F\colon I\longrightarrow\mathcal C.
$$

## 例子

**三条箭头的相容条件.** 给定图表 $F\colon[3]\to\mathcal C$，记 $X_i=F(i)$，$f_{ij}=F(i\to j)$。对每个 $i<j<k$，相应的三角形给出同伦
$$
H_{ijk}\colon f_{jk}f_{ij}\simeq f_{ik}.
$$
从三重复合到 $f_{03}$，先用哪个三角形？下图画出映射生象 $\operatorname{Map}_{\mathcal C}(X_0,X_3)$ 中的两条路径，左上角用结合律认同三重复合的两种写法。

![先用面 123，再用面 013，或先用面 012，再用面 023。两条路径的终点都是 f03。](#fig-faces)
*四个面给出方块的四条边。图表还给出两条路径之间保持端点不动的同伦。*

**四个面未必相容.** 在 $\mathsf{An}$ 中取 $X_0=X_1=X_2=*$，$X_3=S^1$。前三点间的箭头都是恒等态射，指向末点的箭头都取同一点 $p\colon *\to S^1$。取 $H_{012}$ 为常值同伦，其余三个面都可以任取一条以 $p$ 为基点的环路。

记这些环路的环绕数为 $m_{ijk}$。取 $(m_{123},m_{013},m_{023})=(1,0,0)$，上图两条路径的环绕数之差就是
$$
(m_{123}+m_{013})-m_{023}=1\ne0.
$$
因此这四个面不能延拓为图表 $[3]\to\mathsf{An}$。若三个面都取常值同伦，两条路径也都是常值的。还可以让 $H_{123}$ 与 $H_{023}$ 取同一条绕圆周一圈的环路，$H_{013}$ 仍取常值。两条路径只差走这条环路的时刻，这两种选法都能延拓。

**经典范畴.** 若 $\mathcal C$ 是经典范畴，映射生象是静止的。此时能给出 $H_{ijk}$ 恰好是说 $f_{jk}f_{ij}=f_{ik}$。等式成立时，同伦的选择构成可缩生象，往上也无须另选相容数据。

## 性质

**取同伦范畴.** 函子 $F$ 诱导经典范畴之间的函子
$$
\mathrm hF\colon\mathrm hI\longrightarrow\mathrm h\mathcal C.
$$
它只保留态射的同伦类，因而无法区分圆周例子中最后两种选法。反过来，若 $I$ 由有向图自由生成，例如伸展 $1\leftarrow0\to2$，为每条生成箭头的像选一个代表，就可以把 $I\to\mathrm h\mathcal C$ 提升为同伦相容图表。

**交换方块.** 固定方块的四条边。沿对角线把方块分成两个三角形，就能看出使方块交换还要给出什么。

![从左上角到右下角的对角线 h 把方块分成两个三角形。](#fig-2)
*两个三角形分别给出 $g'f\simeq h$ 和 $f'g\simeq h$。*

在 $\mathsf{Cat}$ 中，两个 $[2]$ 沿长边 $[1]$ 的推出是 $[1]\times[1]$。因此
$$
\begin{aligned}
&\operatorname{Fun}([1]\times[1],\mathcal C)\\
&\simeq\operatorname{Fun}([2],\mathcal C)
\times_{\operatorname{Fun}([1],\mathcal C)}
\operatorname{Fun}([2],\mathcal C).
\end{aligned}
$$
将第二条路径倒过来，接在第一条后面，就得到从 $g'f$ 到 $f'g$ 的路径。反过来，给定这样的路径，可以取 $h=f'g$，第二条路径取常值。所有二元组 $(h,f'g\simeq h)$ 构成可缩生象。因而固定四条边后，所需的数据等价于两条复合之间的一条路径。

**这条路径会影响推出.** 在[[stable-category|稳定范畴]]中取非零对象 $A$。下图的四条边全为零，填入方块的同伦 $H$ 是映射生象 $\operatorname{Map}(A,\Sigma A)$ 中以零为基点的环路。

![从 A 到两个零对象，再到悬挂 ΣA 的方块，内有指定同伦 H。](#fig-susp)
*由推出的泛性质，$H$ 决定比较态射 $u_H$。*

$$
\Omega_0\operatorname{Map}(A,\Sigma A)
\simeq\operatorname{Map}(\underbrace{0\amalg_A0}_{\simeq\Sigma A},\Sigma A).
$$
取 $u_H$ 为恒等态射，方块就是推出方块。取零态射则不然，因为悬挂是等价函子，$\Sigma A$ 仍非零。

## 关联

**更长的箭头串.** 把 $I$ 与 $\mathcal C$ 分别写成[[complete-segal-anima|完备 Segal 生象]]。记 $N_n(I)=\operatorname{Map}_{\mathsf{Cat}}([n],I)$，对 $\mathcal C$ 也这样记。给出函子 $F$ 等价于给出单纯生象的态射
$$
N_\bullet(I)\longrightarrow N_\bullet(\mathcal C).
$$
这样就同时记录了任意长度的箭头串及其相容关系。

**粘合与下降.** 用同构 $\varphi_{ij}$ 在开集的两两交上粘合经典概形时，三重交上要满足上闭链条件 $\varphi_{jk}\varphi_{ij}=\varphi_{ik}$。对于生象值层 $\mathcal F$，单个覆盖态射 $U\to X$ 的 Čech 脉 $U_\bullet\to X$ 给出
$$
\mathcal F(X)\simeq\lim_{[n]\in\mathbb{\Delta}}\mathcal F(U_n).
$$
右边是余单纯图表的[[totalization|整体化]]。其中的一点给出 $U$ 上的截面、它在 $U\times_X U$ 上两次限制之间的同伦，以及三重和更高重交叠上的相容同伦。

# homotopy-coherent

To concatenate two loops at the same basepoint, give each half the unit interval. For three loops $f,g,h$ traversed in that order, the time allotted to each loop depends on which pair we concatenate first.
$$
\begin{aligned}
h(gf)&\colon\quad (\tfrac14,\tfrac14,\tfrac12),\\
(hg)f&\colon\quad (\tfrac12,\tfrac14,\tfrac14).
\end{aligned}
$$
Varying the three durations linearly from the first triple to the second gives a homotopy between the two concatenations.

Add a fourth loop $k$. There are now two routes from $((kh)g)f$ to $k(h(gf))$ by reassociation.

![Two routes lead from the top vertex of the pentagon to the lower right, one along two edges and one along three.](#fig-1)
*The vertices of the Stasheff pentagon are the five ways to parenthesize four loops. Each edge changes the parentheses once.*

Each route gives a homotopy. How can we deform one homotopy into the other? At each instant the two homotopies give two lists of durations. Interpolate linearly between the lists. All four durations stay positive and add up to $1$. The lists agree at the start and at the end, so this homotopy of homotopies fixes both endpoints. Homotopy coherence asks for such compatibility at every level.

## Definition

Let $I$ be a small category and $\mathcal C$ a category. A **homotopy-coherent diagram** of shape $I$ in $\mathcal C$ is a [[functor|functor]]
$$
F\colon I\longrightarrow\mathcal C.
$$

## Examples

**Coherence for three arrows.** Given a diagram $F\colon[3]\to\mathcal C$, write $X_i=F(i)$ and $f_{ij}=F(i\to j)$. For each $i<j<k$ the corresponding triangle gives a homotopy
$$
H_{ijk}\colon f_{jk}f_{ij}\simeq f_{ik}.
$$
Which triangle do we use first to compare the triple composite with $f_{03}$? Here are the two paths in $\operatorname{Map}_{\mathcal C}(X_0,X_3)$, with the two parenthesizations of the initial composite identified by associativity.

![One path uses faces 123 and 013, the other faces 012 and 023. Both end at f03.](#fig-faces)
*The four faces give the four edges of this square. The diagram also supplies a homotopy between the two paths relative to their endpoints.*

**Four faces need not fit together.** In $\mathsf{An}$ take $X_0=X_1=X_2=*$ and $X_3=S^1$. Use identities among the first three vertices and the same point $p\colon *\to S^1$ for each arrow to the last. Take $H_{012}$ to be constant. Each of the other three faces can be any loop based at $p$.

Write $m_{ijk}$ for the winding number of each loop. For $(m_{123},m_{013},m_{023})=(1,0,0)$, the winding numbers of the two paths in the square differ by
$$
(m_{123}+m_{013})-m_{023}=1\ne0.
$$
These four faces cannot extend to a diagram $[3]\to\mathsf{An}$. If all three loops are constant, both paths are constant. We could also take the same loop winding once around the circle for $H_{123}$ and $H_{023}$, keeping $H_{013}$ constant. The paths then differ only in when they traverse that loop. Both choices admit extensions.

**Ordinary categories.** If $\mathcal C$ is ordinary, its mapping animae are discrete. Then $H_{ijk}$ exists precisely when $f_{jk}f_{ij}=f_{ik}$. In that case the choices form a contractible anima and no further coherence data are needed.

## Properties

**Passage to homotopy categories.** The functor $F$ induces a functor of ordinary categories
$$
\mathrm hF\colon\mathrm hI\longrightarrow\mathrm h\mathcal C.
$$
It retains only homotopy classes of arrows, so it cannot distinguish the last two choices in the circle example. Conversely, if $I$ is freely generated by a directed graph, as for the span $1\leftarrow0\to2$, we can lift a diagram $I\to\mathrm h\mathcal C$ by choosing a representative for the image of each generating arrow.

**Commutative squares.** Fix the four sides of a square. Cutting it along the diagonal shows what else we need to make the square commute.

![The diagonal h from top left to bottom right divides the square into two triangles.](#fig-2)
*The triangles give $g'f\simeq h$ and $f'g\simeq h$, respectively.*

The pushout of two copies of $[2]$ along their long edges $[1]$ in $\mathsf{Cat}$ is $[1]\times[1]$. Thus
$$
\begin{aligned}
&\operatorname{Fun}([1]\times[1],\mathcal C)\\
&\simeq\operatorname{Fun}([2],\mathcal C)
\times_{\operatorname{Fun}([1],\mathcal C)}
\operatorname{Fun}([2],\mathcal C).
\end{aligned}
$$
Reverse the second path and append it to the first to get a path from $g'f$ to $f'g$. Conversely, given such a path, take $h=f'g$ and use a constant second path. The choices of $h$ together with a path from $f'g$ to $h$ form a contractible anima. With the edges fixed, what remains is precisely a path between the composites.

**The choice of path can affect a pushout.** Let $A$ be a nonzero object of a [[stable-category|stable category]]. All four arrows below are zero, so a homotopy $H$ filling the square is a loop at zero in $\operatorname{Map}(A,\Sigma A)$.

![A square from A through two zero objects to the suspension of A with a specified homotopy H.](#fig-susp)
*The universal property of the pushout assigns a comparison map $u_H$ to $H$.*

$$
\Omega_0\operatorname{Map}(A,\Sigma A)
\simeq\operatorname{Map}(\underbrace{0\amalg_A0}_{\simeq\Sigma A},\Sigma A).
$$
The identity on $\Sigma A$ gives a pushout square. The zero map does not, since suspension is an equivalence and $\Sigma A$ is still nonzero.

## Connections

**Longer strings.** Represent $I$ and $\mathcal C$ by their [[complete-segal-anima|complete Segal animae]]. Write $N_n(I)=\operatorname{Map}_{\mathsf{Cat}}([n],I)$ and similarly for $\mathcal C$. Giving $F$ amounts to giving a map of simplicial animae
$$
N_\bullet(I)\longrightarrow N_\bullet(\mathcal C).
$$
This records strings of all lengths together with their coherences.

**Gluing and descent.** To glue classical schemes by isomorphisms $\varphi_{ij}$ on pairwise overlaps, one checks the cocycle identity $\varphi_{jk}\varphi_{ij}=\varphi_{ik}$ on triple overlaps. For a sheaf $\mathcal F$ of animae and the Čech nerve $U_\bullet\to X$ of a single covering morphism $U\to X$, descent gives
$$
\mathcal F(X)\simeq\lim_{[n]\in\mathbb{\Delta}}\mathcal F(U_n).
$$
A point of the [[totalization|totalization]] on the right gives a section over $U$, a homotopy between its two restrictions to $U\times_X U$, and coherent higher homotopies on triple and higher overlaps.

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
\begin{tikzcd}[column sep=4.2em,row sep=3em]
f_{23} f_{12} f_{01} \arrow[r,"H_{123} f_{01}"] \arrow[d,"f_{23} H_{012}"']
& f_{13} f_{01} \arrow[d,"H_{013}"] \\
f_{23} f_{02} \arrow[r,"H_{023}"'] & f_{03}
\end{tikzcd}
```

```tikz fig-susp
\begin{tikzcd}[column sep=3em,row sep=2.4em]
A \arrow[r] \arrow[d] \arrow[dr,phantom,"H" description] & 0 \arrow[d] \\
0 \arrow[r] & \Sigma A
\end{tikzcd}
```
