---
title: "迹与特征标"
slug: characters-from-higher-traces
date: 2026-12-25T00:00:00+08:00
lastmod: 2026-12-25T18:00:00+08:00
isCJKLanguage: true
math: true
traceSeries: true
draft: false
description: "从三点置换走到局部系：直接从局部系范畴的维数还原自由环路圆周与特征标，再由换底映射导出自由环路转移与诱导特征标公式。"
tags:
  - 特征标
  - 表示论
  - 高阶迹
  - 局部系
categories:
  - 数学
ShowToc: true
TocOpen: false
comments: true
---

<nav class="trace-path" aria-label="合集">
  <a href="/zh/notes/from-the-trace/">从线性代数的迹出发</a> <span>特征标与局部系 · 三</span>
</nav>

先从矩阵算起。把三个点编上号，让它们的置换群 $S_3$ 作用在 $V=\mathbb C^3$ 上。置换 $g$ 把第 $j$ 个基向量 $e_j$ 送到 $e_{g(j)}$。这样得到的线性算子 $\rho(g)$ 满足 $\rho(gh)=\rho(g)\rho(h)$。

{{< definition id="def-character" title="群表示与特征标" >}}

设 $G$ 为群，$V$ 为域 $k$ 上的向量空间。群同态 $\rho\colon G\to\mathrm{GL}(V)$ 称为 $G$ 在 $V$ 上的一个**表示**。当 $V$ 有限维时，对每个群元素 $g\in G$ 所对应的线性算子取迹，所得函数
$$
 \chi_V(g)\;\coloneqq\;\operatorname{tr}\bigl(\rho(g)\bigr)
$$
称为表示 $(V,\rho)$ 的**特征标**。
{{< /definition >}}

共轭元素 $hgh^{-1}$ 对应的算子 $\rho(h)\rho(g)\rho(h)^{-1}$ 与 $\rho(g)$ 只差一次换基；矩阵的迹不随换基改变，故 $\chi_V(hgh^{-1})=\chi_V(g)$，特征标在每个共轭类上取常值，称为**类函数**。在 $S_3$ 的六个元素中，恒等置换 $e$、三个对换 $(12),(23),(13)$ 与两个三循环 $(123),(132)$ 分成三个共轭类。置换矩阵的第 $j$ 个对角元在 $g(j)=j$ 时等于 $1$，否则为零，迹就是不动点的个数：恒等置换固定三个点，对换固定一个，三循环一个也不固定。下文按代表元 $e,(12),(123)$ 的次序记录三个共轭类上的取值，此处 $\chi_V=(3,1,0)$。

置换表示的迹只数不动点，结果永远是非负整数；一旦限制到不变子空间上，负数就会出现。置换逐点固定常值直线 $L=\mathbb C(1,1,1)$，也保持坐标和为零的平面
$$
 W=\{(x_1,x_2,x_3)\mid x_1+x_2+x_3=0\}.
$$
取三个坐标的均值 $m=(x_1+x_2+x_3)/3$，从各坐标减去 $m$ 所得的差向量落在 $W$ 中；又因 $m(1,1,1)\in L$ 且 $L\cap W=\{0\}$，便有 $V=L\oplus W$。选一组与这个分解相容的基，每个置换的矩阵就分成两个对角块。从 $\chi_V$ 逐项减去 $\chi_L=(1,1,1)$，便得
$$
 \chi_W=(2,0,-1).
$$

<figure id="trace-fig-7" class="trace-figure">
  <a href="/notebook/trace/zh/fig-char-triangle-splitting.svg" data-trace-view="image" aria-label="放大图 7 · 在实零和平面内，三个基向量分别减去重心，恒等、对换、三循环的迹分别是 2、0、−1">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/zh/compact/fig-char-triangle-splitting.svg">
      <img src="/notebook/trace/zh/fig-char-triangle-splitting.svg" alt="在实零和平面内，三个基向量分别减去重心，恒等、对换、三循环的迹分别是 2、0、−1" width="794" height="313" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**图 7　去掉常值直线后的迹。** 取 $b=(e_1+e_2+e_3)/3$，三个顶点 $u_j=e_j-b$ 就落在 $W$ 中坐标全为实数的平面里。对换固定一条轴，在垂直方向上乘 $-1$，迹为零。三循环把平面转过 $120^\circ$，迹是 $2\cos(120^\circ)=-1$。

## 从几何迹到经典特征标 {#geometric-trace-to-character}

把群 $G$ 视作单对象群胚 $BG$，唯一对象的自同构即群元素 $g\in G$。由于 $S^1\simeq B\mathbb Z$，从圆周出发的保基点函子由自由生成元 $1\in\mathbb Z$ 的像唯一决定。因此，给出一支保基点映射
$$
 \gamma_g\colon S^1\simeq B\mathbb Z\longrightarrow BG,\qquad 1\longmapsto g,
