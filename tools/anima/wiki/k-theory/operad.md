+++
order = 8
catalog_order = 483
related = ["algebraic-pattern", "symmetric-monoidal-category", "segal-condition", "symmetric-sequence", "monad-and-barr-beck"]
aliases = ["对称算畴", "symmetric operad", "高阶算畴", "∞-operad"]
keywords = ["多输入运算模式", "infty-operad"]
passages = [
  { url = "/notes/basic-concepts-on-higher-algebra/#operad-over-an-algebraic-pattern", order = 32 },
]

[[sources]]
collection = "notes"
url = "/zh/notes/basic-concepts-on-higher-algebra/#operad-over-an-algebraic-pattern"
url_en = "/en/notes/basic-concepts-on-higher-algebra/#operad-over-an-algebraic-pattern"
zh = "高阶代数的基本概念"
en = "Basic Concepts in Higher Algebra"

[[references]]
author = "Jacob Lurie"
title = "Higher Algebra"
url = "https://people.math.harvard.edu/~lurie/papers/HA.pdf"
lang = "en"
locators = [{ locator = "Definition 2.1.1.10, §2.2.5, §5.1.1, Theorems 5.1.2.2 and 5.2.6.10, Corollary 5.2.6.27, §5.3.1" }]

[[references]]
author = "Hongyi Chu and Rune Haugseng"
title = "Homotopy-coherent algebra via Segal conditions"
url = "https://arxiv.org/pdf/1907.03977"
lang = "en"
locators = [{ locator = "Definition 9.6 and Remark 9.7" }]

[[references]]
author = "John Baez"
title = "This Week's Finds in Mathematical Physics (Week 89)"
url = "https://math.ucr.edu/home/baez/week89.html"
lang = "en"
locators = [{ locator = "Monoid objects in Mon and the Eckmann–Hilton principle" }]
+++

# 算畴

**算畴**描述多元运算和运算之间的代入。

给定两个同阶方阵 $a,b$ 和一个列向量 $m$，我们可以先把两个矩阵相乘，再让乘积作用在 $m$ 上。第一步算的是 $ab$ 还是 $ba$？两种算法都先用这两个矩阵，最后得到的向量却可能不同。

