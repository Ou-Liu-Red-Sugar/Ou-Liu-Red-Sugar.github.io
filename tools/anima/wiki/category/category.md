+++
order = 17
catalog_order = 20
redirect_from = ["infinity-one-category"]
related = ["anima", "ordinary-category", "higher-category", "-n-k-category", "functor", "orthogonality-and-lifting", "bifibration", "homotopy-coherent"]
glossary = ["I:category", "I:(∞,1)-category"]
tags = ["GW3H", "GQBD", "G2KC", "GQG5", "GCKU"]
aliases = ["(∞,1)-范畴", "(∞,1)-category", "无穷范畴", "∞-范畴", "∞-category"]
keywords = ["infinity category", "映射生象", "mapping anima", "homotopy category", "同伦范畴"]

[[references]]
title = "Yet another introduction to ∞-categories"
author = "Rune Haugseng"
url = "https://runegha.folk.ntnu.no/naivecat_web.pdf"
lang = "en"
locators = [
  { page = 32, locator = "§2.3, Facts 2.3.1–2.3.4" },
  { page = 33, locator = "§2.3, Facts 2.3.5–2.3.7 and 2.3.9" },
  { page = 34, locator = "§2.3, Facts 2.3.10–2.3.11" },
]

[[references]]
author = "Animarium"
title = "Stable Homotopy Theory and Higher Algebra"
url = "https://animarium.org/stable-homotopy-higher-algebra/section/introduction-to-infinity-categories/composition-commutative-diagrams-and-animae/index.html"
lang = "en"
locators = [{locator = "§1.4, Axioms D.1, D.2 and G, Propositions 1.4.1 and 1.4.5"}]

[[references]]
author = "香蕉空间"
title = "∞-范畴"
url = "https://github.com/banana-space/banana/blob/0865b90cca6ff5e839e3c1cedcbf8f3137e90309/content/wiki/%E2%88%9E-%E8%8C%83%E7%95%B4/index.md"
lang = "zh"
locators = [{locator = "想法"}]
+++

# 范畴

**范畴**描述一类数学对象、它们之间的态射以及态射的复合。例如，研究空间时，可以把空间看作对象，把连续映射看作态射，两个首尾相接的态射就按通常的方式复合。

对于两个空间之间的连续映射，我们还常常想知道哪些映射彼此同伦。先看从单点 $*$ 到圆周 $S^1$ 的映射。在[[anima|生象]]范畴 $\mathsf{An}$ 中，圆周上的两个点 $p,q$ 给出两个态射 $p,q\colon *\to S^1$。从 $p$ 到 $q$ 的路径 $\alpha$ 就是这两个映射之间的同伦。