$$
就相当于在 $G$ 中选定一个元素 $g$。放开基点后，自由环路之间的同伦就是沿 $BG$ 的箭头 $h\in G$ 所作的自然同构，它把 $g$ 共轭成 $hgh^{-1}$——例如用 $(123)$ 共轭 $(12)$ 得到 $(23)$。全体不固定基点的环路构成自由环路空间 $\mathcal L BG$，正是[开篇在伸展范畴 $\mathsf{Span}(\mathsf{An})$ 中算出的恒等迹](/zh/notes/from-trace-to-thh/#trace-in-spans)，下称 $BG$ 的**几何迹**：
$$
 \operatorname{tr}_{\mathsf{Span}(\mathsf{An})}(\mathrm{id}_{BG})
 \;\simeq\;(BG)^{S^1}\;=\;\mathcal L BG
 \;\simeq\;\coprod_{[g]}BC_G(g),
$$
其中每个连通分支对应一个共轭类 $[g]$，环路 $\gamma_g$ 的自同构群是中心化子 $C_G(g)=\{h\in G\mid hg=gh\}$。选定 $\gamma_g\colon S^1\to BG$，就是在 $BG$ 的几何迹里挑出一个点。

再把有限维复表示 $\rho\colon G\to\mathrm{GL}(V)$ 写成函子 $\rho\colon BG\to(\mathsf{Vect}^{\mathrm{fd}}_{\mathbb C})^\simeq$，将唯一对象映为可对偶向量空间 $V$，箭头 $g$ 映为自同构 $\rho(g)$。把几何迹中的环路 $\gamma_g$ 沿 $\rho$ 前推到 $\mathsf{Vect}_{\mathbb C}$ 一侧，得到 $V$ 连同绕圆一周累积的**单值自同构**（monodromy）$\rho(g)$，组成二元组 $(V,\rho(g))$；随后在 $\mathsf{Vect}_{\mathbb C}$ 中取一次范畴迹：
$$
 \mathcal L BG
 \xrightarrow{\;\mathcal L\rho\;}
 \mathcal L\bigl((\mathsf{Vect}^{\mathrm{fd}}_{\mathbb C})^\simeq\bigr)
 \xrightarrow{\;\operatorname{tr}_{\mathsf{Vect}_{\mathbb C}}\;}
 \mathbb C,
 \qquad
 \gamma_g\longmapsto\bigl(V,\rho(g)\bigr)\longmapsto\operatorname{tr}\bigl(\rho(g)\bigr)=\chi_V(g).
$$
由于 $\mathsf{Vect}_{\mathbb C}$ 中张量单位的自同态生象 $\mathbb C$ 是静止生象，各分支 $BC_G(g)$ 的高阶同伦映入 $\mathbb C$ 后均退化为常值。把环路逐条前推再取迹，在每个共轭类上得到的仍是一个复数，从而还原出经典类函数 $\chi_V(g)=\operatorname{tr}(\rho(g))$。

## 局部系与平行移动 {#local-systems}

回头看刚才的两支函子 $\rho\colon BG\to(\mathsf{Vect}^{\mathrm{fd}}_{\mathbb C})^\simeq$ 与 $\rho\circ\gamma_g\colon S^1\to(\mathsf{Vect}^{\mathrm{fd}}_{\mathbb C})^\simeq$，以及前两篇在圆周 $S^1$ 和环面 $(S^1)^n$ 上考察的参数族，它们的底生象不同，做的却是同一件事：在底生象的每一点上放一个对象，并给连接两点的每条路径配上一支可逆的平行移动。把底生象放宽为任意生象 $A\in\mathsf{An}$、目标放宽为任意范畴 $\mathcal C$，就得到**[局部系](/zh/wiki/local-system/)**。

{{< definition id="def-local-system" title="局部系与可对偶局部系" >}}

设 $A\in\mathsf{An}$ 为生象，$\mathcal C$ 为 $\infty$-范畴。$A$ 上取值于 $\mathcal C$ 的**局部系范畴**定义为函子范畴
$$
 \operatorname{Loc}_{\mathcal C}(A)\;\coloneqq\;\operatorname{Fun}(A,\mathcal C).
$$
具体而言，局部系 $X\in\operatorname{Loc}_{\mathcal C}(A)$ 给每一点 $a\in A$ 指定纤维 $X_a\in\mathcal C$，给每条路径 $\alpha\colon a\to b$ 指定平行移动 $X(\alpha)\colon X_a\xrightarrow{\sim}X_b$。生象 $A$ 中的路径皆有同伦逆，因此 $X(\alpha)$ 自动是 $\mathcal C$ 中的等价，路径之间的高阶同伦也对应相容的高阶等价。两个局部系之间的态射是自然变换 $f\colon X\Rightarrow Y$，即一族与平行移动同伦交换的纤维态射 $f_a\colon X_a\to Y_a$，其中 $f_a$ 自身无须可逆。由于局部系把每条路径都送到等价、而局部系之间的等价是逐点等价的自然变换，局部系范畴的群胚核等同于映射生象 $\operatorname{Loc}_{\mathcal C}(A)^\simeq\simeq\operatorname{Map}_{\mathsf{An}}(A,\mathcal C^\simeq)$。

当 $(\mathcal C,\otimes,\mathbb 1)$ 为对称幺半范畴时，若每个纤维 $X_a$ 都在 $\mathcal C$ 中可对偶，则称 $X$ 为**可对偶局部系**（对 $A=BG$ 而言，这只要求底层纤维在 $\mathcal C$ 中可对偶，不要求它作为群环上的模紧或投射）。平行移动皆为等价，因此同一连通分支内只要有一点处的纤维可对偶，其余各点处的纤维也随之可对偶；全体可对偶局部系组成的群胚核为
$$
 \operatorname{Loc}_{\mathcal C}^{\mathrm{dual}}(A)^\simeq
 \;\simeq\;\operatorname{Map}_{\mathsf{An}}\bigl(A,(\mathcal C^{\mathrm{dual}})^\simeq\bigr).
$$
{{< /definition >}}

换几类底生象与目标范畴对照，局部系所记录的几何信息也随之不同：

- **群表示、圆周局部系与覆盖空间**：取 $A=BG$、$\mathcal C=\mathsf{Vect}_{\mathbb C}$，局部系范畴 $\operatorname{Fun}(BG,\mathsf{Vect}_{\mathbb C})\simeq\operatorname{Rep}_{\mathbb C}(G)$ 由全体复表示与 $G$-等变线性映射组成，其中可对偶局部系恰为有限维表示。取 $A=S^1\simeq B\mathbb Z$，局部系就是由对象 $V$ 与单值自等价 $F$ 组成的二元组 $(V,F)$。若取集合范畴 $\mathcal C=\mathsf{Set}$，局部系 $E\colon A\to\mathsf{Set}$ 在各点放集合纤维、沿闭路作纤维置换；将集合视作静止生象并在 $\mathsf{An}$ 中向常值单点函子取余极限 $\operatorname*{colim}_A E\to\operatorname*{colim}_A\ast\simeq A$，便还原出拓扑学中的**覆盖空间**。例如在三叶覆盖的三点纤维上逐点取自由复向量空间，就得到与篇首同型的三维置换表示对应的局部系。

- **$1$-范畴截断与高阶单值性**：若目标 $\mathcal C$ 是 $\mathsf{Set}$ 或 $\mathsf{Vect}_{\mathbb C}$ 这类 $1$-范畴，其映射生象皆为静止生象，$A$ 中二维及更高维胞腔上的同伦映入 $\mathcal C$ 后恒为平凡，因此连通底生象 $A$ 上的局部系完全由基本群 $\pi_1(A,a)$ 决定。换成谱范畴 $\mathrm{Sp}$ 或生象范畴 $\mathsf{An}$ 后，映射生象自身带有高阶同伦，底生象的高阶同伦群也随之参与进来。以单连通二维球面 $S^2$ 为例，它满足 $\pi_1(S^2)=0$、$\pi_2(S^2)\cong\mathbb Z$，其上的 $\mathsf{Vect}_{\mathbb C}$-值局部系在等价意义下皆为常值，而谱值局部系 $S^2\to\mathrm{Sp}$ 则由基点纤维谱 $M\in\mathrm{Sp}$ 的恒等自等价 $\mathrm{id}_M$ 的一条自同伦（即自等价生象 $\operatorname{Aut}_{\mathrm{Sp}}(M)$ 中以 $\mathrm{id}_M$ 为基点的环路，对应 $\pi_1(\operatorname{Aut}_{\mathrm{Sp}}(M),\mathrm{id}_M)\cong[\Sigma M,M]_{\mathrm{Sp}}$）分类。

把上一节在 $BG$ 上做的两步移到任意底生象 $A$ 与对称幺半范畴 $\mathcal C$ 上：给定可对偶局部系 $X\colon A\to(\mathcal C^{\mathrm{dual}})^\simeq$，先取 $A$ 在 $\mathsf{Span}(\mathsf{An})$ 中的几何迹 $\mathcal L A=\operatorname{Map}(S^1,A)$，把每条自由环路 $\gamma\colon S^1\to A$ 沿 $X$ 前推成圆周上的可对偶局部系 $X\circ\gamma$，再接上 $\mathcal C$ 的范畴迹，得到自由环路空间上的特征标
$$
 \mathcal L A
 \xrightarrow{\;\mathcal L X\;}
 \mathcal L\bigl((\mathcal C^{\mathrm{dual}})^\simeq\bigr)
 \xrightarrow{\;\operatorname{tr}_{\mathcal C}\;}
 \operatorname{Map}_{\mathcal C}(\mathbb 1,\mathbb 1).
$$
对应到[第一篇的 Gestalten 语言](/zh/notes/the-circle-in-the-trace/#universal-trace)中，这正是将泛迹 $\operatorname{tr}\colon\mathcal L\mathfrak D\to\mathbb A^1_0$ 与环路前推复合所得的态射 $\mathfrak D^A\to(\mathbb A^1_0)^{\mathcal L A}$。

## 局部系范畴的维数与圆筒上的特征标 {#character-circle-and-square}

前两节都是从外部引入圆周 $S^1$，逐条环路考察底生象 $A$；遇到一般的映射 $q\colon A\to B$ 时，由于底空间的一条闭路可能有零条或多条闭合提升，生象层面上也没有逆向映射 $\mathcal L B\to\mathcal L A$ 可供拉回特征标。如果先不引入 $S^1$，直接从局部系范畴 $\operatorname{Loc}_{\mathcal C}(A)=\operatorname{Fun}(A,\mathcal C)$ 出发取范畴迹，能不能同时找回自由环路空间、圆周旋转与特征标，并在换底时给出逆向转移？

[Carmeli、Cnossen、Ramzi 与 Yanovski（CCRY）](https://arxiv.org/pdf/2210.17364#page=42)的做法是把范畴层级抬高一层。设 $\mathcal C\in\mathrm{CAlg}(\mathrm{Pr}^{\mathrm L})$ 为可表现对称幺半范畴（张量积对每个变量分别保持小余极限），记 $\mathcal M=\operatorname{Mod}_{\mathcal C}(\mathrm{Pr}^{\mathrm L})$ 为可表现 $\mathcal C$-线性范畴、保小余极限的 $\mathcal C$-线性函子与 $\mathcal C$-线性自然变换组成的对称幺半 $(\infty,2)$-范畴。它的张量单位是 $\mathcal C$ 自身；$\mathcal C$ 上的保余极限 $\mathcal C$-线性自函子由它在 $\mathbb 1$ 处的取值 $Y\in\mathcal C$ 唯一确定，皆形如 $(-)\otimes Y$，故张量单位的充实自同态范畴为 $\Omega\mathcal M\simeq\mathcal C$，在 $\mathcal M$ 中取一次迹 $\operatorname{Tr}_{\mathcal C}$ 就得到 $\mathcal C$ 中的对象。对任意生象 $K$，把[开篇的余幂](/zh/notes/from-trace-to-thh/#cospans-and-commutative-thh) $K\odot\mathbb 1=\operatorname*{colim}_K\mathbb 1\in\mathcal C$ 简记为线性化对象 $\mathbb 1[K]$。局部系范畴 $\mathcal C[A]\coloneqq\operatorname{Fun}(A,\mathcal C)$ 是由 $A$ 自由生成的 $\mathcal C$-线性可表现范畴，各点 $a\colon\ast\to A$ 前推单位所得的对象 $a_!\mathbb 1$ 在小余极限与 $\mathcal C$-张量积下生成整个 $\mathcal C[A]$。

现在把开篇的伸展范畴 $\mathsf{Span}(\mathsf{An})$ 沿 $\mathcal C[-]$ 送进 $\mathcal M$：对伸展 $A\xleftarrow{u}Z\xrightarrow{v}B$，先沿后向腿拉回 $u^*\colon\mathcal C[A]\to\mathcal C[Z]$，再沿前向腿作左 Kan 延拓 $v_!\colon\mathcal C[Z]\to\mathcal C[B]$。由于生象中的路径皆可逆，左 Kan 延拓逐点化为同伦纤维上的余极限，任意生象拉回方块都满足基变换（Beck–Chevalley 等价），使 $\mathcal C[-]$ 保持伸展的复合；配合 $\mathcal C[A]\otimes_{\mathcal C}\mathcal C[B]\simeq\mathcal C[A\times B]$ 与 $\mathcal C[\ast]\simeq\mathcal C$，给出对称幺半函子 $\mathcal C[-]\colon\mathsf{Span}(\mathsf{An})\to\mathcal M$。于是无须先提 $S^1$，$\mathcal C[A]$ 在 $\mathcal M$ 里就已经自对偶：余求值是 $\Delta_!\circ p^*$，求值是 $p_!\circ\Delta^*$（其中 $p\colon A\to\ast$，$\Delta\colon A\to A\times A$）。记投影 $q\colon\mathcal L A=A\times_{A\times A}A\to\ast$。将 $\mathcal C[A]$ 的恒等迹沿外围展开，右上角的对角线自交拉回方块由基变换化为：

{{< tikzcd width="330" alt="局部系范畴恒等迹中，中间沿对角线自交拉回施用 Beck-Chevalley 基变换化为沿自由环路空间前推与拉回的交换图" >}}
\mathcal{C} \ar[r, "p^*"] \ar[dr, "q^*"'] & \mathcal{C}[A] \ar[r, "\Delta_!"] \ar[d, "\mathrm{pr}_1^*"'] & \mathcal{C}[A\times A] \ar[d, "\Delta^*"] \\
& \mathcal{C}[\mathcal{L} A] \ar[r, "\mathrm{pr}_{2!}"'] \ar[dr, "q_!"'] & \mathcal{C}[A] \ar[d, "p_!"] \\
& & \mathcal{C}
{{< /tikzcd >}}

沿斜向复合读出 $q_!\circ q^*(\mathbb 1)=\operatorname*{colim}_{\mathcal L A}\mathbb 1$，即得 [CCRY 定理 4.40](https://arxiv.org/pdf/2210.17364#page=46)：
$$
 \dim_{\mathcal M}\bigl(\mathcal C[A]\bigr)
 \;=\;\operatorname{Tr}_{\mathcal C}\bigl(\mathrm{id}_{\mathcal C[A]}\bigr)
 \;\simeq\;\mathbb 1[\mathcal L A].
$$

按[第一篇](/zh/notes/the-circle-in-the-trace/#rotation)，$\mathcal M$ 中任意可对偶对象的维数都带有 $\operatorname{Aut}(\dim)\simeq\mathbb T=S^1$ 诱导的内蕴圆周作用。由于 $\mathcal C[-]$ 是对称幺半函子，一维配边假说的唯一性在单圆分支上给出 $Z_{\mathcal C[A]}\simeq\mathcal C[-]\circ Z_A$：**第一篇在 $\operatorname{Tr}_{\mathcal C}(\mathrm{id}_{\mathcal C[A]})$ 上构造的内蕴圆周作用，传到 $\mathbb 1[\mathcal L A]$ 上恰好是旋转 $\mathcal L A$ 中自由环路参数的几何 $\mathbb T$-作用**。而在单位对象 $\mathcal C=\mathcal C[\ast]$ 一端，$\operatorname{Tr}_{\mathcal C}(\mathrm{id}_{\mathcal C})\simeq\mathbb 1$ 上的圆周作用是平凡作用。

在 $A=BG$、$\mathcal C=\mathsf{Vect}_{\mathbb C}$ 的经典情形下，线性化 $\mathbb C[\mathcal L BG]$ 给 $\mathcal L BG$ 的每个连通分支配一个基向量，同构于群代数的零阶 Hochschild 同调：
$$
 \mathbb C[\mathcal L BG]
 \;\cong\;\mathbb C[\pi_0\mathcal L BG]
 \;\cong\;\mathrm{HH}_0(\mathbb C[G])
 \;=\;\mathbb C[G]\big/[\mathbb C[G],\mathbb C[G]].
$$
右边商去所有交换子 $xy-yx$ 张成的子空间：当 $x,y\in G$ 时 $xy$ 与 $yx=y(xy)y^{-1}$ 共轭；反过来，同一共轭类中任意两元之差 $hgh^{-1}-g=(hg)h^{-1}-h^{-1}(hg)$ 本身就是交换子，故商空间以共轭类为一组基。

有了承载圆周作用的源对象 $\mathbb 1[\mathcal L A]$，怎样把特征标映射表为 $\mathcal M$ 中的迹？给定局部系 $X\colon A\to\mathcal C$，由 $\mathcal C[A]$ 的自由性，$X$ 延拓为保小余极限的 $\mathcal C$-线性函子
$$
 \bar X\colon\mathcal C[A]\longrightarrow\mathcal C,\qquad a_!\mathbb 1\longmapsto X_a.
$$
在 $A=BG$ 的右模模型 $\mathcal C[BG]\simeq\mathrm{Mod}_{\mathbb 1[G]}(\mathcal C)$ 里，$\bar X(M)=M\otimes_{\mathbb 1[G]}X$，正向闭路 $\gamma_g$ 在 $\mathbb 1[G]$ 上诱导的左乘 $g$ 经张量后化为纤维作用 $X(g)$（[CCRY 引理 4.49](https://arxiv.org/pdf/2210.17364#page=50)）。$\bar X$ 的底层右伴随在点 $a\in A$ 处取值为 $V\mapsto\underline{\operatorname{Hom}}_{\mathcal C}(X_a,V)$；**当 $X$ 是可对偶局部系时**，这支右伴随化为 $V\mapsto X_a^\vee\otimes V$，同样保小余极限且满足 $\mathcal C$-线性投影公式，因此 $\bar X$ 是 $\mathcal M$ **内部**拥有右伴随的一态射（[CCRY 引理 4.19](https://arxiv.org/pdf/2210.17364#page=38)）。这就满足了[上一篇图 4](/zh/notes/from-universal-dimension-to-higher-traces/#square) 对松交换方块取横向迹所需的伴随条件——只是这回方块的上下两条横边分别是 $\mathcal M$ 中两个不同对象 $\mathcal C$ 与 $\mathcal C[A]$ 上的自函子。

{{< definition id="def-categorified-character" title="范畴化迹给出的特征标（CCRY）" >}}

设 $X\in\mathcal C[A]$ 为可对偶局部系。给定 $Y\in\mathcal C$，记对应的自函子为 $T_Y=(-)\otimes Y\colon\mathcal C\to\mathcal C$，其迹满足 $\operatorname{Tr}_{\mathcal C}(T_Y)\simeq Y$。取一族与平行移动相容的态射 $f_a\colon X_a\to X_a\otimes Y$，等价地给出自然变换 $f\colon\bar X\Rightarrow T_Y\circ\bar X$。在对称幺半 $(\infty,2)$-范畴 $\mathcal M=\operatorname{Mod}_{\mathcal C}(\mathrm{Pr}^{\mathrm L})$ 中作松交换方块，令上边为 $T_Y$、下边为 $\mathrm{id}_{\mathcal C[A]}$、左右竖边为由下向上的 $\bar X$、内部填 $f\colon\bar X\circ\mathrm{id}_{\mathcal C[A]}\Rightarrow T_Y\circ\bar X$；沿横向对它取一次迹，所得 $\mathcal C$ 中态射
$$
 \chi_f\;\coloneqq\;\operatorname{Tr}_{\mathcal C}(\bar X,f)\colon\mathbb 1[\mathcal L A]\longrightarrow Y
$$
称为 $(X,f)$ 的**扭特征标**。取 $Y=\mathbb 1$、$f=\mathrm{id}$ 时，即得局部系 $X$ 的**特征标**
$$
 \chi_X\;\coloneqq\;\operatorname{Tr}_{\mathcal C}(\bar X,\mathrm{id})\colon\mathbb 1[\mathcal L A]\longrightarrow\mathbb 1.
$$
{{< /definition >}}

<figure id="trace-fig-8" class="trace-figure">
  <a href="/notebook/trace/zh/fig-char-conjugacy-hh0.svg" data-trace-view="image" aria-label="放大图 8 · 左栏上下叠放选定环路与局部系两块松交换方块，中栏逐块沿横向取迹再竖向复合，右栏对合成方块取迹化为基点纤维上的对偶闭环">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/zh/compact/fig-char-conjugacy-hh0.svg">
      <img src="/notebook/trace/zh/fig-char-conjugacy-hh0.svg" alt="左栏上下叠放选定环路与局部系两块松交换方块，中栏逐块沿横向取迹再竖向复合，右栏对合成方块取迹化为基点纤维上的对偶闭环" width="920" height="468" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**图 8　双层方块的两种闭合次序。** 从下往上读：先逐格横向取迹再竖向复合（中栏），下方选出环路 $[\gamma]$，上方接上扭特征标 $\chi_f$；先竖向粘贴再横向取迹（右栏），中间层化为基点纤维 $X_a$，对偶弦 $X_a^\vee$ 沿闭环消去，留下射向 $Y$ 的部分迹。

图 8 把 $\chi_f$ 与上一节逐条环路的迹联系起来。取以 $a\in A$ 为基点的闭路 $\gamma$，前推函子 $a_!\colon\mathcal C\to\mathcal C[A]$ 沿 $\gamma$ 平行移动一周，给出自然等价 $\gamma_!\colon a_!\Rightarrow a_!$；对下方方块取横向迹，得到对应于 $\gamma$ 的态射 $[\gamma]\colon\mathbb 1\to\mathbb 1[\mathcal L A]$（[CCRY 推论 5.13](https://arxiv.org/pdf/2210.17364#page=60)）。另一方面，范畴化迹保持松交换方块的竖向粘贴。先将上下两格粘贴，复合函子 $\bar X\circ a_!\simeq(-)\otimes X_a$ 把内部的二态射化为纤维上的复合 $f_a\circ X(\gamma)\colon X_a\to X_a\otimes Y$；再取横向迹，即用 $\operatorname{coev}_{X_a}$ 与 $(\operatorname{ev}_{X_a}\circ\sigma)\otimes\mathrm{id}_Y$ 将可对偶因子 $X_a$ 收缩掉。记这一部分迹为 $\operatorname{tr}_{X_a}\colon\operatorname{Map}_{\mathcal C}(X_a,X_a\otimes Y)\to\operatorname{Map}_{\mathcal C}(\mathbb 1,Y)$，两种闭合次序相等就在整个 $\mathcal L A$ 上同伦相容地给出 $\chi_f\circ[\gamma]\simeq\operatorname{tr}_{X_a}(f_a\circ X(\gamma))$（[CCRY 命题 5.7、5.14](https://arxiv.org/pdf/2210.17364#page=57)）。拿篇首的 $S_3$ 置换表示与 $Y=\mathbb C,f=\mathrm{id}$ 验算：下方方块选出对换类 $[(12)]\in\mathrm{HH}_0(\mathbb C[S_3])$，上方方块将它送到 $1$；先粘贴再取迹算的是对换矩阵的迹，同样是 $1$。

再看圆周旋转对特征标 $\chi_X\colon\mathbb 1[\mathcal L A]\to\mathbb 1$ 的作用。把 $\bar X$ 的恒等方块左右两条竖边黏合，几何上得到有向**圆筒** $S^1\times[0,1]$：底圆对应 $\mathcal C[A]$，顶圆对应单位 $\mathcal C$，纵向连接两端的则是内部左伴随 $\bar X$。绕圆筒轴作刚性旋转会同时转动底圆与顶圆；代数上，这来自泛维数自同构 $\operatorname{Aut}(\dim)\simeq\mathbb T$ 对内部左伴随的自然性（[HSS 定理 2.14](https://arxiv.org/pdf/1511.03589#page=14)）。底圆上的 $\mathbb 1[\mathcal L A]$ 随自由环路的参数旋转而变换，顶圆上的 $\mathbb 1$ 则保持不动，因此 $\chi_X$ 是 **$\mathbb T$-等变态射**，经由[第一篇定义的 Borel 同伦商](/zh/notes/the-circle-in-the-trace/#def-borel)分解：
$$
 \mathbb 1[\mathcal L A]
 \longrightarrow\mathbb 1\bigl[(\mathcal L A)_{h\mathbb T}\bigr]
 \xrightarrow{\;\overline{\chi}_X\;}\mathbb 1.
$$
这里的 $(\mathcal L A)_{h\mathbb T}$ 正是[第一篇](/zh/notes/the-circle-in-the-trace/#universal-trace)算出的模空间，参数化一切带 $A$-标记的有向闭圆：忘掉环路的参数化起点后，特征标依然良定。

在经典复表示（$A=BG,\mathcal C=\mathsf{Vect}_{\mathbb C}$）里，按 $(u\cdot\gamma_g)(z)=\gamma_g(u^{-1}z)$ 让 $u\in\mathbb T$ 正向转一整圈，在 $z=1$ 处求值沿 $\gamma_g$ 逆向绕行一周，在分支 $BC_G(g)$ 的基本群上给出中心元 $g^{-1}\in Z(C_G(g))$；只因 $\mathsf{Vect}_{\mathbb C}$ 是 $1$-范畴（余极限只依赖底生象的 $\pi_0$）且 $\mathbb T$ 连通，$\mathbb C[(\mathcal L BG)_{h\mathbb T}]$ 与 $\mathbb C[\mathcal L BG]$ 均同构于 $\mathrm{HH}_0(\mathbb C[G])$，这圈旋转在源对象上才退化为平凡作用。一旦把 $\mathcal C$ 换成谱范畴 $\mathrm{Sp}$，源对象 $\operatorname{Tr}_{\mathrm{Sp}}(\mathrm{id}_{\mathrm{Sp}[BG]})\simeq\mathbb S[\mathcal L BG]\simeq\mathrm{THH}(\mathbb S[G])$ 便完整保留了这份 $\mathbb T$-作用，等变特征标也经同伦商分解为 $\mathbb S[(\mathcal L BG)_{h\mathbb T}]\to\mathbb S$。

## 换底映射、自由环路转移与诱导特征标公式 {#base-change-transfer-induction}

上一节对选定的底生象 $A$ 从 $\mathcal C[A]$ 的维数得到了 $\mathbb 1[\mathcal L A]$。现在给定生象映射 $q\colon A\to B$，局部系的特征标怎样随换底变化？

先看拉回。把 $B$ 上的可对偶局部系 $Y$ 沿 $q$ 拉回成 $q^*Y=Y\circ q$：由于函子范畴中的余极限与 $\mathcal C$-张量积逐点计算，拉回函子 $q^*\colon\mathcal C[B]\to\mathcal C[A]$ 保持小余极限且 $\mathcal C$-线性，因此左 Kan 延拓与拉回组成的伴随 $q_!\dashv q^*$ 在 $\mathcal M=\operatorname{Mod}_{\mathcal C}(\mathrm{Pr}^{\mathrm L})$ 内部无条件成立。把内部左伴随 $G$ 的恒等方块迹 $\operatorname{Tr}_{\mathcal C}(G,\mathrm{id})$ 简记为 $\operatorname{Tr}_{\mathcal C}(G)$。对 $q_!\colon\mathcal C[A]\to\mathcal C[B]$ 取迹便得到协变的自由环路前推 $\operatorname{Tr}_{\mathcal C}(q_!)\simeq\mathbb 1[\mathcal L q]\colon\mathbb 1[\mathcal L A]\to\mathbb 1[\mathcal L B]$；再将 $\overline Y$ 的恒等方块叠在上方，由 $\overline{q^*Y}\simeq\overline Y\circ q_!$ 即得限制公式 $\chi_{q^*Y}\simeq\chi_Y\circ\mathbb 1[\mathcal L q]$。

反过来，把 $A$ 上的可对偶局部系 $X$ 沿 $q$ 作左 Kan 延拓，诱导成 $B$ 上的局部系 $q_!X$。按 $\mathcal C[B]$ 在生成元 $b_!\mathbb 1$ 处的泛性质与伴随 $q_!\dashv q^*$（[CCRY 推论 4.12](https://arxiv.org/pdf/2210.17364#page=35)），延拓后的线性函子满足
$$
 \overline{q_!X}\;\simeq\;\bar X\circ q^*\colon
 \mathcal C[B]\xrightarrow{\;q^*\;}\mathcal C[A]\xrightarrow{\;\bar X\;}\mathcal C.
$$
这回下方方块的左右两条竖边换成了**拉回函子 $q^*$**。要对这个方块沿横向取迹，仅有伴随 $q_!\dashv q^*$ 还不够，$q^*$ 自身还必须在 $\mathcal M$ **内部**拥有右伴随 $q^*\dashv q_*$（[CCRY 定义 4.20](https://arxiv.org/pdf/2210.17364#page=38)）：也就是说，右 Kan 延拓 $q_*\colon\mathcal C[A]\to\mathcal C[B]$ 同样保持小余极限，并满足 $\mathcal C$-线性投影公式（当 $\mathcal C$ 由可对偶对象生成时，后者自动成立，见 [CCRY 引理 4.18](https://arxiv.org/pdf/2210.17364#page=38)）。一旦这一内部伴随条件成立，$\overline{q_!X}\simeq\bar X\circ q^*$ 作为两支内部左伴随的复合仍是内部左伴随；特别地，对每一点 $b\colon\ast\to B$，复合 $\overline{q_!X}\circ b_!\simeq(-)\otimes(q_!X)_b$ 仍为内部左伴随，故 $q_!X$ 的各点纤维依然可对偶。把 $\bar X$ 的恒等方块叠在 $q^*$ 的恒等方块上方，范畴化迹对竖向粘贴的函子性给出右方的特征标分解：

{{< cdrow >}}
{{< tikzcd width="215" alt="拉回函子方块与局部系延拓方块沿竖向粘贴得到诱导局部系方块的交换图" >}}
\mathcal{C} \ar[r, "\mathrm{id}_{\mathcal{C}}"] & \mathcal{C} \\
\mathcal{C}[A] \ar[u, "\bar{X}"] \ar[r, "\mathrm{id}_{\mathcal{C}[A]}"] & \mathcal{C}[A] \ar[u, "\bar{X}"'] \\
\mathcal{C}[B] \ar[u, "q^*"] \ar[r, "\mathrm{id}_{\mathcal{C}[B]}"'] \ar[uu, bend left=48, "\overline{q_! X}"] & \mathcal{C}[B] \ar[u, "q^*"']
{{< /tikzcd >}}
<span class="cdsep">\(\xrightarrow{\;\operatorname{Tr}_{\mathcal{C}}\;}\)</span>
{{< tikzcd width="175" alt="沿横向取范畴化迹后，诱导特征标分解为自由环路转移与原特征标复合的交换图" >}}
\text{\usefont{U}{bbold}{m}{n}1} \\
\text{\usefont{U}{bbold}{m}{n}1}[\mathcal{L} A] \ar[u, "\chi_X"'] \\
\text{\usefont{U}{bbold}{m}{n}1}[\mathcal{L} B] \ar[u, "\operatorname{Tr}_{\mathcal{C}}(q^*)"'] \ar[uu, start anchor=east, bend right=55, "\chi_{q_! X}"']
{{< /tikzcd >}}
{{< /cdrow >}}

{{< proposition id="prop-induced-character" title="自由环路转移与诱导特征标公式（CCRY）" >}}

设 $q\colon A\to B$ 为生象映射，使得拉回函子 $q^*\colon\mathcal C[B]\to\mathcal C[A]$ 在 $\mathcal M=\operatorname{Mod}_{\mathcal C}(\mathrm{Pr}^{\mathrm L})$ 中为内部左伴随。

1. 对 $q^*$ 的恒等方块沿横向取迹，给出一支逆向的 $\mathbb T$-等变态射，称为沿 $q$ 的**自由环路转移**
   $$
    \operatorname{Tr}_{\mathcal C}(q^*)\colon\mathbb 1[\mathcal L B]\longrightarrow\mathbb 1[\mathcal L A].
   $$

2. 对 $A$ 上任意可对偶局部系 $X\in\mathcal C[A]$，诱导局部系 $q_!X\in\mathcal C[B]$ 仍可对偶，且其特征标分解为（[CCRY 定理 5.20](https://arxiv.org/pdf/2210.17364#page=63)）
   $$
    \chi_{q_!X}\;\simeq\;\chi_X\circ\operatorname{Tr}_{\mathcal C}(q^*)\colon
    \mathbb 1[\mathcal L B]\xrightarrow{\;\operatorname{Tr}_{\mathcal C}(q^*)\;}\mathbb 1[\mathcal L A]\xrightarrow{\;\chi_X\;}\mathbb 1.
   $$
{{< /proposition >}}

这里的 $\mathbb T$-等变性同样来自有向圆筒 $S^1\times[0,1]$ 绕轴的刚性旋转：黏合 $q^*$ 的恒等方块左右两条竖边后，绕轴转动同时旋转底圆 $\mathbb 1[\mathcal L B]$ 与顶圆 $\mathbb 1[\mathcal L A]$ 上的自由环路参数。

先拿有限群的有限维复表示（$\mathcal C=\mathsf{Vect}_{\mathbb C}$）检验内部左伴随条件，并算出这支逆向转移。设 $\phi\colon H\to G$ 是有限群同态，令 $q=B\phi\colon BH\to BG$。$q$ 的同伦纤维只有有限多个连通分支，每个分支中点的自同构群都同构于有限群 $\ker\phi$，因此右 Kan 延拓 $q_*$ 逐点先在各纤维分支上取 $\ker\phi$-不变量，再作有限积。在复数域上，平均幂等元 $|\ker\phi|^{-1}\sum_{k\in\ker\phi}k$ 将不变量分裂成余不变量的直和项，有限积又与有限直和一致；两步运算都保持小余极限并与 $\otimes_{\mathbb C}$ 交换，故 $q^*$ 确为 $\mathcal M$ 内部的左伴随。

对 $H$ 的有限维表示 $X$，左 Kan 延拓给出诱导表示 $\operatorname{Ind}_\phi X=\mathbb C[G]\otimes_{\mathbb C[H]}X$。取按 $x\in G$ 编号的 $|G|$ 份 $X$ 的直和 $\bigoplus_{x\in G}X$：令 $h\in H$ 把第 $x$ 份中的 $v$ 送到第 $x\phi(h)^{-1}$ 份中的 $\rho_X(h)v$，投影算子 $P_H=|H|^{-1}\sum_{h\in H}h$ 的像便是与 $\mathbb C[G]\otimes_{\mathbb C[H]}X$ 同构的 $H$-不变子空间。左乘 $g\in G$ 将第 $y$ 份平移到第 $gy$ 份，与 $P_H$ 交换，因此在投影像上取 $g$ 的迹等于在整个直和上取 $gP_H$ 的迹。展开求和时，只有满足 $gx\phi(h)^{-1}=x$（即 $x^{-1}gx=\phi(h)$）的项留作第 $x$ 份的对角块，贡献 $\chi_X(h)$。由于有限群 $H$ 的有限维复特征标足以区分 $\mathrm{HH}_0(\mathbb C[H])$ 中的元素，将算出的诱导特征标与上述分解 $\chi_{\operatorname{Ind}_\phi X}=\chi_X\circ\operatorname{Tr}_{\mathsf{Vect}_{\mathbb C}}(q^*)$ 对照，便确定自由环路转移 $\operatorname{Tr}_{\mathsf{Vect}_{\mathbb C}}(q^*)\colon\mathrm{HH}_0(\mathbb C[G])\to\mathrm{HH}_0(\mathbb C[H])$：
$$
 \begin{aligned}
 \operatorname{Tr}_{\mathsf{Vect}_{\mathbb C}}(q^*)\bigl([g]\bigr)
 &=\;\frac{1}{|H|}\sum_{\substack{x\in G,\;h\in H\\ x^{-1}gx=\phi(h)}}[h],\\[.35em]
 \chi_{\operatorname{Ind}_\phi X}(g)
 &=\;\frac{1}{|H|}\sum_{\substack{x\in G,\;h\in H\\ x^{-1}gx=\phi(h)}}\chi_X(h).
 \end{aligned}
$$

再看两个极端情形，一端只剩分母中的群阶权重，另一端只剩有限覆盖上的闭合提升：

- **映向单点与共轭类权重**：取到平凡群的同态 $G\to\{1\}$，即 $q\colon BG\to\ast$。此时下方 $\ast$ 上只剩唯一一条常值环路，诱导把表示 $Z$ 送到余不变量 $Z_G$，在特征零下与不变量 $Z^G$ 同构。上式化为 $\dim_{\mathbb C}Z^G=|G|^{-1}\sum_{g\in G}\chi_Z(g)=\sum_{[g]}\chi_Z(g)/|C_G(g)|$，每个共轭类的权重恰好是对应自由环路自同构群 $C_G(g)$ 阶数的倒数。再取 $Z=U^\vee\otimes V$：有限阶元素的特征值皆为单位根，故 $\chi_{U^\vee}(g)=\chi_U(g^{-1})=\overline{\chi_U(g)}$，代入即得经典特征标内积 $\dim_{\mathbb C}\operatorname{Hom}_G(U,V)=|G|^{-1}\sum_{g\in G}\overline{\chi_U(g)}\chi_V(g)$。

- **子群包含与有限覆盖的闭合提升**：当 $H\subseteq G$ 为子群时，$q\colon BH\to BG$ 是一张 $[G:H]$ 叶有限覆盖，基点上方的纤维是左陪集 $G/H$。对每个 $x\in G$，满足 $x^{-1}gx=h\in H$ 的元素 $h$ 至多有一个，存在当且仅当 $gxH=xH$；同一左陪集 $xH$ 的 $|H|$ 个代表元只把 $x^{-1}gx$ 在 $H$ 内共轭，正好约去分母 $|H|$：
  $$
   \begin{aligned}
   \operatorname{Tr}_{\mathsf{Vect}_{\mathbb C}}(q^*)\bigl([g]\bigr)
   &=\;\sum_{xH\,:\,gxH=xH}[x^{-1}gx],\\[.35em]
   \chi_{\operatorname{Ind}_H^G X}(g)
   &=\;\sum_{xH\,:\,gxH=xH}\chi_X(x^{-1}gx).
   \end{aligned}
  $$
  把闭路 $\gamma_g$ 从叶片 $xH$ 出发提升到覆盖空间 $BH$，终点落在 $gxH$；只有满足 $gxH=xH$、首尾闭合的提升才构成 $\mathcal L BH$ 中的自由环路，计入转移求和。

<figure id="trace-fig-9" class="trace-figure">
  <a href="/notebook/trace/zh/fig-char-lifts.svg" data-trace-view="image" aria-label="放大图 9 · 对换使两条提升交换终点，只有从第三个点出发的提升闭合；恒等有三条闭合提升，三循环没有">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/zh/compact/fig-char-lifts.svg">
      <img src="/notebook/trace/zh/fig-char-lifts.svg" alt="对换使两条提升交换终点，只有从第三个点出发的提升闭合；恒等有三条闭合提升，三循环没有" width="794" height="313" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**图 9　有限覆盖上的闭合提升计数。** 取 $H=\{e,(12)\}\subset S_3$ 为保持点 $3$ 不动的子群，借 $xH\mapsto x(3)$ 将三个左陪集（即覆盖的三张叶）编号为 $1,2,3$。对 $H$ 的一维平凡表示 $\mathbb C$，每条闭合提升贡献 $1$，按 $e,(12),(123)$ 数出闭合提升条数，便算回篇首的三点置换特征标 $(3,1,0)$。

最后把系数范畴从 $\mathsf{Vect}_{\mathbb C}$ 换成谱范畴 $\mathrm{Sp}$。对非平凡有限群，群阶 $|G|$ 在球谱 $\mathbb S$ 中不可逆，一般群同态诱导的映射（如 $BG\to\ast$）不再使拉回函子 $q^*$ 成为内部左伴随；同伦轨道与同伦不动点之间的差，正由[开篇](/zh/notes/from-trace-to-thh/#circle-covers-and-tc)引入的 Tate 构造度量。但只要 $q\colon A\to B$ 是同伦纤维为有限集的**有限覆盖**，稳定范畴中的有限积仍与有限直和一致，保持一切小余极限并与谱的张量积交换，因此 $q^*\colon\mathrm{Sp}[B]\to\mathrm{Sp}[A]$ 依然是 $\mathrm{Pr}^{\mathrm L}_{\mathrm{st}}$ 内部的左伴随，继续给出 $\mathbb T$-等变的谱上自由环路转移 $\operatorname{Tr}_{\mathrm{Sp}}(q^*)\colon\mathbb S[\mathcal L B]\to\mathbb S[\mathcal L A]$。

令自由群同态 $F_2\to S_3$ 将两个生成元映为 $a\mapsto(123)$、$b\mapsto(12)$，沿它把图 9 的三叶覆盖拉回到两圆楔和 $B=S^1\vee S^1$ 上，记为 $q\colon A\to B$。比较底空间 $B$ 上的两条闭路：一条是常值环路 $e$，另一条是沿生成圆 $a$ 均匀绕行三周的 $a^3$（参数化为 $z\mapsto z^3$），其单值置换同样满足 $(123)^3=e$。两条闭路在覆盖空间 $A$ 上各有 $3$ 条闭合提升，诱导局部系 $q_!\mathbb S$ 在 $\pi_0(\mathbb S)\cong\mathbb Z$ 中算出的迹都是同一个整数 $3$。

现在保留自由环路上的圆周旋转，取转过三分之一圈的子群 $C_3\subset\mathbb T$。在底空间的自由环路空间 $\mathcal L B$ 中，$e$ 与 $a^3$ 本身都是 $C_3$-不动点，故 $[e],[a^3]\colon\mathbb S\to\mathbb S[\mathcal L B]$ 皆为 $C_3$-等变态射。升到上方的自由环路空间 $\mathcal L A$ 中，$e$ 的三条常值提升逐条不动；而对 $a^3$ 而言，环路参数每转三分之一圈就沿底圆 $a$ 推进一周，将它的三条闭合提升依次轮换，拼成一条自由的 $C_3$-轨道。接上 $C_3$-等变转移 $\operatorname{Tr}_{\mathrm{Sp}}(q^*)$ 与常值球谱局部系的特征标 $\chi_{\mathbb S}\colon\mathbb S[\mathcal L A]\to\mathbb S$（复合即 $\chi_{q_!\mathbb S}$），两条闭路在 $\operatorname{Fun}(BC_3,\mathrm{Sp})$ 中给出两条不同的自同态 $\mathbb S\to\mathbb S$：忘掉 $C_3$-作用后它们的底层度数同为 $3$，但前者经三份平凡直和 $\mathbb S^{\oplus 3}$ 分解（即 $3\,\mathrm{id}_{\mathbb S}$），后者经自由轨道谱 $\mathbb S[C_3]$ 分解。再送进[开篇末尾](/zh/notes/from-trace-to-thh/#circle-covers-and-tc)的 Tate 构造 $(-)^{tC_3}$，$(\mathbb S[C_3])^{tC_3}\simeq 0$ 使自由轨道归零；而由 $C_3$ 的 Segal 猜想（$\mathbb S^{tC_3}\simeq\mathbb S^\wedge_3$），三个不动点在 $3$-进整数环 $\pi_0(\mathbb S^{tC_3})\cong\mathbb Z_3$ 中留下 $3\neq 0$，从而凭自由环路上的圆周旋转把忘掉圆周作用后相等的两个迹值 $3$ 区分开来。

<nav class="trace-next" aria-label="合集">
  <a href="/zh/notes/from-universal-dimension-to-higher-traces/">上篇 · 从泛维数到高阶迹</a>
  <a href="/zh/notes/from-the-trace/">返回合集</a>
</nav>
