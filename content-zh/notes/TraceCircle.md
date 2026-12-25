---
title: "迹里的圆周"
slug: the-circle-in-the-trace
date: 2026-12-25T00:00:00+08:00
lastmod: 2026-12-25T18:00:00+08:00
isCJKLanguage: true
math: true
traceSeries: true
draft: false
description: "把取维数写成对称幺半范畴上的自然变换，两端的层级差引出 Gestalten；算出 Aut(dim) ≃ S¹，经 Morita 范畴赋予非交换 THH(A) 圆周作用，并由 Borel 同伦纤维筛出一次泛迹。"
tags:
  - 范畴迹
  - Gestalten
  - 可对偶对象
  - 拓扑 Hochschild 同调
categories:
  - 数学
ShowToc: true
TocOpen: false
comments: true
---

<nav class="trace-path" aria-label="合集">
  <a href="/zh/notes/from-the-trace/">从线性代数的迹出发</a> <span>Gestalten 与迹 · 一</span>
</nav>

在[开篇](/zh/notes/from-trace-to-thh/)里，同一条范畴迹公式
$$
 \operatorname{tr}(\mathrm{id}_X)
 \;=\;\operatorname{ev}_X\circ\sigma_{X^\vee,X}\circ\operatorname{coev}_X
 \;\in\;\operatorname{Map}_{\mathcal C}(\mathbb 1,\mathbb 1)
$$
被我们放进两座不同的对称幺半范畴里各算了一次。

第一次在具全有限极限的伸展范畴 $(\mathsf{Span}(\mathcal C),\times,\ast)$ 中，对角线沿自身的同伦拉回直接算出圆周幂对象
$$
 \operatorname{tr}(\mathrm{id}_X)
 \;\simeq\;X\times_{X\times X}X
 \;\simeq\;X^{S^1}.
$$
这里的圆周 $S^1$ 明明白白写在指数上；当 $\mathcal C=\mathsf{An}$ 时，要转动自由环路空间 $\mathcal LX$ 里的一条闭路，平移它的圆周参数即可。

第二次换到非交换结合环谱 $A\in\mathrm{Alg}(\mathrm{Sp})$。为了绕开非交换环谱没有余积的阻碍，我们转入可表现稳定范畴组成的对称幺半范畴 $(\mathrm{Pr}^{\mathrm L}_{\mathrm{st}},\otimes,\mathrm{Sp})$，对右模范畴 $\mathrm{Mod}_A$ 计算恒等态射的迹，再在球谱 $\mathbb S$ 上求值，得到相对张量积
$$
 \operatorname{tr}(\mathrm{id}_{\mathrm{Mod}_A})(\mathbb S)
 \;\simeq\;A\otimes_{A\otimes_{\mathbb S}A^{\mathrm{op}}}A
 \;\simeq\;\mathrm{THH}(A).
$$
在交换情形 $\mathrm{THH}(A)\simeq S^1\odot A$ 里，圆周直接来自余幂因子 $S^1$；换到非交换情形，既不退回生成环展开消解、也不拆开模范畴，单站在 $\mathrm{Pr}^{\mathrm L}_{\mathrm{st}}$ 里看范畴迹 $\operatorname{tr}(\mathrm{id}_{\mathrm{Mod}_A})$，那个圆周究竟藏在哪里？

不妨把问题再往前推一步。任给一个对称幺半范畴 $(\mathcal C,\otimes,\mathbb 1)$ 与其中的可对偶对象 $X$，定义恒等态射的迹 $\dim_{\mathcal C}(X)=\operatorname{tr}(\mathrm{id}_X)$ 从头到尾只用到了张量积、对称交换与对偶配对，压根没有出现过圆周 $S^1$。单凭“取迹”这项运算本身，能不能反过来把圆周还原出来？

倘若只盯着某一个固定的范畴 $\mathcal C$，答案立刻会碰壁。取普通有理向量空间范畴 $\mathcal C=\mathsf{Vect}_{\mathbb Q}$，张量单位 $\mathbb Q$ 的自同态生象只是<strong>[静止对象](/zh/wiki/static-anima/)</strong> $\mathbb Q$（高阶同伦群全消失的生象）；二维平面 $\mathbb Q^2$ 代入迹公式算出数字 $2$，它的自同构空间只剩单点，圆周落到这里已经彻底蒸发，没有任何办法从单个输出结果 $2$ 里把 $S^1$ 找回来。反过来，若只盯着 $\mathsf{Span}(\mathsf{An})$，那里每个对象碰巧自对偶（$X^\vee=X$），算出的 $\mathcal LX$ 除旋转外还可以整条倒着走，很难分清哪些对称来自迹公式本身、哪些只是伸展范畴附赠的偶然对称。

既然单看某一次求值的结果既可能把对称抹平、又可能混入额外的偶然对称，我们就应该直接考察“取恒等态射的迹”这项**自然操作本身**。让 $\mathcal C$ 遍历对称幺半范畴（态射取对称幺半函子），任何对称幺半函子 $\mathcal C\to\mathcal D$ 都保持可对偶对象，也把 $\mathcal C$ 中张量单位的自同态送到 $\mathcal D$ 中张量单位的自同态。这就在对称幺半范畴上给出了两个取值于生象范畴 $\mathsf{An}$ 的函子
$$
 F(\mathcal C)\;=\;(\mathcal C^{\mathrm{dual}})^\simeq,\qquad
 G(\mathcal C)\;=\;\operatorname{Map}_{\mathcal C}(\mathbb 1,\mathbb 1),
$$
前者挑出 $\mathcal C$ 中全体可对偶对象组成的群胚核生象，后者取出 $\mathcal C$ 中张量单位的自同态生象。在每个 $\mathcal C$ 中把可对偶对象 $X$ 送到 $\dim_{\mathcal C}(X)=\operatorname{tr}(\mathrm{id}_X)$，恰好组成两者之间的一支自然变换
$$
 \dim\colon F\Longrightarrow G.
$$

在高阶范畴里，从 $F$ 到 $G$ 的全体自然变换连同高阶同伦组成映射生象 $\operatorname{Nat}(F,G)$，其中 $\dim$ 是一个具体的点。给每个取值 $\dim_{\mathcal C}(X)\in G(\mathcal C)$ 赋予一套自然的圆周作用，相当于把分类生象 $BS^1$ 保基点地映入 $\operatorname{Nat}(F,G)$ 中 $\dim$ 所在的连通分支，再沿各点求值送到 $G(\mathcal C)$；对基点 $\dim$ 取一次环路，对应的正是自同构**群生象**
$$
 \operatorname{Aut}_{\operatorname{Nat}(F,G)}(\dim)
 \;\coloneqq\;\Omega_{\dim}\operatorname{Nat}(F,G).
$$
于是，“取迹本身能否还原出圆周”落成了一个精确的计算目标——验证这支自然变换的自同构群生象是否满足
$$
 \operatorname{Aut}_{\operatorname{Nat}(F,G)}(\dim)
 \;\simeq\;S^1\;\simeq\;B\mathbb Z.
$$
换到分类空间上看，这就是问 $\dim$ 在 $\operatorname{Nat}(F,G)$ 中所在的连通分支是否为 $BS^1\simeq B^2\mathbb Z$，而在恒等自同构处再取一次环路所得的二阶自同构群 $\Omega_{\mathrm{id}}\operatorname{Aut}(\dim)=\pi_1\operatorname{Aut}(\dim)$ 是否为 $\mathbb Z$。

注意这里自同构群生象本身得是连通的 $S^1\simeq B\mathbb Z$，不能退化成静止整数群 $\mathbb Z$。静止群 $\mathbb Z$ 作用在 $\mathrm{THH}(A)$ 上只给出单个自等价的整数次迭代；唯有群生象本身是 $S^1\simeq B\mathbb Z$，才能在具体对象上诱导出包含全部有限挠子群 $C_p\subset S^1$ 的连续圆周作用（供开篇构造 $\mathrm{TC}$ 使用），同时也解释了为何每个单独角度的旋转都同伦于恒等（$\pi_0(S^1)=\ast$），一旦压成普通 $1$-范畴就会把整圈作用抹平。

## 同时分类 $F$ 与 $G$：从层级差引出 Gestalten {#gestalten-from-level-gap}