![圆周上的路径 α 从 p 通向 q，给出态射 p、q 之间的同伦。](#fig-path)
*在 $\mathsf{An}$ 中，$p,q$ 是 $1$-态射，路径 $\alpha$ 是它们之间的 $2$-态射。两条这样的路径之间保持端点不动的同伦又给出 $3$-态射。*

沿 $\alpha$ 从 $p$ 走到 $q$，再沿原路返回，所得的环路可以收缩到 $p$，收缩过程中两个端点始终停在 $p$。若从 $q$ 出发，先沿反向路径走，再沿 $\alpha$ 返回，所得的环路也可以这样收缩到 $q$。因此，反向路径就是 $\alpha$ 在同伦意义下的逆。

映射 $p$ 本身却没有同伦逆。从圆周映到一点再沿 $p$ 回到圆周，得到的是常值映射。它把沿正向绕圆周一圈的环路变成常值环路，环绕数从 $1$ 变为 $0$，所以这个复合不同伦于圆周的恒等映射。

在这个例子中，$1$-态射未必可逆，同伦和更高的同伦却都可逆。记号 $(\infty,1)$ 中的 $1$ 就表示允许态射不可逆的最高维数。

## 定义

这里把 **$(\infty,1)$-范畴**简称为**范畴**，也称**无穷范畴**。在这种[[higher-category|高阶范畴]]中，从 $2$-态射起，各阶态射都在同伦意义下可逆。

范畴 $\mathcal C$ 有一类对象。对任意对象 $X,Y$，从 $X$ 到 $Y$ 的态射构成**映射生象**，记作
$$
M(X,Y)=\operatorname{Map}_{\mathcal C}(X,Y).
$$
其中的点是 $1$-态射，路径是 $1$-态射之间的同伦，即 $2$-态射。两条路径之间保持端点不动的同伦是 $3$-态射，依此类推。

每个对象 $X$ 都有恒等态射 $\operatorname{id}_X$。首尾相接的态射可以复合，得到映射
$$
\begin{aligned}
M(Y,Z)\times M(X,Y)&\longrightarrow M(X,Z),\\
(g,f)&\longmapsto g\circ f.
\end{aligned}
$$
设 $f\colon X\to Y$、$g\colon Y\to Z$ 和 $h\colon Z\to W$ 是首尾相接的态射。单位律和结合律分别给出同伦
$$
\begin{aligned}
f\circ\operatorname{id}_X&\simeq f\simeq\operatorname{id}_Y\circ f,\\
h\circ(g\circ f)&\simeq(h\circ g)\circ f.
\end{aligned}
$$
再接上第四个态射 $k\colon W\to T$，复合就有五种加括号的方式。下图把 $g\circ f$ 简写为 $gf$。从 $k(h(gf))$ 到 $((kh)g)f$，沿五边形的两侧各有一条路径。

![从 k(h(gf)) 出发，左路改变两次括号，右路改变三次括号，均得到 ((kh)g)f。](#fig-pentagon)
*每条边都由结合律给出。两条路径之间还须指定保持端点不动的同伦。*

继续添入态射，还要给出这些同伦之间的高阶同伦。任意有限串态射的复合以及它们之间的所有相容同伦都是范畴结构的一部分。对小范畴，可以用[[complete-segal-anima|完备 Segal 生象]]精确刻画这些结构。

若态射 $f\colon X\to Y$ 有同伦逆，即存在 $u\colon Y\to X$ 使
$$
u\circ f\simeq\operatorname{id}_X,\qquad
f\circ u\simeq\operatorname{id}_Y,
$$
就称 $f$ 为**等价**。

## 例子

**生象.** 在生象范畴 $\mathsf{An}$ 中，从单点到 $X$ 的映射生象就是 $X$。回到圆周的例子，取 $p=1\in S^1$，把路径的两个端点都固定在 $p$。以 $p$ 为基点的环路就是从态射 $p$ 到它自身的同伦。环绕数相同的两条环路之间还有保持端点不动的同伦。事实上，
$$
\Omega_p\operatorname{Map}_{\mathsf{An}}(*,S^1)
\simeq\Omega_p S^1\simeq\mathbb Z.
$$
这里把 $\mathbb Z$ 看作静止生象。沿万有覆叠 $t\mapsto e^{2\pi it}$ 提升环路，选取 $0$ 为提升的起点，终点 $n\in\mathbb Z$ 就是环绕数。在提升所得的路径和 $t\mapsto nt$ 之间作直线插值，两个端点始终不动。投回圆周，就把所有环绕数为 $n$ 的环路一起收缩到同一条环路。

**经典范畴.** 若每个映射生象都[[static-anima|静止]]，就得到[[ordinary-category|经典范畴]]。此时两个态射同伦当且仅当它们相等。等式成立时，相容同伦的选择构成可缩的生象，单位律和结合律也就写成等式。

例如，偏序集 $P$ 中从 $x$ 到 $y$ 有态射当且仅当 $x\le y$，一旦存在便唯一。自反性给出恒等态射，传递性给出复合。在交换环范畴中，两个环之间可以有多个不同的同态，它们仍然组成集合。

**导出范畴.** 设 $R$ 是环，$K,L$ 是 $R$-模的复形。在[[derived-category|导出范畴]] $\mathcal D(R)$ 中，我们采用上同调分次，取零映射为映射生象的基点。由于纬悬是平移 $[1]$，对 $i\ge 0$ 有
$$
\begin{aligned}
\pi_i\operatorname{Map}_{\mathcal D(R)}(K,L)
&\cong\pi_0\operatorname{Map}_{\mathcal D(R)}(K[i],L)\\
&\cong\operatorname{Ext}^{-i}_R(K,L).
\end{aligned}
$$
例如，取 $R=K=\mathbb Z$，$L=\mathbb Z[1]$，就有 $\pi_1\operatorname{Map}_{\mathcal D(\mathbb Z)}(K,L)\cong\mathbb Z$。因此，即便把起点和终点都固定为零映射，从它到自身的同伦仍有无穷多个同伦类。

## 性质

**交换三角形.** 给定两条短边 $f\colon X\to Y$ 和 $g\colon Y\to Z$，要把它们补成交换三角形，除了选定长边 $h\colon X\to Z$，还要给出什么？

![短边为 f 和 g，长边为 h，内部标明 h 与复合之间的同伦。](#fig-1)
*在 $\operatorname{Map}_{\mathcal C}(X,Z)$ 中，$\sigma$ 是从 $h$ 到 $g\circ f$ 的路径。*

固定两条短边及它们在 $Y$ 处的衔接后，路径 $\sigma$ 的终点 $g\circ f$ 就固定了，起点 $h$ 仍可变化。从起点一端逐渐缩短路径，最后只剩下 $g\circ f$ 处的常值路径。因此，所有补法 $(h,\sigma)$ 构成可缩的生象。

若连长边 $h$ 也固定，路径的两端就都固定了，此时 $\sigma$ 的所有选择未必构成可缩的生象。例如，在 $\mathsf{An}$ 中取 $f=\operatorname{id}_*$ 和 $g=h=p\colon *\to S^1$。这时 $\sigma$ 是以 $p$ 为基点的环路，环绕数可以是任意整数。

**同伦范畴.** 保留 $\mathcal C$ 的对象，把每个映射生象换成它的路径分支集，便得到经典范畴 $\mathrm h\mathcal C$。
$$
\operatorname{Hom}_{\mathrm h\mathcal C}(X,Y)=\pi_0 M(X,Y).
$$

![上排是态射的复合，下排是同伦类的复合，两侧取路径分支。](#fig-2)
*取 $\pi_0$ 保持有限积，故上面的复合诱导下面的复合。*

由结合律给出的同伦可知，三个态射的复合无论怎样加括号，结果都属于同一个同伦类。态射 $f$ 是等价当且仅当 $[f]$ 在 $\mathrm h\mathcal C$ 中可逆，因为逆态射类的任一代表都是 $f$ 的双侧同伦逆。

**指定同伦的作用.** 在同伦范畴中，我们仍能看出哪些态射彼此同伦，却看不出具体选了哪一个同伦。回到导出范畴的例子，下图中左边方块的四条边都是零映射，两条复合也都是零映射。指定从一条复合到另一条的同伦 $\sigma$，就得到一个交换方块。

![左边方块的四条边都是零映射，σ 是两条复合之间的同伦。右侧虚线是左边方块在两行的余纤维之间诱导的态射。](#fig-cone)
*右侧虚线 $\varphi_\sigma$ 由左边的方块连同指定的同伦 $\sigma$ 决定。*

分别取左边方块中两条水平边的[[cofiber|余纤维]]，就得到最右一列的两个对象。上排是推出 $\Sigma\mathbb Z=0\amalg_{\mathbb Z}0$，下排是 $\mathbb Z[1]$。从这个推出映到 $\mathbb Z[1]$，要给出两个从 $0$ 出发的态射，以及它们限制到 $\mathbb Z$ 上以后的同伦。这两个态射都是零态射。

把下排的余纤维认作 $\mathbb Z[1]$ 后，右下方的水平态射就是恒等态射。因此这里的同伦恰好是方块中指定的 $\sigma$。在下列等价下，$\varphi_\sigma$ 对应于环路 $\sigma$。
$$
\operatorname{Map}(\Sigma\mathbb Z,\mathbb Z[1])
\simeq\Omega_0\operatorname{Map}(\mathbb Z,\mathbb Z[1]).
$$
取 $\sigma$ 为常值环路，$\varphi_\sigma$ 就是零态射。取 $\sigma$ 为对应于 $\operatorname{id}_{\mathbb Z[1]}$ 的环路，$\varphi_\sigma$ 就是恒等态射。把左边的方块投到 $\mathrm h\mathcal D(\mathbb Z)$ 后，这两种选择却给出同一张交换图。

**同伦范畴的泛性质.** 对任意经典范畴 $\mathcal A$，函子 $\mathcal C\to\mathcal A$ 把同伦的态射送到相等的态射，因而经由 $\mathrm h\mathcal C$ 分解。沿投影 $\mathcal C\to\mathrm h\mathcal C$ 预复合给出等价
$$
\operatorname{Fun}(\mathrm h\mathcal C,\mathcal A)\simeq\operatorname{Fun}(\mathcal C,\mathcal A).
$$

记小范畴和函子组成的大范畴为 $\mathsf{Cat}$，经典小范畴组成的满子范畴为 $\mathsf{Cat}_{\mathsf{Set}}$。对上述函子范畴取群胚核，就得到伴随
$$
\mathrm h\colon\mathsf{Cat}\rightleftarrows
\mathsf{Cat}_{\mathsf{Set}}\colon\iota_{\mathsf{Set}},
\qquad \mathrm h\dashv\iota_{\mathsf{Set}}.
$$
这里 $\iota_{\mathsf{Set}}$ 是包含函子。两个经典小范畴之间的映射生象还记录函子之间的自然同构。

**函子等价.** 函子 $F\colon\mathcal C\to\mathcal D$ 是等价，当且仅当它全忠实且本质满。全忠实的意思是，任取对象 $X,Y$，$F$ 诱导的映射
$$
\operatorname{Map}_{\mathcal C}(X,Y)\longrightarrow
\operatorname{Map}_{\mathcal D}(FX,FY)
$$
都是等价。本质满的意思是，$\mathcal D$ 的每个对象都等价于某个 $FX$。在函子范畴中，[[natural-transformation|自然变换]]是等价当且仅当它的每个分量都是等价。

## 关联

**群胚核与几何实现.** 若每个 $1$-态射都可逆，范畴本身就是生象。把小生象看成小范畴，得到包含函子 $\iota\colon\mathsf{An}\hookrightarrow\mathsf{Cat}$。它同时有左伴随和右伴随
$$
|{-}|\dashv\iota\dashv(-)^\simeq.
$$
右伴随取[[core|群胚核]]，保留全部对象，态射只保留等价。左伴随形式地将所有态射变为可逆态射，给出范畴的[[geometric-realization-simplicial|几何实现]]，也称群胚化。记 $[1]$ 为只有两个对象 $0,1$ 和一条非恒等态射 $0\to 1$ 的范畴。它的群胚核有两个离散的点。在几何实现中，这两点由路径相连，整个生象可缩。

**图表.** 对图表 $D\colon I\to\mathcal C$，以 $T$ 为顶点的锥是从常值图表 $\Delta T$ 到 $D$ 的自然变换。锥范畴若有终对象，其顶点就是 $D$ 的[[limit|极限]]。

**几何中的取值范畴.** 经典概形的点函子取值于集合。在母题同伦论中，我们考虑生象值预层 $F\colon\mathsf{Sm}_S^{\mathrm{op}}\to\mathsf{An}$。其中满足 Nisnevich 下降与 $\mathbb A^1$-不变性的预层组成[[motivic-space|母题空间]]范畴 $\mathsf{H}(S)$。

## 补充

### 不选定模型，怎样从 $\mathsf{Cat}$ 的性质得到对象、态射和复合？

**基本性质.** 我们把小范畴和函子组成的大范畴 $\mathsf{Cat}$ 连同它的若干性质作为已知。这个范畴也记作 $\mathsf{Cat}_{\mathsf{An}}$。

小生象和经典小范畴都是 $\mathsf{Cat}$ 的对象。它有小极限、小余极限和函子范畴。对小范畴 $\mathcal A,\mathcal B,\mathcal C$，有自然等价
$$
\begin{aligned}
\operatorname{Map}_{\mathsf{Cat}}(\mathcal A,\mathcal C)
&\simeq\operatorname{Fun}(\mathcal A,\mathcal C)^\simeq,\\
\operatorname{Fun}(\mathcal B,\operatorname{Fun}(\mathcal A,\mathcal C))
&\simeq\operatorname{Fun}(\mathcal B\times\mathcal A,\mathcal C).
\end{aligned}
$$
在第二式中取 $\mathcal B=[1]$。从 $F$ 到 $G$ 的自然变换就对应于两端分别为 $F,G$ 的函子 $[1]\times\mathcal A\to\mathcal C$，这个自然变换未必可逆。第一式右边取了群胚核，故左边从 $F$ 到 $G$ 的路径只对应自然等价。

还要用到一族特殊的范畴。把全序集 $\{0<\cdots<n\}$ 看成范畴，记作 $[n]$。其中 $[0]$ 是 $\mathsf{Cat}$ 的终对象。对 $n\ge 1$，将 $n$ 份 $[1]$ 首尾相接，每次沿公共端点 $[0]$ 作推出，得到 $[n]$。

---

**对象与态射.** 现在只用这些性质来考察 $\mathcal C$。记
$$
X_n=\operatorname{Map}_{\mathsf{Cat}}([n],\mathcal C).
$$
函子 $[0]\to\mathcal C$ 选出对象，函子 $[1]\to\mathcal C$ 选出态射。因此 $X_0\simeq\mathcal C^\simeq$，而 $X_1$ 是箭头范畴 $\operatorname{Fun}([1],\mathcal C)$ 的群胚核。将函子 $[1]\to\mathcal C$ 分别限制到两个端点，得到起点映射和终点映射 $s,t\colon X_1\to X_0$。

![映射生象是端点映射 (s,t) 在点对 (x,y) 处的纤维。](#fig-map)
*在生象范畴里作这个拉回，就把起点固定为 $x$，终点固定为 $y$。*

由此还能看出为什么只用 $X_0$ 与 $X_1$ 就能判别函子是否为等价。若函子在这两层都诱导等价，它在对象上本质满，又在图中的每个纤维上诱导等价，所以全忠实。反过来，范畴等价当然在这两层都诱导等价。

---

**复合与恒等态射.** 取 $n=2$。左图把第一份 $[1]$ 的终点与第二份 $[1]$ 的起点认作同一对象。对左图应用反变函子 $\operatorname{Map}_{\mathsf{Cat}}(-,\mathcal C)$，就把推出变为右图中的拉回。

![左图把两份二点全序集沿公共顶点粘成三点全序集。右图把三角形生象表示为两份态射生象沿公共端点的拉回。](#fig-segal)
*左图的 $1$ 和 $0$ 分别选取第一条边的终点和第二条边的起点。沿 $j_{ij}$ 限制到顶点 $i,j$ 所张的边，就得到右图的 $r_{ij}$。*

右图中，拉回的一点由两个态射 $f,g$ 和 $X_0$ 中的一条路径 $\gamma\colon t(f)\simeq s(g)$ 给出。若 $f$ 的终点就是 $g$ 的起点，便可取常值路径。由于右图是拉回方块，限制映射 $(r_{01},r_{12})$ 是等价。它在 $(f,g,\gamma)$ 处的纤维就是所有补法构成的生象，因而可缩。先取这个等价的逆补出三角形，再取长边，就得到复合
$$
X_1\times_{t,X_0,s}X_1
\xrightarrow[\sim]{(r_{01},r_{12})^{-1}} X_2
\xrightarrow{r_{02}}X_1.
$$
唯一函子 $[1]\to[0]$ 则诱导 $X_0\to X_1$，把每个对象送到它的恒等态射。

---

**结合律.** 同样，可以把 $x_0\xrightarrow f x_1\xrightarrow g x_2\xrightarrow h x_3$ 补成函子 $[3]\to\mathcal C$。记顶点 $i,j$ 之间的边为 $u_{ij}$。下图的两张面有同一条长边 $k=u_{03}$。

![顶点为 0、2、3 的三角形和顶点为 0、1、3 的三角形都以 k 为长边。](#fig-assoc)
*另两张面分别给出 $u_{02}\simeq g\circ f$ 和 $u_{13}\simeq h\circ g$。*

这样，无论先复合哪两个相邻的态射，所得的复合都同伦于 $k$，即
$$
h\circ(g\circ f)\simeq k\simeq(h\circ g)\circ f.
$$
沿单形范畴 $\mathbb{\Delta}$ 中的态射作限制，就得到单纯生象
$$
X_\bullet\colon\mathbb{\Delta}^{\mathrm{op}}\to\mathsf{An},
\quad [n]\longmapsto X_n.
$$
对每个 $n\ge 2$，$[n]$ 都是把 $n$ 份 $[1]$ 沿端点依次作推出得到的。和 $n=2$ 时一样，限制到相邻顶点之间的 $n$ 条边便给出等价，这就是 Segal 条件。

Rezk 完备条件则来自 $X_0\simeq\mathcal C^\simeq$。在这个群胚核中，从 $x$ 到 $y$ 的路径生象自然等价于 $\mathcal C$ 中从 $x$ 到 $y$ 的等价态射所成的生象。这样得到的完备 Segal 生象记录了任意有限串态射的复合及相容同伦。取它的几何实现得到 $|\mathcal C|$，取第零层得到 $\mathcal C^\simeq$。

### 为什么函子 $\mathcal C\to\mathrm h\mathcal C$ 未必保持拉回和推出？

**拉回.** 以投影 $\mathsf{An}\to\mathrm h\mathsf{An}$ 为例。把引言中的 $p\colon *\to S^1$ 沿自身拉回，可以先作拉回再取同伦类，也可以先取同伦类再作拉回。在 $\mathsf{An}$ 中，给出拉回的一点还要指定从 $p$ 到自身的路径。

![左图在生象范畴中得到环路空间，右图在同伦范畴中得到一点。](#fig-pull)
*左图的交换同伦在每一点给出相应的环路。右图只要求两个复合的同伦类相等。*

在 $\mathrm h\mathsf{An}$ 中，从任意 $T$ 到每一份 $*$ 都恰有一个态射。它们与 $[p]$ 的复合相等，所以以 $T$ 为顶点的锥恰有一个，右图的拉回就是 $*$。左图的拉回却有无穷多个分支，环绕数不同的环路分属不同的分支。

---

**推出.** 现在把 $S^1$ 同时映到两个单点。在 $\mathsf{An}$ 中作推出，相当于把圆柱 $S^1\times[0,1]$ 的两个边界圆各自缩成一点，得到球面。

![左图在生象范畴中得到球面，右图在同伦范畴中得到一点。](#fig-push)
*左图的 $N,S$ 分别选出球面的北极和南极。连接两个常值映射的同伦沿各条经线从北极走到南极。*

在 $\mathrm h\mathsf{An}$ 中，给出顶点为 $T$ 的余锥只需选两条 $*\to T$ 的态射，使它们与 $S^1\to *$ 的复合相等。由于 $S^1\to *$ 有截面，这恰好要求所选的两条态射相等。故右图的推出是 $*$。左图中得到的 $S^2$ 却不可缩，例如 $\widetilde H_2(S^2;\mathbb Z)\cong\mathbb Z$。

# category

A **category** describes a collection of objects, the morphisms between them, and how those morphisms compose. For example, we can take spaces as objects and continuous maps as morphisms, with the usual composition of maps.

For maps between spaces, we often want to keep track of homotopies as well. Consider the point $*$ and the circle $S^1$ in the category $\mathsf{An}$ of [[anima|animae]]. Points $p,q$ on the circle determine maps $p,q\colon *\to S^1$. A path $\alpha$ from $p$ to $q$ is a homotopy between these maps.

![A path α from p to q on the circle gives a homotopy between the two maps from a point to the circle.](#fig-path)
*In $\mathsf{An}$, the maps $p,q$ are $1$-morphisms and the path $\alpha$ is a $2$-morphism between them. A homotopy between two such paths relative to their endpoints is a $3$-morphism.*

Following $\alpha$ and then retracing it gives a loop that contracts to $p$ with both endpoints fixed. Traversing the paths in the opposite order gives a loop that contracts to $q$ in the same way. Thus the reverse path is an inverse to $\alpha$ up to homotopy.

The map $p$ itself has no homotopy inverse. The composite from the circle to the point and back along $p$ is constant. It sends a loop of winding number $1$ to a constant loop of winding number $0$, so the composite cannot be homotopic to the identity.

Here $1$-morphisms need not be invertible, whereas homotopies and all higher homotopies are invertible up to homotopy. The $1$ in $(\infty,1)$ marks the highest dimension in which morphisms need not be invertible.

## Definition

Here **category** and **$\infty$-category** both mean **$(\infty,1)$-category**, a [[higher-category|higher category]] in which all morphisms of dimension $2$ and above are invertible up to homotopy.

A category $\mathcal C$ has a class of objects. For each pair $X,Y$, the morphisms from $X$ to $Y$ form the **mapping anima**
$$
M(X,Y)=\operatorname{Map}_{\mathcal C}(X,Y).
$$
Its points are $1$-morphisms. Its paths are $2$-morphisms, that is, homotopies between $1$-morphisms. Homotopies between paths relative to their endpoints are $3$-morphisms, and so on.

Each object $X$ has an identity morphism $\operatorname{id}_X$. Composition is given by maps
$$
\begin{aligned}
M(Y,Z)\times M(X,Y)&\longrightarrow M(X,Z),\\
(g,f)&\longmapsto g\circ f.
\end{aligned}
$$
For composable morphisms $f\colon X\to Y$, $g\colon Y\to Z$ and $h\colon Z\to W$, the unit and associativity laws give the homotopies
$$
\begin{aligned}
f\circ\operatorname{id}_X&\simeq f\simeq\operatorname{id}_Y\circ f,\\
h\circ(g\circ f)&\simeq(h\circ g)\circ f.
\end{aligned}
$$
Adding a fourth morphism $k\colon W\to T$ gives five ways to parenthesize the composite. Writing $gf$ for $g\circ f$, we can follow either of two paths around the pentagon from $k(h(gf))$ to $((kh)g)f$.

![Starting from k(h(gf)), two changes of parentheses on the left and three on the right lead to ((kh)g)f.](#fig-pentagon)
*Each edge comes from associativity. The two paths are related by a specified homotopy relative to their endpoints.*

Longer strings of morphisms require higher homotopies between these homotopies. Composites of arbitrary finite strings and all their coherent homotopies are part of the structure of a category. For small categories, [[complete-segal-anima|complete Segal animae]] give a precise description of these data.

A morphism $f\colon X\to Y$ is an **equivalence** if it admits a homotopy inverse, that is, a morphism $u\colon Y\to X$ such that
$$
u\circ f\simeq\operatorname{id}_X,\qquad
f\circ u\simeq\operatorname{id}_Y.
$$

## Examples

**Animae.** In the category $\mathsf{An}$ of animae, the mapping anima from a point to $X$ is $X$ itself. Return to the circle and fix both endpoints of the path at $p=1\in S^1$. Each loop based at $p$ gives a homotopy from $p$ to itself. Loops with the same winding number are homotopic relative to their endpoints. In fact,
$$
\Omega_p\operatorname{Map}_{\mathsf{An}}(*,S^1)
\simeq\Omega_p S^1\simeq\mathbb Z.
$$
Here $\mathbb Z$ is a static anima. Lift each loop along the universal cover $t\mapsto e^{2\pi it}$, starting the lift at $0$. Its endpoint $n\in\mathbb Z$ is the winding number of the loop. Linear interpolation between the lift and the path $t\mapsto nt$ keeps both endpoints fixed. Projecting back to the circle contracts the entire component of winding number $n$ to a single loop.

**Ordinary categories.** When all the mapping animae are [[static-anima|static]], we obtain an [[ordinary-category|ordinary category]]. Two morphisms are homotopic precisely when they are equal. When they are equal, the anima of choices of homotopy is contractible, and the same holds for the higher coherences. The unit and associativity laws thus become equations.

For example, a poset $P$ has a unique morphism from $x$ to $y$ if $x\le y$, and none otherwise. Reflexivity gives identities and transitivity gives composition. In the category of commutative rings there may be many homomorphisms between two rings, but they still form a set.

**Derived categories.** Let $R$ be a ring and let $K,L$ be complexes of $R$-modules. In the [[derived-category|derived category]] $\mathcal D(R)$, we use cohomological grading and take the zero map as the basepoint of the mapping anima. Suspension is the shift $[1]$, so for $i\ge 0$ we have
$$
\begin{aligned}
\pi_i\operatorname{Map}_{\mathcal D(R)}(K,L)
&\cong\pi_0\operatorname{Map}_{\mathcal D(R)}(K[i],L)\\
&\cong\operatorname{Ext}^{-i}_R(K,L).
\end{aligned}
$$
For example, $R=K=\mathbb Z$ and $L=\mathbb Z[1]$ give $\pi_1\operatorname{Map}_{\mathcal D(\mathbb Z)}(K,L)\cong\mathbb Z$. Thus there are infinitely many homotopy classes of homotopies from the zero map to itself.

## Properties

**Commutative triangles.** Given the short edges $f\colon X\to Y$ and $g\colon Y\to Z$, what must we specify besides the long edge $h\colon X\to Z$ to obtain a commutative triangle?

![The short edges are f and g, the long edge is h, and the interior records a homotopy from h to the composite.](#fig-1)
*In $\operatorname{Map}_{\mathcal C}(X,Z)$, the homotopy $\sigma$ is a path from $h$ to $g\circ f$.*

Fix $f,g$ and the identification of the target of $f$ with the source of $g$ at $Y$. The path $\sigma$ now ends at $g\circ f$, but its starting point $h$ may vary. Shortening the path from its starting point contracts the anima of pairs $(h,\sigma)$ to the constant path at $g\circ f$.

If we also fix $h$, both endpoints of the path are fixed, and the anima of choices of $\sigma$ need not be contractible. For example, take $f=\operatorname{id}_*$ and $g=h=p\colon *\to S^1$ in $\mathsf{An}$. Then $\sigma$ is a loop based at $p$ and can have any winding number.

**The homotopy category.** Keep the objects of $\mathcal C$ and replace each mapping anima by its set of path components. This gives an ordinary category $\mathrm h\mathcal C$ with
$$
\operatorname{Hom}_{\mathrm h\mathcal C}(X,Y)=\pi_0 M(X,Y).
$$

![The top row composes morphisms. Passing to components on both sides gives composition of homotopy classes below.](#fig-2)
*Since $\pi_0$ preserves finite products, composition in the top row induces composition in the bottom row.*

The associativity homotopy ensures that both ways of parenthesizing a composite of three morphisms give the same homotopy class. A morphism $f$ is an equivalence if and only if $[f]$ is invertible in $\mathrm h\mathcal C$, since any representative of the inverse class is a two-sided homotopy inverse of $f$.

**Why the chosen homotopy matters.** The homotopy category tells us whether two morphisms are homotopic but forgets which homotopy we chose. In the derived category example, consider the square on the left. All four edges are zero maps, so both composites are zero. Choosing a homotopy $\sigma$ between them makes the square commute.

![The left square has four zero maps and a homotopy σ between their composites. The dashed map on the right is the induced map on cofibers.](#fig-cone)
*The square on the left, including the choice of $\sigma$, determines the dashed map $\varphi_\sigma$.*

Taking the [[cofiber|cofibers]] of the two horizontal maps in the left square gives the two objects in the rightmost column. The top object is the pushout $\Sigma\mathbb Z=0\amalg_{\mathbb Z}0$, and the bottom object is $\mathbb Z[1]$. A map from this pushout to $\mathbb Z[1]$ consists of two maps out of $0$ and a homotopy between their restrictions to $\mathbb Z$. Both maps are necessarily zero.

Once we identify the bottom cofiber with $\mathbb Z[1]$, the lower right horizontal map is the identity. The homotopy is therefore precisely the one specified by $\sigma$ in the square. The induced map $\varphi_\sigma$ corresponds to the loop $\sigma$ under the equivalence
$$
\operatorname{Map}(\Sigma\mathbb Z,\mathbb Z[1])
\simeq\Omega_0\operatorname{Map}(\mathbb Z,\mathbb Z[1]).
$$
If $\sigma$ is the constant loop, then $\varphi_\sigma$ is the zero map. If $\sigma$ is the loop corresponding to $\operatorname{id}_{\mathbb Z[1]}$, then $\varphi_\sigma$ is the identity. Yet projecting the square on the left to $\mathrm h\mathcal D(\mathbb Z)$ gives the same commutative diagram in both cases.

**Universal property of the homotopy category.** For any ordinary category $\mathcal A$, a functor $\mathcal C\to\mathcal A$ sends homotopic morphisms to equal morphisms and thus factors through $\mathrm h\mathcal C$. Precomposition with the projection $\mathcal C\to\mathrm h\mathcal C$ gives an equivalence
$$
\operatorname{Fun}(\mathrm h\mathcal C,\mathcal A)\simeq\operatorname{Fun}(\mathcal C,\mathcal A).
$$

Let $\mathsf{Cat}$ denote the large category of small categories and functors, and let $\mathsf{Cat}_{\mathsf{Set}}$ be its full subcategory of small ordinary categories. Taking cores of the functor categories above gives the adjunction
$$
\mathrm h\colon\mathsf{Cat}\rightleftarrows
\mathsf{Cat}_{\mathsf{Set}}\colon\iota_{\mathsf{Set}},
\qquad \mathrm h\dashv\iota_{\mathsf{Set}}.
$$
Here $\iota_{\mathsf{Set}}$ denotes the inclusion. The mapping anima between two ordinary categories still records natural isomorphisms between functors.

**Equivalences of categories.** A functor $F\colon\mathcal C\to\mathcal D$ is an equivalence if and only if it is fully faithful and essentially surjective. Full faithfulness means that for every pair $X,Y$ the induced map
$$
\operatorname{Map}_{\mathcal C}(X,Y)\longrightarrow
\operatorname{Map}_{\mathcal D}(FX,FY)
$$
is an equivalence. Essential surjectivity means that every object of $\mathcal D$ is equivalent to some $FX$. In a functor category a [[natural-transformation|natural transformation]] is an equivalence if and only if every component is an equivalence.

## Connections

**Core and geometric realization.** A category in which every $1$-morphism is invertible is itself an anima. Viewing small animae as small categories gives an inclusion $\iota\colon\mathsf{An}\hookrightarrow\mathsf{Cat}$ with adjoints on both sides,
$$
|{-}|\dashv\iota\dashv(-)^\simeq.
$$
The right adjoint takes the [[core|core]], retaining all objects and only the equivalences between them. The left adjoint formally inverts all morphisms to give the [[geometric-realization-simplicial|geometric realization]], also called groupoid completion. Write $[1]$ for the category with objects $0,1$ and just one nonidentity morphism $0\to 1$. Its core consists of two discrete points. Its realization joins them by a path and is contractible.

**Diagrams.** For a diagram $D\colon I\to\mathcal C$, a cone with vertex $T$ is a natural transformation from the constant diagram $\Delta T$ to $D$. If the category of cones has a terminal object, its vertex is a [[limit|limit]] of $D$.

**Target categories in geometry.** The functors of points of classical schemes take values in sets. In motivic homotopy theory we consider presheaves of animae $F\colon\mathsf{Sm}_S^{\mathrm{op}}\to\mathsf{An}$. Those satisfying Nisnevich descent and $\mathbb A^1$-invariance form the category $\mathsf H(S)$ of [[motivic-space|motivic spaces]].

## Supplements

### How do the properties of $\mathsf{Cat}$ give objects, morphisms and composition without a choice of model?

**Basic properties.** We take as given the large category $\mathsf{Cat}$ of small categories and functors, together with some of its properties. We also write $\mathsf{Cat}_{\mathsf{An}}$ for this category.

Small animae and small ordinary categories are objects of $\mathsf{Cat}$. It has small limits, small colimits and functor categories. For small categories $\mathcal A,\mathcal B,\mathcal C$ there are natural equivalences
$$
\begin{aligned}
\operatorname{Map}_{\mathsf{Cat}}(\mathcal A,\mathcal C)
&\simeq\operatorname{Fun}(\mathcal A,\mathcal C)^\simeq,\\
\operatorname{Fun}(\mathcal B,\operatorname{Fun}(\mathcal A,\mathcal C))
&\simeq\operatorname{Fun}(\mathcal B\times\mathcal A,\mathcal C).
\end{aligned}
$$
Set $\mathcal B=[1]$ in the second formula. A natural transformation from $F$ to $G$ corresponds to a functor $[1]\times\mathcal A\to\mathcal C$ with endpoints $F,G$. Such a transformation need not be invertible. In the first formula the right side takes the core, so paths from $F$ to $G$ on the left correspond only to natural equivalences.

We also use the categories $[n]$ associated to the finite orders $\{0<\cdots<n\}$. The category $[0]$ is terminal in $\mathsf{Cat}$. For $n\ge 1$, joining $n$ copies of $[1]$ end to end by successive pushouts over $[0]$ gives $[n]$.

---

**Objects and morphisms.** We now apply these facts to a category $\mathcal C$. Put
$$
X_n=\operatorname{Map}_{\mathsf{Cat}}([n],\mathcal C).
$$
A functor $[0]\to\mathcal C$ selects an object and a functor $[1]\to\mathcal C$ selects a morphism. Thus $X_0\simeq\mathcal C^\simeq$, while $X_1$ is the core of the arrow category $\operatorname{Fun}([1],\mathcal C)$. Restriction to the two endpoints of $[1]$ gives the source and target maps $s,t\colon X_1\to X_0$.

![The mapping anima is the fiber of endpoint evaluation from X₁ to the square of X₀ over the pair x and y.](#fig-map)
*This pullback in animae fixes the source $x$ and the target $y$.*

This also explains why $X_0$ and $X_1$ detect equivalences of categories. A functor inducing equivalences on both levels is essentially surjective and induces equivalences on all the fibers in the diagram, so it is fully faithful. Conversely, an equivalence of categories induces equivalences on both levels.

---

**Composition and identities.** Take $n=2$. The square on the left identifies the final object of the first copy of $[1]$ with the initial object of the second. Applying the contravariant functor $\operatorname{Map}_{\mathsf{Cat}}(-,\mathcal C)$ turns this pushout into the pullback on the right.

![The pushout of two copies of the two-element order over their shared vertex is the three-element order. Mapping into C gives the pullback of the two short edges over their shared vertex.](#fig-segal)
*The maps labeled $1$ and $0$ select the end of the first edge and the start of the second. Restriction along $j_{ij}$ gives the map $r_{ij}$ to the edge on vertices $i,j$.*

A point of the pullback consists of two morphisms $f,g$ and a path $\gamma\colon t(f)\simeq s(g)$ in $X_0$. If the target of $f$ is the source of $g$, we may take the constant path. Since the right square is a pullback, the restriction map $(r_{01},r_{12})$ is an equivalence. Its fiber over $(f,g,\gamma)$ is the anima of ways to complete the triangle and is therefore contractible. Taking an inverse to this equivalence and then restricting to the long edge gives composition
$$
X_1\times_{t,X_0,s}X_1
\xrightarrow[\sim]{(r_{01},r_{12})^{-1}} X_2
\xrightarrow{r_{02}}X_1.
$$
The unique functor $[1]\to[0]$ induces the map $X_0\to X_1$ assigning the identity to each object.

---

**Associativity.** Similarly, the string $x_0\xrightarrow f x_1\xrightarrow g x_2\xrightarrow h x_3$ extends to a functor $[3]\to\mathcal C$. Write $u_{ij}$ for the edge from vertex $i$ to vertex $j$. The two faces below share the long edge $k=u_{03}$.

![The triangles on vertices 0, 2, 3 and 0, 1, 3 have the same long edge k.](#fig-assoc)
*The other two faces supply the homotopies $u_{02}\simeq g\circ f$ and $u_{13}\simeq h\circ g$.*

Both parenthesizations are therefore homotopic to $k$,
$$
h\circ(g\circ f)\simeq k\simeq(h\circ g)\circ f.
$$
Restriction along morphisms in the simplex category $\mathbb{\Delta}$ gives the simplicial anima
$$
X_\bullet\colon\mathbb{\Delta}^{\mathrm{op}}\to\mathsf{An},
\quad [n]\longmapsto X_n.
$$
For each $n\ge 2$, the category $[n]$ is the iterated pushout of $n$ copies of $[1]$ along their endpoints. As for $n=2$, restriction to the $n$ edges joining consecutive vertices is therefore an equivalence. This is the Segal condition.

Rezk completeness follows from $X_0\simeq\mathcal C^\simeq$. The anima of paths from $x$ to $y$ in this core is naturally equivalent to the anima of equivalences from $x$ to $y$ in $\mathcal C$. The resulting complete Segal anima records the composites of all finite strings of morphisms and their coherent homotopies. Its geometric realization is $|\mathcal C|$, and its degree zero is $\mathcal C^\simeq$.

### Why can the functor $\mathcal C\to\mathrm h\mathcal C$ fail to preserve pullbacks and pushouts?

**Pullbacks.** Consider the projection $\mathsf{An}\to\mathrm h\mathsf{An}$ and recall the map $p\colon *\to S^1$ from the introduction. We can pull $p$ back along itself either before or after passing to homotopy classes. In $\mathsf{An}$, a point of the pullback includes a choice of path from $p$ to itself.

![The pullback in animae is the loop space on the left. In the homotopy category it is a point on the right.](#fig-pull)
*On the left the chosen homotopy evaluates to the corresponding loop at each point. The right square only requires equality of homotopy classes.*

In $\mathrm h\mathsf{An}$, each of the two maps from $T$ to a copy of $*$ is unique. Their composites with $[p]$ agree, so for every $T$ there is exactly one cone with vertex $T$. The pullback on the right is $*$, whereas the one on the left has infinitely many components indexed by winding number.

---

**Pushouts.** Now map $S^1$ to two copies of $*$. In $\mathsf{An}$ the pushout collapses each boundary circle of the cylinder $S^1\times[0,1]$ to its own point, giving a sphere.

![The pushout in animae is the sphere on the left. In the homotopy category it is a point on the right.](#fig-push)
*The maps $N,S$ pick out the north and south poles. The homotopy between the constant maps follows the meridians from north to south.*

In $\mathrm h\mathsf{An}$ a cocone with vertex $T$ consists of two maps $*\to T$ that agree after precomposition with $S^1\to *$. Since $S^1\to *$ has a section, this says exactly that the two maps agree. Hence the pushout on the right is $*$. The sphere on the left is not contractible, since $\widetilde H_2(S^2;\mathbb Z)\cong\mathbb Z$.

# 图源 / Figure sources

```tikz fig-pentagon
\begin{tikzpicture}[>=stealth]
\node (a) at (0,2.3) {$k(h(gf))$};
\node (b) at (-1.7,0) {$(kh)(gf)$};
\node (c) at (1.7,.84) {$k((hg)f)$};
\node (d) at (1.7,-.84) {$(k(hg))f$};
\node (e) at (0,-2.3) {$((kh)g)f$};
\draw[->,thick,teal!65!black] (a) -- (b);
\draw[->,thick,teal!65!black] (b) -- (e);
\draw[->,thick,red!65!black] (a) -- (c);
\draw[->,thick,red!65!black] (c) -- (d);
\draw[->,thick,red!65!black] (d) -- (e);
\node at (0,0) {$\simeq$};
\end{tikzpicture}
```

```tikz fig-1 zh
\begin{tikzpicture}[scale=1.0]
  \fill[teal!8] (0.28,0.14) -- (2.3,1.92) -- (4.32,0.14) -- cycle;
  \node (X) at (0,0) {$X$};
  \node (Y) at (2.3,2.15) {$Y$};
  \node (Z) at (4.6,0) {$Z$};
  \draw[->, thick, teal!65!black] (X) -- node[above left] {$f$} (Y);
  \draw[->, thick, teal!65!black] (Y) -- node[above right] {$g$} (Z);
  \draw[->, thick, red!62!black] (X) -- node[below] {$h$} (Z);
  \node[text=teal!65!black, font=\small] at (2.3,0.82) {$\sigma \colon h \simeq g \circ f$};
  \node[text=black!65, font=\footnotesize] at (2.3,0.40) {$\text{指定的同伦}$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[scale=1.0]
  \fill[teal!8] (0.28,0.14) -- (2.3,1.92) -- (4.32,0.14) -- cycle;
  \node (X) at (0,0) {$X$};
  \node (Y) at (2.3,2.15) {$Y$};
  \node (Z) at (4.6,0) {$Z$};
  \draw[->, thick, teal!65!black] (X) -- node[above left] {$f$} (Y);
  \draw[->, thick, teal!65!black] (Y) -- node[above right] {$g$} (Z);
  \draw[->, thick, red!62!black] (X) -- node[below] {$h$} (Z);
  \node[text=teal!65!black, font=\small] at (2.3,0.82) {$\sigma \colon h \simeq g \circ f$};
  \node[text=black!65, font=\footnotesize] at (2.3,0.40) {$\text{chosen homotopy}$};
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzcd}[row sep=2.6em,column sep=3.2em]
M(Y,Z)\times M(X,Y)\arrow[r,"\circ"]\arrow[d,"\pi_0\times\pi_0"'] & M(X,Z)\arrow[d,"\pi_0"]\\
\pi_0M(Y,Z)\times\pi_0M(X,Y)\arrow[r,"\circ"']&\pi_0M(X,Z)
\end{tikzcd}
```

```tikz fig-path
\begin{tikzcd}[column sep=6em]
*\arrow[r,bend left=40,"p"]\arrow[r,bend right=40,"q"']\arrow[r,phantom,"\Downarrow" description]\arrow[r,phantom,pos=.62,"\alpha" description] & S^1
\end{tikzcd}
```

```tikz fig-cone
\begin{tikzcd}[column sep=2.4em,row sep=2.5em]
\mathbb Z\arrow[r,"0"]\arrow[d,"0"']\arrow[dr,phantom,"\sigma" description]&0\arrow[r]\arrow[d,"0"']&\Sigma\mathbb Z\arrow[d,dashed,teal!65!black,"\varphi_\sigma"]\\
0\arrow[r,"0"']&\mathbb Z[1]\arrow[r,"\operatorname{id}"']&\mathbb Z[1]
\end{tikzcd}
```

```tikz fig-map
\begin{tikzcd}[column sep=3em,row sep=2.5em]
\operatorname{Map}_{\mathcal C}(x,y) \arrow[r] \arrow[d] \arrow[dr,phantom,"\lrcorner",very near start]& X_1\arrow[d,"{(s,t)}"]\\
*\arrow[r,"{(x,y)}"']&X_0\times X_0
\end{tikzcd}
```

```tikz fig-segal
\begin{tikzcd}[column sep=2em,row sep=2.6em]
{[0]}\arrow[r,"1"]\arrow[d,"0"'] & {[1]_{01}}\arrow[d,"j_{01}"]&\quad & X_2\arrow[r,"r_{01}"]\arrow[d,"r_{12}"']\arrow[dr,phantom,"\lrcorner",very near start]&X_1\arrow[d,"t"]\\
{[1]_{12}}\arrow[r,"j_{12}"']&{[2]}\arrow[ul,phantom,"\ulcorner",very near start]&&X_1\arrow[r,"s"']&X_0
\end{tikzcd}
```

```tikz fig-assoc
\begin{tikzcd}[column sep=1.8em,row sep=2.6em]
& x_2\arrow[dr,"h"] &&&x_1\arrow[dr,"u_{13}"]&\\
x_0\arrow[ur,"u_{02}"]\arrow[rr,"k"']&&x_3&x_0\arrow[ur,"f"]\arrow[rr,"k"']&&x_3
\end{tikzcd}
```

```tikz fig-pull
\begin{tikzcd}[column sep=2.1em,row sep=2.4em]
\Omega_p S^1\arrow[r]\arrow[d]\arrow[dr,phantom,"\lrcorner",very near start]& *\arrow[d,"p"]&\quad & *\arrow[r,"\operatorname{id}"]\arrow[d,"\operatorname{id}"']\arrow[dr,phantom,"\lrcorner",very near start]&*\arrow[d,"{[p]}"]\\
*\arrow[r,"p"']&S^1&&*\arrow[r,"{[p]}"']&S^1
\end{tikzcd}
```

```tikz fig-push
\begin{tikzcd}[column sep=2.1em,row sep=2.4em]
S^1\arrow[r]\arrow[d]&*\arrow[d,"N"]&\quad&S^1\arrow[r]\arrow[d]&*\arrow[d,"\operatorname{id}"]\\
*\arrow[r,"S"']&S^2\arrow[ul,phantom,"\ulcorner",very near start]&&*\arrow[r,"\operatorname{id}"']&*\arrow[ul,phantom,"\ulcorner",very near start]
\end{tikzcd}
```
