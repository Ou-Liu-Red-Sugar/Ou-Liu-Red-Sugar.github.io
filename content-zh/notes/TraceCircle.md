---
title: "迹里的圆周"
slug: the-circle-in-the-trace
date: 2026-12-25T00:00:00+08:00
lastmod: 2026-12-25T18:00:00+08:00
isCJKLanguage: true
math: true
traceSeries: true
draft: false
description: "把取维数写成小对称幺半范畴上的自然变换，两端的层级差引出 Gestalten 并算出 Aut(dim) ≃ S¹；由此赋予非交换 THH(A) 圆周作用（经 Morita 范畴将 THH(A) 等变地等同于 ∫_{S¹} A），再由带标记闭配边的 Borel 构造与双圆旋转相容性唯一确定泛迹。"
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

在[开篇](/zh/notes/from-trace-to-thh/)里，我们把同一条范畴迹公式
$$
 \operatorname{tr}(\mathrm{id}_X)
 \;=\;\operatorname{ev}_X\circ\sigma_{X^\vee,X}\circ\operatorname{coev}_X
 \;\in\;\operatorname{Map}_{\mathcal M}(\mathbb 1,\mathbb 1)
$$
放进两个不同的对称幺半范畴 $\mathcal M$ 里各算了一次。

第一次取具有有限极限的范畴 $\mathcal C$，在伸展范畴 $(\mathsf{Span}(\mathcal C),\times,\ast)$ 中，对角线沿自身的拉回给出圆周幂
$$
 \operatorname{tr}(\mathrm{id}_X)
 \;\simeq\;X\times_{X\times X}X
 \;\simeq\;X^{S^1}.
$$
这里的圆周 $S^1$ 直接出现在指数上；当 $\mathcal C=\mathsf{An}$ 时，要转动自由环路空间 $\mathcal L X$ 里的一条闭路，平移它的圆周参数即可。

第二次换到一般的结合环谱 $A\in\mathrm{Alg}(\mathrm{Sp})$。由于非交换环谱没有余积，我们转入可表现稳定范畴组成的对称幺半范畴 $(\mathrm{Pr}^{\mathrm L}_{\mathrm{st}},\otimes,\mathrm{Sp})$，对右模范畴 $\mathrm{Mod}_A$ 计算恒等态射的迹，再在球谱 $\mathbb S$ 上求值，得到相对张量积
$$
 \operatorname{tr}(\mathrm{id}_{\mathrm{Mod}_A})(\mathbb S)
 \;\simeq\;A\otimes_{A\otimes_{\mathbb S}A^{\mathrm{op}}}A
 \;\simeq\;\mathrm{THH}(A).
$$
在交换情形 $\mathrm{THH}(A)\simeq S^1\odot A$ 里，圆周来自与 $S^1$ 的余幂；但换到非交换情形，如果不借助 $A$ 的单纯消解、也不拆开模范畴，单站在 $\mathrm{Pr}^{\mathrm L}_{\mathrm{st}}$ 里看范畴迹 $\operatorname{tr}(\mathrm{id}_{\mathrm{Mod}_A})$，那个圆周究竟藏在哪里？

把问题再往前推一步：给定对称幺半范畴 $(\mathcal C,\otimes,\mathbb 1)$ 与可对偶对象 $X$，定义恒等态射的迹 $\dim_{\mathcal C}(X)=\operatorname{tr}(\mathrm{id}_X)$ 只用到张量积、对称交换与对偶配对，并未出现圆周 $S^1$。单凭“取迹”这项运算本身，能不能反过来把圆周还原出来？

选定范畴 $\mathcal C$，单从迹的取值无法找回圆周。取有理向量空间范畴 $\mathcal C=\mathsf{Vect}_{\mathbb Q}$，张量单位 $\mathbb Q$ 的自同态生象是[静止生象](/zh/wiki/static-anima/) $\mathbb Q$（高阶同伦群全平凡的生象）；$\mathbb Q^2$ 代入迹公式算出有理数 $2\in\mathbb Q$，它在静止生象 $\mathbb Q$ 中的自同构群 $\Omega_2(\mathbb Q)$ 只剩单点，不可能从结果 $2$ 里找回 $S^1$。反过来，在 $\mathsf{Span}(\mathsf{An})$ 中每个对象碰巧自对偶（$X^\vee=X$），算出的 $\mathcal L X$ 除旋转外还可以反向绕行，难以分清哪些对称来自迹公式本身、哪些来自伸展范畴额外的自对偶结构。