![两棵树的输入都是 a、b、m。左边将 ab 代入矩阵对向量的作用，右边将 ba 代入同一位置。](#fig-order)
*令 $a$ 对调前两个坐标，令 $b(x_1,\ldots,x_d)=(x_1,0,\ldots,0)$。取 $m=e_1$，左图得到 $e_2$，右图得到 $0$。*

图中蓝线传递矩阵，绿线传递向量。在算畴中，我们把输入和输出的类型称为**颜色**。这里用到的两种颜色是域 $F$ 上的方阵空间 $A=\operatorname{Mat}_d(F)$ 和列向量空间 $M=F^d$，其中 $d\ge2$。图中的三个运算都是双线性映射。

$$
\begin{aligned}
\mu,\mu^{\mathrm{op}}&\colon A\times A\longrightarrow A,\\
\lambda&\colon A\times M\longrightarrow M.
\end{aligned}
$$

两种乘法的输出颜色都是 $A$，所以都能代入 $\lambda$ 的第一项。一般地，给定一列输入颜色和一个输出颜色，算畴规定有哪些运算可选，以及怎样把运算代入其他运算。在向量空间的例子里，多重线性映射组成集合。一般算畴中的运算组成生象，因而还可以讨论运算之间的同伦。

两棵树的分组相同。第一步把 $a,b$ 分在一组，单独留下 $m$，第二步再把两组的结果合在一起。忘掉颜色和运算，代入就对应于分组映射的复合。

## 定义

用[[algebraic-pattern|交换模式]] $\mathsf{Comm}=\mathsf{Fin}_*$ 中的态射表示分组。记 $\langle n\rangle=\{0,1,\ldots,n\}$，以 $0$ 为基点。对于保基点映射 $h\colon\langle m\rangle\to\langle n\rangle$，分给第 $j$ 个输出的输入组成集合 $h^{-1}(j)$，其中 $1\le j\le n$。送到 $0$ 的输入都舍去。

设 $p\colon\mathcal O^\otimes\to\mathsf{Fin}_*$ 是函子，记 $\mathcal O_n$ 为它在 $\langle n\rangle$ 上的纤维。称 $\mathcal O_1$ 的对象为**颜色**，态射为一元运算。

给定 $x\in\mathcal O_m$ 和 $y\in\mathcal O_n$，从 $x$ 到 $y$ 且落在 $h$ 上方的态射组成生象 $\operatorname{Map}^h(x,y)$，即下列映射在 $h$ 处的纤维。

$$
\operatorname{Map}_{\mathcal O^\otimes}(x,y)
\longrightarrow
\operatorname{Map}_{\mathsf{Fin}_*}(\langle m\rangle,\langle n\rangle).
$$

若 $p$ 满足以下三个条件，就称它为**对称算畴**。

1. **选取分量.** 设 $\rho\colon\langle m\rangle\to\langle n\rangle$ 是惰性态射，即每个非零输出恰有一个原像。对每个 $x\in\mathcal O_m$，$\rho$ 都有从 $x$ 出发的 $p$-[[cocartesian-arrow|推出提升]] $x\to\rho_!x$。
2. **颜色的元组.** 令 $\rho_i\colon\langle n\rangle\to\langle1\rangle$ 为只把 $i$ 送到 $1$ 的投影。沿这些投影取分量，所得函子给出等价
$$
\mathcal O_n\xrightarrow{\ \big((\rho_i)_!\big)_i\ }\mathcal O_1^n.
$$
因此可以把 $x\in\mathcal O_m$ 写成 $(x_1,\ldots,x_m)$，把 $y\in\mathcal O_n$ 写成 $(y_1,\ldots,y_n)$。
3. **各个输出的运算.** 对任意 $h,x,y$，分别与 $\rho_j$ 的推出提升 $y\to y_j$ 复合，要求由此得到的映射为等价。
$$
\operatorname{Map}^{h}(x,y)
\xrightarrow{\quad\sim\quad}
\prod_{j=1}^n\operatorname{Map}^{\rho_jh}(x,y_j).
$$

令 $\nabla_n\colon\langle n\rangle\to\langle1\rangle$ 把所有非基点元素都送到 $1$。以 $x_1,\ldots,x_n$ 为输入、$y$ 为输出的 **$n$ 元运算生象**定义为

$$
\mathcal O(x_1,\ldots,x_n;y)
=\operatorname{Map}^{\nabla_n}((x_1,\ldots,x_n),y).
$$

![左边沿投影取第 i 项，右边在合并映射上方选取运算。](#fig-1)
*左边的推出提升只取出 $x_i$。右边的 $\phi$ 是 $\nabla_n$ 上方的任意一个运算。*

## 例子

**两个输出.** 取向量空间为颜色，多重线性映射为运算。看开头两幅图的第一步。两个矩阵分在一组，列向量单独成组，因而都用同一个保基点映射 $g$。

![分组 g 把 1 和 2 送到第一个输出，把 3 送到第二个输出。](#fig-groups)
*要得到矩阵和向量这两个输出，可以分别选一个双线性映射 $\phi\colon A\times A\to A$ 和一个线性映射 $\psi\colon M\to M$。*

为什么可以独立选择 $\phi$ 和 $\psi$？把定义中的第三个条件用于 $g$，再分别考察两个输出，就得到下列等价。

$$
\begin{aligned}
&\operatorname{Map}^{g}((A,A,M),(A,M))\\
&\qquad\simeq\mathcal O(A,A;A)\times\mathcal O(M;M).
\end{aligned}
$$

取第一个输出，相应的分组就是 $\rho_1g$。它可以分两步完成，先用惰性态射 $s$ 选出前两项，再用 $\nabla_2$ 合并这两项。

![第一输出分解为沿 s 的推出提升和虚线所示的双线性映射。](#fig-output)
*由于 $\widetilde s$ 是推出提升，给出上方的 $\phi_1$ 就等价于给出虚线所示的 $\phi$。*

同理，第二个输出只用第三项，因而可以任选一元运算 $\psi\colon M\to M$。开头的两幅图中，$\phi$ 分别取 $\mu$ 和 $\mu^{\mathrm{op}}$，$\psi$ 都取恒等映射。

若某个输出没有分到任何输入，就要为它选一个零元运算。在向量空间的例子里，这相当于在相应的向量空间中选一个向量。

**交换模式与交换律.** 在[[algebraic-pattern|交换模式]]上给一个集合值 Segal 对象 $Y$，就给合并映射 $\nabla_2$ 指定了一个乘法 $Y(\nabla_2)$。记 $\tau$ 为两个输入的对调。由 $\nabla_2\tau=\nabla_2$ 和函子性，这个乘法满足交换律。

在算畴中，$\nabla_2$ 上方可以有许多运算。比如，把 $\mu$ 的输入对调，得到的是同一条 $\nabla_2$ 上方的另一个运算 $\mu^{\mathrm{op}}$。

![先对调两个矩阵再相乘，得到反序乘法。底下的合并映射不变。](#fig-swap)
*上面的三角形在算畴里交换。它给出 $\mu\widetilde\tau=\mu^{\mathrm{op}}$，并不要求 $\mu=\mu^{\mathrm{op}}$。*

**张量积.** 矩阵对向量的作用 $\lambda$ 是双线性的。它能不能写成直积 $A\times M$ 上的线性映射？取单位矩阵 $I$ 和非零向量 $m$。若 $\lambda$ 是线性的，就有

$$
m=\lambda(I,m)=\lambda(I,0)+\lambda(0,m)=0.
$$

要用线性映射表示这个作用，可以把直积换成张量积。一般地，给定向量空间 $V,W,T$ 和双线性映射 $u\colon V\times W\to T$，存在唯一的线性映射 $\bar u$ 使下图交换。

![典范双线性映射后接唯一的线性映射，得到给定的双线性映射。](#fig-tensor)
*左边的典范双线性映射把 $(v,w)$ 送到 $v\otimes w$，因而 $\bar u(v\otimes w)=u(v,w)$。*

在一般算畴中，若沿 $\nabla_n$ 有从 $(x_1,\ldots,x_n)$ 出发的推出提升，记终点为 $x_1\otimes\cdots\otimes x_n$。由推出态射的泛性质，接上一元运算就给出等价

$$
\operatorname{Map}_{\mathcal O_1}(x_1\otimes\cdots\otimes x_n,y)
\xrightarrow{\ \sim\ }\mathcal O(x_1,\ldots,x_n;y).
$$

若每个保基点映射都能从任意给定的起点作推出提升，$p$ 就给出一个[[symmetric-monoidal-category|对称幺半范畴]]。算畴只要求惰性态射有这样的提升。只取维数不超过 $d$ 的 $F$-向量空间为颜色，仍可以把多重线性映射代入其他多重线性映射，因而仍有一个算畴。但两个 $d$ 维向量空间的张量积会怎样？

取 $d\ge2$，考虑任意双线性映射 $u\colon F^d\times F^d\to T$，其中 $\dim T\le d$。若 $u$ 给出张量积，则与 $u$ 预复合所得的线性映射应当是同构。

$$
\begin{aligned}
\operatorname{Hom}_F(T,F)&\longrightarrow\mathcal O(F^d,F^d;F),\\
\ell&\longmapsto\ell\circ u.
\end{aligned}
$$

左边的维数至多为 $d$，右边的双线性形式却可由 $d^2$ 个矩阵系数任意指定。这个映射不可能满射，所以这两个输入在此算畴中没有张量积。

**小立方体算畴.** 固定输入和输出以后，上面的多重线性映射组成集合。要看运算之间怎样会有路径，我们来考虑一种可以连续移动的运算。

设 $k\ge1$。在开单位立方体 $(0,1)^k$ 中放入 $n$ 个带标号、两两不交的小立方体，就得到一个 $n$ 元运算。这里允许各个坐标方向按不同的正比例缩放。每个小立方体都由开单位立方体经缩放和平移得到。把同样的缩放和平移施于另一组小立方体，就把这组小立方体代入了相应的位置。

![将中间两个小正方形缩放、平移到左图第一个小正方形内。](#fig-cubes)
*右图中的虚线标出了原来第一个输入的位置。代入以后，原来的第二个输入就成了第三个。*

这些构型及其代入给出单色算畴 $\mathbb E_k$。要了解它的 $n$ 元运算生象 $\mathbb E_k(n)$，只要看各个小立方体的中心。

固定 $n\ge1$ 个互异的中心。我们想保持中心不动，把所有小立方体都变成一样大。为此，用 $\ell^\infty$ 距离量出各中心到单位立方体边界的距离，以及不同中心之间的距离。取其中最小值的四分之一为 $\varepsilon$。若各个方向上的半边长都等于 $\varepsilon$，这些小立方体就两两不交。

从原来的半边长直接线性插值到 $\varepsilon$，中途还会两两不交吗？在平面上看两个细长的矩形。以 $1/100$ 为单位，取中心为 $(47,34)$ 和 $(53,66)$，两个矩形的半宽都为 $2$，半高都为 $32$。这时 $\varepsilon=8$。

![左边三幅先把半高从 32 减到 8，再把半宽从 2 增到 8。最右一幅是直接插值的中点，两个矩形有重叠。](#fig-boxes)
*每幅图只画出单位正方形中间的一条竖带，图下两个数依次是半宽和半高。最右图中，圈里的橙色小块是两个矩形重叠的部分。*

直接插值到一半时，两个矩形都包含两中心连线的中点 $(50,50)$。左边三幅图换了一种做法。先减小半高，两个矩形之间仍留着横向的空隙。等到它们上下也分开了，再增大半宽就不会相交。

一般地，让各个方向上的半边长 $r$ 同时作下面两步线性变化。

$$
r\longrightarrow\min(r,\varepsilon)
\longrightarrow\varepsilon.
$$

第一步只把各边缩短或保持原长。第二步中，每个小立方体都留在以原中心为中心、半边长为 $\varepsilon$ 的立方体内，而这些立方体两两不交。由于 $\varepsilon$ 随各中心连续变化，这就给出了从原构型到统一大小的构型的连续形变。因此取中心给出同伦等价

$$
\mathbb E_k(n)\simeq\operatorname{Conf}_n(\mathbb R^k),
$$

其中右边是 $\mathbb R^k$ 中 $n$ 个带标号的互异点的构型空间。这里用到了 $(0,1)^k$ 与 $\mathbb R^k$ 同胚。

在直线上，互异点沿路径移动时不能改变次序。固定一种次序后，所有这样的构型组成凸集，因而每个连通分支都可缩。到了平面上，两个点可以绕过彼此。

![两个小正方形的中心各沿半圆运动，交换位置，绿色箭头转过半圈。](#fig-turn)
*图中两个中心绕它们的中点转过半圈，恰好交换位置。绿色箭头从第一个中心指向第二个中心。*

在平面上，给定第一个点的位置和两点间的距离，余下的选择就是从第一个点指向第二个点的方向。前两项的取值空间 $\mathbb R^2$ 和 $(0,\infty)$ 都可缩，方向却可以在圆周上任取。因此

$$
\mathbb E_1(n)\simeq\Sigma_n,\qquad
\mathbb E_2(2)\simeq S^1.
$$

将每个小立方体与开区间 $(0,1)$ 作积，就得到从 $\mathbb E_k$ 到 $\mathbb E_{k+1}$ 的映射。沿这些映射取余极限，得到交换算畴 $\mathbb E_\infty$，其中每个元数的运算生象都可缩。用定义中的记号，交换算畴可以取为恒等函子

$$
\mathrm{id}\colon\mathsf{Fin}_*\longrightarrow\mathsf{Fin}_*.
$$

这个算畴只有一种颜色，每个分组上方都恰有一条态射。

在单色算畴中，各个元数的运算生象连同输入的置换组成[[symmetric-sequence|对称序列]]。将运算代入其他运算，就给出关于复合积的结合代数结构。

## 性质

**算畴的代数.** 设 $q\colon\mathcal C^\otimes\to\mathsf{Fin}_*$ 给出对称幺半范畴 $\mathcal C$。要把算畴 $\mathcal O$ 中的颜色解释为 $\mathcal C$ 中的对象，把运算解释为作用在这些对象上的态射，就要给出一个 $\mathcal O$-代数。

具体地说，**$\mathcal O$-代数**是下图中的函子 $D$，要求它把惰性态射的 $p$-推出提升送到 $q$-推出态射。

![算畴和对称幺半范畴经由函子 D 在有限带点集范畴上方相连。](#fig-alg)
*保持投影的推出提升，使得 $D(x_1,\ldots,x_n)$ 可以逐项写成 $(Dx_1,\ldots,Dx_n)$。*

由张量积的泛性质，运算 $\phi\in\mathcal O(x_1,\ldots,x_n;y)$ 在 $\mathcal C$ 中就给出态射

$$
D\phi\colon Dx_1\otimes\cdots\otimes Dx_n\longrightarrow Dy.
$$

例如，$\mathbb E_1$-代数是结合代数，$\mathbb E_\infty$-代数是交换代数。在直线上，两个小区间分左右，所以同一对输入可以有两种相乘的次序。在交换算畴中，这两个次序给出同一个运算。

**迭代代数.** $\mathcal O$-代数也可以逐个颜色取张量积。设 $D,D'$ 是 $\mathcal C$ 中的 $\mathcal O$-代数，则

$$
(D\otimes D')(x)=Dx\otimes D'x.
$$

以二元运算 $\phi\in\mathcal O(x,y;z)$ 为例。要定义 $(D\otimes D')\phi$，先把 $D\phi$ 的两个输入放在一起，再把 $D'\phi$ 的两个输入放在一起。

![将中间的两个因子对调，使得两项蓝色输入交给 Dφ，两项绿色输入交给 D′φ。](#fig-shuffle)
*中间两条线交叉的地方用到了 $\mathcal C$ 的对称性。先交换 $D'x$ 和 $Dy$，再施以 $D\phi\otimes D'\phi$。*

一般地，先把各个输入按代数分组，再分别作运算，就给出了 $\operatorname{Alg}_{\mathcal O}(\mathcal C)$ 上的对称幺半结构。于是，给定另一个对称算畴 $\mathcal P$，我们还可以在其中取 $\mathcal P$-代数。算畴的 Boardman–Vogt 张量积把这两步合成一步。

$$
\begin{aligned}
&\operatorname{Alg}_{\mathcal P}(\operatorname{Alg}_{\mathcal O}(\mathcal C))\\
&\quad\simeq\operatorname{Alg}_{\mathcal P\otimes_{\mathrm{BV}}\mathcal O}(\mathcal C).
\end{aligned}
$$

由 Dunn–Lurie 可加性定理，$\mathbb E_m\otimes_{\mathrm{BV}}\mathbb E_n\simeq\mathbb E_{m+n}$。特别地，结合代数范畴中的结合代数给出 $\mathbb E_2$-代数。

**截断.** 设 $\mathcal C$ 中的映射生象都是 $(r-1)$-截断的，$r\ge1$。若 $k\ge r+1$，则每个 $\mathbb E_k(n)$ 都是 $(k-2)$-连通的，取 $(r-1)$-截断后就是一点。因此限制函子给出等价

$$
\operatorname{CAlg}(\mathcal C)\xrightarrow{\ \sim\ }
\operatorname{Alg}_{\mathbb E_k}(\mathcal C).
$$

例如，在经典对称幺半范畴中，映射生象是静止的。取 $r=1$，$k=2$，结合代数范畴中的结合代数就是交换代数。

**Eckmann–Hilton 论证.** 在集合范畴中以直积为幺半运算，结合代数就是幺半群。现在取幺半群 $(B,\ast)$，在幺半群范畴中再给它一个结合代数结构。新的乘法 $\diamond\colon B\times B\to B$ 和单位映射 $\{\bullet\}\to B$ 都须是幺半群同态。

单位映射保持单位元，所以两种乘法的单位元相同，记作 $e$。在 $B\times B$ 中，$\ast$ 逐项计算。乘法 $\diamond$ 保持这个运算，因而有

$$
(a\ast b)\diamond(c\ast d)
=(a\diamond c)\ast(b\diamond d).
$$

把 $a,b$ 写在第一行，$c,d$ 写在第二行。这条等式就说，按行用 $\ast$，按列用 $\diamond$，先算行还是先算列都一样。

![左边把 x 和 y 放在主对角线上，余下两个位置放单位元。右边把 x 放在右上角、y 放在左下角。按行计算仍得到 x 和 y，按列所得的次序则颠倒了。](#fig-interchange)
*两图中每一行都有一个 $e$，所以按行计算都依次得到 $x,y$。按列计算，左图得到 $x,y$，右图却得到 $y,x$。*

左图说明两种乘法相同，再由右图可知这个乘法满足交换律。

## 关联

**环路空间.** 在生象范畴中以积为幺半运算。若一个 $\mathbb E_k$-代数的 $\pi_0$ 对乘法成群，就称它为[[grouplike|群状]]的。May 识别定理给出从 $(k-1)$-连通带点生象到群状 $\mathbb E_k$-代数的等价 $X\mapsto\Omega^kX$（$k\ge1$）。群状 $\mathbb E_\infty$-代数则等价于连合[[spectrum|谱]]。

**环谱.** 回到开头的矩阵，仍取 $A=\operatorname{Mat}_d(F)$，$d\ge2$。由矩阵乘法得到的 [[eilenberg-maclane-spectrum|Eilenberg–MacLane 谱]] $HA$ 上的 $\mathbb E_1$-乘法能否扩充为 $\mathbb E_2$-乘法？

在平面上把两个小方块互换位置，就给出 $\mathbb E_2(2)$ 中连接一个运算与其对调的路径。若有这样的扩充，原乘法就与反序乘法同伦，因而 $\pi_0(HA)=A$ 上的乘法交换。开头的两个矩阵就给出了反例。

若把 $\mathbb E_1$-环谱 $R$ 看成自身的双模，则它的自映射谱

$$
\operatorname{End}_{R\otimes R^{\mathrm{op}}}(R)
$$

自然带有 $\mathbb E_2$-乘法。这是高阶 Deligne 猜想在结合代数情形的结论。

## 补充

### 一般代数模式上的算畴满足哪两条 Segal 条件？

给定[[algebraic-pattern|代数模式]] $\mathcal P$，记 $I_P$ 为从 $P$ 到基本对象的惰性态射组成的范畴。沿用《高阶代数的基本概念》中的约定，$\mathcal P$-算畴就是 Chu 和 Haugseng 所说的弱 Segal 纤维化 $p\colon\mathcal O^\otimes\to\mathcal P$。

记 $\mathcal O_P$ 为 $P$ 上的纤维。首先要求每条惰性态射 $\rho\colon P\to Q$ 都有从任意 $x\in\mathcal O_P$ 出发的 $p$-推出提升 $x\to\rho_!x$。对从 $P$ 出发的所有基本投影及其间的态射，相容地选取这些提升。

例如，$I_P$ 中从 $\rho$ 到 $\rho'$ 的态射由惰性态射 $\sigma\colon E\to E'$ 和同伦 $\sigma\rho\simeq\rho'$ 给出。

![底下两个基本投影通过惰性态射相连，上面是相容的推出提升。](#fig-compatible)
*下方使三角形交换的同伦提升到上方，给出 $\sigma_!(\rho_!x)\simeq\rho'_!x$。*

沿 $\sigma$ 取分量的函子 $\sigma_!$ 给出纤维之间的过渡映射。相应地，与 $\widetilde\sigma$ 后复合给出映射生象之间的过渡映射，其中用给定的同伦识别底下的复合。用这些过渡映射取极限，就可以表述两条 Segal 条件。

---

1. **纤维.** 沿基本投影取分量的函子给出等价
$$
\mathcal O_P\xrightarrow{\ \sim\ }\lim_{(\rho\colon P\to E)\in I_P}\mathcal O_E.
$$
这规定了怎样从各个分量恢复对象及其在纤维中的态射。

2. **映射生象.** 固定 $u\colon Q\to P$、$y\in\mathcal O_Q$ 和 $x\in\mathcal O_P$，记 $\operatorname{Map}^u(y,x)$ 为 $\operatorname{Map}_{\mathcal O^\otimes}(y,x)\to\operatorname{Map}_{\mathcal P}(Q,P)$ 在 $u$ 处的纤维。要求与各个推出提升 $x\to\rho_!x$ 复合所诱导的下列映射为等价。
$$
\operatorname{Map}^u(y,x)\longrightarrow\lim_{\rho\in I_P}\operatorname{Map}^{\rho u}(y,\rho_!x).
$$
这条等价说明，即使 $u$ 不是恒等态射，我们仍能逐个输出给出它上方的态射，所选的分量须彼此相容。

取 $\mathcal P=\mathsf{Comm}$、$P=\langle n\rangle$，$I_P$ 就是 $n$ 个投影组成的离散范畴。若取 $\mathcal P=\mathsf{Assoc}$、$P=[n]$，则这 $n$ 个投影分别取出 $n$ 条相邻的边。两种情形下，这两个极限都化为 $n$ 项的积。区别在于，结合模式里的每个输出只能合并连续的一段输入，交换模式则允许任意分组。

# operad

An **operad** describes operations with several inputs and how to substitute one operation into another.

Given two square matrices $a,b$ of the same size and a column vector $m$, we can first multiply the matrices and then let the product act on $m$. Should we take $ab$ or $ba$? Both calculations start by combining the same two inputs, yet the resulting vectors can differ.

![Both trees have inputs a, b and m. The product ab on the left and ba on the right feed into the same matrix action.](#fig-order)
*Let $a$ swap the first two coordinates and let $b(x_1,\ldots,x_d)=(x_1,0,\ldots,0)$. For $m=e_1$ the left tree gives $e_2$ and the right tree gives $0$.*

Blue edges carry matrices and green edges carry vectors. In an operad the types of inputs and outputs are called **colors**. The two colors here are the space of matrices $A=\operatorname{Mat}_d(F)$ and the space of column vectors $M=F^d$ over a field $F$, with $d\ge2$. The three operations in the picture are bilinear maps.

$$
\begin{aligned}
\mu,\mu^{\mathrm{op}}&\colon A\times A\longrightarrow A,\\
\lambda&\colon A\times M\longrightarrow M.
\end{aligned}
$$

Both products have output color $A$, so either can be substituted into the first input of $\lambda$. For each list of input colors and each output color, an operad specifies the available operations and how to substitute them into other operations. In the example of vector spaces the multilinear maps form a set. In general the operations form an anima, allowing homotopies between operations.

Both trees group $a,b$ together and leave $m$ on its own, then combine the two outputs. Forgetting the colors and operations turns substitution into composition of the grouping maps.

## Definition

We encode groupings by morphisms in the [[algebraic-pattern|commutative pattern]] $\mathsf{Comm}=\mathsf{Fin}_*$. Write $\langle n\rangle=\{0,1,\ldots,n\}$ with basepoint $0$. A pointed map $h\colon\langle m\rangle\to\langle n\rangle$ assigns the inputs in $h^{-1}(j)$ to output $j$ for $1\le j\le n$. Inputs sent to $0$ are discarded.

Let $p\colon\mathcal O^\otimes\to\mathsf{Fin}_*$ be a functor with fiber $\mathcal O_n$ over $\langle n\rangle$. The objects of $\mathcal O_1$ are called **colors** and its morphisms are unary operations.

For $x\in\mathcal O_m$ and $y\in\mathcal O_n$, write $\operatorname{Map}^h(x,y)$ for the anima of morphisms from $x$ to $y$ over $h$. It is the fiber over $h$ of the map

$$
\operatorname{Map}_{\mathcal O^\otimes}(x,y)
\longrightarrow
\operatorname{Map}_{\mathsf{Fin}_*}(\langle m\rangle,\langle n\rangle).
$$

The functor $p$ is a **symmetric operad** if it satisfies the following three conditions.

1. **Selecting components.** If $\rho\colon\langle m\rangle\to\langle n\rangle$ is inert, meaning each nonzero output has exactly one preimage, then for every $x\in\mathcal O_m$ there is a $p$-[[cocartesian-arrow|cocartesian lift]] $x\to\rho_!x$ of $\rho$.
2. **Tuples of colors.** Let $\rho_i\colon\langle n\rangle\to\langle1\rangle$ be the projection sending only $i$ to $1$. The resulting functors induce an equivalence
$$
\mathcal O_n\xrightarrow{\ \big((\rho_i)_!\big)_i\ }\mathcal O_1^n.
$$
We can thus write $x\in\mathcal O_m$ as $(x_1,\ldots,x_m)$ and $y\in\mathcal O_n$ as $(y_1,\ldots,y_n)$.
3. **One operation per output.** For all $h,x,y$, composition with the cocartesian lifts $y\to y_j$ of $\rho_j$ induces an equivalence
$$
\operatorname{Map}^{h}(x,y)
\xrightarrow{\quad\sim\quad}
\prod_{j=1}^n\operatorname{Map}^{\rho_jh}(x,y_j).
$$

Let $\nabla_n\colon\langle n\rangle\to\langle1\rangle$ send every nonzero input to $1$. The **anima of $n$-ary operations** with inputs $x_1,\ldots,x_n$ and output $y$ is

$$
\mathcal O(x_1,\ldots,x_n;y)
=\operatorname{Map}^{\nabla_n}((x_1,\ldots,x_n),y).
$$

![The left arrow selects the ith component and the right arrow lies over the fold map.](#fig-1)
*The cocartesian lift on the left selects $x_i$. On the right $\phi$ is any operation over $\nabla_n$.*

## Examples

**Two outputs.** Take vector spaces as colors and multilinear maps as operations. In the first step of each tree above, the matrices form one group and the vector forms a group of its own. The same pointed map $g$ describes both groupings.

![The map g sends inputs 1 and 2 to the first output and input 3 to the second.](#fig-groups)
*To produce a matrix and a vector, we can choose a bilinear map $\phi\colon A\times A\to A$ and a linear map $\psi\colon M\to M$.*

Why can we choose $\phi$ and $\psi$ independently? Applying the third condition to $g$ and identifying the two output components gives the following equivalence.

$$
\begin{aligned}
&\operatorname{Map}^{g}((A,A,M),(A,M))\\
&\qquad\simeq\mathcal O(A,A;A)\times\mathcal O(M;M).
\end{aligned}
$$

The grouping for the first output is $\rho_1g$. It factors as the inert map $s$ selecting the first two inputs followed by the fold map $\nabla_2$.

![The first output factors through the cocartesian lift of s followed by the dashed bilinear map.](#fig-output)
*Since $\widetilde s$ is a cocartesian lift, specifying $\phi_1$ is equivalent to specifying the dashed map $\phi$.*

Similarly, the second output uses only the third input, so we may choose any unary operation $\psi\colon M\to M$. The two trees at the start use $\mu$ and $\mu^{\mathrm{op}}$ for $\phi$ and the identity for $\psi$.

If an output receives no inputs, it calls for a nullary operation. Here this amounts to choosing a vector in the output space.

**The commutative pattern and commutativity.** A set-valued Segal object $Y$ on the [[algebraic-pattern|commutative pattern]] assigns a particular multiplication $Y(\nabla_2)$ to the fold map. If $\tau$ interchanges the inputs, then $\nabla_2\tau=\nabla_2$, so functoriality forces this multiplication to be commutative.

In an operad many operations can lie over $\nabla_2$. Interchanging the inputs of $\mu$, for instance, yields a different operation $\mu^{\mathrm{op}}$ over the same map.

![Interchanging the two matrices before multiplying gives the opposite product. The underlying fold map is unchanged.](#fig-swap)
*The top triangle in the operad gives $\mu\widetilde\tau=\mu^{\mathrm{op}}$. It places no requirement that $\mu=\mu^{\mathrm{op}}$.*

**Tensor products.** The action $\lambda$ of matrices on vectors is bilinear. Could it be linear on the product $A\times M$? Take the identity matrix $I$ and a nonzero vector $m$. Linearity would give

$$
m=\lambda(I,m)=\lambda(I,0)+\lambda(0,m)=0.
$$

We can represent the action by a linear map if we replace the product with the tensor product. More generally, given vector spaces $V,W,T$ and a bilinear map $u\colon V\times W\to T$, there is a unique linear map $\bar u$ making the following triangle commute.

![The given bilinear map factors through the canonical bilinear map followed by a unique linear map.](#fig-tensor)
*The canonical bilinear map on the left sends $(v,w)$ to $v\otimes w$, so $\bar u(v\otimes w)=u(v,w)$.*

In a general operad, suppose there is a cocartesian lift of $\nabla_n$ from $(x_1,\ldots,x_n)$ and write its endpoint as $x_1\otimes\cdots\otimes x_n$. By the universal property of the lift, composition with unary operations gives an equivalence

$$
\operatorname{Map}_{\mathcal O_1}(x_1\otimes\cdots\otimes x_n,y)
\xrightarrow{\ \sim\ }\mathcal O(x_1,\ldots,x_n;y).
$$

If every pointed map admits such a lift from each given starting object, $p$ defines a [[symmetric-monoidal-category|symmetric monoidal category]]. An operad requires these lifts only for inert maps. Restricting the colors to $F$-vector spaces of dimension at most $d$ still allows us to substitute multilinear maps into one another, so we still have an operad. What happens to the tensor product of two $d$-dimensional spaces?

For $d\ge2$, take any bilinear map $u\colon F^d\times F^d\to T$ with $\dim T\le d$. If $u$ exhibited $T$ as a tensor product, precomposition with $u$ would induce an isomorphism

$$
\begin{aligned}
\operatorname{Hom}_F(T,F)&\longrightarrow\mathcal O(F^d,F^d;F),\\
\ell&\longmapsto\ell\circ u.
\end{aligned}
$$

The space on the left has dimension at most $d$, while a bilinear form on the right is determined by $d^2$ arbitrary matrix entries. Surjectivity is impossible, so these two inputs have no tensor product in this operad.

**Little cubes.** For fixed inputs and output, the multilinear maps above form a set. To see how a path can connect two operations, consider operations that can move continuously.

Let $k\ge1$. An $n$-ary operation consists of $n$ labeled, pairwise disjoint little cubes in the open unit cube $(0,1)^k$. Each little cube is the image of the unit cube under a translation and a positive scaling in each coordinate. The scale factors may differ. Applying the same embedding to a new configuration substitutes it into the corresponding input.

![The pair of squares in the middle is scaled and translated into the first square on the left.](#fig-cubes)
*The dashed square on the right marks the original first input. After substitution the old second input becomes the third.*

These configurations and their substitutions form the one-color operad $\mathbb E_k$. To study its anima of $n$-ary operations $\mathbb E_k(n)$, it suffices to keep track of the centers.

Fix $n\ge1$ distinct centers. We want to bring the cubes to a common size without moving their centers. In the $\ell^\infty$ metric, take the distances from all centers to the boundary of the unit cube and the distances between distinct centers. Let $\varepsilon$ be a quarter of the smallest of these distances. The cubes of half-length $\varepsilon$ about these centers are pairwise disjoint.

Will the cubes stay disjoint if we interpolate each half-length linearly to $\varepsilon$? Consider two tall, narrow rectangles in the plane. In units of $1/100$, take their centers to be $(47,34)$ and $(53,66)$ and give each a half-width of $2$ and a half-height of $32$. Then $\varepsilon=8$.

![The first three panels reduce the half-height from 32 to 8 before increasing the half-width from 2 to 8. At the midpoint of the direct interpolation on the far right, the rectangles overlap.](#fig-boxes)
*Each panel shows only a central vertical strip of the unit square. The two numbers below give the half-width and half-height, respectively. The orange patch inside the circle at the far right marks the overlap.*

Halfway through the direct interpolation both rectangles contain $(50,50)$, the midpoint between the centers. In the first three panels we reduce the height before increasing the width, so the rectangles separate vertically while they are still disjoint horizontally.

In general, vary each half-length $r$ in two linear stages, simultaneously in all coordinates.

$$
r\longrightarrow\min(r,\varepsilon)
\longrightarrow\varepsilon.
$$

The first stage never increases any side length. In the second stage each little cube stays inside a cube with the same center and half-length $\varepsilon$, and these larger cubes are pairwise disjoint. Since $\varepsilon$ varies continuously with the centers, this gives a continuous deformation to a configuration of equal-sized cubes. Taking centers therefore gives a homotopy equivalence

$$
\mathbb E_k(n)\simeq\operatorname{Conf}_n(\mathbb R^k),
$$

where the right-hand side is the configuration space of $n$ distinct labeled points in $\mathbb R^k$. Here we use a homeomorphism between $(0,1)^k$ and $\mathbb R^k$.

On a line, distinct points cannot change order along a path. Configurations with a fixed order form a convex set, so each component is contractible. In the plane two points can move around one another.

![Both centers travel along semicircles and exchange positions as the green arrow turns through half a circle.](#fig-turn)
*The two centers exchange places by rotating halfway around their midpoint. The green arrow points from the first center to the second.*

For two distinct points in the plane, once we fix the first point and the distance between them, all that remains to choose is the direction from the first to the second. The first two choices range over contractible spaces $\mathbb R^2$ and $(0,\infty)$, while the direction ranges over a circle. Thus

$$
\mathbb E_1(n)\simeq\Sigma_n,\qquad
\mathbb E_2(2)\simeq S^1.
$$

Taking the product of each little cube with $(0,1)$ gives a map from $\mathbb E_k$ to $\mathbb E_{k+1}$. The colimit of these maps is the commutative operad $\mathbb E_\infty$, with contractible operation animae in every arity. In the notation of the definition, we may take the commutative operad to be the identity functor

$$
\mathrm{id}\colon\mathsf{Fin}_*\longrightarrow\mathsf{Fin}_*.
$$

This operad has just one color and exactly one morphism over each grouping.

For a one-color operad the animae of operations in all arities, with permutations of the inputs, form a [[symmetric-sequence|symmetric sequence]]. Substitution gives it the structure of an associative algebra for the composition product.

## Properties

**Algebras over an operad.** Let $q\colon\mathcal C^\otimes\to\mathsf{Fin}_*$ exhibit a symmetric monoidal category $\mathcal C$. An $\mathcal O$-algebra interprets the colors of $\mathcal O$ as objects of $\mathcal C$ and its operations as morphisms acting on these objects.

More precisely, an **$\mathcal O$-algebra** is a functor $D$ in the commutative triangle below that carries $p$-cocartesian lifts of inert maps to $q$-cocartesian arrows.

![The functor D from the operad to the symmetric monoidal category commutes with the projections to finite pointed sets.](#fig-alg)
*Since $D$ preserves the cocartesian lifts of projections, we can identify $D(x_1,\ldots,x_n)$ with $(Dx_1,\ldots,Dx_n)$.*

By the universal property of the tensor product, an operation $\phi\in\mathcal O(x_1,\ldots,x_n;y)$ then gives a morphism in $\mathcal C$

$$
D\phi\colon Dx_1\otimes\cdots\otimes Dx_n\longrightarrow Dy.
$$

For example, $\mathbb E_1$-algebras are associative algebras and $\mathbb E_\infty$-algebras are commutative algebras. Two little intervals on a line can occur in either order, corresponding to the two orders of multiplication. In the commutative operad the two orders give the same operation.

**Iterated algebras.** We can take tensor products of $\mathcal O$-algebras one color at a time. For two $\mathcal O$-algebras $D,D'$ in $\mathcal C$, put

$$
(D\otimes D')(x)=Dx\otimes D'x.
$$

For a binary operation $\phi\in\mathcal O(x,y;z)$, we define $(D\otimes D')\phi$ by grouping the inputs of $D\phi$ together and those of $D'\phi$ together.

![The middle factors trade places so that the two blue inputs feed into Dφ and the two green inputs into D′φ.](#fig-shuffle)
*The crossing uses the symmetry of $\mathcal C$ to interchange $D'x$ and $Dy$ before we apply $D\phi\otimes D'\phi$.*

Grouping the inputs by algebra and applying the operations separately in each arity gives $\operatorname{Alg}_{\mathcal O}(\mathcal C)$ a symmetric monoidal structure. For another symmetric operad $\mathcal P$, we can now form $\mathcal P$-algebras in this category. The Boardman–Vogt tensor product of operads combines these two steps into one.

$$
\begin{aligned}
&\operatorname{Alg}_{\mathcal P}(\operatorname{Alg}_{\mathcal O}(\mathcal C))\\
&\quad\simeq\operatorname{Alg}_{\mathcal P\otimes_{\mathrm{BV}}\mathcal O}(\mathcal C).
\end{aligned}
$$

By Dunn–Lurie additivity, $\mathbb E_m\otimes_{\mathrm{BV}}\mathbb E_n\simeq\mathbb E_{m+n}$. In particular, an associative algebra in associative algebras gives an $\mathbb E_2$-algebra.

**Truncation.** Suppose the mapping animae of $\mathcal C$ are $(r-1)$-truncated for some $r\ge1$. If $k\ge r+1$, every $\mathbb E_k(n)$ is $(k-2)$-connected and hence has contractible $(r-1)$-truncation. Restriction therefore gives an equivalence

$$
\operatorname{CAlg}(\mathcal C)\xrightarrow{\ \sim\ }
\operatorname{Alg}_{\mathbb E_k}(\mathcal C).
$$

For example, in an ordinary symmetric monoidal category the mapping animae are discrete. Taking $r=1$ and $k=2$, we find that an associative algebra in associative algebras amounts to a commutative algebra.

**The Eckmann–Hilton argument.** In sets, an associative algebra is a monoid. To make a monoid $(B,\ast)$ into a monoid object in the category of monoids, both the new multiplication $\diamond\colon B\times B\to B$ and its unit map $\{\bullet\}\to B$ must be monoid homomorphisms.

Since the unit map preserves the unit, the two multiplications have a common unit $e$. The operation $\ast$ on $B\times B$ is computed componentwise. The requirement that $\diamond$ preserve this operation gives the interchange law

$$
(a\ast b)\diamond(c\ast d)
=(a\diamond c)\ast(b\diamond d).
$$

Put $a,b$ in the first row and $c,d$ in the second. Use $\ast$ along rows and $\diamond$ down columns. The interchange law says that we get the same result whether we start with the rows or the columns.

![The left grid has x and y on the main diagonal and units elsewhere. The right grid has x at the top right and y at the bottom left. Only the order of the column products changes.](#fig-interchange)
*Each row contains a unit, so the row products are $x,y$ in both grids. The column products are $x,y$ on the left and $y,x$ on the right.*

The left grid shows that the two multiplications agree. The right grid then shows that this common multiplication is commutative.

## Connections

**Loop spaces.** In animae with the cartesian product, an $\mathbb E_k$-algebra is [[grouplike|grouplike]] if multiplication makes its $\pi_0$ a group. For $k\ge1$ the May recognition theorem gives an equivalence $X\mapsto\Omega^kX$ from $(k-1)$-connected pointed animae to grouplike $\mathbb E_k$-algebras. Grouplike $\mathbb E_\infty$-algebras correspond to connective [[spectrum|spectra]].

**Ring spectra.** Return to $A=\operatorname{Mat}_d(F)$ with $d\ge2$. Can the $\mathbb E_1$-multiplication induced by matrix multiplication on the [[eilenberg-maclane-spectrum|Eilenberg–MacLane spectrum]] $HA$ extend to an $\mathbb E_2$-multiplication?

Interchanging two little squares in the plane gives a path in $\mathbb E_2(2)$ from an operation to its transposition. An extension would make multiplication homotopic to its opposite, forcing the product on $\pi_0(HA)=A$ to be commutative. The two matrices in the opening example rule this out.

If we instead regard any $\mathbb E_1$-ring spectrum $R$ as a bimodule over itself, its endomorphism spectrum

$$
\operatorname{End}_{R\otimes R^{\mathrm{op}}}(R)
$$

carries a natural $\mathbb E_2$-multiplication. This is the associative case of the higher Deligne conjecture.

## Supplements

### What are the two Segal conditions for an operad over an arbitrary algebraic pattern?

For an [[algebraic-pattern|algebraic pattern]] $\mathcal P$, let $I_P$ be the category of inert maps from $P$ to elementary objects. Following Basic Concepts in Higher Algebra, a $\mathcal P$-operad is a weak Segal fibration $p\colon\mathcal O^\otimes\to\mathcal P$ in the sense of Chu and Haugseng.

Write $\mathcal O_P$ for the fiber over $P$. First require every inert map $\rho\colon P\to Q$ to admit a $p$-cocartesian lift $x\to\rho_!x$ from each $x\in\mathcal O_P$. Choose these lifts coherently for the whole diagram of elementary projections out of $P$.

For example, a morphism from $\rho$ to $\rho'$ in $I_P$ consists of an inert map $\sigma\colon E\to E'$ and a homotopy $\sigma\rho\simeq\rho'$.

![The two elementary projections below are related by an inert map. Their cocartesian lifts above form a compatible triangle.](#fig-compatible)
*The homotopy making the lower triangle commute lifts to the upper triangle, giving $\sigma_!(\rho_!x)\simeq\rho'_!x$.*

The functor $\sigma_!$ gives the transition map between fibers. Postcomposition with $\widetilde\sigma$ gives the corresponding map between mapping animae, using the specified homotopy to identify the composites in the base. The two Segal conditions use these transition maps to form limits.

---

1. **Fibers.** Taking components along the elementary projections gives an equivalence
$$
\mathcal O_P\xrightarrow{\ \sim\ }\lim_{(\rho\colon P\to E)\in I_P}\mathcal O_E.
$$
This specifies how the components recover objects and arrows in the fiber.

2. **Mapping animae.** Fix $u\colon Q\to P$, $y\in\mathcal O_Q$ and $x\in\mathcal O_P$. Write $\operatorname{Map}^u(y,x)$ for the fiber of $\operatorname{Map}_{\mathcal O^\otimes}(y,x)\to\operatorname{Map}_{\mathcal P}(Q,P)$ at $u$. Composition with the lifts $x\to\rho_!x$ must induce an equivalence
$$
\operatorname{Map}^u(y,x)\longrightarrow\lim_{\rho\in I_P}\operatorname{Map}^{\rho u}(y,\rho_!x).
$$
Even if $u$ is not an identity, we can specify an arrow over it one output at a time. The limit records the required compatibilities.

For $\mathcal P=\mathsf{Comm}$ and $P=\langle n\rangle$, $I_P$ is discrete with $n$ projections. For $\mathcal P=\mathsf{Assoc}$ and $P=[n]$, the $n$ projections select the consecutive edges. Both limits reduce to $n$-fold products in either case. The associative pattern groups consecutive blocks of inputs, while the commutative pattern allows arbitrary groupings.

# 图源 / Figure sources

```tikz fig-boxes
\begin{tikzpicture}[x=.041cm,y=.041cm,>={Stealth[length=4.4pt,width=3.7pt,inset=.9pt]},line cap=round,line join=round,font=\large]
\definecolor{ink}{HTML}{073768}
\definecolor{slate}{HTML}{4F6577}
\definecolor{jade}{HTML}{067565}
\definecolor{rust}{HTML}{B34C20}
\definecolor{rule}{HTML}{C5D3DC}
\foreach \t/\w/\h in {0/2/32,62/2/8,124/8/8,188/5/20}{
\begin{scope}[shift={(\t,0)}]
 \fill[slate!3] (30,0) rectangle (70,100);
 \draw[slate,line width=.66pt] (30,0)--(70,0) (30,100)--(70,100);
 \foreach \y in {34,66}{\draw[rule,dashed,line width=.54pt] (30,\y)--(70,\y);}
 \draw[ink,fill=ink!12,line width=.79pt] (47-\w,34-\h) rectangle (47+\w,34+\h);
 \draw[jade,fill=jade!12,line width=.79pt] (53-\w,66-\h) rectangle (53+\w,66+\h);
 \fill[ink] (47,34) circle[radius=1.42pt];
 \fill[jade] (53,66) circle[radius=1.42pt];
 \ifnum\t=188
   \fill[rust] (48,46) rectangle (52,54);
   \draw[rust,line width=.8pt] (50,50) circle[radius=.38cm];
   \node[rust,below=4pt] at (50,0){$(\w,\h)$};
 \else
   \node[ink,below=4pt] at (50,0){$(\w,\h)$};
 \fi
\end{scope}}
\foreach \t in {73,135}{\draw[->,slate,line width=.99pt] (\t,50)--(\t+16,50);}
\draw[rule,dash pattern=on 2pt off 2pt,line width=.8pt] (206,-13)--(206,100);
\end{tikzpicture}
```

```tikz fig-interchange
\begin{tikzpicture}[>={Stealth[length=4.4pt,width=3.7pt,inset=.9pt]},line cap=round,line join=round,font=\large]
\definecolor{ink}{HTML}{073768}
\definecolor{slate}{HTML}{4F6577}
\definecolor{jade}{HTML}{067565}
\definecolor{rust}{HTML}{B34C20}
\definecolor{rule}{HTML}{C5D3DC}
\tikzset{sh/.style={line width=.91pt,->},op/.style={font=\large},el/.style={minimum width=.76cm,minimum height=.76cm,rounded corners=1.5pt,inner sep=0pt,fill=ink!5,text=ink}}
\foreach \offset/\a/\b/\c/\d/\u/\v in {0/x/e/e/y/x/y,4.7/e/x/y/e/y/x}{
\begin{scope}[xshift=\offset cm]
  \draw[rule,line width=.77pt] (-.51,-.53)--(1.57,-.53) (.53,.51)--(.53,-1.57);
  \draw[slate,line width=.82pt,rounded corners=1.7pt] (-.51,.51) rectangle (1.57,-1.57);
  \foreach \x/\y/\letter in {0/0/\a,1.06/0/\b,0/-1.06/\c,1.06/-1.06/\d}{\node[slate] at (\x,\y) {$\letter$};}
  \draw[sh,ink] (1.76,0)--(2.63,0);
  \draw[sh,ink] (1.76,-1.06)--(2.63,-1.06);
  \node[ink,op] at (2.19,-.53) {$\ast$};
  \node[el] at (3.16,0) {$x$};
  \node[el] at (3.16,-1.06) {$y$};
  \node[jade,op] at (3.16,-.53) {$\diamond$};
  \draw[sh,jade] (0,-1.76)--(0,-2.63);
  \draw[sh,jade] (1.06,-1.76)--(1.06,-2.63);
  \node[jade,op] at (.53,-2.19){$\diamond$};
  \node[el,fill=jade!6,text=jade] at (0,-3.16){$\u$};
  \node[el,fill=jade!6,text=jade] at (1.06,-3.16){$\v$};
  \node[ink,op] at (.53,-3.16){$\ast$};
  \draw[jade,sh] (3.16,-1.68)--(3.16,-2.68);
  \draw[ink,sh] (1.68,-3.16)--(2.68,-3.16);
  \node[slate,fill=slate!5,draw=rule,rounded corners=2pt,inner sep=3.5pt] at (3.16,-3.16) {$=$};
  \node at (1.48,-4.20) {$ {\color{jade}x\diamond y}={\color{ink}\u\ast\v}$};
\end{scope}}
\draw[rule,dashed,line width=.7pt] (3.86,.52)--(3.86,-4.50);
\end{tikzpicture}
```

```tikz fig-order
\begin{tikzpicture}[>={Stealth[length=4.4pt,width=3.7pt,inset=0.9pt]},line cap=round,font=\large,
     blank/.style={circle,fill=white,draw=ink,inner sep=2.3pt,line width=.88pt},
     dotM/.style={circle,fill=jade,draw=jade,inner sep=2.5pt,line width=.88pt},
     base/.style={circle,fill=slate,draw=slate,inner sep=2.35pt,line width=.80pt},
     edge/.style={ink,line width=1.45pt}, act/.style={jade,line width=1.26pt},
     arr/.style={->,line width=.93pt,slate,shorten <=1.4pt,shorten >=1.4pt},
     ord/.style={below=3pt,font=\normalsize,slate}]
\definecolor{ink}{HTML}{073768}
\definecolor{slate}{HTML}{4F6577}
\definecolor{jade}{HTML}{067565}
\definecolor{rust}{HTML}{B34C20}
\definecolor{rule}{HTML}{D3DEE1}
\tikzset{op/.style={draw=ink,fill=ink!5,rounded corners=3pt,minimum height=21pt,minimum width=35pt,line width=.95pt,inner sep=1.3pt,text=ink},
 use/.style={op,draw=jade,fill=jade!6,text=jade},
 linkA/.style={ink,line width=.88pt,->,shorten >=1.75pt},linkM/.style={jade,line width=.88pt,->,shorten >=1.75pt}}
\draw[rule,dashed] (4.5,.15)--(4.5,-4.61);
\foreach \x/\u/\v in {0/{\mu}/ab,5.2/{\mu^{\mathrm{op}}}/ba}{
\begin{scope}[xshift=\x cm]
\node[ink] (a) at (0,0) {$a$};
\node[ink] (b) at (1.9,0) {$b$};
\node[jade] (m) at (3.8,0) {$m$};
\node[op] (mu) at (.95,-1.36) {$\u$};
\node[use] (l) at (2.375,-3.32) {$\lambda$};
\node[jade] (v) at (2.375,-4.52) {$(\v)m$};
\draw[linkA] (a.south) .. controls +(0,-.26) and +(0,.25) .. (.635,-.69) -- ([xshift=-9pt]mu.north);
\draw[linkA] (b.south) .. controls +(0,-.26) and +(0,.25) .. (1.265,-.69) -- ([xshift=9pt]mu.north);
\draw[linkA] (mu.south) .. controls +(0,-.48) and +(0,.5) .. (2.059,-2.57) -- ([xshift=-9pt]l.north);
\node[ink] at (1.08,-2.4) {$\v$};
\draw[linkM] (m.south)--(3.8,-1.73) .. controls +(0,-.48) and +(0,.5) .. (2.691,-2.57) -- ([xshift=9pt]l.north);
\draw[linkM] (l.south)--(v.north);
\end{scope}}
\end{tikzpicture}
```

```tikz fig-groups
\begin{tikzpicture}[>={Stealth[length=4.4pt,width=3.7pt,inset=0.9pt]},line cap=round,font=\large,
     blank/.style={circle,fill=white,draw=ink,inner sep=2.3pt,line width=.88pt},
     dotM/.style={circle,fill=jade,draw=jade,inner sep=2.5pt,line width=.88pt},
     base/.style={circle,fill=slate,draw=slate,inner sep=2.35pt,line width=.80pt},
     edge/.style={ink,line width=1.45pt}, act/.style={jade,line width=.90pt,shorten >=1.2pt,shorten <=1.2pt},
     arr/.style={->,line width=.93pt,slate,shorten <=1.4pt,shorten >=1.4pt},
     ord/.style={below=3pt,font=\normalsize,slate}]
\definecolor{ink}{HTML}{073768}
\definecolor{slate}{HTML}{4F6577}
\definecolor{jade}{HTML}{067565}
\definecolor{rust}{HTML}{B34C20}
\definecolor{rule}{HTML}{D3DEE1}
\tikzset{src/.style={blank,inner sep=0pt,minimum size=19pt,text=ink},
 tgt/.style={src,draw=jade,text=jade,fill=jade!6},zero/.style={src,draw=slate,text=slate,fill=rule!33}}
\node[slate] at (-1.5,0) {$\langle 3\rangle$};
\node[slate] at (-1.5,-1.88) {$\langle 2\rangle$};
\draw[arr] (-1.5,-.4)-- node[left,ink] {$g$} (-1.5,-1.48);
\node[zero] (x0) at (0,0) {$0$};\node[zero] (y0) at (0,-1.88) {$0$};
\node[src] (x1) at (2,0) {$1$};\node[src] (x2) at (4,0) {$2$};
\node[tgt] (x3) at (6,0) {$3$};\node[src] (y1) at (3,-1.88) {$1$};\node[tgt] (y2) at (6,-1.88) {$2$};
\draw[arr,dashed] (x0)--(y0);
\draw[arr,ink] (x1)--(y1);\draw[arr,ink] (x2)--(y1);
\draw[arr,jade] (x3)--(y2);
\node[above=1pt,ink] at (x1.north) {$a$};
\node[above=1pt,ink] at (x2.north) {$b$};
\node[above=1pt,jade] at (x3.north) {$m$};
\node[below=1pt,ink] at (y1.south) {$\phi(a,b)$};
\node[below=1pt,jade] at (y2.south) {$\psi(m)$};
\end{tikzpicture}
```

```tikz fig-turn
\begin{tikzpicture}[>={Stealth[length=4.4pt,width=3.7pt,inset=0.9pt]},line cap=round,font=\large,
     blank/.style={circle,fill=white,draw=ink,inner sep=2.3pt,line width=.88pt},
     dotM/.style={circle,fill=jade,draw=jade,inner sep=2.5pt,line width=.88pt},
     base/.style={circle,fill=slate,draw=slate,inner sep=2.35pt,line width=.80pt},
     edge/.style={ink,line width=1.45pt}, act/.style={jade,line width=.90pt,shorten >=1.2pt,shorten <=1.2pt},
     arr/.style={->,line width=.93pt,slate,shorten <=1.4pt,shorten >=1.4pt},
     ord/.style={below=3pt,font=\normalsize,slate}]
\definecolor{ink}{HTML}{073768}
\definecolor{slate}{HTML}{4F6577}
\definecolor{jade}{HTML}{067565}
\definecolor{rust}{HTML}{B34C20}
\definecolor{rule}{HTML}{D3DEE1}
\tikzset{one/.style={draw=ink,text=ink,fill=ink!6,line width=.95pt,minimum size=16pt,inner sep=1pt,font=\normalsize},
 two/.style={one,draw=rust,text=rust,fill=rust!6}}
\foreach \x/\alpha/\theta in {0/0/{0},3.75/90/{\frac{\pi}{2}},7.5/180/{\pi}}{
\begin{scope}[xshift=\x cm]
\draw[slate,line width=.78pt] (-1.33,-1.33) rectangle (1.33,1.33);
\draw[slate,dashed] (0,0) circle(.8);
\node[one] (a) at (\alpha+180:.8) {$1$};
\node[two] (b) at (\alpha:.8) {$2$};
\draw[act,->] (a)--(b);
\node[slate,below=2pt] at (0,-1.4) {$\theta$};
\end{scope}}
\foreach \x in {1.875,5.625}{\draw[arr] (\x-.4,0)--(\x+.4,0);}
\end{tikzpicture}
```

```tikz fig-output
\begin{tikzcd}[column sep=2.6em,row sep=1.85em]
{(A,A,M)} \arrow[r,"\widetilde s"]\arrow[rr,bend left=35,"\phi_1"]\arrow[d,mapsto,"p"'] & {(A,A)} \arrow[r,dashed,"\phi"] \arrow[d,mapsto,"p"] & A \arrow[d,mapsto,"p"]\\
\langle3\rangle \arrow[r,"s"'] \arrow[rr,bend right=35,"\rho_1 g"'] & \langle2\rangle \arrow[r,"\nabla_2"'] & \langle1\rangle
\end{tikzcd}
```

```tikz fig-swap
\begin{tikzcd}[column sep=2.1em,row sep=1.8em]
{(A,A)}\arrow[r,"\widetilde\tau"]\arrow[rr,bend left=36,"\mu^{\mathrm{op}}"] \arrow[d,mapsto,"p"'] & {(A,A)} \arrow[r,"\mu"]\arrow[d,mapsto,"p"] & A\arrow[d,mapsto,"p"]\\
\langle2\rangle\arrow[r,"\tau"']\arrow[rr,bend right=36,"\nabla_2"'] & \langle2\rangle\arrow[r,"\nabla_2"'] & \langle1\rangle
\end{tikzcd}
```

```tikz fig-tensor
\begin{tikzcd}[column sep=3.5em]
V\times W \arrow[r,"u"]\arrow[d,"\otimes"'] & T \\
V\otimes_F W \arrow[ur,dashed,"\bar u"'] &
\end{tikzcd}
```

```tikz fig-cubes
\begin{tikzpicture}[x=2cm,y=2cm,font=\small,line width=.65pt]
\foreach \x in {0,1.44,2.88}{\draw (\x,0) rectangle ++(1,1);}
\draw[teal] (.06,.26) rectangle (.67,.87);
\node[teal] at (.365,.565) {$1$};
\draw (.71,.04) rectangle (.96,.29);
\node at (.835,.165) {$2$};
\node at (1.22,.5) {$\circ_1$};
\begin{scope}[shift={(1.44,0)}]
\draw[teal] (.05,.54) rectangle (.46,.95);
\node[teal] at (.255,.745) {$1$};
\draw[teal] (.54,.05) rectangle (.95,.46);
\node[teal] at (.745,.255) {$2$};
\end{scope}
\node at (2.66,.5) {$=$};
\begin{scope}[shift={(2.88,0)}]
\draw[teal,dashed,thin] (.06,.26) rectangle (.67,.87);
\draw[teal] (.0905,.5894) rectangle (.3406,.8395);
\node[teal] at (.21555,.71445) {$1$};
\draw[teal] (.3894,.2905) rectangle (.6395,.5406);
\node[teal] at (.51445,.41555) {$2$};
\draw (.71,.04) rectangle (.96,.29);
\node at (.835,.165) {$3$};
\end{scope}
\end{tikzpicture}
```

```tikz fig-compatible
\begin{tikzcd}[column sep=2.5em,row sep=1.95em]
 x\arrow[r,"\widetilde\rho"]\arrow[rr,bend left=38,"{\widetilde{\rho'}}"]\arrow[d,mapsto,"p"'] &
 \rho_!x\arrow[r,"{\widetilde\sigma}"]\arrow[d,mapsto,"p"] &
 \rho'_!x\arrow[d,mapsto,"p"]\\
 P\arrow[r,"\rho"']\arrow[rr,bend right=38,"{\rho'}"'] & E\arrow[r,"\sigma"'] & E'
\end{tikzcd}
```

```tikz fig-shuffle
\begin{tikzpicture}[>={Stealth[length=4.4pt,width=3.7pt,inset=.9pt]},line cap=round,font=\large,
op/.style={draw=ink,fill=ink!5,rounded corners=3pt,minimum height=21pt,minimum width=56pt,line width=.95pt,inner sep=1.3pt,text=ink},
use/.style={op,draw=jade,fill=jade!6,text=jade},
linkA/.style={ink,line width=.88pt,->,shorten >=1.75pt},linkM/.style={jade,line width=.88pt,->,shorten >=1.75pt}]
\definecolor{ink}{HTML}{073768}
\definecolor{jade}{HTML}{067565}
\definecolor{slate}{HTML}{4F6577}
\node[ink] (a) at (0,0) {$Dx$};
\node[jade] (b) at (2.25,0) {$D'x$};
\node[ink] (c) at (5.1,0) {$Dy$};
\node[jade] (d) at (7.35,0) {$D'y$};
\foreach \x in {1.125,3.675,6.225}{\node[slate] at (\x,0) {$\otimes$};}
\node[op] (u) at (1.125,-2.34) {$D\phi$};
\node[use] (v) at (6.225,-2.34) {$D'\phi$};
\node[ink] (e) at (2.74,-4) {$Dz$};
\node[jade] (f) at (4.61,-4) {$D'z$};
\node[slate] at (3.675,-4) {$\otimes$};
\draw[linkA] (a.south) .. controls +(0,-.58) and +(0,.58).. (.61,-1.55)--([xshift=-.515cm]u.north);
\draw[linkM] (d.south) .. controls +(0,-.58) and +(0,.58).. (6.74,-1.55)--([xshift=.515cm]v.north);
\draw[linkM] (b.south) .. controls +(0,-.82) and +(0,.82).. (5.71,-1.55)--([xshift=-.515cm]v.north);
\fill[white] (3.46,-.74) rectangle (3.89,-1.05);
\draw[linkA] (c.south) .. controls +(0,-.82) and +(0,.82).. (1.64,-1.55)--([xshift=.515cm]u.north);
\draw[linkA] (u.south) .. controls +(0,-.38) and +(0,.38).. (2.74,-3.41)--(e.north);
\draw[linkM] (v.south) .. controls +(0,-.38) and +(0,.38).. (4.61,-3.41)--(f.north);
\end{tikzpicture}
```

```tikz fig-alg
\begin{tikzcd}[column sep=1.2em,row sep=1.8em]
\mathcal O^\otimes \arrow[rr,"D"]\arrow[dr,"p"'] && \mathcal C^\otimes \arrow[dl,"q"]\\
&\mathsf{Fin}_*&
\end{tikzcd}
```

```tikz fig-1 zh
\begin{tikzcd}[column sep=4.0em, row sep=2.4em]
x_i \arrow[d, mapsto, "p"'] & (x_1,\ldots,x_n) \arrow[l, "{\widetilde\rho_i\ \text{（$p$-推出）}}"'] \arrow[r, "{\phi}"] \arrow[d,mapsto,"p"] & y \arrow[d,mapsto,"p"] \\
\langle 1\rangle & \langle n\rangle \arrow[l, "{\rho_i\ \text{（惰性）}}"] \arrow[r, "{\nabla_n\ \text{（活性）}}"'] & \langle 1\rangle
\end{tikzcd}
```

```tikz fig-1 en
\begin{tikzcd}[column sep=4.0em, row sep=2.4em]
x_i \arrow[d, mapsto, "p"'] & (x_1,\ldots,x_n) \arrow[l, "{\widetilde\rho_i\ \text{($p$-cocart.)}}"'] \arrow[r, "{\phi}"] \arrow[d,mapsto,"p"] & y \arrow[d,mapsto,"p"] \\
\langle 1\rangle & \langle n\rangle \arrow[l, "{\rho_i\ \text{(inert)}}"] \arrow[r, "{\nabla_n\ \text{(active)}}"'] & \langle 1\rangle
\end{tikzcd}
```
