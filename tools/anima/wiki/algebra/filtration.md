+++
order = 24
keywords = ["滤对象", "上升滤链", "下降滤链", "filtered object", "升滤链", "降滤链", "谱序列", "spectral sequence", "décalage", "decalage", "Beilinson"]
catalog_order = 67
related = ["associated-graded-object", "associated-graded-algebra", "derived-rees-filtration", "slice-filtration", "filtered-category"]
glossary = ["I:filtration"]
tags = ["GBY4"]

[[references]]
author = "Benjamin Antieau"
title = "Spectral sequences, décalage, and the Beilinson t-structure"
url = "https://arxiv.org/pdf/2411.09115"
lang = "en"
locators = [{ locator = "Definitions 3.24–3.25", page = 10 }, { locator = "Definition 4.4, Construction 4.5 and Remark 4.7", page = 14 }, { locator = "Theorem 4.13 and Corollary 4.14", page = 16 }]

[[references]]
author = "The Stacks Project Authors"
title = "Spectral sequences: exact couples"
url = "https://stacks.math.columbia.edu/tag/011P"
lang = "en"
locators = [{ locator = "Lemma 12.21.4 (Tag 011P)" }]

[[references]]
author = "The Stacks Project Authors"
title = "Spectral sequences: filtered complexes"
url = "https://stacks.math.columbia.edu/tag/012K"
lang = "en"
locators = [{ locator = "§12.24 (Tag 012K)" }]
+++

# 滤链

设 $A=\mathbb Q[x]$，$n\ge0$。把次数不超过 $n$ 的多项式放在一起，得到子空间 $F_nA$。把上限从 $2$ 提高到 $3$，就可以多出一个三次项。这样得到的是一条**升滤链**。

若改取能被 $x^n$ 整除的多项式，得到的就是子空间 $F^nA=x^n A$。这些多项式在原点至少消失 $n$ 阶。例如把下限从 $2$ 提高到 $3$，$x^2$ 就不再符合条件了。$n$ 越大，子空间就越小，我们得到一条**降滤链**。

