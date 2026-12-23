---
title: "Efimov K-理论导引"
slug: introduction-to-efimov-k-theory
date: 2026-12-16
lastmod: 2026-12-17
isCJKLanguage: true
math: true
draft: false
description: "对实直线上的层范畴直接取 K-理论会被 Eilenberg 骗局归零，退回紧对象又因 Neeman 定理只剩零对象。借助紧态射、可对偶范畴与 Calkin 范畴，连续 K-理论绕开两头归零，在实直线上算回 Ω𝕂(R)，并对凝聚数学中的核模范畴给出形式概形的连续 K-理论。"
tags:
  - K-理论
  - Efimov K-理论
  - 可对偶范畴
  - 核模
  - 稳定范畴
  - 层
categories:
  - 数学
ShowToc: true
TocOpen: false
comments: true
---

对环 $R$ 的导出模范畴 $\mathrm{Mod}_R$ 直接取高阶代数 $K$-理论，结果会瞬间塌成零：在允许可数直和的范畴里，$M\oplus M^{\oplus\mathbb N}\simeq M^{\oplus\mathbb N}$ 触发 **Eilenberg 骗局**（Eilenberg swindle），抹杀全部 $K$-群。经典的补救办法人尽皆知——退回{{< wiki "compact-object" "紧对象" >}}构成的完美复形范畴 $\mathrm{Perf}(R)=\mathrm{Mod}_R^\omega$，封掉无穷直和，从而定义 $\mathbb K(R)\coloneqq\mathbb K(\mathrm{Perf}(R))$（代数 $K$-理论在 $\mathrm{Cat}^{\mathrm{perf}}$ 上的构造与泛性质见[《代数 K-理论导引》](/zh/notes/introduction-to-algebraic-k-theory/)）。

现在把 $\mathrm{Mod}_R$ 换成最寻常不过的几何范畴：实直线 $\mathbb R$ 上取值于谱（或 $R$-模）的层范畴 $\operatorname{Shv}(\mathbb R;\mathrm{Sp})$（或 $\operatorname{Shv}(\mathbb R;\mathrm{Mod}_R)$）。顶层依旧有无穷直和，Eilenberg 骗局照样给出零；想退回底层紧对象时，Neeman 的定理却告诉我们，实直线上的非零紧层一个也没有——$\operatorname{Shv}(\mathbb R;\mathrm{Sp})^\omega=0$。顶层归零，底层是空，实直线上的层范畴究竟还有没有非平凡的 $K$-理论？

下文凡称“范畴”除特别说明外均指 $\infty$-范畴；所有极限、余极限、张量积、拉回与直像均取导出版本，以 $\mathsf{An}$ 记生象（anima）范畴、$\mathbb S$ 记球谱、$\Omega$ 记环路（降一阶）函子、$\Map$ 记映射生象（映射空间）、$\Hom$ 记映射谱。

## 两头归零的实直线 {#two-zeroes-on-the-real-line}

先看顶层的归零机制。设 $\mathcal D$ 是容许全部可数直和的小稳定范畴（若原本是如 $\mathrm{Mod}_R$ 这样的大范畴，扩大一次 Grothendieck 宇宙即可纳入同一论证），$E\colon\mathrm{Cat}^{\mathrm{perf}}\to\mathcal T$ 是取值于稳定范畴 $\mathcal T$ 的任意加性不变量（此处只需它保持有限积，特别地把零范畴送到零）。构造正合自函子 $T(X)=\bigoplus_{n=0}^\infty X$，由下标平移立得自然等价
\[
    \mathrm{id}_{\mathcal D}\oplus T\simeq T.
\]
由于 $E(\mathcal D\times\mathcal D)\simeq E(\mathcal D)\oplus E(\mathcal D)$，直和函子 $\oplus\colon\mathcal D\times\mathcal D\to\mathcal D$ 在 $E$ 上诱导加法，于是 $\pi_0\operatorname{End}_{\mathcal T}(E(\mathcal D))$ 中有 $\mathrm{id}+E(T)=E(T)$。因为 $\mathcal T$ 稳定，$\pi_0\operatorname{End}_{\mathcal T}(E(\mathcal D))$ 对加法构成 Abel 群，消去 $E(T)$ 即得 $\mathrm{id}=0$，故 $E(\mathcal D)\simeq 0$。下文第三节会把这条归零定理反过来当成构造工具。

再看底层为何找不到紧对象。对开集 $U\subset\mathbb R$，记 $j_U\colon U\hookrightarrow\mathbb R$ 为包含映射，$j_{U!}\mathbb S$ 为 $U$ 上常值球谱层 $\underline{\mathbb S}_U$ 的零延拓；由伴随 $j_{U!}\dashv j_U^\ast$ 可见，对任意层 $\mathcal F\in\operatorname{Shv}(\mathbb R;\mathrm{Sp})$ 都有
\[
    \Hom_{\operatorname{Shv}(\mathbb R;\mathrm{Sp})}(j_{U!}\mathbb S,\mathcal F)
      \simeq\Gamma(U,\mathcal F).
\]
在 $\mathrm{Mod}_R$ 里，表出遗忘函子的 $R$ 是最典型的紧生成元；可在 $\operatorname{Shv}(\mathbb R;\mathrm{Sp})$ 里，哪怕取最简单的开区间 $U=(0,1)$，表出截面的 $j_{U!}\mathbb S$ 也不是紧对象。取递增开区间 $U_n=(1/n,\,1-1/n)$（$n\ge 3$）逼近 $U$，对任意层 $\mathcal F$ 按层条件有
\[
    \Hom\!\left(\operatorname*{colim}_{n\ge 3}j_{U_n!}\mathbb S,\,\mathcal F\right)
      \simeq\lim_{n\ge 3}\Gamma(U_n,\mathcal F)
      \xleftarrow{\;\sim\;}\Gamma(U,\mathcal F)
      \simeq\Hom(j_{U!}\mathbb S,\mathcal F),
\]
由 Yoneda 引理立得 $\operatorname*{colim}_{n\ge 3}j_{U_n!}\mathbb S\xrightarrow{\sim}j_{U!}\mathbb S$。如果 $j_{U!}\mathbb S$ 紧，恒等态射 $\mathrm{id}_{j_{U!}\mathbb S}$ 就必须经由某个有限阶 $j_{U_n!}\mathbb S$ 分解；但在空出的边界带 $(0,1/n)$ 中任取一点 $x$（例如 $x=1/(2n)$，记闭点包含 $i_x\colon\{x\}\hookrightarrow\mathbb R$），对该分解取茎 $i_x^\ast$ 会迫使 $\mathrm{id}_{\mathbb S}$ 经由零对象分解：$\mathbb S\to 0\to\mathbb S$，矛盾。

支集只有一个点，层就紧了吗？在实直线上，记 $\delta=i_{0\ast}\mathbb S$ 为原点处的摩天楼层，$F_n$ 为闭区间 $[-1/n,1/n]$ 上的常值球谱层沿包含映射的直像。沿限制映射有 $\operatorname*{colim}_n F_n\simeq\delta$。如果 $\delta$ 紧，$\mathrm{id}_\delta$ 就得经由某个 $F_n$ 分解。

{{< breakable-proof "point" >}}

实直线上的原点并不孤立。在原点附近取一个足够小的开区间，再限制到避开原点的开子区间，$\delta$ 的截面就都变成了零，$F_n$ 的常值截面却保持不变。层态射与限制相容，所以任何 $\delta\to F_n$ 在原点的茎上都是零，$\mathrm{id}_\delta$ 也就无法经由 $F_n$ 分解。Neeman 的定理把不紧的结论推广到实直线上的所有非零层。

