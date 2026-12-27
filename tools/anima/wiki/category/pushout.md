+++
order = 3
catalog_order = 145
related = ["cocartesian-square", "colimit", "suspension", "cofiber", "tensor-product", "anima", "homotopy-pushout"]
glossary = ["I:pushout"]
tags = ["GQX7", "GM5L", "G3UZ", "G6VK", "GB2H", "G2RX"]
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

[[references]]
author = "The Stacks Project Authors"
title = "Fibre products of schemes"
url = "https://stacks.math.columbia.edu/tag/01JQ"
lang = "en"
locators = [{ locator = "Lemma 26.17.2" }]
+++

# 推出

设 $X,Y$ 是同一集合的两个子集。在不交并 $X\amalg Y$ 中，交集里的每个元素都有两份。把这两份认作同一个元素，就得到并集 $X\cup Y$。这个并集就是 $X$ 和 $Y$ 沿交集 $X\cap Y$ 的**推出**。

![两个子集的交分别包含在 X 和 Y 中，它们又各自包含在并集中。右下角是推出。](#fig-1)
*从 $X\cap Y$ 出发，经 $X$ 或 $Y$ 映入并集，得到的是同一个包含映射。*

要给出从 $X\cup Y$ 到集合 $T$ 的映射，可以先分别给出 $u\colon X\to T$ 和 $v\colon Y\to T$。交集里的同一个元素，按 $u$ 和按 $v$ 算，得有相同的像。只要这两个映射在交集上一致，就能唯一地粘合成并集上的映射。

把从 $X\cap Y$ 分别到 $X,Y$ 的包含映射换成任意映射 $f\colon A\to X$ 和 $g\colon A\to Y$，还能怎样粘合？在不交并中，对每个 $a\in A$ 把 $f(a)$ 和 $g(a)$ 认作同一点，按这些认同生成的等价关系取商。于是
$$
X\amalg_A Y=(X\amalg Y)/{\sim},\quad f(a)\sim g(a).
$$
要使 $u$ 和 $v$ 在商集上给出映射，恰好需要 $uf=vg$。

把集合换成[[anima|生象]]，等式 $uf=vg$ 就换成了指定的同伦 $uf\simeq vg$。这个同伦为每个 $a$ 给出一条从 $u(f(a))$ 到 $v(g(a))$ 的路径，并使这些路径随 $a$ 相容地变化。

## 定义

设 $f\colon A\to X$ 和 $g\colon A\to Y$ 是范畴 $\mathcal C$ 中的态射。若[[span|伸展]]
$$
X\xleftarrow{f}A\xrightarrow{g}Y
$$
的[[colimit|余极限]]存在，就称这个余极限为 $f$ 和 $g$ 的**推出**，记作 $P=X\amalg_A Y$。

余极限余锥给出态射 $i_X\colon X\to P$、$i_Y\colon Y\to P$ 和同伦 $\beta\colon i_X f\simeq i_Y g$。它们与 $f,g$ 组成的方块称为[[cocartesian-square|推出方块]]。

## 等价刻画

现在取任意交换方块，如下图左上方所示，记它的交换同伦为 $\beta\colon i_Xf\simeq i_Yg$。给定 $u\colon X\to T$、$v\colon Y\to T$ 和同伦 $\alpha\colon uf\simeq vg$，怎样将这个余锥经由 $P$ 分解？

![左上方块的右下角为 P，待求的虚线 h 从 P 到 T，已知的 u 和 v 分别从 X 和 Y 到 T。](#fig-2)
*要使虚线 $h$ 给出所求的分解，两个三角形的交换同伦还应当与内方块的 $\beta$ 和外框的 $\alpha$ 相容。*

对 $T\in\mathcal C$，记 $M(B)=\operatorname{Map}_{\mathcal C}(B,T)$。把 $h\colon P\to T$ 分别与 $i_X,i_Y$ 复合，并将 $h$ 作用在 $\beta$ 上，便得到自然映射
$$
\begin{aligned}
M(P)&\longrightarrow M(X)\times_{M(A)}M(Y),\\
h&\longmapsto(hi_X,hi_Y,h\beta).
\end{aligned}
$$
由余极限的泛性质，内方块是推出方块当且仅当这个映射对每个 $T$ 都是等价。

给定 $(u,v,\alpha)$，一组分解由 $h\colon P\to T$ 和一条从 $(hi_X,hi_Y,h\beta)$ 到 $(u,v,\alpha)$ 的路径给出。这条路径给出同伦 $hi_X\simeq u$ 和 $hi_Y\simeq v$。将这两个同伦分别与 $f,g$ 预复合，就能把 $h\beta$ 的两个端点移到 $uf,vg$。三元组之间的路径还给出移动后的路径与 $\alpha$ 之间的同伦。所有分解组成上式在 $(u,v,\alpha)$ 处的纤维。若内方块是推出方块，这个纤维就可缩。

## 例子

**经典范畴.** 经典范畴的映射生象都是[[static-anima|静止生象]]。只有 $uf=vg$ 时才有从 $uf$ 到 $vg$ 的路径。此时所有这样的路径组成可缩生象，补图所需的相容同伦也由等式确定。于是上述判据要求对任意 $T$ 和满足 $uf=vg$ 的每对态射 $u,v$，都有唯一的 $h\colon P\to T$ 使得
$$
hi_X=u,\qquad hi_Y=v.
$$

**沿两点集粘合.** 令 $S^0=\{a,b\}$，把它映到两个单点。
$$
*_1\longleftarrow S^0\longrightarrow *_2.
$$
在集合中，沿 $a$ 粘合就已经把两个单点认作同一点。沿 $b$ 粘合，只是再要求一次同样的等式。

在生象中，要从推出映到 $T$，先选定两个顶点的像，再为 $a,b$ 各选一条从左顶点的像到右顶点的像的路径。这两条路径可以不同。把它们的定义区间画成两条半圆弧。

![圆周左右各有一个顶点，上半圆 a 和下半圆 b 的方向都从左到右。](#fig-3)
*两条边都从 $*_1$ 走向 $*_2$。先沿 $b$ 走，再沿 $a$ 反向走，恰好绕圆周一圈。*

给定从圆周到 $T$ 的映射，限制到这两条弧上，就得到上述数据。反过来，两条路径的起点相同、终点也相同，因而可以沿端点粘合。由推出的泛性质，
$$
\begin{aligned}
*_1\amalg_{S^0}^{\mathsf{An}}*_2&\simeq S^1,\\
*_1\amalg_{S^0}^{\mathsf{Set}}*_2&\cong *.
\end{aligned}
$$

**拓扑空间的粘合.** 在拓扑空间的经典范畴中，取两份闭区间 $X,Y$，都用 $A=\{a,b\}$ 标记两个端点。把两个区间沿对应的端点粘合，得到的严格推出是圆周。每个区间都可缩。若先把它们各自换成一个点，严格推出却只剩下一个点。

对一般的伸展 $X\xleftarrow{f}A\xrightarrow{g}Y$，怎样在粘合时保留路径？令 $I=[0,1]$。用 $A\times I$ 给 $A$ 的每个点添一条线段，把线段两端分别接到 $X$ 和 $Y$ 上。所得的双映射柱给出[[homotopy-pushout|同伦推出]]
$$
\begin{gathered}X\amalg_A^h Y=\bigl(X\amalg(A\times I)\amalg Y\bigr)/{\sim},\\ (a,0)\sim f(a),\qquad(a,1)\sim g(a).\end{gathered}
$$

把每条新添的线段压成一点，就得到从双映射柱到严格推出的比较映射。回到两个区间的例子，有两种不同的收缩。

![左上方四边形由区间 X、Y 和绿色的边 a、b 围成。向右收缩 X、Y，向下压缩绿色边，两种做法都得到圆周。两种收缩都做就得到右下方的单点。](#fig-5)
*上行是同伦推出，下行是严格推出。横向把 $X,Y$ 各自缩成一点，纵向的比较映射 $q,q'$ 把绿色的边各自缩成一点。*

若 $f$ 或 $g$ 是闭余纤维化，同伦延拓性质保证比较映射是同伦等价。左边的 $q$ 就是这种情形，因为端点包含 $\{a,b\}\hookrightarrow I$ 是闭余纤维化。在右边，$q'$ 却把整个圆周压成了一点。

**商环.** 设 $I,J$ 是交换环 $R$ 的理想。在经典交换环范畴中，给出 $R/I$ 和 $R/J$ 到 $T$ 的同态，使两者在 $R$ 上一致，等价于给出核包含 $I,J$ 的同态 $R\to T$。这恰好要求核包含 $I+J$，故
$$
(R/I)\amalg_R(R/J)\cong R/(I+J).
$$

若把两个商映射换成任意环同态 $r\colon R\to B$ 和 $s\colon R\to C$，它们的推出就是[[tensor-product|张量积]] $B\otimes_R C$。要验证这一点，给定环同态 $\varphi\colon B\to T$ 和 $\psi\colon C\to T$，满足 $\varphi r=\psi s$。

![从 R 经 B 或 C 到张量积。已知从 B、C 到 T 的两个环同态 φ、ψ，待求从张量积到 T 的环同态。](#fig-tensor)
*这里 $i_B(b)=b\otimes 1$，$i_C(c)=1\otimes c$。所求的 $\lambda$ 要满足 $\lambda i_B=\varphi$ 和 $\lambda i_C=\psi$。*

由于 $b\otimes c=(b\otimes1)(1\otimes c)$，所求的同态只能是
$$
\begin{aligned}
\lambda\colon B\otimes_R C&\longrightarrow T,\\
b\otimes c&\longmapsto\varphi(b)\psi(c).
\end{aligned}
$$
通过 $\varphi r=\psi s$，可把 $T$ 看成 $R$-代数。上式右边关于 $b,c$ 是 $R$-双线性的，因而确定了 $R$-线性映射 $\lambda$。由于 $T$ 交换，$\lambda$ 保持乘法。又因为 $\lambda(1\otimes1)=1$，这就给出了所求的环同态。

## 性质

**余积与余等化子.** 若 $A$ 是[[initial-object|始对象]]，则从 $A$ 到 $T$ 的映射生象可缩。因此对任意 $u,v$，从 $uf$ 到 $vg$ 的路径生象也可缩，推出就是[[coproduct|余积]] $X\amalg Y$。

一般地，设 $\mathcal C$ 有有限余极限，记余积的结构态射为 $j_X,j_Y$。由 $u,v$ 确定的态射 $w\colon X\amalg Y\to T$ 满足 $wj_X\simeq u$ 和 $wj_Y\simeq v$。因而同伦 $uf\simeq vg$ 正对应于同伦
$$
w(j_Xf)\simeq w(j_Yg).
$$
这恰好是从[[coequalizer|余等化子]]映到 $T$ 所需的相容条件，故
$$
X\amalg_A Y\simeq\operatorname{coeq}\bigl(A\overset{j_X f}{\underset{j_Y g}{\rightrightarrows}} X\amalg Y\bigr).
$$

**拼接.** 设下图的左方块是推出方块。把两个方块的交换同伦拼起来，作为外框的交换同伦。

![上行从 A 经 Y 到 Z，下行从 X 经 P 到 Q。左边从 A 到 X 的箭头是 f，中间从 Y 到 P 的箭头是推出的结构映射。](#fig-4)
*左方块给出 $P\simeq X\amalg_A Y$。右方块和外框有共同的右下角 $Q$。*

固定 $T$，对上图施以反变函子 $M=\operatorname{Map}_{\mathcal C}(-,T)$。原图的左方块就变成右边的拉回方块。

![上行从 M(Q) 经 M(P) 到 M(X)，下行从 M(Z) 经 M(Y) 到 M(A)。右边是拉回方块。](#fig-dual)
*每条箭头都由预复合给出。例如 $h^*$ 把 $Z\to T$ 送到 $Y\xrightarrow{h}Z\to T$。*

由[[cartesian-square|拉回方块]]的拼接性质，这里的左方块是拉回方块，当且仅当外框是拉回方块。让 $T$ 遍历 $\mathcal C$，便知原图中的右方块是推出方块当且仅当外框是推出方块。

特别地，若沿 $i_Y$ 和 $h$ 的推出存在，则先沿 $g$ 再沿 $h$ 作推出，与直接沿 $h\circ g$ 作推出，结果自然等价。
$$
(X\amalg_A Y)\amalg_Y Z\simeq X\amalg_A Z.
$$
右边的推出用的是 $f\colon A\to X$ 和 $h\circ g\colon A\to Z$。

## 关联

**余纤维与纬悬.** 在带基点生象范畴中，固定 $Y=*$ 就得到 $f\colon A\to X$ 的[[cofiber|余纤维]]。若再取 $X=*$，就得到 $A$ 的[[suspension|纬悬]]。因此
$$
\operatorname{cofib}(f)\simeq X\amalg_A *,\qquad\Sigma A\simeq *\amalg_A *.
$$

**仿射概形.** 记 $D=B\otimes_R C$。对上面交换环的推出方块取谱，各个箭头反向，就得到[[affine-scheme|仿射概形]]的拉回方块。

![张量积的谱通过两条投影分别映向 C 和 B 的谱，再映向 R 的谱。](#fig-spec)
*两条投影由 $i_C$ 和 $i_B$ 给出。因此 $\operatorname{Spec}D\simeq\operatorname{Spec}B\times_{\operatorname{Spec}R}\operatorname{Spec}C$。*

**Nisnevich 下降.** 设 $S$ 是拟紧拟分离概形，$\mathsf{Sm}_S$ 由有限表现的光滑 $S$-概形组成。取 $U,V,X\in\mathsf{Sm}_S$。若两个开子概形 $U,V$ 覆盖 $X$，则沿交集 $U\times_X V$ 粘合就能得到 $X$。

保留开浸入 $j\colon U\hookrightarrow X$，把另一个开浸入换成平展态射 $p\colon V\to X$。令 $Z=(X\setminus U)_{\mathrm{red}}$，要求 $p$ 在这个既约闭补集上诱导同构
$$
V\times_X Z\xrightarrow{\sim}Z.
$$
令 $W=U\times_X V$，便得到左边的 [[distinguished-square|Nisnevich 方块]]。对它施以生象值预层 $F$，得到右图。

![左图中 W 分别映到 V 和 U，再映到 X。右图箭头反向，从 F(X) 同时限制到 F(U) 和 F(V)，再限制到 F(W)。](#fig-6)
*左图是概形的拉回方块。右图是限制映射组成的方块，它是否为拉回方块取决于 $F$。*

由 Brown–Gersten 判据，$\mathsf{Sm}_S$ 上的生象值预层 $F$ 是 Nisnevich 层，当且仅当 $F(\varnothing)\simeq *$ 且对每个这样的左图，右图都是拉回方块。

当 $F$ 是层时，由 [[yoneda-lemma|Yoneda 引理]]，$F(X)$ 就是从 $X$ 所表的层到 $F$ 的映射生象。让 $F$ 遍历所有这样的层，右图的拉回条件恰好说明左图的四个可表层组成推出方块。把[[motivic-localization|母题局部化]]限制到 Nisnevich 层范畴，就得到母题空间范畴的包含函子的左伴随。因此母题局部化保持这个推出。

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

沿[[covering-space|万有覆叠]] $p(t)=e^{2\pi i t}$ 从 $0$ 出发提升这两条环路，所得终点 $m,n$ 分别是两条环路的环绕数。在保持端点的同伦中，这两个整数连续变化，因而各自不变。反过来，若两个映射给出相同的 $(m,n)$，则在每条边上，相应的两条提升都有相同的起点和终点，因而可用直线同伦连接。这样，固定两个顶点的同伦类就由 $(m,n)\in\mathbb Z^2$ 分类。

---

现在只固定左顶点 $*_1$ 的像为 $1$，右顶点 $*_2$ 可以映到任意 $z\in S^1$。这时 $\gamma_a,\gamma_b$ 都是从 $1$ 到 $z$ 的路径。

让右顶点的像沿 $\gamma_a$ 反向移动。每退回一段，就从 $\gamma_a$ 的末尾去掉这一段，同时把刚走过的反向路径接在 $\gamma_b$ 后面。具体地，对 $0\le s\le1$，取
$$
\begin{aligned}
\gamma_{a,s}&=\gamma_a|_{[0,1-s]},\\
\gamma_{b,s}&=\gamma_b\cdot(\gamma_a|_{[1-s,1]})^{-1}.
\end{aligned}
$$
这里按书写顺序拼接，第二条路径拼接后的参数区间是 $[0,1+s]$。将两条路径的参数区间分别线性地改为 $[0,1]$，长度为零的路径看作常值路径。这样，$s=0$ 时仍是原来的两条路径，它们的终点在变形中始终都是 $\gamma_a(1-s)$。这就给出了保持左顶点不动的同伦。到 $s=1$ 时，第一条路径缩为常值路径，第二条成为环路 $\gamma_b\cdot\gamma_a^{-1}$。

若最初两个顶点都映到 $1$，两条环路的环绕数分别为 $m,n$，便有
$$
\operatorname{wind}(\gamma_b\cdot\gamma_a^{-1})=n-m.
$$

![绕圆周两圈的环路提升为螺旋线上从 0 到 2 的一段，0、1、2 都映到圆周上的 1。](#fig-7)
*在万有覆叠 $p\colon\mathbb R\to S^1$ 中，从 $0$ 出发提升拼成的环路 $\gamma_b\cdot\gamma_a^{-1}$。终点就是这条环路的环绕数，图中为 $2$。*

图中 $\gamma_a$ 是常值路径，$\gamma_b(t)=e^{4\pi i t}$。一般地，沿 $b$ 去再沿 $a$ 返回，恰好走遍 $P$ 一周。因此只固定 $*_1$ 时，所得环路的环绕数完全决定带基点映射的同伦类。
$$
\pi_0\operatorname{Map}_{\mathsf{An}_*}(P,S^1)\cong\pi_1(S^1,1)\cong\mathbb Z.
$$

## 书中用法

### G2RX.1

在 Nisnevich 方块中，记 $W=U\times_X V$。对每个生象值 Nisnevich 层 $F$，下降条件给出
$$
F(X)\simeq F(U)\times_{F(W)}F(V).
$$
由 Yoneda 引理，$U\amalg_W V\to X$ 是层的等价，故经母题局部化后仍是等价。

### GQX7

沿 $\{a,b\}$ 粘合两个单点时，$a,b$ 在集合中给出同一个等式，在生象中却各给出一条从第一个顶点到第二个顶点的路径。沿一条走过去，再沿另一条返回，正好绕行一周。

# pushout

Let $X$ and $Y$ be subsets of a set. Each element of their intersection occurs twice in the disjoint union $X\amalg Y$. Identifying the two copies gives the union $X\cup Y$, the **pushout** of $X$ and $Y$ along $X\cap Y$.

![The intersection maps into both subsets. Their union, at bottom right, is the pushout.](#fig-1)
*Both routes from $X\cap Y$ to $X\cup Y$ give the same inclusion.*

To define a map from $X\cup Y$ to a set $T$, we can start with maps $u\colon X\to T$ and $v\colon Y\to T$. An element of the intersection must have the same image under both maps. Whenever $u$ and $v$ agree on the intersection, they glue to a unique map on the union.

How do we glue $X$ and $Y$ if we replace the inclusions of $X\cap Y$ into $X$ and $Y$ by arbitrary maps $f\colon A\to X$ and $g\colon A\to Y$? For each $a\in A$, identify $f(a)$ with $g(a)$ in the disjoint union. Take the quotient by the equivalence relation generated by these identifications.
$$
X\amalg_A Y=(X\amalg Y)/{\sim},\quad f(a)\sim g(a).
$$
The maps $u$ and $v$ descend to this quotient precisely when $uf=vg$.

For [[anima|animae]], a specified homotopy $uf\simeq vg$ takes the place of the equality $uf=vg$. It gives a path from $u(f(a))$ to $v(g(a))$ for each $a$, with these paths varying coherently in $a$.

## Definition

Let $f\colon A\to X$ and $g\colon A\to Y$ be morphisms in a category $\mathcal C$. Their **pushout** $P=X\amalg_A Y$ is the [[colimit|colimit]] of the [[span|span]]
$$
X\xleftarrow{f}A\xrightarrow{g}Y
$$
when it exists.

The colimit cocone supplies maps $i_X\colon X\to P$ and $i_Y\colon Y\to P$ and a homotopy $\beta\colon i_X f\simeq i_Y g$. Together with $f,g$ they form a [[cocartesian-square|pushout square]].

## Equivalent characterizations

Consider an arbitrary commutative square, shown at the upper left below, with a homotopy $\beta\colon i_Xf\simeq i_Yg$. Given $u\colon X\to T$, $v\colon Y\to T$, and a homotopy $\alpha\colon uf\simeq vg$, what does it mean to factor this cocone through $P$?

![The top left square ends at P. The dashed h goes from P to T and the given u and v go from X and Y to T.](#fig-2)
*For the dashed arrow $h$ to give such a factorization, the homotopies making the triangles commute must be compatible with $\beta$ in the inner square and $\alpha$ around the outside.*

Fix $T$ and write $M(B)=\operatorname{Map}_{\mathcal C}(B,T)$. Composing $h\colon P\to T$ with $i_X$ and $i_Y$ and applying $h$ to $\beta$ gives a natural map
$$
\begin{aligned}
M(P)&\longrightarrow M(X)\times_{M(A)}M(Y),\\
h&\longmapsto(hi_X,hi_Y,h\beta).
\end{aligned}
$$
By the universal property of a colimit, the inner square is a pushout if and only if this map is an equivalence for every $T$.

A factorization consists of $h\colon P\to T$ and a path from $(hi_X,hi_Y,h\beta)$ to $(u,v,\alpha)$. This path specifies homotopies $hi_X\simeq u$ and $hi_Y\simeq v$. Precomposing these homotopies with $f$ and $g$, respectively, transports the endpoints of $h\beta$ to $uf$ and $vg$. The path between the triples also gives a homotopy from the transported path to $\alpha$. The anima of factorizations is the fiber over $(u,v,\alpha)$. If the inner square is a pushout, this fiber is contractible.

## Examples

**Ordinary categories.** In an ordinary category all mapping animae are [[static-anima|static]]. There is a path from $uf$ to $vg$ precisely when $uf=vg$. In this case the anima of paths is contractible and equalities determine the coherences. The criterion now asks that for every $T$ and each pair $u,v$ with $uf=vg$ there be a unique $h\colon P\to T$ satisfying
$$
hi_X=u,\qquad hi_Y=v.
$$

**Gluing along two points.** Consider the maps from $S^0=\{a,b\}$ to two singletons.
$$
*_1\longleftarrow S^0\longrightarrow *_2.
$$
In sets, gluing along $a$ already identifies the two points. Gluing along $b$ merely imposes the same equality again.

In animae, to map the pushout into $T$, first choose the images of the two vertices. For each of $a$ and $b$, choose a path from the image of the left vertex to the image of the right vertex. These paths can differ. Draw the intervals parametrizing them as two semicircles.

![The upper semicircle a and the lower semicircle b both point from the left vertex to the right vertex.](#fig-3)
*Both edges run from $*_1$ to $*_2$. Following $b$ and then reversing $a$ makes one turn around the circle.*

Restricting a map from the circle to $T$ to these arcs gives precisely these data. Conversely, the paths have the same starting point and the same endpoint, so they glue to a map on the circle. By the universal property of the pushout,
$$
\begin{aligned}
*_1\amalg_{S^0}^{\mathsf{An}}*_2&\simeq S^1,\\
*_1\amalg_{S^0}^{\mathsf{Set}}*_2&\cong *.
\end{aligned}
$$

**Gluing topological spaces.** In the ordinary category of topological spaces, take two closed intervals $X,Y$ with endpoints labeled by $A=\{a,b\}$. Gluing corresponding endpoints gives a circle as the strict pushout. Each interval is contractible, yet replacing both intervals by points before taking the strict pushout leaves only a point.

For a general span $X\xleftarrow{f}A\xrightarrow{g}Y$, how can we retain the paths used in gluing? Put $I=[0,1]$. The product $A\times I$ supplies an interval for each point of $A$. Attach the ends to $X$ and $Y$. The resulting double mapping cylinder computes the [[homotopy-pushout|homotopy pushout]]
$$
\begin{gathered}X\amalg_A^h Y=\bigl(X\amalg(A\times I)\amalg Y\bigr)/{\sim},\\ (a,0)\sim f(a),\qquad(a,1)\sim g(a).\end{gathered}
$$

Collapsing each inserted interval to a point gives a comparison map from the double mapping cylinder to the strict pushout. Returning to the two intervals, we can now distinguish two different ways to collapse edges.

![The quadrilateral at the upper left consists of X, Y and two green edges a and b. Collapsing X and Y or collapsing the green edges gives a circle. Collapsing both pairs gives the point at the lower right.](#fig-5)
*The top row shows homotopy pushouts, the bottom row strict pushouts. The horizontal maps collapse $X$ and $Y$ separately. The vertical comparison maps $q,q'$ collapse each green edge to a point.*

If either $f$ or $g$ is a closed cofibration, the homotopy extension property makes the comparison map a homotopy equivalence. This applies to $q$ on the left since the endpoint inclusion $\{a,b\}\hookrightarrow I$ is a closed cofibration. On the right, $q'$ collapses the whole circle to a point.

**Quotient rings.** Let $I,J$ be ideals of a commutative ring $R$. In the ordinary category of commutative rings, maps from $R/I$ and $R/J$ to $T$ agreeing on $R$ amount to a single map $R\to T$ whose kernel contains $I$ and $J$. This is equivalent to the kernel containing $I+J$, so
$$
(R/I)\amalg_R(R/J)\cong R/(I+J).
$$

Replace the two quotient maps by arbitrary ring maps $r\colon R\to B$ and $s\colon R\to C$. Their pushout is the [[tensor-product|tensor product]] $B\otimes_R C$. To see this, take ring maps $\varphi\colon B\to T$ and $\psi\colon C\to T$ satisfying $\varphi r=\psi s$.

![The square maps R to the tensor product via B and C. The dashed arrow to T must extend the given maps from B and C.](#fig-tensor)
*Here $i_B(b)=b\otimes 1$ and $i_C(c)=1\otimes c$. The dashed map must satisfy $\lambda i_B=\varphi$ and $\lambda i_C=\psi$.*

Since $b\otimes c=(b\otimes1)(1\otimes c)$, the only possible extension is
$$
\begin{aligned}
\lambda\colon B\otimes_R C&\longrightarrow T,\\
b\otimes c&\longmapsto\varphi(b)\psi(c).
\end{aligned}
$$
Give $T$ the $R$-algebra structure defined by the common composite $\varphi r=\psi s$. The formula on the right is $R$-bilinear in $b,c$, so it determines an $R$-linear map $\lambda$. Commutativity of $T$ guarantees that $\lambda$ preserves multiplication. It also sends $1\otimes1$ to $1$, as required.

## Properties

**Coproducts and coequalizers.** If $A$ is [[initial-object|initial]], the anima of maps from $A$ to $T$ is contractible. For any $u,v$, the anima of paths from $uf$ to $vg$ is then contractible as well, so the pushout is the [[coproduct|coproduct]] $X\amalg Y$.

More generally, suppose $\mathcal C$ has finite colimits and write $j_X,j_Y$ for the coproduct maps. The morphism $w\colon X\amalg Y\to T$ determined by $u,v$ satisfies $wj_X\simeq u$ and $wj_Y\simeq v$. A homotopy $uf\simeq vg$ thus corresponds to a homotopy
$$
w(j_Xf)\simeq w(j_Yg).
$$
This is precisely the compatibility required for a map from the [[coequalizer|coequalizer]] to $T$. Hence
$$
X\amalg_A Y\simeq\operatorname{coeq}\bigl(A\overset{j_X f}{\underset{j_Y g}{\rightrightarrows}} X\amalg Y\bigr).
$$

**Pasting.** Suppose the left square below is a pushout. Give the outer rectangle the homotopy obtained by pasting the two squares.

![The top row runs from A through Y to Z, the bottom from X through P to Q. The left vertical map is f and the middle one is the structure map from Y to the pushout P.](#fig-4)
*The left square gives $P\simeq X\amalg_A Y$. The right square and the outer rectangle share the lower right corner $Q$.*

Fix $T$ and apply the contravariant functor $M=\operatorname{Map}_{\mathcal C}(-,T)$. The left square becomes the pullback square on the right below.

![The top row runs from M(Q) through M(P) to M(X), the bottom row from M(Z) through M(Y) to M(A). The right square is a pullback.](#fig-dual)
*Each arrow acts by precomposition. For example, $h^*$ sends $Z\to T$ to $Y\xrightarrow{h}Z\to T$.*

By the pasting law for [[cartesian-square|pullback squares]], the left square here is a pullback if and only if the outer rectangle is. Letting $T$ vary, we conclude that the right square in the original diagram is a pushout if and only if the outer rectangle is.

In particular, if the pushout of $i_Y$ and $h$ exists, pushing out first along $g$ and then along $h$ is naturally equivalent to pushing out along $h\circ g$.
$$
(X\amalg_A Y)\amalg_Y Z\simeq X\amalg_A Z.
$$
The pushout on the right uses $f\colon A\to X$ and $h\circ g\colon A\to Z$.

## Connections

**Cofibers and suspensions.** In pointed animae, taking $Y=*$ gives the [[cofiber|cofiber]] of $f\colon A\to X$. Taking $X=*$ as well gives the [[suspension|suspension]] of $A$. Thus
$$
\operatorname{cofib}(f)\simeq X\amalg_A *,\qquad\Sigma A\simeq *\amalg_A *.
$$

**Affine schemes.** Set $D=B\otimes_R C$. Taking spectra in the pushout square of commutative rings above reverses the arrows and gives a pullback square of [[affine-scheme|affine schemes]].

![The spectrum of the tensor product projects to the spectra of C and B, both of which map to the spectrum of R.](#fig-spec)
*The two projections come from $i_C$ and $i_B$. Thus $\operatorname{Spec}D\simeq\operatorname{Spec}B\times_{\operatorname{Spec}R}\operatorname{Spec}C$.*

**Nisnevich descent.** Let $S$ be a quasi-compact, quasi-separated scheme and let $\mathsf{Sm}_S$ consist of smooth $S$-schemes of finite presentation. Take $U,V,X\in\mathsf{Sm}_S$. If two open subschemes $U,V$ cover $X$, gluing them along $U\times_X V$ recovers $X$.

Keep the open immersion $j\colon U\hookrightarrow X$ and replace the other inclusion by an étale map $p\colon V\to X$. Put $Z=(X\setminus U)_{\mathrm{red}}$ and require $p$ to induce an isomorphism over this reduced closed complement,
$$
V\times_X Z\xrightarrow{\sim}Z.
$$
Set $W=U\times_X V$ to obtain the [[distinguished-square|Nisnevich square]] on the left. Applying a presheaf of animae $F$ gives the square on the right.

![On the left W maps to V and U, and both map to X. On the right all arrows reverse, so F(X) restricts to F(U) and F(V) and then to F(W).](#fig-6)
*The left square is a pullback of schemes. Whether the restriction maps on the right form a pullback square depends on $F$.*

By the Brown–Gersten criterion, a presheaf of animae $F$ on $\mathsf{Sm}_S$ is a Nisnevich sheaf if and only if $F(\varnothing)\simeq *$ and the right square is a pullback for every such square on the left.

For any such sheaf $F$, the [[yoneda-lemma|Yoneda lemma]] identifies $F(X)$ with the anima of maps from the sheaf represented by $X$ to $F$. As $F$ ranges over all such sheaves, the pullback condition on the right says precisely that the representable sheaves on the left form a pushout square. The restriction of [[motivic-localization|motivic localization]] to Nisnevich sheaves is left adjoint to the inclusion of motivic spaces, so it preserves this pushout.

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

Lift both loops along the [[covering-space|universal cover]] $p(t)=e^{2\pi i t}$ starting at $0$. The endpoints $m,n$ are the winding numbers of the two loops. In a homotopy fixing both vertices these integers vary continuously and hence remain constant. Conversely, if two maps give the same pair $(m,n)$, their lifts on each edge have the same endpoints, so straight-line interpolation gives a homotopy fixing both vertices. Thus the pair $(m,n)\in\mathbb Z^2$ classifies maps up to homotopy fixing both vertices.

---

Now fix only the image of the left vertex $*_1$ at $1$. The right vertex $*_2$ can map to any $z\in S^1$, so $\gamma_a,\gamma_b$ are paths from $1$ to $z$.

Move the image of the right vertex backwards along $\gamma_a$. As we remove a final segment from $\gamma_a$, append its reverse to $\gamma_b$. Explicitly, for $0\le s\le1$ take
$$
\begin{aligned}
\gamma_{a,s}&=\gamma_a|_{[0,1-s]},\\
\gamma_{b,s}&=\gamma_b\cdot(\gamma_a|_{[1-s,1]})^{-1}.
\end{aligned}
$$
Concatenate in the order written, so the second path has parameter interval $[0,1+s]$. Rescale both parameter intervals linearly to $[0,1]$, treating a path of length zero as constant. At $s=0$ we recover the original paths. Their common endpoint is $\gamma_a(1-s)$ throughout the deformation, so we have a homotopy fixing the left vertex. At $s=1$ the first path is constant and the second is the loop $\gamma_b\cdot\gamma_a^{-1}$.

If both vertices originally mapped to $1$ and the two loops had winding numbers $m,n$, respectively, then
$$
\operatorname{wind}(\gamma_b\cdot\gamma_a^{-1})=n-m.
$$

![A loop winding twice lifts to the segment from 0 to 2 on the helix. The points 0, 1 and 2 all lie over 1 on the circle.](#fig-7)
*Lift $\gamma_b\cdot\gamma_a^{-1}$ to the universal cover $p\colon\mathbb R\to S^1$ starting at $0$. The endpoint is the winding number of this loop, here $2$.*

The figure shows the case of constant $\gamma_a$ and $\gamma_b(t)=e^{4\pi i t}$. In general, following $b$ and then reversing $a$ takes us once around $P$. With only $*_1$ fixed, the winding number of the resulting loop therefore classifies based maps up to homotopy.
$$
\pi_0\operatorname{Map}_{\mathsf{An}_*}(P,S^1)\cong\pi_1(S^1,1)\cong\mathbb Z.
$$

## Uses in the book

### G2RX.1

Write $W=U\times_X V$ in a Nisnevich square. For every Nisnevich sheaf of animae $F$, descent gives
$$
F(X)\simeq F(U)\times_{F(W)}F(V).
$$
By the Yoneda lemma, $U\amalg_W V\to X$ is an equivalence of sheaves. It remains an equivalence after motivic localization.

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

```tikz fig-tensor
\begin{tikzcd}[column sep=2.7em,row sep=2.4em]
R \arrow[r,"r"]\arrow[d,"s"'] & B \arrow[d,"i_B"']\arrow[ddr,bend left=18,"\varphi"] & \\
C \arrow[r,"i_C"]\arrow[drr,bend right=18,"\psi"'] & B\otimes_R C \arrow[dr,dashed,"\lambda" description] & \\
& & T
\end{tikzcd}
```

```tikz fig-dual
\begin{tikzcd}[column sep=2.75em,row sep=2.3em]
M(Q) \arrow[r,"j^*"]\arrow[d,"i_Z^*"'] & M(P) \arrow[r,"i_X^*"] \arrow[d,"i_Y^*"']\arrow[dr,phantom,"\lrcorner",very near start] & M(X)\arrow[d,"f^*"]\\
M(Z)\arrow[r,"h^*"']& M(Y)\arrow[r,"g^*"']& M(A)
\end{tikzcd}
```

```tikz fig-spec
\begin{tikzcd}[column sep=4.4em,row sep=2.7em]
\operatorname{Spec}D \arrow[r,"\operatorname{Spec}i_C"]\arrow[d,"\operatorname{Spec}i_B"']\arrow[dr,phantom,"\lrcorner",very near start] & \operatorname{Spec}C\arrow[d,"\operatorname{Spec}s"]\\
\operatorname{Spec}B \arrow[r,"\operatorname{Spec}r"']& \operatorname{Spec}R
\end{tikzcd}
```

```tikz fig-5
\begin{tikzpicture}[>=Latex]
\draw[very thick] (0,.7) -- node[left] {$X$} (0,-.7) (1.7,.7)--node[right] {$Y$}(1.7,-.7);
\draw[very thick,teal!75!black] (0,.7)--node[above] {$a$}(1.7,.7) (0,-.7)--node[below] {$b$}(1.7,-.7);
\draw[->,thick] (2.55,0)--(3.45,0);
\draw[very thick,teal!75!black] (4,0) arc(180:0:.85 and .7) node[midway,above] {$a$} (4,0) arc(180:360:.85 and .7) node[midway,below] {$b$};
\foreach \x/\y in {0/.7,0/-.7,1.7/.7,1.7/-.7,4/0,5.7/0}{\fill (\x,\y) circle(1.8pt);}
\draw[->,thick] (.85,-1.26) -- node[left] {$q$} (.85,-2.10);
\draw[->,thick] (4.85,-1.26) -- node[right] {$q'$} (4.85,-2.10);
\draw[very thick] (.85,-3.08) ellipse (.85 and .73);
\fill (.85,-2.35) circle(1.8pt) (.85,-3.81) circle(1.8pt);
\node[left] at (0,-3.08) {$X$};
\node[right] at (1.7,-3.08) {$Y$};
\draw[->,thick] (2.55,-3.08)--(3.45,-3.08);
\fill (4.85,-3.08) circle(2.3pt);
\end{tikzpicture}
```

```tikz fig-6
\begin{tikzcd}[column sep=2.8em,row sep=2.5em]
W \arrow[r,hook,"j'"] \arrow[d,"p'"'] \arrow[dr,phantom,"\lrcorner",very near start] & V \arrow[d,"p"] & F(X) \arrow[r,"j^*"] \arrow[d,"p^*"'] & F(U) \arrow[d,"p'^*"]\\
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
