---
title: "迹与特征标"
slug: characters-from-higher-traces
date: 2026-12-25T00:00:00+08:00
lastmod: 2026-12-25T18:00:00+08:00
isCJKLanguage: true
math: true
traceSeries: true
draft: false
description: "从三点置换走到空间上的局部系：直接从局部系范畴的维数长出自由环圆周与整支特征标，再由换底映射导出自由环转移与诱导特征标公式。"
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

置换矩阵的第 $j$ 个对角元在 $g(j)=j$ 时等于 $1$，否则为零。所以迹就是不动点的个数。恒等置换固定三个点，对换固定一个，三循环一个也不固定。往后我们都按 $e,(12),(123)$ 的顺序记这三类置换上的取值，因而 $\chi_V=(3,1,0)$。

要得到一个负数，只须从 $V$ 里拿走一条直线。置换逐点固定常值直线 $L=\mathbb C(1,1,1)$，也保持坐标和为零的平面
$$
 W=\{(x_1,x_2,x_3)\mid x_1+x_2+x_3=0\}.
$$
算出三个坐标的均值，再从每个坐标里减去这个数，所得向量就落在 $W$ 里。于是 $V=L\oplus W$。选一组与这个分解相容的基，每个置换的矩阵就分成两个对角块。从 $\chi_V$ 逐项减去 $\chi_L=(1,1,1)$，便得
$$
 \chi_W=(2,0,-1).
$$

<figure id="trace-fig-7" class="trace-figure">
  <a href="/notebook/trace/zh/fig-char-triangle-splitting.svg" data-trace-view="image" aria-label="放大图7 · 在实零和平面内，三个基向量分别减去重心，恒等、对换、三循环的迹分别是二、零、负一">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/zh/compact/fig-char-triangle-splitting.svg">
      <img src="/notebook/trace/zh/fig-char-triangle-splitting.svg" alt="在实零和平面内，三个基向量分别减去重心，恒等、对换、三循环的迹分别是二、零、负一" width="794" height="313" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**图 7　常值直线以外的迹。** 取 $b=(e_1+e_2+e_3)/3$，三个顶点 $u_j=e_j-b$ 就落在 $W$ 中坐标全为实数的平面里。对换固定一条轴，在垂直方向上乘 $-1$，迹为零。三循环把平面转过 $120^\circ$，迹是 $2\cos(120^\circ)=-1$。

## 从几何迹到经典特征标 {#geometric-trace-to-character}

把群 $G$ 写成只有一个对象的群胚 $BG$，唯一对象上的箭头就是群元素 $g\in G$。由于圆周满足 $S^1\simeq B\mathbb Z$，由自由生成元 $1\in\mathbb Z$ 的去向唯一决定，给出一支映射
$$
 \gamma_g\colon S^1\simeq B\mathbb Z\longrightarrow BG,\qquad 1\longmapsto g,