{{< proposition id="prop-neeman" title="实直线上没有非零紧层" >}}
在 $\operatorname{Shv}(\mathbb R;\mathsf D(\mathbb Z))$ 与 $\operatorname{Shv}(\mathbb R;\mathrm{Sp})$ 中，唯一的紧对象都是零层：
\[
    \operatorname{Shv}(\mathbb R;\mathsf D(\mathbb Z))^\omega=0,
    \qquad
    \operatorname{Shv}(\mathbb R;\mathrm{Sp})^\omega=0.
\]
更一般地，Neeman 证明第一条归零对任意维数 $\ge 1$ 的非紧连通流形皆成立 {{< cite Nee01 "Theorem 0.1" >}}（同一约化立即给出谱层版本）。
{{< /proposition >}}

{{< proof title="从 Abel 群层到谱层" >}}
实直线覆盖维数为 $1$，导出层范畴自动超完备（{{< cite HTT "Cor. 7.2.1.12, Thm. 7.2.3.6" >}}），故 $\operatorname{Shv}(\mathbb R;\mathsf D(\mathbb Z))$ 等价于普通 Abel 群层的无界导出范畴，前半句即 {{< cite Nee01 "Theorem 0.1" >}}。

设 $\mathcal F\in\operatorname{Shv}(\mathbb R;\mathrm{Sp})^\omega$。对任意点 $x\in\mathbb R$，闭点包含的直像 $i_{x\ast}$ 保持全部余极限，故其左伴随求茎函子 $i_x^\ast$ 保持紧对象，从而每根茎 $\mathcal F_x\in\mathrm{Sp}^\omega$ 都是有限谱（特别地有下界）。同样地，沿 $\mathbb S\to H\mathbb Z$ 作基变换 $-\otimes_{\mathbb S}H\mathbb Z\colon\operatorname{Shv}(\mathbb R;\mathrm{Sp})\to\operatorname{Shv}(\mathbb R;\mathsf D(\mathbb Z))$ 的右伴随遗忘函子保持余极限，故它也保持紧对象；由前半句知 $\mathcal F\otimes_{\mathbb S}H\mathbb Z\simeq 0$。于是每根有限茎均满足 $\mathcal F_x\otimes_{\mathbb S}H\mathbb Z\simeq 0$，由 Hurewicz 定理推出 $\mathcal F_x\simeq 0$；再由超完备性（茎族共同保守）即得 $\mathcal F\simeq 0$。
{{< /proof >}}

即使把实直线换成紧圆周 $S^1$，常值球谱层 $\underline{\mathbb S}_{S^1}$ 虽然恢复为紧对象，但紧对象全部是局部常值层；而局部常值层对任意余极限封闭，紧对象的余极限永远触及不到点 $x$ 处的摩天楼层 $i_{x\ast}\mathbb S$，$\operatorname{Shv}(S^1;\mathrm{Sp})$ 照样不是紧生成的。问题出在我们只盯着单个对象是否紧，忽略了对象之间的箭头。

## 紧态射与可对偶范畴 {#compact-morphisms-and-dualisable-categories}

回头重看刚才的开区间 $U=(0,1)$。$j_{U!}\mathbb S$ 之所以不紧，是因为开区间 $U$ 自身不紧，截面函子 $\Gamma(U,-)$ 不与滤过余极限交换。现在稍微往里缩一圈，取子开区间 $V=(1/4,3/4)$，使它的闭包 $K=\overline V=[1/4,3/4]$ 是**紧闭集**且严格落在 $U$ 内部——记作 **$V$ 紧包含于 $U$**（$V\Subset U$）。

虽然两端对象 $j_{V!}\mathbb S$ 与 $j_{U!}\mathbb S$ 都不紧，考察它们之间的包含箭头 $j_{V!}\mathbb S\to j_{U!}\mathbb S$：对任意层 $\mathcal F$，限制映射 $\Gamma(U,\mathcal F)\to\Gamma(V,\mathcal F)$ 自然地经由紧闭集 $K$ 分解为
\[
    \Gamma(U,\mathcal F)\longrightarrow\Gamma(K,i_K^\ast\mathcal F)\longrightarrow\Gamma(V,\mathcal F).
\]
因为 $K$ 是紧 Hausdorff 空间，$\Gamma(K,-)$ 保持滤过余极限（见 {{< cite HTT "Cor. 7.3.4.12" >}}）。左伴随 $i_K^\ast$ 与从 $\Hom$ 转向 $\Map$ 的 $\Omega^\infty$ 也保持滤过余极限。因此对**任意滤过余极限**，$U$ 上的截面一旦限制到 $K$，就能在某个阶段取到，再限制到 $V$ 即可。用前面的开覆盖试一试。$U_4$ 与 $K$ 的端点重合，为什么还得再往前走一步？

{{< efimov-figure "waybelow" >}}

不仅如此，随着 $V\Subset U$ 遍历全部紧包含于 $U$ 的开子集，所有这类箭头恰好把 $j_{U!}\mathbb S$ 拼回自身：$j_{U!}\mathbb S\simeq\operatorname*{colim}_{V\Subset U}j_{V!}\mathbb S$。紧性并没有在实直线上消失，只是从**对象**转移到了**态射**之上。

{{< definition id="def-compactly-assembled" title="紧态射与紧组装范畴" >}}
设 $\mathcal C$ 是可表现稳定范畴，记 $y\colon\mathcal C\hookrightarrow\operatorname{Ind}(\mathcal C)$ 为 Yoneda 嵌入（在扩大后的宇宙中添入所有小滤过余极限），其左伴随为取余极限函子 $\operatorname{colim}\colon\operatorname{Ind}(\mathcal C)\to\mathcal C$。

- 态射 $f\colon X\to Y$ 称为**紧态射**（compact morphism），是指在 $\Fun(\operatorname{Ind}(\mathcal C),\mathsf{An})$ 中，预复合诱导的 $f^\ast$ 存在经由典范拼装映射的分解
\[
    \Map_{\mathcal C}(Y,\operatorname{colim}(-))
      \xrightarrow{\;\exists\;}
    \Map_{\operatorname{Ind}(\mathcal C)}(y(X),-)
      \longrightarrow
    \Map_{\mathcal C}(X,\operatorname{colim}(-))
\]
（这一分解只需存在，不必唯一）。特别地 $X$ 是紧对象当且仅当 $\mathrm{id}_X$ 是紧态射。
- 若 $\operatorname{colim}\colon\operatorname{Ind}(\mathcal C)\to\mathcal C$ 进一步存在**左伴随** $\hat y\colon\mathcal C\to\operatorname{Ind}(\mathcal C)$，就称 $\mathcal C$ 是<strong>{{< wiki "compactly-assembled-category" "紧组装的" >}}</strong>（compactly assembled）{{< cite SAG "§21.1.2" >}}。
{{< /definition >}}

直观地看，左伴随 $\hat y$ 把每个对象 $Y$ 送到它在 $\operatorname{Ind}(\mathcal C)$ 中的“形式紧逼近”——在实直线上，$\hat y(j_{U!}\mathbb S)$ 正是形式滤过余极限 $\text{“}\operatorname*{colim}_{V\Subset U}\text{”}y(j_{V!}\mathbb S)$。把伴随 $\hat y\dashv\operatorname{colim}$ 的余单位求值于 $y(Y)$ 得到比较映射 $c_Y\colon\hat y(Y)\to y(Y)$：态射 $f\colon X\to Y$ 是紧态射等价于 $y(f)$ 经由 $c_Y$ 分解，而对象 $Y$ 紧恰好意味着 $c_Y$ 是等价。

