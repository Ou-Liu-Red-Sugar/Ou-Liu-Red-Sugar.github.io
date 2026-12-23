---
title: "稳定 Dold–Kan 对应与下降"
slug: stable-doldkan-and-descent
date: 2025-11-27
lastmod: 2026-12-17
isCJKLanguage: true
draft: false
math: true
description: "只凭骨架滤过，怎么找回整个单纯对象及其面映射与退化映射？从一维骨架的推出方块出发建立稳定 Dold–Kan 对应，再将其对偶用于余杠构造、Adams 塔与 Mathew 可下降代数的余单子下降。"
tags:
  - 稳定 Dold–Kan 对应
  - 高阶代数
  - 下降
  - Barr–Beck–Lurie
  - Adams 塔
categories:
  - 数学
ShowToc: true
TocOpen: false
comments: true
---

设 $X_\bullet$ 是稳定 $\infty$-范畴 $\mathcal C$ 中的{{< wiki "simplicial-object" "单纯对象" >}}。将其各阶骨架逐一作几何实现，只保留所得滤过
\[
    F_0\longrightarrow F_1\longrightarrow F_2\longrightarrow\cdots.
\]
其中零阶项 $F_0$ 就是 $X_0$ 本身；然而只凭 $F_0\to F_1$ 这一条箭头，如何找回 $X_1$ 以及它映往 $X_0$ 的两个面映射？[^talk]

## 一维骨架 {#introduction}

将 $X_1$ 视作一条边，先将其两个端点视为两份独立的 $X_0$，再沿面映射 $d_0,d_1$ 黏合（退化边 $s_0(X_0)$ 会把两份 $X_0$ 的对应顶点黏回同一份，非退化边则连接两端点），便得到推出方块（pushout square）
\[
    \begin{CD}
    X_1 @>{d_0}>> X_0\\
    @V{d_1}VV @VVV\\
    X_0 @>>> F_1 .
    \end{CD}
\]
两份 $X_0$ 映往 $F_1$ 为何可以用同一条箭头？把方块内的同伦与退化映射 $s_0$ 预复合，再用单纯恒等式 $d_0s_0\simeq d_1s_0\simeq\mathrm{id}_{X_0}$，即得两条箭头之间的同伦。

在{{< wiki "stable-category" "稳定范畴" >}}中，推出方块同时也是{{< wiki "cartesian-square" "拉回方块" >}}（pullback square），于是有
\[
    X_1\simeq F_0\times_{F_1}F_0.
\]
两个投影就是 $d_0,d_1$，对角线就是 $s_0$。特别地当 $F_0=0$ 时，这一等价化为 $X_1\simeq\Omega F_1\coloneqq 0\times_{F_1}0$：即便两个端点都是零，一条边仍然可以给出一条非平凡的环路。

