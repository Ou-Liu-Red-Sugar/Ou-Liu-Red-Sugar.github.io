+++
order = 3
catalog_order = 145
related = ["cocartesian-square", "colimit", "suspension", "cofiber", "tensor-product", "anima", "homotopy-pushout"]
glossary = ["I:pushout"]
tags = ["GM5L", "G3UZ", "G2RX"]
use_order = { G2RX = 15, GQX7 = 33 }

[[references]]
author = "Tyrone Cutler"
title = "Homotopy Pushouts I"
url = "https://www.math.uni-bielefeld.de/~tcutler/pdf/Week%208%20-%20Homotopy%20Pushouts%20I.pdf"
lang = "en"
locators = [{ locator = "Proposition 4.2", page = 8 }]

[[references]]
author = "Animarium"
title = "Stable Homotopy Theory and Higher Algebra"
url = "https://animarium.org/stable-homotopy-higher-algebra/section/animae-as-spaces/computing-pushouts-and-pullbacks-in-localizations/index.html"
lang = "en"
locators = [{ locator = "Corollary 2.2.10" }]
+++

# 推出

设 $X,Y$ 是同一集合的两个子集。在不交并 $X\amalg Y$ 中，交集里的每个元素都有两份。把这两份认作同一个元素，就得到并集 $X\cup Y$。这称为把 $X$ 和 $Y$ 沿交集作**推出**。