在可表现稳定范畴与保持余极限函子构成的对称幺半范畴 $(\mathrm{Pr}^{\mathrm L}_{\mathrm{st}},\otimes)$ 中（配备 Lurie 张量积，幺半结构的语言可对照[《高阶代数的基本概念》](/zh/notes/basic-concepts-on-higher-algebra/#-monoidal-category-and--algebra)），紧组装性恰好就是经典的范畴可对偶性。

{{< proposition id="prop-dualisable" title="可对偶范畴的等价刻画" >}}
对可表现稳定范畴 $\mathcal C\in\mathrm{Pr}^{\mathrm L}_{\mathrm{st}}$，以下四个条件等价 {{< cite SAG "§21.1.2, §D.7.3" >}} {{< cite Efi24 >}} {{< cite Ram24 "§1.3" >}}：

1. $\mathcal C$ 在对称幺半范畴 $(\mathrm{Pr}^{\mathrm L}_{\mathrm{st}},\otimes)$ 中是<strong>{{< wiki "dualizable-category" "可对偶范畴" >}}</strong>（dualisable category）；
2. $\mathcal C$ 是紧组装的（即 $\operatorname{colim}\colon\operatorname{Ind}(\mathcal C)\to\mathcal C$ 存在左伴随 $\hat y$）；
3. $\mathcal C$ 在 $\mathrm{Pr}^{\mathrm L}_{\mathrm{st}}$ 中是某个紧生成稳定范畴的回缩；
4. 对任意不可数正则基数 $\kappa\ge\omega_1$（特别是 $\kappa=\omega_1$），$\mathcal C$ 是 $\kappa$-紧生成的，且余极限函子 $p_\kappa\colon\operatorname{Ind}(\mathcal C^\kappa)\to\mathcal C$ 存在全忠实左伴随 $\hat y_\kappa$。
{{< /proposition >}}

后文的 Calkin 构造直接用到第（4）条：任何可对偶范畴自动是 $\omega_1$-紧生成的，因为沿紧态射构成的任意可数链的余极限都是 $\omega_1$-紧对象，从而 $\hat y$ 总能落进 $\operatorname{Ind}(\mathcal C^{\omega_1})$。

要把可对偶范畴组织成可以谈论 $K$-理论的范畴，还须选定正确的态射。称 $\mathrm{Pr}^{\mathrm L}_{\mathrm{st}}$ 中的函子 $F\colon\mathcal C\to\mathcal D$ 为**强连续函子**（strongly continuous functor，又称内部左伴随），是指它的右伴随 $F^R$ 也保持全部余极限——注意这里的“连续”沿用 Efimov 与域论传统，指保持紧态射而非保持极限。记可对偶范畴与强连续函子构成的范畴为 $\mathrm{Cat}_{\mathrm{st}}^{\mathrm{dual}}$。对小幂等完备稳定范畴 $\mathcal A,\mathcal B\in\mathrm{Cat}^{\mathrm{perf}}$，函子 $\operatorname{Ind}(\mathcal A)\to\operatorname{Ind}(\mathcal B)$ 强连续当且仅当它把紧对象送到紧对象（即来自正合函子 $\mathcal A\to\mathcal B$），于是
\[
    \operatorname{Ind}\colon\mathrm{Cat}^{\mathrm{perf}}\hookrightarrow\mathrm{Cat}_{\mathrm{st}}^{\mathrm{dual}}
\]
是全忠实嵌入，本质像恰好是全体紧生成稳定范畴。

检验一下实直线上的两个基本函子。对局部紧 Hausdorff 空间 $X$ 中的开集 $j\colon U\hookrightarrow X$ 与闭补集 $i\colon Z\hookrightarrow X$，我们有熟知的伴随链 $j_!\dashv j^\ast\dashv j_\ast$ 与 $i^\ast\dashv i_\ast\dashv i^!$。零延拓 $j_!$ 的右伴随 $j^\ast$ 是左伴随故保持全部余极限；闭集限制 $i^\ast$ 的右伴随是真映射直像 $i_\ast=i_!$，同样保持全部余极限。因此 $j_!$ 与 $i^\ast$ **都是强连续函子**；相反，闭浸入直像 $i_\ast$ 一般**不是**强连续的（见下方折叠栏）。

<details class="ef-aside" id="aside-duality">
<summary>对偶范畴、平坦性与闭直像为何不强连续</summary>

可对偶范畴 $\mathcal C$ 的对偶由 $\mathcal C^\vee\simeq\Fun^{\mathrm L}(\mathcal C,\mathrm{Sp})$ 给出：对紧生成范畴有 $\operatorname{Ind}(\mathcal A)^\vee\simeq\operatorname{Ind}(\mathcal A^{\mathrm{op}})$，而对局部紧 Hausdorff 空间 $X$，协变 Verdier 对偶表明非超完备层范畴 $\operatorname{Shv}(X;\mathrm{Sp})$ 自对偶 {{< cite HA "§5.5.5" >}} {{< cite SAG "§21.1.7" >}}。Efimov 还证明，可表现稳定范畴 $\mathcal C$ 可对偶当且仅当它在 $\mathrm{Pr}^{\mathrm L}_{\mathrm{st}}$ 中“平坦”——即 $\mathcal C\otimes-$ 保持全忠实函子 {{< cite Efi24 >}} {{< cite Ram24 >}}。

至于闭点包含 $i\colon\{0\}\hookrightarrow\mathbb R$，直像 $i_\ast$ 的右伴随 $i^!$ 并不保持余极限。取 $\mathcal F=\bigoplus_{n\ge 1}i_{1/n,\ast}\mathbb S=\operatorname*{colim}_N\bigoplus_{n=1}^N i_{1/n,\ast}\mathbb S$：每个有限和在 $0$ 附近为零故 $\operatorname*{colim}_N i^!(\bigoplus_{n=1}^N i_{1/n,\ast}\mathbb S)\simeq 0$；但 $\mathcal F$ 支集落在紧集 $\{0\}\cup\{1/n\mid n\ge 1\}$ 内，因而 $\Gamma(\mathbb R,\mathcal F)\simeq\bigoplus_{n\ge 1}\mathbb S$，而在 $\mathbb R\setminus\{0\}$ 上 $\{1/n\mid n\ge 1\}$ 闭离散，所以 $\Gamma(\mathbb R\setminus\{0\},\mathcal F)\simeq\prod_{n\ge 1}\mathbb S$，从而 $i^!\mathcal F\simeq\operatorname{fib}(\bigoplus\mathbb S\to\prod\mathbb S)\not\simeq 0$。这同时表明 $i_\ast\mathbb S$ 不是紧对象。

</details>

## Calkin 范畴与连续 $K$-理论 {#calkin-and-continuous-k-theory}

在小幂等完备稳定范畴 $\mathrm{Cat}^{\mathrm{perf}}$ 上，一条 **Verdier 序列**（短正合列）$\mathcal A\hookrightarrow\mathcal B\twoheadrightarrow\mathcal B/\mathcal A$（后项取幂等完备商）给出稳定范畴的局部化。取值于稳定范畴 $\mathcal E$ 的函子 $E\colon\mathrm{Cat}^{\mathrm{perf}}\to\mathcal E$ 若把零范畴送到零并把每条 Verdier 序列送到 $\mathcal E$ 中的纤维列，就称为<strong>{{< wiki "localizing-invariant" "局部化不变量" >}}</strong>（localising invariant）{{< cite BGT13 >}}；若它进一步保持滤过余极限，就称为 **finitary 局部化不变量**。非连合（Bass–Thomason–Trobaugh）代数 $K$-理论 $\mathbb K$ 与拓扑 Hochschild 同调 $\mathrm{THH}$ 都是 finitary 局部化不变量；而连合 $K$-理论仅具加性而不满足一般 Verdier 序列的局部化（漏掉负次 $K$-群），$\mathrm{TC}$ 则是局部化不变量但非 finitary。

在 $\mathrm{Cat}_{\mathrm{st}}^{\mathrm{dual}}$ 中同样有 Verdier 序列：由强连续函子组成的序列 $\mathcal C'\xrightarrow{i}\mathcal C\xrightarrow{q}\mathcal C''$，其中 $i$ 全忠实且 $q$ 是局部化（商掉 $i(\mathcal C')$）。如何把小范畴上的局部化不变量 $E$ 唯一延拓到整个 $\mathrm{Cat}_{\mathrm{st}}^{\mathrm{dual}}$？

