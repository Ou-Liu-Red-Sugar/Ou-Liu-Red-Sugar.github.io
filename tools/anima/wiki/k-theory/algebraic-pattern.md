+++
order = 9
catalog_order = 629
related = ["operad", "monad-and-barr-beck", "kan-extension", "segal-condition", "orthogonality-and-lifting", "simplicial-object", "symmetric-monoidal-category"]
keywords = ["交换模式", "结合模式", "左模模式", "LM", "left module pattern", "交换代数上的模模式", "CM", "modules over a commutative algebra", "Segal 对象", "Segal object", "惰性态射", "活性态射", "基本对象", "inert map", "active map", "Comm", "Assoc"]
passages = [
  { url = "/notes/basic-concepts-on-higher-algebra/#segal-object", order = 31 },
]

[[sources]]
collection = "notes"
url = "/zh/notes/basic-concepts-on-higher-algebra/#segal-object"
url_en = "/en/notes/basic-concepts-on-higher-algebra/#segal-object"
zh = "高阶代数的基本概念"
en = "Basic Concepts in Higher Algebra"

[[references]]
author = "Hongyi Chu and Rune Haugseng"
title = "Homotopy-coherent algebra via Segal conditions"
url = "https://arxiv.org/pdf/1907.03977"
lang = "en"
locators = [{ locator = "§2, Definitions 2.1 and 2.7, Lemma 2.9, Examples 3.1–3.3" }]

[[references]]
author = "Hongyi Chu and Rune Haugseng"
title = "Free algebras through Day convolution"
url = "https://arxiv.org/pdf/2006.08269"
lang = "en"
locators = [{ locator = "Example 10.7, pp. 35–36" }]

[[references]]
author = "Jacob Lurie"
title = "Higher Algebra"
url = "https://people.math.harvard.edu/~lurie/papers/HA.pdf"
lang = "en"
locators = [{ locator = "Construction 4.2.2.6 and Remark 4.2.2.8, pp. 514–515" }]
+++

# 代数模式

**代数模式**提供了一种用函子描述代数结构的办法。比如，幺半群和交换幺半群都有乘法和单位元。若都用函子来描述，交换律体现在哪里？

**结合模式 $\mathsf{Assoc}$.** 设 $A$ 是幺半群。给定 $a,b\in A$，我们可以取出其中一项，也可以把两项相乘。把 $a,b$ 依次放在两条相邻的边上，这三个从 $A^2$ 到 $A$ 的映射就都可以通过选取顶点来描述。