![两个子集的交分别包含在 X 和 Y 中，它们又各自包含在并集中。右下角是推出。](#fig-1)

要从并集映到集合 $T$，可以分别给出映射 $u\colon X\to T$ 和 $v\colon Y\to T$。同一元素的两份副本必须有相同的像，所以 $u$ 和 $v$ 在交集上要一致。

现在把交集的两个包含映射换成任意映射 $f\colon A\to X$ 和 $g\colon A\to Y$。对每个 $a\in A$，把 $f(a)$ 和 $g(a)$ 认作同一点，也就是在不交并中按这些认同生成的等价关系取商。要使 $u,v$ 在商集上给出映射，就要求 $uf=vg$。

把集合换成生象，就要为每个 $a$ 给出一条从 $u(f(a))$ 到 $v(g(a))$ 的路径。这些路径还要随 $a$ 一起变化，合起来给出同伦 $uf\simeq vg$。

## 定义

设 $f\colon A\to X$ 和 $g\colon A\to Y$ 是范畴 $\mathcal C$ 中的态射。若[[span|伸展]]
$$
X\xleftarrow{f}A\xrightarrow{g}Y
$$
的[[colimit|余极限]]存在，就称这个余极限为 $f$ 和 $g$ 的**推出**，记作 $P=X\amalg_A Y$。

余极限余锥给出态射 $i_X\colon X\to P$、$i_Y\colon Y\to P$ 和同伦 $i_X f\simeq i_Y g$。它们与 $f,g$ 组成的方块称为[[cocartesian-square|推出方块]]。

## 等价刻画

设左上方块交换。给定 $u\colon X\to T$、$v\colon Y\to T$ 和同伦 $\alpha\colon uf\simeq vg$，能否补出虚线所示的态射？

![左上方块的右下角为 P，待求的虚线 h 从 P 到 T，已知的 u 和 v 分别从 X 和 Y 到 T。](#fig-2)
*内方块的同伦是 $\beta\colon i_Xf\simeq i_Yg$。要使 $h$ 诱导给定的余锥，还需比较 $h\beta$ 和 $\alpha$。*

固定 $T$，记 $M(B)=\operatorname{Map}_{\mathcal C}(B,T)$。每个 $h\colon P\to T$ 都给出三元组 $(hi_X,hi_Y,h\beta)$。由余极限的泛性质，方块是推出方块当且仅当由此得到的映射
$$
M(P)\longrightarrow M(X)\times_{M(A)}M(Y)
$$
对每个 $T$ 都是等价。补图要给出 $h$ 和一条从 $(hi_X,hi_Y,h\beta)$ 到 $(u,v,\alpha)$ 的路径。它给出两个三角形的交换同伦，还说明沿这两个同伦把 $h\beta$ 的端点移到 $uf,vg$ 后，所得路径怎样同伦于 $\alpha$。若内方块是推出方块，所有补法组成的生象就是等价在 $(u,v,\alpha)$ 处的纤维，因而可缩。

## 例子

**经典范畴.** 经典范畴的映射生象都是静止的，只有 $uf=vg$ 时才有从 $uf$ 到 $vg$ 的路径。此时路径的选择可缩，补图所需的相容同伦也由等式确定。于是上述判据要求对任意 $T$ 和满足 $uf=vg$ 的每对态射 $u,v$，都有唯一的 $h\colon P\to T$ 使得
$$
hi_X=u,\qquad hi_Y=v.
$$

**沿两点集粘合.** 考虑伸展 $*_1\leftarrow S^0\to *_2$，其中 $S^0=\{a,b\}$。在集合中，$a$ 已经把两个单点认作一点，$b$ 只重复了同一个等式。

在生象中，要从推出映到 $T$，选定两个单点的像之后，还要为 $a,b$ 各选一条连接这两个像的路径。把两条路径的定义区间画成两条半圆，便看出了推出是什么。

![圆周左右各有一个顶点，上半圆 a 和下半圆 b 的方向都从左到右。](#fig-3)
*两条边都从 $*_1$ 走向 $*_2$。先沿 $b$ 走，再沿 $a$ 反向走，恰好绕圆周一圈。*

从圆周映到 $T$，正好要指定两个顶点的像和两条半圆上的路径。因此
$$
*_1\amalg_{S^0}^{\mathsf{An}}*_2\simeq S^1,\qquad *_1\amalg_{S^0}^{\mathsf{Set}}*_2\cong *.
$$

**拓扑空间的粘合.** 记两个闭区间为 $X,Y$，用 $A=\{a,b\}$ 标记各自的两个端点。在拓扑空间的经典范畴中，把两个区间沿对应的端点粘合得到圆周。若先把每个区间收缩为一点，严格推出就只剩下一点。

对一般的伸展 $X\xleftarrow{f}A\xrightarrow{g}Y$，要保留粘合时的路径，可以给 $A$ 中的每个点添一条线段。令 $I=[0,1]$，把线段的两端分别接到 $X$ 和 $Y$ 上，所得的双映射柱给出[[homotopy-pushout|同伦推出]]
$$
\begin{gathered}X\amalg_A^h Y=\bigl(X\amalg(A\times I)\amalg Y\bigr)/{\sim},\\ (a,0)\sim f(a),\qquad(a,1)\sim g(a).\end{gathered}
$$

![左边四边形有两条深色竖边 X、Y 和两条绿色横边。右边只保留两条绿色曲线，各自连接同一对顶点。](#fig-5)
*绿色线段是为 $a,b$ 添上的两条边。把 $X,Y$ 各自收缩到一点时，这两条边的端点仍分别在两侧。*

在区间的例子里，接上两条线段，得到由四条边组成的圆周。把原来的区间换成单点，新添的两条边仍围成圆周。

把新添的线段各自压成一点，就得到从双映射柱到严格推出的比较映射。若 $f$ 或 $g$ 是闭余纤维化，则由同伦延拓性质，这个比较映射是同伦等价。

**商环.** 设 $I,J$ 是交换环 $R$ 的理想。在经典交换环范畴中，给出 $R/I$ 和 $R/J$ 到 $T$ 的同态，使两者在 $R$ 上一致，等价于给出核包含 $I,J$ 的同态 $R\to T$。这恰好要求核包含 $I+J$，故
$$
(R/I)\amalg_R(R/J)\cong R/(I+J).
$$

一般地，交换环的推出 $B\amalg_R C$ 是[[tensor-product|张量积]] $B\otimes_R C$。若 $\varphi\colon B\to T$ 与 $\psi\colon C\to T$ 在 $R$ 上一致，所求的同态只能是
$$
B\otimes_R C\longrightarrow T,\qquad b\otimes c\longmapsto\varphi(b)\psi(c).
$$
两个同态在 $R$ 上一致，保证右边给出 $R$-双线性映射。$T$ 的交换性保证所得映射保持乘法。

## 性质

**余积与余等化子.** 若 $A$ 是[[initial-object|始对象]]，则从 $A$ 到 $T$ 的映射生象可缩。因此对任意 $u,v$，从 $uf$ 到 $vg$ 的路径生象也可缩，推出就是[[coproduct|余积]] $X\amalg Y$。

一般地，设 $\mathcal C$ 有有限余极限，记余积的结构态射为 $j_X,j_Y$。给出从余积到 $T$ 的态射，就给出了 $u,v$。要再给出 $uf\simeq vg$，可以取[[coequalizer|余等化子]]
$$
X\amalg_A Y\simeq\operatorname{coeq}\bigl(A\overset{j_X f}{\underset{j_Y g}{\rightrightarrows}} X\amalg Y\bigr).
$$

**拼接.** 设 $\mathcal C$ 有推出，下图左边是推出方块。

![上行从 A 经 Y 到 Z，下行从 X 经 P 到 Q。左边从 A 到 X 的箭头是 f，中间从 Y 到 P 的箭头是推出的结构映射。](#fig-4)
*左方块给出 $P=X\amalg_A Y$。若右方块也按推出构造，$Q$ 还可直接从 $f$ 和 $h\circ g$ 作推出得到。*

记 $M(B)=\operatorname{Map}_{\mathcal C}(B,T)$。先将图中的 $Q$ 换成推出 $P\amalg_Y Z$。把这两个推出方块映到 $T$，得到两个拉回方块。利用拉回的拼接，有
$$
\begin{aligned}
M(P\amalg_Y Z)
&\simeq M(P)\times_{M(Y)}M(Z)\\
&\simeq \bigl(M(X)\times_{M(A)}M(Y)\bigr)\\
&\qquad{}\times_{M(Y)}M(Z)\\
&\simeq M(X)\times_{M(A)}M(Z).
\end{aligned}
$$
最后一式中 $M(Z)\to M(A)$ 沿 $h\circ g$ 预复合。由此得到
$$
(X\amalg_A Y)\amalg_Y Z\simeq X\amalg_A Z.
$$
再回到原图中的 $Q$。在这个等价下，右方块和外框给出同一个到 $Q$ 的比较态射。因此右方块是推出方块当且仅当外框是推出方块。

## 关联

**余纤维与纬悬.** 在带基点生象范畴中，固定 $Y=*$ 就得到 $f\colon A\to X$ 的[[cofiber|余纤维]]。若再取 $X=*$，就得到 $A$ 的[[suspension|纬悬]]。因此
$$
\operatorname{cofib}(f)\simeq X\amalg_A *,\qquad\Sigma A\simeq *\amalg_A *.
$$

**仿射概形.** 对交换环的推出取谱，箭头反向，就得到[[affine-scheme|仿射概形]]的纤维积
$$
\operatorname{Spec}(B\otimes_R C)\simeq \operatorname{Spec} B\times_{\operatorname{Spec} R}\operatorname{Spec} C.
$$

**Nisnevich 下降.** 设 $S$ 是拟紧拟分离概形，$\mathsf{Sm}_S$ 由有限表现的光滑 $S$-概形组成。设 $U,V,X\in\mathsf{Sm}_S$。若用两个开子概形 $U,V$ 覆盖 $X$，则它们沿 $U\times_X V$ 粘合成 $X$。现在保留开浸入 $j\colon U\hookrightarrow X$，让 $p\colon V\to X$ 是平展态射，只要求它在既约闭补集上诱导同构
$$
\bigl(V\setminus p^{-1}(U)\bigr)_{\mathrm{red}}\xrightarrow{\sim}(X\setminus U)_{\mathrm{red}}.
$$
记 $W=U\times_X V$，便得到左边的[[distinguished-square|Nisnevich 方块]]。

![左图中 W 分别映到 V 和 U，再映到 X。右图箭头反向，从 F(X) 同时限制到 F(U) 和 F(V)，再限制到 F(W)。](#fig-6)
*左图在概形中是拉回方块。由预层 $F$ 的逆变性，右图中的限制映射与左图中的态射方向相反。*

由 Brown–Gersten 判据，$\mathsf{Sm}_S$ 上的生象值预层 $F$ 是 Nisnevich 层，当且仅当 $F(\varnothing)\simeq *$ 且每个这样的方块都给出右边的拉回方块。

对任意这样的层 $F$，由 [[yoneda-lemma|Yoneda 引理]]，$F(X)$ 就是从 $X$ 所表的层到 $F$ 的映射生象。于是右边的拉回恰好说明，左边的可表层构成推出方块。母题局部化是左伴随，保持余极限，所以局部化之后仍得到推出方块。

## 补充

### 只固定一个顶点的像，为什么只剩下两个环绕数的差？

取两条半圆作边的圆周 $P=*_1\amalg_{S^0}*_2$。考虑从 $P$ 到单位圆周 $S^1$ 的映射，把两个顶点都送到 $1$。此时每条边的像都是以 $1$ 为基点的环路。记两条环路为 $\gamma_a,\gamma_b$。在两个顶点处求值，得到映射
$$
e\colon\operatorname{Map}(P,S^1)\to S^1\times S^1.
$$
由推出的泛性质，固定两个顶点的像后可以独立地选取这两条环路，所以
$$
\operatorname{fib}_{(1,1)}(e)\simeq\Omega_1 S^1\times\Omega_1 S^1.
$$

---

沿[[covering-space|万有覆叠]] $p(t)=e^{2\pi i t}$ 从 $0$ 出发提升这两条环路，所得终点 $m,n$ 分别是两条环路的环绕数。在保持端点的同伦中，这两个整数连续变化，因而各自不变。反过来，两条提升若有相同的起点和终点，就可以用直线同伦把它们连起来。这样，固定两个顶点的同伦类就由 $(m,n)\in\mathbb Z^2$ 分类。

---

现在只固定 $*_1$ 的像。让 $*_2$ 的像沿 $\gamma_a$ 反向回到 $1$，第一条边便逐渐缩成一点，第二条边则接上了这段返回的路径。所得环路的环绕数为
$$
\operatorname{wind}(\gamma_b\cdot\gamma_a^{-1})=n-m.
$$

![绕圆周两圈的环路提升为螺旋线上从 0 到 2 的一段，0、1、2 都映到圆周上的 1。](#fig-7)
*在万有覆叠 $p\colon\mathbb R\to S^1$ 中，从 $0$ 出发提升拼成的环路 $\gamma_b\cdot\gamma_a^{-1}$。终点就是这条环路的环绕数，图中为 $2$。*

例如取 $\gamma_a$ 为常值路径，$\gamma_b(t)=e^{4\pi i t}$，就是图中的情形。只固定一个顶点时，这个环绕数就给出了带基点映射的同伦分类
$$
\pi_0\operatorname{Map}_{\mathsf{An}_*}(P,S^1)\cong\pi_1(S^1,1)\cong\mathbb Z.
$$

## 书中用法

### G2RX.1

对任意生象值 Nisnevich 层 $F$，下降条件给出 $F(X)\simeq F(U)\times_{F(W)}F(V)$。由 Yoneda 引理，这正说明 $U\amalg_W V\to X$ 是层的等价。

### GQX7

沿 $\{a,b\}$ 粘合两个单点时，$a,b$ 在集合中给出同一个等式，在生象中却各给出一条从第一个顶点到第二个顶点的路径。沿一条走过去，再沿另一条返回，正好绕行一周。

# pushout

Let $X$ and $Y$ be subsets of a set. Each element of their intersection occurs twice in the disjoint union $X\amalg Y$. Identifying the two copies gives the union $X\cup Y$, the **pushout** of $X$ and $Y$ along their intersection.

![The intersection includes into both subsets. Their union, at bottom right, is the pushout.](#fig-1)

To map the union into a set $T$, we may give maps $u\colon X\to T$ and $v\colon Y\to T$ separately. The two copies of each element must have the same image, so $u$ and $v$ must agree on the intersection.

Now replace the two inclusions by arbitrary maps $f\colon A\to X$ and $g\colon A\to Y$. For each $a\in A$, identify $f(a)$ with $g(a)$ by taking the quotient of the disjoint union by the equivalence relation these identifications generate. The maps $u,v$ descend to this quotient precisely when $uf=vg$.

For animae, each $a$ calls for a path from $u(f(a))$ to $v(g(a))$. The paths must vary coherently with $a$, giving a homotopy $uf\simeq vg$.

## Definition

Let $f\colon A\to X$ and $g\colon A\to Y$ be morphisms in a category $\mathcal C$. Their **pushout** $P=X\amalg_A Y$ is the [[colimit|colimit]] of the [[span|span]]
$$
X\xleftarrow{f}A\xrightarrow{g}Y
$$
when it exists.

The colimit cocone supplies maps $i_X\colon X\to P$ and $i_Y\colon Y\to P$ and a homotopy $i_X f\simeq i_Y g$. Together with $f,g$ they form a [[cocartesian-square|pushout square]].

## Equivalent characterizations

Suppose the upper left square commutes. Given $u\colon X\to T$, $v\colon Y\to T$ and a homotopy $\alpha\colon uf\simeq vg$, can we fill in the dashed arrow?

![The top left square ends at P. The dashed h goes from P to T and the given u and v go from X and Y to T.](#fig-2)
*The inner square comes with $\beta\colon i_Xf\simeq i_Yg$. To recover the prescribed cocone via $h$, we must compare $h\beta$ and $\alpha$.*

Write $M(B)=\operatorname{Map}_{\mathcal C}(B,T)$. Each $h\colon P\to T$ gives the triple $(hi_X,hi_Y,h\beta)$. By the universal property of a colimit, the square is a pushout if and only if the resulting map
$$
M(P)\longrightarrow M(X)\times_{M(A)}M(Y)
$$
is an equivalence for every $T$. A filler consists of $h$ and a path from $(hi_X,hi_Y,h\beta)$ to $(u,v,\alpha)$. It gives homotopies making both triangles commute. It also identifies $h\beta$ with $\alpha$ after transporting the endpoints to $uf$ and $vg$ along these homotopies. If the inner square is a pushout, the anima of fillers is the fiber of an equivalence over $(u,v,\alpha)$ and is therefore contractible.

## Examples

**Ordinary categories.** All mapping animae are static. There is a path from $uf$ to $vg$ precisely when $uf=vg$. In this case the anima of paths is contractible and equalities determine the coherences. The criterion now asks that for every $T$ and each pair $u,v$ with $uf=vg$ there be a unique $h\colon P\to T$ satisfying
$$
hi_X=u,\qquad hi_Y=v.
$$

**Gluing along two points.** Consider the span $*_1\leftarrow S^0\to *_2$ with $S^0=\{a,b\}$. In sets, $a$ already identifies the two singletons, and $b$ imposes the same equality again.

In animae, to map the pushout into $T$, first choose the images of the vertices. Then choose two paths between those images, one for $a$ and one for $b$. Draw the two intervals parametrizing these paths as semicircles.

![The upper semicircle a and the lower semicircle b both point from the left vertex to the right vertex.](#fig-3)
*Both edges run from $*_1$ to $*_2$. Following $b$ and then reversing $a$ makes one turn around the circle.*

A map from the circle to $T$ amounts to precisely these images and a path on each semicircle. Thus
$$
*_1\amalg_{S^0}^{\mathsf{An}}*_2\simeq S^1,\qquad *_1\amalg_{S^0}^{\mathsf{Set}}*_2\cong *.
$$

**Gluing topological spaces.** Let $X,Y$ be closed intervals, each with endpoints labeled by $A=\{a,b\}$. In the ordinary category of topological spaces, gluing the intervals along their corresponding endpoints gives a circle. Contracting each interval to a point first leaves just one point in the strict pushout.

To retain the gluing paths in a general span $X\xleftarrow{f}A\xrightarrow{g}Y$, insert an interval for each point of $A$. Put $I=[0,1]$ and attach the ends to $X$ and $Y$. The resulting double mapping cylinder computes the [[homotopy-pushout|homotopy pushout]]
$$
\begin{gathered}X\amalg_A^h Y=\bigl(X\amalg(A\times I)\amalg Y\bigr)/{\sim},\\ (a,0)\sim f(a),\qquad(a,1)\sim g(a).\end{gathered}
$$

![The quadrilateral on the left has dark vertical sides X and Y and green horizontal edges. On the right, the green edges join the same two vertices.](#fig-5)
*The two green edges are the intervals inserted for $a,b$. Contracting $X$ and $Y$ separately leaves the ends of each green edge on opposite sides.*

Joining the two intervals by two more edges gives a circle with four edges. After replacing the original intervals by points, the two new edges still form a circle.

Collapsing each inserted interval to a point gives a comparison map from the double mapping cylinder to the strict pushout. If either $f$ or $g$ is a closed cofibration, the homotopy extension property makes this map a homotopy equivalence.

**Quotient rings.** Let $I,J$ be ideals of a commutative ring $R$. In the ordinary category of commutative rings, maps from $R/I$ and $R/J$ to $T$ agreeing on $R$ amount to a single map $R\to T$ whose kernel contains $I$ and $J$. This is equivalent to the kernel containing $I+J$, so
$$
(R/I)\amalg_R(R/J)\cong R/(I+J).
$$

More generally, the pushout $B\amalg_R C$ of commutative rings is the [[tensor-product|tensor product]] $B\otimes_R C$. If $\varphi\colon B\to T$ and $\psi\colon C\to T$ agree on $R$, the only possible extension is
$$
B\otimes_R C\longrightarrow T,\qquad b\otimes c\longmapsto\varphi(b)\psi(c).
$$
Agreement on $R$ makes the formula on the right $R$-bilinear. Commutativity of $T$ makes the resulting map multiplicative.

## Properties

**Coproducts and coequalizers.** If $A$ is [[initial-object|initial]], the anima of maps from $A$ to $T$ is contractible. For any $u,v$, the anima of paths from $uf$ to $vg$ is then contractible as well, so the pushout is the [[coproduct|coproduct]] $X\amalg Y$.

More generally, suppose $\mathcal C$ has finite colimits and write $j_X,j_Y$ for the coproduct maps. A map from the coproduct to $T$ specifies $u$ and $v$. The additional choice of a homotopy $uf\simeq vg$ is encoded by the [[coequalizer|coequalizer]]
$$
X\amalg_A Y\simeq\operatorname{coeq}\bigl(A\overset{j_X f}{\underset{j_Y g}{\rightrightarrows}} X\amalg Y\bigr).
$$

**Pasting.** Suppose $\mathcal C$ has pushouts and the left square below is a pushout.

![The top row runs from A through Y to Z, the bottom from X through P to Q. The left vertical map is f and the middle one is the structure map from Y to the pushout P.](#fig-4)
*The left square gives $P=X\amalg_A Y$. If the right square is also a pushout, one can obtain $Q$ directly as the pushout of $f$ and $h\circ g$.*

Write $M(B)=\operatorname{Map}_{\mathcal C}(B,T)$. First replace $Q$ in the diagram by the pushout $P\amalg_Y Z$. Mapping the resulting two pushout squares into $T$ gives two pullback squares. Pasting these pullbacks yields
$$
\begin{aligned}
M(P\amalg_Y Z)
&\simeq M(P)\times_{M(Y)}M(Z)\\
&\simeq \bigl(M(X)\times_{M(A)}M(Y)\bigr)\\
&\qquad{}\times_{M(Y)}M(Z)\\
&\simeq M(X)\times_{M(A)}M(Z).
\end{aligned}
$$
In the last line $M(Z)\to M(A)$ is precomposition with $h\circ g$. It follows that
$$
(X\amalg_A Y)\amalg_Y Z\simeq X\amalg_A Z.
$$
Returning to the original $Q$, we see that under this equivalence the right square and the outer rectangle give the same comparison map to $Q$. Hence the right square is a pushout if and only if the outer rectangle is.

## Connections

**Cofibers and suspensions.** In pointed animae, taking $Y=*$ gives the [[cofiber|cofiber]] of $f\colon A\to X$. Taking $X=*$ as well gives the [[suspension|suspension]] of $A$. Thus
$$
\operatorname{cofib}(f)\simeq X\amalg_A *,\qquad\Sigma A\simeq *\amalg_A *.
$$

**Affine schemes.** Taking spectra reverses the arrows in a pushout of commutative rings and yields a fiber product of [[affine-scheme|affine schemes]]
$$
\operatorname{Spec}(B\otimes_R C)\simeq \operatorname{Spec} B\times_{\operatorname{Spec} R}\operatorname{Spec} C.
$$

**Nisnevich descent.** Let $S$ be a quasi-compact, quasi-separated scheme and let $\mathsf{Sm}_S$ consist of smooth $S$-schemes of finite presentation. Take $U,V,X\in\mathsf{Sm}_S$. For a cover of $X$ by two open subschemes $U,V$, gluing along $U\times_X V$ recovers $X$. Keep the open immersion $j\colon U\hookrightarrow X$ and allow $p\colon V\to X$ to be étale, requiring it to induce an isomorphism on reduced closed complements
$$
\bigl(V\setminus p^{-1}(U)\bigr)_{\mathrm{red}}\xrightarrow{\sim}(X\setminus U)_{\mathrm{red}}.
$$
Set $W=U\times_X V$ to obtain the [[distinguished-square|Nisnevich square]] on the left.

![On the left W maps to V and U, and both map to X. On the right all arrows reverse, so F(X) restricts to F(U) and F(V) and then to F(W).](#fig-6)
*The left square is a pullback of schemes. Contravariance of the presheaf $F$ reverses the arrows in the square on the right.*

By the Brown–Gersten criterion, an anima-valued presheaf $F$ on $\mathsf{Sm}_S$ is a Nisnevich sheaf if and only if $F(\varnothing)\simeq *$ and every such square gives the pullback on the right.

For any such sheaf $F$, the [[yoneda-lemma|Yoneda lemma]] identifies $F(X)$ with the anima of maps from the sheaf represented by $X$ to $F$. Hence the pullback on the right says precisely that the representable sheaves on the left form a pushout. Motivic localization is a left adjoint, so it preserves this pushout.

## Supplements

### Why does only the difference of the winding numbers matter when we fix the image of just one vertex?

Let $P=*_1\amalg_{S^0}*_2$ be the circle with the two semicircles as edges. Consider maps from $P$ to the unit circle $S^1$ sending both vertices to $1$. The edges then trace two loops $\gamma_a,\gamma_b$ based at $1$. Evaluation at the vertices gives a map
$$
e\colon\operatorname{Map}(P,S^1)\to S^1\times S^1.
$$
By the universal property of the pushout, fixing the images of both vertices leaves two independent choices of loops, so
$$
\operatorname{fib}_{(1,1)}(e)\simeq\Omega_1 S^1\times\Omega_1 S^1.
$$

---

Lift both loops along the [[covering-space|universal cover]] $p(t)=e^{2\pi i t}$ starting at $0$. The endpoints $m,n$ are the winding numbers of the two loops. In a homotopy fixing both vertices these integers vary continuously and hence remain constant. Conversely, lifts with the same endpoints are homotopic relative to their endpoints by straight-line interpolation. Thus the pair $(m,n)\in\mathbb Z^2$ classifies maps up to homotopy fixing both vertices.

---

Now fix only the image of $*_1$. Move the image of $*_2$ back to $1$ along $\gamma_a$ in reverse. This shortens the first path to a point and appends the return path to the second. The resulting loop has winding number
$$
\operatorname{wind}(\gamma_b\cdot\gamma_a^{-1})=n-m.
$$

![A loop winding twice lifts to the segment from 0 to 2 on the helix. The points 0, 1 and 2 all lie over 1 on the circle.](#fig-7)
*Lift $\gamma_b\cdot\gamma_a^{-1}$ to the universal cover $p\colon\mathbb R\to S^1$ starting at $0$. The endpoint is the winding number of this loop, here $2$.*

The figure shows the case of constant $\gamma_a$ and $\gamma_b(t)=e^{4\pi i t}$. With just one vertex fixed, the remaining winding number gives the classification
$$
\pi_0\operatorname{Map}_{\mathsf{An}_*}(P,S^1)\cong\pi_1(S^1,1)\cong\mathbb Z.
$$

## Uses in the book

### G2RX.1

For any Nisnevich sheaf of animae $F$, descent gives $F(X)\simeq F(U)\times_{F(W)}F(V)$. By the Yoneda lemma this says precisely that $U\amalg_W V\to X$ is an equivalence of sheaves.

### GQX7

Gluing two points along $\{a,b\}$ in sets, we impose the same equality twice. In animae, $a$ and $b$ each give a path from the first vertex to the second. Following one path out and the other back traces the circle once.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}
X\cap Y\arrow[r,hook]\arrow[d,hook]\arrow[dr,phantom,"\ulcorner",very near end]& X\arrow[d,hook]\\
Y\arrow[r,hook]&X\cup Y
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[column sep=2.9em, row sep=2.4em]
A \arrow[r, "f"] \arrow[d, "g"'] \arrow[dr,phantom,"\beta" description] & X \arrow[d, "i_X"'] \arrow[ddr, bend left=18, "u"] & \\
Y \arrow[r, "i_Y"] \arrow[drr, bend right=18, "v"'] & P \arrow[dr, dashed, "h" description] & \\
& & T
\end{tikzcd}
```

```tikz fig-3
\begin{tikzpicture}[>=Latex]
\draw[teal!75!black,very thick] (0,0) circle (1.1);
\draw[teal!75!black,very thick,->] (-1.1,0) arc (180:83:1.1);
\draw[teal!75!black,very thick,->] (-1.1,0) arc (180:277:1.1);
\node[above] at (0,1.16) {$a$};
\node[below] at (0,-1.16) {$b$};
\fill (-1.1,0) circle (2pt) node[left=3pt] {$*_1$};
\fill (1.1,0) circle (2pt) node[right=3pt] {$*_2$};
\end{tikzpicture}
```

```tikz fig-4
\begin{tikzcd}[column sep=3.8em,row sep=2.5em]
A \arrow[r,"g"] \arrow[d,"f"'] \arrow[dr,phantom,"\ulcorner",very near end] & Y \arrow[r,"h"] \arrow[d,"i_Y"] & Z \arrow[d,"i_Z"]\\
X \arrow[r,"i_X"'] & P \arrow[r,"j"'] & Q
\end{tikzcd}
```

```tikz fig-5
\begin{tikzpicture}[>=Latex]
\draw[very thick] (0,.7) -- node[left] {$X$} (0,-.7) (1.7,.7)--node[right] {$Y$}(1.7,-.7);
\draw[very thick,teal!75!black] (0,.7)--node[above] {$a$}(1.7,.7) (0,-.7)--node[below] {$b$}(1.7,-.7);
\draw[->,thick] (2.55,0)--(3.45,0);
\draw[very thick,teal!75!black] (4,0) arc(180:0:.85 and .7) node[midway,above] {$a$} (4,0) arc(180:360:.85 and .7) node[midway,below] {$b$};
\foreach \x/\y in {0/.7,0/-.7,1.7/.7,1.7/-.7,4/0,5.7/0}{\fill (\x,\y) circle(1.8pt);}
\end{tikzpicture}
```

```tikz fig-6
\begin{tikzcd}[column sep=2.8em,row sep=2.5em]
W \arrow[r,hook,"j'"] \arrow[d,"p'"'] \arrow[dr,phantom,"\lrcorner",very near start] & V \arrow[d,"p"] & F(X) \arrow[r,"j^*"] \arrow[d,"p^*"'] \arrow[dr,phantom,"\lrcorner",very near start] & F(U) \arrow[d,"p'^*"]\\
U \arrow[r,hook,"j"'] & X & F(V) \arrow[r,"j'^*"'] & F(W)
\end{tikzcd}
```

```tikz fig-7 zh
\begin{tikzpicture}[scale=1.0, >=Latex]
  % Base circle S^1 with directional arrow
  \fill[teal!8] (0,0) ellipse (1.55 and 0.42);
  \draw[teal!65!black, thick] (0,0) ellipse (1.55 and 0.42);
  \draw[->, teal!65!black, thick, domain=250:315, samples=20, smooth] plot ({1.55*cos(\x)}, {0.42*sin(\x)});
  \node[left, font=\small, text=teal!65!black] at (-1.62,0) {$S^1$};
  % Vertical discrete fiber above basepoint 1
  \draw[red!62!black!55, dashed, line width=0.75pt] (1.55,0) -- (1.55,3.75);
  % Helix extensions below 0 and above n=2
  \draw[teal!65!black!45, line width=0.8pt, domain=-65:0, samples=25, smooth] plot ({1.55*cos(\x)}, {0.42*sin(\x) + 1.15 + \x/360*1.12});
  \draw[teal!65!black!45, line width=0.8pt, domain=720:785, samples=25, smooth] plot ({1.55*cos(\x)}, {0.42*sin(\x) + 1.15 + \x/360*1.12});
  % Highlighted lifted path from 0 to n=2 along helix R with mid-turn arrowheads
  \draw[teal!65!black, very thick, domain=0:720, samples=130, smooth] plot ({1.55*cos(\x)}, {0.42*sin(\x) + 1.15 + \x/360*1.12});
  \draw[->, teal!65!black, very thick, domain=275:315, samples=18, smooth] plot ({1.55*cos(\x)}, {0.42*sin(\x) + 1.15 + \x/360*1.12});
  \draw[->, teal!65!black, very thick, domain=635:675, samples=18, smooth] plot ({1.55*cos(\x)}, {0.42*sin(\x) + 1.15 + \x/360*1.12});
  \node[left, font=\small, text=teal!65!black] at (-1.62,2.35) {$\mathbb{R}$};
  % Projection arrow p: R -> S^1
  \draw[->, thick] (-1.82,1.95) -- node[left, font=\small] {$p$} (-1.82,0.45);
  % Basepoint 1 and fiber points 0, 1, n=2
  \fill[red!62!black] (1.55,0) circle (2.2pt);
  \node[right, font=\small, text=red!62!black] at (1.64,0) {$1 \in S^1$};
  \fill[red!62!black] (1.55,1.15) circle (2.1pt);
  \node[right, font=\small, text=red!62!black] at (1.64,1.15) {$0\ \text{（提升的起点）}$};
  \fill[red!62!black] (1.55,2.27) circle (1.9pt);
  \node[right, font=\small, text=red!62!black] at (1.64,2.27) {$1$};
  \fill[red!62!black] (1.55,3.39) circle (2.3pt);
  \node[right, font=\small, text=red!62!black] at (1.64,3.39) {$2\ \text{（提升的终点）}$};
\end{tikzpicture}
```

```tikz fig-7 en
\begin{tikzpicture}[scale=1.0, >=Latex]
  % Base circle S^1 with directional arrow
  \fill[teal!8] (0,0) ellipse (1.55 and 0.42);
  \draw[teal!65!black, thick] (0,0) ellipse (1.55 and 0.42);
  \draw[->, teal!65!black, thick, domain=250:315, samples=20, smooth] plot ({1.55*cos(\x)}, {0.42*sin(\x)});
  \node[left, font=\small, text=teal!65!black] at (-1.62,0) {$S^1$};
  % Vertical discrete fiber above basepoint 1
  \draw[red!62!black!55, dashed, line width=0.75pt] (1.55,0) -- (1.55,3.75);
  % Helix extensions below 0 and above n=2
  \draw[teal!65!black!45, line width=0.8pt, domain=-65:0, samples=25, smooth] plot ({1.55*cos(\x)}, {0.42*sin(\x) + 1.15 + \x/360*1.12});
  \draw[teal!65!black!45, line width=0.8pt, domain=720:785, samples=25, smooth] plot ({1.55*cos(\x)}, {0.42*sin(\x) + 1.15 + \x/360*1.12});
  % Highlighted lifted path from 0 to n=2 along helix R with mid-turn arrowheads
  \draw[teal!65!black, very thick, domain=0:720, samples=130, smooth] plot ({1.55*cos(\x)}, {0.42*sin(\x) + 1.15 + \x/360*1.12});
  \draw[->, teal!65!black, very thick, domain=275:315, samples=18, smooth] plot ({1.55*cos(\x)}, {0.42*sin(\x) + 1.15 + \x/360*1.12});
  \draw[->, teal!65!black, very thick, domain=635:675, samples=18, smooth] plot ({1.55*cos(\x)}, {0.42*sin(\x) + 1.15 + \x/360*1.12});
  \node[left, font=\small, text=teal!65!black] at (-1.62,2.35) {$\mathbb{R}$};
  % Projection arrow p: R -> S^1
  \draw[->, thick] (-1.82,1.95) -- node[left, font=\small] {$p$} (-1.82,0.45);
  % Basepoint 1 and fiber points 0, 1, n=2
  \fill[red!62!black] (1.55,0) circle (2.2pt);
  \node[right, font=\small, text=red!62!black] at (1.64,0) {$1 \in S^1$};
  \fill[red!62!black] (1.55,1.15) circle (2.1pt);
  \node[right, font=\small, text=red!62!black] at (1.64,1.15) {$0\ \text{(start of lift)}$};
  \fill[red!62!black] (1.55,2.27) circle (1.9pt);
  \node[right, font=\small, text=red!62!black] at (1.64,2.27) {$1$};
  \fill[red!62!black] (1.55,3.39) circle (2.3pt);
  \node[right, font=\small, text=red!62!black] at (1.64,3.39) {$2\ \text{(end of lift)}$};
\end{tikzpicture}
```
