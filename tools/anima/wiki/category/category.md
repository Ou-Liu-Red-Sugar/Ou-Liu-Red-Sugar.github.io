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
  { page = 32, locator = "§2.3, Facts 2.3.1–2.3.11" },
]

[[references]]
author = "Animarium"
title = "Stable Homotopy Theory and Higher Algebra"
url = "https://animarium.org/stable-homotopy-higher-algebra/section/introduction-to-infinity-categories/composition-commutative-diagrams-and-animae/index.html"
lang = "en"
locators = [{locator = "§1.4, Axiom D.1, Propositions 1.4.1 and 1.4.5"}]

[[references]]
author = "香蕉空间"
title = "∞-范畴"
url = "https://github.com/banana-space/banana/blob/0865b90cca6ff5e839e3c1cedcbf8f3137e90309/content/wiki/%E2%88%9E-%E8%8C%83%E7%95%B4/index.md"
lang = "zh"
locators = [{locator = "想法"}]
+++

# 范畴

圆周上的两点 $p,q$ 给出两个映射 $p,q\colon *\to S^1$。让点从 $p$ 移到 $q$，走过的路径就是这两个映射之间的同伦。

![两条从单点到圆周的箭头 p 和 q 之间，α 表示连接两点的路径。](#fig-path)
*把 $p,q$ 看成 $1$-态射，路径 $\alpha$ 就是 $2$-态射。两条这样的路径之间保持端点不动的同伦又给出 $3$-态射。*

沿原路返回就得到 $\alpha$ 的逆同伦。可是 $p$ 自己没有逆。从圆周映到一点再沿 $p$ 回到圆周，得到的是常值映射。它把绕圆周一圈的环路变成常值环路，改变了环绕数，所以不同伦于恒等映射。

从哪一维起要求态射可逆，决定了我们说的是哪一类[[higher-category|高阶范畴]]。

## 定义

这里把 **$(\infty,1)$-范畴**简称为**范畴**。范畴 $\mathcal C$ 有一类对象。每对对象 $X,Y$ 确定一个映射生象 $\operatorname{Map}_{\mathcal C}(X,Y)$。它的点是从 $X$ 到 $Y$ 的态射，路径是态射之间的同伦，路径之间的同伦及更高同伦也都保留在其中。$1$-态射未必可逆。从 $2$-态射起，各维态射都在同伦意义下可逆。

每个对象 $X$ 有恒等态射 $\operatorname{id}_X$。首尾相接的态射可以复合。记 $M(X,Y)=\operatorname{Map}_{\mathcal C}(X,Y)$，复合给出映射
$$
\begin{aligned}
M(Y,Z)\times M(X,Y)&\longrightarrow M(X,Z),\\
(g,f)&\longmapsto g\circ f.
\end{aligned}
$$
设 $f\colon X\to Y$、$g\colon Y\to Z$ 和 $h\colon Z\to W$ 是首尾相接的态射。复合满足同伦相容的单位律与结合律，
$$
\begin{aligned}
f\circ\operatorname{id}_X&\simeq f\simeq\operatorname{id}_Y\circ f,\\
h\circ(g\circ f)&\simeq(h\circ g)\circ f.
\end{aligned}
$$
任意长的有限串态射的复合，以及这些同伦之间的所有高阶相容关系，都是范畴结构的一部分。

## 例子

**生象.** 在[[anima|生象]]范畴 $\mathsf{An}$ 中，从一点到 $X$ 的映射生象就是 $X$。回到引言，取 $p=1\in S^1$。每条以 $p$ 为基点的环路都给出态射 $p$ 到自身的同伦。在环绕数相同的环路之间，还可以作保持端点不动的同伦。事实上，
$$
\Omega_p\operatorname{Map}_{\mathsf{An}}(*,S^1)
\simeq\Omega_p S^1\simeq\mathbb Z.
$$
这里 $\mathbb Z$ 看成静止生象。沿万有覆叠 $t\mapsto e^{2\pi it}$ 从 $0$ 出发提升环路，终点就是环绕数。固定终点后，直线插值把所有提升收缩到同一条直线路径。

**经典范畴.** 若映射生象都[[static-anima|静止]]，就得到[[ordinary-category|经典范畴]]。此时两条态射之间有同伦恰好表示它们相等。等式成立时，相容同伦的选择可缩，单位律与结合律也就写成等式。

例如，偏序集 $P$ 中从 $x$ 到 $y$ 有态射当且仅当 $x\le y$，一旦存在便唯一。自反性给出恒等态射，传递性给出复合。在交换环范畴中，两个环之间可以有多个不同的同态，它们仍然组成集合。

**导出范畴.** 设 $K,L$ 是 $R$-模的复形。在[[derived-category|导出范畴]] $\mathcal D(R)$ 中，以零映射为基点，并采用上同调分次。由于纬悬是平移 $[1]$，对 $i\ge 0$ 有
$$
\begin{aligned}
\pi_i\operatorname{Map}_{\mathcal D(R)}(K,L)
&\cong\pi_0\operatorname{Map}_{\mathcal D(R)}(K[i],L)\\
&\cong\operatorname{Ext}^{-i}_R(K,L).
\end{aligned}
$$
例如取 $R=K=\mathbb Z$，$L=\mathbb Z[1]$，就有 $\pi_1\operatorname{Map}_{\mathcal D(\mathbb Z)}(K,L)\cong\mathbb Z$。零映射到自身的同伦可以分属不同的同伦类。

## 性质

**交换三角形.** 给定 $f\colon X\to Y$ 和 $g\colon Y\to Z$，要补出下图的长边 $h$ 和三角形内部的同伦 $\sigma$。

![短边为 f 和 g，长边为 h，内部标明 h 与复合之间的同伦。](#fig-1)
*在 $\operatorname{Map}_{\mathcal C}(X,Z)$ 中，$\sigma$ 是从 $h$ 到 $g\circ f$ 的路径。*

只固定 $f,g$ 时，$h$ 也随路径的起点一起变化。把路径从起点一端逐渐缩短，最后只剩下 $g\circ f$ 处的常值路径。因此 $(h,\sigma)$ 的所有选择组成可缩生象。如果事先连 $h$ 也固定了，路径的两端就都固定了，选择 $\sigma$ 的生象未必可缩。

**同伦范畴.** 保留 $\mathcal C$ 的对象，把每个映射生象换成它的路径分支集，便得到经典范畴 $\mathrm h\mathcal C$。
$$
\operatorname{Hom}_{\mathrm h\mathcal C}(X,Y)=\pi_0 M(X,Y).
$$

![上排是态射的复合，下排是同伦类的复合，两侧取路径分支。](#fig-2)
*取 $\pi_0$ 保持有限积，故上面的复合诱导下面的复合。*

由结合律给出的同伦可知，无论怎样给三条态射的复合加括号，所得的态射都属于同一个同伦类。态射 $f$ 是等价当且仅当 $[f]$ 在 $\mathrm h\mathcal C$ 中可逆，因为逆态射类的任一代表都是 $f$ 的双侧同伦逆。

对任意经典范畴 $\mathcal A$，函子 $\mathcal C\to\mathcal A$ 把同伦的态射送到相等的态射，因而经由 $\mathrm h\mathcal C$ 分解。更准确地说，记小范畴和函子组成的大范畴为 $\mathsf{Cat}$，经典小范畴组成的满子范畴为 $\mathsf{Cat}_{\mathsf{Set}}$，则有伴随
$$
\mathrm h\colon\mathsf{Cat}\rightleftarrows
\mathsf{Cat}_{\mathsf{Set}}\colon\iota_{\mathsf{Set}},
\qquad \mathrm h\dashv\iota_{\mathsf{Set}}.
$$
这里 $\iota_{\mathsf{Set}}$ 是包含函子。两个经典小范畴之间的映射生象还记录函子之间的自然同构。

**指定同伦的作用.** 回到导出范畴的例子。下图的四条边都是零映射。指定两条复合之间的同伦 $\sigma$，就给出一个交换方块。

![上排是从整数模到零对象的映射，下排是从零对象到整数模的一次平移的映射。方块内部指定同伦 σ。](#fig-cone)
*上、下两条水平边的余纤维分别是 $\Sigma\mathbb Z$ 和 $\mathbb Z[1]$。*

取水平边的映射锥，也就是取[[cofiber|余纤维]]。由纬悬的泛性质，方块诱导的锥之间的态射恰好对应于环路 $\sigma$，
$$
\operatorname{Map}(\Sigma\mathbb Z,\mathbb Z[1])
\simeq\Omega_0\operatorname{Map}(\mathbb Z,\mathbb Z[1]).
$$
取常值环路，得到零态射。取对应于 $\operatorname{id}_{\mathbb Z[1]}$ 的环路，得到恒等态射。把这两个方块的四条边投到 $\mathrm h\mathcal D(\mathbb Z)$ 中，却只得到同一张交换图。

**函子等价.** 函子 $F\colon\mathcal C\to\mathcal D$ 是等价，当且仅当它全忠实且本质满。全忠实的意思是，任取对象 $X,Y$，$F$ 诱导的映射
$$
\operatorname{Map}_{\mathcal C}(X,Y)\longrightarrow
\operatorname{Map}_{\mathcal D}(FX,FY)
$$
都是等价。本质满的意思是，$\mathcal D$ 的每个对象都等价于某个 $FX$。在函子范畴中，[[natural-transformation|自然变换]]是等价当且仅当它的每个分量都是等价。

## 关联

**群胚核与几何实现.** 若每条 $1$-态射都可逆，范畴本身就是生象。把小生象看成小范畴，得到包含函子 $\iota\colon\mathsf{An}\hookrightarrow\mathsf{Cat}$。它有两侧伴随，
$$
|{-}|\dashv\iota\dashv(-)^\simeq.
$$
右伴随取[[core|群胚核]]，只保留等价。左伴随把所有态射都逆掉，给出范畴的[[geometric-realization-simplicial|几何实现]]，也称群胚化。只有一条非恒等箭头 $0\to 1$ 的范畴记作 $[1]$。它的群胚核有两个离散的点，几何实现中这两点由路径相连，整个生象可缩。

**图表.** 对图表 $D\colon I\to\mathcal C$，以 $T$ 为顶点的锥是从常值图表 $\Delta T$ 到 $D$ 的自然变换。锥范畴若有终对象，其顶点就是 $D$ 的[[limit|极限]]。

**几何中的取值范畴.** 经典概形的点函子取值于集合。在母题同伦论中，我们考虑生象值预层 $F\colon\mathsf{Sm}_S^{\mathrm{op}}\to\mathsf{An}$。其中满足 Nisnevich 下降与 $\mathbb A^1$-不变性的预层组成[[motivic-space|母题空间]]范畴 $\mathsf{H}(S)$。

## 补充

### 不选定模型，怎样从 $\mathsf{Cat}$ 的性质得到对象、态射和复合？

**先接受的事实.** 我们把小范畴和函子组成的大范畴 $\mathsf{Cat}$ 连同它的若干性质作为已知。这个范畴也记作 $\mathsf{Cat}_{\mathsf{An}}$。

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
函子 $[0]\to\mathcal C$ 选出对象，函子 $[1]\to\mathcal C$ 选出态射。因此 $X_0\simeq\mathcal C^\simeq$，而 $X_1$ 是箭头范畴 $\operatorname{Fun}([1],\mathcal C)$ 的群胚核。把态射限制到 $[1]$ 的两个端点，得到取起点、终点的映射 $s,t\colon X_1\to X_0$。

![映射生象是端点映射 (s,t) 在点对 (x,y) 处的纤维。](#fig-map)
*在生象范畴里作这个拉回，就把起点固定为 $x$，终点固定为 $y$。*

由此还能看出为什么只用 $X_0$ 与 $X_1$ 就能判别函子是否为等价。若函子在这两层都诱导等价，它在对象上本质满，又在图中的每个纤维上诱导等价，所以全忠实。反过来，范畴等价当然在这两层都诱导等价。

---

**复合与恒等态射.** 取 $n=2$。左图把第一条箭头的终点与第二条箭头的起点接起来。向 $\mathcal C$ 映出，就把左边的推出变为右边的拉回。

![两份二点全序集沿公共顶点作推出，得到三点全序集。向范畴 C 映出，三角形生象是两条短边沿公共顶点的拉回。](#fig-segal)
*左图的 $1$ 和 $0$ 分别选取第一条边的终点和第二条边的起点。沿 $j_{ij}$ 限制到顶点 $i,j$ 所张的边，就得到右图的 $r_{ij}$。*

右图拉回的一点由两条态射 $f,g$ 和 $X_0$ 中的一条路径 $\gamma\colon t(f)\simeq s(g)$ 给出。若 $f$ 的终点就是 $g$ 的起点，可以取常值路径。用限制等价的逆把 $(f,g,\gamma)$ 补成三角形，再取长边，便得到复合。
$$
X_1\times_{t,X_0,s}X_1
\xrightarrow[\sim]{(r_{01},r_{12})^{-1}} X_2
\xrightarrow{r_{02}}X_1.
$$
唯一函子 $[1]\to[0]$ 则诱导 $X_0\to X_1$，把每个对象送到它的恒等态射。

---

**结合律.** 同样，可以把 $x_0\xrightarrow f x_1\xrightarrow g x_2\xrightarrow h x_3$ 补成函子 $[3]\to\mathcal C$。记顶点 $i,j$ 之间的边为 $u_{ij}$。下图的两张面有同一条长边 $k=u_{03}$。

![顶点为 0、2、3 的三角形和顶点为 0、1、3 的三角形都以 k 为长边。](#fig-assoc)
*另两张面把 $u_{02}$ 与 $g\circ f$、$u_{13}$ 与 $h\circ g$ 分别联系起来。*

于是两种加括号的方式都同伦于 $k$，
$$
h\circ(g\circ f)\simeq k\simeq(h\circ g)\circ f.
$$
沿单形范畴 $\mathbb{\Delta}$ 中的态射作限制，就得到[[complete-segal-anima|完备 Segal 生象]]
$$
X_\bullet\colon\mathbb{\Delta}^{\mathrm{op}}\to\mathsf{An},
\quad [n]\longmapsto X_n.
$$
它记录了任意有限串态射的复合以及相容同伦。取它的几何实现得到 $|\mathcal C|$，取第零层得到 $\mathcal C^\simeq$。

### 为什么函子 $\mathcal C\to\mathrm h\mathcal C$ 未必保持拉回和推出？

**拉回.** 把引言中的 $p\colon *\to S^1$ 沿自身拉回。在 $\mathsf{An}$ 中，拉回的一点还包括一条从 $p$ 到自身的路径。

![左图在生象范畴中得到环路空间，右图在同伦范畴中得到一点。](#fig-pull)
*左图的交换同伦在每一点给出相应的环路。右图只要求两个复合的同伦类相等。*

在 $\mathrm h\mathsf{An}$ 中，从任意 $T$ 到两份 $*$ 的态射都唯一，沿 $[p]$ 复合后自然相等。于是以 $T$ 为顶点的锥恰有一个，右图的拉回就是 $*$。左图的拉回却有由环绕数标号的无穷多个分支。

---

**推出.** 现在把 $S^1$ 同时映到两个单点。在 $\mathsf{An}$ 中作推出，相当于把圆柱 $S^1\times[0,1]$ 的两个边界圆各自缩成一点，得到球面。

![左图在生象范畴中得到球面，右图在同伦范畴中得到一点。](#fig-push)
*左图的 $N,S$ 分别选出球面的北极和南极。连接两个常值映射的同伦沿各条经线从北极走到南极。*

在 $\mathrm h\mathsf{An}$ 中，给出顶点为 $T$ 的余锥只需选两条 $*\to T$ 的态射，使它们与 $S^1\to *$ 的复合相等。由于 $S^1\to *$ 有截面，这恰好要求所选的两条态射相等。故右图的推出是 $*$。

# category

Two points $p,q$ on the circle give two maps $p,q\colon *\to S^1$. A path from $p$ to $q$ is a homotopy between the maps.

![The two arrows p and q from a point to the circle are related by a path alpha.](#fig-path)
*Viewing $p,q$ as $1$-morphisms makes the path $\alpha$ a $2$-morphism. A homotopy between two such paths relative to their endpoints is a $3$-morphism.*

Traversing the path backwards gives an inverse homotopy to $\alpha$. The map $p$ itself has no inverse. Going from the circle to a point and back along $p$ gives a constant map. It takes a loop going once around the circle to a constant loop, changing its winding number. It cannot be homotopic to the identity.

One way to distinguish different kinds of [[higher-category|higher categories]] is to ask in which dimensions morphisms must be invertible.

## Definition

Here a **category** means an **$(\infty,1)$-category**. A category $\mathcal C$ has a class of objects. Each pair $X,Y$ has a mapping anima $\operatorname{Map}_{\mathcal C}(X,Y)$. Its points are morphisms from $X$ to $Y$, its paths are homotopies between morphisms, and it also records homotopies between paths and all higher homotopies. The $1$-morphisms need not be invertible. All morphisms of dimension $2$ and above are invertible up to homotopy.

Each object $X$ has an identity morphism $\operatorname{id}_X$. Writing $M(X,Y)=\operatorname{Map}_{\mathcal C}(X,Y)$, we have composition maps
$$
\begin{aligned}
M(Y,Z)\times M(X,Y)&\longrightarrow M(X,Z),\\
(g,f)&\longmapsto g\circ f.
\end{aligned}
$$
For composable morphisms $f\colon X\to Y$, $g\colon Y\to Z$ and $h\colon Z\to W$, the unit and associativity laws hold up to coherent homotopy,
$$
\begin{aligned}
f\circ\operatorname{id}_X&\simeq f\simeq\operatorname{id}_Y\circ f,\\
h\circ(g\circ f)&\simeq(h\circ g)\circ f.
\end{aligned}
$$
Composites of strings of any finite length and all higher coherences among these homotopies are part of the structure.

## Examples

**Animae.** In the category $\mathsf{An}$ of [[anima|animae]], the mapping anima from a point to $X$ is $X$ itself. Take $p=1\in S^1$ in the introduction. Each loop based at $p$ gives a homotopy from $p$ to itself. Loops with the same winding number are homotopic relative to their endpoints. In fact,
$$
\Omega_p\operatorname{Map}_{\mathsf{An}}(*,S^1)
\simeq\Omega_p S^1\simeq\mathbb Z.
$$
Here $\mathbb Z$ is a static anima. Lift a loop along the universal cover $t\mapsto e^{2\pi it}$ starting at $0$. The endpoint is the winding number. With this endpoint fixed, linear interpolation contracts the space of lifts to a single straight path.

**Ordinary categories.** When the mapping animae are [[static-anima|static]], we obtain an [[ordinary-category|ordinary category]]. Two morphisms are homotopic precisely when they are equal. Whenever the equality holds, the anima of choices of coherence is contractible. The unit and associativity laws become equations.

For example, a poset $P$ has a unique morphism from $x$ to $y$ if $x\le y$, and none otherwise. Reflexivity gives identities and transitivity gives composition. In the category of commutative rings there may be many homomorphisms between two rings, but they still form a set.

**Derived categories.** Let $K,L$ be complexes of $R$-modules. In the [[derived-category|derived category]] $\mathcal D(R)$ use the zero map as basepoint and cohomological grading. Suspension is the shift $[1]$, so for $i\ge 0$,
$$
\begin{aligned}
\pi_i\operatorname{Map}_{\mathcal D(R)}(K,L)
&\cong\pi_0\operatorname{Map}_{\mathcal D(R)}(K[i],L)\\
&\cong\operatorname{Ext}^{-i}_R(K,L).
\end{aligned}
$$
For example, $R=K=\mathbb Z$ and $L=\mathbb Z[1]$ give $\pi_1\operatorname{Map}_{\mathcal D(\mathbb Z)}(K,L)\cong\mathbb Z$. Homotopies from the zero map to itself can lie in different homotopy classes.

## Properties

**Commutative triangles.** Given $f\colon X\to Y$ and $g\colon Y\to Z$, we seek the long edge $h$ and the homotopy $\sigma$ inside the triangle.

![The short edges are f and g, the long edge is h, and the interior records a homotopy from h to the composite.](#fig-1)
*In $\operatorname{Map}_{\mathcal C}(X,Z)$, the homotopy $\sigma$ is a path from $h$ to $g\circ f$.*

If only $f,g$ are fixed, $h$ varies with the starting point of the path. Shortening the path from that end contracts the anima of pairs $(h,\sigma)$ to the constant path at $g\circ f$. If we also fix $h$, both endpoints are fixed, and the anima of choices of $\sigma$ need not be contractible.

**The homotopy category.** Keep the objects of $\mathcal C$ and replace each mapping anima by its set of path components. This gives an ordinary category $\mathrm h\mathcal C$ with
$$
\operatorname{Hom}_{\mathrm h\mathcal C}(X,Y)=\pi_0 M(X,Y).
$$

![The top row composes morphisms. Passing to components on both sides gives composition of homotopy classes below.](#fig-2)
*Since $\pi_0$ preserves finite products, composition in the top row induces composition in the bottom row.*

The associativity homotopy makes the two parenthesizations give the same class. A morphism $f$ is an equivalence if and only if $[f]$ is invertible in $\mathrm h\mathcal C$, since any representative of the inverse class is a two-sided homotopy inverse of $f$.

For an ordinary category $\mathcal A$, a functor $\mathcal C\to\mathcal A$ sends homotopic morphisms to equal morphisms and factors through $\mathrm h\mathcal C$. Let $\mathsf{Cat}$ be the large category of small categories and functors. Its full subcategory $\mathsf{Cat}_{\mathsf{Set}}$ of ordinary categories fits into an adjunction
$$
\mathrm h\colon\mathsf{Cat}\rightleftarrows
\mathsf{Cat}_{\mathsf{Set}}\colon\iota_{\mathsf{Set}},
\qquad \mathrm h\dashv\iota_{\mathsf{Set}}.
$$
Here $\iota_{\mathsf{Set}}$ denotes the inclusion. The mapping anima between two ordinary categories still records natural isomorphisms between functors.

**Why the chosen homotopy matters.** Return to the derived category example. All four edges of the square below are zero maps. A homotopy $\sigma$ between the two composites makes it a commutative square.

![The top row goes from the integers to zero, the bottom row from zero to the shifted integers. The interior specifies a homotopy sigma.](#fig-cone)
*The cofibers of the top and bottom maps are $\Sigma\mathbb Z$ and $\mathbb Z[1]$, respectively.*

Taking the cones of the horizontal maps amounts to taking their [[cofiber|cofibers]]. By the universal property of suspension, the induced map between the cones corresponds to the loop $\sigma$ under
$$
\operatorname{Map}(\Sigma\mathbb Z,\mathbb Z[1])
\simeq\Omega_0\operatorname{Map}(\mathbb Z,\mathbb Z[1]).
$$
The constant loop gives the zero map. Choosing the loop corresponding to $\operatorname{id}_{\mathbb Z[1]}$ gives the identity. Projecting the four edges to $\mathrm h\mathcal D(\mathbb Z)$ gives the same commutative diagram in both cases.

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
The right adjoint takes the [[core|core]], retaining only equivalences. The left adjoint inverts all morphisms to give the [[geometric-realization-simplicial|geometric realization]], also called groupoid completion. Write $[1]$ for the category with just one nonidentity arrow $0\to 1$. Its core consists of two discrete points. Its realization joins them by a path and is contractible.

**Diagrams.** For a diagram $D\colon I\to\mathcal C$, a cone with vertex $T$ is a natural transformation from the constant diagram $\Delta T$ to $D$. If the category of cones has a terminal object, its vertex is a [[limit|limit]] of $D$.

**Target categories in geometry.** The functors of points of classical schemes take values in sets. In motivic homotopy theory we consider presheaves of animae $F\colon\mathsf{Sm}_S^{\mathrm{op}}\to\mathsf{An}$. Those satisfying Nisnevich descent and $\mathbb A^1$-invariance form the category $\mathsf H(S)$ of [[motivic-space|motivic spaces]].

## Supplements

### How do the properties of $\mathsf{Cat}$ give objects, morphisms and composition without a choice of model?

**Starting facts.** We take the large category $\mathsf{Cat}$ of small categories and functors and some of its properties as given. Another notation for this category is $\mathsf{Cat}_{\mathsf{An}}$.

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
A functor $[0]\to\mathcal C$ selects an object and a functor $[1]\to\mathcal C$ selects a morphism. Thus $X_0\simeq\mathcal C^\simeq$, while $X_1$ is the core of the arrow category $\operatorname{Fun}([1],\mathcal C)$. Restriction to the two endpoints of $[1]$ gives the start and end maps $s,t\colon X_1\to X_0$.

![The mapping anima is the fiber of endpoint evaluation from X₁ to the square of X₀ over the pair x and y.](#fig-map)
*This pullback in animae fixes the starting object $x$ and the ending object $y$.*

This also explains why $X_0$ and $X_1$ detect equivalences of categories. A functor inducing equivalences on both levels is essentially surjective and induces equivalences on all the fibers in the diagram, so it is fully faithful. Conversely, an equivalence of categories induces equivalences on both levels.

---

**Composition and identities.** Take $n=2$. The left square joins the end of the first arrow to the start of the second. Mapping into $\mathcal C$ turns this pushout into the pullback on the right.

![The pushout of two copies of the two-element order over their shared vertex is the three-element order. Mapping into C gives the pullback of the two short edges over their shared vertex.](#fig-segal)
*The maps labeled $1$ and $0$ select the end of the first edge and the start of the second. Restriction along $j_{ij}$ gives the map $r_{ij}$ to the edge on vertices $i,j$.*

A point of this pullback consists of two morphisms $f,g$ and a path $\gamma\colon t(f)\simeq s(g)$ in $X_0$. If $f$ ends where $g$ starts, we may take the constant path. An inverse to the restriction equivalence extends $(f,g,\gamma)$ to a triangle. Its long edge is the composite.
$$
X_1\times_{t,X_0,s}X_1
\xrightarrow[\sim]{(r_{01},r_{12})^{-1}} X_2
\xrightarrow{r_{02}}X_1.
$$
The unique functor $[1]\to[0]$ induces the map $X_0\to X_1$ assigning the identity to each object.

---

**Associativity.** Similarly, the string $x_0\xrightarrow f x_1\xrightarrow g x_2\xrightarrow h x_3$ extends to a functor $[3]\to\mathcal C$. Write $u_{ij}$ for the edge from vertex $i$ to vertex $j$. The two faces below share the long edge $k=u_{03}$.

![The triangles on vertices 0, 2, 3 and 0, 1, 3 have the same long edge k.](#fig-assoc)
*The other two faces identify $u_{02}$ with $g\circ f$ and $u_{13}$ with $h\circ g$.*

Both parenthesizations are therefore homotopic to $k$,
$$
h\circ(g\circ f)\simeq k\simeq(h\circ g)\circ f.
$$
Restriction along morphisms in the simplex category $\mathbb{\Delta}$ gives the [[complete-segal-anima|complete Segal anima]]
$$
X_\bullet\colon\mathbb{\Delta}^{\mathrm{op}}\to\mathsf{An},
\quad [n]\longmapsto X_n.
$$
It records composition and its coherences in every degree. Its geometric realization gives $|\mathcal C|$ and its degree zero gives $\mathcal C^\simeq$.

### Why can the functor $\mathcal C\to\mathrm h\mathcal C$ fail to preserve pullbacks and pushouts?

**Pullbacks.** Pull the map $p\colon *\to S^1$ in the introduction back along itself. In $\mathsf{An}$ a point of the pullback includes a path from $p$ to itself.

![The pullback in animae is the loop space on the left. In the homotopy category it is a point on the right.](#fig-pull)
*On the left the chosen homotopy evaluates to the corresponding loop at each point. The right square only requires equality of homotopy classes.*

In $\mathrm h\mathsf{An}$ there is just one map from any $T$ to each copy of $*$. Their composites with $[p]$ agree, so there is exactly one cone with vertex $T$. The pullback on the right is $*$, whereas the one on the left has infinitely many components indexed by winding number.

---

**Pushouts.** Now map $S^1$ to two copies of $*$. In $\mathsf{An}$ the pushout collapses each boundary circle of the cylinder $S^1\times[0,1]$ to its own point, giving a sphere.

![The pushout in animae is the sphere on the left. In the homotopy category it is a point on the right.](#fig-push)
*The maps $N,S$ pick out the north and south poles. The homotopy between the constant maps follows the meridians from north to south.*

In $\mathrm h\mathsf{An}$ a cocone with vertex $T$ consists of two maps $*\to T$ that agree after precomposition with $S^1\to *$. Since $S^1\to *$ has a section, this says exactly that the two maps agree. Hence the pushout on the right is $*$.

# 图源 / Figure sources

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
\begin{tikzcd}[column sep=3.3em,row sep=2.5em]
\mathbb Z\arrow[r,"0"]\arrow[d,"0"']\arrow[dr,phantom,"\sigma" description]&0\arrow[d,"0"]\\
0\arrow[r,"0"']&\mathbb Z[1]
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