![两个三角形分别表示次数上限升高和消失阶下限降低时的包含映射。](#fig-1)
*沿着包含映射，左图的下标增大，右图的上标减小。*

在每个三角形中，从左端直接映入 $A$，或先经过相邻一项再映入 $A$，所得的映射相同。要给一般范畴中的对象 $X$ 定义滤链，就把图中的 $A$ 换成 $X$，再说明这些三角形应当怎样相容。

## 定义

设 $X$ 是范畴 $\mathcal C$ 中的对象。$X$ 上的**升滤链**由函子 $F_\bullet X$ 和从它到常值函子 $\operatorname{const}_X$ 的自然变换给出。**降滤链**用相反的指标顺序。两种函子分别写作
$$
\begin{aligned}
F_\bullet X&\colon(\mathbb Z,\leq)\to\mathcal C,\\
F^\bullet X&\colon(\mathbb Z,\geq)\to\mathcal C.
\end{aligned}
$$
自然变换给出各项到 $X$ 的态射。对 $m\le n$，它还指定从 $F_mX$ 直接到 $X$ 的态射与经 $F_nX$ 到 $X$ 的复合之间的同伦，以及这些同伦之间的全部高阶相容数据。降滤链同理。各项间的态射不必是单态射。

单独看函子 $F_\bullet$ 或 $F^\bullet$，就得到一个**滤对象**。若余极限存在，且下列相应的典范态射是等价，就称滤链**穷竭**。
$$
\operatorname*{colim}_{n\to+\infty} F_nX\to X,\qquad
\operatorname*{colim}_{n\to-\infty} F^nX\to X.
$$
若 $\mathcal C$ 有零对象，且对所有充分小的 $n$ 都有 $F_nX\simeq0$，则称升滤链**有下界**。

若 $\mathcal C$ 有零对象和推出，就可以把态射 $u\colon A\to B$ 的[[cofiber|余纤维]]看作商，记作
$$
B/A:=B\sqcup_A0=\operatorname{cofib}(u).
$$
这个商依赖于给定的态射 $u$，无需假定 $u$ 是单态射。例如，在经典模范畴中，$B/A$ 就是 $B/\operatorname{im}u$。对滤链中相邻两项取商，就得到[[associated-graded-object|相伴分次对象]]的各分量。
$$
\begin{aligned}
\operatorname{gr}_n X&=F_nX/F_{n-1}X,\\
\operatorname{gr}^n X&=F^nX/F^{n+1}X.
\end{aligned}
$$

## 例子

**经典模.** 在经典模范畴中，映射生象是静止的，三角形的相容条件就是直接映入 $M$ 与经另一项映入 $M$ 所得的映射相等。这样的等式一旦成立，就不必另选同伦或更高的相容数据。通常还要求各项是 $M$ 的子模，滤链中的映射都是包含映射。这时穷竭是指 $\bigcup_n F_n M=M$，相邻两项的余纤维就是它们的商。

**次数与消失阶.** 回到 $A=\mathbb Q[x]$。对 $n<0$，约定 $F_nA=0$，$F^nA=A$。取 $f=2x^3+x+1$，按次数取商便只留下三次项。
$$
[f]=2[x^3]\in F_3A/F_2A.
$$
要看 $f$ 在原点的变化，先减去常数项，使 $f-f(0)$ 落在 $(x)$ 中，再模掉 $(x^2)$。
$$
[f-f(0)]=[x]\in F^1A/F^2A.
$$

多项式相乘时，次数上限可以相加，消失阶下限也可以相加。因此这两条滤链都与乘法和单位相容，即对所有整数 $p,q$ 有
$$
\begin{aligned}
1\in F_0A,\quad &F_pA\cdot F_qA\subseteq F_{p+q}A,\\
1\in F^0A,\quad &F^pA\cdot F^qA\subseteq F^{p+q}A.
\end{aligned}
$$

**相同的商.** 知道各次的商，能否认出原来的模？考虑交换群的两条滤链，两端作常值延拓。
$$
\begin{aligned}
0&\subset 2\mathbb Z/4\mathbb Z\subset\mathbb Z/4\mathbb Z,\\
0&\subset (\mathbb Z/2)\times\{0\}\subset(\mathbb Z/2)^2.
\end{aligned}
$$
两条滤链的两个商都是二阶群，但只有第一个群有四阶元。

## 性质

**逐次检验等价.** 上例只给出各次商之间的同构。如果这些同构都由同一个保滤链态射诱导，情形就不同了。

设 $X,Y$ 在稳定范畴中各带一条有下界且穷竭的升滤链。保滤链态射由 $u\colon X\to Y$、自然变换 $u_\bullet\colon F_\bullet X\to F_\bullet Y$ 和从 $F_\bullet X$ 到 $\operatorname{const}_Y$ 的两条复合之间的同伦给出。若各 $\operatorname{gr}_n(u)$ 都是等价，则 $u$ 也是等价。

当 $n$ 充分小时，两列的第 $n$ 项都为零，因而 $u_n$ 是等价。归纳时，考虑相邻两项所成的余纤维序列。

![两行是余纤维序列，两端的纵箭头是等价，中间的纵箭头由保滤链态射给出。](#fig-2)
*左边的等价来自归纳假设，右边的等价来自对分次分量的假设。*

在稳定范畴中，余纤维序列也是纤维序列。从任意对象映入，得到映射谱的纤维序列。对相应的同伦群长正合列用五引理，就知道中间的映射也诱导映射谱的等价。这对任意对象都成立，故由 Yoneda 引理，$u_n$ 是等价。取余极限，再用穷竭性，就得到 $u$ 是等价。

对经典模的子模滤链，图中两行是短正合列，直接用五引理就得到同一结论。

**分离与完备.** 如果没有下界，归纳从哪里开始？例如，在 $\mathbb Z$ 上取降滤链 $F^n=2^n\mathbb Z$（$n\ge0$），当 $n<0$ 时置 $F^n=\mathbb Z$。改用下标 $F_{-n}=F^n$，所得升滤链穷竭，却没有下界。乘以 $3$ 在每个相邻商上都诱导恒等映射，因为
$$
3a-a=2a\in 2^{n+1}\mathbb Z\qquad(a\in 2^n\mathbb Z,\ n\ge0).
$$
但在 $\mathbb Z$ 中，$1$ 没有原像。模每个 $2^n$ 都有唯一解 $3a_n\equiv1$，这些解相容，给出 $2$ 进整数 $1/3\in\mathbb Z_2$。

一般地，设经典模 $M$ 带有一条由子模组成的降滤链。考虑自然映射
$$
M\longrightarrow\lim_n M/F^nM.
$$
它的核是 $\bigcap_n F^nM$。这映射是单射时称滤链**分离**，是同构时称 $M$ **完备**。上例中交为零，$1/3$ 却不在像中。

在有可数极限的稳定范畴中，令 $X/F^nX=\operatorname{cofib}(F^nX\to X)$。取极限保持纤维序列，故有纤维序列
$$
\lim_n F^nX\longrightarrow X\longrightarrow\lim_n X/F^nX.
$$
因此，右边的态射是等价，即滤链完备，当且仅当 $\lim_n F^nX\simeq0$。

**谱的滤链.** 设 $F$ 是[[spectrum|谱]] $X$ 的一条穷竭降滤链。为简便起见，记 $F^p=F^pX$、$G^p=\operatorname{gr}^p X=F^p/F^{p+1}$。相邻两项给出余纤维序列
$$
F^{p+1}\xrightarrow{i}F^p\xrightarrow{\rho_p} G^p
\xrightarrow{\delta_p}\Sigma F^{p+1}.
$$

商模 $M/N$ 中的每个元素在 $M$ 中都有代表元。这里我们先对谱取商，再取同伦群。这时商映射 $\rho_p$ 诱导的同态 $\pi_n F^p\to\pi_nG^p$ 未必是满射。给定 $x\in\pi_n G^p$，怎样判断它能否提升到 $\pi_n F^p$？

在同伦群上仍用 $i$ 和 $\rho_p$ 表示相应的同态。利用纬悬同构 $\pi_n(\Sigma F^{p+1})\cong\pi_{n-1}F^{p+1}$，由 $\delta_p$ 得到连接同态 $\partial_p$。下图从相邻的两条同伦群长正合列中各取一段，左下方还画出了下一步要用的同态 $\rho_{p+2}$。

![上行向右的同态和两列最下方的同态都由谱的商映射诱导。右列上方是连接同态，中间一行向右的同态由滤链映射诱导。](#fig-les)
*分别沿两条横箭头向右，再转向下，就得到两段正合列。沿右列一直向下，得到复合 $\rho_{p+1}\circ\partial_p$。*

从右上角的 $x$ 出发，记 $y_1=\partial_p x\in\pi_{n-1}F^{p+1}$。由 $\pi_nG^p$ 处的正合性，$\operatorname{im}\rho_p=\ker\partial_p$。因此 $x$ 能提升当且仅当 $y_1=0$。

要判断 $y_1$ 是否为零，可以先看它在 $\pi_{n-1}G^{p+1}$ 中的像。这里 $G^{p+1}=F^{p+1}/F^{p+2}$ 是下一分次项。把右列的复合记作
$$
\mathrm{d}_1=\rho_{p+1}\circ\partial_p
\colon\pi_nG^p\longrightarrow\pi_{n-1}G^{p+1}.
$$
这个像就是 $\mathrm d_1 x=\rho_{p+1}(y_1)$。只要 $\mathrm d_1 x\ne0$，就知道 $x$ 无法提升。

若再对 $\mathrm{d}_1 x$ 作同样的运算，会得到什么？下图的两条实线箭头分别诱导右列中的两个同态。第二次运算的第一步就要用到虚线箭头。

![第一条实线箭头从第 p 次分次项指向滤链第 p+1 项的纬悬，第二条指向第 p+1 次分次项的纬悬。](#fig-d)
*第二条实线箭头和虚线箭头在同一条余纤维序列中相邻，故其复合零同伦。*

因此 $\mathrm{d}_1^2=0$。现在可以逐页构造这条滤链的**谱序列**了。每一页都带有微分，取同调便得到下一页上的群。各分次项的同伦群连同微分 $\mathrm{d}_1$ 组成第一页。用 $p$ 表示滤链指标，$n$ 表示同伦次数，则
$$
E_1(p,n;F)=\pi_n G^p,\qquad
E_2=H(E_1,\mathrm{d}_1).
$$

**第二页上的微分.** 若 $\mathrm{d}_1 x=0$，就有 $\rho_{p+1}(y_1)=0$，但 $y_1$ 本身未必为零。再看同伦群图中右列的中间一项。由 $\pi_{n-1}F^{p+1}$ 处的正合性可知
$$
\ker\rho_{p+1}=\operatorname{im}i.
$$
因此可以在 $y_1$ 左边选取一个提升 $y_2\in\pi_{n-1}F^{p+2}$，使 $i(y_2)=y_1$。从 $y_2$ 往下，就得到它在 $\pi_{n-1}G^{p+2}$ 中的像。

![右列从 x 向下先取连接像，再作投影。每个提升都在原来元素的左边，沿横箭头向右映回这个元素。](#fig-lifts)
*中列下方的 $\rho_{p+2}y_2$ 代表 $\mathrm{d}_2[x]$。若这个类为零，必要时改选 $y_2$ 使其投影为零，就可以再提升到 $y_3$。*

由 $\partial_{p+2}\rho_{p+2}=0$，投影 $\rho_{p+2}(y_2)$ 属于 $\ker\mathrm{d}_1$。若改选另一个提升，两者之差在 $\pi_{n-1}F^{p+1}$ 中的像为零，因而形如 $\partial_{p+1}z$，其中 $z\in\pi_nG^{p+1}$。投影后，两者相差 $\mathrm{d}_1z$，在第二页上为零。又因为 $\partial_p$ 在 $\mathrm{d}_1$ 的像上为零，改选 $[x]$ 的代表元也不影响结果。于是
$$
\mathrm{d}_2[x]=[\rho_{p+2}(y_2)]\in E_2(p+2,n-1;F).
$$

**微分的方向.** 假如 $\mathrm{d}_2[x]=0$，$\rho_{p+2}(y_2)$ 未必为零，但它一定是某个 $\mathrm{d}_1 z$。把 $y_2$ 换成 $y_2-\partial_{p+1}z$，投影就为零了。我们这才可以再提升一步，得到 $y_3$。

一般地，要计算第 $r$ 页上一个类 $[x]$ 的微分，先把 $\partial_p x$ 提升到 $\pi_{n-1}F^{p+r}$，再投影到 $\pi_{n-1}G^{p+r}$，所得的类就是 $\mathrm{d}_r[x]$。只有最初的连接同态降低了同伦次数。连接像已经在第 $p+1$ 项，接下来每提升一次，滤链的指标就增加 $1$。经过 $r-1$ 次提升，就得到
$$
\mathrm{d}_r\colon E_r(p,n;F)\longrightarrow E_r(p+r,n-1;F).
$$

上式用 $(p,n)$ 标记各项。画图时常用上同调次数，把总次数 $-n$ 分成 $p+q$，改用 $(p,q)$ 标记同一项。也就是说，
$$
q=-p-n,\qquad E_r^{p,q}=E_r(p,-p-q;F).
$$
例如，$\mathrm{d}_1$ 把 $p$ 增加 $1$，把 $n$ 减少 $1$，所以 $q$ 不变，图上就向右走一格。

![在不同页上从同一位置出发，第一页向右一格，第二页向右两格向下一格，第三页向右三格向下两格。三个终点在同一条斜线上。](#fig-pages)
*横轴为滤链指标 $p$，纵轴为 $q=-p-n$。三支箭头分别属于前三页，终点的总次数都是 $p+q+1$。*

一般地，$\mathrm{d}_r$ 把总次数增加 $1$。横坐标增加了 $r$，纵坐标就要减少 $r-1$，所以
$$
\mathrm{d}_r\colon E_r^{p,q}\longrightarrow E_r^{p+r,q-r+1}.
$$

**收敛与扩张.** 假设 $p$ 充分小时滤链恒为 $X$，$p$ 充分大时恒为零。此时只有有限多个分次项可能非零，谱序列收敛到 $X$ 的同伦群。具体说，在同伦群上取各项的像，就得到一条滤链。稳定页给出的正是它的分次项。
$$
\begin{aligned}
F^p\pi_n X&=\operatorname{im}(\pi_n F^pX\to\pi_nX),\\
E_\infty(p,n;F)&\cong F^p\pi_nX/F^{p+1}\pi_nX.
\end{aligned}
$$
因此还需知道这些分次项怎样扩张，才能恢复同伦群。

例如，在前面两条四阶群的滤链中，各记原群为 $M$，阶为 $2$ 的子群为 $H$。对它们取 [[eilenberg-maclane-spectrum|Eilenberg–MacLane 谱]]，在 $X=\mathrm H(M)$ 上得到降滤链，两端作常值延拓。
$$
F^2X=0\longrightarrow F^1X=\mathrm H(H)
\longrightarrow F^0X=\mathrm H(M).
$$
由于 $H\to M$ 是单射，$G^0\simeq\mathrm H(M/H)$。所以 $G^0$ 和 $G^1$ 都等价于 $\mathrm H(\mathbb Z/2)$。第一页只有 $(p,n)=(0,0),(1,0)$ 两项非零。所有微分都把同伦次数降低 $1$，故全为零。两条谱序列的各页分别同构，$\pi_0 X$ 却分别是 $\mathbb Z/4$ 和 $(\mathbb Z/2)^2$。只看各页和微分，分不出这两个扩张中哪一个分裂。

**Décalage.** 取第一页的同调可以算出第二页的群。要算第二页的微分，我们还得回到滤链里找提升。能否改造这条滤链，让第二页连同微分一起成为新滤链的第一页？

因为 $p+n=-q$，固定 $a=p+n$ 就是取第一页上 $q=-a$ 的一行。$\mathrm{d}_1$ 沿着这一行向右，所以这一行组成上链复形 $C_a$，其中 $C_a^p=\pi_{a-p}G^p$。

把 $C_a$ 改写成链复形时，上链次数 $p$ 就变成链次数 $-p$。在 $D(\mathbb Z)$ 的标准 $t$-结构下，同调群也可以用同伦群的记号表示。因此当 $a=p+n$ 时，
$$
E_2(p,n;F)=H^p(C_a)=H_{-p}(C_a)=\pi_{-p}(C_a).
$$
要把整个复形放进新滤链的同一个分次项中，先用 Beilinson [[t-structure|$t$-结构]]截断整条滤链。截断 $\tau^B_{\ge a}F$ 在原来第 $p$ 次分次项上保留的是 $p+n\ge a$ 的同伦群，即
$$
\operatorname{gr}^p(\tau^B_{\ge a}F)
\simeq \tau_{\ge a-p}G^p.
$$
固定 $a$，沿原来的滤链方向取余极限，得到
$$
\operatorname{Dec}(F)^a
=\operatorname*{colim}_{p\to-\infty}(\tau^B_{\ge a}F)^p.
$$
截断之间的态射从 $a+1$ 指向 $a$。各截断又都映到 $F$，所以取余极限后得到 $X$ 上的一条降滤链，称为 $F$ 的 **décalage**。

相邻截断 $\tau^B_{\ge a+1}F\to\tau^B_{\ge a}F$ 的商仍是一条滤链。它在每个分次项上只保留 $p+n=a$ 的同伦群，连接态射给出 $C_a$ 的微分。按 Beilinson $t$-结构的构造，心中的对象 $\pi_a^B(F)$ 对应于复形 $C_a$，而相邻截断的商是它的平移 $\pi_a^B(F)[a]$。沿 $p$ 取余极限，就得到 $\operatorname{gr}^a\operatorname{Dec}(F)$。

平移 $[a]$ 把同伦次数 $n-a$ 移到 $n$，而 $n-a$ 对应的上同调次数是 $a-n$。所以
$$
\pi_n\operatorname{gr}^a\operatorname{Dec}(F)\cong\pi_{n-a}(C_a)=H^{a-n}(C_a).
$$
代入 $a=p+n$，便得到
$$
E_1(p+n,n;\operatorname{Dec}(F))\cong E_2(p,n;F).
$$
比较定理说明，这个同构还把新滤链的 $\mathrm{d}_1$ 对应到原来的 $\mathrm{d}_2$。例如，新滤链中终点的两个指标为 $(p+n+1,n-1)$，换回原滤链的指标，正是 $(p+n+1)-(n-1)=p+2$。反复作 décalage，原来的每一页及其微分都可按第一页来算。
$$
E_r(p,n;F)\cong
E_1\bigl(p+(r-1)n,n;\operatorname{Dec}^{r-1}(F)\bigr).
$$

## 关联

**主符号.** 在 $\mathbb Q[x]$ 的微分算子环上按阶数取升滤链。令 $\xi$ 表示 $\partial_x$ 在[[associated-graded-algebra|相伴分次代数]]中的像，则 $x\partial_x^2+\partial_x$ 与 $x\partial_x^2$ 的二阶主符号都是 $x\xi^2$，因为两者只差一阶算子。

**上链复形.** 对上链复形 $K$ 的有限降滤链，设各项是子复形，两端分别为 $K$ 和 $0$。取相应的 $\mathrm H\mathbb Z$-模谱，便有 $\pi_nX=H^{-n}(K)$。有时从第零页排起，用分次复形自身的微分作 $\mathrm{d}_0$。取上同调就得到上面的第一页。
$$
\begin{aligned}
E_0^{p,q}&=(\operatorname{gr}^p K)^{p+q},\\
E_1^{p,q}&=H^{p+q}(\operatorname{gr}^p K),\\
E_\infty^{p,q}&\cong\operatorname{gr}^p H^{p+q}(K).
\end{aligned}
$$

**切片滤链.** 设 $\iota^j$ 为 $j$-[[effective-motivic-spectrum|有效母题谱]]的包含函子，$r^j$ 为其右伴随。伴随的余单位给出 $f_jE=\iota^j r^jE\to E$。每个 $(j+1)$-有效谱也是 $j$-有效谱，故由伴随，$f_{j+1}E\to E$ 经 $f_jE$ 分解。由此得到母题谱 $E$ 的[[slice-filtration|切片滤链]]，相邻两项给出第 $j$ 切片
$$
s^j(E)=\operatorname{cofib}(f_{j+1}E\to f_jE).
$$

## 补充

### 微分为什么与提升的选择无关？

把同伦群长正合列中的一段写成
$$
D_n^{p+1}\xrightarrow{i} D_n^p
 \xrightarrow{\rho} P_n^p\xrightarrow{\partial}
 D_{n-1}^{p+1}\xrightarrow{i}D_{n-1}^p,
$$
其中 $D_n^p=\pi_nF^p$，$P_n^p=\pi_nG^p$。用 $i^k$ 记连续 $k$ 个滤链映射的复合，$i^0$ 是恒等映射。以下只写一个位置，所有核和像都按相应的次数取。

**代表元.** 在 $P_n^p$ 中取两个子群
$$
\begin{aligned}
Z_r&=\{x\mid \partial x\in\operatorname{im}i^{r-1}\},\\
B_r&=\rho(\ker i^{r-1}).
\end{aligned}
$$
$Z_r$ 中的元素正是那些连接像可以提升 $r-1$ 次的元素。$B_r$ 中的元素来自 $D_n^p$，故连接像为零，特别地 $B_r\subseteq Z_r$。当 $r=1$ 时，商群 $Z_1/B_1$ 就是 $P_n^p$。

对 $x\in Z_r$，选 $y\in D_{n-1}^{p+r}$ 使 $i^{r-1}y=\partial x$。把 $[x]$ 送到 $[\rho y]$。改选 $[x]$ 的代表元不影响 $\partial x$，两个提升之差属于 $\ker i^{r-1}$，所以在终点处给出的类也相同。由于 $\partial\rho=0$，再作用一次就得到零。

**下一页.** 若 $[\rho y]=0$，则可取 $z\in\ker i^{r-1}$ 使 $\rho y=\rho z$。由正合性，$y-z$ 来自 $D_{n-1}^{p+r+1}$，故 $\partial x\in\operatorname{im} i^r$。反之，若 $\partial x=i^r w$，取 $y=iw$ 即可见 $\rho y=0$。这就算出了微分的核。

为算微分的像，注意 $i^r y=i\partial x=0$。反过来，若 $i^r y=0$，则 $i^{r-1}y\in\ker i=\operatorname{im}\partial$，所以 $\rho y$ 的类确实来自某个 $[x]$。在同一位置比较出发和到达的微分，得到
$$
\ker\mathrm{d}_r=Z_{r+1}/B_r,\qquad
\operatorname{im}\mathrm{d}_r=B_{r+1}/B_r.
$$
因此在 $Z_r/B_r$ 上取同调就得到 $Z_{r+1}/B_{r+1}$。从第一页归纳，便知每一页都有 $E_r(p,n;F)=Z_r/B_r$。

**有限滤链.** 若 $r$ 足够大，$F^{p+r}=0$，而 $F^{p-r+1}=X$。于是 $Z_r=\ker\partial=\operatorname{im}\rho$，$B_r$ 则是 $\ker(D_n^p\to\pi_nX)$ 在 $\rho$ 下的像。把 $\rho u$ 送到 $u$ 在 $\pi_n X$ 中的像，再模去 $F^{p+1}\pi_nX$。由于 $\ker\rho=\operatorname{im}i$，改变 $u$ 不改变结果。若 $u$ 在 $\pi_nX$ 中的像属于 $F^{p+1}\pi_nX$，从 $u$ 减去一个来自 $D_n^{p+1}$ 的元素，就可使它在 $\pi_nX$ 中的像为零。因此所得满射的核恰为 $B_r$，这就得到正文中稳定页的公式。

### 第一页的微分都是零，第二页上的微分还能非零吗？

取 $A=\mathrm H\mathbb Z$。在零谱上取降滤链，只有 $F^1=F^2=A$ 非零，这两项之间取恒等映射。于是
$$
G^0\simeq\Sigma A,\qquad G^1=0,\qquad G^2\simeq A.
$$
所以第一页只有 $E_1(0,1)$ 和 $E_1(2,0)$ 非零，都是 $\mathbb Z$。两者之间隔着一个零列，$\mathrm{d}_1$ 全为零。第二页的 $\mathrm{d}_2$ 却恰好从前一项指向后一项。

取 $x\in\pi_1G^0$。连接同态 $\partial_0$ 是同构，因为 $F^0=0$。沿 $F^2\to F^1$ 提升 $\partial_0 x$ 只需用恒等映射，而 $\rho_2$ 也是同构，因为 $F^3=0$。所以
$$
\mathrm{d}_2\colon E_2(0,1;F)\xrightarrow{\sim}E_2(2,0;F).
$$

看 $\operatorname{Dec}(F)$。当 $a=1$ 时，两个非零分次项都满足 $p+n\ge1$，所以截断保留原滤链，余极限为零。当 $a=2$ 时，截断只留下第 $2$ 次分次项 $A$，余极限为 $A$。当 $a=3$ 时，两个分次项都消失。于是新滤链在这三步上是
$$
\underset{a=3}{0}\longrightarrow\underset{a=2}{A}\longrightarrow\underset{a=1}{0}.
$$
此时第 $1$ 次分次项是 $\Sigma A$，第 $2$ 次分次项是 $A$。新滤链的 $\mathrm{d}_1$ 由等价 $\Sigma A\to\Sigma A$ 诱导，又一次得到原滤链的 $\mathrm{d}_2$ 是同构。第三页全为零，和零谱的同伦群相符。

# filtration

Let $A=\mathbb Q[x]$ and $n\ge0$. The polynomials of degree at most $n$ form a subspace $F_nA$. Raising the bound from $2$ to $3$ allows an additional cubic term. This gives an **increasing filtration**.

Instead, take $F^nA=x^nA$, the subspace of polynomials that vanish to order at least $n$ at the origin. For example, raising the required order of vanishing from $2$ to $3$ excludes $x^2$. The subspaces shrink as $n$ increases, giving a **decreasing filtration**.

![Two triangles of inclusions into A, one for degree and one for order of vanishing.](#fig-1)
*The lower index increases along the inclusion on the left. The upper index decreases on the right.*

In each triangle the direct inclusion into $A$ agrees with the composite through the adjacent subspace. To define filtrations in a general category, we keep the transition maps and their compatibility with the maps to the ambient object.

## Definition

Let $X$ be an object of a category $\mathcal C$. An **increasing filtration** on $X$ consists of a functor $F_\bullet X$ and a natural transformation from it to the constant functor $\operatorname{const}_X$. A **decreasing filtration** uses the reverse order. The two indexing conventions are
$$
\begin{aligned}
F_\bullet X&\colon(\mathbb Z,\leq)\to\mathcal C,\\
F^\bullet X&\colon(\mathbb Z,\geq)\to\mathcal C.
\end{aligned}
$$
The natural transformation supplies maps from the terms to $X$. For $m\le n$ it specifies a homotopy between the direct map from $F_mX$ to $X$ and the composite through $F_nX$, together with all higher coherences. The same applies with the order reversed. The transition maps need not be monomorphisms.

The functor alone is called a **filtered object**. A filtration is **exhaustive** if the relevant colimit exists and the corresponding canonical map below is an equivalence.
$$
\operatorname*{colim}_{n\to+\infty} F_nX\to X,\qquad
\operatorname*{colim}_{n\to-\infty} F^nX\to X.
$$
In a category with a zero object an increasing filtration is **bounded below** if $F_nX\simeq0$ for all sufficiently small $n$.

In a category with a zero object and pushouts, the [[cofiber]] of $u\colon A\to B$ plays the role of a quotient. Write
$$
B/A:=B\sqcup_A0=\operatorname{cofib}(u).
$$
The quotient depends on the given map $u$, which need not be a monomorphism. For classical modules, for instance, $B/A$ means $B/\operatorname{im}u$. The successive quotients of a filtration give the pieces of the [[associated-graded-object|associated graded object]].
$$
\begin{aligned}
\operatorname{gr}_n X&=F_nX/F_{n-1}X,\\
\operatorname{gr}^n X&=F^nX/F^{n+1}X.
\end{aligned}
$$

## Examples

**Classical modules.** Mapping animae are discrete, so compatibility amounts to equality of the two maps around each triangle. Once these equalities hold, there are no further choices of homotopies or higher coherences. One usually requires the terms to be submodules of $M$ and the maps to be inclusions. Exhaustiveness then means $\bigcup_n F_nM=M$, and the cofibers are successive quotients.

**Degree and order of vanishing.** Return to $A=\mathbb Q[x]$, setting $F_nA=0$ and $F^nA=A$ for $n<0$. For $f=2x^3+x+1$, passing to the degree-three quotient retains only the cubic term.
$$
[f]=2[x^3]\in F_3A/F_2A.
$$
To study the variation at the origin, subtract the constant term so that $f-f(0)$ lies in $(x)$, then reduce modulo $(x^2)$.
$$
[f-f(0)]=[x]\in F^1A/F^2A.
$$

Degree bounds add under multiplication, as do lower bounds on the order of vanishing. Thus both filtrations respect multiplication and the unit, in the sense that for all integers $p,q$,
$$
\begin{aligned}
1\in F_0A,\quad &F_pA\cdot F_qA\subseteq F_{p+q}A,\\
1\in F^0A,\quad &F^pA\cdot F^qA\subseteq F^{p+q}A.
\end{aligned}
$$

**Identical graded pieces.** Do the successive quotients determine the module? Consider the following filtrations of abelian groups, extended constantly at both ends.
$$
\begin{aligned}
0&\subset 2\mathbb Z/4\mathbb Z\subset\mathbb Z/4\mathbb Z,\\
0&\subset (\mathbb Z/2)\times\{0\}\subset(\mathbb Z/2)^2.
\end{aligned}
$$
All four successive quotients have order two, but only the first group has an element of order four.

## Properties

**Detecting equivalences.** The preceding example gives isomorphisms between the graded pieces. It matters whether they come from a single map of filtrations.

Let $X,Y$ in a stable category carry bounded below, exhaustive increasing filtrations. A map of filtrations consists of $u\colon X\to Y$, a natural transformation $u_\bullet\colon F_\bullet X\to F_\bullet Y$, and a homotopy identifying the two resulting natural transformations from $F_\bullet X$ to $\operatorname{const}_Y$. If every $\operatorname{gr}_n(u)$ is an equivalence, so is $u$.

For sufficiently small $n$ both terms are zero, so $u_n$ is an equivalence. For the induction step use the cofiber sequences of adjacent terms.

![A map of cofiber sequences with equivalences on the left and right.](#fig-2)
*The equivalence on the left is the induction hypothesis. The one on the right is the assumption on graded pieces.*

In a stable category these are also fiber sequences. Mapping out of any object gives fiber sequences of mapping spectra. The five lemma applied to their long exact sequences of homotopy groups gives an equivalence in the middle. This holds for every test object, so the Yoneda lemma shows that $u_n$ is an equivalence. Taking colimits and using exhaustiveness proves the claim.

For filtrations by submodules of classical modules, the rows are short exact sequences, so the five lemma applies directly.

**Separatedness and completeness.** Without a lower bound there may be no starting point for the induction. On $\mathbb Z$ set $F^n=2^n\mathbb Z$ for $n\ge0$ and $F^n=\mathbb Z$ for $n<0$. Reindexing by $F_{-n}=F^n$ gives an exhaustive increasing filtration with no lower bound. Multiplication by $3$ induces the identity on every graded piece since
$$
3a-a=2a\in 2^{n+1}\mathbb Z\qquad(a\in 2^n\mathbb Z,\ n\ge0).
$$
Yet $1$ has no preimage in $\mathbb Z$. The unique solutions of $3a_n\equiv1$ modulo $2^n$ are compatible and define the $2$-adic integer $1/3\in\mathbb Z_2$.

For a classical module $M$ with a decreasing filtration by submodules, consider the natural map
$$
M\longrightarrow\lim_n M/F^nM.
$$
Its kernel is $\bigcap_n F^nM$. The filtration is **separated** if the map is injective, and $M$ is **complete** if it is an isomorphism. In the example the intersection is zero, but $1/3$ is missing from the image.

In a stable category with countable limits, put $X/F^nX=\operatorname{cofib}(F^nX\to X)$. Limits preserve fiber sequences, giving a fiber sequence
$$
\lim_n F^nX\longrightarrow X\longrightarrow\lim_n X/F^nX.
$$
Thus the filtration is complete, meaning the right-hand map is an equivalence, precisely when $\lim_n F^nX\simeq0$.

**Filtered spectra.** Let $F$ be an exhaustive decreasing filtration of a [[spectrum|spectrum]] $X$. Write $F^p=F^pX$ and $G^p=\operatorname{gr}^p X=F^p/F^{p+1}$. Two consecutive stages give the cofiber sequence
$$
F^{p+1}\xrightarrow{i}F^p\xrightarrow{\rho_p} G^p
\xrightarrow{\delta_p}\Sigma F^{p+1}.
$$

Every element of a quotient module $M/N$ has a representative in $M$. Here we first take a quotient of spectra and then pass to homotopy groups. The homomorphism $\pi_nF^p\to\pi_n G^p$ induced by the quotient map $\rho_p$ need not be surjective. How can we tell whether $x\in\pi_nG^p$ lifts to $\pi_nF^p$?

We also use $i$ and $\rho_p$ for the induced homomorphisms on homotopy groups. Under the suspension isomorphism $\pi_n(\Sigma F^{p+1})\cong\pi_{n-1}F^{p+1}$, $\delta_p$ induces the connecting homomorphism $\partial_p$. The diagram shows portions of two successive long exact sequences, together with the map $\rho_{p+2}$ at the lower left, which we will use in the next step.

![The top horizontal arrow and the two lower vertical arrows are homomorphisms induced by quotient maps of spectra. The connecting homomorphism runs down the upper part of the right column. The middle horizontal arrow comes from the filtration.](#fig-les)
*Reading right and then down gives an exact sequence at each corner. Reading straight down the right column gives $\rho_{p+1}\circ\partial_p$.*

Start with $x$ at the upper right and put $y_1=\partial_p x\in\pi_{n-1}F^{p+1}$. Exactness at $\pi_nG^p$ gives $\operatorname{im}\rho_p=\ker\partial_p$. Thus $x$ lifts if and only if $y_1=0$.

To test whether $y_1$ vanishes, first take its image in the homotopy group of the next quotient $G^{p+1}=F^{p+1}/F^{p+2}$. Write the composite down the right column as
$$
\mathrm{d}_1=\rho_{p+1}\circ\partial_p
\colon \pi_n G^p\longrightarrow\pi_{n-1}G^{p+1}.
$$
The image of $y_1$ is $\mathrm{d}_1x=\rho_{p+1}(y_1)$. If $\mathrm{d}_1x\ne0$, then $x$ cannot lift.

What happens if we apply the same construction to $\mathrm{d}_1 x$? The two solid arrows below induce the two maps in the right column. The dashed arrow gives the first step in the next application.

![The connecting map takes the graded piece in degree p to the suspension of the next stage. The second solid arrow projects to the suspension of the next graded piece.](#fig-d)
*The second solid arrow and the dashed arrow are consecutive maps in a cofiber sequence, so their composite is nullhomotopic.*

Thus $\mathrm{d}_1^2=0$. We can now construct the **spectral sequence** of the filtration page by page. Each page carries a differential, and taking homology gives the groups on the next page. The homotopy groups of the graded pieces, together with $\mathrm{d}_1$, form the first page. Writing $p$ for the filtration degree and $n$ for the homotopy degree, we obtain
$$
E_1(p,n;F)=\pi_n G^p,\qquad
E_2=H(E_1,\mathrm{d}_1).
$$

**The differential on the second page.** If $\mathrm{d}_1 x=0$, then $\rho_{p+1}(y_1)=0$, but $y_1$ itself need not vanish. In the diagram of homotopy groups, exactness at $\pi_{n-1}F^{p+1}$ gives
$$
\ker\rho_{p+1}=\operatorname{im}i.
$$
We can therefore choose a lift $y_2\in\pi_{n-1}F^{p+2}$ to the left of $y_1$, with $i(y_2)=y_1$. Moving down from $y_2$ gives its image in $\pi_{n-1}G^{p+2}$.

![In the right column, the connecting homomorphism sends x to y₁ and the next map projects y₁ to the graded piece. Each lift lies to the left of the element it maps to.](#fig-lifts)
*The element $\rho_{p+2}y_2$ at the bottom of the middle column represents $\mathrm{d}_2[x]$. If this class vanishes, we can change $y_2$ if necessary to make its projection zero and then lift it to $y_3$.*

Since $\partial_{p+2}\rho_{p+2}=0$, the projection $\rho_{p+2}(y_2)$ is a cycle on the first page. Two choices of $y_2$ differ by an element mapping to zero in $\pi_{n-1}F^{p+1}$. By exactness their difference is $\partial_{p+1}z$ for some $z\in\pi_n G^{p+1}$. The projections then differ by $\mathrm{d}_1 z$, which vanishes on the second page. Changing the representative $x$ also leaves the answer unchanged since $\partial_p$ kills the image of $\mathrm{d}_1$. Thus
$$
\mathrm{d}_2[x]=[\rho_{p+2}(y_2)]\in E_2(p+2,n-1;F).
$$

**The direction of the differentials.** If $\mathrm{d}_2[x]=0$, the projection $\rho_{p+2}(y_2)$ need not vanish. It is, however, of the form $\mathrm{d}_1 z$. Replacing $y_2$ by $y_2-\partial_{p+1}z$ makes its projection vanish, so we can lift one step further to $y_3$.

In general, on page $r$ lift $\partial_p x$ to $\pi_{n-1}F^{p+r}$ and project to $\pi_{n-1}G^{p+r}$. The resulting class is $\mathrm{d}_r[x]$. Only the initial connecting homomorphism lowers the homotopy degree. Its value lies in filtration degree $p+1$. Each of the next $r-1$ lifts raises the filtration degree by one, giving
$$
\mathrm{d}_r\colon E_r(p,n;F)\longrightarrow E_r(p+r,n-1;F).
$$

So far we have indexed the terms by $(p,n)$. For the plot we switch to cohomological indexing. Write the total degree $-n$ as $p+q$ and label the same term by $(p,q)$. Thus
$$
q=-p-n,\qquad E_r^{p,q}=E_r(p,-p-q;F).
$$
For example, $\mathrm{d}_1$ increases $p$ by one and decreases $n$ by one. This leaves $q$ unchanged, so the arrow goes one step to the right.

![From the same position on different pages, the first differential goes one step right, the second two right and one down, and the third three right and two down. The endpoints lie on one diagonal.](#fig-pages)
*The horizontal coordinate is $p$ and the vertical coordinate is $q=-p-n$. The arrows belong to three different pages. Their endpoints all have total degree $p+q+1$.*

In general, $\mathrm{d}_r$ increases the total degree by one. Since the horizontal coordinate increases by $r$, the vertical coordinate decreases by $r-1$, giving
$$
\mathrm{d}_r\colon E_r^{p,q}\longrightarrow E_r^{p+r,q-r+1}.
$$

**Convergence and extensions.** Suppose the filtration is constant at $X$ for $p\ll0$ and at zero for $p\gg0$. Only finitely many graded pieces can be nonzero. The spectral sequence then converges to the homotopy groups of $X$. The induced filtration and the stable terms satisfy
$$
\begin{aligned}
F^p\pi_n X&=\operatorname{im}(\pi_n F^pX\to\pi_nX),\\
E_\infty(p,n;F)&\cong F^p\pi_nX/F^{p+1}\pi_nX.
\end{aligned}
$$
To recover the homotopy groups we still need to determine the extensions between the graded pieces.

For each of the groups $M$ of order four in the example above, let $H$ denote the chosen subgroup of order two. Taking [[eilenberg-maclane-spectrum|Eilenberg–MacLane spectra]] gives a decreasing filtration of $X=\mathrm H(M)$, extended constantly at both ends,
$$
F^2X=0\longrightarrow F^1X=\mathrm H(H)
\longrightarrow F^0X=\mathrm H(M).
$$
Since $H\to M$ is injective, $G^0\simeq\mathrm H(M/H)$. Thus both $G^0$ and $G^1$ are equivalent to $\mathrm H(\mathbb Z/2)$. Only the terms at $(p,n)=(0,0),(1,0)$ are nonzero on the first page. All differentials lower the homotopy degree by one, so they all vanish. The corresponding pages are isomorphic, yet the two groups $\pi_0 X$ are $\mathbb Z/4$ and $(\mathbb Z/2)^2$. The pages and their differentials cannot tell us which extension splits.

**Décalage.** Taking homology on the first page gave us the groups on the second page. To compute the next differential we went back to the filtration to find lifts. Can we change the filtration so that its first page gives the original second page, differential included?

Since $p+n=-q$, fixing $a=p+n$ picks out the row $q=-a$ on the first page. The first differential runs to the right along this row, giving a cochain complex $C_a$ with $C_a^p=\pi_{a-p}G^p$.

Reindexing $C_a$ as a chain complex places the term in cohomological degree $p$ in homological degree $-p$. For the standard $t$-structure on $D(\mathbb Z)$, we can also write homology groups in homotopy notation. Thus for $a=p+n$ we have
$$
E_2(p,n;F)=H^p(C_a)=H_{-p}(C_a)=\pi_{-p}(C_a).
$$
To put this whole complex in a single graded piece of the new filtration, truncate the original filtration in the Beilinson [[t-structure|$t$-structure]]. On the graded piece in degree $p$, the truncation $\tau^B_{\ge a}F$ retains the homotopy groups with $p+n\ge a$. Thus
$$
\operatorname{gr}^p(\tau^B_{\ge a}F)
\simeq \tau_{\ge a-p}G^p.
$$
For each $a$, take the colimit along the original filtration to obtain
$$
\operatorname{Dec}(F)^a
=\operatorname*{colim}_{p\to-\infty}(\tau^B_{\ge a}F)^p.
$$
The truncation at $a+1$ maps to the one at $a$, and both map to $F$. Taking colimits therefore gives a new decreasing filtration of $X$, the **décalage** of $F$.

The quotient of the successive truncations $\tau^B_{\ge a+1}F\to\tau^B_{\ge a}F$ is itself a filtration. Its graded pieces retain only the homotopy groups with $p+n=a$, and the connecting maps give the differential of $C_a$. By the construction of the Beilinson $t$-structure, the object $\pi_a^B(F)$ in the heart corresponds to the complex $C_a$, and the quotient is its shift $\pi_a^B(F)[a]$. Taking the colimit over $p$ gives $\operatorname{gr}^a\operatorname{Dec}(F)$.

The shift $[a]$ moves homotopy degree $n-a$ to degree $n$. On $C_a$, homotopy degree $n-a$ is cohomological degree $a-n$, so
$$
\pi_n\operatorname{gr}^a\operatorname{Dec}(F)\cong\pi_{n-a}(C_a)=H^{a-n}(C_a).
$$
Substituting $a=p+n$ gives
$$
E_1(p+n,n;\operatorname{Dec}(F))\cong E_2(p,n;F).
$$
The comparison theorem identifies $\mathrm{d}_1$ for the new filtration with $\mathrm{d}_2$ for the original one. For instance, the target has indices $(p+n+1,n-1)$ in the new filtration, hence filtration degree $(p+n+1)-(n-1)=p+2$ in the original one. Iterating décalage gives the same description for every page, including its differential.
$$
E_r(p,n;F)\cong
E_1\bigl(p+(r-1)n,n;\operatorname{Dec}^{r-1}(F)\bigr).
$$

## Connections

**Principal symbol.** Filter differential operators on $\mathbb Q[x]$ by order and let $\xi$ be the class of $\partial_x$ in the [[associated-graded-algebra|associated graded algebra]]. The operators $x\partial_x^2+\partial_x$ and $x\partial_x^2$ have the same principal symbol $x\xi^2$ since they differ by an operator of order one.

**Cochain complexes.** Let $K$ be a cochain complex with a finite decreasing filtration by subcomplexes, constant at $K$ and $0$ at the two ends. The corresponding $\mathrm H\mathbb Z$-module spectrum has $\pi_nX=H^{-n}(K)$. One can start on page zero with the internal differential of each graded complex as $\mathrm{d}_0$. Taking cohomology then gives the first page above.
$$
\begin{aligned}
E_0^{p,q}&=(\operatorname{gr}^p K)^{p+q},\\
E_1^{p,q}&=H^{p+q}(\operatorname{gr}^p K),\\
E_\infty^{p,q}&\cong\operatorname{gr}^p H^{p+q}(K).
\end{aligned}
$$

**Slice filtration.** Let $\iota^j$ denote the inclusion of $j$-[[effective-motivic-spectrum|effective motivic spectra]] and $r^j$ its right adjoint. The counits give maps $f_jE=\iota^jr^jE\to E$. Since every $(j+1)$-effective spectrum is $j$-effective, the adjunction factors $f_{j+1}E\to E$ through $f_jE$. These maps give the [[slice-filtration|slice filtration]] of a motivic spectrum $E$. Its $j$-th slice is
$$
s^j(E)=\operatorname{cofib}(f_{j+1}E\to f_jE).
$$

## Supplements

### Why is the differential independent of the lift?

Write part of the long exact sequence of homotopy groups as
$$
D_n^{p+1}\xrightarrow{i} D_n^p
 \xrightarrow{\rho} P_n^p\xrightarrow{\partial}
 D_{n-1}^{p+1}\xrightarrow{i}D_{n-1}^p,
$$
where $D_n^p=\pi_nF^p$ and $P_n^p=\pi_nG^p$. Write $i^k$ for the composite of $k$ consecutive filtration maps, with $i^0$ the identity. We work at one bidegree at a time, taking each kernel and image in the indicated group.

**Representatives.** Consider the subgroups of $P_n^p$ given by
$$
\begin{aligned}
Z_r&=\{x\mid \partial x\in\operatorname{im}i^{r-1}\},\\
B_r&=\rho(\ker i^{r-1}).
\end{aligned}
$$
The elements of $Z_r$ are exactly those for which $\partial x$ lifts $r-1$ times. Every element of $B_r$ comes from $D_n^p$ and hence maps to zero under $\partial$. In particular, $B_r\subseteq Z_r$. For $r=1$ the quotient $Z_1/B_1$ is $P_n^p$.

For $x\in Z_r$ choose $y\in D_{n-1}^{p+r}$ with $i^{r-1}y=\partial x$ and send $[x]$ to $[\rho y]$. Changing the representative of $[x]$ leaves $\partial x$ unchanged. Any two lifts differ by an element of $\ker i^{r-1}$, so their projections give the same class. Applying this operation twice gives zero since $\partial\rho=0$.

**The next page.** If $[\rho y]=0$, take $z\in\ker i^{r-1}$ with $\rho y=\rho z$. Exactness gives a lift of $y-z$ to $D_{n-1}^{p+r+1}$, so $\partial x\in\operatorname{im} i^r$. Conversely, if $\partial x=i^r w$, we may take $y=iw$, which gives $\rho y=0$. This identifies the kernel of the differential.

For the image, note that $i^r y=i\partial x=0$. Conversely, if $i^r y=0$, then $i^{r-1}y\in\ker i=\operatorname{im}\partial$, so the class of $\rho y$ comes from some $[x]$. At any fixed position the kernel of the outgoing differential and the image of the incoming one are
$$
\ker\mathrm{d}_r=Z_{r+1}/B_r,\qquad
\operatorname{im}\mathrm{d}_r=B_{r+1}/B_r.
$$
Taking homology on $Z_r/B_r$ gives $Z_{r+1}/B_{r+1}$. Induction from the first page now gives $E_r(p,n;F)=Z_r/B_r$ for every $r\ge1$.

**Finite filtrations.** For sufficiently large $r$, we have $F^{p+r}=0$ and $F^{p-r+1}=X$. Thus $Z_r=\ker\partial=\operatorname{im}\rho$, while $B_r$ is the image of $\ker(D_n^p\to\pi_nX)$ under $\rho$. Send $\rho u$ to the image of $u$ in $\pi_n X$ modulo $F^{p+1}\pi_nX$. Since $\ker\rho=\operatorname{im}i$, the choice of $u$ does not matter. If the image of $u$ in $\pi_nX$ belongs to $F^{p+1}\pi_nX$, we can subtract an element coming from $D_n^{p+1}$ to make that image zero. Thus the surjection onto $F^p\pi_nX/F^{p+1}\pi_nX$ has kernel $B_r$, giving the formula for the stable page.

### Can the second differential be nonzero if all the first differentials vanish?

Put $A=\mathrm H\mathbb Z$. Filter the zero spectrum by setting $F^1=F^2=A$ with the identity between them and all other stages zero. Then
$$
G^0\simeq\Sigma A,\qquad G^1=0,\qquad G^2\simeq A.
$$
The only nonzero groups on the first page are $E_1(0,1)$ and $E_1(2,0)$, both isomorphic to $\mathbb Z$. An empty column separates them, so $\mathrm{d}_1$ vanishes. On the second page $\mathrm{d}_2$ goes from the first of these groups to the second.

Take $x\in\pi_1G^0$. Since $F^0=0$, the connecting homomorphism $\partial_0$ is an isomorphism. The lift of $\partial_0 x$ along $F^2\to F^1$ uses the identity, and $\rho_2$ is an isomorphism since $F^3=0$. Thus
$$
\mathrm{d}_2\colon E_2(0,1;F)\xrightarrow{\sim}E_2(2,0;F).
$$

Consider $\operatorname{Dec}(F)$. For $a=1$ both nonzero groups satisfy $p+n\ge1$. The truncation retains the original filtration, whose colimit is zero. For $a=2$ the only surviving graded piece is $A$ in degree $2$, so the colimit is $A$. For $a=3$ both pieces vanish. Thus the three stages of the new filtration are
$$
\underset{a=3}{0}\longrightarrow\underset{a=2}{A}\longrightarrow\underset{a=1}{0}.
$$
The graded pieces in degrees $1$ and $2$ are $\Sigma A$ and $A$, respectively. An equivalence $\Sigma A\to\Sigma A$ induces the new first differential, again showing that the original second differential is an isomorphism. The third page vanishes, as do the homotopy groups of the zero spectrum.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[row sep=1.65em,column sep=1.8em]
F_nA \ar[r,hook] \ar[dr,hook] & F_{n+1}A \ar[d,hook] & F^{n+1}A \ar[r,hook] \ar[dr,hook] & F^nA \ar[d,hook]\\
& A && A
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[row sep=2.1em,column sep=2em]
F_{n-1}X \ar[r] \ar[d,"{u_{n-1}}","{\sim}"'] & F_nX \ar[r] \ar[d,"{u_n}"] & \operatorname{gr}_n X \ar[d,"{\operatorname{gr}_n(u)}","{\sim}"']\\
F_{n-1}Y \ar[r] & F_nY \ar[r] & \operatorname{gr}_n Y
\end{tikzcd}
```

```tikz fig-les
\begin{tikzcd}[column sep=3.6em,row sep=2.5em]
\pi_n F^p \arrow[r,"\rho_p"] & \pi_n G^p \arrow[d,"\partial_p",teal!65!black]\\
\pi_{n-1}F^{p+2} \arrow[r,"i"] \arrow[d,"{\rho_{p+2}}"',blue!70!black] &
\pi_{n-1}F^{p+1} \arrow[d,"{\rho_{p+1}}",teal!65!black]\\
\pi_{n-1}G^{p+2} & \pi_{n-1}G^{p+1}
\end{tikzcd}
```

```tikz fig-d
\begin{tikzcd}[column sep=2em,row sep=2em]
G^p \arrow[r,"\delta_p",teal!65!black] & \Sigma F^{p+1} \arrow[r,"{\Sigma \rho_{p+1}}",teal!65!black] & \Sigma G^{p+1} \arrow[d,dashed,"{\Sigma\delta_{p+1}}",red!65!black]\\
& & \Sigma^2 F^{p+2}
\end{tikzcd}
```

```tikz fig-lifts
\begin{tikzcd}[column sep=1.7em,row sep=2.2em]
& & x \arrow[d,mapsto,"\partial_p",teal!65!black]\\
y_3 \arrow[r,dashed,mapsto,"i"] \arrow[d,mapsto,"{\rho_{p+3}}"',red!65!black] &
y_2 \arrow[r,mapsto,"i"] \arrow[d,mapsto,"{\rho_{p+2}}"',blue!70!black] &
y_1 \arrow[d,mapsto,"{\rho_{p+1}}",teal!65!black]\\
\rho_{p+3} y_3 & \rho_{p+2} y_2 & \rho_{p+1} y_1
\end{tikzcd}
```

```tikz fig-pages
\begin{tikzpicture}[x=1.54cm,y=1.28cm,>=Latex]
\foreach \i in {0,1,2,3} {
  \draw[black!17] (\i,.29) -- (\i,-2.23);
  \foreach \j in {0,-1,-2}{\fill[black!33] (\i,\j) circle(1.1pt);}
}
\foreach \j in {0,-1,-2} {\draw[black!17] (-.2,\j)--(3.23,\j);}
\foreach \i/\lab in {0/p,1/p+1,2/p+2,3/p+3}{\node at (\i,-2.56) {$\lab$};}
\foreach \j/\lab in {0/q,-1/q-1,-2/q-2}{\node[anchor=east] at (-.24,\j) {$\lab$};}
\draw[dashed,black!50] (.58,.42)--(3.29,-2.29);
\draw[->,very thick,teal!75!black] (0,0)--(1,0) node[midway,above] {$\mathrm{d}_1$};
\draw[->,very thick,blue!70!black] (0,0)--(2,-1) node[pos=.76,above right=-1pt] {$\mathrm{d}_2$};
\draw[->,very thick,red!65!black] (0,0)--(3,-2) node[pos=.59,below left=-1pt] {$\mathrm{d}_3$};
\fill[black] (0,0) circle(2pt);
\end{tikzpicture}
```