$$
本身就相当于在 $G$ 里指定一个群元素 $g$。在切口处用 $h\in G$ 改换基点平凡化会把 $g$ 共轭成 $hgh^{-1}$（譬如用 $(123)$ 共轭 $(12)$ 得到 $(23)$），全体自由环组成的空间恰好是[开篇在伸展范畴 $\mathsf{Span}(\mathsf{An})$ 中算出的几何迹](/zh/notes/from-trace-to-thh/#trace-in-spans)
$$
 \operatorname{tr}_{\mathsf{Span}(\mathsf{An})}(\mathrm{id}_{BG})
 \;\simeq\;(BG)^{S^1}\;=\;\mathcal L BG
 \;\simeq\;\coprod_{[g]}BC_G(g),
$$
其中每个连通分支对应一个共轭类 $[g]$，环 $\gamma_g$ 的自同构群是中心化子 $C_G(g)=\{h\in G\mid hg=gh\}$。选定 $\gamma_g\colon S^1\to BG$，无非是在 $BG$ 的几何迹里挑出一个点。

再把有限维复表示 $\rho\colon G\to\mathrm{GL}(V)$ 写成函子 $\rho\colon BG\to(\mathsf{Vect}^{\mathrm{fd}}_{\mathbb C})^\simeq$（唯一对象映为可对偶空间 $V$，箭头 $g$ 映为自同构 $\rho(g)$）。沿 $\rho$ 把几何迹里的环 $\gamma_g$ 转移到 $\mathsf{Vect}_{\mathbb C}$ 一侧，得到带单值自同构的对 $(V,\rho(g))$，随后在 $\mathsf{Vect}_{\mathbb C}$ 上取一次范畴迹：
$$
 \mathcal L BG
 \xrightarrow{\;\mathcal L\rho\;}
 \mathcal L\bigl((\mathsf{Vect}^{\mathrm{fd}}_{\mathbb C})^\simeq\bigr)
 \xrightarrow{\;\operatorname{tr}_{\mathsf{Vect}_{\mathbb C}}\;}
 \mathbb C,
 \qquad
 \gamma_g\longmapsto\bigl(V,\rho(g)\bigr)\longmapsto\operatorname{tr}\bigl(\rho(g)\bigr)=\chi_V(g).
$$
由于 $\mathsf{Vect}_{\mathbb C}$ 中张量单位的自同态生象 $\mathbb C$ 是静止对象，中心化子分支 $BC_G(g)$ 的高阶同伦映入 $\mathbb C$ 后全部退化为常值，逐条环转移再取迹算出的依然是每个共轭类上一个数的经典类函数 $\chi_V(g)=\operatorname{tr}(\rho(g))$。

## 局部系：空间上的平行移动 {#local-systems}

回头看刚才写下的两支函子 $\rho\colon BG\to(\mathsf{Vect}^{\mathrm{fd}}_{\mathbb C})^\simeq$ 与 $\rho\circ\gamma_g\colon S^1\to(\mathsf{Vect}^{\mathrm{fd}}_{\mathbb C})^\simeq$：它们的源生象一个是 $BG$，一个是圆周 $S^1$，做的都是同一件事——在底生象的每一点上放一个对象，并给连接两点的每条路径配上一支可逆的平行移动。把底生象放宽为任意生象 $A\in\mathsf{An}$、目标放宽为任意范畴 $\mathcal C$，就得到了**[局部系](https://ou-liu-red-sugar.github.io/zh/wiki/local-system/)**（local system）。

{{< definition id="def-local-system" title="局部系与可对偶局部系" >}}

设 $A\in\mathsf{An}$ 为生象，$\mathcal C$ 为 $\infty$-范畴。$A$ 上取值于 $\mathcal C$ 的**局部系范畴**定义为函子范畴
$$
 \operatorname{Loc}_{\mathcal C}(A)\;\coloneqq\;\operatorname{Fun}(A,\mathcal C).
$$
具体而言，一个局部系 $X\in\operatorname{Loc}_{\mathcal C}(A)$ 给每一点 $a\in A$ 指定纤维 $X_a\in\mathcal C$，给每条路径 $\alpha\colon a\to b$ 指定平行移动 $X(\alpha)\colon X_a\xrightarrow{\sim}X_b$（因生象 $A$ 中的路径皆有同伦逆，$X(\alpha)$ 自动是 $\mathcal C$ 中的等价），并为路径之间的高阶同伦配备相容的高阶等价；两个局部系之间的态射则是自然变换 $f\colon X\Rightarrow Y$（即与平行移动同伦交换的一族态射 $f_a\colon X_a\to Y_a$，$f_a$ 自身无须可逆）。由于每个局部系在对象与路径上只取等价，局部系范畴的群胚核直接等同于生象映射空间 $\operatorname{Loc}_{\mathcal C}(A)^\simeq\simeq\operatorname{Map}_{\mathsf{An}}(A,\mathcal C^\simeq)$。当 $(\mathcal C,\otimes,\mathbb 1)$ 为对称幺半范畴时，若每个纤维 $X_a$ 都在 $\mathcal C$ 中可对偶，则称 $X$ 为**可对偶局部系**（在 $A$ 的同一连通分支内，任一基点处的纤维可对偶即沿平行移动等价传遍整个分支），全体可对偶局部系组成的群胚核为
$$
 \operatorname{Loc}_{\mathcal C}^{\mathrm{dual}}(A)^\simeq
 \;\simeq\;\operatorname{Map}_{\mathsf{An}}\bigl(A,(\mathcal C^{\mathrm{dual}})^\simeq\bigr).
$$
{{< /definition >}}

拿几类底空间和目标范畴对照，能看清局部系记录了哪些几何信息：

- **群表示、圆周单值化与覆盖空间**：取 $A=BG$、$\mathcal C=\mathsf{Vect}_{\mathbb C}$，局部系范畴 $\operatorname{Fun}(BG,\mathsf{Vect}_{\mathbb C})\simeq\operatorname{Rep}_{\mathbb C}(G)$ 就是全体复表示与 $G$-等变线性映射，其中可对偶局部系恰为有限维表示；取 $A=S^1\simeq B\mathbb Z$，局部系就是带单值自等价的对 $(V,F)$。若取目标为集合范畴 $\mathcal C=\mathsf{Set}$，局部系 $E\colon A\to\mathsf{Set}$ 在各点放点集纤维、沿闭路作纤维置换，取总空间 $\operatorname*{colim}_A E\to A$ 便还原拓扑学中的**覆盖空间**（例如将三叶覆盖的三点纤维逐点自由生成复向量空间，就得到与开头同型的三维置换局部系）。

- **$1$-范畴截断与高阶单值性**：只要目标 $\mathcal C$（如 $\mathsf{Set}$ 或 $\mathsf{Vect}_{\mathbb C}$）是映射生象皆为静止对象的普通 $1$-范畴，$A$ 中二维及更高维胞腔上的同伦映入 $\mathcal C$ 后恒为平凡，连通空间 $A$ 上的局部系就只看得见基本群 $\pi_1(A,a)$ 的作用。一旦把目标换成映射生象带有高阶同伦的范畴（例如谱范畴 $\mathrm{Sp}$ 或生象范畴 $\mathsf{An}$），底空间的高阶同伦群也会参与进来：单连通二维球面 $S^2$（$\pi_1(S^2)=0$，$\pi_2(S^2)\cong\mathbb Z$）上的 $\mathsf{Vect}_{\mathbb C}$-值局部系恒为常值，而谱值局部系 $S^2\to\mathrm{Sp}$ 则会在纤维谱 $M\in\mathrm{Sp}$ 的恒等自同构 $\mathrm{id}_M$ 上额外指定一条自同伦回路。

把上一节在 $BG$ 上做的两步移到任意底生象 $A$ 与对称幺半范畴 $\mathcal C$ 上：给定可对偶局部系 $X\colon A\to(\mathcal C^{\mathrm{dual}})^\simeq$，先取 $A$ 在 $\mathsf{Span}(\mathsf{An})$ 中的几何迹 $\mathcal L A=\operatorname{Map}(S^1,A)$，把每条自由环 $\gamma\colon S^1\to A$ 沿 $X$ 转移成圆周上的可对偶局部系 $X\circ\gamma$，再接上 $\mathcal C$ 的范畴迹，便得到自由环特征标
$$
 \mathcal L A
 \xrightarrow{\;\mathcal L X\;}
 \mathcal L\bigl((\mathcal C^{\mathrm{dual}})^\simeq\bigr)
 \xrightarrow{\;\operatorname{tr}_{\mathcal C}\;}
 \operatorname{Map}_{\mathcal C}(\mathbb 1,\mathbb 1)
$$
（放到 [Gestalten](/zh/notes/the-circle-in-the-trace/#universal-trace) 的测试环 $R$ 上，这正是态射 $\mathfrak D^A\to(\mathbb A^1_0)^{\mathcal L A}$）。

## 局部系范畴的维数与圆筒上的整支特征标 {#character-circle-and-square}

前两节里的圆周 $S^1$，都是我们从外面拿来逐条探测 $A$ 的辅助参数。倘若先把外面的 $S^1$ 收起来，手里只握着底生象 $A$ 上的整座局部系范畴 $\operatorname{Loc}_{\mathcal C}(A)=\operatorname{Fun}(A,\mathcal C)$，能不能不人为塞入环路，直接从范畴迹本身把那个圆周连同整支特征标一次性找出来？

[Carmeli、Cnossen、Ramzi 与 Yanovski（CCRY）](https://arxiv.org/pdf/2210.17364#page=42)给出的舞台，是往上抬高一层。设 $\mathcal C$ 是可表现对称幺半范畴，张量积对每个变量都保持小余极限，记 $\mathcal M=\operatorname{Mod}_{\mathcal C}(\mathrm{Pr}^{\mathrm L})$ 为可表现 $\mathcal C$-线性范畴与保小余极限的 $\mathcal C$-线性函子组成的对称幺半 $(\infty,2)$-范畴。它的张量单位就是 $\mathcal C$ 自身，单位充实自态射范畴恰为 $\Omega\mathcal M\simeq\mathcal C$，因此在 $\mathcal M$ 里取一次范畴化迹 $\operatorname{Tr}_{\mathcal C}$ 会直接落回 $\mathcal C$ 中的对象。对任意生象 $K$，把[开篇的余幂](/zh/notes/from-trace-to-thh/#cospans-and-commutative-thh) $K\odot\mathbb 1=\operatorname*{colim}_K\mathbb 1\in\mathcal C$ 简记为线性化对象 $\mathbb 1[K]$；局部系范畴 $\mathcal C[A]\coloneqq\operatorname{Fun}(A,\mathcal C)$ 正是由 $A$ 自由生成的 $\mathcal C$-线性可表现范畴，由各点 $a\colon\ast\to A$ 推前单位所得的 $a_!\mathbb 1$ 在余极限与 $\mathcal C$-张量下生成。

现在把开篇的伸展范畴 $\mathsf{Span}(\mathsf{An})$ 沿 $\mathcal C[-]$ 送进 $\mathcal M$：对伸展 $A\xleftarrow{u}Z\xrightarrow{v}B$，先沿后向腿拉回 $u^*\colon\mathcal C[A]\to\mathcal C[Z]$，再沿前向腿作左 Kan 延拓 $v_!\colon\mathcal C[Z]\to\mathcal C[B]$。拉回方块上的余极限基变换（Beck–Chevalley 等价）使 $\mathcal C[-]$ 保持伸展的复合，配合 $\mathcal C[A]\otimes_{\mathcal C}\mathcal C[B]\simeq\mathcal C[A\times B]$ 与 $\mathcal C[\ast]\simeq\mathcal C$，给出对称幺半函子 $\mathcal C[-]\colon\mathsf{Span}(\mathsf{An})\to\mathcal M$。于是根本不用提 $S^1$，$\mathcal C[A]$ 在 $\mathcal M$ 里就已经自对偶：余求值是 $\Delta_!\circ p^*$，求值是 $p_!\circ\Delta^*$（其中 $p\colon A\to\ast$，$\Delta\colon A\to A\times A$）。在 $\mathcal M$ 中对 $\mathcal C[A]$ 计算恒等态射的迹，基变换在中间拉回处自动触发底空间的对角自交 $A\times_{A\times A}A\simeq A^{S^1}=\mathcal L A$，再推前到一点 $p_!$ 便对常值单位取余极限，一步算出（[CCRY 定理 4.40](https://arxiv.org/pdf/2210.17364#page=46)）
$$
 \dim_{\mathcal M}\bigl(\mathcal C[A]\bigr)
 \;=\;\operatorname{Tr}_{\mathcal C}\bigl(\mathrm{id}_{\mathcal C[A]}\bigr)
 \;\simeq\;\mathbb 1[\mathcal L A].
$$
圆周 $S^1$ 从 $\mathcal C[A]$ 自身的范畴维数里直接跳了出来。而且按[第一篇](/zh/notes/the-circle-in-the-trace/#rotation)，$\mathcal M$ 中任何可对偶对象的维数都自带 $\operatorname{Aut}(\dim)\simeq\mathbb T=S^1$ 诱导的内蕴圆周作用；由于 $\mathcal C[-]$ 是对称幺半函子，一维配边假说的唯一性给出单圆分支上的等同 $Z_{\mathcal C[A]}\simeq\mathcal C[-]\circ Z_A$，说明**第一篇在 $\operatorname{Tr}_{\mathcal C}(\mathrm{id}_{\mathcal C[A]})$ 上造出的抽象维数圆周作用，落到 $\mathbb 1[\mathcal L A]$ 上就是转动 $\mathcal L A$ 中自由环参数的几何 $\mathbb T$-作用**（而在单位对象 $\mathcal C=\mathcal C[\ast]$ 一端，$\operatorname{Tr}_{\mathcal C}(\mathrm{id}_{\mathcal C})\simeq\mathbb 1$ 上的圆周作用是平凡作用）。

在 $A=BG$、$\mathcal C=\mathsf{Vect}_{\mathbb C}$ 的经典情形下，$\mathbb C[\mathcal L BG]$ 给 $\mathcal L BG$ 的每个连通分支配一个基向量，恰好同构于群代数的零阶 Hochschild 同调：
$$
 \mathbb C[\pi_0\mathcal L BG]
 \;\cong\;\mathrm{HH}_0(\mathbb C[G])
 \;=\;\mathbb C[G]\big/[\mathbb C[G],\mathbb C[G]].
$$
右边商去所有交换子 $xy-yx$ 张成的子空间：当 $x,y\in G$ 时 $xy$ 与 $yx=y(xy)y^{-1}$ 共轭；反过来，同一共轭类中任意两元之差 $hgh^{-1}-g=(hg)h^{-1}-h^{-1}(hg)$ 本身就是交换子，故商空间以共轭类为一组基。

找到了承载圆周的源对象 $\mathbb 1[\mathcal L A]$，整支特征标怎样一次性切出来？给定局部系 $X\colon A\to\mathcal C$，由 $\mathcal C[A]$ 的自由性，$X$ 延拓为保小余极限的 $\mathcal C$-线性函子
$$
 \bar X\colon\mathcal C[A]\longrightarrow\mathcal C,\qquad a_!\mathbb 1\longmapsto X_a.
$$
（在 $A=BG$ 的右模模型 $\mathcal C[BG]\simeq\mathrm{Mod}_{\mathbb 1[G]}(\mathcal C)$ 里，$\bar X(M)=M\otimes_{\mathbb 1[G]}X$，正向环 $g$ 诱导的左乘经张量后恰变为纤维作用 $X(g)$，见 [CCRY 引理 4.49](https://arxiv.org/pdf/2210.17364#page=50)。）$\bar X$ 的底层右伴随在点 $a\in A$ 处取值为 $V\mapsto\underline{\operatorname{Hom}}_{\mathcal C}(X_a,V)$；**当 $X$ 是可对偶局部系时**，各纤维 $X_a$ 可对偶使右伴随化为 $V\mapsto X_a^\vee\otimes V$，同样保小余极限且 $\mathcal C$-线性，从而 $\bar X$ 成为 $\mathcal M$ **内部**拥有右伴随的一态射（[CCRY 引理 4.18](https://arxiv.org/pdf/2210.17364#page=38)）。这就满足了[上一篇图 4](/zh/notes/from-universal-dimension-to-higher-traces/#square) 对松交换方块取横向迹所需的伴随条件——只是这回我们允许方块的上下两条横边分属不同的范畴。

{{< definition id="def-categorified-character" title="范畴化迹给出的整支特征标（CCRY）" >}}

设 $X\in\mathcal C[A]$ 为可对偶局部系。固定目标对象 $Y\in\mathcal C$（记自函子 $T_Y=(-)\otimes Y\colon\mathcal C\to\mathcal C$，其迹为 $\operatorname{Tr}_{\mathcal C}(T_Y)\simeq Y$）以及与平行移动相容的一族态射 $f_a\colon X_a\to X_a\otimes Y$，即自然变换 $f\colon\bar X\Rightarrow T_Y\circ\bar X$。在对称幺半 $(\infty,2)$-范畴 $\mathcal M=\operatorname{Mod}_{\mathcal C}(\mathrm{Pr}^{\mathrm L})$ 中对上边为 $T_Y$、下边为 $\mathrm{id}_{\mathcal C[A]}$、竖边为 $\bar X$、内部填 $f$ 的松交换方块沿横向取一次迹，所得 $\mathcal C$ 中态射
$$
 \chi_f\;\coloneqq\;\operatorname{Tr}_{\mathcal C}(\bar X,f)\colon\mathbb 1[\mathcal L A]\longrightarrow Y
$$
称为 $(X,f)$ 的**扭特征标**；取 $Y=\mathbb 1$、$f=\mathrm{id}$ 时，即得局部系 $X$ 的**整支特征标**
$$
 \chi_X\;\coloneqq\;\operatorname{Tr}_{\mathcal C}(\bar X,\mathrm{id})\colon\mathbb 1[\mathcal L A]\longrightarrow\mathbb 1.
$$
{{< /definition >}}

<figure id="trace-fig-8" class="trace-figure">
  <a href="/notebook/trace/zh/fig-char-conjugacy-hh0.svg" data-trace-view="image" aria-label="放大图8 · 左栏上下叠放选定环与局部系两块松方块，中栏逐块沿横向取迹再竖向复合，右栏对合成方块取迹化为基点纤维上的对偶闭环">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/zh/compact/fig-char-conjugacy-hh0.svg">
      <img src="/notebook/trace/zh/fig-char-conjugacy-hh0.svg" alt="左栏上下叠放选定环与局部系两块松方块，中栏逐块沿横向取迹再竖向复合，右栏对合成方块取迹化为基点纤维上的对偶闭环" width="920" height="468" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**图 8　用双层方块检验单条环上的取值。** 从下往上读：逐块横向封口时，下方方块选定输入 $[\gamma]\colon\mathbb 1\to\mathbb 1[\mathcal L A]$，上方方块接上整支特征标 $\chi_f$；先竖向粘贴两块方块再横向封口时，$\bar X\circ a_!\simeq(-)\otimes X_a$ 把中间层收拢到基点纤维，对偶支 $X_a^\vee$ 沿闭环收缩并向上吐出到 $Y$ 的箭头。

图 8 把这支整体箭头与上一节的逐环取迹严密接拢：下方方块让点推前函子 $a_!\colon\mathcal C\to\mathcal C[A]$ 沿基于 $a$ 的自由环 $\gamma$ 走一圈得到自等价 $\gamma_!$，横向取迹恰好给出环的包含 $[\gamma]\colon\mathbb 1\to\mathbb 1[\mathcal L A]$（[CCRY 推论 5.13](https://arxiv.org/pdf/2210.17364#page=60)）；范畴化迹保持松交换方块的竖向粘贴，先粘贴上下两块再横向封口时，$\bar X(a_!\mathbb 1)\simeq X_a$ 把 $\gamma_!$ 送成纤维上的单值自等价 $X(\gamma)$ 再接 $f_a$，收缩 $X_a$ 后在整个 $\mathcal L A$ 上同伦相容地给出 $\chi_f\circ[\gamma]\simeq\operatorname{tr}_{X_a}(f_a\circ X(\gamma))$（[CCRY 命题 5.7 与命题 5.14](https://arxiv.org/pdf/2210.17364#page=57)）。拿开头的 $S_3$ 置换表示与 $Y=\mathbb C,f=\mathrm{id}$ 验算：下方方块选出对换 $[(12)]\in\mathrm{HH}_0(\mathbb C[S_3])$，上方方块把它送到 $1$；先粘贴再取迹算的是对换矩阵的迹，同样是 $1$。

再看圆周旋转在整支特征标 $\chi_X\colon\mathbb 1[\mathcal L A]\to\mathbb 1$ 身上留下了什么。把 $\bar X$ 的恒等方块左右两条竖边黏合，几何上拼成一截有向**圆筒** $S^1\times[0,1]$：底圈标着 $\mathcal C[A]$，顶圈标着单位 $\mathcal C$，中间腰线上绕着一圈内部左伴随 $\bar X$。绕圆筒轴作刚性旋转会同时转动底圈与顶圈（代数上对应[第一篇末尾](/zh/notes/the-circle-in-the-trace/#universal-trace)一次迹随参数圆旋转不变结构的可缩性 $(S^1)_{h\mathbb T}\simeq\ast$）：底圈 $\mathbb 1[\mathcal L A]$ 按自由环旋转变换，顶圈 $\mathbb 1$ 保持不动，迫使 $\chi_X$ 自动成为 **$\mathbb T$-等变态射**，穿过[第一篇定义的 Borel 同伦商](/zh/notes/the-circle-in-the-trace/#def-borel)：
$$
 \mathbb 1[\mathcal L A]
 \longrightarrow\mathbb 1\bigl[(\mathcal L A)_{h\mathbb T}\bigr]
 \xrightarrow{\;\overline{\chi}_X\;}\mathbb 1.
$$
这里的 $(\mathcal L A)_{h\mathbb T}$ 恰恰回到[第一篇](/zh/notes/the-circle-in-the-trace/#universal-trace)算出的带 $A$-标记闭配边单圆模空间：抹掉每条环人为选定的起始切口后，整支特征标依然良定。在经典复表示（$A=BG,\mathcal C=\mathsf{Vect}_{\mathbb C}$）里，绕环 $\gamma_g$ 自身转一整圈在分支 $BC_G(g)$ 的基本群上乘中心元 $g\in Z(C_G(g))$，只因标量 $\mathbb C$ 是静止对象且 $\mathbb T$ 连通，$\mathbb C[(\mathcal L BG)_{h\mathbb T}]$ 与 $\mathbb C[\mathcal L BG]$ 一并压成 $\mathrm{HH}_0(\mathbb C[G])$，这圈旋转才隐了身；一旦把 $\mathcal C$ 换成谱范畴 $\mathrm{Sp}$，源端 $\operatorname{Tr}_{\mathrm{Sp}}(\mathrm{id}_{\mathrm{Sp}[BG]})\simeq\mathbb S[\mathcal L BG]\simeq\mathrm{THH}(\mathbb S[G])$ 身上的整圈 $\mathbb T$-作用以及穿过同伦轨道 $\mathbb S[(\mathcal L BG)_{h\mathbb T}]\to\mathbb S$ 的等变特征标就原封不动地显现出来。

## 换底映射、自由环转移与诱导特征标公式 {#base-change-transfer-induction}

上一节固定单个底生象 $A$，从 $\mathcal C[A]$ 的维数里找出了 $\mathbb 1[\mathcal L A]$。现在让底生象沿着一支映射 $q\colon A\to B$ 变动，局部系的特征标怎样跟着换底？

两个方向恰成对照。先把 $B$ 上的可对偶局部系 $Y$ 沿 $q$ 拉回成 $q^*Y=Y\circ q$：由于函子范畴中的余极限与 $\mathcal C$-张量积逐点计算，拉回函子 $q^*\colon\mathcal C[B]\to\mathcal C[A]$ 天然保持小余极限且 $\mathcal C$-线性，因此左 Kan 延拓与拉回组成的伴随 $q_!\dashv q^*$ 在 $\mathcal M=\operatorname{Mod}_{\mathcal C}(\mathrm{Pr}^{\mathrm L})$ 内部无条件成立。对 $q_!\colon\mathcal C[A]\to\mathcal C[B]$ 的恒等方块沿横向取一次迹，就得到协变的自由环推前 $\operatorname{Tr}_{\mathcal C}(q_!)\simeq\mathbb 1[\mathcal L q]\colon\mathbb 1[\mathcal L A]\to\mathbb 1[\mathcal L B]$；在上方叠上 $\overline Y$（利用 $\overline{q^*Y}\simeq\overline Y\circ q_!$），直接还原逐环限制公式 $\chi_{q^*Y}\simeq\chi_Y\circ\mathbb 1[\mathcal L q]$。

反过来，把 $A$ 上的可对偶局部系 $X$ 沿 $q$ 作左 Kan 延拓，诱导成 $B$ 上的局部系 $q_!X$。按 $\mathcal C[B]$ 的自由性（[CCRY 推论 4.12](https://arxiv.org/pdf/2210.17364#page=35)），延拓后的线性函子满足
$$
 \overline{q_!X}\;\simeq\;\bar X\circ q^*\colon
 \mathcal C[B]\xrightarrow{\;q^*\;}\mathcal C[A]\xrightarrow{\;\bar X\;}\mathcal C.
$$
这回轮到**拉回函子 $q^*$** 站到下方方块的左右两条竖边上。要对这格方块沿横向取迹，前提是 $q^*$ 在 $\mathcal M$ **内部**也拥有右伴随——即它的底层右伴随（右 Kan 延拓 $q_*\colon\mathcal C[A]\to\mathcal C[B]$）同样保持小余极限并满足 $\mathcal C$-线性投影公式（[CCRY 引理 4.19](https://arxiv.org/pdf/2210.17364#page=38)）。一旦这一双伴随条件成立，$\overline{q_!X}\simeq\bar X\circ q^*$ 作为两支内部左伴随的复合仍是内部左伴随，再像图 8 那样把 $\bar X$ 的方块叠在 $q^*$ 的方块上方，范畴化迹对竖向粘贴的函子性一步拼出诱导公式。

{{< proposition id="prop-induced-character" title="自由环转移与诱导特征标公式（CCRY）" >}}

设 $q\colon A\to B$ 为生象映射，满足拉回函子 $q^*\colon\mathcal C[B]\to\mathcal C[A]$ 在 $\mathcal M=\operatorname{Mod}_{\mathcal C}(\mathrm{Pr}^{\mathrm L})$ 中为内部左伴随。

1. 对 $q^*$ 的恒等方块沿横向取迹，给出一支逆向的 $\mathbb T$-等变态射，称为沿 $q$ 的**自由环转移**
   $$
    \operatorname{Tr}_{\mathcal C}(q^*)\colon\mathbb 1[\mathcal L B]\longrightarrow\mathbb 1[\mathcal L A].
   $$

2. 对 $A$ 上任意可对偶局部系 $X\in\mathcal C[A]$，诱导局部系 $q_!X\in\mathcal C[B]$ 仍可对偶，且其整支特征标分解为（[CCRY 定理 5.20](https://arxiv.org/pdf/2210.17364#page=63)）
   $$
    \chi_{q_!X}\;\simeq\;\chi_X\circ\operatorname{Tr}_{\mathcal C}(q^*)\colon
    \mathbb 1[\mathcal L B]\xrightarrow{\;\operatorname{Tr}_{\mathcal C}(q^*)\;}\mathbb 1[\mathcal L A]\xrightarrow{\;\chi_X\;}\mathbb 1.
   $$
{{< /proposition >}}

这里的 $\mathbb T$-等变性同样来自有向圆筒 $S^1\times[0,1]$ 绕轴的刚性旋转：黏合 $q^*$ 的恒等方块左右两条竖边后，绕轴转动同时旋转底圈 $\mathbb 1[\mathcal L B]$ 与顶圈 $\mathbb 1[\mathcal L A]$ 上的自由环参数。

先拿有限群的有限维复表示（$\mathcal C=\mathsf{Vect}_{\mathbb C}$）检验内部左伴随条件并算出这支逆向转移。设 $\phi\colon H\to G$ 是有限群同态，令 $q=B\phi\colon BH\to BG$。$q$ 的同伦纤维只有有限多个连通分支，每个分支内任一点的自同构群同构于有限群 $\ker\phi$；在复数域上，沿有限群取不变量可由平均幂等元 $|\ker\phi|^{-1}\sum_{k\in\ker\phi}k$ 分裂为余不变量的直和项，有限积又是有限直和，既保小余极限又与 $\otimes_{\mathbb C}$ 交换，故 $q^*$ 确为 $\mathcal M$ 内部的左伴随。

对 $H$ 的有限维表示 $X$，左 Kan 延拓给出诱导表示 $\operatorname{Ind}_\phi X=\mathbb C[G]\otimes_{\mathbb C[H]}X$：按 $x\in G$ 编号取 $|G|$ 份 $X$ 的直和，让 $h\in H$ 把第 $x$ 份的向量 $v$ 送到第 $x\phi(h)^{-1}$ 份的 $\rho_X(h)v$，平均算子 $P_H=|H|^{-1}\sum_{h\in H}h$ 便将相对张量积投到不变子空间上。左乘 $g\in G$ 与 $P_H$ 交换，在投影像上取迹等于在整个直和上取 $gP_H$ 的迹；展开求和后，只有满足 $gx\phi(h)^{-1}=x$（即 $x^{-1}gx=\phi(h)$）的项留作第 $x$ 份自身的对角块并贡献 $\chi_X(h)$。这就同时读出了自由环转移 $\operatorname{Tr}_{\mathsf{Vect}_{\mathbb C}}(q^*)\colon\mathrm{HH}_0(\mathbb C[G])\to\mathrm{HH}_0(\mathbb C[H])$ 与经典诱导特征标公式：
$$
 \begin{aligned}
 \operatorname{Tr}_{\mathsf{Vect}_{\mathbb C}}(q^*)\bigl([g]\bigr)
 &=\;\frac{1}{|H|}\sum_{\substack{x\in G,\;h\in H\\ x^{-1}gx=\phi(h)}}[h],\\[.35em]
 \chi_{\operatorname{Ind}_\phi X}(g)
 &=\;\frac{1}{|H|}\sum_{\substack{x\in G,\;h\in H\\ x^{-1}gx=\phi(h)}}\chi_X(h).
 \end{aligned}
$$

代进两个极端情形，分母里的群阶与环路提升的几何分工便一目了然：

- **推向单点与共轭类权重**：取终同态 $G\to\{1\}$（$q\colon BG\to\ast$），诱导把表示 $Z$ 送到不变量 $Z_G\cong Z^G$，底空间只剩唯一常值环，上式化为 $\dim_{\mathbb C}Z^G=|G|^{-1}\sum_{g\in G}\chi_Z(g)=\sum_{[g]}\chi_Z(g)/|C_G(g)|$——每个共轭类的权重恰好是自由环自同构群 $C_G(g)$ 阶数的倒数（再令 $Z=U^\vee\otimes V$ 即收回经典特征标内积 $\dim_{\mathbb C}\operatorname{Hom}_G(U,V)=|G|^{-1}\sum_{g\in G}\overline{\chi_U(g)}\chi_V(g)$）。

- **子群包含与有限覆盖的闭合提升**：当 $H\subseteq G$ 为子群时，$q\colon BH\to BG$ 是一张 $[G:H]$ 叶有限覆盖，基点上方的纤维是左陪集 $G/H$。对每个 $x\in G$，满足 $x^{-1}gx\in H$ 的元素至多有一个，存在当且仅当 $gxH=xH$；同一左陪集 $xH$ 的 $|H|$ 个代表元只把 $x^{-1}gx$ 在 $H$ 内共轭，正好约去分母 $|H|$：
  $$
   \begin{aligned}
   \operatorname{Tr}_{\mathsf{Vect}_{\mathbb C}}(q^*)\bigl([g]\bigr)
   &=\;\sum_{xH\,:\,gxH=xH}[x^{-1}gx],\\[.35em]
   \chi_{\operatorname{Ind}_H^G X}(g)
   &=\;\sum_{xH\,:\,gxH=xH}\chi_X(x^{-1}gx).
   \end{aligned}
  $$
  从叶片 $xH$ 出发把底空间上的闭路 $\gamma_g$ 提升到覆盖空间 $BH$，终点落在 $gxH$；只有首尾闭合的提升（$gxH=xH$）才成为 $\mathcal L BH$ 中的自由环并留进转移求和。

<figure id="trace-fig-9" class="trace-figure">
  <a href="/notebook/trace/zh/fig-char-lifts.svg" data-trace-view="image" aria-label="放大图9 · 对换使两条提升交换终点，只有从第三个点出发的提升闭合；恒等有三条闭合提升，三循环没有">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/zh/compact/fig-char-lifts.svg">
      <img src="/notebook/trace/zh/fig-char-lifts.svg" alt="对换使两条提升交换终点，只有从第三个点出发的提升闭合；恒等有三条闭合提升，三循环没有" width="794" height="313" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**图 9　有限覆盖上的闭合提升计数。** 取 $H=\{e,(12)\}\subset S_3$ 为固定点 $3$ 的子群，借 $xH\mapsto x(3)$ 将三张陪集叶片编为 $1,2,3$。对 $H$ 的一维平凡表示 $\mathbb C$，每条闭合提升贡献 $1$，按 $e,(12),(123)$ 数出闭合提升条数，直接算回篇首的三点置换特征标 $(3,1,0)$。

最后把系数范畴从静止标量的 $\mathsf{Vect}_{\mathbb C}$ 换成谱范畴 $\mathrm{Sp}$。整数群阶 $|G|$ 在球谱 $\mathbb S$ 中不可逆，一般群同态（如 $BG\to\ast$）不再满足双伴随条件，同伦轨道与同伦不动点之间的缺口正是[开篇](/zh/notes/from-trace-to-thh/#circle-covers-and-tc)引入的 Tate 构造。但只要 $q\colon A\to B$ 是同伦纤维为有限集的**有限覆盖**（例如沿自由群同态 $F_2\to S_3$、$a\mapsto(123),b\mapsto(12)$ 在两圆楔和 $B=S^1\vee S^1$ 上拉回图 9 的那张三叶覆盖），稳定范畴中的有限积仍与有限直和一致，保持一切小余极限并与球谱张量积交换，因此 $q^*\colon\mathrm{Sp}[B]\to\mathrm{Sp}[A]$ 依然是 $\mathrm{Pr}^{\mathrm L}_{\mathrm{st}}$ 内部的左伴随，继续给出 $\mathbb T$-等变的谱自由环转移 $\operatorname{Tr}_{\mathrm{Sp}}(q^*)\colon\mathbb S[\mathcal L B]\to\mathbb S[\mathcal L A]$。

在这张三叶覆盖上比较 $B=S^1\vee S^1$ 的两条闭路：常值环 $e$ 与绕生成圆 $a$ 连走三圈的 $a^3$（单值置换为 $(123)^3=e$）。两条闭路在覆盖空间上都恰好有 $3$ 条闭合提升，诱导球谱局部系 $q_!\mathbb S$ 在 $\pi_0(\mathbb S)\cong\mathbb Z$ 上算出的普通迹都是同一个整数 $3$；一旦保留参数圆上的旋转，把源圆转过三分之一圈（子群 $C_3\subset\mathbb T$），常值环 $e$ 的三条提升逐条不动，而 $a^3$ 的三条闭合提升彼此轮换过一圈 $a$，拼成一条自由的 $C_3$-轨道——送进[开篇末尾](/zh/notes/from-trace-to-thh/#circle-covers-and-tc)的 Tate 构造 $(-)^{tC_3}$ 后，自由轨道整条归零，三个不动点则在 $3$-进整数环 $\pi_0(\mathbb S^{tC_3})\cong\mathbb Z_3$ 中留下 $3\neq 0$。从矩阵对角线上的求和起步，那条首尾相接的圆周先在伸展与配边里现身，在泛维数的自同构里定下旋转，又穿过高阶方块的环面封口与局部系的换底转移，最终凭圆周自身的对称把两个在普通线性代数里毫无二致的 $3$ 分了开来。

<nav class="trace-next" aria-label="合集">
  <a href="/zh/notes/from-universal-dimension-to-higher-traces/">上篇 · 从泛维数到高阶迹</a>
  <a href="/zh/notes/from-the-trace/">返回合集</a>
</nav>