先在紧生成范畴 $\mathcal C=\operatorname{Ind}(\mathcal A)$ 上热身，取基数 $\kappa=\omega_1$。考察小稳定范畴的 Verdier 序列
\[
    \mathcal A=\mathcal C^\omega\longrightarrow\mathcal C^{\omega_1}
      \longrightarrow\operatorname{Calk}(\mathcal A)\coloneqq\mathcal C^{\omega_1}/\mathcal A.
\]
中间项 $\mathcal C^{\omega_1}$ 容许可数直和，第一节的 Eilenberg 骗局立刻把 $E(\mathcal C^{\omega_1})$ 杀成零！于是局部化纤维列把 $E(\mathcal A)$ 移位到右端商范畴（经典泛函分析中“有界算子模去紧算子”的范畴翻版）：
\[
    E(\mathcal A)\xrightarrow{\;\sim\;}\Omega\,E\!\left(\mathcal C^{\omega_1}/\mathcal A\right).
\]
对 $E=\mathbb K$，这正是[《代数 K-理论导引》](/zh/notes/introduction-to-algebraic-k-theory/#nonconnective-k-theory)中的经典 Bass–Schlichting 去环路公式（同时也解释了为何必须用非连合 $\mathbb K$：右侧 $\Omega$ 会把商范畴的 $K_0$ 向下移入 $K_{-1}(\mathcal A)$）。

现在把 $\mathcal C$ 换成**任意**可对偶范畴——哪怕 $\mathcal C^\omega=0$ 如 $\operatorname{Shv}(\mathbb R;\mathrm{Sp})$。此时绝不能再写 $\mathcal C^{\omega_1}/\mathcal C^\omega$（它仍是 $\mathcal C^{\omega_1}$，照样被骗局归零）。改由 {{< thmref "prop-dualisable" >}}（4）出发，固定任意不可数正则基数 $\kappa\ge\omega_1$（取 $\kappa=\omega_1$ 即可），考虑伴随三元组
\[
    \hat y_\kappa\dashv p_\kappa\dashv i_R\colon
    \mathcal C\rightleftarrows\operatorname{Ind}(\mathcal C^\kappa).
\]
其中 $i_R$ 是限制 Yoneda 嵌入 $\mathcal C\simeq\operatorname{Ind}_\kappa(\mathcal C^\kappa)\hookrightarrow\operatorname{Ind}(\mathcal C^\kappa)$，它自然全忠实（$p_\kappa i_R\simeq\mathrm{id}_{\mathcal C}$）；由 $\Map_{\mathcal C}(p_\kappa\hat y_\kappa X,Z)\simeq\Map(\hat y_\kappa X,i_R Z)\simeq\Map_{\mathcal C}(X,p_\kappa i_R Z)$ 与 Yoneda 引理立得 $\mathrm{id}_{\mathcal C}\xrightarrow{\sim}p_\kappa\hat y_\kappa$，即 $\hat y_\kappa$ 自动全忠实。定义**连续 {{< wiki "calkin-category" "Calkin 范畴" >}}**为 $p_\kappa$ 的核：
\[
    \operatorname{Calk}_\kappa^{\mathrm{cont}}(\mathcal C)
      \coloneqq\ker\!\left(p_\kappa\colon\operatorname{Ind}(\mathcal C^\kappa)\longrightarrow\mathcal C\right).
\]
对任意 $G\in\operatorname{Ind}(\mathcal C^\kappa)$，余纤维 $q(G)=\cofib(\hat y_\kappa p_\kappa G\to G)$ 落在 $\ker(p_\kappa)$ 中，给出包含函子 $j\colon\operatorname{Calk}_\kappa^{\mathrm{cont}}(\mathcal C)\hookrightarrow\operatorname{Ind}(\mathcal C^\kappa)$ 的左伴随 $q$，并拼成 $\mathrm{Cat}_{\mathrm{st}}^{\mathrm{dual}}$ 中的 Verdier 序列：
\[
    \mathcal C\xrightarrow{\;\hat y_\kappa\;}
    \operatorname{Ind}(\mathcal C^\kappa)\xrightarrow{\;q\;}
    \operatorname{Calk}_\kappa^{\mathrm{cont}}(\mathcal C).
\]
关于这条序列，只需两行验证：
1. **两条箭头皆强连续**：$\hat y_\kappa^R=p_\kappa$ 保持全部余极限；$p_\kappa$ 保持全部余极限又使其核对全部余极限封闭，故 $q^R=j$ 也保持全部余极限。
2. **右端自动紧生成**：$q^R=j$ 保持余极限意味着 $q$ 把 $\operatorname{Ind}(\mathcal C^\kappa)$ 的紧生成元 $\mathcal C^\kappa$ 映成紧对象，而 $q$ 本质满射且保持余极限，故 $q(\mathcal C^\kappa)$ 紧生成 $\operatorname{Calk}_\kappa^{\mathrm{cont}}(\mathcal C)$。

即便 $\mathcal C$ 自身一个非零紧对象都没有，一旦嵌入 $\operatorname{Ind}(\mathcal C^\kappa)$ 再商掉 $\hat y_\kappa(\mathcal C)$，得到的 Calkin 范畴却是**紧生成的**（商掉 $\hat y_\kappa(\mathcal C)$ 打破了 $\operatorname{Calk}_\kappa^{\mathrm{cont}}(\mathcal C)^\omega$ 上的可数直和——例如在 $\mathcal C=\operatorname{Ind}(\mathcal A)$ 时每个非零 $A\in\mathcal A$ 在商中归零而 $A^{\oplus\mathbb N}$ 得以幸存——从而逃出 Eilenberg 骗局）。对上述 Verdier 序列施用任何延拓自 $E$ 的局部化不变量，中间项由 $\mathcal C^\kappa$ 上的 Eilenberg 骗局归零，结果便唯一地被钉死。

{{< theorem id="thm-efimov-extension" title="Efimov 的连续延拓定理" >}}
对任意稳定范畴 $\mathcal E$，沿全忠实嵌入 $\operatorname{Ind}\colon\mathrm{Cat}^{\mathrm{perf}}\hookrightarrow\mathrm{Cat}_{\mathrm{st}}^{\mathrm{dual}}$ 作限制诱导范畴等价
\[
    \Fun_{\mathrm{loc}}\!\left(\mathrm{Cat}_{\mathrm{st}}^{\mathrm{dual}},\mathcal E\right)
      \xrightarrow{\;\sim\;}
    \Fun_{\mathrm{loc}}\!\left(\mathrm{Cat}^{\mathrm{perf}},\mathcal E\right).
\]
对任意局部化不变量 $E$，其唯一延拓 $E^{\mathrm{cont}}$ 对每个可对偶范畴 $\mathcal C$ 与任意不可数正则基数 $\kappa\ge\omega_1$（特别是 $\kappa=\omega_1$）由
\[
    E^{\mathrm{cont}}(\mathcal C)\;\simeq\;\Omega\,E\!\left(\operatorname{Calk}_\kappa^{\mathrm{cont}}(\mathcal C)^\omega\right)
\]
给出。当 $\mathcal E$ 容许滤过余极限时，$E^{\mathrm{cont}}$ 保持 $\mathrm{Cat}_{\mathrm{st}}^{\mathrm{dual}}$ 中的滤过余极限当且仅当 $E$ 是 finitary 的 {{< cite Efi24 >}} {{< cite Hoy18 >}}。
{{< /theorem >}}

取 $E=\mathbb K$ 所得到的 $\mathbb K^{\mathrm{cont}}$ 即为<strong>{{< wiki "continuous-k-theory" "连续 $K$-理论" >}}</strong>（又称 **Efimov $K$-理论**）。注意术语上的区分：记号里的“连续”指不变量由小范畴延拓到了可对偶范畴，对 $\mathrm{TC}$ 这类非 finitary 不变量同样成立，本身并不自动等价于保持滤过余极限。

<details class="ef-aside" id="aside-kappa">
<summary>为何不依赖基数 $\kappa$，以及局部化性质的来源</summary>

设 $\omega_1\le\kappa\lt\lambda$。把 $\kappa$ 与 $\lambda$ 对应的两条 Calkin 序列排成交换图：左列是 $\mathrm{id}_{\mathcal C}$（因 $\hat y_\kappa,\hat y_\lambda$ 均由 $\hat y$ 分解而来），中列是全忠实嵌入 $\operatorname{Ind}(\mathcal C^\kappa)\hookrightarrow\operatorname{Ind}(\mathcal C^\lambda)$。由于左列为恒等函子，右半方块中紧生成范畴的中列与右列具有等价的竖向 Verdier 商；取紧对象后在 $\mathrm{Cat}^{\mathrm{perf}}$ 中得到共用商 $\mathcal C^\lambda/\mathcal C^\kappa$ 的两条 Verdier 序列：$\mathcal C^\kappa\hookrightarrow\mathcal C^\lambda\twoheadrightarrow\mathcal C^\lambda/\mathcal C^\kappa$ 与 $\operatorname{Calk}_\kappa^{\mathrm{cont}}(\mathcal C)^\omega\hookrightarrow\operatorname{Calk}_\lambda^{\mathrm{cont}}(\mathcal C)^\omega\twoheadrightarrow\mathcal C^\lambda/\mathcal C^\kappa$。对前者施用 $E$ 时，$\mathcal C^\kappa$ 与 $\mathcal C^\lambda$ 皆因可数直和被 Eilenberg 骗局归零，迫使 $E(\mathcal C^\lambda/\mathcal C^\kappa)\simeq 0$；代回后者立得等价 $E(\operatorname{Calk}_\kappa^{\mathrm{cont}}(\mathcal C)^\omega)\xrightarrow{\sim}E(\operatorname{Calk}_\lambda^{\mathrm{cont}}(\mathcal C)^\omega)$。

完整证明 $E^{\mathrm{cont}}$ 保持 $\mathrm{Cat}_{\mathrm{st}}^{\mathrm{dual}}$ 中的一般 Verdier 序列，需要借助 Neeman 的 $\kappa$-局部化定理（强连续 Verdier 序列在 $\kappa$-紧对象上仍诱导 Verdier 序列）与 $3\times 3$ 引理，说明函子 $\mathcal C\mapsto\operatorname{Calk}_\kappa^{\mathrm{cont}}(\mathcal C)^\omega$ 本身保持 Verdier 序列；详见 {{< cite Efi24 >}} 与 {{< cite Hoy18 >}}。

</details>

## 实直线上的连续 $K$-理论 {#continuous-k-theory-of-the-real-line}

现在带着 $\mathbb K^{\mathrm{cont}}$ 回到开篇的实直线。一般地对任意局部紧 Hausdorff 空间 $X$，非超完备层范畴 $\operatorname{Shv}(X;\mathrm{Sp})$ 仍是紧组装的因而可对偶（{{< cite SAG "§21.1.7" >}}）；对任意可对偶范畴 $\mathcal C$，它满足张量分解 $\operatorname{Shv}(X;\mathcal C)\simeq\operatorname{Shv}(X;\mathrm{Sp})\otimes\mathcal C$（{{< cite HA "Prop. 4.8.1.17" >}}）并保持可对偶（在 $\mathbb R^d$、$S^d$ 或 $[0,1]$ 等有限覆盖维数空间上，底层 $\infty$-topos 自动超完备，故对 $\mathrm{Sp}$ 系数即超完备谱层，对 $\mathrm{Mod}_R$ 系数与经典无界导出层范畴一致）。结合第二节末尾对 $j_!$ 与 $i^\ast$ 强连续性的检验，任意开闭分解 $U\xhookrightarrow{j}X\xhookleftarrow{i}Z$ 都诱导 $\mathrm{Cat}_{\mathrm{st}}^{\mathrm{dual}}$ 中的 Verdier 序列
\[
    \operatorname{Shv}(U;\mathcal C)\xrightarrow{\;j_!\;}
    \operatorname{Shv}(X;\mathcal C)\xrightarrow{\;i^\ast\;}
    \operatorname{Shv}(Z;\mathcal C),
\]
这与[《作为层化的层上同调》](/zh/notes/sheaf-cohomology-as-sheafification/#the-thesis-cohomology--sheafification--global-sections)中导出截面满足 Mayer–Vietoris 拉回方块一脉相承。施用 $E^{\mathrm{cont}}$ 后，开集上协变、闭集上逆变的纤维列正好与**紧支集截面** $\Gamma_c$ 的切除公理完全吻合。

{{< theorem id="thm-real-line" title="局部紧空间与实直线上的连续 K-理论" >}}
设 $X$ 是局部紧 Hausdorff 空间，$\mathcal C\in\mathrm{Cat}_{\mathrm{st}}^{\mathrm{dual}}$，$E\colon\mathrm{Cat}^{\mathrm{perf}}\to\mathcal E$ 是取值于可表现稳定范畴的 **finitary** 局部化不变量（特别地取 $E=\mathbb K$）。则有自然等价
\[
    E^{\mathrm{cont}}\!\left(\operatorname{Shv}(X;\mathcal C)\right)
      \;\simeq\;\Gamma_c\!\left(X;\,\underline{E^{\mathrm{cont}}(\mathcal C)}_X\right).
\]
特别地对任意 $d\ge 1$ 与任意可对偶范畴 $\mathcal C$，有 $E^{\mathrm{cont}}(\operatorname{Shv}([0,\infty);\mathcal C))\simeq 0$ 以及
\[
    E^{\mathrm{cont}}\!\left(\operatorname{Shv}(\mathbb R^d;\mathcal C)\right)
      \;\simeq\;\Omega^d E^{\mathrm{cont}}(\mathcal C).
\]
见 {{< cite Efi24 >}} 与 {{< cite Hoy18 >}}。
{{< /theorem >}}

对任意紧生成靶范畴 $\mathcal E$（例如 $\mathcal E=\mathrm{Sp}$ 与 $E=\mathbb K$；可对偶靶由 {{< thmref "prop-dualisable" >}}（3）作为其回缩归结于此），在 $S^d$、$[0,1]$、$[0,\infty)$ 与 $\mathbb R^d$ 上可以直接推出这条公式；一般局部紧 Hausdorff 空间与任意可表现靶范畴 $\mathcal E$ 的证明不依赖茎保守性，详见 {{< cite Efi24 >}}。在紧空间 $K=S^d$ 或 $[0,1]$ 上，把每个紧子集 $K'\subset K$ 映到 $F(K')\coloneqq E^{\mathrm{cont}}(\operatorname{Shv}(K';\mathcal C))$：空集映到 $0$，开闭 Verdier 序列给出两个紧集之并的 Mayer–Vietoris 拉回方块；对向下滤过紧集族 $\{K_\alpha\}$，由 $\operatorname*{colim}_\alpha\operatorname{Shv}(K_\alpha;\mathcal C)\simeq\operatorname{Shv}(\bigcap_\alpha K_\alpha;\mathcal C)$ 与 $E$ 的 **finitary** 性质，有 $\operatorname*{colim}_\alpha F(K_\alpha)\simeq F(\bigcap_\alpha K_\alpha)$。按 Lurie 的 $\mathcal K$-层定理（{{< cite HTT "Thm. 7.3.4.9" >}}），$F$ 正对应 $K$ 上的一个 $\mathcal E$-值层 $\mathcal F$。

同时常值层函子 $\pi_K^\ast\colon\mathcal C\to\operatorname{Shv}(K;\mathcal C)$ 的右伴随 $\Gamma(K,-)$ 保持余极限，故 $\pi_K^\ast$ 强连续并给出映射 $E^{\mathrm{cont}}(\mathcal C)\to F(K)=\Gamma(K,\mathcal F)$；由伴随 $\underline{(-)}_K\dashv\Gamma(K,-)$ 即得层态射 $\underline{E^{\mathrm{cont}}(\mathcal C)}_K\to\mathcal F$，它在每点 $x\in K$ 处的茎为 $E^{\mathrm{cont}}(i_x^\ast\pi_K^\ast)\simeq\mathrm{id}$。因为 $S^d$ 与 $[0,1]$ 覆盖维数有限，$\operatorname{Shv}(K;\mathsf{An})$ 同伦维数有限且超完备（{{< cite HTT "Cor. 7.2.1.12, Thm. 7.2.3.6" >}}），再借助 $\mathcal E$ 的紧生成性（逐紧对象检验归结回 $\mathsf{An}$），逐茎等价立即给出整体等价 $E^{\mathrm{cont}}(\operatorname{Shv}(K;\mathcal C))\simeq\Gamma(K;\underline{E^{\mathrm{cont}}(\mathcal C)}_K)$。由于 $S^d$ 与 $[0,1]$ 都是有限 CW 复形，$\Gamma(K;\underline{M}_K)\simeq M^K$，沿单点紧化 $\mathbb R^d\hookrightarrow S^d\hookleftarrow\{\infty\}$ 与 $[0,1)\hookrightarrow[0,1]\hookleftarrow\{1\}$ 各取一次开闭纤维列，便分别得到 $\Omega^d E^{\mathrm{cont}}(\mathcal C)$ 与 $[0,\infty)\cong[0,1)$ 上的归零。

在 $d=1$ 时，我们还能从半直线 $X=[0,\infty)$ 上的归零直接看出这一次移位。把 $X$ 分成开射线 $U=(0,\infty)\cong\mathbb R$ 和原点。下图最后一行对层范畴施用 $E^{\mathrm{cont}}$，其中 $M=E^{\mathrm{cont}}(\mathcal C)$。中项为零，左项就是 $0\to M$ 的纤维 $\Omega M$。

{{< efimov-figure "excision" >}}

这里 finitary 假设不可或缺：取非 finitary 局部化不变量 $E=\prod_{m\in\mathbb N}\mathbb K$（其连续延拓仍是 $\prod_m\mathbb K^{\mathrm{cont}}$），在离散空间 $X=\mathbb N$ 上左端是 $\prod_m\bigoplus_k\mathbb K^{\mathrm{cont}}(\mathcal C)$，右端紧支集截面是 $\bigoplus_k\prod_m\mathbb K^{\mathrm{cont}}(\mathcal C)$，只要 $\mathbb K^{\mathrm{cont}}(\mathcal C)\not\simeq 0$（例如 $\mathcal C=\mathrm{Sp}$），典范比较态射 $\bigoplus_k\prod_m\mathbb K^{\mathrm{cont}}(\mathcal C)\to\prod_m\bigoplus_k\mathbb K^{\mathrm{cont}}(\mathcal C)$ 就因漏掉对角项而不是等价。

回到开篇的悖论，把 $\mathcal C=\mathrm{Mod}_R$ 代入 $d=1$，连续 $K$-理论给出
\[
    \mathbb K^{\mathrm{cont}}\!\left(\operatorname{Shv}(\mathbb R;\mathrm{Mod}_R)\right)
      \;\simeq\;\Omega\,\mathbb K(R),
    \qquad
    \pi_n\,\mathbb K^{\mathrm{cont}}\!\left(\operatorname{Shv}(\mathbb R;\mathrm{Mod}_R)\right)
      \cong K_{n+1}(R).
\]
哪怕 $R$ 是最简单的环，这个没有一个非零紧对象的层范畴也完整保留了 $R$ 的全部代数 $K$-理论，只是向下移了一阶：对域 $k$，它的 $\pi_0$ 是 $K_1(k)=k^\times$、$\pi_{-1}$ 是 $K_0(k)=\mathbb Z$（这本身也印证了为何连续 $K$-理论离不开负次 $K$-群）；对整数环 $\mathbb Z$，它的 $\pi_0$ 是 $K_1(\mathbb Z)=\{\pm 1\}$。与[《稳定 Dold–Kan 对应与下降》](/zh/notes/stable-doldkan-and-descent/#introduction)开篇在两端点皆为零的边上切出环路空间 $\Omega$ 如出一辙，实直线把两头归零的僵局转成了一次环路移位。

沿这条线索往前走，在离散空间及其紧化与实直线上分析局部化，Efimov 给出了 Kasprowski–Winges 定理（小稳定范畴的代数 $K$-理论与任意无穷乘积交换，{{< cite KW19 >}}）的概念性新证明 {{< cite Efi24 >}}。而在凝聚数学与解析几何中，同样存在一大类缺乏紧生成元却天然可对偶的范畴——{{< wiki "nuclear-module" "核模" >}}范畴。

## 核模与形式概形的连续 $K$-理论 {#nuclear-modules}

第二节把“紧对象”推广为“紧态射”，从而用紧组装范畴替代紧生成范畴。在对称幺半情形下，这一操作有着完全平行的翻版：把“可对偶对象”推广为**迹类态射**（trace-class morphism），由此长出 Clausen 与 Scholze 的核对象与核模理论 {{< cite CS20 >}} {{< cite Efi25 >}}。

设 $\mathcal C\in\mathrm{CAlg}(\mathrm{Pr}^{\mathrm L}_{\mathrm{st}})$ 为紧生成对称幺半稳定范畴，且幺半单位 $\mathbb 1_{\mathcal C}$ 是紧对象；记 $X^\vee\coloneqq\underline{\Hom}(X,\mathbb 1_{\mathcal C})$ 为对象 $X$ 的预对偶（其中 $\underline{\Hom}$ 表示 $\mathcal C$ 的内部 Hom）。对任意态射 $f\colon X\to Y$，我们有求值伴随诱导的典范映射
\[
    \Map_{\mathcal C}\!\left(\mathbb 1_{\mathcal C},\,Y\otimes X^\vee\right)
      \longrightarrow
    \Map_{\mathcal C}\!\left(\mathbb 1_{\mathcal C},\,\underline{\Hom}(X,Y)\right)
      \simeq\Map_{\mathcal C}(X,Y).
\]
若 $f$ 落在该映射的像中（即由某个张量 $\mathbb 1_{\mathcal C}\to Y\otimes X^\vee$ 收缩而来），就称 $f$ 是**迹类态射**——在线性代数里，张量 $\sum_i y_i\otimes\ell_i\in Y\otimes X^\vee$ 给出的正是有限秩算子 $v\mapsto\sum_i\ell_i(v)y_i$。特别地紧对象 $P$ 是可对偶对象当且仅当 $\mathrm{id}_P$ 是迹类态射。

{{< definition id="def-nuclear" title="核对象与基本核对象" >}}
设 $\mathcal C\in\mathrm{CAlg}(\mathrm{Pr}^{\mathrm L}_{\mathrm{st}})$ 是具有紧单位 $\mathbb 1_{\mathcal C}$ 的紧生成对称幺半稳定范畴。对象 $M\in\mathcal C$ 称为**核对象**（nuclear object），是指来自任意紧对象 $P\in\mathcal C^\omega$ 的每个态射 $P\to M$ 都是迹类态射 {{< cite CS20 >}} {{< cite Efi25 "Def. 1.25" >}}；记全体核对象组成的全子范畴为 $\mathrm{Nuc}(\mathcal C)\subseteq\mathcal C$。若 $M\simeq\operatorname*{colim}(P_0\to P_1\to P_2\to\cdots)$ 是紧对象沿迹类态射构成的可数链余极限，就称 $M$ 为**基本核对象**。
{{< /definition >}}

正如实直线上的层由紧包含 $V\Subset U$ 沿紧态射拼装而成，基本核对象由紧对象沿迹类态射逐级黏出。当 $\mathcal C$ 中的紧对象对张量积封闭且其预对偶皆为核对象时（凝聚数学中的固态与液态模皆满足这一条件），$\mathrm{Nuc}(\mathcal C)$ 恰好等于 $\mathcal C$ 的**刚性化**（rigidification）$\mathcal C^{\mathrm{rig}}$：它自动成为刚性对称幺半范畴，从而在 $(\mathrm{Pr}^{\mathrm L}_{\mathrm{st}},\otimes)$ 中**可对偶**，即便它往往不再紧生成 {{< cite Efi25 "§1" >}}。

对带有限生成理想 $I$ 的交换环 $R$，Clausen 与 Scholze 在 $I$-进完备环 $R^\wedge_I$ 的固态模中取核对象，得到核模范畴 $\mathrm{Nuc}^{\mathrm{CS}}(R^\wedge_I)$。

<details class="ef-aside" id="aside-nuclear-modules">
<summary>固态模中的构造与 p 进完备的例子</summary>

最直观的例子来自固态 Abel 群与 $I$-进完备环。轻固态 Abel 群导出范畴 $\mathsf D(\mathrm{Solid}_{\mathbb Z})$ 是紧生成对称幺半范畴，以 $\prod_{\mathbb N}\mathbb Z$ 为紧投射生成元、以 $\mathbb Z$ 为紧单位，但 $\prod_{\mathbb N}\mathbb Z$ 并非可对偶对象（其预对偶是 $\bigoplus_{\mathbb N}\mathbb Z$）；在离散整数环 $\mathbb Z$ 上，固态核对象恰好退回普通复形：$\mathrm{Nuc}(\mathsf D(\mathrm{Solid}_{\mathbb Z}))\simeq\mathrm{Mod}_{\mathbb Z}$ {{< cite CS22 >}} {{< cite Efi25 "§7.2" >}}。现在换成一个带有有限生成理想 $I=(a_1,\dots,a_m)$ 的交换环 $R$，在 $\mathsf D(\mathrm{Solid}_{\mathbb Z})$ **内部**取导出 Koszul 商环 $R/\!\!/(a_1^n,\dots,a_m^n)$ 的逆极限，得到带有 $I$-进固态拓扑的完备环 $R^\wedge_I\coloneqq\lim_n R/\!\!/(a_1^n,\dots,a_m^n)$（当 $R$ 为 Noether 环时其底层环与通常 $I$-进完备化一致）。在固态模范畴 $\mathsf D(\mathrm{Solid}_{(R^\wedge_I,\mathbb Z)})=\mathrm{Mod}_{R^\wedge_I}(\mathsf D(\mathrm{Solid}_{\mathbb Z}))$ 中取核对象，即得 Clausen–Scholze 的**核模范畴**
\[
    \mathrm{Nuc}^{\mathrm{CS}}(R^\wedge_I)\;\coloneqq\;\mathrm{Nuc}\!\left(\mathsf D(\mathrm{Solid}_{(R^\wedge_I,\mathbb Z)})\right).
\]

以 $R^\wedge_I=\mathbb Z_p$ 为例，核模立刻把泛函分析与纯代数区分开来。取单点紧化 $S=\mathbb N\cup\{\infty\}$，连续函数空间分裂为 $C(S,\mathbb Z_p)\simeq\mathbb Z_p\oplus c_0(\mathbb N,\mathbb Z_p)$，其中趋零序列构成的 $p$-进 Banach $\mathbb Z_p$-模 $c_0(\mathbb N,\mathbb Z_p)=(\bigoplus_{\mathbb N}\mathbb Z_p)^\wedge_p$ 是**核模**；而紧生成元 $\prod_{\mathbb N}\mathbb Z_p$ 并**不是**核模——因为紧的核对象必须可对偶，而 $\mathsf D(\mathrm{Solid}_{(\mathbb Z_p,\mathbb Z)})$ 中的可对偶对象恰好只有完美复形 $\mathrm{Perf}(\mathbb Z_p)$。即便 $\mathrm{Nuc}^{\mathrm{CS}}(\mathbb Z_p)$ 拥有大批紧对象（恰为 $\mathrm{Perf}(\mathbb Z_p)$），它仍然**不是紧生成的**：倘若紧生成，典范 $\mathbb Z$-线性函子 $\mathrm{Mod}_{\mathbb Z_p}\to\mathrm{Nuc}^{\mathrm{CS}}(\mathbb Z_p)$ 将成为等价，但 Efimov 算出相对连续 Hochschild 同调满足 $\mathrm{HH}^{\mathrm{cont}}(\mathrm{Nuc}^{\mathrm{CS}}(\mathbb Z_p)/\mathbb Z)\simeq\mathbb Z_p$ {{< cite Efi25 "Cor. 7.20" >}}，而普通 Hochschild 同调却有 $\mathrm{HH}_1(\mathbb Z_p/\mathbb Z)\cong\Omega^1_{\mathbb Z_p/\mathbb Z}\neq 0$，立刻矛盾。

</details>

Efimov 另外将导出 $I$-进完备模范畴 $\mathsf D_{I\text{-}\mathrm{compl}}(R)$ 直接刚性化得到变体 $\mathrm{Nuc}(R^\wedge_I)$（等价于 $\mathrm{Cat}_{\mathrm{st}}^{\mathrm{dual}}$ 中的逆极限 $\lim^{\mathrm{dual}}_n\mathrm{Mod}_{R/\!\!/(a_1^n,\dots,a_m^n)}$），它以 $\mathrm{Nuc}^{\mathrm{CS}}(R^\wedge_I)$ 为全子范畴且共享紧对象 $\mathrm{Perf}(R^\wedge_I)$，进而证明了 Clausen 与 Scholze 关于形式概形连续 $K$-理论的猜想。

{{< theorem id="thm-nuclear-k" title="核模范畴的连续 K-理论" >}}
设 $R$ 为交换环，$I=(a_1,\dots,a_m)\subseteq R$ 为有限生成理想。对任意 finitary 局部化不变量 $E$，包含函子 $\mathrm{Nuc}^{\mathrm{CS}}(R^\wedge_I)\hookrightarrow\mathrm{Nuc}(R^\wedge_I)$ 诱导等价 $E^{\mathrm{cont}}(\mathrm{Nuc}^{\mathrm{CS}}(R^\wedge_I))\xrightarrow{\sim}E^{\mathrm{cont}}(\mathrm{Nuc}(R^\wedge_I))$ {{< cite Efi25 "Cor. 7.11" >}}；进一步对连续 $K$-理论 $\mathbb K^{\mathrm{cont}}$（以及任何与可数乘积交换的 finitary 局部化不变量），有
\[
    \mathbb K^{\mathrm{cont}}\!\left(\mathrm{Nuc}^{\mathrm{CS}}(R^\wedge_I)\right)
      \;\simeq\;
    \mathbb K^{\mathrm{cont}}\!\left(\mathrm{Nuc}(R^\wedge_I)\right)
      \;\simeq\;
    \lim_{n\to\infty}\mathbb K\!\left(R/\!\!/(a_1^n,\dots,a_m^n)\right).
\]
当 $R$ 是 Noether 环时，右端简化为经典连续 $K$-理论 $\lim_n\mathbb K(R/I^n)$ {{< cite Efi25 "Cor. 6.3, Cor. 7.10" >}}。
{{< /theorem >}}

对 $R^\wedge_I=\mathbb Z_p$ 而言，只取紧对象 $\mathrm{Perf}(\mathbb Z_p)$ 算出来的是离散环的 $\mathbb K(\mathbb Z_p)$，丢掉了 $p$-进拓扑；而对单个可对偶范畴 $\mathrm{Nuc}^{\mathrm{CS}}(\mathbb Z_p)$ 施用 Efimov 连续 $K$-理论，便直接还原出形式概形 $\operatorname{Spf}\mathbb Z_p$ 的连续 $K$-理论 $\lim_n\mathbb K(\mathbb Z/p^n)$。沿同一套迹类态射与刚性化范式向前，解析 Huber 对上的核模与 Archimedean 液态 $\mathbb C$-模的刚性化同样落入 $\mathrm{Cat}_{\mathrm{st}}^{\mathrm{dual}}$（{{< cite CS20 >}} {{< cite CS22 >}}），把拓扑流形上的层、形式概形与解析空间统一进了连续 $K$-理论的同一座屋檐。

## 参考文献 {#references}

<ul class="refs">
  <li id="ref-Efi24">
    <span class="ref-label">[Efi24]</span>
    <strong>Alexander&nbsp;I.&nbsp;Efimov</strong>.
    <em>K-theory and localizing invariants of large categories</em>.
    arXiv:2405.12169, 2024.
    <a href="https://arxiv.org/abs/2405.12169">arXiv</a>.
  </li>

  <li id="ref-Efi25">
    <span class="ref-label">[Efi25]</span>
    <strong>Alexander&nbsp;I.&nbsp;Efimov</strong>.
    <em>Localizing invariants of inverse limits</em>.
    arXiv:2502.04123, 2025.
    <a href="https://arxiv.org/abs/2502.04123">arXiv</a>.
  </li>

  <li id="ref-CS20">
    <span class="ref-label">[CS20]</span>
    <strong>Dustin&nbsp;Clausen</strong>
    and <strong>Peter&nbsp;Scholze</strong>.
    <em>Lectures on Analytic Geometry</em>.
    Lecture notes, 2019/20.
    <a href="https://people.mpim-bonn.mpg.de/scholze/Analytic.pdf">PDF</a>.
  </li>

  <li id="ref-CS22">
    <span class="ref-label">[CS22]</span>
    <strong>Dustin&nbsp;Clausen</strong>
    and <strong>Peter&nbsp;Scholze</strong>.
    <em>Condensed Mathematics and Complex Geometry</em>.
    Lecture notes, 2022.
    <a href="https://people.mpim-bonn.mpg.de/scholze/Complex.pdf">PDF</a>.
  </li>

  <li id="ref-Hoy18">
    <span class="ref-label">[Hoy18]</span>
    <strong>Marc&nbsp;Hoyois</strong>.
    <em>K-Theory of Dualizable Categories (After A. Efimov)</em>.
    Lecture notes, 2018.
    <a href="https://hoyois.app.uni-regensburg.de/papers/efimov.pdf">PDF</a>.
  </li>

  <li id="ref-Ram24">
    <span class="ref-label">[Ram24]</span>
    <strong>Maxime&nbsp;Ramzi</strong>.
    <em>Dualizable presentable ∞-categories</em>.
    arXiv:2410.21537, 2024.
    <a href="https://arxiv.org/abs/2410.21537">arXiv</a>.
  </li>

  <li id="ref-Nee01">
    <span class="ref-label">[Nee01]</span>
    <strong>Amnon&nbsp;Neeman</strong>.
    <em>On the derived category of sheaves on a manifold</em>.
    Documenta Mathematica 6, 2001, 483–488.
  </li>

  <li id="ref-BGT13">
    <span class="ref-label">[BGT13]</span>
    <strong>Andrew&nbsp;J.&nbsp;Blumberg</strong>,
    <strong>David&nbsp;Gepner</strong>,
    and <strong>Gonçalo&nbsp;Tabuada</strong>.
    <em>A universal characterization of higher algebraic K-theory</em>.
    Geometry &amp; Topology 17, 2013, 733–838.
    <a href="https://arxiv.org/abs/1001.2282">arXiv</a>.
  </li>

  <li id="ref-KW19">
    <span class="ref-label">[KW19]</span>
    <strong>Daniel&nbsp;Kasprowski</strong>
    and <strong>Christoph&nbsp;Winges</strong>.
    <em>Algebraic K-theory of stable ∞-categories via binary complexes</em>.
    Journal of Topology 12(2), 2019, 442–462.
    <a href="https://arxiv.org/abs/1805.06175">arXiv</a>.
  </li>

  <li id="ref-HTT">
    <span class="ref-label">[HTT]</span>
    <strong>Jacob&nbsp;Lurie</strong>.
    <em>Higher Topos Theory</em>.
    Princeton University Press, 2009.
    <a href="https://www.math.ias.edu/~lurie/papers/HTT.pdf">PDF</a>.
  </li>

  <li id="ref-HA">
    <span class="ref-label">[HA]</span>
    <strong>Jacob&nbsp;Lurie</strong>.
    <em>Higher Algebra</em>.
    2017.
    <a href="https://www.math.ias.edu/~lurie/papers/HA.pdf">PDF</a>.
  </li>

  <li id="ref-SAG">
    <span class="ref-label">[SAG]</span>
    <strong>Jacob&nbsp;Lurie</strong>.
    <em>Spectral Algebraic Geometry</em>.
    2018.
    <a href="https://www.math.ias.edu/~lurie/papers/SAG-rootfile.pdf">PDF</a>.
  </li>
</ul>