![在顶点零、一、二中选相邻两点得到一个因子，选首尾得到乘积。](#fig-pairs)
*选 $0,1$ 或 $1,2$ 给出两个投影。选 $0,2$ 时，两条边合成一条。*

一般地，把 $n$ 个因子放在 $[n]=\{0,\ldots,n\}$ 的 $n$ 条相邻边上。从左到右选一列分界点，把相邻两个分界点之间的因子按原来的次序相乘。若两次选中同一顶点，这一段就是空的，空积取单位元。第一个分界点以前和最后一个分界点以后的因子都舍去。

选取 $r+1$ 个分界点用的是保序映射 $[r]\to[n]$，它给出的运算却从 $n$ 项变到 $r$ 项。因此我们取单形范畴的反范畴

$$
\mathsf{Assoc}=\mathbb{\Delta}^{\mathrm{op}}.
$$

**交换模式 $\mathsf{Comm}$.** 若乘法还满足交换律，我们就可以把任意几项放在一起相乘。比如，先把第一项和第三项相乘，单独留下第二项。这样的分组就无法用连续区间表示。

这时只须指明每个输入送到哪个输出。分别给输入和输出编号，再各添一个基点 $0$，用来接收舍去的输入。记 $\langle n\rangle=\{0,1,\ldots,n\}$，取有限带点集和保基点映射组成的范畴

$$
\mathsf{Comm}=\mathsf{Fin}_*.
$$

把送到同一非零位置的输入相乘，空积取单位元。下图用同一组输入比较三种保基点映射。

![每行的输入依次为 x₁、x₂、x₃。第一行交换后两项，第二行把第二项送到基点，第三行将前两项合为一项。](#fig-1)
*数字是位置的编号，下方写着各位置上的元素。$\tau_{23}$ 交换后两项，$f$ 舍去第二项，$g$ 把前两项相乘。图据《高阶代数的基本概念》改绘。*

要把第一项和第三项相乘，单独留下第二项，只须先按 $\tau_{23}$ 交换后两项，再按 $g$ 分组。

$$
(x_1,x_2,x_3)\longmapsto(x_1x_3,x_2).
$$

**两个 Segal 条件.** 结合模式和交换模式都能从 $n$ 项输入中取出第 $i$ 项。前者选取第 $i$ 条边，后者只把 $i$ 送到 $1$，其余各项都送到基点。将这两种投影分别记作

$$
p_i\colon[n]\longrightarrow[1],\qquad
\rho_i\colon\langle n\rangle\longrightarrow\langle1\rangle.
$$

设 $\mathcal C$ 有有限积。我们想用函子 $X\colon\mathsf{Assoc}\to\mathcal C$ 描述 $X([1])$ 上的乘法。这样一来，$X([n])$ 就应当表示 $n$ 个因子。换句话说，由各个投影取出的 $n$ 项应能还原整组输入。对函子 $Y\colon\mathsf{Comm}\to\mathcal C$ 也有同样的要求。这就是两种模式各自的 [[segal-condition|Segal 条件]]。

$$
\begin{aligned}
X([n])&\xrightarrow[\sim]{(X(p_i))_i} X([1])^n,\\
Y(\langle n\rangle)&\xrightarrow[\sim]{(Y(\rho_i))_i} Y(\langle1\rangle)^n.
\end{aligned}
$$

这两式都包括 $n=0$ 的情形，此时右边的空积是终对象。分别把 $X([1])$ 和 $Y(\langle1\rangle)$ 记作 $A$。取 $n=2$，在结合模式里合并两条边，或在交换模式里把两个输入送到同一个输出，都给出乘法 $\mu\colon A^2\to A$。那么，交换模式里多了什么关系，迫使乘法满足交换律？

这次只取两个输入。记交换它们的置换为 $\tau$，把它们都送到 $1$ 的映射为 $\nabla_2$。交换后再合并，得到的仍是 $\nabla_2$。

![左图交换两个输入再合并，复合仍是原来的合并映射。右图是函子 Y 作用后的乘法三角。](#fig-comm)
*由于 $\tau$ 交换了两个投影，在上述 Segal 等价下，$Y(\tau)$ 就是交换两个因子的映射 $\sigma$。右图给出从 $\mu\sigma$ 到 $\mu$ 的同伦，其中 $\mu=Y(\nabla_2)$。*

在集合范畴中，这个同伦就是等式 $ba=ab$。而在 $\mathsf{Assoc}$ 里，保序映射不能把两条边对调，因而也就没有这张三角形所给的约束。比如，方阵乘法可以用 $\mathsf{Assoc}$ 来描述。

两种模式都有选取输入和对输入做运算的态射。一般的态射先选出要用的输入，再把它们分组相乘。我们把这两步分别称作惰性态射和活性态射，把用来表示单项的 $[1]$ 和 $\langle1\rangle$ 称作各自模式中的基本对象。把这三项数据抽象出来，就得到代数模式的定义。

## 定义

**代数模式**由范畴 $\mathcal P$、其上的分解系统 $(\mathcal P^{\mathrm{int}},\mathcal P^{\mathrm{act}})$ 和 $\mathcal P^{\mathrm{int}}$ 的满子范畴 $\mathcal P^{\mathrm{el}}$ 组成。这两类态射依次称为**惰性态射**（inert）和**活性态射**（active）。$\mathcal P^{\mathrm{el}}$ 中的对象称为**基本对象**（elementary object）。

这里的分解系统要求每个态射都能分解成先惰性、后活性的两个态射。惰性态射恰好是与所有活性态射[[orthogonality-and-lifting|左正交]]的态射，活性态射恰好是与所有惰性态射右正交的态射。

从 $P\in\mathcal P$ 到基本对象的惰性态射组成范畴

$$
I_P=\mathcal P^{\mathrm{int}}_{P/}
\times_{\mathcal P^{\mathrm{int}}}\mathcal P^{\mathrm{el}}.
$$

设对每个 $P$，范畴 $\mathcal C$ 都有 $I_P$ 形极限。若函子 $X\colon\mathcal P\to\mathcal C$ 对每个 $P$ 都满足 Segal 条件，即各个 $X(\rho)$ 诱导的下述映射是等价，就称 $X$ 为 **Segal $\mathcal P$-对象**。

$$
X(P)\xrightarrow{\ \sim\ }
\lim_{(\rho\colon P\to E)\in I_P}X(E).
$$

## 例子

**结合模式.** 设 $\theta\colon[r]\to[n]$ 是保序映射，考虑 $\mathsf{Assoc}=\mathbb{\Delta}^{\mathrm{op}}$ 中的 $\theta^{\mathrm{op}}\colon[n]\to[r]$。若 $\theta$ 是连续区间的包含映射，就称 $\theta^{\mathrm{op}}$ 为惰性的。若 $\theta$ 保持两个端点，就称 $\theta^{\mathrm{op}}$ 为活性的。

任意 $\theta^{\mathrm{op}}$ 都先截取从 $\theta(0)$ 到 $\theta(r)$ 的连续区间，再将这个区间分成 $r$ 段。例如，把 $(a,b,c,d)$ 送到 $(bc,d)$ 的态射分解如下。

![先取第 2 至 4 条边，再将前两条合并，得到 bc 和 d。](#fig-interval)
*标号列出每一步保留的顶点。在选出的区间中重新从 $0$ 编号，所以第二步选的是 $0,2,3$。*

取 $[1]$ 为唯一的基本对象。从 $[n]$ 到 $[1]$ 的惰性态射恰好是选取各条边的 $p_i$，故得到引言中的第一个 Segal 条件。取 $n=0$ 时，空积给出 $X([0])\simeq *$。保序映射可以重复选取一个顶点，这时出现的空段就给出单位元。

$$
e\colon *\simeq X([0])\longrightarrow X([1])=A.
$$

三项相乘时，选 $0,2,3$ 是先把前两项相乘，选 $0,1,3$ 则是先把后两项相乘。接下来都只取首尾两个顶点，因而两次选取的复合相同。

![结合律方块比较两种合并次序，单位律三角形在左侧插入单位。](#fig-laws)
*左图中两条复合都对应于从 $[3]$ 中选出 $0,3$。右图中重复选取起点，再取首尾，相当于什么都不改。*

在集合中，左图就是结合律，右图给出左单位律，重复选取终点同样给出右单位律。在一般范畴中，$X$ 的函子性还给出多次分段所需的相容同伦。

**交换模式.** 考虑 $\mathsf{Comm}=\mathsf{Fin}_*$ 中的保基点映射 $h\colon\langle m\rangle\to\langle n\rangle$。$h$ 是惰性的，指每个非基点输出恰有一个原像。$h$ 是活性的，指 $h^{-1}(0)=\{0\}$。取 $\langle1\rangle$ 为唯一的基本对象。从 $\langle n\rangle$ 到它的惰性态射正是各个 $\rho_i$，故得到引言中的第二个 Segal 条件。

要分解 $h$，先选出像不为 $0$ 的输入，再把它们送到指定的输出。例如，要从三项中选出第一项和第三项相乘，可以先沿引言图中的 $f$ 取出这两项，再沿 $\nabla_2$ 相乘。

![从三项先选出两项再合为一项，复合将第二项送到基点。](#fig-factor)
*复合 $h$ 的值为 $h(1)=h(3)=1$，$h(2)=0$。*

同结合模式一样，空组给出单位元，分组相乘给出结合律。加上引言里的交换律，就从每个集合值 Segal $\mathsf{Comm}$-对象得到了一个交换幺半群 $A$。

反过来，给定交换幺半群 $A$，取 $Y(\langle n\rangle)=A^n$。对每个保基点映射 $h$，沿各个非零位置的纤维相乘。

$$
Y(h)(x_1,\ldots,x_m)_j=\prod_{h(i)=j}x_i,\qquad 1\le j\le n.
$$

空积取单位元。由结合律和交换律，先在小组内相乘再合并，与直接按复合映射分组相乘的结果相同。这就给出了一个函子。它把各个 $\rho_i$ 送到坐标投影，故满足 Segal 条件。

**左模模式.** 设 $k$ 为域，取 $A=\operatorname{Mat}_d(k)$，$M=k^d$。回到结合模式里的两条边，把矩阵 $a,b\in A$ 依次放在上面。选取顶点 $0,1$ 就只留下 $a$。现在我们还想让矩阵作用在列向量 $m\in M$ 上。把 $m$ 放在末点 $2$，再选一次 $0,1$。

![上排由两条边和末点上的向量变为一条边和新的末点向量，下排只取第一条边。](#fig-selection)
*橙圈标出选取的顶点。沿竖直方向的投影 $\mathrm{pr}$ 忘掉末点上的向量。无论先选点还是先忘掉向量，右下角的边上都只剩 $a$。*

上排的 $bm$ 是怎么来的？我们选了 $0,1$，新的末点就落在原来的顶点 $1$ 上。从这里到原来的末点 $2$ 还有一条边，边上是 $b$。让 $b$ 作用在 $m$ 上，就得到新末点上的向量 $bm$。

两排选取的都是顶点 $0,1$。上排的态射用到了 $a,b,m$ 三个输入，是活性的。下排的态射只取出第一条边上的 $a$，是惰性的。

若改选 $0,2$，两条边合成一条，末点上的 $m$ 不变。在这两种情形下，接着只选起点 $0$，就让剩下的矩阵作用在新末点的向量上。

![先乘矩阵再作用，或先让第二个矩阵作用在向量上，再让第一个矩阵作用。](#fig-action)
*记矩阵乘法为 $\mu$，矩阵对向量的作用为 $\lambda$。两条路的复合都是从 $[2]$ 中只选顶点 $0$，方块的交换性正是 $(ab)m=a(bm)$。*

一般地，设 $A$ 是域 $k$ 上的结合代数，$M$ 是左 $A$-模。把 $a_1,\ldots,a_n\in A$ 依次放在 $[n]$ 的 $n$ 个相邻区间上，再把 $m\in M$ 放在末点 $n$，就能在同一个 $[n]$ 上表示 $A^n\times M$ 中的元素。

![同一串边，末点带有模元素时记作 V_n，忘掉它得到 U_n。](#fig-lm)
*上排的 $V_n$ 有 $n$ 条边，末点上还有 $m$。忘掉 $m$ 就得到下排的 $U_n$。*

选好分界点以后，仍将相邻两个分界点之间的因子按原次序相乘。如果保留模元素，就让最后一个分界点以后的因子从右到左依次作用在 $m$ 上。忘掉模元素对各段的乘积没有影响。因此，怎样分段和是否忘掉模元素可以独立决定，先做哪一步都一样。

分段由 $\mathbb{\Delta}^{\mathrm{op}}$ 记录，是否保留模元素由范畴 $[1]$ 记录，其中 $0\to1$ 表示忘掉模元素。取这两个范畴的积，就得到**左模模式**的底层范畴。

$$
\begin{aligned}
\mathsf{LM}&=\mathbb{\Delta}^{\mathrm{op}}\times[1],\\
V_n&=([n],0),\qquad U_n=([n],1).
\end{aligned}
$$

忘掉模元素，再取一条边，就得到 $U_1$。只取带有模元素的末点，就得到 $V_0$。这就是左模模式的两个基本对象。从 $V_n$ 到它们的惰性态射共有 $n+1$ 条，分别选出 $n$ 条边和一个末点。从 $U_n$ 出发则只能选边。

上述分段乘法与模作用给出函子 $Z\colon\mathsf{LM}\to\mathsf{Set}$。由于这两种投影恰好取出了所有分量，$Z$ 满足 Segal 条件。

$$
\begin{aligned}
Z(U_n)&\simeq Z(U_1)^n=A^n,\\
Z(V_n)&\simeq Z(U_1)^n\times Z(V_0)=A^n\times M.
\end{aligned}
$$

**交换代数上的模模式.** 若 $A$ 还是交换代数，那么 $a,b\in A$ 作用在 $m\in M$ 上时，谁先谁后都不影响结果。

$$
b(am)=(ba)m=(ab)m=a(bm).
$$

因此我们又可以像在交换模式中那样任意分组了。不过，一旦打乱次序，怎样认出哪一项是模的元素？比如，把 $m$ 放在 $a,b$ 之间，对这三项用引言中的 $f$ 和 $g$。

![左边将第二项 m 送到基点，只留下 a 和 b。右边将 a 和 m 送到第一项，得到 am 和 b。](#fig-positions)
*绿色实点标出模元素的位置。左边 $f$ 舍去 $m$，得到 $(a,b)$。右边 $g$ 将 $a$ 和 $m$ 分在一组，得到 $(am,b)$，这时模元素到了第一项。*

除了标出哪一项是模的元素，还得能表示所有输入都来自 $A$ 的情形。我们正好可以用基点 $0$ 表示后一种情形。这样，给 $\langle n\rangle$ 加一个标记就相当于给出保基点映射

$$
\iota_i\colon\langle1\rangle\longrightarrow\langle n\rangle,
\qquad 0\longmapsto0,\quad 1\longmapsto i.
$$

![左边把一送到第二项，右边把一送到基点。](#fig-iota)
*左边用 $\iota_2$ 标出 $(a,m,b)$ 中的第二项。右边 $\iota_0$ 把 $1$ 送到基点，三个位置都留给代数元素。*

输入的标记是 $i$，若按 $u\colon\langle n\rangle\to\langle r\rangle$ 分组，输出的标记就应当是 $u(i)$。比如，刚才 $f$ 和 $g$ 的区别在于 $f(2)=0$，而 $g(2)=1$。

![从一点标出第二项，沿 f 后标记为零，沿 g 后标记为一。](#fig-mark)
*对于任意 $u$，标记随分组一起变化的规则就是 $u\iota_i=\iota_{u(i)}$。*

因此，若输入和输出的标记分别为 $i,j$，允许的分组恰好是满足 $u\iota_i=\iota_j$ 的保基点映射 $u$。这些对象和态射组成的[[undercategory|仰范畴]]就是**交换代数上的模模式**的底层范畴。

$$
\mathsf{CM}=(\mathsf{Fin}_*)_{\langle1\rangle/}.
$$

将 $\iota_i$ 记作 $(\langle n\rangle,i)$。态射是否惰性或活性，仍按交换模式的规则判断。沿投影 $\rho_s$ 取出第 $s$ 项时，若 $s=i$，就取到了模元素。其余各项都是代数元素。因此取 $(\langle1\rangle,0)$ 和 $(\langle1\rangle,1)$ 为基本对象，分别表示代数元素和模元素。

对于每个非零输出，把分到这一组的代数元素相乘。若组里还有 $m$，就让乘积作用在 $m$ 上。空积取单位元，因而 $m$ 单独成组时仍得到 $m$。送到 $0$ 的输入一律舍去。

例如，把 $(a,m,b)$ 三项合成一项，可以先让 $a$ 作用在 $m$ 上，也可以先把 $a,b$ 相乘。两条路的结果相同，用到的正是 $a,b$ 的作用可以交换。

![一条路先将第一项和第三项相乘，另一条路先让第一项作用在第二项上。](#fig-cm)
*左边，$\tau_{23}$ 将标记从 $2$ 移到 $3$，$g$ 再将它送到 $2$。右边，$g$ 直接把标记送到 $1$。再用 $\nabla_2$，两条路都把三项送到 $1$，给出 $(ab)m=b(am)$。*

一般地，先在各组内计算再合并，与直接按复合映射分组，所得乘积与作用都相同。于是我们得到函子 $W\colon\mathsf{CM}\to\mathsf{Set}$。沿各个投影取出一项，便得到它的 Segal 条件

$$
W(\langle n\rangle,i)\simeq
\begin{cases}
 A^n & i=0,\\
 A^{i-1}\times M\times A^{n-i}& 1\le i\le n.
\end{cases}
$$

若只取标记为 $0$ 的对象，就回到了交换模式。此时 $W$ 只记录 $A$ 的乘法和单位元。

## 性质

**忘掉交换性.** 每一种连续分段也给出一种分组。将每条边送往它所在的段，把未选中的边送到 $0$，就得到函子 $\operatorname{Cut}\colon\mathsf{Assoc}\to\mathsf{Comm}$。

![Segal 对象 Y 沿 Cut 限制得到 X，两个模式的选边和取项投影相对应。](#fig-cut)
*第 $i$ 条边对应第 $i$ 个输入，故 $\operatorname{Cut}(p_i)=\rho_i$。*

因此当 $X=Y\circ\operatorname{Cut}$ 时，引言中的两个 Segal 映射恰好相同。若 $Y$ 满足 Segal 条件，$X$ 也就满足。沿 $\operatorname{Cut}$ 限制保留了乘法和单位元，却不再记录交换输入的置换。这就是由交换幺半群得到其底幺半群的遗忘函子。

**基本对象与极限.** 在上面的例子中，$I_P$ 都是离散范畴，所以 Segal 条件中的极限就是积。现在仍取 $\mathbb{\Delta}^{\mathrm{op}}$ 和原来的分解系统，但把 $[0]$ 和 $[1]$ 都取作基本对象。

设 $\mathcal C$ 还有拉回，取[[simplicial-object|单纯对象]] $X\colon\mathbb{\Delta}^{\mathrm{op}}\to\mathcal C$。这时从 $[0]$ 到基本对象的惰性态射只有恒等态射，所以 $[0]$ 处的 Segal 条件不再要求 $X([0])$ 是终对象。

从 $[2]$ 出发，除了选边的 $p_1,p_2\colon[2]\to[1]$，还有选取顶点的 $q_0,q_1,q_2\colon[2]\to[0]$。选好一条边，还可以取它的起点或终点。这就给出了 $I_{[2]}$ 中从选边到选点的态射。

![两条边各自映向两个端点。第一条边的终点和第二条边的起点都对应于 q₁。](#fig-ip)
*$d_1$ 取起点，$d_0$ 取终点。选取中间顶点有两种分解，即 $q_1=d_0p_1=d_1p_2$。*

给定两条边，最外面的两个顶点也就随之确定了。中间的顶点同时属于两条边，因而还要给出一个同伦，把第一条边的终点和第二条边的起点联系起来。这时，$[2]$ 处的 Segal 条件就要求下图是拉回方块。

![沿前一条边的终点和后一条边的起点作拉回，得到两条可复合的边。](#fig-edges)
*上方取第一条边，左边取第二条边。若只取 $[1]$ 为基本对象，两条边便可以独立选取。*

回到一般的代数模式，记 $i\colon\mathcal P^{\mathrm{el}}\hookrightarrow\mathcal P^{\mathrm{int}}$ 为包含函子。沿 $i$ 在 $P$ 处计算右 [[kan-extension|Kan 延拓]]，所用的指标范畴正是 $I_P$。因此，$X$ 满足 Segal 条件当且仅当下列自然比较映射是等价。

$$
X|_{\mathcal P^{\mathrm{int}}}\longrightarrow
\operatorname{Ran}_i
(X|_{\mathcal P^{\mathrm{el}}}).
$$

## 关联

**算畴.** 在左模模式与交换代数上的模模式中，我们都只用集合上的映射表示乘法与作用。要把这两种运算的双线性也表达出来，可以在向量空间的[[operad|算畴]]中考虑它们。借助张量积，这两个双线性映射分别对应于下列线性映射。

$$
\mu\colon A\otimes_k A\longrightarrow A,\qquad
\lambda\colon A\otimes_k M\longrightarrow M.
$$

## 补充

### 左模模式的态射

在 $\mathsf{LM}=\mathbb{\Delta}^{\mathrm{op}}\times[1]$ 中，用 $V_n=([n],0)$ 表示末点带有模元素的 $[n]$，用 $U_n=([n],1)$ 表示没有模元素的 $[n]$。设 $\theta\colon[r]\to[n]$ 是保序映射。沿 $\theta$ 分段与忘掉末点上的模元素可以按任一次序进行。

![上排保留模元素并分段，下排只对代数元素分段，竖向态射忘掉模元素。](#fig-lmnatural)
*横向用的是 $\theta^{\mathrm{op}}$，从 $n$ 条边到 $r$ 条边。竖向用的是 $0\to1$，只忘掉模元素。*

设 $A$ 是结合代数，$M$ 是左 $A$-模。从 $V_n$ 到 $V_r$ 的态射把 $(a_1,\ldots,a_n,m)\in A^n\times M$ 送到 $(b_1,\ldots,b_r,m')\in A^r\times M$。各乘积按指标递增的次序计算，空积取单位元。

$$
\begin{aligned}
 b_j&=\prod_{\theta(j-1)<s\le\theta(j)}a_s
 \quad(1\le j\le r),\\
 m'&=\left(\prod_{\theta(r)<s\le n}a_s\right)m.
\end{aligned}
$$

例如，取 $\theta\colon[2]\to[4]$，依次选取顶点 $1,1,3$。图中向上的箭头给出 $\theta$。它在左模模式中对应的态射从 $V_4$ 到 $V_2$，把上排的输入送到下排。

![下排前两个顶点同指上排顶点一，末点指向顶点三。两条新边分别标单位元与第二、第三项的乘积，新末点标第四项作用在模元素上的结果。](#fig-cutlm)
*重复选取顶点 $1$，第一段的乘积就是 $1_A$。首尾两条边都在所选区间之外，$a_1$ 舍去，$a_4$ 却要作用在 $m$ 上。*

若想只取分量而不做运算，就要选出以 $n$ 结尾的一段连续区间。因而 $V_n\to V_r$ 是惰性的，当且仅当 $\theta(j)=n-r+j$。最后一个分界点以后的因子都作用在 $m$ 上，所以只有第一个分界点以前的因子会被舍去。这个态射是活性的，当且仅当 $\theta(0)=0$。上图中的态射重复选取了顶点 $1$，又舍去了第一条边，因而既不是惰性态射，也不是活性态射。

例如，从 $V_1$ 到 $V_0$ 只须选 $[1]$ 的一个顶点。选末点 $1$ 是惰性态射，选起点 $0$ 是活性态射。

$$
(a,m)\longmapsto m,\qquad (a,m)\longmapsto am.
$$

从 $U_n$ 到 $U_r$ 沿用结合模式的规则。从 $V_n$ 到 $U_r$ 的态射都舍去了 $m$，因而都不是活性态射。它们是惰性的，当且仅当 $\theta$ 是连续区间的包含映射。

# algebraic pattern

An **algebraic pattern** lets us describe an algebraic structure by a functor. If we describe both monoids and commutative monoids this way, where does commutativity enter?

**The associative pattern $\mathsf{Assoc}$.** Let $A$ be a monoid. Given $a,b\in A$, we can select either entry or multiply the two. Place $a$ and $b$ on two consecutive edges. Each of these three maps from $A^2$ to $A$ now comes from choosing a pair of vertices.

![Two adjacent vertices select a single factor. Choosing the endpoints gives the product.](#fig-pairs)
*Choosing $0,1$ or $1,2$ gives the two projections. Choosing $0,2$ combines the two edges into one.*

More generally, place $n$ factors on the $n$ successive edges of $[n]=\{0,\ldots,n\}$. Choose cut points from left to right and multiply the factors between each consecutive pair in order. Choosing the same vertex twice gives an empty block, whose product is the unit. Discard any factors before the first cut or after the last.

An order-preserving map $[r]\to[n]$ specifies $r+1$ cut points, but the resulting operation takes $n$ inputs to $r$ outputs. This reversal leads us to the opposite of the simplex category,

$$
\mathsf{Assoc}=\mathbb{\Delta}^{\mathrm{op}}.
$$

**The commutative pattern $\mathsf{Comm}$.** If multiplication is commutative, we can group arbitrary inputs together. For instance, we can multiply the first and third entries and keep the second separate. Consecutive blocks cannot express this grouping.

Now it suffices to specify where each input goes. Number the inputs and outputs separately, and add a basepoint $0$ to each set to receive unused inputs. Write $\langle n\rangle=\{0,1,\ldots,n\}$ and take the category of finite pointed sets and pointed maps,

$$
\mathsf{Comm}=\mathsf{Fin}_*.
$$

Multiply the inputs sent to each nonzero position, taking an empty product to be the unit. The figure compares three pointed maps on the same inputs.

![The first row swaps the last two inputs. The second sends input two to the basepoint. The third combines the first two inputs.](#fig-1)
*Numbers mark positions. $\tau_{23}$ swaps the last two inputs, $f$ drops the second, and $g$ multiplies the first two. Adapted from Basic Concepts in Higher Algebra.*

To multiply the first and third entries while keeping the second separate, apply $\tau_{23}$ and then $g$.

$$
(x_1,x_2,x_3)\longmapsto(x_1x_3,x_2).
$$

**The two Segal conditions.** Both patterns can select the $i$th of $n$ inputs. The associative pattern selects edge $i$. The commutative pattern sends $i$ to $1$ and all other entries to the basepoint. Write these projections as

$$
p_i\colon[n]\longrightarrow[1],\qquad
\rho_i\colon\langle n\rangle\longrightarrow\langle1\rangle.
$$

Let $\mathcal C$ admit finite products. If a functor $X\colon\mathsf{Assoc}\to\mathcal C$ describes multiplication, then $X([1])$ represents a single factor. For $X([n])$ to represent $n$ factors, the projections should recover the entire tuple. The same requirement applies to a functor $Y\colon\mathsf{Comm}\to\mathcal C$. These are the respective [[segal-condition|Segal conditions]].

$$
\begin{aligned}
X([n])&\xrightarrow[\sim]{(X(p_i))_i} X([1])^n,\\
Y(\langle n\rangle)&\xrightarrow[\sim]{(Y(\rho_i))_i} Y(\langle1\rangle)^n.
\end{aligned}
$$

Both equivalences include $n=0$, when the empty product is terminal. Write $A$ for the value on a single entry in either case. At $n=2$, merging the two edges or sending the two inputs to the same output gives multiplication $\mu\colon A^2\to A$ in the respective descriptions. What extra relation in the commutative pattern forces multiplication to be commutative?

For two inputs, let $\tau$ exchange them and let $\nabla_2$ send both to $1$. Exchanging and then merging gives $\nabla_2$ again.

![The left triangle merges two inputs after swapping them. Applying Y gives the multiplication triangle on the right.](#fig-comm)
*The map $\tau$ interchanges the projections. Under the Segal equivalence above, $Y(\tau)$ swaps the two factors, as indicated by $\sigma$. The right triangle gives a homotopy from $\mu\sigma$ to $\mu$, where $\mu=Y(\nabla_2)$.*

In sets this homotopy reduces to the equality $ba=ab$. In $\mathsf{Assoc}$ no order-preserving map can interchange the two edges, so this triangle imposes no constraint there. Matrix multiplication, for example, fits $\mathsf{Assoc}$.

Both patterns have maps that select inputs and maps that operate on them. A general map first selects the inputs to use and then takes products in groups. We call the first map inert and the second active. The objects $[1]$ and $\langle1\rangle$ representing individual entries are elementary in their respective patterns. These are the data we abstract in the definition of an algebraic pattern.

## Definition

An **algebraic pattern** consists of a category $\mathcal P$, a factorization system $(\mathcal P^{\mathrm{int}},\mathcal P^{\mathrm{act}})$ on it, and a full subcategory $\mathcal P^{\mathrm{el}}$ of $\mathcal P^{\mathrm{int}}$. Maps in the two classes are called **inert** and **active**, respectively. The objects of $\mathcal P^{\mathrm{el}}$ are called **elementary**.

The factorization system requires every map to factor as an inert map followed by an active one. The inert maps are precisely those [[orthogonality-and-lifting|left orthogonal]] to all active maps, and the active maps are precisely those right orthogonal to all inert maps.

For $P\in\mathcal P$, the category of inert maps from $P$ to elementary objects is

$$
I_P=\mathcal P^{\mathrm{int}}_{P/}
\times_{\mathcal P^{\mathrm{int}}}\mathcal P^{\mathrm{el}}.
$$

Suppose $\mathcal C$ admits limits of shape $I_P$ for every $P$. A **Segal $\mathcal P$-object** in $\mathcal C$ is a functor $X\colon\mathcal P\to\mathcal C$ satisfying the Segal condition at each $P$. This means that the maps $X(\rho)$ induce an equivalence

$$
X(P)\xrightarrow{\ \sim\ }
\lim_{(\rho\colon P\to E)\in I_P}X(E).
$$

## Examples

**The associative pattern.** Given an order-preserving map $\theta\colon[r]\to[n]$, consider $\theta^{\mathrm{op}}\colon[n]\to[r]$ in $\mathsf{Assoc}=\mathbb{\Delta}^{\mathrm{op}}$. This map is inert if $\theta$ is the inclusion of a consecutive interval, and active if $\theta$ preserves both endpoints.

Every $\theta^{\mathrm{op}}$ first selects the interval from $\theta(0)$ to $\theta(r)$ and then divides it into $r$ blocks. For instance, the map taking $(a,b,c,d)$ to $(bc,d)$ factors as follows.

![Selecting edges two through four and combining the first two of them gives bc and d.](#fig-interval)
*The labels list the selected vertices. Numbering starts at $0$ again on the selected interval, so the second step selects $0,2,3$.*

Take $[1]$ as the only elementary object. The inert maps from $[n]$ to $[1]$ are exactly the edge projections $p_i$, giving the first Segal condition above. For $n=0$ the empty product gives $X([0])\simeq *$. An order-preserving map can repeat a vertex, and the resulting empty block gives the unit.

$$
e\colon *\simeq X([0])\longrightarrow X([1])=A.
$$

For a product of three entries, choosing $0,2,3$ multiplies the first two entries first, while choosing $0,1,3$ multiplies the last two first. Keeping just the endpoints in the next step gives the same composite in both cases.

![The square compares the two orders of multiplication. The triangle inserts the unit on the left.](#fig-laws)
*Both composites on the left select $0,3$ in $[3]$. Repeating the initial vertex and then selecting the endpoints on the right gives the identity.*

In sets the square gives associativity and the triangle the left unit law. Repeating the final vertex gives the right unit law. In a general category, functoriality of $X$ also supplies the coherent homotopies for iterated subdivisions.

**The commutative pattern.** Consider a pointed map $h\colon\langle m\rangle\to\langle n\rangle$ in $\mathsf{Comm}=\mathsf{Fin}_*$. It is inert if every nonzero output has exactly one preimage, and active if $h^{-1}(0)=\{0\}$. Take $\langle1\rangle$ as the only elementary object. The inert maps to it from $\langle n\rangle$ are precisely the projections $\rho_i$, giving the second Segal condition above.

To factor $h$, first select all inputs with nonzero image and then send them to the prescribed outputs. For instance, to multiply the first and third entries of a triple, select them using $f$ in the introductory figure and then apply $\nabla_2$.

![The composite selects two of the three entries and combines them, sending the second input to the basepoint.](#fig-factor)
*The composite $h$ satisfies $h(1)=h(3)=1$ and $h(2)=0$.*

As in the associative pattern, empty groups give the unit and grouping gives associativity. Together with commutativity from the introduction, this makes $A$ a commutative monoid for every set-valued Segal $\mathsf{Comm}$-object.

Conversely, given a commutative monoid $A$, let $Y(\langle n\rangle)=A^n$. For a pointed map $h$, multiply over the fiber of each nonzero position.

$$
Y(h)(x_1,\ldots,x_m)_j=\prod_{h(i)=j}x_i,\qquad 1\le j\le n.
$$

An empty product is the unit. By associativity and commutativity, multiplying in stages agrees with grouping by the composite map. This defines a functor, and the Segal condition holds because each $\rho_i$ acts by the corresponding coordinate projection.

**The left module pattern.** Let $k$ be a field, $A=\operatorname{Mat}_d(k)$ and $M=k^d$. Label the two edges in the associative pattern with matrices $a,b\in A$. Selecting vertices $0,1$ leaves just $a$. To include the action of matrices on a column vector $m\in M$, place $m$ at the final vertex $2$ and select $0,1$ once more.

![The top row keeps a vector at the endpoint of the selected edge. The bottom row selects just the first edge.](#fig-selection)
*The rings mark the selected vertices. The vertical projections $\mathrm{pr}$ forget the vector. Selecting vertices and forgetting the vector in either order leaves $a$ on the lower right edge.*

Why does $bm$ appear at the upper right? The new final vertex is the old vertex $1$. One edge remains between it and the original final vertex $2$. We let its label $b$ act on $m$ and place $bm$ at the new endpoint. The same choice of vertices gives an inert map on the bottom row, where $b$ is discarded, and an active map on the top row, where all three inputs are used.

Choosing $0,2$ instead combines the two edges and leaves $m$ in place. In either case, selecting just the initial vertex $0$ now lets the remaining matrix act on the vector at the new endpoint.

![Multiply the matrices before acting, or let the second matrix act on the vector and then apply the first.](#fig-action)
*Write $\mu$ for multiplication and $\lambda$ for the action. Both composites select just vertex $0$ of $[2]$. Commutativity of the square says precisely that $(ab)m=a(bm)$.*

More generally, let $A$ be an associative algebra over a field $k$ and $M$ a left $A$-module. To represent an element of $A^n\times M$, place $a_1,\ldots,a_n\in A$ on the $n$ consecutive edges of $[n]$ and $m\in M$ at the final vertex $n$.

![The same string of edges with and without a module element at the final vertex gives V_n and U_n.](#fig-lm)
*The top row $V_n$ has $n$ edges and a module entry at the final vertex. Forgetting $m$ gives the bottom row $U_n$.*

Between successive cut points, multiply the factors in their original order. If we keep the module entry, the factors after the last cut act on $m$, starting with the rightmost one. Forgetting the module entry leaves the products on the edges unchanged. We can therefore choose the cuts independently of whether we forget the module entry, and the two steps commute.

The category $\mathbb{\Delta}^{\mathrm{op}}$ records the cuts and $[1]$ records whether we keep the module entry. Its arrow $0\to1$ forgets that entry. The product of these two categories underlies the **left module pattern**.

$$
\begin{aligned}
\mathsf{LM}&=\mathbb{\Delta}^{\mathrm{op}}\times[1],\\
V_n&=([n],0),\qquad U_n=([n],1).
\end{aligned}
$$

Forgetting the module entry and selecting a single edge gives $U_1$. Selecting just the final vertex with its module entry gives $V_0$. These are the two elementary objects. The $n+1$ inert maps from $V_n$ to elementary objects pick out the $n$ edges and the final vertex. From $U_n$ only the edge projections are available.

The products and actions above define a functor $Z\colon\mathsf{LM}\to\mathsf{Set}$. The projections recover all the entries, so $Z$ satisfies the Segal condition.

$$
\begin{aligned}
Z(U_n)&\simeq Z(U_1)^n=A^n,\\
Z(V_n)&\simeq Z(U_1)^n\times Z(V_0)=A^n\times M.
\end{aligned}
$$

**Modules over a commutative algebra.** When $A$ is commutative, $a$ and $b$ act on $m$ in either order with the same result.

$$
b(am)=(ba)m=(ab)m=a(bm).
$$

We can once again group inputs freely, as in the commutative pattern. But when we permute the inputs, how do we recognize the module entry? Put $m$ between $a$ and $b$ and apply the maps $f$ and $g$ from the introduction.

![On the left f sends m to the basepoint and keeps a and b. On the right g groups a with m to give am and b.](#fig-positions)
*The filled green dot marks the module entry. On the left $f$ drops $m$, giving $(a,b)$. On the right $g$ groups $a$ with $m$ to give $(am,b)$, so the module entry is now first.*

We need to specify the position of the module entry and to allow for its absence. The basepoint $0$ accounts for the latter case. Thus a marking of $\langle n\rangle$ amounts to a pointed map

$$
\iota_i\colon\langle1\rangle\longrightarrow\langle n\rangle,
\qquad 0\longmapsto0,\quad 1\longmapsto i.
$$

![The two pointed maps send one to the second entry and to the basepoint, respectively.](#fig-iota)
*On the left $\iota_2$ marks the second entry of $(a,m,b)$. On the right $\iota_0$ sends $1$ to the basepoint, leaving all three positions for algebra elements.*

If the input is marked at $i$, grouping by $u\colon\langle n\rangle\to\langle r\rangle$ places the output mark at $u(i)$. In our example $f(2)=0$, whereas $g(2)=1$.

![The mark at the second entry maps to zero under f and to one under g.](#fig-mark)
*For every $u$ the mark follows the grouping according to $u\iota_i=\iota_{u(i)}$.*

For input and output marks $i$ and $j$, the allowed groupings are exactly the pointed maps $u$ satisfying $u\iota_i=\iota_j$. These objects and morphisms form the [[undercategory|undercategory]] underlying the **pattern for modules over a commutative algebra**.

$$
\mathsf{CM}=(\mathsf{Fin}_*)_{\langle1\rangle/}.
$$

Write $(\langle n\rangle,i)$ for $\iota_i$. Inert and active maps are detected in the commutative pattern. The projection $\rho_s$ picks out a module entry exactly when $s=i$. All other entries are algebra elements. Thus the elementary objects are $(\langle1\rangle,0)$ for an algebra entry and $(\langle1\rangle,1)$ for a module entry.

For each nonzero output, multiply the algebra elements in its group. If the group also contains $m$, let the product act on $m$. The empty product is the unit, so $m$ on its own is unchanged. Discard all inputs sent to $0$.

For example, when combining $(a,m,b)$ into one entry, we can first let $a$ act on $m$ or first multiply $a$ and $b$. The two results agree precisely because the actions commute.

![One route multiplies the first and third entries. The other lets the first entry act on the second.](#fig-cm)
*On the left, $\tau_{23}$ moves the mark from $2$ to $3$, and $g$ sends it back to $2$. On the right, $g$ sends it directly to $1$. After the fold $\nabla_2$, both composites send every entry to $1$, giving $(ab)m=b(am)$.*

In general, computing within each group and then merging the results gives the same products and actions as grouping by the composite map. This defines a functor $W\colon\mathsf{CM}\to\mathsf{Set}$. Taking the projections one entry at a time gives its Segal condition

$$
W(\langle n\rangle,i)\simeq
\begin{cases}
 A^n & i=0,\\
 A^{i-1}\times M\times A^{n-i}& 1\le i\le n.
\end{cases}
$$

Restricting to objects marked at $0$ recovers the commutative pattern. On these objects $W$ records just the multiplication and unit of $A$.

## Properties

**Forgetting commutativity.** Every subdivision into consecutive blocks determines a grouping. Sending each edge to its block and unused edges to $0$ defines a functor $\operatorname{Cut}\colon\mathsf{Assoc}\to\mathsf{Comm}$.

![Restricting Y along Cut gives X. The edge projections correspond to the coordinate projections.](#fig-cut)
*The $i$th edge corresponds to the $i$th input, so $\operatorname{Cut}(p_i)=\rho_i$.*

For $X=Y\circ\operatorname{Cut}$ the two Segal maps in the introduction are therefore the same. If $Y$ satisfies the Segal condition, so does $X$. Restriction retains multiplication and the unit but drops the transposition. This gives the forgetful functor from commutative monoids to monoids.

**Elementary objects and limits.** In the examples above, $I_P$ is discrete, so the limit in the Segal condition is a product. Now keep the same factorization system on $\mathbb{\Delta}^{\mathrm{op}}$ but take both $[0]$ and $[1]$ to be elementary.

Suppose $\mathcal C$ also admits pullbacks and let $X\colon\mathbb{\Delta}^{\mathrm{op}}\to\mathcal C$ be a [[simplicial-object|simplicial object]]. The only inert map from $[0]$ to an elementary object is now the identity, so the Segal condition at $[0]$ no longer requires $X([0])$ to be terminal.

The objects of $I_{[2]}$ now include the vertex projections $q_0,q_1,q_2\colon[2]\to[0]$ as well as the edge projections $p_1,p_2\colon[2]\to[1]$. After choosing an edge, we can take either endpoint. These choices give the maps from edge projections to vertex projections in $I_{[2]}$.

![Each edge points to its two endpoints. Both the end of the first edge and the start of the second correspond to q₁.](#fig-ip)
*The maps $d_1$ and $d_0$ take the initial and final vertices, respectively. The middle vertex projection factors in two ways, $q_1=d_0p_1=d_1p_2$.*

The two edges determine the outer vertices. At the middle vertex we also need a homotopy from the end of the first edge to the start of the second. Thus the Segal condition at $[2]$ requires the following square to be a pullback.

![The pullback matches the end of the first edge with the start of the second.](#fig-edges)
*The top map selects the first edge, and the left map selects the second. With only $[1]$ elementary, the two edges could be chosen independently.*

For a general algebraic pattern, write $i\colon\mathcal P^{\mathrm{el}}\hookrightarrow\mathcal P^{\mathrm{int}}$ for the inclusion. The same $I_P$ indexes the limit computing the right [[kan-extension|Kan extension]] along $i$ at $P$. Thus $X$ satisfies the Segal condition if and only if the canonical comparison is an equivalence.

$$
X|_{\mathcal P^{\mathrm{int}}}\longrightarrow
\operatorname{Ran}_i
(X|_{\mathcal P^{\mathrm{el}}}).
$$

## Connections

**Operads.** In both module examples we described multiplication and the action by maps of sets. The [[operad]] of vector spaces also lets us express their bilinearity. The tensor product represents the two bilinear maps by the linear maps

$$
\mu\colon A\otimes_k A\longrightarrow A,\qquad
\lambda\colon A\otimes_k M\longrightarrow M.
$$

## Supplements

### Maps in the left module pattern

In $\mathsf{LM}=\mathbb{\Delta}^{\mathrm{op}}\times[1]$, write $V_n=([n],0)$ for $[n]$ with a module entry at its final vertex and $U_n=([n],1)$ for $[n]$ without one. Given an order-preserving map $\theta\colon[r]\to[n]$, we can make the cuts specified by $\theta$ and forget the module entry in either order.

![The horizontal arrows make cuts and the vertical arrows forget the module entry.](#fig-lmnatural)
*Horizontally, $\theta^{\mathrm{op}}$ takes $n$ edges to $r$ edges. Vertically, $0\to1$ forgets just the module entry.*

Let $A$ be an associative algebra and $M$ a left $A$-module. The map from $V_n$ to $V_r$ sends $(a_1,\ldots,a_n,m)\in A^n\times M$ to $(b_1,\ldots,b_r,m')\in A^r\times M$. Multiply in increasing order of the indices, taking the empty product to be the unit.

$$
\begin{aligned}
 b_j&=\prod_{\theta(j-1)<s\le\theta(j)}a_s
 \quad(1\le j\le r),\\
 m'&=\left(\prod_{\theta(r)<s\le n}a_s\right)m.
\end{aligned}
$$

For example, take $\theta\colon[2]\to[4]$ with values $1,1,3$. The upward arrows show $\theta$. The corresponding map $V_4\to V_2$ in the left module pattern takes the top row to the bottom row.

![The first two vertices below both point to vertex one above, and the last points to vertex three. The new edges carry the unit and the product of the middle factors. The last factor acts on the module entry.](#fig-cutlm)
*Repeating vertex $1$ gives the unit $1_A$ on the first edge. Both outer edges lie outside the selected interval. We discard $a_1$, but $a_4$ acts on $m$.*

To select components without combining them, take a consecutive interval ending at $n$. Thus $V_n\to V_r$ is inert exactly when $\theta(j)=n-r+j$. Since all factors after the last cut act on $m$, only initial factors can be discarded. The map is active exactly when $\theta(0)=0$. The map in the figure is neither inert nor active, since it repeats vertex $1$ and discards the first edge.

For example, a map from $V_1$ to $V_0$ selects one vertex of $[1]$. Selecting the final vertex $1$ gives the inert map, and selecting the initial vertex $0$ gives the active map.

$$
(a,m)\longmapsto m,\qquad (a,m)\longmapsto am.
$$

Maps from $U_n$ to $U_r$ follow the associative pattern. Every map from $V_n$ to $U_r$ discards $m$, so none is active. Such a map is inert exactly when $\theta$ is the inclusion of a consecutive interval.

# 图源 / Figure sources

```tikz fig-ip
\begin{tikzpicture}[>={Stealth[length=4.4pt,width=3.7pt,inset=.9pt]},line cap=round,line join=round,font=\large]
\definecolor{ink}{HTML}{073768}
\definecolor{slate}{HTML}{4F6577}
\definecolor{jade}{HTML}{067565}
\definecolor{rust}{HTML}{B34C20}
\definecolor{rule}{HTML}{C5D3DC}
\tikzset{pin/.style={circle,inner sep=2.22pt,draw=ink,line width=.9pt,fill=white}, mid/.style={pin,draw=jade,fill=jade},proj/.style={->,line width=.92pt,shorten <=1pt,shorten >=1.5pt}}
\draw[ink,line width=1.26pt] (0,1.18)--(7.8,1.18);
\foreach \x/\j/\colorj/\pin in {0/0/ink/pin,3.9/1/jade/mid,7.8/2/ink/pin}{
  \node[\pin] at (\x,1.18){};
  \node[above=3pt,\colorj] at (\x,1.18) {$\j$};
  \node[\colorj] (q\j) at (\x,-1.42) {$q_{\j}$};}
\foreach \x/\i in {1.95/1,5.85/2}{
  \node[ink] (p\i) at (\x,.28){$p_{\i}$};
  \draw[slate,line width=.65pt,dashed] (\x,1.13)--(\x,.74);}
\draw[proj,slate] (p1)--node[above left=-1pt]{$d_1$}(q0);
\draw[proj,jade] (p1)--node[above right=-1pt]{$d_0$}(q1);
\draw[proj,jade] (p2)--node[above left=-1pt]{$d_1$}(q1);
\draw[proj,slate] (p2)--node[above right=-1pt]{$d_0$}(q2);
\end{tikzpicture}
```

```tikz fig-cutlm
\begin{tikzpicture}[>={Stealth[length=4.4pt,width=3.7pt,inset=.9pt]},line cap=round,line join=round,font=\large]
\definecolor{ink}{HTML}{073768}
\definecolor{slate}{HTML}{4F6577}
\definecolor{jade}{HTML}{067565}
\definecolor{rust}{HTML}{B34C20}
\definecolor{rule}{HTML}{C5D3DC}
\tikzset{pin/.style={circle,inner sep=2.18pt,draw=ink,line width=.91pt,fill=white}, mid/.style={pin,draw=jade,fill=jade},proj/.style={->,rust,line width=.93pt,shorten <=1pt,shorten >=4.4pt}}
\draw[slate,dashed,line width=1pt] (0,0)--(2,0);
\draw[ink,line width=1.23pt] (2,0)--(6,0);
\draw[jade,line width=1.23pt] (6,0)--(8,0);
\foreach \x/\j/\col/\kind in {0/0/slate/pin,2/1/rust/pin,4/2/slate/pin,6/3/rust/pin,8/4/jade/mid}{
\node[\kind] (t\j) at (\x,0){};
\node[above=4pt,\col] at (t\j.center) {$\j$};}
\foreach \x/\i/\col in {1/1/slate,3/2/ink,5/3/ink,7/4/jade}{\node[\col] at (\x,.42){$a_{\i}$};}
\foreach \x in {2,6}{\draw[rust,line width=.93pt] (\x,0) circle(5.55pt);}
\node[jade,above=4pt] at (8,.56){$m$};
\draw[jade,->,line width=.91pt] (7.06,.72) .. controls (7.16,1.01) and (7.4,1.11) .. (7.66,1.06);
\draw[ink,line width=1.21pt] (.45,-2.1)--(6,-2.1);
\foreach \x/\j/\kind in {.45/0/pin,3.55/1/pin,6/2/mid}{
  \node[\kind] (s\j) at (\x,-2.1){};
  \node[slate,below=3pt] at (s\j.center){$\j$};}
\draw[proj] (s0)--(t1);
\draw[proj] (s1)--(t1);
\draw[proj] (s2)--(t3);
\node[rust] at (4.76,-1.07){$\theta$};
\node[ink] at (2,-2.53){$1_A$};
\node[ink] at (4.75,-2.53){$a_2a_3$};
\node[jade,right=4pt] at (s2.center) {$a_4m$};
\end{tikzpicture}
```

```tikz fig-selection
\begin{tikzpicture}[>={Stealth[length=4.4pt,width=3.7pt,inset=.9pt]},line cap=round,font=\large,
     blank/.style={circle,fill=white,draw=ink,inner sep=2.3pt,line width=.88pt},
     dotM/.style={circle,fill=jade,draw=jade,inner sep=2.5pt,line width=.88pt},
     base/.style={circle,fill=slate,draw=slate,inner sep=2.35pt,line width=.80pt},
     edge/.style={ink,line width=1.45pt}, act/.style={jade,line width=1.26pt},
     arr/.style={->,line width=.93pt,slate,shorten <=1.4pt,shorten >=1.4pt},
     ord/.style={below=4pt,font=\normalsize,slate}]
\definecolor{ink}{HTML}{073768}
\definecolor{slate}{HTML}{4F6577}
\definecolor{jade}{HTML}{067565}
\definecolor{rust}{HTML}{B34C20}
\definecolor{rule}{HTML}{D3DEE1}
\foreach \y in {0,-2.6}{
\begin{scope}[yshift=\y cm]
  \draw[edge] (0,0)--(3.8,0);
  \draw[edge] (6.45,0)--(8.35,0);
  \foreach \x/\i in {0/0,1.9/1,3.8/2,6.45/0,8.35/1}{
    \node[blank] at (\x,0){};
    \node[ord] at (\x,0) {$\i$};}
  \foreach \x in {0,1.9}{\draw[rust,line width=.94pt] (\x,0) circle(5.7pt);}
  \node[ink] at (.95,.39) {$a$};
  \node[ink] at (2.85,.39) {$b$};
  \node[ink] at (7.4,.39) {$a$};
  \draw[arr] (4.38,0)--node[above,rust]{$(0,1)$}(5.9,0);
\end{scope}}
\node[dotM] at (3.8,0){};
\node[jade,above=4pt] at (3.8,0) {$m$};
\node[dotM] at (8.35,0){};
\node[jade,above=4pt] at (8.35,0) {$bm$};
\draw[jade,->,line width=.9pt] (2.9,.68) .. controls (3.08,.94) and (3.5,.99) .. (3.76,.68);
\draw[arr] (1.9,-.78)--node[right,slate] {$\mathrm{pr}$}(1.9,-1.88);
\draw[arr] (7.4,-.78)--node[right,slate] {$\mathrm{pr}$}(7.4,-1.88);
\end{tikzpicture}
```

```tikz fig-iota
\begin{tikzpicture}[>=Stealth,line cap=round,font=\large,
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
\foreach \x/\j in {0/2,6.1/0}{
\begin{scope}[xshift=\x cm]
\node[ink] at (2.4,1.08) {$\iota_{\j}$};
\node[base] (z) at (.3,.22){};
\node[above=3pt,slate] at (z) {$0$};
\node[dotM] (y) at (3.3,.22){};
\node[above=3pt,jade] at (y) {$1$};
\node[base] (t) at (.3,-1.35){};
\node[ord] at (t) {$0$};
\foreach \s in {1,2,3}{
\node[blank] at (.3+1.5*\s,-1.35){};
\node[ord] at (.3+1.5*\s,-1.35) {$\s$};}
\draw[arr,dashed] (z)--(t);
\draw[arr,act] (y)--(.3+1.5*\j,-1.24);
\end{scope}}
\draw[rule,dashed] (5.6,1.3)--(5.6,-2.57);
\node[dotM] at (3.3,-1.35){};
\node[ink] at (1.8,-2.34) {$a$};
\node[jade] at (3.3,-2.34) {$m$};
\node[ink] at (4.8,-2.34) {$b$};
\node[ink] at (7.9,-2.34) {$a$};
\node[ink] at (9.4,-2.34) {$b$};
\node[ink] at (10.9,-2.34) {$c$};
\end{tikzpicture}
```

```tikz fig-positions
\begin{tikzpicture}[>=Stealth,line cap=round,font=\large,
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
\draw[rule,dashed] (4.95,1.5)--(4.95,-2.65);
\foreach \x/\F in {0/f,5.6/g}{
\begin{scope}[xshift=\x cm]
\node[ink] at (2.15,1.55) {$\F$};
\node[base] (z) at (2.15,.79){};
\node[right=4pt,slate,font=\normalsize] at (z) {$0$};
\node[blank] (x) at (.42,0){};
\node[dotM] (y) at (2.15,0){};
\node[blank] (w) at (3.88,0){};
\node[above=3pt,ink] at (x) {$1{:}\,a$};
\node[left=3pt,jade] at (y) {$2{:}\,m$};
\node[above=3pt,ink] at (w) {$3{:}\,b$};
\node[base] (t) at (2.15,-1.32){};
\node[below=3pt,slate,font=\normalsize] at (t) {$0$};
\node[blank] (s) at (.75,-2.1){};
\node[blank] (v) at (3.55,-2.1){};
\node[ord,ink,font=\large] at (v) {$2{:}\,b$};
\draw[arr,dashed,thin] (z) to[out=-33,in=33] (t);
\draw[arr,ink] (x)--(s);
\draw[arr,ink] (w)--(v);
\end{scope}}
\draw[arr,jade,line width=1.25pt] (2.15,-.1)--(2.15,-1.22);
\node[ord,ink,font=\large] at (.75,-2.1) {$1{:}\,a$};
\draw[arr,jade,line width=1.25pt] (y)--(s);
\node[dotM] at (s){};
\node[ord,jade,font=\large] at (s) {$1{:}\,am$};
\end{tikzpicture}
```

```tikz fig-mark
\begin{tikzcd}[column sep=2.75em,row sep=2.2em]
&\langle1\rangle\arrow[dl,"\iota_0"']\arrow[d,"\iota_2"]\arrow[dr,"\iota_1"]&\\
\langle2\rangle&\langle3\rangle\arrow[l,"f"]\arrow[r,"g"']&\langle2\rangle
\end{tikzcd}
```

```tikz fig-cm
\begin{tikzcd}[column sep=1.4em,row sep=2em]
&{(a,{\color{teal}m},b)}\arrow[dl,mapsto,"g\tau_{23}"']\arrow[dr,mapsto,"g"]&\\
{(ab,{\color{teal}m})}\arrow[dr,mapsto,"\nabla_2"']&&{({\color{teal}am},b)}\arrow[dl,mapsto,"\nabla_2"]\\
&{{\color{teal}(ab)m=b(am)}}&
\end{tikzcd}
```

```tikz fig-pairs
\begin{tikzpicture}[>=stealth,line cap=round]
\definecolor{highlight}{HTML}{164E68}
\definecolor{mid}{HTML}{B8541D}
\definecolor{muted}{HTML}{8B9EAE}
\foreach \y/\s/\t/\w in {0/0/1/a,-1.45/1/2/b,-2.90/0/2/ab}{
\begin{scope}[yshift=\y cm]
\node at (-1.2,0) {$ (\s,\t)$};
\draw[muted!60,line width=.8pt] (0,0)--(3.4,0);
\draw[highlight,line width=1.45pt] (1.7*\s,0)--(1.7*\t,0);
\foreach \i in {0,1,2}{
\draw[muted,fill=white] (1.7*\i,0) circle(2.2pt);
\node[below=2pt,muted] at (1.7*\i,0) {$\i$};
}
\foreach \i in {\s,\t}{
\fill[mid] (1.7*\i,0) circle(2.65pt);
\node[below=2pt,mid] at (1.7*\i,0) {$\i$};
}
\node[highlight] at (.85,.35) {$a$};
\node[highlight] at (2.55,.35) {$b$};
\node[anchor=west] at (4,0) {$(a,b)\longmapsto \w$};
\end{scope}}
\end{tikzpicture}
```
```tikz fig-interval
\begin{tikzcd}[column sep=2.2em,row sep=2em]
{[4]}\arrow[r,"{(1,2,3,4)}"] & {[3]}\arrow[r,"{(0,2,3)}"] & {[2]}\\
{(a,b,c,d)}\arrow[r,mapsto] & {(b,c,d)}\arrow[r,mapsto]&{(bc,d)}
\end{tikzcd}
```
```tikz fig-cut
\begin{tikzcd}[column sep=3.4em,row sep=3em]
\mathsf{Assoc}\arrow[r,"\operatorname{Cut}"]\arrow[dr,"X"'] & \mathsf{Comm}\arrow[d,"Y"]\\
&\mathcal C
\end{tikzcd}
```
```tikz fig-lm
\begin{tikzpicture}[>={Stealth[length=4.4pt,width=3.7pt,inset=.9pt]},line cap=round,font=\large]
\definecolor{algebra}{HTML}{003366}
\definecolor{module}{HTML}{047468}
\definecolor{muted}{HTML}{52697D}
\foreach \y in {0,-2.48}{
\begin{scope}[yshift=\y cm]
\draw[algebra,line width=1.1pt] (0,0)--(2.5,0) (3.75,0)--(5,0);
\node[algebra] at (3.125,0) {$\cdots$};
\foreach \x/\i in {0/0,1.25/1,2.5/2,3.75/{n-1},5/n}{
\draw[muted,fill=white,line width=.8pt] (\x,0) circle(2.25pt);
\node[below=3pt,muted,font=\normalsize] at (\x,0) {$\i$};}
\node[algebra] at (.625,.32) {$a_1$};
\node[algebra] at (1.875,.32) {$a_2$};
\node[algebra] at (4.375,.32) {$a_n$};
\end{scope}}
\node at (-1,0) {$V_n$};
\node at (-1,-2.48) {$U_n$};
\draw[->,muted,line width=.85pt] (-1,-.34)--(-1,-2.14) node[midway,right] {$0\to1$};
\fill[module] (5,0) circle(3pt);
\node[above=4pt,module] at (5,0) {$m$};
\node at (7.1,0) {$A^n\times{\color{module}M}$};
\node at (7.1,-2.48) {$A^n$};
\draw[->,muted,line width=.85pt] (7.1,-.34)--(7.1,-2.14) node[midway,right] {$\mathrm{pr}_1$};
\end{tikzpicture}
```



```tikz fig-lmnatural
\begin{tikzcd}[column sep=4.5em,row sep=2.9em]
V_n \arrow[r,"{(\theta^{\mathrm{op}},\mathrm{id}_0)}"]\arrow[d,"{(\mathrm{id},0\to1)}"'] & V_r\arrow[d,"{(\mathrm{id},0\to1)}"]\\
U_n \arrow[r,"{(\theta^{\mathrm{op}},\mathrm{id}_1)}"']& U_r
\end{tikzcd}
```

```tikz fig-edges
\begin{tikzcd}[column sep=3.7em,row sep=3.5em]
X([2])\arrow[r,"d_2"]\arrow[d,"d_0"']\arrow[dr,phantom,"\lrcorner",very near start] & X([1])\arrow[d,"d_0"]\\
X([1])\arrow[r,"d_1"'] & X([0])
\end{tikzcd}
```

```tikz fig-factor
\begin{tikzcd}[column sep=3em,row sep=2.4em]
\langle3\rangle\arrow[r,"f"]\arrow[dr,"h"'] & \langle2\rangle\arrow[d,"\nabla_2"]\\
&\langle1\rangle
\end{tikzcd}
```
```tikz fig-comm
\begin{tikzcd}[column sep=3em,row sep=2.4em]
\langle2\rangle\arrow[r,"\tau"]\arrow[dr,"\nabla_2"'] & \langle2\rangle\arrow[d,"\nabla_2"] & A^2\arrow[r,"\sigma"]\arrow[dr,"\mu"'] & A^2\arrow[d,"\mu"]\\
&\langle1\rangle && A
\end{tikzcd}
```
```tikz fig-laws
\begin{tikzcd}[column sep=3.1em,row sep=3.4em]
A^3\arrow[r,"\mu\times 1"]\arrow[d,"1\times\mu"'] & A^2\arrow[d,"\mu"] & A\arrow[r,"{(e,1)}"]\arrow[dr,equal] & A^2\arrow[d,"\mu"]\\
A^2\arrow[r,"\mu"'] & A && A
\end{tikzcd}
```
```tikz fig-action
\begin{tikzcd}[column sep=4.1em,row sep=3.5em]
A^2\times M\arrow[r,"\mu\times 1_M"]\arrow[d,"1_A\times\lambda"']&A\times M\arrow[d,"\lambda"]\\
A\times M\arrow[r,"\lambda"']&M
\end{tikzcd}
```

```tikz fig-1
\begin{tikzpicture}[>={Stealth[length=4.4pt,width=3.7pt,inset=.9pt]},line cap=round,line join=round,font=\large]
\definecolor{ink}{HTML}{073768}
\definecolor{slate}{HTML}{4F6577}
\definecolor{jade}{HTML}{067565}
\definecolor{rust}{HTML}{B34C20}
\definecolor{rule}{HTML}{C5D3DC}
\tikzset{string/.style={ink,line width=1.1pt},leaf/.style={circle,fill=white,inner sep=2.1pt,line width=.93pt},map/.style={->,line width=.99pt,ink},idx/.style={font=\normalsize,slate}}
\foreach \y in {0,-3.48,-6.96}{
\begin{scope}[yshift=\y cm]
\foreach \x in {0,4.85}{
  \draw[slate!72,line width=1.12pt] (\x-1.38,0)--(\x+1.38,0);
  \node[circle,fill=ink,inner sep=2.75pt] at (\x,0){};
  \node[idx,above=2.4pt] at (\x,0){$0$};}
\draw[slate,dashed,->,line width=.8pt] (1.66,0)--(3.2,0);
\foreach \k in {1,2,3}{
  \node[idx] at ({(\k-2)*1.35},-1.84) {$\k$};}
\end{scope}}
\foreach \y in {-2.68,-6.16}{\draw[rule,line width=.64pt] (-1.8,\y)--(6.65,\y);}
\foreach \x in {0,4.85}{
\foreach \k in {1,2,3}{
  \draw[string] (\x,0)--({\x+(\k-2)*1.35},-1.47) node[leaf,draw=ink]{};
  }}
\foreach \k in {1,2,3}{\node[idx] at ({4.85+(\k-2)*1.35},-1.84) {$\k$};}
\foreach \x/\a/\b in {-1.35/1/1,0/2/3,1.35/3/2}{
  \node[ink] at (\x,-2.3){$x_{\a}$};
  \node[ink] at (\x+4.85,-2.3){$x_{\b}$};}
\draw[map] (1.64,-1.2)--node[above]{$\tau_{23}$}(3.2,-1.2);
\draw[rust,<->,line width=.87pt] (.16,-1.46) .. controls (.33,-1.01) and (1.02,-1.01) .. (1.19,-1.46);
\foreach \y/\m in {-3.48/f,-6.96/g}{
\begin{scope}[yshift=\y cm]
  \draw[map] (1.64,-1.2)--node[above]{$\m$}(3.2,-1.2);
  \draw[string] (0,0)--(1.35,-1.47) node[leaf,draw=ink]{};
  \draw[string] (4.85,0)--(5.75,-1.47) node[leaf,draw=ink]{};
  \node[idx] at (3.95,-1.84){$1$};
  \node[idx] at (5.75,-1.84){$2$};
  \node[ink] at (1.35,-2.3){$x_3$};
  \node[ink] at (5.75,-2.3){$x_3$};
\end{scope}}
\begin{scope}[yshift=-3.48cm]
  \draw[string] (0,0)--(-1.35,-1.47) node[leaf,draw=ink]{};
  \draw[string] (4.85,0)--(3.95,-1.47) node[leaf,draw=ink]{};
  \node[leaf,draw=rust] at (0,-1.47){};
  \draw[rust,->,dashed,line width=1.0pt] (0,-1.33)--(0,-.22);
  \node[ink] at (-1.35,-2.3){$x_1$};
  \node[rust] at (0,-2.3){$x_2$};
  \node[ink] at (3.95,-2.3){$x_1$};
\end{scope}
\begin{scope}[yshift=-6.96cm]
  \draw[jade,line width=1.62pt] (0,0)--(-.62,-.84);
  \foreach \x/\k in {-1.35/1,0/2}{
    \draw[jade,line width=1.08pt] (-.62,-.84)--(\x,-1.47) node[leaf,draw=jade]{};
    \node[jade] at (\x,-2.3){$x_{\k}$};}
  \draw[jade,fill=white,line width=.95pt] (-.62,-.84) ellipse (.145cm and .073cm);
  \draw[jade,line width=1.62pt] (4.85,0)--(3.95,-1.47) node[leaf,draw=jade]{};
  \node[jade] at (3.95,-2.3){$x_1 x_2$};
\end{scope}
\foreach \x in {0,4.85}{\node[circle,fill=ink,inner sep=2.75pt] at (\x,-6.96){};}
\end{tikzpicture}
```