要算出整座自然变换空间 $\operatorname{Nat}(F,G)$，干脆的办法是看 $F$ 和 $G$ 这两个函子各自怎样被分类——用范畴论的话说，能不能为 $F$ 和 $G$ 分别找到表示对象，再用 Yoneda 引理把它们之间的自然变换一口气读出来？

一旦把 $F$ 和 $G$ 摆在一起找表示对象，一道**范畴层级差**立刻显现出来：

- 函子 $F(\mathcal C)=(\mathcal C^{\mathrm{dual}})^\simeq$ 要在对称幺半范畴 $\mathcal C$ 里挑出一个**可对偶对象**，它探测的是第 $1$ 层的范畴与对偶结构；

- 函子 $G(\mathcal C)=\operatorname{Map}_{\mathcal C}(\mathbb 1,\mathbb 1)$ 只在张量单位的自同态生象（一个带复合乘法的交换幺半生象）里挑出一个**标量点**，它探测的是低一级的第 $0$ 层生象结构。

在普通代数几何里，挑一个几何点或者挑一个标量函数值，都在同一层交换环 $\mathrm{CAlg}$ 里由自由代数（比如多项式环 $k[t]$）统一分类。现在 $F$ 住在范畴这一层，$G$ 住在标量生象这一层（往后做高阶迹时，像 $\mathrm{Mod}_A\in\mathrm{Pr}^{\mathrm L}_{\mathrm{st}}$ 还会住到更高一层）。要想在**同一个几何范畴**里同时把 $F$ 和 $G$ 表示成几何对象，充当测试“坐标环”的代数结构就得把第 $0$ 层的标量交换幺半生象 $R_0$、第 $1$ 层的对称幺半可表现范畴 $R_1$ 乃至更高层的 $R_2,\ldots$ 串成一列彼此衔接的整体。这正是 Peter Scholze 与 Germán Stefanich 发展 **Gestalten** 理论的出发点（以下沿用 [Bastiaan Cnossen 的讲义](https://animarium.org/gestalten/)与 [Scholze 的讲义](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf#page=5)记号）。

{{< definition id="def-gestalten" title="Stefanich 环、Gestalten 与 $j$-仿射对象" >}}
固定基数 $\kappa=\aleph_1$，令各层环境范畴依次为 $0\mathrm{Pr}=\mathsf{An}$、$1\mathrm{Pr}=\mathrm{Pr}^{\mathrm L}_\kappa$（对象为 $\kappa$-可表现范畴，态射保持小余极限与 $\kappa$-紧对象）以及更高层的 $j\mathrm{Pr}$，各层张量单位串成始对象——绝对基底环 $\mathbb P=(\ast,\mathsf{An},1\mathrm{Pr},\ldots)$。一个 **Stefanich 环** $R\in\mathrm{StRing}$ 是一列分层交换代数 $(R_0,R_1,R_2,\ldots)$（其中 $R_j\in\mathrm{CAlg}(j\mathrm{Pr})$），上下两层通过取张量单位的充实自态射对象锁定；特别地，在第 $1$ 层与第 $0$ 层之间满足
$$
 R_0\;\simeq\;\operatorname{Map}_{R_1}(\mathbb 1,\mathbb 1)\;\in\;\mathrm{CAlg}(\mathsf{An}),
$$
绝对基底上的第 $0$ 层只记录乘法与同伦，不预设加法或线性底域。几何范畴定义为反范畴 $\mathrm{Gest}\coloneqq\mathrm{StRing}^{\mathrm{op}}$，环 $A\in\mathrm{StRing}$ 对应的几何对象记作 $\operatorname{Gest}(A)$。对每个层级 $j\ge 0$，遗忘函子 $(-)_j\colon\mathrm{StRing}\to\mathrm{CAlg}(j\mathrm{Pr})$ 都拥有全忠实的左伴随 $i_j\colon\mathrm{CAlg}(j\mathrm{Pr})\hookrightarrow\mathrm{StRing}$（[Cnossen 推论 5.9](https://animarium.org/gestalten/entry/inclusion-n-affine-a-algebras/index.html)）；由某个 $\operatorname{Gest}(i_j C)$ 表示的几何对象称为 **$j$-仿射 Gestalt**。
{{< /definition >}}

把测试对象换成 Stefanich 环 $R$ 后（任意小对称幺半范畴稍后都能经预层延拓送入 Stefanich 环而不改变单位对象的自同态生象，不会漏掉先前的测试情形），刚才的 $F$ 和 $G$ 就成了 $\mathrm{Gest}$ 上的两个点函子：
$$
 \mathfrak D(R)\;=\;(R_1^{\mathrm{dual}})^\simeq,\qquad
 \mathbb A^1_0(R)\;=\;R_0\;\simeq\;\operatorname{Map}_{R_1}(\mathbb 1,\mathbb 1),
$$
取维数的自然变换则写成两者之间的态射 $\dim\colon\mathfrak D\to\mathbb A^1_0$。借升阶伴随 $i_j\dashv(-)_j$，我们先看 $G=\mathbb A^1_0$ 怎样当场被表示出来，再看表示 $F=\mathfrak D$ 需要补上什么：

1. **标量直线 $\mathbb A^1_0$ 的 $0$-仿射表示**：在交换幺半生象范畴 $\mathrm{CAlg}(\mathsf{An})$ 中，从目标 $R_0$ 里挑一个元素，恰好由单点生成的自由交换幺半生象 $\operatorname{Free}_{\mathbb E_\infty}(\ast)$ 分类。接上第 $0$ 层左伴随 $i_0\dashv(-)_0$，对一切测试环 $R$ 立得
   $$
    \operatorname{Map}_{\mathrm{StRing}}\bigl(i_0\operatorname{Free}_{\mathbb E_\infty}(\ast),\,R\bigr)
    \;\simeq\;\operatorname{Map}_{\mathrm{CAlg}(\mathsf{An})}\bigl(\operatorname{Free}_{\mathbb E_\infty}(\ast),\,R_0\bigr)
    \;\simeq\;R_0\;=\;\mathbb A^1_0(R).
   $$
   于是 $\mathbb A^1_0\simeq\operatorname{Gest}\bigl(i_0\operatorname{Free}_{\mathbb E_\infty}(\ast)\bigr)$ 是标准的 $0$-仿射对象。由此立刻得到一条推论：倘若另一个几何对象 $\mathfrak X\simeq\operatorname{Gest}(\mathcal A)$ 已经有了表示环 $\mathcal A\in\mathrm{StRing}$，从它映向标量直线 $\mathbb A^1_0$ 的整个函数空间就是 $\mathcal A$ 自己的第 $0$ 层生象：
   $$
    \operatorname{Map}_{\mathrm{Gest}}\bigl(\operatorname{Gest}(\mathcal A),\,\mathbb A^1_0\bigr)
    \;\simeq\;\operatorname{Map}_{\mathrm{StRing}}\bigl(i_0\operatorname{Free}_{\mathbb E_\infty}(\ast),\,\mathcal A\bigr)
    \;\simeq\;\mathcal A_0.
   $$

2. **可对偶对象模空间 $\mathfrak D$ 的 $1$-仿射表示问题**：现在轮到 $F=\mathfrak D$。既然 $\mathfrak D(R)=(R_1^{\mathrm{dual}})^\simeq$ 只向测试环的第 $1$ 层 $R_1\in\mathrm{CAlg}(1\mathrm{Pr})$ 索取一个可对偶对象，利用第 $1$ 层左伴随 $i_1\dashv(-)_1$，要找一个 $1$-仿射环 $\mathcal A=i_1\mathcal U$（其中 $\mathcal U\in\mathrm{CAlg}(1\mathrm{Pr})$）来表示 $\mathfrak D$，就是要让
   $$
    \operatorname{Map}_{\mathrm{StRing}}(i_1\mathcal U,R)
    \;\simeq\;\operatorname{Map}_{\mathrm{CAlg}(1\mathrm{Pr})}(\mathcal U,R_1)
    \;\simeq\;(R_1^{\mathrm{dual}})^\simeq
   $$
   对所有 $R_1$ 自然成立。一旦找到这样的对称幺半范畴 $\mathcal U$（连同它里头那个对应 $\mathrm{id}_{\mathcal U}$ 的泛可对偶对象 $u$），上面刚算好的推论就会把整座自然变换空间直接化简成 $\mathcal U$ 里张量单位的自同态生象：
   $$
    \operatorname{Map}_{\mathrm{Gest}}(\mathfrak D,\mathbb A^1_0)
    \;\simeq\;\mathcal A_0
    \;\simeq\;\operatorname{Map}_{\mathcal U}(\mathbb 1_{\mathcal U},\mathbb 1_{\mathcal U}),
   $$
   整道自然变换的计算由此归结为一个具体的构造问题：**在对称幺半范畴里，由单个可对偶对象自由生成的泛范畴长什么样？**

## 表出 $\mathfrak D$：泛可对偶对象与 $\operatorname{Aut}(\dim)$ {#universal-point}

我们先不预设任何小余极限，直接在小对称幺半范畴里动手搭一搭：如果只给一个可对偶对象，最少需要往范畴里放进哪些积木？

首先得有两个基本记号来区分对象本身和它的对偶：记承载原对象的位置为正向点 $+$，承载对偶对象的位置为负向点 $-$（在一般对称幺半范畴里，$X$ 与 $X^\vee$ 未必同构，例如非交换环谱上的 $\mathrm{Mod}_A$ 与 $\mathrm{Mod}_{A^{\mathrm{op}}}$，因此 $+$ 与 $-$ 不能混成同一种点）；有限个 $+$ 与 $-$ 并排摆在一起代表它们的张量积，空集 $\varnothing$ 代表张量单位 $\mathbb 1$。

再看这两类点之间有哪些由对偶结构生成的态射与同伦关系：

- **基本弧段**：除了保持 $+$ 或 $-$ 不动的恒等直线段外，余求值 $\operatorname{coev}\colon\varnothing\to -\sqcup +$ 就像左端弯过来的一只杯，从空集生出一负一正两个切点；对称交换后接求值 $\operatorname{ev}\circ\sigma\colon -\sqcup +\to\varnothing$ 则像右端扣上去的一只帽，把这两个切点重新配对回空集。

- **拉直与闭合**：把一只杯的其中一端和一只帽的同号端接拢、留出一进一出两个自由端时，对偶配对的三角恒等式要求这条 S 形弯线同伦于笔直的恒等线段；而把杯和帽的两对端点全部接拢时，整条线首尾闭合，成为空集到空集的一条有向闭圆 $d\colon\varnothing\to\varnothing$，再也没有自由端可以把它拉回空集。

- **形变空间的保留**：在高阶范畴中，把弯线拉直或者让闭圆自身滑动，光记下静止的“同构与否”还不够，需要保留固定边界领圈时一切保向光滑形变（保向微分同胚）组成的完整同伦型——一旦压扁成静止的微分同胚类，闭圆自身的所有非平凡运动都会被当场抹去。

把这几样东西原封不动地合拢，就得到了一维有向配边范畴。

{{< definition id="def-bord1" title="一维有向配边范畴 $\mathrm{Bord}^{\mathrm{or}}_1$" >}}
**一维有向配边 $\infty$-范畴** $\mathcal B=\mathrm{Bord}^{\mathrm{or}}_1$ 的对象是有限有向零维流形（即有限个带正负号的点集），从 $P$ 到 $Q$ 的态射是紧一维有向流形 $W$ 连同边界识别 $\partial W\simeq(-P)\sqcup Q$（每个连通分支是有向闭区间或有向闭圆），映射生象保留固定边界领圈的保向微分同胚空间；态射复合由沿公共边界领圈黏合给出，不交并 $\sqcup$ 给出以空流形 $\varnothing$ 为单位的对称幺半结构。
{{< /definition >}}

在 $\mathcal B$ 内部，$+$ 与 $-$ 由杯和帽配成对偶，正向点的范畴维数在字面上就是那条单圆闭配边
$$
 d\;=\;\dim_{\mathcal B}(+)\;=\;\bigl(\varnothing\xrightarrow{\;S^1\;}\varnothing\bigr).
$$
**一维配边假说**（见 [Lurie 命题 4.2.1](https://www.math.ias.edu/~lurie/papers/cobordism.pdf#page=92)、[Harpaz 定理 1.1](https://arxiv.org/pdf/1210.0229#page=2)、[Steinebrunner 定理 3.12](https://arxiv.org/pdf/1811.11654#page=15)）确认我们没有多放或少放任何东西：对任意对称幺半范畴 $\mathcal M$，在正向点 $+$ 处求值给出群胚核等价
$$
 \operatorname{Fun}^{\otimes}(\mathcal B,\mathcal M)^\simeq
 \xrightarrow[\;\sim\;]{\;Z\mapsto Z(+)\;}
 (\mathcal M^{\mathrm{dual}})^\simeq.
$$

要把小范畴 $\mathcal B$ 放进 $1\mathrm{Pr}=\mathrm{Pr}^{\mathrm L}_\kappa$ 变成表示 $\mathfrak D$ 的 Stefanich 环，只需通过 Yoneda 嵌入给它自由补上小余极限，取生象预层范畴 $\mathcal P(\mathcal B)=\operatorname{Fun}(\mathcal B^{\mathrm{op}},\mathsf{An})$ 并配备 **Day 卷积**对称幺半结构（规定 $y(P)\otimes y(Q)\simeq y(P\sqcup Q)$ 后分变量保余极限地延拓，单位为 $y(\varnothing)$，见 [Lurie《Higher Algebra》4.8.1.10–13](https://www.math.ias.edu/~lurie/papers/HA.pdf#page=710)）。这里紧性条件也刚好自动扣合：可表预层完全紧且对 Day 卷积封闭，使 $\mathcal P(\mathcal B)\in\mathrm{CAlg}(1\mathrm{Pr})$；而在任意测试层 $R_1\in\mathrm{CAlg}(1\mathrm{Pr})$ 中单位 $\mathbb 1$ 是 $\kappa$-紧的，任何可对偶对象 $X\in R_1^{\mathrm{dual}}$ 都满足 $\operatorname{Map}_{R_1}(X,-)\simeq\operatorname{Map}_{R_1}(\mathbb 1,X^\vee\otimes-)$ 从而保持 $\kappa$-滤过余极限，自动成为 $\kappa$-紧对象。因此配边函子 $\mathcal B\to R_1$ 的保余极限延拓 $\mathcal P(\mathcal B)\to R_1$ 自动保持 $\kappa$-紧对象（参见 [Adam Dauser，MFO 报告 37/2026 第 12 页](https://publications.mfo.de/bitstream/handle/mfo/4464/OWR_2026_37.pdf?sequence=1#page=12)）。

于是令
$$
 \mathcal A\;=\;i_1\mathcal P(\mathcal B),\qquad
 u\;=\;y(+)\in\mathcal A_1,
$$
把升阶伴随 $i_1\dashv(-)_1$、Day 延拓与一维配边假说串接起来，对所有测试 Stefanich 环 $R$ 都有自然等价
$$
 \operatorname{Map}_{\mathrm{StRing}}(\mathcal A,R)
 \;\simeq\;\operatorname{Map}_{\mathrm{CAlg}(1\mathrm{Pr})}\bigl(\mathcal P(\mathcal B),R_1\bigr)
 \;\simeq\;\operatorname{Fun}^{\otimes}(\mathcal B,R_1)^\simeq
 \;\simeq\;\mathfrak D(R).
$$
$\mathfrak D\simeq\operatorname{Gest}(\mathcal A)$ 由此表出为 $1$-仿射 Gestalt，$u=y(+)$ 就是它上面的泛可对偶点。

现在把 $\mathcal U=\mathcal P(\mathcal B)$ 代回上一节末的化简公式。由于对称幺半 Yoneda 嵌入 $y\colon\mathcal B\hookrightarrow\mathcal P(\mathcal B)$ 全忠实且把 $\varnothing$ 送到单位 $y(\varnothing)$，整座自然标量函数空间一步算穿：
$$
 \operatorname{Map}_{\mathrm{Gest}}(\mathfrak D,\mathbb A^1_0)
 \;\simeq\;\mathcal A_0
 \;\simeq\;\operatorname{Map}_{\mathcal P(\mathcal B)}\bigl(y(\varnothing),y(\varnothing)\bigr)
 \;\simeq\;\operatorname{Map}_{\mathcal B}(\varnothing,\varnothing).
$$
右边无非是全体紧一维有向闭流形组成的生象。每个一维有向闭流形都是有限个（设为 $m\ge 0$ 个）有向闭圆的不交并：单条有向圆 $S^1$ 在 $\mathcal B$ 中的自同构群是保向微分同胚群 $\mathrm{Diff}^+(S^1)$，所在分支为 $B\mathrm{Diff}^+(S^1)$；$m$ 条圆除了各自形变外，还允许对称群 $\Sigma_m$ 互换各圆的位置（[Steinebrunner 引理 5.8](https://arxiv.org/pdf/1811.11654#page=22)）。

记刚性旋转群为 $\mathbb T=\mathbb R/\mathbb Z\cong S^1$。任取保向微分同胚 $g\in\mathrm{Diff}^+(S^1)$，先复合逆旋转 $r_{-g(0)}\circ g$ 便固定住基点 $0\in\mathbb R/\mathbb Z$，沿万有覆盖 $\mathbb R\to\mathbb R/\mathbb Z$ 唯一提升为满足 $f(0)=0$、$f(t+1)=f(t)+1$ 且导数 $f'(t)>0$ 的光滑函数 $f\colon\mathbb R\to\mathbb R$；线性插值 $f_s(t)=(1-s)f(t)+st$（$s\in[0,1]$）全程保持导数恒正与周期平移，投回圆周就把固定基点的纤维连续收缩到 $\mathrm{id}_{S^1}$。因此旋转子群包含 $\mathbb T\hookrightarrow\mathrm{Diff}^+(S^1)$ 是同伦等价，单圆分支 $B\mathrm{Diff}^+(S^1)\simeq B\mathbb T$，整个自然函数空间按圆的个数 $m\ge 0$ 分解为自由交换幺半生象（其中下标 $h\Sigma_m$ 表示对置换群取同伦商，见[后文定义](#def-borel)）
$$
 \operatorname{Map}_{\mathrm{Gest}}(\mathfrak D,\mathbb A^1_0)
 \;\simeq\;\coprod_{m\ge 0}\bigl((B\mathbb T)^m\bigr)_{h\Sigma_m}
 \;\simeq\;\operatorname{Free}_{\mathbb E_\infty}(B\mathbb T).
$$

<figure id="trace-fig-1" class="trace-figure">
  <a href="/notebook/trace/zh/fig-03-disjoint-circles.svg" data-trace-view="image" aria-label="放大图1 · 空配边、一个圆、两个圆所给的自然函数与对称">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/zh/compact/fig-03-disjoint-circles.svg">
      <img src="/notebook/trace/zh/fig-03-disjoint-circles.svg" alt="空配边、一个圆、两个圆所给的自然函数与对称" width="838" height="250" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**图 1　从闭配边读出自然标量函数。** 连通分支按闭圆个数 $m=0,1,2,\ldots$ 排列，依次对应自然函数 $1,\dim,\dim^2,\ldots$，逐点乘法对应闭流形的不交并。除去单位分支 $m=0$，只有单圆分支 $m=1$ 不能再拆成两个非单位分支的乘积。

在泛点 $u=y(+)$ 处求值，泛维数 $\dim$ 对应的标量正是 $\dim_{\mathcal P(\mathcal B)}(u)=y(d)$，恰恰落在 $m=1$ 的单圆分支 $B\mathbb T$ 上。以 $\dim$ 为基点取环路，我们开头设下的问题当场得到肯定的回答：
$$
 \operatorname{Aut}_{\operatorname{Map}_{\mathrm{Gest}}(\mathfrak D,\mathbb A^1_0)}(\dim)
 \;=\;\Omega_{\dim}(B\mathbb T)
 \;\simeq\;\mathbb T\;=\;S^1\;\simeq\;B\mathbb Z.
$$
哪怕现在把配边图收起来，只看自然标量函数组成的乘法幺半生象，在连通分支幺半群 $\pi_0\simeq(\mathbb N,+)$ 里 $\dim$ 也是唯一不可分解的非单位分支；单凭函数乘法就能把这块 $B\mathbb T$ 分支连同它的基点环路群 $\mathbb T$ 单独认出来。圆周果真就藏在“取恒等态射的迹”这项自然操作自身的自同构群里。

## 诱导出的圆周作用与自由环路检验 {#rotation}

在自然标量函数空间 $M=\operatorname{Map}_{\mathrm{Gest}}(\mathfrak D,\mathbb A^1_0)\simeq\operatorname{Free}_{\mathbb E_\infty}(B\mathbb T)$ 中取出泛维数 $\dim$ 所在的单圆连通分支 $M_1\simeq B\mathbb T$，就能看清 $\operatorname{Aut}(\dim)\simeq\mathbb T$ 怎样落到每一个具体的维数对象上。任给测试 Stefanich 环 $R$ 与其中的可对偶对象 $Y\in\mathfrak D(R)$，在 $Y$ 处对自然函数求值给出保基点的生象映射
$$
 \mathrm{ev}_Y\colon M_1\simeq B\mathbb T
 \longrightarrow R_0\simeq\operatorname{Map}_{R_1}(\mathbb 1,\mathbb 1),
$$
把基点 $\dim$ 送到 $\dim_{R_1}(Y)$。在基点处取一次环路，便得到群生象同态
$$
 \mathbb T\;\simeq\;\Omega_{\dim}M_1
 \xrightarrow{\;\Omega\mathrm{ev}_Y\;}
 \Omega_{\dim(Y)}R_0
 \;=\;\operatorname{Aut}_{R_0}\bigl(\dim_{R_1}(Y)\bigr),
$$
这就是泛维数在 $\dim_{R_1}(Y)$ 上诱导的标准圆周作用。换从几何一侧看，若只允许 $0$-仿射目标 $\operatorname{Gest}(i_0C)$ 来探测 $\mathfrak D\simeq\operatorname{Gest}(\mathcal A)$，伴随 $i_0\dashv(-)_0$ 使一切映射都经由[绝对基底上的 $0$-仿射化](https://animarium.org/gestalten.pdf#page=94) $\operatorname{Aff}_0(\mathfrak D)=\operatorname{Gest}(i_0\mathcal A_0)$ 分解；在测试环 $R$ 上求值并代入 $\mathcal A_0\simeq\operatorname{Free}_{\mathbb E_\infty}(B\mathbb T)$，得到
$$
 \operatorname{Aff}_0(\mathfrak D)(R)
 \;\simeq\;\operatorname{Map}_{\mathrm{CAlg}(\mathsf{An})}\bigl(\mathcal A_0,R_0\bigr)
 \;\simeq\;\operatorname{Map}(B\mathbb T,R_0).
$$
典范态射 $\mathfrak D\to\operatorname{Aff}_0(\mathfrak D)\simeq(\mathbb A^1_0)^{B\mathbb T}$ 恰好把每个可对偶对象送到它的维数连同这套圆周作用。

倘若出发点是任意一座对称幺半 $\infty$-范畴 $\mathcal M$（不必预先属于 $1\mathrm{Pr}$），只需在使 $\mathcal M$ 成为小范畴的更大宇宙 $\mathbb V$ 中取 Day 卷积预层环 $R=i_1\mathcal P_{\mathbb V}(\mathcal M)$：对称幺半 Yoneda 嵌入 $y\colon\mathcal M\hookrightarrow\mathcal P_{\mathbb V}(\mathcal M)$ 把可对偶对象 $Y\in\mathcal M^{\mathrm{dual}}$ 送到 $y(Y)\in\mathfrak D(R)$，同时全忠实地保持单位对象的自同态生象 $R_0\simeq\operatorname{Map}_{\mathcal M}(\mathbb 1,\mathbb 1)$。沿分类映射 $p_{y(Y)}\colon\mathcal A\to R$ 展开第 $0$ 层，在 $y(Y)$ 处对单圆分支求值，等同于把一维配边假说给出的唯一配边函子 $Z_Y\colon\mathcal B\to\mathcal M$（满足 $Z_Y(+)\simeq Y$）限制到单圆分支上：
$$
 B\mathbb T\xrightarrow{\;\sim\;}B\mathrm{Diff}^+(S^1)
 \longhookrightarrow\operatorname{Map}_{\mathcal B}(\varnothing,\varnothing)
 \xrightarrow{\;Z_Y\;}\operatorname{Map}_{\mathcal M}(\mathbb 1,\mathbb 1).
$$
这里全程只用到对称幺半 $(\infty,1)$-范畴的结构，因为单位对象的自同态生象 $\operatorname{Map}_{\mathcal M}(\mathbb 1,\mathbb 1)$ 已经把 $1$-自态射之间的等价及全部更高阶同伦完整保留了下来。

拿开头提到的前两类范畴先行核验这套作用。在静止标量情形 $\mathcal M=\mathsf{Vect}_{\mathbb Q}$ 中，标量自同态生象 $\operatorname{Map}_{\mathsf{Vect}_{\mathbb Q}}(\mathbb Q,\mathbb Q)=\mathbb Q$ 是静止对象，连通空间 $B\mathbb T$ 映入 $\mathbb Q$ 只能落在常值映射上；对二维有理平面 $\mathbb Q^2$ 取环路后，$\mathbb T\to\Omega_2(\mathbb Q)=\{\mathrm{id}_2\}$ 自动退化为平凡作用。与此同时，$0$-仿射化映射 $\mathfrak D(i_1\mathsf{Vect}_{\mathbb Q})\to\mathbb Q$ 既抹掉了向量空间的自同构群 $\mathrm{GL}_n(\mathbb Q)$（包括一维直线上的 $\mathbb Q^\times$），又让 $-1\in\mathbb Q$ 等负数与非整数失去原像，可见 $\mathfrak D\to\operatorname{Aff}_0(\mathfrak D)$ 远非等价，$\mathfrak D$ 本身无法降到第 $0$ 层。

再看生象的伸展范畴 $\mathcal M=(\mathsf{Span}(\mathsf{An}),\times,\ast)$。要写出把 $+$ 送到空间 $X\in\mathsf{An}$ 的配边函子 $Z_X\colon\mathcal B\to\mathsf{Span}(\mathsf{An})$，忘掉切点正负号后，每个一维配边都给出底层流形的余伸展 $P\to W\leftarrow Q$；对其取映射空间函子 $X^{(-)}=\operatorname{Map}(-,X)$，沿公共切面的黏合（同伦推出）被反变地送到复合伸展所用的同伦拉回，不交并变成乘积，空集变成单点终对象，从而给出伸展
$$
 (P\longrightarrow W\longleftarrow Q)
 \;\longmapsto\;
 \bigl(X^P\longleftarrow X^W\longrightarrow X^Q\bigr).
$$
它在正向点 $+$ 处取值 $X$，由一维配边假说，这支反变取幂函子正是 $Z_X$。

<figure id="trace-fig-2" class="trace-figure">
  <a href="/notebook/trace/zh/fig-01-intervals-to-circle.svg" data-trace-view="image" aria-label="放大图2 · 两段区间先接一端，再把两个自由端相认">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/zh/compact/fig-01-intervals-to-circle.svg">
      <img src="/notebook/trace/zh/fig-01-intervals-to-circle.svg" alt="两段区间先接一端，再把两个自由端相认" width="824" height="270" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**图 2　两段区间的黏合与对角拉回。** 蓝弧 $I$ 从上往下，橙弧 $J$ 从下往上。先接拢一端保留一进一出两个自由端（左），再把余下两端接拢（右）；按上、下两个切口的次序记录端点，读到的分别是 $(0_I,1_I)$ 与 $(1_J,0_J)$。

沿图 2 右侧的竖虚线把单圆闭配边 $d=(\varnothing\xrightarrow{S^1}\varnothing)$ 切成左杯 $I=[0,1]$ 与右帽 $J=[0,1]$，就能看清 $Z_X(d)$ 如何回到[开篇的对角拉回](/zh/notes/from-trace-to-thh/#trace-in-spans)。在单段区间 $I$ 上，常值路包含与两端求值把对角线分解为
$$
 X\xrightarrow[\;\sim\;]{\;c\;}X^I
 \xrightarrow{\;(\mathrm{ev}_0,\mathrm{ev}_1)\;}X\times X,
$$
其中区间收缩 $\gamma_s(t)=\gamma((1-s)t)$ 允许右端点跟着滑动，无须固定两端就能给出 $c$ 的同伦逆。先只接拢 $1_I$ 与 $0_J$ 时（图 2 左），拼出的长区间依然可缩，$X^I\times_X X^J\simeq X$ 给出恒等伸展；再把余下两端也接拢（图 2 右），两段弧在上、下切口处的端点次序互反——把开篇里被 $\sigma\circ\Delta=\Delta$ 隐去的那次对称交换重新显露出来——复合拉回便算出
$$
 Z_X(d)\;\simeq\;X^I\times_{X^2}X^J
 \;\simeq\;X\times_{X\times X}X
 \;\simeq\;X^{S^1}\;=\;\mathcal LX.
$$
源圆 $S^1$ 逆时针旋转 $u\in\mathbb T$ 给出 $\mathrm{Diff}^+(S^1)$ 中的自同构；由于 $X^{(-)}$ 对源流形反变，改写成左作用时便用逆旋转预合成：
$$
 (u\cdot\gamma)(z)\;=\;\gamma(u^{-1}z).
$$

在 $\mathcal LX$ 上，每个固定的旋转角 $u\in\mathbb T$ 都能沿圆弧连回单位元 $1$，单独看一支映射 $u\cdot(-)\colon\mathcal LX\to\mathcal LX$ 总是同伦于恒等。要检验整圈作用不能平凡化，取 $X=S^1$，任选环绕数为 $m$ 的环 $\gamma_m(z)=z^m\in\mathcal LS^1$，让 $u=e^{2\pi it}$ 逆时针走完一整圈，再固定在基点 $1\in S^1$ 处读数：
$$
 \mathbb T\xrightarrow{\;u\mapsto u\cdot\gamma_m\;}
 \mathcal LS^1\xrightarrow{\;\mathrm{ev}_1\;}S^1,
 \qquad u\longmapsto u^{-m}.
$$

<figure id="trace-fig-3" class="trace-figure">
  <a href="/notebook/trace/zh/fig-02-bordism-circle/" data-trace-view="lab" aria-label="打开交互图3 · 恒等环在旋转作用下的轨道">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/zh/compact/fig-02-bordism-circle.svg">
      <img src="/notebook/trace/zh/fig-02-bordism-circle.svg" alt="逆时针转动恒等环的参数，在固定的 1 处读出顺时针的轨道，将角度提升到实直线" width="835" height="234" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**图 3　恒等环在旋转作用下的轨道。** 取 $u=e^{2\pi it}$。当 $t=1/4$ 时，$u$ 走到 $i$，固定在 $1\in S^1$ 处读到 $-i$。在[交互图](/notebook/trace/zh/fig-02-bordism-circle/)里换成 $\gamma_2$，参数转过半圈时 $1$ 处的读数已回到 $1$，转完一圈共退回两周。

倘若 $\mathbb T$ 在 $\mathcal LS^1$ 上的作用可以同伦平凡化，每条轨道闭路 $u\mapsto u\cdot\gamma_m$ 都能在 $\mathcal LS^1$ 里缩成一点，沿 $\mathrm{ev}_1$ 求值后也得可缩；而图 3 取 $m=1$ 时，$1$ 处读到的轨迹绕了 $-1$ 圈（实直线上的提升从 $0$ 走到 $-1$），尽管沿途每一时刻的环 $z\mapsto u^{-1}z$ 自身的环绕数始终保持为 $+1$。

这一个测试对象 $X=S^1$ 还能把泛维数上一切可能的自然圆周作用全部分辨开。给泛维数 $\dim$ 配备一套随所有测试环和可对偶对象自然变化的 $\mathbb T$-作用，等同于给出一支保基点映射 $B\mathbb T\to B\operatorname{Aut}(\dim)\simeq B\mathbb T\simeq K(\mathbb Z,2)$。由于二阶整系数上同调 $H^2(B\mathbb T;\mathbb Z)\cong\mathbb Z$ 而更低次的约化上同调全为零，全体自然圆周作用组成的映射生象是静止对象，由整数一一编号：
$$
 \operatorname{Map}_*\bigl(B\mathbb T,B\operatorname{Aut}(\dim)\bigr)
 \;\simeq\;\mathbb Z,
$$
其中整数 $k\in\mathbb Z$ 对应沿 $u\mapsto u^k$ 拉回标准作用（按图 3 把源圆逆时针旋转定为 $k=1$）。在[图 3 交互图的“换作用”模式](/notebook/trace/zh/fig-02-bordism-circle/#action)下固定恒等环 $\gamma_1$，让 $u$ 转一圈，第 $k$ 号作用在 $1\in S^1$ 处读出 $u^{-k}$，实直线提升从 $0$ 走到 $-k$。

开头留下的“环路倒走”疑问也随之水落石出。倒走映射 $r(\gamma)(z)=\gamma(\bar z)$ 对所有空间 $X$ 自然，且满足 $r(u\cdot\gamma)=u^{-1}\cdot r(\gamma)$。注意第 $k=-1$ 号圆周作用只是反着转动参数，轨道上的每条环仍留在 $\mathcal LS^1$ 的环绕数 $+1$ 分支内；倒走 $r$ 则把恒等环 $\gamma_1$（环绕数 $+1$）直接翻成反向环 $\gamma_{-1}$（环绕数 $-1$）。因为 $\operatorname{Aut}(\dim)\simeq\mathbb T$ 连通，其中任一元素都能连回恒等自同构，求值后诱导的映射也同伦于 $\mathrm{id}_{\dim(Y)}$，从而保持 $\dim_{\mathcal M}(Y)$ 的各个连通分支不变；倒走 $r$ 跨出了连通分支，不可能推广为一般对称幺半范畴上维数的自然自同构。

至于把几何圆做镜面反射，它在有向配边范畴 $\mathcal B$ 里会同时翻转圆的定向，给出反向圆 $\dim_{\mathcal B}(-)$ 到正向圆 $\dim_{\mathcal B}(+)$ 的保向同构，代入具体范畴后变成两个输入之间的自然等价 $\dim_{\mathcal M}(Y^\vee)\xrightarrow{\sim}\dim_{\mathcal M}(Y)$。只有当对象 $Y$ 额外带有一份相容的对称自对偶配对 $Y\simeq Y^\vee$ 时——伸展范畴里的每个空间 $X$ 恰好天生自带这份配对——连接 $\dim(Y^\vee)$ 与 $\dim(Y)$ 的路径才能闭合为同一个输出上的反射对合 $r$。

## 结合环谱的 Morita 范畴与右模维数 {#morita}

现在回到第三类测试舞台：开篇的非交换结合环谱 $A\in\mathrm{Alg}(\mathrm{Sp}_{\mathbb U})$ 与它的右模范畴 $Y=\mathrm{Mod}_A\in\mathcal M=\mathrm{Pr}^{\mathrm L}_{\mathrm{st},\mathbb U}$。按[开篇的定义](/zh/notes/from-trace-to-thh/#noncommutative-thh)，拓扑 Hochschild 同调由范畴迹直接给出：
$$
 \mathrm{THH}(A)\;\coloneqq\;\dim_{\mathcal M}(\mathrm{Mod}_A)(\mathbb S)
 \;\simeq\;A\otimes_{A\otimes_{\mathbb S}A^{\mathrm{op}}}A.
$$
把 $\mathcal M$（态射取保持 $\mathbb U$-小余极限的稳定函子）放进更大宇宙 $\mathbb V$ 中的预层 Stefanich 环 $R=i_1\mathcal P_{\mathbb V}(\mathcal M)$，无须对环谱 $A$ 附加交换性或固定 $1\mathrm{Pr}$ 中的额外紧性假设。由于稳定范畴 $\mathrm{Sp}$ 上的保余极限自函子由它在球谱 $\mathbb S$ 处的取值完全确定，第 $0$ 层的单位自同态生象由球谱求值直接认出：
$$
 R_0\;\simeq\;\operatorname{Map}_{\mathcal M}(\mathrm{Sp},\mathrm{Sp})
 \xrightarrow[\;\sim\;]{\;H\mapsto H(\mathbb S)\;}
 \mathrm{Sp}_{\mathbb U}^\simeq.
$$
泛维数的单圆分支 $M_1\simeq B\mathbb T$ 在 $y(\mathrm{Mod}_A)$ 处求值并作用在 $\mathbb S$ 上，当场给出一支保基点映射 $B\mathbb T\to\mathrm{Sp}_{\mathbb U}^\simeq$，使 $\mathrm{THH}(A)$ 直接成为带圆周群生象作用的对象 $\mathrm{THH}(A)\in\operatorname{Fun}(B\mathbb T,\mathrm{Sp}_{\mathbb U})$。而且由于这份作用只依赖 $\mathfrak D(R)$ 中的点 $y(\mathrm{Mod}_A)$，只要两个结合环谱满足 $\mathrm{Mod}_A\simeq\mathrm{Mod}_B$（例如矩阵环谱 $B=M_r(A)$），便在 $\operatorname{Fun}(B\mathbb T,\mathrm{Sp}_{\mathbb U})$ 中直接得到 **$\mathbb T$-等变的 Morita 不变性** $\mathrm{THH}(A)\simeq\mathrm{THH}(B)$。

要直接在环谱 $A$ 自身身上看清这套圆周作用的几何面貌，并解释为什么 $A$ 的非交换性不会妨碍圆周旋转，需要先换掉环谱之间的态射。倘若留在以环谱同态为态射的代数范畴 $(\mathrm{Alg}(\mathrm{Sp}_{\mathbb U}),\otimes_{\mathbb S},\mathbb S)$ 里，非交换环谱 $A$ 根本不可对偶：一般不存在从 $A\otimes_{\mathbb S}A^{\mathrm{op}}$ 映回球谱 $\mathbb S$ 的环同态来充当求值。把环与环之间的态射从“环同态”放宽为“双模谱”，便进入结合环谱的 **Morita 范畴**。

{{< definition id="def-morita" title="结合环谱的 Morita 范畴" >}}
结合环谱的 **Morita $(\infty,1)$-范畴** $\mathrm{Mor}(\mathrm{Sp}_{\mathbb U})$（即高阶 Morita $(\infty,2)$-范畴 $\mathrm{Alg}_1(\mathrm{Sp}_{\mathbb U})$ 舍去不可逆双模态射后的底层 $(\infty,1)$-范畴，见 [Lurie《Higher Algebra》第 4.4 节与第 4.8.4 节](https://www.math.ias.edu/~lurie/papers/HA.pdf#page=746)）按如下数据组装：

- **对象**：结合环谱 $A\in\mathrm{Alg}(\mathrm{Sp}_{\mathbb U})$；

- **态射与映射生象**：从 $A$ 到 $B$ 的一态射是左 $A$ 右 $B$ 双模谱 ${}_A P_B\in{}_A\mathrm{Bimod}_B\simeq\mathrm{Mod}_{A^{\mathrm{op}}\otimes_{\mathbb S}B}$，两点之间的路径是双模等价，即 $\operatorname{Map}_{\mathrm{Mor}(\mathrm{Sp}_{\mathbb U})}(A,B)\simeq({}_A\mathrm{Bimod}_B)^\simeq$；

- **复合与恒等**：${}_A P_B$ 与 ${}_B Q_C$ 的复合由相对张量积 ${}_A(P\otimes_B Q)_C$ 给出，$A$ 上的恒等态射是对角双模 ${}_A A_A$（借高阶 Eilenberg–Watts 等价 $\operatorname{Fun}^{\mathrm L}(\mathrm{Mod}_A,\mathrm{Mod}_B)\simeq{}_A\mathrm{Bimod}_B$，双模相对张量积直接对应保余极限函子 $M\mapsto M\otimes_A P$ 的复合，自动继承全部高阶结合相容性）；

- **对称幺半结构**：环谱与双模上的张量积均取球谱 $\mathbb S$ 上的外张量积 $-\otimes_{\mathbb S}-$，张量单位是球谱 $\mathbb S$，其自同态生象恰为 $\operatorname{Map}_{\mathrm{Mor}(\mathrm{Sp}_{\mathbb U})}(\mathbb S,\mathbb S)\simeq({}_{\mathbb S}\mathrm{Bimod}_{\mathbb S})^\simeq\simeq\mathrm{Sp}_{\mathbb U}^\simeq$。
{{< /definition >}}

一进入 $\mathrm{Mor}(\mathrm{Sp}_{\mathbb U})$，任何结合环谱 $A$（无论是否交换）都立即可对偶，对偶对象正是反环谱 $A^{\mathrm{op}}$：虽然 $A\otimes_{\mathbb S}A^{\mathrm{op}}$ 与 $\mathbb S$ 之间未必有环同态，环谱 $A$ 自身作为 $(\mathbb S,A^{\mathrm{op}}\otimes_{\mathbb S}A)$-双模直接给出余求值 $\operatorname{coev}_A\colon\mathbb S\to A^{\mathrm{op}}\otimes_{\mathbb S}A$，作为 $(A\otimes_{\mathbb S}A^{\mathrm{op}},\mathbb S)$-双模又直接给出求值 $\operatorname{ev}_A\colon A\otimes_{\mathbb S}A^{\mathrm{op}}\to\mathbb S$。相对张量积同构 $(A\otimes_{\mathbb S}A)\otimes_{A\otimes_{\mathbb S}A^{\mathrm{op}}}A\simeq{}_A A_A$ 验证了三角恒等式，把正向点 $+$ 赋值为 $A$ 的配边函子 $Z_A\colon\mathcal B\to\mathrm{Mor}(\mathrm{Sp}_{\mathbb U})$ 在整块单圆分支 $B\mathbb T$ 上的取值正是圆周因子化同调 $\int_{S^1}A$（[Lurie 例 4.2.2](https://www.math.ias.edu/~lurie/papers/cobordism.pdf#page=92)）。再按[开篇的右模约定](/zh/notes/from-trace-to-thh/#noncommutative-thh)接上全忠实的对称幺半右模函子（[Lurie 定理 4.8.4.1 与 4.8.4.6](https://www.math.ias.edu/~lurie/papers/HA.pdf#page=746)）
$$
 \mathrm{Mod}_{(-)}\colon\mathrm{Mor}(\mathrm{Sp}_{\mathbb U})\longhookrightarrow\mathrm{Pr}^{\mathrm L}_{\mathrm{st},\mathbb U},\qquad
 A\longmapsto\mathrm{Mod}_A,\quad {}_A P_B\longmapsto(-\otimes_A P),
$$
复合函子 $\mathrm{Mod}_{(-)}\circ Z_A\colon\mathcal B\to\mathcal M$ 在 $+$ 处同样取值 $\mathrm{Mod}_A$。由一维配边假说的群胚核等价，它与 $Z_{\mathrm{Mod}_A}$ 在单圆分支 $B\mathbb T$ 上自然等价，直接在 $\operatorname{Fun}(B\mathbb T,\mathrm{Sp}_{\mathbb U})$ 中给出等变认同
$$
 \mathrm{THH}(A)\;=\;\dim_{\mathcal M}(\mathrm{Mod}_A)(\mathbb S)
 \;\simeq\;\int_{S^1}A.
$$

沿着 $Z_A\colon\mathcal B\to\mathrm{Mor}(\mathrm{Sp}_{\mathbb U})$ 像图 2 那样把有向圆 $S^1$ 切开，就能看清非交换性与圆周定向的关系。左杯 $\varnothing\to -\sqcup +$ 与右帽 $-\sqcup +\to\varnothing$ 在一负一正两处切口分别放上 $A^{\mathrm{op}}$ 与 $A$，中间沿正向支还可任意串接有向弧 $+\to +$：$Z_A$ 在每段正向弧上都放进恒等对角双模 ${}_A A_A$，弧的入端承载左 $A$-作用，出端承载右 $A$-作用。抹去中间正向切点把相邻两段弧合拢时，触发的是双模合并 ${}_A A_A\otimes_A{}_A A_A\xrightarrow{\sim}{}_A A_A$，始终拿前一段弧出端的**右** $A$-作用去配后一段弧入端的**左** $A$-作用；最后把左杯与右帽沿两处切口一并封口，便同时消去一左一右两套作用而回到 $A\otimes_{A\otimes_{\mathbb S}A^{\mathrm{op}}}A$。顺着圆周定向滑动切口时，外张量积上的因子换位只用到底层谱范畴 $(\mathrm{Sp}_{\mathbb U},\otimes_{\mathbb S},\mathbb S)$ 的对称幺半换位，压根不需要交换 $A$ 内部的两个元素，而每一处切口“前右配后左”的对接次序在保向旋转下丝毫未变。反过来，倘若想把圆反转倒走，就得把正向点 $+$ 与负向点 $-$ 对调（把 $A$ 换成 $A^{\mathrm{op}}$），除非环谱 $A$ 额外配有反自同构 $A\simeq A^{\mathrm{op}}$，否则左右作用无法原地掉头——这恰与上一节 $\operatorname{Aut}(\dim)\simeq\mathbb T$ 只含保向旋转、不含反射倒走的结论严丝合缝。

## 一次泛迹：从常值维数到圆周上的局部系 {#universal-trace}

到这里我们算清的都是恒等态射的迹 $\dim(Y)=\operatorname{tr}(\mathrm{id}_Y)$，开篇里的线性算子又该放进哪里？设 $Y\in\mathfrak D(R)$ 上给定一支可逆自等价 $F\colon Y\xrightarrow{\sim}Y$。把区间两端的纤维 $Y$ 用 $F$ 黏合起来，便在圆周 $S^1\simeq B\mathbb Z$ 上得到一个可对偶对象的局部系；反过来，选定一个切口读出纤维 $Y$，沿正向绕圆一周，回到切口处的平行移动正是 $F$。这样一对 $(Y,F)$ 恰好是自由环 Gestalt
$$
 (\mathcal L\mathfrak D)(R)
 \;=\;\operatorname{Map}\bigl(S^1,\mathfrak D(R)\bigr)
$$
中的一个点，对 $F$ 取范畴迹便给出一次泛迹
$$
 \operatorname{tr}\colon\mathcal L\mathfrak D\longrightarrow\mathbb A^1_0,
 \qquad (Y,F)\longmapsto\operatorname{tr}(F),
$$
沿常值环包含 $c(Y)=(Y,\mathrm{id}_Y)$ 限制满足 $\operatorname{tr}\circ c\simeq\dim$（一般不可逆自同态在 $R_1$ 里同样可以取迹，只是把 $(Y,F)$ 绕成群胚核 $\mathfrak D(R)$ 上的局部系用到了 $F$ 的可逆性）。

放到泛点上看，可以更清楚地认出我们选的是哪一支标量函数。任取小生象 $K$，记 $\mathcal B(K)=\mathrm{Bord}^{\mathrm{or}}_1(K)$ 为带 $K$-标记的一维有向配边 $\infty$-范畴：对象是带映射到 $K$ 的有限有向零维流形，态射是带映射到 $K$ 的紧有向一维配边，复合时连同到 $K$ 的映射沿公共边界领圈一并黏合。$K$ 中的每条路径 $\gamma\colon[0,1]\to K$ 都成为连接正向点 $(+,\gamma(0))$ 与 $(+,\gamma(1))$ 的有向区间配边，把沿路径的平行移动写进配边态射里。由[一维配边假说](https://arxiv.org/pdf/1811.11654#page=15)，在带 $K$-标记的正向点处求值给出自然等价
$$
 \mathfrak D^K(R)\;=\;\operatorname{Map}\bigl(K,\mathfrak D(R)\bigr)
 \;\simeq\;\operatorname{Fun}^{\otimes}\bigl(\mathcal B(K),R_1\bigr)^\simeq.
$$
沿用前面的 Day 卷积预层延拓，$\mathfrak D^K$ 由 $i_1\mathcal P(\mathcal B(K))$ 表示。另一方面，$\mathcal B(K)$ 的张量单位是空流形，因此其张量单位的自同态生象就是带 $K$-标记的闭一维有向流形模空间：
$$
 \operatorname{Map}_{\mathcal B(K)}(\varnothing,\varnothing)
 \;\simeq\;\operatorname{Mfd}_1^K.
$$
这里 $\operatorname{Mfd}_1^K$ 表示所有带映射到 $K$ 的闭一维有向流形组成的模空间（只取空边界之间的闭流形生象，区别于包含带边配边的整个配边范畴 $\mathcal B(K)$）。于是，利用对称幺半 Yoneda 嵌入与前面的表示公式，有
$$
 \begin{aligned}
 \operatorname{Map}_{\mathrm{Gest}}(\mathfrak D^K,\mathbb A^1_0)
 &\;\simeq\;\operatorname{Map}_{\mathcal P(\mathcal B(K))}\bigl(y(\varnothing),y(\varnothing)\bigr)\\
 &\;\simeq\;\operatorname{Map}_{\mathcal B(K)}(\varnothing,\varnothing)\\
 &\;\simeq\;\operatorname{Mfd}_1^K.
 \end{aligned}
$$

每个连通的一维闭有向流形都是一条有向圆，其上的 $K$-标记是一条自由环 $S^1\to K$，圆周群 $\mathbb T=S^1$ 通过重参数化源圆作用于自由环路空间 $\mathcal LK=\operatorname{Map}(S^1,K)$。要在模空间里除掉源圆的重参数化同时完整保留稳定子的同伦，需要取群作用下的**同伦商**。

{{< definition id="def-borel" title="同伦商（Borel 构造）" >}}
设群生象 $G$ 作用在生象 $X$ 上，等价于给出一支以连通单对象生象 $BG$ 为源的函子 $BG\to\mathsf{An}$（将基点送到 $X$，基点环路 $G\simeq\Omega BG$ 送到 $X$ 上的自等价作用）。$X$ 对 $G$ 的**同伦商**（又称 **Borel 构造**）定义为该函子在 $BG$ 上的余极限
$$
 X_{hG}\;\coloneqq\;\operatorname*{colim}_{BG}X.
$$
用拓扑空间实现时，取可缩且带自由 $G$-作用的空间 $EG$（使 $EG/G\simeq BG$），先以同伦等价的乘积 $EG\times X$ 把对角 $G$-作用变成自由作用，再取普通拓扑商，即得 $X_{hG}\simeq(EG\times X)/G$——即便 $G$ 在 $X$ 上有不动点，稳定子的同伦也不会被抹去（例如单点 $\ast$ 带平凡 $\mathbb T$-作用时，$\ast_{h\mathbb T}\simeq E\mathbb T/\mathbb T\simeq B\mathbb T$）。将第二因子映向终对象 $\ast$（对应投影 $(EG\times X)/G\to EG/G=BG$），便得到以 $BG$ 为底、基点处同伦纤维为 $X$ 的 **Borel 纤维序列**
$$
 X\longrightarrow X_{hG}\longrightarrow BG.
$$
{{< /definition >}}

对自由环路空间 $\mathcal LK$ 先按 $\mathbb T$ 重参数化取同伦商 $(\mathcal LK)_{h\mathbb T}$，再考虑有限个圆的不交并及其置换同伦商，便算出整座带标记闭流形模空间：
$$
 \operatorname{Map}_{\mathrm{Gest}}(\mathfrak D^K,\mathbb A^1_0)
 \;\simeq\;\operatorname{Mfd}_1^K
 \;\simeq\;\operatorname{Free}_{\mathbb E_\infty}\bigl((\mathcal LK)_{h\mathbb T}\bigr).
$$

特别地，当 $K=\ast$ 时，到单点的标记映射唯一，$\mathcal B(\ast)$ 退化为普通一维有向配边范畴：
$$
 \mathcal B(\ast)\;\simeq\;\mathrm{Bord}^{\mathrm{or}}_1,\qquad
 \mathfrak D^\ast(R)\;\simeq\;\mathfrak D(R).
$$
需要注意，退化后的闭配边模空间 $\operatorname{Mfd}_1^\ast$ 同样只取张量单位 $\varnothing$ 的自同态生象（区别于整个配边范畴 $\mathrm{Bord}^{\mathrm{or}}_1$）：
$$
 \operatorname{Mfd}_1^\ast
 \;\simeq\;\operatorname{Map}_{\mathrm{Bord}^{\mathrm{or}}_1}(\varnothing,\varnothing).
$$
由于 $\mathcal L\ast\simeq\ast$ 且 $\ast_{h\mathbb T}\simeq B\mathbb T$，上述一般公式立即给出
$$
 \operatorname{Map}_{\mathrm{Gest}}(\mathfrak D,\mathbb A^1_0)
 \;\simeq\;\operatorname{Free}_{\mathbb E_\infty}(B\mathbb T),
$$
恰好恢复前面通过泛可对偶对象计算得到的自然标量函数空间。

沿常值族包含 $c_K\colon\mathfrak D\to\mathfrak D^K$ 限制相当于忘掉配边上的 $K$-标记。倘若不仅给出一支函数 $a\colon\mathfrak D^K\to\mathbb A^1_0$，还指定它限制到常值族后与泛维数的识别 $\eta\colon a\circ c_K\simeq\dim$，就等于指定了抹去标记后的底层闭配边落入单圆分支并与标准单圆 $d$ 认同——在单圆连通分支上，沿上述 Borel 纤维序列 $\mathcal LK\to(\mathcal LK)_{h\mathbb T}\to B\mathbb T$ 在 $d\in B\mathbb T$ 处取同伦纤维，当场得到
$$
 \operatorname{hofib}_d\Bigl((\mathcal LK)_{h\mathbb T}\longrightarrow B\mathbb T\Bigr)
 \;\simeq\;\mathcal LK,
$$
消去源圆旋转同伦商而还原出整座自由环路空间 $\mathcal LK=\operatorname{Map}(S^1,K)$：固定下来的只是源圆的参数化，环路在 $K$ 中经过哪一点仍然自由。

现在取 $K=S^1$ 回到 $\mathfrak D^{S^1}=\mathcal L\mathfrak D$。单条带标记圆的标记环绕数 $m\in\mathbb Z$ 给出不同分支：绕了 $m$ 圈的标记从切口出发读到单值化 $F^m$，闭合后算出幂次迹 $\operatorname{tr}(F^m)$。拿有理直线 $\mathbb Q$ 上乘以 $2$ 的算子检验，$m=1,-1,2$ 依次算出 $2,1/2,4$；可一旦限制到常值环 $F=\mathrm{id}_Y$ 上，所有整数 $m$ 都退回同一个维数 $\dim(Y)$，单靠“常值环上限制为 $\dim$”还挑不出 $m=1$ 的一次迹。在配边模型里，一次迹 $\operatorname{tr}$ 对应恒等标记 $\mathrm{id}_{S^1}$（沿正向走一圈）。倘若收起配边模型，要求所选函数与参数圆旋转同伦相容、且在常值环上诱导刚才标定好的标准圆周作用 $k=1$，能不能直接从所有 $\operatorname{tr}(F^m)$ 里把 $\operatorname{tr}(F)$ 单独筛出来？

这里同时有两个圆在动：画配边的源圆与承载局部系的参数圆。在 $\mathcal LS^1$ 的环绕数 $m$ 分支内，固定 $1\in S^1$ 处求值的同伦纤维可缩，刚性子族 $\gamma_b(z)=bz^m$（$b\in S^1$）的包含是与两圆旋转都相容的同伦等价（[Steinebrunner 引理 5.9](https://arxiv.org/pdf/1811.11654#page=22)）。先对源圆旋转 $u$ 取同伦商就得到 $\operatorname{tr}(F^m)$ 所在的分支；特别当 $m=1$ 时，源圆按 $b\mapsto bu^{-1}$ 在相位 $b\in S^1$ 上自由且传递地作用，一次迹 $\operatorname{tr}$ 所在的连通分支 $(S^1)_{h\mathbb T}\simeq\ast$ 本身可缩。再把参数圆旋转 $v$ 叠加上去，源圆转 $u$、参数圆转 $v$ 把标记变成 $v\gamma_b(u^{-1}z)$，相位变换为
$$
 b\;\longmapsto\;vbu^{-m}.
$$

两个圆在相位 $b\in S^1$ 上传递作用，稳定子是图子群 $\{(u,u^m)\}\cong\mathbb T$：譬如 $m=2$ 时，参数圆走完一圈迫使源圆只走半圈停在 $-1$，无法沿整圈连续选取平方根。于是双重同伦商等价于稳定子的分类空间 $B\mathbb T$，投向参数圆分类空间的映射为
$$
 B\mathbb T\xrightarrow{\;B(u\mapsto u^m)\;}B\mathbb T.
$$
$\operatorname{tr}(F^m)$ 随参数圆旋转的一份同伦不变结构正是上式的同伦截面；忘掉标记只保留源圆参数 $u$，截面在 $\pi_2(B\mathbb T)\cong\mathbb Z$ 上给出的整数 $k$ 就是限制到常值环上的维数圆周作用，截面条件迫使 $mk=1$。指定图 3 测出的标准作用 $k=1$，便唯一筛出 $m=1$ 的一次泛迹 $\operatorname{tr}\colon\mathcal L\mathfrak D\to\mathbb A^1_0$；此时上式本身是同伦等价，一次迹随参数圆旋转的不变结构组成可缩生象（见 [HSS 定理 2.14 与备注 2.17](https://arxiv.org/pdf/1511.03589#page=13)）。

<nav class="trace-next" aria-label="合集">
  <a href="/zh/notes/from-trace-to-thh/">上篇 · 从线性代数的迹到拓扑 Hochschild 同调与 TC</a>
  <a href="/zh/notes/from-universal-dimension-to-higher-traces/">下篇 · 从泛维数到高阶迹</a>
</nav>