单个范畴上的取值容易被它自身的对称性干扰，不如直接考察“取恒等态射的迹”这一**自然操作本身**。因为任何对称幺半函子 $\mathcal C\to\mathcal D$ 都保持可对偶对象，也把 $\mathcal C$ 中张量单位的自同态送到 $\mathcal D$ 中张量单位的自同态，我们在全体小对称幺半范畴（态射取对称幺半函子；大范畴届时换到更大宇宙处理，见[后文](#rotation)）上得到两个取值于生象范畴 $\mathsf{An}$ 的函子
$$
 F(\mathcal C)\;=\;(\mathcal C^{\mathrm{dual}})^\simeq,\qquad
 G(\mathcal C)\;=\;\operatorname{Map}_{\mathcal C}(\mathbb 1,\mathbb 1),
$$
前者取 $\mathcal C$ 中全体可对偶对象组成的群胚核，后者取 $\mathcal C$ 中张量单位的自同态生象。由于给定可对偶对象上的对偶资料组成的生象可缩（[Lurie《Higher Algebra》§4.6.1](https://www.math.ias.edu/~lurie/papers/HA.pdf#page=653)），在每个 $\mathcal C$ 中把可对偶对象 $X$ 送到 $\dim_{\mathcal C}(X)=\operatorname{tr}(\mathrm{id}_X)$ 与对偶选取无关，并在对称幺半函子下构成自然变换
$$
 \dim\colon F\Longrightarrow G.
$$

在高阶范畴里，从 $F$ 到 $G$ 的全体自然变换连同高阶同伦组成映射生象 $\operatorname{Nat}(F,G)$，$\dim$ 是其中的一个点，它在基点处的环路构成自同构**群生象**
$$
 \operatorname{Aut}_{\operatorname{Nat}(F,G)}(\dim)
 \;\coloneqq\;\Omega_{\dim}\operatorname{Nat}(F,G).
$$
“取迹本身能否还原出圆周”，由此落成一个明确的计算目标：验证该自然变换的自同构群生象满足
$$
 \operatorname{Aut}_{\operatorname{Nat}(F,G)}(\dim)
 \;\simeq\;S^1\;\simeq\;B\mathbb Z.
$$
等价地说，$\dim$ 在 $\operatorname{Nat}(F,G)$ 中所在的连通分支是 $BS^1\simeq B^2\mathbb Z$；在具体的 $\mathcal C$ 与可对偶对象 $X$ 处求值，把这块连通分支映入 $G(\mathcal C)$，每个维数对象 $\dim_{\mathcal C}(X)$ 随之继承一套自然的圆周作用。

注意这里自同构群生象本身得是连通的 $S^1\simeq B\mathbb Z$，不能退化成静止群 $\mathbb Z$。静止群 $\mathbb Z$ 作用在 $\mathrm{THH}(A)$ 上只给出单个自等价的整数次迭代；只有连通群生象 $S^1\simeq B\mathbb Z$ 才能让每个有限循环子群 $C_p\subset S^1$ 沿分类空间映射 $BC_p\to BS^1$ 在具体对象上限制出非平凡的同伦作用（供开篇构造 $\mathrm{TC}$ 使用）。反过来，也正因为 $\pi_0(S^1)=\ast$，单独看任意固定角度的旋转都同伦于恒等；一旦截断到 $1$-范畴，整圈作用就会被抹平。

## 范畴层级差与 Gestalten {#gestalten-from-level-gap}

要计算映射生象 $\operatorname{Nat}(F,G)$，自然的想法是为 $F$ 和 $G$ 分别寻找表示对象，再由 Yoneda 引理读出它们之间的自然变换。

把 $F$ 和 $G$ 摆在一起找表示对象，两者的**范畴层级差**就显现出来：

- 函子 $F(\mathcal C)=(\mathcal C^{\mathrm{dual}})^\simeq$ 在对称幺半范畴 $\mathcal C$ 里取**可对偶对象**，处在范畴与对偶结构所在的第 $1$ 层；

- 函子 $G(\mathcal C)=\operatorname{Map}_{\mathcal C}(\mathbb 1,\mathbb 1)$ 只在张量单位的自同态生象（带复合乘法的交换幺半生象）里取点，处在低一级的第 $0$ 层生象。

在经典代数几何里，给定几何点或是给定映到仿射直线的函数，都在同一层交换环范畴里由自由代数（如多项式环 $\mathbb Z[t]$）分类。而这里 $F$ 与 $G$ 分处第 $1$ 层与第 $0$ 层；本篇处理的 $\mathrm{Mod}_A\in\mathrm{Pr}^{\mathrm L}_{\mathrm{st}}$ 本身已是范畴，到[下一篇](/zh/notes/from-universal-dimension-to-higher-traces/)讨论高阶迹时，还要保留函子之间的自然变换而升入 $(\infty,2)$-范畴乃至更高层。要在**同一个几何范畴**里同时表出这些跨层函子，代数侧就需要把第 $0$ 层的交换幺半生象 $R_0$、第 $1$ 层的对称幺半可表现范畴 $R_1$ 以及更高层的 $R_2,\ldots$ 串成逐层衔接的代数塔。这正是 Peter Scholze 与 Germán Stefanich 发展 **Gestalten** 理论的出发点（以下沿用 [Bastiaan Cnossen 的讲义](https://animarium.org/gestalten/)与 [Scholze 的讲义](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf#page=5)记号）。

{{< definition id="def-gestalten" title="Stefanich 环、Gestalten 与 $j$-仿射对象" >}}
取基数 $\kappa=\aleph_1$，令各层环境范畴依次为 $0\mathrm{Pr}=\mathsf{An}$、$1\mathrm{Pr}=\mathrm{Pr}^{\mathrm L}_\kappa$（对象为 $\kappa$-可表现范畴，态射为保持小余极限与 $\kappa$-紧对象的函子）以及更高层的 $j\mathrm{Pr}$。一个 **Stefanich 环** $R\in\mathrm{StRing}$ 是一列分层交换代数 $(R_0,R_1,R_2,\ldots)$（其中 $R_j\in\mathrm{CAlg}(j\mathrm{Pr})$），配有相容的等价将每层 $R_j$ 等同于高一层 $R_{j+1}$ 中张量单位在 $j\mathrm{Pr}$ 里的充实自同态对象；特别地，在第 $1$ 层与第 $0$ 层之间满足
$$
 R_0\;\simeq\;\operatorname{Map}_{R_1}(\mathbb 1,\mathbb 1)\;\in\;\mathrm{CAlg}(\mathsf{An}).
$$
各层环境范畴的张量单位串成 $\mathrm{StRing}$ 的始对象，称为绝对基环 $\mathbb P=(\ast,\mathsf{An},1\mathrm{Pr},\ldots)$；在 $\mathbb P$ 上，$R_0$ 只记录复合乘法与同伦，不预设加法或基域。

几何范畴定义为反范畴 $\mathrm{Gest}\coloneqq\mathrm{StRing}^{\mathrm{op}}$，环 $R\in\mathrm{StRing}$ 对应的几何对象记作 $\operatorname{Gest}(R)$。对每个层级 $j\ge 0$，遗忘函子 $(-)_j\colon\mathrm{StRing}\to\mathrm{CAlg}(j\mathrm{Pr})$ 都拥有全忠实的左伴随 $i_j\colon\mathrm{CAlg}(j\mathrm{Pr})\hookrightarrow\mathrm{StRing}$（[Cnossen 推论 5.9](https://animarium.org/gestalten/entry/inclusion-n-affine-a-algebras/index.html)）；形如 $\operatorname{Gest}(i_j C)$ 的几何对象称为 **$j$-仿射 Gestalt**。
{{< /definition >}}

改在 Stefanich 环 $R$ 上求值（后文会借 Day 卷积预层把任意小对称幺半范畴 $\mathcal C$ 全忠实地嵌入某个 $R_1$），刚才的 $F$ 和 $G$ 就成为 $\mathrm{StRing}\to\mathsf{An}$ 的两个点函子，即 $\mathrm{Gest}$ 上的预层：
$$
 \mathfrak D(R)\;=\;(R_1^{\mathrm{dual}})^\simeq,\qquad
 \mathbb A^1_0(R)\;=\;R_0\;\simeq\;\operatorname{Map}_{R_1}(\mathbb 1,\mathbb 1),
$$
取维数的自然变换则写成两者之间的态射 $\dim\colon\mathfrak D\to\mathbb A^1_0$。借伴随 $i_j\dashv(-)_j$，我们先表出 $G=\mathbb A^1_0$，再看表出 $F=\mathfrak D$ 需要补上什么：

1. **$0$-仿射直线 $\mathbb A^1_0$ 的表示**：在交换幺半生象范畴 $\mathrm{CAlg}(\mathsf{An})$ 中，从目标 $R_0$ 里取一个元素，由单点生成的自由交换幺半生象 $\operatorname{Free}_{\mathbb E_\infty}(\ast)$ 分类。接上第 $0$ 层左伴随 $i_0\dashv(-)_0$，对任意 $R\in\mathrm{StRing}$ 有
   $$
    \operatorname{Map}_{\mathrm{StRing}}\bigl(i_0\operatorname{Free}_{\mathbb E_\infty}(\ast),\,R\bigr)
    \;\simeq\;\operatorname{Map}_{\mathrm{CAlg}(\mathsf{An})}\bigl(\operatorname{Free}_{\mathbb E_\infty}(\ast),\,R_0\bigr)
    \;\simeq\;R_0\;=\;\mathbb A^1_0(R).
   $$
   于是 $\mathbb A^1_0\simeq\operatorname{Gest}\bigl(i_0\operatorname{Free}_{\mathbb E_\infty}(\ast)\bigr)$ 是标准的 $0$-仿射对象。由此得到一条推论：若另一个几何对象 $\mathfrak X\simeq\operatorname{Gest}(\mathcal A)$ 由 $\mathcal A\in\mathrm{StRing}$ 表示，从它到 $\mathbb A^1_0$ 的映射生象就是 $\mathcal A$ 的第 $0$ 层生象：
   $$
    \operatorname{Map}_{\mathrm{Gest}}\bigl(\operatorname{Gest}(\mathcal A),\,\mathbb A^1_0\bigr)
    \;\simeq\;\operatorname{Map}_{\mathrm{StRing}}\bigl(i_0\operatorname{Free}_{\mathbb E_\infty}(\ast),\,\mathcal A\bigr)
    \;\simeq\;\mathcal A_0.
   $$

2. **可对偶对象 Gestalt $\mathfrak D$ 的 $1$-仿射表示问题**：现在轮到 $F=\mathfrak D$。因为 $\mathfrak D(R)=(R_1^{\mathrm{dual}})^\simeq$ 只依赖 $R$ 的第 $1$ 层 $R_1\in\mathrm{CAlg}(1\mathrm{Pr})$，利用第 $1$ 层左伴随 $i_1\dashv(-)_1$，要找一个 $1$-仿射环 $\mathcal A=i_1\mathcal U$（其中 $\mathcal U\in\mathrm{CAlg}(1\mathrm{Pr})$）来表示 $\mathfrak D$，就是要让
   $$
    \operatorname{Map}_{\mathrm{StRing}}(i_1\mathcal U,R)
    \;\simeq\;\operatorname{Map}_{\mathrm{CAlg}(1\mathrm{Pr})}(\mathcal U,R_1)
    \;\simeq\;(R_1^{\mathrm{dual}})^\simeq
   $$
   对所有 $R_1$ 自然成立。一旦找到这样的对称幺半范畴 $\mathcal U$（连同其中对应于 $\mathrm{id}_{\mathcal U}$ 的泛可对偶对象 $u$），上面的推论就把映射生象化为 $\mathcal U$ 中张量单位的自同态生象：
   $$
    \operatorname{Map}_{\mathrm{Gest}}(\mathfrak D,\mathbb A^1_0)
    \;\simeq\;\mathcal A_0
    \;\simeq\;\operatorname{Map}_{\mathcal U}(\mathbb 1_{\mathcal U},\mathbb 1_{\mathcal U}),
   $$
   问题由此归结为：**由单个可对偶对象自由生成的对称幺半范畴是什么？**

## 表出 $\mathfrak D$：泛可对偶对象与 $\operatorname{Aut}(\dim)$ {#universal-point}

我们先不预设任何小余极限，直接看小对称幺半范畴：如果只由单个可对偶对象自由生成，范畴里需要包含哪些对象、态射与同伦关系？

首先需要区分对象本身与它的对偶：用正向点 $+$ 表示原对象，用负向点 $-$ 表示对偶对象。在一般对称幺半范畴里，$X$ 与 $X^\vee$ 未必同构（例如非交换环谱上的 $\mathrm{Mod}_A$ 与 $\mathrm{Mod}_{A^{\mathrm{op}}}$），因此 $+$ 与 $-$ 不能混成同一种点。有限个 $+$ 与 $-$ 并排代表它们的张量积，空集 $\varnothing$ 代表张量单位 $\mathbb 1$。

再看这两类点之间有哪些由对偶结构生成的态射与同伦关系：

- **基本弧段**：除了保持 $+$ 或 $-$ 不动的恒等线段外，余求值 $\operatorname{coev}\colon\varnothing\to -\sqcup +$ 对应从空集连向一负一正两个端点的左端弯弧（下称左杯）；对称交换后接求值 $\operatorname{ev}\circ\sigma\colon -\sqcup +\to\varnothing$ 对应把这两个端点重新配对回空集的右端弯弧（下称右帽）。

- **拉直与闭合**：把左杯的一端与右帽的同号端接拢、留出一进一出两个自由端时，对偶配对的三角恒等式要求这条折线同伦于恒等线段；而把两对端点全部接拢时，弧段首尾闭合为空集到空集的有向闭圆 $d\colon\varnothing\to\varnothing$。

- **形变空间的保留**：在高阶范畴中，把弯弧拉直或让闭圆自身重参数化时，只记下静止的“同构与否”还不够，需要保留固定边界领圈时全体保向微分同胚组成的完整同伦型——一旦截断成静止的微分同胚类，闭圆自身的非平凡自同伦就会消失。

把这几项要求合在一起，就得到一维有向配边范畴。

{{< definition id="def-bord1" title="一维有向配边范畴 $\mathrm{Bord}^{\mathrm{or}}_1$" >}}
**一维有向配边范畴** $\mathcal B=\mathrm{Bord}^{\mathrm{or}}_1$ 的对象是有限有向零维流形（即带正负号的有限点集），从 $P$ 到 $Q$ 的态射是紧一维有向流形 $W$ 连同边界等同 $\partial W\simeq(-P)\sqcup Q$（每个连通分支是有向闭区间或有向圆），态射之间的等价（映射生象中的路径）由固定边界领圈的保向微分同胚空间给出；复合沿公共边界领圈黏合，不交并 $\sqcup$ 则赋予 $\mathcal B$ 以空流形 $\varnothing$ 为单位的对称幺半结构。
{{< /definition >}}

在 $\mathcal B$ 内部，$+$ 与 $-$ 由左杯和右帽配成对偶，正向点的范畴维数就是闭配边
$$
 d\;=\;\dim_{\mathcal B}(+)\;=\;\bigl(\varnothing\xrightarrow{\;S^1\;}\varnothing\bigr).
$$
**一维配边假说**（见 [Lurie 命题 4.2.1](https://www.math.ias.edu/~lurie/papers/cobordism.pdf#page=92)、[Harpaz 定理 1.1](https://arxiv.org/pdf/1210.0229#page=2)、[Steinebrunner 定理 3.12](https://arxiv.org/pdf/1811.11654#page=15)）表明，$\mathcal B$ 确实是由单个可对偶对象自由生成的对称幺半范畴：对任意对称幺半范畴 $\mathcal M$，在正向点 $+$ 处求值给出群胚核等价
$$
 \operatorname{Fun}^{\otimes}(\mathcal B,\mathcal M)^\simeq
 \xrightarrow[\;\sim\;]{\;Z\mapsto Z(+)\;}
 (\mathcal M^{\mathrm{dual}})^\simeq.
$$

要把小范畴 $\mathcal B$ 放进 $1\mathrm{Pr}=\mathrm{Pr}^{\mathrm L}_\kappa$，只需借对称幺半 Yoneda 嵌入 $y\colon\mathcal B\hookrightarrow\mathcal P(\mathcal B)$ 自由补上小余极限，在生象预层范畴 $\mathcal P(\mathcal B)=\operatorname{Fun}(\mathcal B^{\mathrm{op}},\mathsf{An})$ 上配备 **Day 卷积**对称幺半结构（令 $y(P)\otimes y(Q)\simeq y(P\sqcup Q)$ 并分变量保余极限地延拓，单位为 $y(\varnothing)$，见 [Lurie《Higher Algebra》4.8.1.10–13](https://www.math.ias.edu/~lurie/papers/HA.pdf#page=710)）。对任意 $R_1\in\mathrm{CAlg}(1\mathrm{Pr})$，对称幺半函子 $Z\colon\mathcal B\to R_1$ 都能沿 $y$ 唯一地左 Kan 延拓为保小余极限的对称幺半函子：

{{< tikzcd width="175" alt="对称幺半函子 Z 沿 Yoneda 嵌入 y 向 Day 卷积预层范畴的唯一保余极限延拓三角形" >}}
\mathcal{B} \ar[r, hook, "y"] \ar[dr, "Z"'] & \mathcal{P}(\mathcal{B}) \ar[d, dashed, "\exists!"] \\
& R_1
{{< /tikzcd >}}

要使该延拓成为 $1\mathrm{Pr}$ 中的态射，还需核对它保持 $\kappa$-紧对象。在源范畴 $\mathcal P(\mathcal B)$ 中，可表预层均为紧对象（因而 $\kappa$-紧）、对 Day 卷积封闭，并在 $\kappa$-小余极限下生成全体 $\kappa$-紧预层（$\kappa=\aleph_1$ 包含可数余极限，因而对幂等分裂封闭），故 $\mathcal P(\mathcal B)\in\mathrm{CAlg}(1\mathrm{Pr})$。在目标范畴 $R_1$ 一侧，单位映射 $\mathsf{An}\to R_1$ 属于 $1\mathrm{Pr}$ 且把 $\kappa$-紧的单点 $\ast$ 送到单位 $\mathbb 1$，故 $\mathbb 1$ 在 $R_1$ 中 $\kappa$-紧；对任意可对偶对象 $X\in R_1^{\mathrm{dual}}$，函子 $\operatorname{Map}_{R_1}(X,-)\simeq\operatorname{Map}_{R_1}(\mathbb 1,X^\vee\otimes-)$ 保持 $\kappa$-滤过余极限，因此 $X$ 是 $\kappa$-紧对象。取 $X=Z(+)$，每个 $y(P)$ 都映为 $X$ 与 $X^\vee$ 的有限张量积，依然可对偶从而 $\kappa$-紧，故 $\mathcal P(\mathcal B)\to R_1$ 自动保持 $\kappa$-紧对象（参见 [Adam Dauser，MFO 报告 37/2026 第 12 页](https://publications.mfo.de/bitstream/handle/mfo/4464/OWR_2026_37.pdf?sequence=1#page=12)）。

于是令
$$
 \mathcal A\;=\;i_1\mathcal P(\mathcal B),\qquad
 u\;=\;y(+)\in\mathcal A_1,
$$
将伴随 $i_1\dashv(-)_1$、Day 延拓与一维配边假说串接起来，对所有 $R\in\mathrm{StRing}$ 都有自然等价
$$
 \operatorname{Map}_{\mathrm{StRing}}(\mathcal A,R)
 \;\simeq\;\operatorname{Map}_{\mathrm{CAlg}(1\mathrm{Pr})}\bigl(\mathcal P(\mathcal B),R_1\bigr)
 \;\simeq\;\operatorname{Fun}^{\otimes}(\mathcal B,R_1)^\simeq
 \;\simeq\;\mathfrak D(R).
$$
$\mathfrak D\simeq\operatorname{Gest}(\mathcal A)$ 由此表出为 $1$-仿射 Gestalt，$u=y(+)$ 即其上的泛可对偶对象。

现在把 $\mathcal U=\mathcal P(\mathcal B)$ 代回上一节末的化简公式。由于对称幺半 Yoneda 嵌入 $y\colon\mathcal B\hookrightarrow\mathcal P(\mathcal B)$ 全忠实且把 $\varnothing$ 送到单位 $y(\varnothing)$，从 $\mathfrak D$ 到 $\mathbb A^1_0$ 的映射生象化为：
$$
 \operatorname{Map}_{\mathrm{Gest}}(\mathfrak D,\mathbb A^1_0)
 \;\simeq\;\mathcal A_0
 \;\simeq\;\operatorname{Map}_{\mathcal P(\mathcal B)}\bigl(y(\varnothing),y(\varnothing)\bigr)
 \;\simeq\;\operatorname{Map}_{\mathcal B}(\varnothing,\varnothing).
$$
小范畴 $\mathcal B$ 在小对称幺半范畴中同样余表出引言里的函子 $F$，故 Yoneda 引理给出 $\operatorname{Nat}(F,G)\simeq G(\mathcal B)\simeq\operatorname{Map}_{\mathcal B}(\varnothing,\varnothing)$，即一维有向闭流形的模空间。每个一维有向闭流形都是有限个（设为 $m\ge 0$ 个）有向圆的不交并：单条有向圆 $S^1$ 在 $\mathcal B$ 中的自同构群是保向微分同胚群 $\mathrm{Diff}^+(S^1)$，所在分支为 $B\mathrm{Diff}^+(S^1)$；$m$ 条圆除了各自形变外，还允许对称群 $\Sigma_m$ 互换各圆的位置（[Steinebrunner 引理 5.8](https://arxiv.org/pdf/1811.11654#page=22)）。

记刚性旋转群为 $\mathbb T=\mathbb R/\mathbb Z\cong S^1$，考察在 $0\in\mathbb R/\mathbb Z$ 处的求值映射 $\mathrm{Diff}^+(S^1)\to S^1,\;g\mapsto g(0)$。任取 $g\in\mathrm{Diff}^+(S^1)$，左乘逆旋转化成 $r_{-g(0)}\circ g$ 后落入固定基点 $0$ 的纤维，并沿万有覆盖 $\mathbb R\to\mathbb R/\mathbb Z$ 唯一提升为满足 $f(0)=0$、$f(t+1)=f(t)+1$ 且导数 $f'(t)>0$ 的光滑函数 $f\colon\mathbb R\to\mathbb R$；线性插值 $f_s(t)=(1-s)f(t)+st$（$s\in[0,1]$）全程保持导数恒正与周期平移，投回圆周就把该纤维连续收缩到 $\mathrm{id}_{S^1}$。

由此旋转子群包含 $\mathbb T\hookrightarrow\mathrm{Diff}^+(S^1)$ 是同伦等价，单圆分支 $B\mathrm{Diff}^+(S^1)\simeq B\mathbb T$，映射生象 $\operatorname{Map}_{\mathrm{Gest}}(\mathfrak D,\mathbb A^1_0)$ 按圆的个数 $m\ge 0$ 分解为自由交换幺半生象（其中下标 $h\Sigma_m$ 表示对置换群取同伦商，见 {{< thmref "def-borel" >}}）
$$
 \operatorname{Map}_{\mathrm{Gest}}(\mathfrak D,\mathbb A^1_0)
 \;\simeq\;\coprod_{m\ge 0}\bigl((B\mathbb T)^m\bigr)_{h\Sigma_m}
 \;\simeq\;\operatorname{Free}_{\mathbb E_\infty}(B\mathbb T).
$$

<figure id="trace-fig-1" class="trace-figure">
  <a href="/notebook/trace/zh/fig-03-disjoint-circles.svg" data-trace-view="image" aria-label="放大图 1 · 空配边、一个圆、两个圆对应的态射与对称">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/zh/compact/fig-03-disjoint-circles.svg">
      <img src="/notebook/trace/zh/fig-03-disjoint-circles.svg" alt="空配边、一个圆、两个圆对应的态射与对称" width="838" height="250" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**图 1　闭配边模空间的连通分支与维数的幂。** 连通分支按闭圆个数 $m=0,1,2,\ldots$ 排列，依次对应态射 $1,\dim,\dim^2,\ldots\colon\mathfrak D\to\mathbb A^1_0$，逐点乘法对应闭流形的不交并。除去单位分支 $m=0$，只有单圆分支 $m=1$ 不能拆成两个非单位分支的乘积。

在泛可对偶对象 $u=y(+)$ 处求值，$\dim$ 给出 $\dim_{\mathcal P(\mathcal B)}(u)=y(d)$，落在 $m=1$ 的单圆分支 $B\mathbb T$ 上。以 $\dim$ 为基点取环路，开头提出的问题得到肯定的回答：
$$
 \operatorname{Aut}_{\operatorname{Map}_{\mathrm{Gest}}(\mathfrak D,\mathbb A^1_0)}(\dim)
 \;=\;\Omega_{\dim}(B\mathbb T)
 \;\simeq\;\mathbb T\;=\;S^1\;\simeq\;B\mathbb Z.
$$
哪怕把配边图收起来，只看 $\operatorname{Map}_{\mathrm{Gest}}(\mathfrak D,\mathbb A^1_0)$ 自身的乘法幺半结构，在连通分支幺半群 $\pi_0\simeq(\mathbb N,+)$ 里 $\dim$ 也是唯一不可分解的非单位分支；单凭乘法就能把这块 $B\mathbb T$ 分支连同它的基点环路群 $\mathbb T$ 单独认出来。

## 维数上的圆周作用与自由环路空间 {#rotation}

把 $M=\operatorname{Map}_{\mathrm{Gest}}(\mathfrak D,\mathbb A^1_0)\simeq\operatorname{Free}_{\mathbb E_\infty}(B\mathbb T)$ 限制到泛维数 $\dim$ 所在的单圆连通分支 $M_1\simeq B\mathbb T$，$\operatorname{Aut}(\dim)\simeq\mathbb T$ 就作用到每个具体的维数对象上：任给 $R\in\mathrm{StRing}$ 与可对偶对象 $Y\in\mathfrak D(R)$，在 $Y$ 处求值给出保基点映射
$$
 \mathrm{ev}_Y\colon M_1\simeq B\mathbb T
 \longrightarrow R_0\simeq\operatorname{Map}_{R_1}(\mathbb 1,\mathbb 1),
$$
把基点 $\dim$ 送到 $\dim_{R_1}(Y)$。取基点环路，得到群生象之间的同态
$$
 \mathbb T\;\simeq\;\Omega_{\dim}M_1
 \xrightarrow{\;\Omega\mathrm{ev}_Y\;}
 \Omega_{\dim(Y)}R_0
 \;=\;\operatorname{Aut}_{R_0}\bigl(\dim_{R_1}(Y)\bigr),
$$
这就是泛维数在 $\dim_{R_1}(Y)$ 上诱导的标准圆周作用。

换从几何一侧看，若只考虑从 $\mathfrak D\simeq\operatorname{Gest}(\mathcal A)$ 映向 $0$-仿射对象 $\operatorname{Gest}(i_0C)$ 的态射，伴随 $i_0\dashv(-)_0$ 使一切此类态射经由[绝对基上的 $0$-仿射化](https://animarium.org/gestalten.pdf#page=94) $\operatorname{Aff}_0(\mathfrak D)=\operatorname{Gest}(i_0\mathcal A_0)$ 分解；在 $R\in\mathrm{StRing}$ 上求值并代入 $\mathcal A_0\simeq\operatorname{Free}_{\mathbb E_\infty}(B\mathbb T)$，有
$$
 \operatorname{Aff}_0(\mathfrak D)(R)
 \;\simeq\;\operatorname{Map}_{\mathrm{CAlg}(\mathsf{An})}\bigl(\mathcal A_0,R_0\bigr)
 \;\simeq\;\operatorname{Map}(B\mathbb T,R_0).
$$
典范态射 $\mathfrak D\to\operatorname{Aff}_0(\mathfrak D)\simeq(\mathbb A^1_0)^{B\mathbb T}$ 把每个可对偶对象送到它的维数连同这套圆周作用。

对一般的对称幺半范畴 $\mathcal M$（不必属于 $1\mathrm{Pr}$），可以换到使 $\mathcal M$ 成为小范畴的更大宇宙 $\mathbb V$，在对应的 $\mathrm{StRing}_{\mathbb V}$ 中取 Day 卷积预层环 $R=i_1\mathcal P_{\mathbb V}(\mathcal M)$。对称幺半 Yoneda 嵌入 $y\colon\mathcal M\hookrightarrow\mathcal P_{\mathbb V}(\mathcal M)$ 全忠实，既把可对偶对象 $Y\in\mathcal M^{\mathrm{dual}}$ 送到 $y(Y)\in\mathfrak D(R)$，又原样保留单位对象的自同态生象 $R_0\simeq\operatorname{Map}_{\mathcal M}(\mathbb 1,\mathbb 1)$。沿表出 $y(Y)$ 的环态射 $\mathcal A_{\mathbb V}\to R$ 展开第 $0$ 层（小范畴 $\mathcal B$ 的闭配边模空间不随宇宙放大而改变），在 $y(Y)$ 处对单圆分支求值，就是把一维配边假说给出的唯一配边函子 $Z_Y\colon\mathcal B\to\mathcal M$（满足 $Z_Y(+)\simeq Y$）限制到单圆分支上：
$$
 B\mathbb T\xrightarrow{\;\sim\;}B\mathrm{Diff}^+(S^1)
 \hookrightarrow\operatorname{Map}_{\mathcal B}(\varnothing,\varnothing)
 \xrightarrow{\;Z_Y\;}\operatorname{Map}_{\mathcal M}(\mathbb 1,\mathbb 1).
$$
由于 $B\mathbb T$ 是群胚、圆周通过自等价作用在维数上，即便 $\mathcal M$ 本身是自带自然变换的 $(\infty,2)$-范畴，此处也只需用到它底层的对称幺半 $(\infty,1)$-范畴——单位对象的自同态生象 $\operatorname{Map}_{\mathcal M}(\mathbb 1,\mathbb 1)$ 已经把可逆自同态及其全部高阶同伦完整保留了下来。

先拿 $\mathsf{Vect}_{\mathbb Q}$ 与 $\mathsf{Span}(\mathsf{An})$ 核验这套作用。在 $\mathcal M=\mathsf{Vect}_{\mathbb Q}$ 中，单位对象的自同态生象 $\operatorname{Map}_{\mathsf{Vect}_{\mathbb Q}}(\mathbb Q,\mathbb Q)=\mathbb Q$ 是静止生象，连通生象 $B\mathbb T$ 映入 $\mathbb Q$ 只能是常值映射；对 $\mathbb Q^2$ 取环路后，$\mathbb T\to\Omega_2(\mathbb Q)=\{\mathrm{id}_2\}$ 退化为平凡作用。与此同时，$0$-仿射化映射 $\mathfrak D(i_1\mathsf{Vect}_{\mathbb Q})\to\operatorname{Map}(B\mathbb T,\mathbb Q)\simeq\mathbb Q$ 既抹掉了向量空间的自同构群 $\mathrm{GL}_n(\mathbb Q)$（包括一维空间上的 $\mathbb Q^\times$），又让 $-1\in\mathbb Q$ 等负数与非整数失去原像，可见 $\mathfrak D\to\operatorname{Aff}_0(\mathfrak D)$ 远非等价，$\mathfrak D$ 本身无法降到第 $0$ 层。

再看生象的伸展范畴 $\mathcal M=(\mathsf{Span}(\mathsf{An}),\times,\ast)$。要写出把 $+$ 送到生象 $X\in\mathsf{An}$ 的配边函子 $Z_X\colon\mathcal B\to\mathsf{Span}(\mathsf{An})$，可以先忘掉端点的正负号，把每个一维配边看作底层流形的余伸展 $P\to W\leftarrow Q$；再施用反变的映射生象函子 $X^{(-)}=\operatorname{Map}(-,X)$，沿公共边界的黏合（同伦推出）化为复合伸展所用的同伦拉回，不交并化为乘积，空集化为单点终对象，从而给出伸展
$$
 (P\longrightarrow W\longleftarrow Q)
 \;\longmapsto\;
 \bigl(X^P\longleftarrow X^W\longrightarrow X^Q\bigr).
$$
它在正向点 $+$ 处取值 $X$，由一维配边假说，这支函子正是 $Z_X$。

<figure id="trace-fig-2" class="trace-figure">
  <a href="/notebook/trace/zh/fig-01-intervals-to-circle.svg" data-trace-view="image" aria-label="放大图 2 · 两段区间先接一端，再把余下两个自由端接拢">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/zh/compact/fig-01-intervals-to-circle.svg">
      <img src="/notebook/trace/zh/fig-01-intervals-to-circle.svg" alt="两段区间先接一端，再把余下两个自由端接拢" width="824" height="270" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**图 2　两段区间的黏合与对角拉回。** 蓝弧 $I$ 从上往下，橙弧 $J$ 从下往上；右图按上、下两处切口的次序读取端点，依次为 $(0_I,1_I)$ 与 $(1_J,0_J)$。

沿图 2 右侧的竖虚线把闭配边 $d=(\varnothing\xrightarrow{S^1}\varnothing)$ 切成左杯 $I=[0,1]$ 与右帽 $J=[0,1]$，$Z_X(d)$ 就化回[开篇的对角拉回](/zh/notes/from-trace-to-thh/#trace-in-spans)。在单段区间 $I$ 上，常值路径包含 $c$ 与端点求值把对角线分解为
$$
 X\xrightarrow[\;\sim\;]{\;c\;}X^I
 \xrightarrow{\;(\mathrm{ev}_0,\mathrm{ev}_1)\;}X\times X,
$$
其中区间收缩 $\gamma_s(t)=\gamma((1-s)t)$ 允许右端点自由滑动，无须固定两端就能给出 $c$ 的同伦逆。先只接拢 $1_I$ 与 $0_J$ 时（图 2 左），拼出的长区间依然可缩，$X^I\times_X X^J\simeq X$ 给出恒等伸展；再把余下两端也接拢（图 2 右），复合拉回算出
$$
 Z_X(d)\;\simeq\;X^I\times_{X^2}X^J
 \;\simeq\;X\times_{X\times X}X
 \;\simeq\;X^{S^1}\;=\;\mathcal L X,
$$
其中两段弧在上、下切口处的端点次序互反，恰好把开篇里被 $\sigma\circ\Delta=\Delta$ 隐去的那次对称交换重新显露出来。

配边之间的保向微分同胚 $\varphi\colon W_0\xrightarrow{\sim}W_1$ 经预合成诱导出反向映射 $\varphi^\ast\colon X^{W_1}\to X^{W_0}$，要使 $Z_X$ 在映射生象的路径上协变，就需取逆 $(\varphi^{-1})^\ast\colon\gamma\mapsto\gamma\circ\varphi^{-1}$。因此闭配边圆 $S^1$ 逆时针旋转 $u\in\mathbb T$ 在 $\mathcal L X$ 上诱导的左作用为：
$$
 (u\cdot\gamma)(z)\;=\;\gamma(u^{-1}z).
$$

在 $\mathcal L X$ 上，取定 $u\in\mathbb T$ 后，由于 $u$ 能沿圆弧连回单位元 $1$，映射 $u\cdot(-)\colon\mathcal L X\to\mathcal L X$ 总是同伦于恒等。要检验整圈作用不能平凡化，取 $X=S^1$，任选环绕数为 $m$ 的环路 $\gamma_m(z)=z^m\in\mathcal L S^1$，让 $u=e^{2\pi it}$ 逆时针走完一圈，再在基点 $1\in S^1$ 处求值：
$$
 \mathbb T\xrightarrow{\;u\mapsto u\cdot\gamma_m\;}
 \mathcal L S^1\xrightarrow{\;\mathrm{ev}_1\;}S^1,
 \qquad u\longmapsto u^{-m}.
$$

<figure id="trace-fig-3" class="trace-figure">
  <a href="/notebook/trace/zh/fig-02-bordism-circle/" data-trace-view="lab" aria-label="打开交互图 3 · 恒等环路在旋转作用下的轨道">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/zh/compact/fig-02-bordism-circle.svg">
      <img src="/notebook/trace/zh/fig-02-bordism-circle.svg" alt="逆时针转动恒等环路的参数，在固定的 1 处求值得到顺时针的轨道，将角度提升到实直线" width="835" height="234" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**图 3　恒等环路在旋转作用下的轨道。** 取 $u=e^{2\pi it}$。当 $t=1/4$ 时，$u$ 走到 $i$，在 $1\in S^1$ 处求值得到 $-i$。在[交互图](/notebook/trace/zh/fig-02-bordism-circle/)里换成 $\gamma_2$，参数转过半圈时 $1$ 处的取值已回到 $1$，转完一圈共退回两周。

倘若 $\mathbb T$ 在 $\mathcal L S^1$ 上的作用可以同伦平凡化，每条轨道 $u\mapsto u\cdot\gamma_m$ 都能在 $\mathcal L S^1$ 里缩成一点，沿 $\mathrm{ev}_1$ 求值后也必须可缩。但图 3 取 $m=1$ 时，尽管每一时刻的环路 $z\mapsto u^{-1}z$ 自身环绕数始终为 $+1$，在 $1$ 处求值所得的轨迹却绕了 $-1$ 圈（实直线上的提升从 $0$ 走到 $-1$），足见整圈作用不能平凡化。

取 $X=S^1$ 还能区分泛维数上一切可能的自然圆周作用。给泛维数 $\dim$ 配备一套随所有 $R\in\mathrm{StRing}$ 和可对偶对象自然变化的 $\mathbb T$-作用，等同于给出映入单圆分支的保基点映射 $B\mathbb T\to M_1\simeq B\operatorname{Aut}(\dim)\simeq B\mathbb T\simeq K(\mathbb Z,2)$。由于二阶整系数上同调 $H^2(B\mathbb T;\mathbb Z)\cong\mathbb Z$ 而更低次的约化上同调全为零，全体自然圆周作用组成的映射生象是静止生象，由整数一一编号：
$$
 \operatorname{Map}_*\bigl(B\mathbb T,B\operatorname{Aut}(\dim)\bigr)
 \;\simeq\;\mathbb Z,
$$
其中整数 $k\in\mathbb Z$ 对应沿 $u\mapsto u^k$ 拉回标准作用（按图 3 把配边圆逆时针旋转定为 $k=1$）。在[图 3 交互图的“换作用”模式](/notebook/trace/zh/fig-02-bordism-circle/#action)下固定恒等环路 $\gamma_1$，让 $u$ 转一圈，第 $k$ 号作用在 $1\in S^1$ 处求值为 $u^{-k}$，实直线提升从 $0$ 走到 $-k$。

注意区分第 $k=-1$ 号圆周作用与伸展范畴里的环路倒走。在 $\mathsf{Span}(\mathsf{An})$ 中，倒走映射 $r(\gamma)(z)=\gamma(\bar z)$ 对所有生象 $X$ 自然，且满足半直积关系 $r(u\cdot\gamma)=u^{-1}\cdot r(\gamma)$（与旋转拼成完整的正交群 $O(2)=\mathbb T\rtimes C_2$）。第 $k=-1$ 号圆周作用只是反着转动参数，轨道上的每条环路仍留在 $\mathcal L S^1$ 的环绕数 $+1$ 分支内；倒走 $r$ 则把恒等环路 $\gamma_1$（环绕数 $+1$）直接翻成反向环路 $\gamma_{-1}$（环绕数 $-1$）。因为 $\operatorname{Aut}(\dim)\simeq\mathbb T$ 连通，其中任一元素都能连回恒等自同构，求值后诱导的映射也同伦于 $\mathrm{id}_{\dim(Y)}$，从而保持 $\dim_{\mathcal M}(Y)$ 的各个连通分支不变；倒走 $r$ 跨出了连通分支，不可能来自一般对称幺半范畴上维数的自然自同构。

至于把几何圆做镜面反射，它在有向配边范畴 $\mathcal B$ 里会同时翻转圆的定向，给出负向点维数 $\dim_{\mathcal B}(-)$ 到正向点维数 $\dim_{\mathcal B}(+)$ 的保向同构，代入具体范畴后变成两个输入之间的自然等价 $\dim_{\mathcal M}(Y^\vee)\xrightarrow{\sim}\dim_{\mathcal M}(Y)$。只有当对象 $Y$ 额外带有一份相容的对称自对偶配对 $Y\simeq Y^\vee$ 时，这条从 $\dim(Y^\vee)$ 到 $\dim(Y)$ 的等价才能闭合成同一个输出上的反射对合 $r$；伸展范畴里的每个生象 $X$ 恰好自带这份配对。

## 结合环谱的 Morita 范畴与非交换 $\mathrm{THH}$ {#morita}

设基础宇宙为 $\mathbb U$。对结合环谱 $A\in\mathrm{Alg}(\mathrm{Sp}_{\mathbb U})$ 与它的右模范畴 $Y=\mathrm{Mod}_A\in\mathcal M=\mathrm{Pr}^{\mathrm L}_{\mathrm{st},\mathbb U}$，按[开篇的定义](/zh/notes/from-trace-to-thh/#noncommutative-thh)，拓扑 Hochschild 同调由范畴迹给出：
$$
 \mathrm{THH}(A)\;\coloneqq\;\dim_{\mathcal M}(\mathrm{Mod}_A)(\mathbb S)
 \;\simeq\;A\otimes_{A\otimes_{\mathbb S}A^{\mathrm{op}}}A.
$$
把 $\mathcal M$（态射取保持 $\mathbb U$-小余极限的精确函子）放进更大宇宙 $\mathbb V$ 中的预层 Stefanich 环 $R=i_1\mathcal P_{\mathbb V}(\mathcal M)$，既无须假设环谱 $A$ 交换，也不必像固定基数的 $1\mathrm{Pr}$ 那样附加 $\kappa$-紧性限制。由于谱范畴 $\mathrm{Sp}_{\mathbb U}$ 上的保余极限自函子由它在球谱 $\mathbb S$ 处的取值完全确定，在 $\mathbb S$ 处求值便将第 $0$ 层等同为：
$$
 R_0\;\simeq\;\operatorname{Map}_{\mathcal M}(\mathrm{Sp}_{\mathbb U},\mathrm{Sp}_{\mathbb U})
 \xrightarrow[\;\sim\;]{\;H\mapsto H(\mathbb S)\;}
 \mathrm{Sp}_{\mathbb U}^\simeq.
$$

把泛维数的单圆分支 $M_1\simeq B\mathbb T$ 先在 $y(\mathrm{Mod}_A)$ 处求值、再代入球谱 $\mathbb S$，得到保基点映射 $B\mathbb T\to\mathrm{Sp}_{\mathbb U}^\simeq$，使 $\mathrm{THH}(A)$ 成为带圆周 $\mathbb T$-作用的谱 $\mathrm{THH}(A)\in\operatorname{Fun}(B\mathbb T,\mathrm{Sp}_{\mathbb U})$。而且由于这份作用只依赖 $\mathfrak D(R)$ 中的点 $y(\mathrm{Mod}_A)$，只要两个结合环谱满足 $\mathrm{Mod}_A\simeq\mathrm{Mod}_B$（例如矩阵环谱 $B=M_r(A)$），就在 $\operatorname{Fun}(B\mathbb T,\mathrm{Sp}_{\mathbb U})$ 中给出 **$\mathbb T$-等变的 Morita 不变性** $\mathrm{THH}(A)\simeq\mathrm{THH}(B)$。

要直接在环谱 $A$ 上写出这套圆周作用，并解释为什么 $A$ 的非交换性不会妨碍圆周旋转，需要先放宽环谱之间的态射。若留在以环谱同态为态射的代数范畴 $(\mathrm{Alg}(\mathrm{Sp}_{\mathbb U}),\otimes_{\mathbb S},\mathbb S)$ 里，非交换环谱 $A$ 根本不可对偶：一般不存在从 $A\otimes_{\mathbb S}A^{\mathrm{op}}$ 映回球谱 $\mathbb S$ 的环同态来充当求值。把环与环之间的态射从“环同态”放宽为“双模谱”，便进入结合环谱的 **Morita 范畴**。

{{< definition id="def-morita" title="结合环谱的 Morita 范畴" >}}
结合环谱的 **Morita $(\infty,1)$-范畴** $\mathrm{Mor}(\mathrm{Sp}_{\mathbb U})$ 是高阶 Morita $(\infty,2)$-范畴 $\mathrm{Alg}_1(\mathrm{Sp}_{\mathbb U})$ 舍去不可逆双模态射后的底层 $(\infty,1)$-范畴（见 [Lurie《Higher Algebra》第 4.4 节与第 4.8.4 节](https://www.math.ias.edu/~lurie/papers/HA.pdf#page=746)），由如下资料给出：

- **对象**：结合环谱 $A\in\mathrm{Alg}(\mathrm{Sp}_{\mathbb U})$；

- **态射与映射生象**：从 $A$ 到 $B$ 的态射是左 $A$ 右 $B$ 双模谱 ${}_A P_B\in{}_A\mathrm{Bimod}_B\simeq\mathrm{Mod}_{A^{\mathrm{op}}\otimes_{\mathbb S}B}$，映射生象中的路径是双模等价，即 $\operatorname{Map}_{\mathrm{Mor}(\mathrm{Sp}_{\mathbb U})}(A,B)\simeq({}_A\mathrm{Bimod}_B)^\simeq$；

- **复合与恒等**：${}_A P_B$ 与 ${}_B Q_C$ 的复合由相对张量积 ${}_A(P\otimes_B Q)_C$ 给出，$A$ 上的恒等态射是对角双模 ${}_A A_A$。借高阶 Eilenberg–Watts 等价 $\operatorname{Fun}^{\mathrm L}(\mathrm{Mod}_A,\mathrm{Mod}_B)\simeq{}_A\mathrm{Bimod}_B$，双模相对张量积对应保余极限函子 $M\mapsto M\otimes_A P$ 的复合，继承全部高阶结合相容性；

- **对称幺半结构**：环谱与双模上的张量积均取球谱 $\mathbb S$ 上的外张量积 $-\otimes_{\mathbb S}-$，张量单位是球谱 $\mathbb S$，其自同态生象为 $\operatorname{Map}_{\mathrm{Mor}(\mathrm{Sp}_{\mathbb U})}(\mathbb S,\mathbb S)\simeq({}_{\mathbb S}\mathrm{Bimod}_{\mathbb S})^\simeq\simeq\mathrm{Sp}_{\mathbb U}^\simeq$。
{{< /definition >}}

在 $\mathrm{Mor}(\mathrm{Sp}_{\mathbb U})$ 中，任何结合环谱 $A$（无论是否交换）皆可对偶，对偶对象正是反环谱 $A^{\mathrm{op}}$：虽然 $A\otimes_{\mathbb S}A^{\mathrm{op}}$ 与 $\mathbb S$ 之间未必有环同态，环谱 $A$ 自身作为 $(\mathbb S,A^{\mathrm{op}}\otimes_{\mathbb S}A)$-双模给出余求值 $\operatorname{coev}_A\colon\mathbb S\to A^{\mathrm{op}}\otimes_{\mathbb S}A$，作为 $(A\otimes_{\mathbb S}A^{\mathrm{op}},\mathbb S)$-双模又给出求值 $\operatorname{ev}_A\colon A\otimes_{\mathbb S}A^{\mathrm{op}}\to\mathbb S$。由于 $\mathrm{id}_A$ 与 $\operatorname{coev}_A$ 的底层双模皆为 $A$，三角复合中双模的相对张量积满足
$$
 (A\otimes_{\mathbb S}A)\otimes_{A\otimes_{\mathbb S}A^{\mathrm{op}}\otimes_{\mathbb S}A}(A\otimes_{\mathbb S}A)
 \;\simeq\;(A\otimes_{\mathbb S}A^{\mathrm{op}})\otimes_{A\otimes_{\mathbb S}A^{\mathrm{op}}}A
 \;\simeq\;{}_A A_A,
$$
另一侧同理，验证了三角恒等式。把正向点 $+$ 赋值为 $A$ 的配边函子 $Z_A\colon\mathcal B\to\mathrm{Mor}(\mathrm{Sp}_{\mathbb U})$ 在单圆分支 $B\mathbb T$ 上的取值正是圆周分解同调 $\int_{S^1}A$（[Lurie 例 4.2.2](https://www.math.ias.edu/~lurie/papers/cobordism.pdf#page=92)）。

再按[开篇的右模约定](/zh/notes/from-trace-to-thh/#noncommutative-thh)接上全忠实的对称幺半嵌入 $\mathrm{Mod}_{(-)}\colon A\mapsto\mathrm{Mod}_A,\;{}_A P_B\mapsto(-\otimes_A P)$（[Lurie 定理 4.8.4.1 与 4.8.4.6](https://www.math.ias.edu/~lurie/papers/HA.pdf#page=746)），复合函子 $\mathrm{Mod}_{(-)}\circ Z_A$ 与配边函子 $Z_{\mathrm{Mod}_A}$ 在 $+$ 处都取值 $\mathrm{Mod}_A$。在单位对象 $\mathbb S$ 的自同态生象上，$\mathrm{Mod}_{(-)}$ 把谱 $E\in\mathrm{Sp}_{\mathbb U}^\simeq$ 送到 $(-\otimes_{\mathbb S}E)$，其逆等价是在球谱处求值 $H\mapsto H(\mathbb S)$。由一维配边假说的唯一性，左方的函子三角形同伦交换；限制到单圆分支 $B\mathbb T\subset\operatorname{Map}_{\mathcal B}(\varnothing,\varnothing)$ 上，即得右方的交换三角形：

{{< cdrow >}}
{{< tikzcd width="215" alt="一维配边范畴上以 A 与 Mod_A 为正向点取值的两条对称幺半配边函子经右模嵌入交换的三角形" >}}
& \mathrm{Mor}(\mathrm{Sp}_{\mathbb{U}}) \ar[dd, hook, "\mathrm{Mod}_{(-)}"] \\
\mathcal{B} \ar[ur, "Z_A"] \ar[dr, "Z_{\mathrm{Mod}_A}"'] & \\
& \mathrm{Pr}^{\mathrm{L}}_{\mathrm{st},\mathbb{U}}
{{< /tikzcd >}}
<span class="cdsep">\(\Longrightarrow\)</span>
{{< tikzcd width="255" alt="限制到单圆分支 BT 后，圆周分解同调与右模范畴维数在球谱求值下给出等变等价的交换三角形" >}}
& \mathrm{Sp}_{\mathbb{U}}^{\simeq} \\
B\mathbb{T} \ar[ur, "\int_{S^1} A"] \ar[dr, "\dim_{\mathcal{M}}(\mathrm{Mod}_A)"'] & \\
& \operatorname{Map}_{\mathcal{M}}(\mathrm{Sp}_{\mathbb{U}},\mathrm{Sp}_{\mathbb{U}}) \ar[uu, "\sim", "H\mapsto H(\mathbb{S})"']
{{< /tikzcd >}}
{{< /cdrow >}}

这就在 $\operatorname{Fun}(B\mathbb T,\mathrm{Sp}_{\mathbb U})$ 中给出 $\mathbb T$-等变等价 $\mathrm{THH}(A)=\dim_{\mathcal M}(\mathrm{Mod}_A)(\mathbb S)\simeq\int_{S^1}A$。

像图 2 那样沿 $Z_A\colon\mathcal B\to\mathrm{Mor}(\mathrm{Sp}_{\mathbb U})$ 把有向圆 $S^1$ 切开：左杯 $\varnothing\to -\sqcup +$ 与右帽 $-\sqcup +\to\varnothing$ 在一负一正两处切口分别放上 $A^{\mathrm{op}}$ 与 $A$，中间沿正向支还可任意串接有向弧 $+\to +$。$Z_A$ 在每段正向弧上都放进恒等对角双模 ${}_A A_A$，弧的入端承载左 $A$-作用，出端承载右 $A$-作用。抹去中间正向切点把相邻两段弧合拢时，相对张量积 ${}_A A_A\otimes_A{}_A A_A\xrightarrow{\sim}{}_A A_A$ 始终拿前一段弧出端的**右** $A$-作用去配后一段弧入端的**左** $A$-作用；最后把左杯与右帽沿两处切口闭合，同时消去一左一右两套作用而回到 $A\otimes_{A\otimes_{\mathbb S}A^{\mathrm{op}}}A$。

顺着圆周定向滑动切口时，外张量积上的因子换位只用到底层谱范畴 $(\mathrm{Sp}_{\mathbb U},\otimes_{\mathbb S},\mathbb S)$ 的对称幺半换位，无须交换 $A$ 内部的两个元素，而每一处切口“前右配后左”的对接次序在保向旋转下保持不变。反过来，倘若想把圆反转倒走，就得把正向点 $+$ 与负向点 $-$ 对调（把 $A$ 换成 $A^{\mathrm{op}}$），除非环谱 $A$ 额外配有反对合 $A\simeq A^{\mathrm{op}}$，否则左右作用无法互换——这恰与上一节 $\operatorname{Aut}(\dim)\simeq\mathbb T$ 只含保向旋转、不含反射倒走的结论一致。

## 泛迹与圆周上的局部系 {#universal-trace}

到这里我们算清的都是恒等态射的迹 $\dim(Y)=\operatorname{tr}(\mathrm{id}_Y)$，开篇里的线性算子又该放进哪里？设 $Y\in\mathfrak D(R)$ 上给定自等价 $F\colon Y\xrightarrow{\sim}Y$。把区间两端的对象 $Y$ 用 $F$ 黏合起来，相当于给出函子 $S^1\simeq B\mathbb Z\to\mathfrak D(R)$，将唯一基点映为 $Y$，生成元 $1\in\mathbb Z$ 映为绕圆一周的单值自等价 $F$（即圆周上的可对偶[局部系](/zh/notes/characters-from-higher-traces/#local-systems)）。这样一对 $(Y,F)$ 是自由环路 Gestalt
$$
 (\mathcal L\mathfrak D)(R)
 \;=\;\operatorname{Map}\bigl(S^1,\mathfrak D(R)\bigr)
$$
中的一个点，对 $F$ 取范畴迹就给出泛迹
$$
 \operatorname{tr}\colon\mathcal L\mathfrak D\longrightarrow\mathbb A^1_0,
 \qquad (Y,F)\longmapsto\operatorname{tr}(F),
$$
沿常值环路包含 $c(Y)=(Y,\mathrm{id}_Y)$ 限制满足 $\operatorname{tr}\circ c\simeq\dim$。（这里只闭合一条圆周，[下一篇](/zh/notes/from-universal-dimension-to-higher-traces/)讨论高阶迹时会向多层迭代；另外一般不可逆自同态在 $R_1$ 里同样可以取迹，只是把 $(Y,F)$ 写成群胚核 $\mathfrak D(R)$ 上的局部系用到了 $F$ 的可逆性。）

逐点写下 $(Y,F)\mapsto\operatorname{tr}(F)$ 还不足以给出 $\mathrm{Gest}$ 中带齐全部高阶共轭同伦的态射，也看不出从 $\mathcal L\mathfrak D$ 到 $\mathbb A^1_0$ 还有哪些别的态射；像表出 $\mathfrak D$ 那样表出参数族对象 $\mathfrak D^K$，就能把整个映射生象一次算清。

任取小生象 $K$，所谓流形 $M$ 上的 $K$-标记，就是映射 $M\to K$。记带 $K$-标记的一维有向配边范畴为 $\mathcal B(K)=\mathrm{Bord}^{\mathrm{or}}_1(K)$：对象与态射分别是在 $\mathcal B$ 的零维对象与紧一维有向配边上附加 $K$-标记，复合时连同标记映射沿公共边界领圈一并黏合。$K$ 中的每条路径 $\gamma\colon[0,1]\to K$ 都成为连接正向点 $(+,\gamma(0))$ 与 $(+,\gamma(1))$ 的有向区间配边，把沿路径的平行移动写进配边态射里。由[一维配边假说](https://arxiv.org/pdf/1811.11654#page=15)，在带 $K$-标记的正向点处求值给出自然等价
$$
 \mathfrak D^K(R)\;=\;\operatorname{Map}\bigl(K,\mathfrak D(R)\bigr)
 \;\simeq\;\operatorname{Fun}^{\otimes}\bigl(\mathcal B(K),R_1\bigr)^\simeq.
$$
沿用前面的 Day 卷积预层延拓，$\mathfrak D^K$ 由 $i_1\mathcal P(\mathcal B(K))$ 表示。

另一方面，$\mathcal B(K)$ 的张量单位是空流形 $\varnothing$，从 $\varnothing$ 到 $\varnothing$ 的配边没有边界，只能是带 $K$-标记的一维有向闭流形。记这类闭流形组成的模空间为 $\operatorname{Mfd}_1^K$（只含空边界之间的闭流形，区别于包含带边配边的整个范畴 $\mathcal B(K)$），则 $\operatorname{Map}_{\mathcal B(K)}(\varnothing,\varnothing)\simeq\operatorname{Mfd}_1^K$。结合对称幺半 Yoneda 嵌入与前面的表示公式，就有
$$
 \begin{aligned}
 \operatorname{Map}_{\mathrm{Gest}}(\mathfrak D^K,\mathbb A^1_0)
 &\;\simeq\;\operatorname{Map}_{\mathcal P(\mathcal B(K))}\bigl(y(\varnothing),y(\varnothing)\bigr)\\
 &\;\simeq\;\operatorname{Map}_{\mathcal B(K)}(\varnothing,\varnothing)\\
 &\;\simeq\;\operatorname{Mfd}_1^K.
 \end{aligned}
$$

每个连通的一维有向闭流形都是一条有向圆，其上的 $K$-标记是一条自由环路 $S^1\to K$；由于旋转子群 $\mathbb T\hookrightarrow\mathrm{Diff}^+(S^1)$ 是同伦等价，闭圆的保向重参数化归结为圆周群 $\mathbb T=S^1$ 对自由环路空间 $\mathcal L K=\operatorname{Map}(S^1,K)$ 的参数旋转作用。要在模空间里除掉闭圆自身的重参数化、同时保留稳定子的同伦，需要取群作用下的**同伦商**。

{{< definition id="def-borel" title="同伦商与同伦不动点（Borel 构造）" >}}
设群生象 $G$ 作用在生象 $X$ 上，即从带基点的连通生象 $BG$ 出发给出函子 $BG\to\mathsf{An}$，将基点送到 $X$、基点环路 $G\simeq\Omega BG$ 送到 $X$ 的自等价。$X$ 对 $G$ 的**同伦商**（又称 **Borel 构造**）与**同伦不动点**分别定义为该函子在 $BG$ 上的余极限与极限：
$$
 X_{hG}\;\coloneqq\;\operatorname*{colim}_{BG}X,\qquad
 X^{hG}\;\coloneqq\;\operatorname*{lim}_{BG}X.
$$
用拓扑空间实现时，取可缩的自由 $G$-空间 $EG$（满足 $EG/G\simeq BG$），先把 $X$ 换成同伦等价的乘积空间 $EG\times X$ 使对角 $G$-作用自由，再取商空间，即得 $X_{hG}\simeq(EG\times X)/G$——即便 $G$ 在 $X$ 上有不动点，稳定子的同伦也不会被抹去（例如单点 $\ast$ 带平凡 $\mathbb T$-作用时，$\ast_{h\mathbb T}\simeq E\mathbb T/\mathbb T\simeq B\mathbb T$）。将第二因子映向终对象 $\ast$，得到以 $BG$ 为底、基点处同伦纤维为 $X$ 的 **Borel 纤维序列**
$$
 X\longrightarrow X_{hG}\longrightarrow BG,
$$
而同伦不动点 $X^{hG}$ 等价于这条 Borel 投影 $X_{hG}\to BG$ 的同伦截面空间。
{{< /definition >}}

对自由环路空间 $\mathcal L K$ 先按 $\mathbb T$ 旋转取同伦商 $(\mathcal L K)_{h\mathbb T}$，再考虑有限个圆的不交并及其置换同伦商，就得到带标记闭流形的模空间：
$$
 \operatorname{Map}_{\mathrm{Gest}}(\mathfrak D^K,\mathbb A^1_0)
 \;\simeq\;\operatorname{Mfd}_1^K
 \;\simeq\;\operatorname{Free}_{\mathbb E_\infty}\bigl((\mathcal L K)_{h\mathbb T}\bigr).
$$

特别地，当 $K=\ast$ 时，到单点的标记映射唯一，$\mathcal B(\ast)$ 退化为不带标记的一维有向配边范畴：
$$
 \mathcal B(\ast)\;\simeq\;\mathrm{Bord}^{\mathrm{or}}_1,\qquad
 \mathfrak D^\ast(R)\;\simeq\;\mathfrak D(R).
$$
此时闭配边模空间退化为 $\operatorname{Mfd}_1^\ast\simeq\operatorname{Map}_{\mathrm{Bord}^{\mathrm{or}}_1}(\varnothing,\varnothing)$；由于 $\mathcal L \ast\simeq\ast$ 且 $\ast_{h\mathbb T}\simeq B\mathbb T$，上述一般公式给出
$$
 \operatorname{Map}_{\mathrm{Gest}}(\mathfrak D,\mathbb A^1_0)
 \;\simeq\;\operatorname{Free}_{\mathbb E_\infty}(B\mathbb T),
$$
恢复第 2 节由泛可对偶对象算出的结果。

沿常值族映射 $c_K\colon\mathfrak D\to\mathfrak D^K$ 限制相当于忘掉配边上的 $K$-标记。若不仅给出态射 $a\colon\mathfrak D^K\to\mathbb A^1_0$，还指定它限制到常值族后与泛维数的等同 $\eta\colon a\circ c_K\simeq\dim$，就等于要求抹去标记后的底层闭配边落入单圆分支 $M_1\simeq B\mathbb T$ 并与基点 $d$ 等同。沿单圆分支上的 Borel 纤维序列 $\mathcal L K\to(\mathcal L K)_{h\mathbb T}\to B\mathbb T$ 在 $d$ 处取同伦纤维，得到
$$
 \operatorname{hofib}_d\Bigl((\mathcal L K)_{h\mathbb T}\longrightarrow B\mathbb T\Bigr)
 \;\simeq\;\mathcal L K,
$$
恰好消去配边圆旋转的同伦商，还原出自由环路空间 $\mathcal L K=\operatorname{Map}(S^1,K)$：固定下来的只是底层配边圆的参数化，环路在 $K$ 中经过哪一点仍然自由。

现在取 $K=S^1$ 回到 $\mathfrak D^{S^1}=\mathcal L\mathfrak D$，看不固定等同 $\eta$ 时的映射生象 $\operatorname{Map}_{\mathrm{Gest}}(\mathcal L\mathfrak D,\mathbb A^1_0)$。因为忘掉标记不改变闭圆的个数，要求常值环路上落回 $\dim$ 所在的分支（而非 $1$ 或 $\dim^2,\ldots$）已把态射限制在单圆配边内；但单圆配边仍按标记映射 $S^1\to S^1$ 的环绕数 $m\in\mathbb Z$ 分成无穷多个分支：绕行 $m$ 圈的标记读出单值自等价 $F^m$，闭合后给出 $\operatorname{tr}(F^m)$。拿 $\mathbb Q$ 上乘以 $2$ 的算子检验，$m=1,-1,2$ 依次算出 $2,1/2,4$；可一旦限制到常值环路 $F=\mathrm{id}_Y$ 上，所有整数 $m$ 都退回同一个维数 $\dim(Y)$，单靠“常值环路上限制为 $\dim$”还挑不出 $m=1$ 的泛迹。在配边模型里，泛迹 $\operatorname{tr}$ 对应恒等标记 $\mathrm{id}_{S^1}$（沿正向走一圈）。若收起配边模型，要求所选态射与参数圆旋转同伦相容、且在常值环路上诱导前文选定的标准圆周作用 $k=1$，能不能从所有 $\operatorname{tr}(F^m)$ 里把 $\operatorname{tr}(F)$ 单独挑出来？

这里同时有两个圆在动：充当闭配边的配边圆 $\mathbb T_{\mathrm{bord}}$ 与承载局部系的参数圆 $\mathbb T_{\mathrm{par}}$。在 $\mathcal L S^1$ 的环绕数 $m$ 分支内，固定 $1\in S^1$ 处求值的同伦纤维可缩，子族 $\gamma_b(z)=bz^m$（$b\in S^1$）的包含是与两圆旋转都相容的同伦等价（[Steinebrunner 引理 5.9](https://arxiv.org/pdf/1811.11654#page=22)）：配边圆转 $u\in\mathbb T_{\mathrm{bord}}$、参数圆转 $v\in\mathbb T_{\mathrm{par}}$ 把标记变成 $v\gamma_b(u^{-1}z)=(vbu^{-m})z^m$，相位 $b\in S^1$ 变换为
$$
 b\;\longmapsto\;vbu^{-m}.
$$
先只对配边圆旋转（$v=1$）取同伦商，得到 $\operatorname{tr}(F^m)$ 在 $\operatorname{Map}_{\mathrm{Gest}}(\mathcal L\mathfrak D,\mathbb A^1_0)$ 中所在的连通分支 $N_m\simeq(S^1)_{h\mathbb T_{\mathrm{bord}}}$；特别当 $m=1$ 时，配边圆按 $b\mapsto bu^{-1}$ 在相位 $b\in S^1$ 上自由且传递地作用，泛迹 $\operatorname{tr}$ 所在的连通分支 $N_1\simeq(S^1)_{h\mathbb T_{\mathrm{bord}}}\simeq\ast$ 本身可缩。

对一般的 $m\in\mathbb Z$，两圆合在一起按 $b\mapsto vbu^{-m}$ 在相位 $b\in S^1$ 上传递作用，点 $b=1$ 的稳定子是子群 $H_m=\{(u,u^m)\mid u\in\mathbb T\}\cong\mathbb T$。再对 $N_m$ 按参数圆旋转取同伦商，所得 Borel 空间 $(N_m)_{h\mathbb T_{\mathrm{par}}}\simeq(S^1)_{h(\mathbb T_{\mathrm{bord}}\times\mathbb T_{\mathrm{par}})}$ 等价于稳定子的分类空间 $BH_m\simeq B\mathbb T$；它向两个圆周因子的投影分别给出忘掉标记向常值环路的限制（左斜边，度数 $1$）与参数圆上的 Borel 投影（右斜边，度数 $m$）：

{{< tikzcd width="340" alt="双圆稳定子分类空间向配边圆与参数圆的两条投影及同伦截面 s 迫使 mk=1 的交换图" >}}
& BH_m \simeq B\mathbb{T} \ar[dl, "B(u\mapsto u)"', "\sim"] \ar[dr, "B(u\mapsto u^m)"'] & \\
B\mathbb{T}_{\mathrm{bord}} & & B\mathbb{T}_{\mathrm{par}} \ar[ul, dashed, bend right=30, "s"'] \ar[ll, "B(v\mapsto v^k)"]
{{< /tikzcd >}}

在 $N_m$ 中为 $\operatorname{tr}(F^m)$ 选定一份随参数圆旋转的同伦不变结构（即 $N_m^{h\mathbb T_{\mathrm{par}}}$ 中的点），等价于给右斜边配一条同伦截面 $s$——譬如 $m=2$ 时，参数圆走完一圈会迫使 $H_2$ 中的配边圆只走半圈停在 $-1$，无法沿整圈连续开平方来构造截面。另一方面，参数圆 $\mathbb T_{\mathrm{par}}$ 在常值环路上作用平凡，限制到常值环路后，这套旋转不变同伦就化为维数自身的一圈自同构，因此 $s$ 与左斜边的复合正是常值环路维数上诱导的第 $k$ 号圆周作用。在 $\pi_2\cong\mathbb Z$ 上比较度数：右斜边的截面条件 $m\cdot\deg(s)=1$ 先排除了 $m=0$ 与一切 $|m|\ge 2$，只留下 $m=\pm 1$（对应 $\operatorname{tr}(F)$ 与 $\operatorname{tr}(F^{-1})$）；再由左斜边读出 $\deg(s)=k$，取定图 3 的标准作用方向 $k=1$，便唯一确定 $m=1$ 的泛迹 $\operatorname{tr}\colon\mathcal L\mathfrak D\to\mathbb A^1_0$。此时右斜边本身已是同伦等价，泛迹随参数圆旋转的不变结构组成可缩生象（见 [Hoyois–Scherotzke–Sibilla 定理 2.14 与备注 2.17](https://arxiv.org/pdf/1511.03589#page=14)）。

<nav class="trace-next" aria-label="合集">
  <a href="/zh/notes/from-trace-to-thh/">上篇 · 从线性代数的迹到拓扑 Hochschild 同调与 TC</a>
  <a href="/zh/notes/from-universal-dimension-to-higher-traces/">下篇 · 从泛维数到高阶迹</a>
</nav>