<span id="overview-and-structure"></span>不过定义 $F_1$ 时原本同时包含两个面映射和一个退化映射 $s_0$，为何删去 $s_0$ 后推出方块依然算出同一余极限？这需要后文对非空面函子建立的共首性（取对偶即余极限所需的共尾性）来保证。将这一组合化简推广至任意维数 $n$，再借助稳定范畴中立方体的推拉对称性，便构成了稳定 Dold–Kan 对应的完整证明；在后文的[下降与余单子性](#chap:application)一节中，将同一个立方体的箭头反转，还将直接算出部分整体化的纤维。下文凡称“范畴”一律指 $\infty$-范畴，普通范畴均会特别注明。

## 经典 Dold–Kan 对应 {#review-of-the-classical-doldkan-correspondence}

先考察一条 1-单形在经典奇异链复形中的贡献。设 $S_n$ 是空间 $T$ 的奇异 $n$-单形生成的自由 Abel 群；取一条奇异 1-单形 $\sigma$，减去其起点处的常值边，得到
\[
    \bar\sigma=\sigma-s_0d_1\sigma.
\]
此时 $d_1\bar\sigma=0$ 而 $d_0\bar\sigma=d_0\sigma-d_1\sigma$，换用这一代表元后，仅取第 $0$ 个面便得到原两个面的交错和。

<span id="main-1"></span>对任意单纯 Abel 群 $S_\bullet$，令 $C_n(S)=S_n$，微分为 $\partial=\sum_{i=0}^n(-1)^i d_i$，并记退化单形生成的子复形为 $D_\ast(S)$。**正规化链复形**（normalised chain complex）有两种等价刻画：先包含进 $C_n(S)$ 再取商诱导同构
\[
    N_n(S)=\bigcap_{i=1}^{n}\ker d_i
      \xrightarrow{\;\sim\;}C_n(S)/D_n(S),
\]
零次取 $N_0(S)=S_0$；因其余各面在左端均消失，左端微分化简为 $d_0$。

将退化单形商去之后，逆方向的构造则要将退化映射自由地补回。给定加性普通范畴 $\mathcal A$ 中的非负次链复形 $C_\ast$[^1]，先令 $d_0=\partial$ 且其余面映射全为零，便得到一个半单纯对象（semisimplicial object）——唯一非平凡的面恒等式是 $d_0d_0=d_0d_1$，恰好就是 $\partial^2=0$。

{{< tikzcd width="352" alt="半单纯对象的第 0 个面是微分，其余面为零" >}}
    \cdots \ar[r,shift left=3,"\partial"]\ar[r,shift left=1]\ar[r,shift right= 1]\ar[r,shift right=3] & C_2 \ar[r, shift left = 2,"\partial"]\ar[r, shift left = 0]\ar[r, shift right = 2] & C_1 \ar[r, shift left = 1,"\partial"] \ar[r, shift right = 1] & C_0,
{{< /tikzcd >}}

记 $\mathbb{\Delta}$ 为单形范畴，$\mathbb{\Delta}_{\mathrm{inj}}$ 只保留其中的单射。沿 $\mathbb{\Delta}_{\mathrm{inj}}^{\mathrm{op}}\hookrightarrow\mathbb{\Delta}^{\mathrm{op}}$ 作{{< wiki "kan-extension" "左 Kan 延拓" >}}（left Kan extension），便是自由地添上退化映射：每个保序映射都唯一地分解为满射接单射，翻到 $\mathbb{\Delta}^{\mathrm{op}}$ 中使左 Kan 延拓的余极限按满射 $[n]\twoheadrightarrow[r]$ 拆成有限直和
\[
    \mathrm{DK}(C)_n=
    \bigoplus_{[n]\twoheadrightarrow[r]} C_r.
\]
例如 $\mathrm{DK}(C)_1=C_1\oplus C_0$，前一项容纳 $\bar\sigma$，后一项恰好补回此前减去的常值边。

{{< theorem id="thm-classical-DK" title="经典 Dold–Kan 对应" >}}
对加性普通范畴 $\mathcal A$，函子
\[
    \mathrm{DK}\colon\mathrm{Ch}_{\geq 0}(\mathcal A)
        \longrightarrow\Fun(\mathbb{\Delta}^{\mathrm{op}},\mathcal A)
\]
全忠实；若 $\mathcal A$ 幂等完备（idempotent complete，即每个幂等态射都分裂出直和项），它就是范畴等价 {{< cite HA "Thm. 1.2.3.7" >}}。
{{< /theorem >}}

{{< proof title="从 Abel 群到加性范畴" >}}
经加性 Yoneda 嵌入将 $\mathcal A$ 送入加性预层范畴 $\mathcal A'=\Fun_{\mathrm{add}}(\mathcal A^{\mathrm{op}},\mathsf{Ab})$。上述 $\mathrm{DK}$ 公式只涉及有限直和，而加性 Yoneda 嵌入保持有限直和，故有交换方块

{{< tikzcd width="360" alt="加性 Yoneda 嵌入与 Dold–Kan 构造交换" >}}
    \mathrm{Ch}_{\geq 0}(\mathcal{A}) \ar[r,"\mathrm{DK}"] \ar[d,"y"] & \mathsf{Fun}(\mathbb{\Delta}^{\mathrm{op}},\mathcal{A}) \ar[d,"y"]\\
    \mathrm{Ch}_{\geq 0}(\mathcal{A}') \ar[r,"\mathrm{DK}"] & \mathsf{Fun}(\mathbb{\Delta}^{\mathrm{op}},\mathcal{A}').

{{< /tikzcd >}}

底边函子逐点由 Abel 群的 Dold–Kan 等价给出 {{< cite HA "Lem. 1.2.3.13" >}}，两侧竖箭头全忠实，因而顶边函子也全忠实。对 $\mathcal A$ 中任意单纯对象 $S$，由底边等价有 $yS\cong\mathrm{DK}(N(yS))$；取出上述直和公式中对应恒等满射 $[n]\twoheadrightarrow[n]$ 的那一项，直接看出 $N_n(yS)$ 是可表预层 $y(S_n)$ 的直和项。若 $\mathcal A$ 幂等完备，这些直和项仍可表，再由 $y$ 全忠实即知整个正规化链复形及其微分均落回 $\mathcal A$ 中。
{{< /proof >}}

## 滤过与链复形 {#what-is-the-stable-doldkan-correspondence}

在稳定范畴中同样可以由滤过读出一条链复形，但一旦退到同伦范畴 $h\mathcal C$，它究竟还保留了原滤过的多少信息？

<span id="main-3"></span>给定滤过 $F_0\to F_1\to\cdots$（约定 $F_{-1}=0$，并以 $[1]$ 记纬悬平移 $\Sigma$），记其分次商与平移项为
\[
    \mathrm{gr}_n F=\cofib(F_{n-1}\to F_n),
    \qquad C_n=(\mathrm{gr}_n F)[-n].
\]
将连接映射 $\mathrm{gr}_n F\to F_{n-1}[1]$ 与投影 $F_{n-1}[1]\to(\mathrm{gr}_{n-1}F)[1]$ 复合，再平移 $-n$ 次即得微分 $d_n\colon C_n\to C_{n-1}$。连续复合两次时中间出现余纤维列相邻两步 $F_{n-1}\to\mathrm{gr}_{n-1}F\to F_{n-2}[1]$ 的平移，因此 $d_{n-1}d_n=0$ 在 $h\mathcal C$ 中成立。

然而这一链复形在同伦范畴中会丢失高阶黏合信息。取域 $k$，在 $\mathsf D(k)$ 中令 $F_0=F_1=k[1]$（第一步取恒等映射），第二步沿 $\lambda\colon k[1]\to F_1$ 黏上一个胞腔得到 $F_2=\cofib(\lambda)$，此后保持常值。两种选取给出截然不同的滤过：
\[
    F_2\simeq
    \begin{cases}
        k[1]\oplus k[2], & \lambda=0,\\
        0, & \lambda=\mathrm{id}.
    \end{cases}
\]
两种情形下均有 $\mathrm{gr}_0 F=k[1]$、$\mathrm{gr}_1 F=0$、$\mathrm{gr}_2 F\simeq k[2]$，对应的链复形 $C_2\to C_1\to C_0$ 均为 $k\to 0\to k[1]$。微分仅记录黏合映射投影至前一层分次商后的像；此处 $\mathrm{gr}_1 F=0$，$\lambda$ 无法从链复形中读出。

复合 $k\to 0\to k[1]$ 本身固然为零，但它的零同伦并不唯一：全体零同伦组成以零为基点的环路空间，满足
\[
    \pi_1\Map_{\mathsf D(k)}(k,k[1])
    \simeq\Hom_{h\mathsf D(k)}(k[1],k[1])\simeq k.
\]
在此对应下，一条环路正好给出上述黏合映射 $\lambda$——这与[《作为层化的层上同调》](/zh/notes/sheaf-cohomology-as-sheafification/#descent-for-morphisms)中黏合两个局部零态射遇到的是同一现象。

因此必须保留完整的骨架滤过。记 $\mathbb{\Delta}_{\le n}$ 为 $[0],\ldots,[n]$ 张成的全子范畴；对单纯对象 $X_\bullet$，定义其 $n$-骨架的几何实现为
\[
    F_n X=\operatorname*{colim}_{\mathbb{\Delta}_{\le n}^{\mathrm{op}}} X_\bullet.
\]
后文将会看到，每个 $F_n X$ 仅依赖有限余极限即可算出，即使 $\mathcal C$ 中未必存在整个 $X_\bullet$ 的几何实现。

{{< theorem id="thm-stable-DK" title="稳定 Dold–Kan 对应" >}}
设 $\mathcal C$ 是稳定范畴。骨架滤过（skeletal filtration）给出范畴等价
\[
    \Fun(\mathbb{\Delta}^{\mathrm{op}},\mathcal C)
    \xrightarrow{\;\sim\;}\Fun(\mathbb N,\mathcal C),
    \qquad X_\bullet\longmapsto F_\ast X,
\]
其中 $\mathbb N=\{0,1,\ldots\}$ 取通常次序 {{< cite HA "Thm. 1.2.4.1" >}}。
{{< /theorem >}}

对 $\mathcal C^{\mathrm{op}}$ 应用该定理，便得到余单纯对象 $Y^\bullet$ 与逆向塔的等价，塔的第 $n$ 项是部分整体化（partial totalisation）
\[
    \mathrm{Tot}_n Y^\bullet=\lim_{\mathbb{\Delta}_{\le n}}Y^\bullet.
\]
这正是[《作为层化的层上同调》](/zh/notes/sheaf-cohomology-as-sheafification/#descendable-algebras)中出现的逆向塔（该篇记作 $T_n(Y^\bullet)$）。只关心下降应用的读者，可直接跳至[下降与余单子性](#chap:application)。

## 同一个立方体的两种读法 {#chap:technical-lemmas}

开篇方块的两个对角可以互推：给定边与两个面映射可通过推出算出 $F_1$；反之给定 $F_0\to F_1$ 可通过拉回恢复 $X_1$。为将这一推拉对称性推广到任意维数，向 $\mathbb{\Delta}$ 添入空序集 $[-1]$ 得到 $\mathbb{\Delta}_+$，增广单纯对象在 $[-1]$ 处的取值即增广目标。

{{< lemma id="lem-Kan-extension" title="两种 Kan 延拓" >}}
设 $n\geq 0$，$X\colon\mathbb{\Delta}_{+,\le n}^{\mathrm{op}}\to\mathcal C$。以下两个条件等价 {{< cite HA "Lem. 1.2.4.19" >}}：
1. $X$ 是从 $\mathbb{\Delta}_{\le n}^{\mathrm{op}}$ 作的左 Kan 延拓，即 $X_{-1}$ 是其余各项的余极限；
2. $X$ 是从 $\mathbb{\Delta}_{+,\le n-1}^{\mathrm{op}}$ 作的右 Kan 延拓，即 $X_n$ 由所有低维项连同增广目标取极限得到。
{{< /lemma >}}

### 非空面与共首性 {#coinitial}

记 $\mathcal P(S)$ 为有限集 $S$ 的子集按包含关系构成的偏序集，$\mathcal P_\ast(S)$ 表示删去空集。把 $[n]$ 的非空子集视作单形的面，得到函子
\[
    u_n\colon\mathcal P_\ast([n])\longrightarrow\mathbb{\Delta}_{\le n},
    \qquad S\longmapsto [|S|-1],
\]
包含关系映为相应的保序单射。源范畴中既无重复顶点也无退化映射；由 Quillen 定理 A，只要每个逗号偏序集 $(u_n\downarrow[k])$ 弱可缩（即神经的几何实现可缩），沿 $u_n$ 限制便不改变任何极限（即 $u_n$ 共首）。

{{< lemma id="lem-coinitial" title="非空面函子" >}}
函子 $u_n\colon\mathcal P_\ast([n])\to\mathbb{\Delta}_{\le n}$ 共首（coinitial）。因此对任意图式 $Y\colon\mathbb{\Delta}_{\le n}\to\mathcal C$ 都有
\[
    \lim_{\mathbb{\Delta}_{\le n}}Y
      \simeq\lim_{S\in\mathcal P_\ast([n])}Y([|S|-1]).
\]
右端指标偏序集有限，这同时证明了左端极限的存在性；取对偶即知沿 $u_n^{\mathrm{op}}$ 可计算余极限。
{{< /lemma >}}

例如 $n=1$ 时，两个顶点各自包含在整条边中；把箭头反转，就得到开篇用来取推出的{{< wiki "span" "伸展" >}}。这也解释了为什么计算 $F_1$ 时无需显式纳入退化映射。

{{< proof title="共首性的组合证明" >}}
<span id="lem-poset-contractibility"></span>先记下一条**偏序集覆盖准则**：若有限多个向下封闭的子偏序集 $U_1,\ldots,U_r$（$r\geq 1$）覆盖偏序集 $P$，且对每个非空指标子集 $J\subseteq\{1,\ldots,r\}$ 交集 $\bigcap_{j\in J}U_j$ 均非空且弱可缩，则 $P$ 弱可缩。理由是对块数归纳：向下封闭保证每条有限链均落在某个 $U_i$ 中，从而 $N(P)=\bigcup_{i=1}^r N(U_i)$ 且交集与神经交换，沿最后一块与前面之并的交作同伦推出（子复形包含皆为余纤维化）即得整个并弱可缩。

固定 $[k]\in\mathbb{\Delta}_{\le n}$。由 Quillen 定理 A，只需证明逗号偏序集 $(u_n\downarrow[k])$ 弱可缩，其对象为非空子集 $S\subseteq[n]$ 上的保序映射 $f\colon S\to[k]$，序关系为映射的延拓。

每个 $f$ 均可延拓到整个 $[n]$。对每个保序映射 $\phi\colon[n]\to[k]$，记 $U_\phi$ 为其全部非空限制构成的下闭子偏序集（它有终对象 $\phi$，故弱可缩）。将这些 $\phi$ 按从左到右的字典序排列，从常值零映射出发逐个添上 $U_\phi$。

轮到非零映射 $\phi$ 时，对各映射均约定 $(-1)$ 处取 $0$ 并记
\[
    J_\phi=\{j\in[n]\mid\phi(j-1)\lt\phi(j)\}.
\]
对非空子集 $S\subseteq[n]$，限制 $\phi|_S$ 已经出现过，当且仅当 $S$ 漏掉了某个 $j\in J_\phi$：若 $j\in J_\phi$ 且 $j\notin S$，将 $\phi(j)$ 减 $1$ 所得映射仍保序、字典序更早且在 $S$ 上与 $\phi$ 相同；反之若更早的 $\psi$ 在 $S$ 上与 $\phi$ 相同，取二者首个不同位置 $j$，必有 $\phi(j-1)=\psi(j-1)\le\psi(j)\lt\phi(j)$，故 $j\in J_\phi$ 且 $j\notin S$。

因此 $U_\phi$ 与此前诸 $U_\psi$ 之并的交集由主下闭集（每个由 $\phi$ 在 $[n]\setminus\{j\}$ 上的限制生成，$j\in J_\phi$）覆盖，任取其中若干个相交即同时删去对应位置。因为 $\phi$ 从 $0$ 单调增至至多 $k$，严格跃升至多 $k$ 次，故
\[
    1\leq |J_\phi|\leq k\leq n\lt |[n]|,
\]
即使删去全部 $J_\phi$ 仍至少保留一个位置，任意非空子族的交均有终对象从而弱可缩。由上述偏序集覆盖准则，新旧两部分之交弱可缩；沿此交作同伦推出完成归纳。另见 {{< cite HA "Lem. 1.2.4.17" >}}。
{{< /proof >}}

### 稳定范畴中的立方体 {#the-cube-lemma-in-stable-categories}

<span id="main-8"></span>设 $S$ 是非空有限集。一个 **$S$-立方体**是指图式 $D\colon\mathcal P(S)\to\mathcal C$。记从初顶点 $D(\varnothing)$ 映往其余顶点极限的纤维为**全纤维**（total fibre）$\operatorname{tfib}(D)$，从其余顶点余极限映往终顶点 $D(S)$ 的余纤维为**全余纤维**（total cofibre）$\operatorname{tcofib}(D)$；按极限与余极限交换次序，它们也分别等于沿各方向逐次迭代取纤维与迭代取余纤维。若 $\operatorname{tfib}(D)\simeq 0$（即初顶点是其余顶点的极限），称 $D$ 为 **Cartesian 立方体**；若 $\operatorname{tcofib}(D)\simeq 0$（即终顶点是其余顶点的余极限），称 $D$ 为 **coCartesian 立方体**。

{{< lemma id="lem-cube" title="立方体引理" >}}
在稳定范畴中，一个立方体是 Cartesian 的，当且仅当它是 coCartesian 的 {{< cite HA "Prop. 1.2.4.13" >}}。
{{< /lemma >}}

{{< proof >}}
沿各方向逐次迭代计算全纤维与全余纤维时，每个方向上纤维均等于余纤维向下平移一次，于是
\[
    \operatorname{tfib}(D)\simeq\operatorname{tcofib}(D)[-|S|].
\]
左端为零刻画 Cartesian 条件，右端为零刻画 coCartesian 条件，二者等价。
{{< /proof >}}

### 缺角立方体与两种 Kan 延拓 {#proof-of-lemma-kan-extension-equivalence}

现将空面重新纳入图式，完成 {{< thmref "lem-Kan-extension" >}} 的证明。对增广单纯对象 $X\colon\mathbb{\Delta}_{+,\le n}^{\mathrm{op}}\to\mathcal C$，考虑反包含方向的 $(n+1)$-维立方体
\[
    \mathcal P([n])^{\mathrm{op}}\longrightarrow\mathcal C,
    \qquad S\longmapsto X_{|S|-1},
\]
初顶点为 $X_n$，终顶点为 $X_{-1}$。当 $n=1$ 时得到开篇的方块，$n=2$ 时可对照[下图的缺角立方体](#dk-cube)。

**补上 $X_{-1}$。** 删去空面后剩下的正是 $X$ 沿 $u_n^{\mathrm{op}}$ 的限制；由 {{< thmref "lem-coinitial" >}}，其余极限就是 $F_n X$，因此左 Kan 延拓条件恰好说明该立方体是 coCartesian 的。

**补上 $X_n$。** 右 Kan 延拓的指标范畴由 $\mathbb{\Delta}_{+,\le n}^{\mathrm{op}}$ 中从 $[n]$ 指向低维项的所有箭头组成，回到 $\mathbb{\Delta}_+$ 中即映射 $f\colon[m]\to[n]$（$-1\leq m\lt n$，保留空面、排除整个 $[n]$）。将真子集按反包含关系构成的偏序集作为全子范畴包含进去（仅保留单射），这一包含函子拥有右伴随 $f\mapsto\operatorname{im}f$。在指标范畴中，从面 $S$ 到 $f$ 的箭头即 $f$ 经由 $S\hookrightarrow[n]$ 的分解，此类分解存在且唯一当且仅当 $\operatorname{im}f\subseteq S$（即反包含偏序集中存在箭头 $S\to\operatorname{im}f$）。左伴随必共首，故右 Kan 延拓条件恰好说明该立方体是 Cartesian 的。结合 {{< thmref "lem-cube" >}} 即证毕 {{< thmref "lem-Kan-extension" >}}。

## 从骨架滤过恢复单纯对象 {#Stable-DK}

### 骨架与分次商 {#preliminaries-the-skeletal-filtration}

先将 $F_n X$ 与通常的骨架联系起来。沿 $\mathbb{\Delta}_{\le n}^{\mathrm{op}}\hookrightarrow\mathbb{\Delta}^{\mathrm{op}}$ 作左 Kan 延拓得到 $\operatorname{sk}_n X$；由左 Kan 延拓的泛性质，从 $\operatorname{sk}_n X$ 映往常值图式的映射等同于 $X$ 前 $n+1$ 项上的余锥，故其几何实现满足
\[
    |\operatorname{sk}_n X|=\operatorname*{colim}_{\mathbb{\Delta}^{\mathrm{op}}}\operatorname{sk}_n X\simeq F_n X.
\]

<span id="the-geometric-intuition"></span>在单纯集情形，由第 $n-1$ 阶骨架过渡到第 $n$ 阶骨架时，每个非退化 $n$-单形沿边界贡献如下黏合：

{{< tikzcd width="306" alt="沿边界添上非退化单形，得到下一阶骨架" >}}
    \coprod \partial \Delta^n \ar[r] \ar[dr,phantom,pos = 0.8,"\ulcorner"] \ar[d] & \operatorname{sk}_{n-1} X \ar[d] \\
    \coprod \Delta^n \ar[r] & \operatorname{sk}_n X.

{{< /tikzcd >}}

在稳定范畴中，将 $X_n$ 中由退化映射贡献的部分记作 **latching object** $L_n X$——即所有非恒等满射 $[n]\twoheadrightarrow[r]$ 对应的 $X_r$ 沿退化映射取的余极限。将其从 $X_n$ 中商去，所得对象与滤过第 $n$ 层分次商相差 $n$ 次纬悬：
\[
    \mathrm{gr}_n F X\simeq\cofib(L_n X\to X_n)[n].
\]
这一等价解释了[滤过给出的链复形](#main-3)中的平移：第 $n$ 层先将正规化项作了 $n$ 次纬悬，移回之后所得微分亦与经典正规化微分相容 {{< cite HA "Rem. 1.2.4.3" >}}。

这一纬悬公式可以直接从立方体的全余纤维读出。约定 $\operatorname{sk}_{-1}X=0$，在截断至第 $n$ 阶的图式中取 $\operatorname{sk}_{n-1}X\to X$ 的逐项余纤维：低于 $n$ 次的各项均为零，而在第 $n$ 阶由满射–单射分解可知 $(\operatorname{sk}_{n-1}X)_n\simeq L_n X$，故第 $n$ 项为 $B=\cofib(L_n X\to X_n)$。该逐项余纤维图式的余极限正是 $\mathrm{gr}_n F X$；由 {{< thmref "lem-coinitial" >}} 改在非空面上计算，并在空面补零，所得 $(n+1)$-维立方体仅有初顶点 $B$ 非零。逐方向取余纤维 $n+1$ 次给出全余纤维 $B[n+1]$，而按定义全余纤维又是 $\cofib(\mathrm{gr}_n F X\to 0)\simeq(\mathrm{gr}_n F X)[1]$，消去一次纬悬即得 $\mathrm{gr}_n F X\simeq B[n]$。

### 逐列恢复 {#step-1-building-the-bridge-categories}

给定滤过 $F_0\to F_1\to\cdots$，先取 $X_0=F_0$。假设已构造出 $X_0,\ldots,X_{n-1}$ 及其到 $F_{n-1}$ 的增广，将该增广与 $F_{n-1}\to F_n$ 复合，便得到以 $F_n$ 为增广目标、恰好缺少 $X_n$ 的截断图式；由 {{< thmref "lem-Kan-extension" >}}，作右 Kan 延拓补上 $X_n$ 即自动保证 $F_n$ 是这一列的余极限。

<span id="the-category"></span>为将所有面映射、退化映射及其高阶相容性统一收进单个图式，记 $\mathcal J_+$ 为 $\mathbb N\times\mathbb{\Delta}_+^{\mathrm{op}}$ 中由满足 $-1\leq m\leq n$ 的对象 $(n,[m])$ 张成的全子范畴。

{{< dold-kan >}}
{{< tikzcd width="442" alt="从左到右为第 0、1、2 列。最上行给出滤过，第 1 列最下方是要补上的一次项。" >}}
    {(0,[-1])} & {(1,[-1])} & {(2,[-1])} & \cdots \\
    {(0,[0])}  & {(1,[0])}  & {(2,[0])}  & \cdots \\
               & {(1,[1])}  & {(2,[1])}  & \cdots \\
               &            & {(2,[2])}  & \cdots
    \arrow[from=1-3, to=1-4]
    \arrow[from=1-2, to=1-3]
    \arrow[from=1-1, to=1-2]
    \arrow[from=2-3, to=1-3]
    \arrow[from=2-3, to=2-4]
    \arrow[from=2-3, to=3-3]
    \arrow[from=2-2, to=1-2]
    \arrow[from=2-2, to=2-3]
    \arrow[from=2-2, to=3-2]
    \arrow[from=2-1, to=1-1]
    \arrow[from=2-1, to=2-2]
    \arrow[shift left=3, from=3-3, to=2-3]
    \arrow[shift right=3, from=3-3, to=2-3]
    \arrow[from=3-3, to=3-4]
    \arrow[shift right=2, from=3-3, to=4-3]
    \arrow[shift left=2, from=3-3, to=4-3]
    \arrow[shift left=3, from=3-2, to=2-2]
    \arrow[shift right=3, from=3-2, to=2-2]
    \arrow[from=3-2, to=3-3]
    \arrow[shift left=4, from=4-3, to=3-3]
    \arrow[shift right=4, from=4-3, to=3-3]
    \arrow[from=4-3, to=3-3]
    \arrow[from=4-3, to=4-4]
{{< /tikzcd >}}
{{< /dold-kan >}}

从左往右读，最上面一行是给定的滤过 $F_0\to F_1\to F_2\to\cdots$。以第 $1$ 列为例，顶部已有 $F_1$，中间的 $(1,[0])$ 从左边照搬 $X_0$，只剩底部的 $(1,[1])$ 要补上 $X_1$。往右再走一列，$X_0,X_1$ 都已经有了，这次要补的是 $X_2$。所以我们只要求**增广行以外**的水平箭头是等价。

<span id="the-category--and-the-functor-chain"></span>从 $\mathcal J_+$ 删去增广行得到 $\mathcal J$。记 $\mathcal E$ 为满足上述水平等价条件的 $\mathcal J$-图式范畴，$\mathcal E_+$ 为满足该条件且每列均为余极限锥的 $\mathcal J_+$-图式范畴，便构成函子链
\[
    \Fun(\mathbb{\Delta}^{\mathrm{op}},\mathcal C)
    \xrightarrow{G}\mathcal E
    \xleftarrow{G'}\mathcal E_+
    \xrightarrow{G''}\Fun(\mathbb N,\mathcal C),
\]
其中 $G$ 将每个 $X_m$ 重复填入各列，$G'$ 遗忘增广行，$G''$ 仅保留增广行。

### 三个等价 {#step-2-proving-the-equivalences}

<span id="the-functor--is-an-equivalence"></span>**$G$ 是等价（重复各项）。** 先截断至第 $0$ 到第 $k$ 列，将 $(n,[m])$ 映往 $(k,[m])$ 给出往最后一列的投影；水平箭头诱导恒等函子到“投影再包含”的自然变换，对 $\mathcal E$ 中的图式它是逐点等价，从而限制至最后一列再沿投影拉回即可复原原图式。对所有 $k$ 取极限便知 $G$ 是等价。<span id="alternative-perspective-on"></span>等价地从局部化视角看，将 $\mathcal J$ 中的水平箭头形式求逆，即把各截断 $\mathbb{\Delta}_{\le k}^{\mathrm{op}}$ 沿包含取余极限，所得正是 $\mathbb{\Delta}^{\mathrm{op}}$。

<span id="the-functor--is-an-equivalence-1"></span>**$G'$ 是等价（添上增广行）。** 在 $(n,[-1])$ 处沿 $\mathcal J\hookrightarrow\mathcal J_+$ 作左 Kan 延拓时，需要对前 $n+1$ 列取余极限；第 $n$ 列的包含以“将前 $n+1$ 列压向第 $n$ 列”的投影为左伴随，故该包含共尾（cofinal），余极限只在第 $n$ 列上计算即可，其存在性由 {{< thmref "lem-coinitial" >}} 保证。左 Kan 延拓同时自动给出增广行上的转移箭头，从而 $G'$ 是等价。

<span id="the-functor--is-an-equivalence-2"></span>**$G''$ 是等价（逐列恢复）。** 保留整条增广行以及第 $0$ 到第 $k-1$ 列，分两步添入第 $k$ 列（此时 $F_k$ 已给定）。

1. 首先添入 $(k,[s])$（$0\leq s\lt k$）：来自旧图式的箭头中有终对象 $(k-1,[s])\to(k,[s])$，因此要求这些水平箭头为等价恰好就是左 Kan 延拓条件；它把旧增广与 $F_{k-1}\to F_k$ 复合，尚未对 $F_k$ 施加余极限约束。
2. 接着添入 $(k,[k])$：从它出发的箭头或指向本列低维项，或指向后续各列的增广目标，而后一类箭头全都经由 $(k,[-1])$ 分解，故右 Kan 延拓只需看本列。由 {{< thmref "lem-Kan-extension" >}}，这一步是右 Kan 延拓恰好等价于 $F_k$ 为本列的余极限（当 $k=0$ 时第一步为空，第二步直接给出 $X_0\simeq F_0$）。

两步均沿全忠实包含作 Kan 延拓，由 {{< cite HTT "Prop. 4.3.2.15" >}} 限制回去便给出范畴等价，图式之间的态射亦一并涵盖；逐列取极限即证 $G''$ 是等价。

依次复合 $G$、$(G')^{-1}$ 与 $G''$，所得滤过的第 $n$ 项正是 $F_n X$，至此证毕 {{< thmref "thm-stable-DK" >}}。

## 下降与余单子性 {#chap:application}

下文固定一个可表现稳定对称幺半范畴 $\mathcal C$，记张量单位为 $\mathbf 1$，并设张量积对每个变量分别保持余极限。取交换代数 $A\in\mathrm{CAlg}(\mathcal C)$，考察纯量扩张（extension of scalars）$L=-\otimes A$ 与遗忘函子 $U$ 构成的伴随对：

{{< tikzcd width="220" alt="左伴随把 M 送到 M 与 A 的张量积，右伴随忘掉模结构" >}}
    {\mathcal{C}} \ar[r,shift left=3,"L"]\ar[r,phantom,"\bot"] & \mathrm{Mod}_A(\mathcal{C}) \ar[l,shift left=3,"U"]

{{< /tikzcd >}}

### 两种恢复问题 {#the-descent-problem}

对任意对象 $M\in\mathcal C$，将 $M\otimes A$ 连同沿 $A$ 各次张量幂的相容数据排成增广余单纯对象
\[
    M\longrightarrow C^\bullet_A(M),
    \qquad C^q_A(M)=M\otimes A^{\otimes(q+1)},
\]
其中余面映射插入单位，余退化映射将相邻的两个 $A$ 相乘；这称为带系数 $M$ 的**余杠构造**（cobar construction，取 $M=\mathbf 1$ 即前篇的 Amitsur 对象 $A^\bullet$）。下降理论首先关注对象层面的恢复，即验证增广映射是否诱导等价 $M\xrightarrow{\;\sim\;}\mathrm{Tot}\,C^\bullet_A(M)$。

反之若起初只给定一个配备下降数据的 $A$-模——即余单子 $LU$ 上的余代数——它是否总来自某个 $M\in\mathcal C$？要使对象与态射的下降同时成立，便须证明比较函子
\[
    \mathcal C\longrightarrow
      \operatorname{CoAlg}_{LU}\bigl(\mathrm{Mod}_A(\mathcal C)\bigr)
      \simeq\lim_{[p]\in\mathbb{\Delta}}\mathrm{Mod}_{A^{\otimes(p+1)}}(\mathcal C)
\]
为范畴等价，即 $L$ 的**余单子性**（comonadicity）。以下引入的可下降代数条件将统一解决这两个问题。

### 可下降代数 {#descendable-algebras}

{{< definition id="def-descendable" title="可下降性" >}}
记 $\langle A\rangle$ 为包含 $A$ 且对有限极限、有限余极限、回缩以及与任意对象作张量积封闭的最小全子范畴，称为 $A$ 生成的**厚张量理想**（thick tensor ideal）。若 $\mathbf 1\in\langle A\rangle$，则称 $A$ **{{< wiki "descendable-algebra" "可下降" >}}**（descendable）{{< cite Mathew "Def. 3.18" >}}。
{{< /definition >}}

定义只涉及有限构造，而整体化需要取无穷极限。为弥合这一落差，我们先截断至有限阶段，考察 $M$ 与第 $n$ 阶部分整体化 $\mathrm{Tot}_n C^\bullet_A(M)$ 之间的纤维。

### 余杠构造与 Adams 塔 {#key-tool-stable-doldkan}

设 $A\in\mathrm{CAlg}(\mathcal C)$ 且 $C^q_A(M)=M\otimes A^{\otimes(q+1)}$ 为带系数 $M$ 的余杠构造。记单位映射 $\mathbf 1\to A$ 的纤维映射为 $\rho\colon I\to\mathbf 1$。在 $n=0$ 时，增广仅呈现为 $M\to M\otimes A$，由张量积的正合性知其纤维为 $M\otimes I$。转到 $n=1$ 时，将开篇方块对偶，左上角本应填入 $\mathrm{Tot}_1 C^\bullet_A(M)$；先在该位置改置 $M$ 以衡量二者之差（简记 $C^0=M\otimes A$，$C^1=M\otimes A^{\otimes 2}$）：
\[
    \begin{CD}
    M @>>> C^0\\
    @VVV @VV{d^1}V\\
    C^0 @>{d^0}>> C^1 ,
    \end{CD}
\]
其中 $d^0$ 在原有 $A$ 之前插入单位，$d^1$ 在其后插入单位。由 {{< thmref "lem-coinitial" >}}，其余三个顶点的拉回正是 $\mathrm{Tot}_1 C^\bullet_A(M)$，故所求纤维就是整个方块的全纤维：先沿水平方向取纤维得 $M\otimes I\to M\otimes I\otimes A$，再取一次纤维即得 $M\otimes I^{\otimes 2}$。

<span id="main-11"></span><span id="rmk-adams"></span>将这一取纤维过程递推下去，令 $T_0(M)=M$ 且
\[
    T_{s+1}(M)=\operatorname{fib}
        \bigl(T_s(M)\to T_s(M)\otimes A\bigr),
\]
所得逆向塔称为 $M$ 的 **$A$-Adams 塔** {{< cite MNN "Constr. 2.2" >}}（这里以 $T_s(M)$ 记纤维项，区别于前篇的部分整体化记法）。由张量积的正合性，$T_s(M)\simeq M\otimes I^{\otimes s}$；从第 $s+1$ 项到第 $s$ 项的转移映射在最后一个 $I$ 因子上施用 $\rho$，因此从第 $s$ 项一直映往 $M$ 的复合即
\[
    \rho_M^{(s)}=\mathrm{id}_M\otimes\rho^{\otimes s}
       \colon M\otimes I^{\otimes s}\longrightarrow M.
\]

{{< theorem id="thm-translate" title="部分整体化的纤维" >}}
对每个 $n\geq 0$，存在与逆向塔转移映射相容的纤维列
\[
    T_{n+1}(M)\xrightarrow{\rho_M^{(n+1)}} M
       \longrightarrow\mathrm{Tot}_n C^\bullet_A(M).
\]
右端即为余杠构造在稳定 Dold–Kan 对应下所配的逆向塔（第 $n$ 项是 $\rho_M^{(n+1)}$ 的余纤维），左端则是去掉 $T_0(M)$ 的 Adams 塔 {{< cite MNN "Prop. 2.14" >}}。
{{< /theorem >}}

{{< proof >}}
对每个 $S\subseteq[n]$，在 $S$ 指标的位置放 $A$、其余位置放 $\mathbf 1$ 再与 $M$ 作张量积，便得到 $(n+1)$-维立方体 $D(S)=M\otimes A^{\otimes |S|}$。空集处为 $M$；删去空集后恰好得到 $C^\bullet_A(M)$ 沿 $u_n$ 的限制，由 {{< thmref "lem-coinitial" >}} 其极限正是 $\mathrm{Tot}_n C^\bullet_A(M)$。每沿一个方向取纤维即将对应的单位映射替换为 $I$，连续取 $n+1$ 次便得到全纤维 $M\otimes I^{\otimes(n+1)}$ 以及映往初顶点的映射 $\rho_M^{(n+1)}$。限制到不含最后一位的面时，部分整体化由第 $n$ 阶退至第 $n-1$ 阶，诱导的全纤维间映射恰好在最后一个因子上施用 $\rho$。
{{< /proof >}}

以 $p$-进整数环 $R=\mathbb Z_p$（$p$ 为素数）上的 $A=\mathbb F_p\in\mathsf D(R)$ 为例：由纤维列 $R\xrightarrow{p}R\to A$ 知 $I\simeq R$ 且 $\rho$ 为乘 $p$，从而
\[
    \mathrm{Tot}_n C^\bullet_A(R)
       \simeq \cofib(R\xrightarrow{p^{n+1}}R)
       \simeq R/p^{n+1}.
\]
转移映射为自然满射，逆极限确实恢复 $R$；然而一旦把系数 $R$ 换成分式域 $\mathbb Q_p$，乘 $p$ 变成同构，所有部分整体化尽数归零。仅验证单位对象的余杠收敛会漏掉 $\mathbb Q_p$。

### Adams 塔的幂零性 {#from-descendability-to-nilpotence}

在上述例子里，$\rho$ 的任意有限次张量幂仍是乘 $p$ 的幂次，从未零同伦。一旦只需走有限步便使复合零同伦，情形又会发生什么变化？

先看系数取 $M=A$ 时的情形。记单位映射为 $\eta$；在纤维列
\[
    A\otimes I\xrightarrow{\mathrm{id}\otimes\rho} A
        \xrightarrow{\mathrm{id}\otimes\eta} A\otimes A
\]
中，乘法给出第二条箭头的左逆，因而第一条箭头 $\mathrm{id}\otimes\rho$ 零同伦 {{< cite MNN "Prop. 2.5" >}}。注意纤维对象本身未必消失：在刚才 $R=\mathbb Z_p$、$A=\mathbb F_p$ 的例子里，$A\otimes_R I\simeq A$ 非零，但映往 $A$ 的乘 $p$ 映射为零。

{{< theorem id="main-13" title="可下降性与幂零性" >}}
$A$ 可下降，当且仅当存在 $N\geq 1$ 使映射
\[
    \rho^{\otimes N}\colon I^{\otimes N}\longrightarrow\mathbf 1
\]
零同伦；这等价于存在统一的 $N$，使对任意 $M\in\mathcal C$ 与任意 $s\geq 0$，转移复合 $T_{s+N}(M)\to T_s(M)$ 均零同伦。
{{< /theorem >}}

{{< proof title="幂零指数与余纤维列" >}}
记 $\mathcal N$ 为使某个 $\rho_M^{(s)}$ 零同伦的全部对象 $M$ 所组成的全子范畴。前文已见 $A\in\mathcal N$，且 $\mathcal N$ 显然对平移、回缩及与任意对象作张量积封闭。考虑余纤维列 $X\to Y\to Z$，设 $X$ 与 $Z$ 的幂零指数分别为 $a$ 和 $b$。由自然性，复合 $Y\otimes I^{\otimes b}\to Y\to Z$ 零同伦，故 $\rho_Y^{(b)}$ 在同伦范畴中经由 $X$ 分解为某个 $h\colon Y\otimes I^{\otimes b}\to X$；再往前推进 $a$ 步，自然性给出
\[
    h\circ \rho_{Y\otimes I^{\otimes b}}^{(a)}
      =\rho_X^{(a)}\circ(h\otimes\mathrm{id}_{I^{\otimes a}})=0,
\]
表明 $a+b$ 是 $Y$ 的一个指数。结合对平移封闭，余纤维列三者知二得三，从而 $\mathcal N$ 对有限极限与有限余极限封闭，是包含 $A$ 的厚张量理想。若 $A$ 可下降，取 $M=\mathbf 1$ 即得所需 $N$；再与 $M\otimes I^{\otimes s}$ 作张量积，便知同一 $N$ 对所有对象与起点均适用。

反之若 $\rho^{\otimes N}$ 零同伦，其余纤维分裂为 $\cofib(\rho^{\otimes N})\simeq\mathbf 1\oplus I^{\otimes N}[1]$，使 $\mathbf 1$ 成为该余纤维的回缩。由 {{< thmref "thm-translate" >}}，这一余纤维正是 $\mathrm{Tot}_{N-1}C^\bullet_A(\mathbf 1)$；按 {{< thmref "lem-coinitial" >}} 在非空面上计算，它是 $A,A^{\otimes 2},\ldots,A^{\otimes N}$ 构成的有限图式的极限，故属于 $\langle A\rangle$，取回缩即得 $\mathbf 1\in\langle A\rangle$。
{{< /proof >}}

由此直接得到对象层面的恢复等价。若 $A$ 可下降，仅取 Adams 塔中的子塔 $T_0(M)\leftarrow T_N(M)\leftarrow T_{2N}(M)\leftarrow\cdots$ 不改变逆极限，而子塔的所有转移映射皆零同伦。在稳定范畴中，逆向塔 $\{Y_k\}$ 的极限是乘积 $\prod_k Y_k$ 上 $\mathrm{id}-\mathrm{shift}$ 的纤维；这里 $\mathrm{shift}$ 零同伦，故极限为零。对 {{< thmref "thm-translate" >}} 的纤维列取极限即得
\[
    M\xrightarrow{\;\sim\;}\mathrm{Tot}\,C^\bullet_A(M).
\]

如果塔的转移映射不能这样消去，取极限时还要留意什么？在 Abel 群塔中，$\mathrm{id}-\mathrm{shift}$ 就是差分算子 $D(x)_n=x_n-f_n(x_{n+1})$。它的核是逆极限，余核记作 $\lim^1 A_n$。给定 $b$，即使 $D(x)=b$ 的每个有限段都有解，也未必能找到一组解让所有方程同时成立。这时 $b$ 在余核里就给出了一个非零元。

{{< breakable-proof "tower" >}}

### 幂零加厚 {#geometric-interpretation-nilpotent-thickening}

将上述幂零条件落回经典交换代数，便直接联系到幂零理想。取普通交换环 $R$ 与理想 $J$，令 $A=R/J$，则在 $\mathsf D(R)$ 中 $\rho$ 即包含映射 $J\hookrightarrow R$。若 $J^N=0$，映射
\[
    \underbrace{J\otimes_R^{\mathbf L}\cdots\otimes_R^{\mathbf L}J}_{N}\longrightarrow R
\]
零同伦：源是连合（connective，即负次同调为零）对象而靶集中在零次，该映射完全由零次同调上的映射（即 $N$ 元乘法）决定。于是幂零加厚（nilpotent thickening）$\Spec(R/J)\hookrightarrow\Spec R$ 均构成可下降的例子。

可下降映射的范围远不止于幂零加厚：例如对角映射 $k\to k\times k$ 拥有左逆，取 $N=1$ 即可，其在几何上对应两点映往单点的覆盖，并非幂零加厚。

### 余单子性 {#the-main-result-descendable-barrbeck}

前文从已知对象 $M$ 出发验证了余杠构造的整体化恢复；要从任意下降数据出发建立整个范畴的等价，须诉诸 {{< wiki "monad-and-barr-beck" "Barr–Beck–Lurie 定理" >}}的对偶形式 {{< cite HA "Thm. 4.7.3.5" >}}。只需验证两点：纯量扩张 $L$ **保守**（即检测等价），且保持所有使 $LX^\bullet$ 可延拓为分裂增广余单纯对象的 $X^\bullet$ 的整体化。仅检验单个余杠构造的收敛并不足以确立第二条条件。

{{< theorem id="thm-descendable" title="可下降代数的 Barr–Beck–Lurie 定理" >}}
若 $A$ 可下降，则纯量扩张 $L\colon\mathcal C\to\mathrm{Mod}_A(\mathcal C)$ 是余单子性的 {{< cite Mathew "Prop. 3.22" >}}。
{{< /theorem >}}

{{< proof >}}
若 $M\otimes A=0$，则使 $M\otimes B=0$ 的对象 $B$ 构成包含 $A$ 的厚张量理想；由可下降性取 $B=\mathbf 1$ 即得 $M=0$，对任意态射的余纤维应用这一结论便知 $L$ 保守。

固定余单纯对象 $X^\bullet$，设 $LX^\bullet$ 可延拓为分裂增广余单纯对象（即带有额外余退化映射）。我们在整体化内部多插入一个可变因子 $B$，考察比较映射
\[
    A\otimes\mathrm{Tot}(B\otimes X^\bullet)
       \longrightarrow\mathrm{Tot}(A\otimes B\otimes X^\bullet).
\]
记使该比较映射成为等价的对象 $B$ 所组成的全子范畴为 $\mathcal S$。当 $B=A\otimes Z$ 时，忘掉 $LX^\bullet$ 的模结构再与 $Z$ 作张量积，所得 $B\otimes X^\bullet$ 已经分裂；分裂增广余单纯对象的极限由增广项给出且被任意函子保持，因此所有 $A\otimes Z$ 均属于 $\mathcal S$。

由于比较映射两端关于 $B$ 均正合，$\mathcal S$ 对有限极限、有限余极限与回缩封闭。进一步对任意固定对象 $W\in\mathcal C$，因 $-\otimes W$ 正合，全子范畴
\[
    \mathcal S'=\{B\in\mathcal C\mid \forall W\in\mathcal C,\ B\otimes W\in\mathcal S\}
\]
仍对有限极限、有限余极限与回缩封闭，且显然对与任意对象作张量积封闭。因为所有 $A\otimes W$ 已在 $\mathcal S$ 中，故 $A\in\mathcal S'$，从而 $\mathbf 1\in\langle A\rangle\subseteq\mathcal S'\subseteq\mathcal S$。取 $B=\mathbf 1$ 即得所需比较等价（其中用到了遗忘函子 $U$ 创建极限并检测等价）。
{{< /proof >}}

这一证明无须假设 $A\otimes-$ 保持无穷极限：它不直接检验 $\mathrm{Tot}(X^\bullet)$，而是在 $\mathrm{Tot}(B\otimes X^\bullet)$ 内插入可变因子 $B\in\mathcal C$，先对任意 $Z\in\mathcal C$ 取 $B=A\otimes Z$ 使 $B\otimes X^\bullet$ 成为分裂增广余单纯对象，再经由厚张量理想 $\langle A\rangle$ 的有限构造回到 $B=\mathbf 1$。

## 致谢 {#acknowledgements}

感谢 [Marc Hoyois](https://hoyois.app.uni-regensburg.de/index.html) 邀请我在 Goodwillie Calculus Seminar 作报告。{{< thmref "lem-coinitial" >}} 中直接从偏序集出发的证明思路来自 [Yuchen Wu](https://sites.google.com/view/yuchen-wu/research)，在此特别致谢。原讲稿的英文校订得到了 Gemini 的帮助。

## 参考文献 {#references}

<ul class="refs">
<li id="ref-HA"><span class="ref-label">[HA]</span> <strong>Jacob Lurie</strong>. <em>Higher Algebra</em> (2017). <a href="https://www.math.ias.edu/~lurie/papers/HA.pdf#page=66">§1.2.4</a>, <a href="https://www.math.ias.edu/~lurie/papers/HA.pdf#page=685">§4.7.3</a>.</li>
<li id="ref-HTT"><span class="ref-label">[HTT]</span> <strong>Jacob Lurie</strong>. <em>Higher Topos Theory</em>. Annals of Mathematics Studies 170, Princeton University Press (2009). <a href="https://www.math.ias.edu/~lurie/papers/HTT.pdf">PDF</a>.</li>
<li id="ref-MNN"><span class="ref-label">[MNN]</span> <span id="ref-Mathew_2017"></span><strong>Akhil Mathew, Niko Naumann and Justin Noel</strong>. <em>Nilpotence and descent in equivariant stable homotopy theory</em>. Adv. Math. <strong>305</strong> (2017), 994–1084. <a href="https://arxiv.org/abs/1507.06869">arXiv:1507.06869</a>.</li>
<li id="ref-Mathew"><span class="ref-label">[Mathew]</span> <span id="ref-mathew2016galoisgroupstablehomotopy"></span><strong>Akhil Mathew</strong>. <em>The Galois group of a stable homotopy theory</em>. Adv. Math. <strong>291</strong> (2016), 403–541. <a href="https://arxiv.org/abs/1404.2156">arXiv:1404.2156</a>.</li>
</ul>

另见[《谱的基本观念》§9.2.1](/papers/notes/spectra-basic-ideas.pdf#page=136)。原讲稿还列出了以下参考资料：

<ul class="refs">
<li id="ref-kerodon"><span class="ref-label">[Kerodon]</span> <strong>Jacob Lurie</strong>. <a href="https://kerodon.net"><em>Kerodon</em></a>.</li>
<li id="ref-haine2025fullyfaithfulfunctorspushouts"><span class="ref-label">[HRS25]</span> <strong>Peter J. Haine, Maxime Ramzi and Jan Steinebrunner</strong>. <em>Fully faithful functors and pushouts of ∞-categories</em> (2025). <a href="https://arxiv.org/abs/2503.03916">arXiv:2503.03916</a>.</li>
<li id="ref-heyer20246functorformalismssmoothrepresentations"><span class="ref-label">[HM24]</span> <strong>Claudius Heyer and Lucas Mann</strong>. <em>6-Functor Formalisms and Smooth Representations</em> (2024). <a href="https://arxiv.org/abs/2410.13038">arXiv:2410.13038</a>.</li>
</ul>

[^talk]: 这篇笔记源自我于 2025 年 11 月 27 日在 Universität Regensburg 的 [Goodwillie Calculus Seminar](https://hoyois.app.uni-regensburg.de/WS26/calculus/index.html) 上的报告，原讲稿以 [PDF](/papers/notes/StableDoldKan.pdf) 形式保留。

[^1]: 采用同调编号，$\partial\colon C_n\to C_{n-1}$。这里的非负次指 $n\lt 0$ 时 $C_n=0$。
