---
title: "从二叉树到 Brown 运动"
slug: from-binomial-trees-to-brownian-motion
date: 2026-12-16
lastmod: 2026-12-17
isCJKLanguage: true
math: true
draft: false
description: "从对称重组二叉树上的 √Δt 扩散标度出发，借一致四阶矩界与 Prokhorov 紧性一步建立 Wiener 测度的存在性与 Donsker 不变性原理；进而推导二次变差 [B]ₜ = t、无穷总变差与处处不可微性，并由树上离散 Taylor 展开揭示 Itô 公式的雏形。"
tags:
  - 随机过程
  - 随机分析
  - Brown 运动
  - Donsker 不变性原理
  - 二次变差
categories:
  - 数学
ShowToc: true
TocOpen: false
comments: true
---

把区间 $[0,1]$ 等分成 $n$ 格、步长 $\Delta t=1/n$，每格抛一枚独立的均匀硬币 $\xi_k=\pm 1$，纵向跳变 $\pm\Delta x$。拿 $n=100$（$\Delta t=0.01$）试算一下：若按经典微积分取线性步长 $\Delta x=\Delta t=0.01$，终点方差塌成 $n(\Delta t)^2=0.01\to 0$；若取过粗的 $\Delta x=(\Delta t)^{1/4}\approx 0.316$，终点方差又膨胀到 $\sqrt{n}=10\to\infty$。要把终点方差稳在 $n(\Delta x)^2=1$，空间步长只能锁定为 $\Delta x=1/\sqrt{n}=\sqrt{\Delta t}$——在 $n=100$ 时，每过 $0.01$ 秒路径就已上下跳动 $\pm 0.1$，局部斜率高达 $\pm 10=\pm\sqrt{n}$。

当 $n\to\infty$ 时，这棵加密的重组二叉树不只是在 $t=1$ 处长出正态钟形曲线，更在连续路径空间 $C([0,1])$ 上收敛到 **Wiener 测度**，其坐标过程正是标准 **{{< wiki "brownian-motion" "Brown 运动" >}}**。一路走下去会依次撞上三道关口：为何仅靠中心极限定理的有限维收敛撑不起路径极值，必须引入路径空间上的紧性（Donsker 不变性原理）；为何极限路径处处连续却处处不可微，总变差发散而{{< wiki "quadratic-variation" "二次变差" >}} $[B]_t=t$ 确定性地留在有限值；以及这个留存的平方项如何击穿 Riemann–Stieltjes 积分，并在二叉树上提前露出 Itô 公式的二阶项 $\frac{1}{2}f''(B_t)\,\mathrm dt$。

下文固定概率空间 $(\Omega,\mathcal F,\mathbb P)$；在路径空间 $C([0,1])$ 上配备一致范数 $\|f\|_\infty\coloneqq\sup_{t\in[0,1]}|f(t)|$ 与 Borel $\sigma$-代数，记 $\Rightarrow$ 为弱收敛、$s\wedge t\coloneqq\min(s,t)$；对 $[0,t]$ 的分割 $\Pi=\{0=t_0\lt t_1\lt\cdots\lt t_N=t\}$，记其网径 $|\Pi|\coloneqq\max_{1\le i\le N}(t_i-t_{i-1})$。

## 重组二叉树上的 $\sqrt{\Delta t}$ 缩放与离散变差 {#binomial-scaling}

设 $\xi_1,\xi_2,\dots$ 为独立同分布的 Rademacher 随机变量（$\mathbb P(\xi_k=\pm 1)=\frac{1}{2}$），记部分和 $S_0=0$、$S_k=\sum_{j=1}^k\xi_j$。对任意 $n\ge 1$ 与标度指数 $\alpha\gt 0$，把格点 $t_k=k/n$ 上的值 $n^{-\alpha}S_k$ 线性插值，得到 $C([0,1])$ 中的连续随机折线
\[
    W^{(n,\alpha)}_t\;\coloneqq\;n^{-\alpha}\Bigl(S_{\lfloor nt\rfloor}+(nt-\lfloor nt\rfloor)\xi_{\lfloor nt\rfloor+1}\Bigr),\qquad t\in[0,1].
\]
当 $\alpha=1/2$ 时简记 $W^{(n)}\coloneqq W^{(n,1/2)}$，其树上格点增量为 $\Delta W^{(n)}_k\coloneqq W^{(n)}_{k/n}-W^{(n)}_{(k-1)/n}=\xi_k/\sqrt{n}$。

{{< proposition id="prop-scaling-dichotomy" title="扩散标度的唯一性与树上变差分化" >}}
1. **唯一非退化标度 $\alpha=1/2$**：若 $\alpha\gt 1/2$，则 $\mathbb E\bigl[\sup_{0\le t\le 1}|W^{(n,\alpha)}_t|^2\bigr]\le 4n^{1-2\alpha}\to 0$（一致均方塌缩为零）；若 $\alpha\lt 1/2$，则对任意 $t\in(0,1]$ 与 $M\gt 0$ 有 $\mathbb P(|W^{(n,\alpha)}_t|\le M)\to 0$（质量逃逸至无穷）；唯独 $\alpha=1/2$ 满足 $\operatorname{Var}(W^{(n)}_t)=\bigl(\lfloor nt\rfloor+(nt-\lfloor nt\rfloor)^2\bigr)/n\to t$ 且 $W^{(n)}_t\Rightarrow\mathcal N(0,t)$。
2. **树上变差分化**：在 $\alpha=1/2$ 下，沿网格 $\Pi_n=\{k/n\}_{k=0}^n$ 对**每一条样本路径**均有确定性等式
\[
    V_1\!\left(W^{(n)};[0,1]\right)=\sum_{k=1}^n\bigl|\Delta W^{(n)}_k\bigr|=\sqrt{n}\to+\infty,\qquad
    \sum_{k=1}^n\bigl(\Delta W^{(n)}_k\bigr)^2\equiv 1,\qquad
    \sum_{k=1}^n\bigl|\Delta W^{(n)}_k\bigr|^p=n^{1-p/2}\to 0\;\;(p\gt 2).
\]
{{< /proposition >}}

{{< proof >}}
当 $\alpha\gt 1/2$ 时，由分段线性性有 $\sup_{0\le t\le 1}|W^{(n,\alpha)}_t|=\max_{0\le k\le n}n^{-\alpha}|S_k|$；因为 $(S_k)$ 是鞅，Doob 的 $L^2$ 极大不等式立即给出 $\mathbb E\bigl[\max_{0\le k\le n}n^{-2\alpha}S_k^2\bigr]\le 4n^{-2\alpha}\mathbb E[S_n^2]=4n^{1-2\alpha}\to 0$。当 $\alpha\lt 1/2$ 时，对充分大的 $n$（使 $\lfloor nt\rfloor\ge 1$），把 $W^{(n,\alpha)}_t$ 写成 $\bigl(n^{-\alpha}\sqrt{\lfloor nt\rfloor}\bigr)\cdot\bigl(S_{\lfloor nt\rfloor}+(nt-\lfloor nt\rfloor)\xi_{\lfloor nt\rfloor+1}\bigr)/\sqrt{\lfloor nt\rfloor}$；后一因子由中心极限定理与 Slutsky 引理依分布收敛到 $\mathcal N(0,1)$（插值误差不超过 $\lfloor nt\rfloor^{-1/2}\to 0$），而 $Mn^\alpha/\sqrt{\lfloor nt\rfloor}\sim Mt^{-1/2}n^{\alpha-1/2}\to 0$，由于 $\mathcal N(0,1)$ 在原点无原子，立得 $\mathbb P(|W^{(n,\alpha)}_t|\le M)\to 0$。当 $\alpha=1/2$ 时，$\xi_{\lfloor nt\rfloor+1}$ 与 $S_{\lfloor nt\rfloor}$ 独立给出精确方差公式，中心极限定理与 Slutsky 引理给出 $W^{(n)}_t\Rightarrow\mathcal N(0,t)$。

至于变差，因为 $W^{(n)}$ 在每格 $[(k-1)/n,k/n]$ 上单调，它对**一切**分割取上确界所得的总变差恰好等于网格和 $\sum_{k=1}^n|\Delta W^{(n)}_k|=n\cdot n^{-1/2}=\sqrt{n}$。沿网格 $\Pi_n$，每步 $|\Delta W^{(n)}_k|^p\equiv n^{-p/2}$ 与硬币正反无关，求和即得 $n^{1-p/2}$（注意 $p=2$ 时恒等于 $1$ 的是网格平方和，若对任意分割取上确界，全向上路径在粗分割 $\{0,1\}$ 上已给出 $(W^{(n)}_1)^2=n$）。
{{< /proof >}}

对照一条 $C^1$ 光滑曲线 $x$（设 $|x'|\le M$）：其总变差 $V_1(x;[0,1])\le M\lt\infty$，而网格平方和 $\sum(\Delta x_k)^2\le M^2/n\to 0$。固定同一串硬币结果，换一下 $\alpha$，就能看到步长对整条路径和终点分布的影响。

{{< brownian-figure "scaling" >}}

## 路径紧性与 Donsker 不变性原理 {#existence-and-donsker}

把加密二叉树在极限里留下的特征提炼成公理，就得到连续时间标准 Brown 运动的定义。

{{< definition id="def-bm" title="标准 Brown 运动与 Wiener 测度" >}}
称实值随机过程 $B=(B_t)_{t\ge 0}$ 为**标准 Brown 运动**（standard Brownian motion），若满足：
1. $B_0=0$ 几乎必然成立；
2. 对任意 $0=t_0\lt t_1\lt\cdots\lt t_m$，增量 $B_{t_1}-B_{t_0},\dots,B_{t_m}-B_{t_{m-1}}$ 相互独立；
3. 对任意 $0\le s\lt t$，增量服从正态分布 $B_t-B_s\sim\mathcal N(0,t-s)$；
4. 样本路径 $t\mapsto B_t(\omega)$ 在 $[0,\infty)$ 上几乎必然连续。

等价地 $B$ 是均值为零、协方差函数为 $\operatorname{Cov}(B_s,B_t)=s\wedge t$ 的连续 Gauss 过程；它在路径空间 $C([0,1])$ 上诱导的 Borel 概率测度称为 **Wiener 测度** $\mu_W$ {{< cite Wie23 >}}。
{{< /definition >}}

在有限个固定时刻 $0=t_0\lt t_1\lt\cdots\lt t_m\le 1$ 上，逼近并不费劲。引入阶梯过程 $\widetilde W^{(n)}_t\coloneqq n^{-1/2}S_{\lfloor nt\rfloor}$：它在相邻区间 $[t_{j-1},t_j]$ 上的增量各自由互不相交的硬币块相加而成，严格相互独立，由一维中心极限定理联合依分布收敛到独立的 $\mathcal N(0,t_j-t_{j-1})$。因为 $\|W^{(n)}-\widetilde W^{(n)}\|_\infty\le n^{-1/2}\to 0$ 逐路径成立，Slutsky 引理立刻给出 $(W^{(n)}_{t_1},\dots,W^{(n)}_{t_m})$ 依分布收敛到 {{< thmref "def-bm" >}} 规定的有限维正态分布。

从有限个时刻的联合分布过渡到连续路径，还要解决两个问题。Kolmogorov 延拓定理给出的测度定义在 $\mathbb R^{[0,1]}$ 的乘积 $\sigma$-代数上，连续函数集 $C([0,1])$ 在其中不可测。即便一开始就取连续路径，固定若干个时刻来观察，仍然可能漏掉整条路径的最高点。

在 $[0,1/n]$ 上加一个三角形脉冲 $h_n(t)=\max(0,1-|2nt-1|)$。它在 $t=0$ 处为零，峰顶位于 $1/(2n)$。只要 $1/n$ 小于所有预先选定的正时刻，扰动后的 $X^{(n)}=W^{(n)}+3h_n$ 在每个观测点都与原游走重合，所以二者的有限维极限相同。

{{< brownian-figure "tightness" >}}

现在把观测量换成整条路径的最大值。折线的最大绝对值在格点上取得，对离散鞅应用 Kolmogorov 极大不等式，得到
\[
  \mathbb P\!\left(\max_t |W^{(n)}_t|\ge 2\right)
  \le \tfrac14\mathbb E[(W^{(n)}_1)^2]=\tfrac14.
\]
原游走的最大值有至少 $3/4$ 的概率低于 $2$。而在峰顶，第一步刚走了一半，$X^{(n)}_{1/(2n)}=3\pm 1/(2\sqrt n)$，无论硬币落在哪一面，最大值都超过了 $2$。

如果连峰顶的位置也随机选取，先固定时刻取期望，再找最大值，与先在每条路径上找到最大值再取期望，结果会差多少？

{{< breakable-proof "spike" >}}

要排除上面的窄脉冲，我们需要控制相隔很近的两个时刻之间的起伏。记连续模为 $\omega(h,\delta)=\sup_{|t-s|\le\delta}|h(t)-h(s)|$。对三角形脉冲，即使取 $\delta=1/(2n)$，仍有 $\omega(h_n,\delta)=1$，这族函数不等度连续。

对于随机折线，我们可以容许少量路径起伏很大。给定任意小的 $\varepsilon>0$，如果能找到同一个紧集，让每个 $n$ 的折线都以至少 $1-\varepsilon$ 的概率落在其中，就说这族分布具有**紧性**（tightness，常译胎紧性）。

$(C([0,1]),\|\cdot\|_\infty)$ 是 Polish 空间，且其 Borel $\sigma$-代数恰好由有限维柱集生成（故有限维分布唯一决定 Borel 概率测度）。按 **Prokhorov 定理**，概率测度族 $\{\mu_n\}$ 在 $C([0,1])$ 上弱相对紧，当且仅当它具有紧性。由于初值固定为 $W^{(n)}_0=0$，按 **Arzelà–Ascoli 定理**，只需一致控制随机折线的局部振幅（{{< cite Bil99 "Thm. 7.3" >}}）。下面用四阶矩估计控制每一层二进网格上的最大步幅，再把各层的估计加起来。

{{< lemma id="lem-kc-tightness" title="一致四阶矩界与 Kolmogorov–Chentsov 紧性" >}}
1. 对一切 $n\ge 1$ 与一切 $0\le s\le t\le 1$，对称二叉树折线 $W^{(n)}$ 满足一致四阶矩界
\[
    \mathbb E\!\left[\bigl|W^{(n)}_t-W^{(n)}_s\bigr|^4\right]\;\le\;3\,|t-s|^2.
\]
2. 设 $X$ 是 $[0,1]$ 上的连续过程，对常数 $C\gt 0$、$\alpha\ge 1$、$\beta\gt 0$ 满足 $\mathbb E[|X_t-X_s|^\alpha]\le C|t-s|^{1+\beta}$（$s,t\in[0,1]$）。则对任意 $\gamma\in(0,\beta/\alpha)$，$\gamma$-Hölder 半范数 $\|X\|_{C^\gamma}\coloneqq\sup_{0\le s\lt t\le 1}|X_t-X_s|/|t-s|^\gamma$ 满足
\[
    \bigl\|\,\|X\|_{C^\gamma}\,\bigr\|_{L^\alpha}\;\le\;\frac{2\,C^{1/\alpha}}{2^{\beta/\alpha-\gamma}-1}.
\]
特别地（取 $\alpha=4,\beta=1,C=3$ 与任意 $\gamma\in(0,1/4)$），$\{W^{(n)}\}$ 的分布族 $\{\mu_n\}$ 在 $C([0,1])$ 中紧 {{< cite KS91 "§2.4" >}} {{< cite RY99 "Ch. XIII, §1" >}}。
{{< /lemma >}}

{{< proof >}}
（1）在每格 $((i-1)/n,i/n)$ 上折线斜率为 $\sqrt{n}\,\xi_i$，积分即得 $W^{(n)}_t-W^{(n)}_s=n^{-1/2}\sum_{i=1}^n\alpha_i\xi_i$，其中重叠权重 $\alpha_i\coloneqq n\cdot\operatorname{len}\bigl([s,t]\cap[(i-1)/n,i/n]\bigr)\in[0,1]$ 满足 $\sum_{i=1}^n\alpha_i=n(t-s)$，因而 $\sum_{i=1}^n\alpha_i^2\le\sum_{i=1}^n\alpha_i=n(t-s)$。各步相互独立，奇次矩又为零，所以展开四次方再取期望，只剩单项的四次方和两项的平方乘积。当 $i\lt j$ 时，$i,i,j,j$ 有 $\binom{4}{2}=6$ 种排法。把归一化因子移到左边，就有
\[
    n^2\mathbb E\!\left[\bigl|W^{(n)}_t-W^{(n)}_s\bigr|^4\right]
    =\sum_i\alpha_i^4+6\sum_{i\lt j}\alpha_i^2\alpha_j^2
    =3\Bigl(\sum_i\alpha_i^2\Bigr)^2-2\sum_i\alpha_i^4
    \le 3n^2(t-s)^2.
\]
（注意二阶矩的指数只有 $1+\beta=1$ 即 $\beta=0$，不足以压过每层 $2^m$ 个区间之和；升到四阶矩才换来 $\beta=1\gt 0$，且常数 $3$ 正好与正态四阶矩 $\mathbb E[(B_t-B_s)^4]=3(t-s)^2$ 吻合。）

（2）记第 $m$ 层二进最大步幅 $M_m\coloneqq\max_{0\le j\lt 2^m}|X_{(j+1)2^{-m}}-X_{j2^{-m}}|$。用求和放缩最大值有 $\mathbb E[M_m^\alpha]\le 2^m\cdot C 2^{-m(1+\beta)}=C 2^{-m\beta}$，故 $\|M_m\|_{L^\alpha}\le C^{1/\alpha}2^{-m\beta/\alpha}$。对任意二进有理点 $s\lt t$，取 $k\ge 0$ 使 $2^{-(k+1)}\lt t-s\le 2^{-k}$，令 $u_1\coloneqq\lceil 2^{k+1}s\rceil 2^{-(k+1)}\le u_2\coloneqq\lfloor 2^{k+1}t\rfloor 2^{-(k+1)}$。因为 $0\le u_2-u_1\le 2\cdot 2^{-(k+1)}$，故 $|X_{u_2}-X_{u_1}|\le 2M_{k+1}$；把 $u_1-s\lt 2^{-(k+1)}$ 与 $t-u_2\lt 2^{-(k+1)}$ 各自写成二进制展开，得 $|X_{u_1}-X_s|\le\sum_{m\ge k+2}M_m$ 与 $|X_t-X_{u_2}|\le\sum_{m\ge k+2}M_m$，合并即有 $|X_t-X_s|\le 2\sum_{m\ge k+1}M_m$。同除以 $(t-s)^\gamma\gt 2^{-(k+1)\gamma}$ 并借 $X$ 的连续性延拓到全体 $s\lt t$，得 $\|X\|_{C^\gamma}\le 2\sum_{m=1}^\infty 2^{m\gamma}M_m$；在 $L^\alpha$ 中施用 Minkowski 不等式并求和几何级数即得所证界。

最后对 $W^{(n)}$，由 Arzelà–Ascoli 定理知 Hölder 闭球 $K_R\coloneqq\{f\in C([0,1]):f(0)=0,\,\|f\|_{C^\gamma}\le R\}$ 在 $C([0,1])$ 中紧；令 $C_\gamma\coloneqq\bigl(2\cdot 3^{1/4}/(2^{1/4-\gamma}-1)\bigr)^4$，Markov 不等式给出 $\sup_n\mathbb P(W^{(n)}\notin K_R)\le C_\gamma R^{-4}\to 0$，证毕。
{{< /proof >}}

不需要预先假定 Brown 运动已经存在，紧性与有限维收敛拼在一起，一步同时完成**存在性构造**与 **Donsker 不变性原理**。

{{< theorem id="thm-donsker" title="Wiener 测度的存在性与 Donsker 不变性原理" >}}
在 $(C([0,1]),\|\cdot\|_\infty)$ 上存在唯一的 Borel 概率测度 $\mu_W$ 使其坐标过程为 $[0,1]$ 上的标准 Brown 运动（将独立拷贝首尾拼接即得 $[0,\infty)$ 上的标准 Brown 运动），且在 $C([0,1])$ 中有弱收敛
\[
    W^{(n)}\;\Longrightarrow\;B
\]
{{< cite Wie23 >}} {{< cite Don51 >}} {{< cite Bil99 "Thm. 8.2" >}} {{< cite KS91 "§2.4" >}}。
{{< /theorem >}}

{{< proof >}}
由 {{< thmref "lem-kc-tightness" >}} 与 Prokhorov 定理，$\{\mu_n\}$ 的任意子列都存在弱收敛子列 $\mu_{n_j}\Rightarrow\mu$。有限维坐标投影在 $C([0,1])$ 上连续，故 $\mu$ 的有限维分布必与中心极限定理的有限维正态极限一致；同时 $\mu$ 支于 $C([0,1])$，自动保证了样本路径连续性，从而坐标过程给出 $[0,1]$ 上的标准 Brown 运动（令 $B_t\coloneqq\sum_{k=0}^{\lfloor t\rfloor-1}B^{(k)}_1+B^{(\lfloor t\rfloor)}_{t-\lfloor t\rfloor}$ 即可拼接出 $[0,\infty)$ 上的过程）。又因有限维分布唯一决定 $C([0,1])$ 上的 Borel 概率测度，所有子列极限均为同一个 $\mu_W$，于是整列弱收敛 $\mu_n\Rightarrow\mu_W$。
{{< /proof >}}

<span id="proof-tightness">回头看前面加了脉冲的游走。</span>在 $0$ 到 $1/(2n)$ 这段时间里，$X^{(n)}$ 至少上升 $3-1/(2\sqrt n)>2$。任取一个子列，这段时间都趋于零，起伏超过 $2$ 的概率却始终为 $1$。所以它没有紧的子列，证明中抽取弱收敛子列的那一步就做不到了。

借助连续映射定理，只要泛函 $\Phi\colon C([0,1])\to\mathbb R$ 在 $\|\cdot\|_\infty$ 下连续，就有 $\Phi(W^{(n)})\Rightarrow\Phi(B)$——例如路径最大值 $\max_{0\le t\le 1}W^{(n)}_t\Rightarrow\max_{0\le t\le 1}B_t$，这正是下方折叠栏里反射原理的来源。

<details class="bm-aside" id="aside-levy-ciesielski">
<summary>二进中点构造（Lévy–Ciesielski）、反射原理与一般有限方差步长</summary>

若希望在**同一个**概率空间上逐路径加密二叉树而不必借助弱收敛，Lévy 与 Ciesielski 给出了经典的二进中点构造（{{< cite Lev48 >}} {{< cite KS91 "§2.3" >}} {{< cite MP10 "§1.2" >}}）：先取 $B_0=0$、$B_1=Z_0\sim\mathcal N(0,1)$ 并线性插值；在第 $k\ge 0$ 代，将每个二进子区间 $[(j-1)2^{-k},j2^{-k}]$（$j=1,\dots,2^k$）的中点 $(2j-1)2^{-(k+1)}$ 加上独立正态扰动 $\mathcal N(0,2^{-(k+2)})$，等价于沿 Schauder 帐篷基展开 $B_t=Z_0 t+\sum_{k=0}^\infty\sum_{j=1}^{2^k}Z_{k,j}s_{k,j}(t)$（其中 $Z_{k,j}\sim\mathcal N(0,1)$ 独立同分布，帐篷高 $2^{-(k+2)/2}$）。由正态尾估计与 Borel–Cantelli 引理，级数在 $[0,1]$ 上几乎必然一致收敛，而 $L^2([0,1])$ 中 Haar 小波基的 Parseval 等式立刻给出 $\operatorname{Cov}(B_s,B_t)=\langle\mathbf 1_{[0,s]},\mathbf 1_{[0,t]}\rangle_{L^2}=s\wedge t$。

就 Donsker 定理本身而言，有两条经典延展。其一，在对称随机游走上把首次达到整数 $a\ge 1$ 之后的路径上下翻折，得到精确双射 $\mathbb P(\max_{0\le k\le n}S_k\ge a)=2\mathbb P(S_n\gt a)+\mathbb P(S_n=a)$；对任意 $x\gt 0$ 取 $a=\lceil x\sqrt{n}\rceil$ 并用 {{< thmref "thm-donsker" >}} 取极限，无需强 Markov 性即得 $\max_{0\le t\le 1}B_t\stackrel{d}{=}|B_1|$。其二，定理名为“不变性原理”，是因为步长 $\xi_k$ 不必取 $\pm 1$：上述四阶矩论证直接适用于一切零均值、单位方差且 $\mathbb E[\xi_1^4]\lt\infty$ 的独立同分布步长（仅将常数 $3$ 换为 $\max(3,\mathbb E[\xi_1^4])$）；借助截断与极大不等式，完整 Donsker 定理只需有限正方差 $0\lt\operatorname{Var}(\xi_1)=\sigma^2\lt\infty$ 即可保证 $W^{(n)}/\sigma\Rightarrow B$（{{< cite Bil99 "Thm. 8.2" >}}）。

</details>

## 二次变差与样本路径的粗糙性 {#qv-and-roughness}

回到第一节在二叉树上看到的现象：$V_1(W^{(n)};[0,1])=\sqrt{n}\to\infty$ 而网格平方和恒为 $1$。取完极限后，标准 Brown 运动完整继承了这两面性格——直接由独立正态增量与样本路径连续性即可算出。

{{< theorem id="thm-qv" title="Brown 运动的二次变差与无穷总变差" >}}
固定 $t\gt 0$ 及 $[0,t]$ 上任意确定性分割列 $\Pi_m=\{0=t_0^{(m)}\lt\cdots\lt t_{N_m}^{(m)}=t\}$ 满足 $|\Pi_m|\to 0$，记平方增量和 $Q_{\Pi_m}(B;[0,t])\coloneqq\sum_{i=1}^{N_m}(B_{t_i^{(m)}}-B_{t_{i-1}^{(m)}})^2$。则：
1. $Q_{\Pi_m}(B;[0,t])\xrightarrow{L^2} t$，且满足定量界 $\mathbb E\bigl[(Q_{\Pi_m}(B;[0,t])-t)^2\bigr]\le 2t\,|\Pi_m|$；称极限 $[B]_t\coloneqq t$ 为 $B$ 的**二次变差**（quadratic variation）。
2. 若进一步满足 $\sum_{m=1}^\infty|\Pi_m|\lt\infty$（例如二进分割 $|\Pi_m|=2^{-m}t$），则 $Q_{\Pi_m}(B;[0,t])\to t$ 几乎必然成立。
3. 几乎必然地，$B$ 在**每个**非退化闭区间 $[a,b]\subset[0,\infty)$ 上的总变差均为 $V_1(B;[a,b])=+\infty$ {{< cite LG16 "Ch. 2" >}} {{< cite MP10 "Thm. 1.35" >}}。
{{< /theorem >}}

{{< proof >}}
（1）记 $\Delta B_i\coloneqq B_{t_i^{(m)}}-B_{t_{i-1}^{(m)}}\sim\mathcal N(0,\Delta t_i)$，它们相互独立且 $\mathbb E[(\Delta B_i)^2]=\Delta t_i$、$\operatorname{Var}((\Delta B_i)^2)=3(\Delta t_i)^2-(\Delta t_i)^2=2(\Delta t_i)^2$。由独立性立得
\[
    \mathbb E\!\left[\bigl(Q_{\Pi_m}(B;[0,t])-t\bigr)^2\right]
    =\sum_{i=1}^{N_m}\operatorname{Var}\!\left((\Delta B_i)^2\right)
    =2\sum_{i=1}^{N_m}(\Delta t_i)^2
    \le 2t\,|\Pi_m|\longrightarrow 0.
\]
（2）由 Chebyshev 不等式，$\sum_{m=1}^\infty\mathbb P(|Q_{\Pi_m}-t|\gt\varepsilon)\le 2t\varepsilon^{-2}\sum_{m=1}^\infty|\Pi_m|\lt\infty$，按 Borel–Cantelli 引理立得几乎必然收敛。

（3）对任意有理区间 $[q_1,q_2]$ 及其二进分割列 $\Pi_m$，有 $Q_{\Pi_m}(B;[q_1,q_2])\le\omega\bigl(B,2^{-m}(q_2-q_1)\bigr)\,V_1(B;[q_1,q_2])$。由（2）左端几乎必然收敛到 $q_2-q_1\gt 0$，而样本路径一致连续迫使连续模趋于 $0$，从而 $V_1(B;[q_1,q_2])=+\infty$ 几乎必然成立。对全体可数有理对 $q_1\lt q_2$ 取交，即覆盖所有区间 $[a,b]$。
{{< /proof >}}

此处有一个不能混淆的界线：$[B]_t=t$ 是沿**确定性**加密分割列的极限，而非对一切（可依赖样本路径的）分割取上确界。事实上当 $p\gt 2$ 时，$\gamma$-Hölder 连续性（$\gamma\gt 1/p$）保证 $\sup_\Pi\sum|\Delta B_i|^p\lt\infty$ 几乎必然成立；但在临界指标 $p=2$ 处，若允许分割偷看路径，就会有 $\sup_\Pi Q_\Pi(B;[0,t])=+\infty$ 几乎必然成立（证明见下方折叠栏）。

二次变差给出了 $1/2$ 这一精确粗糙度标尺；下面把样本路径的 Hölder 临界性与处处不可微一并证清。

{{< theorem id="thm-regularity" title="样本路径的 Hölder 临界性与处处不可微" >}}
几乎必然地，标准 Brown 运动的样本路径 $t\mapsto B_t$ 满足：
1. 对**一切** $\gamma\in(0,1/2)$，在 $[0,\infty)$ 上局部 $\gamma$-Hölder 连续；
2. 在任意非退化区间 $[a,b]\subset[0,\infty)$ 上**不**满足 $1/2$-Hölder 连续；
3. 在 $[0,\infty)$ 上**处处不可微** {{< cite DEK61 >}} {{< cite MP10 "Thm. 1.30" >}} {{< cite KS91 "§2.9" >}}。
{{< /theorem >}}

{{< proof >}}
（1）对任意整数 $k\ge 2$，正态偶次矩给出 $\mathbb E[|B_t-B_s|^{2k}]=(2k-1)!!\,|t-s|^k$。将 $u\mapsto B_{Tu}$ 缩回 $[0,1]$ 并调用 {{< thmref "lem-kc-tightness" >}}（2）（取 $\alpha=2k$、$\beta=k-1\ge 1$），对递增序列 $\gamma_k\coloneqq\frac{1}{2}-\frac{1}{k}\lt\frac{k-1}{2k}$（$k\ge 3$）即有 $\|B\|_{C^{\gamma_k}([0,T])}\lt\infty$ 几乎必然成立；对可数多个 $k\ge 3,T\in\mathbb N$ 取交，结合 Hölder 空间对指标的包含关系（$\gamma\le\gamma_k$ 时 $C^{\gamma_k}([0,T])\subset C^\gamma([0,T])$）便覆盖全部 $\gamma\in(0,1/2)$。

（2）在 $[0,1]$ 上，$Z_j\coloneqq\sqrt{n}(B_{j/n}-B_{(j-1)/n})$（$j=1,\dots,n$）是独立标准正态变量，故 $\mathbb P(\|B\|_{C^{1/2}([0,1])}\le M)\le\mathbb P(\max_{1\le j\le n}|Z_j|\le M)=\mathbb P(|Z_1|\le M)^n\to 0$（$n\to\infty$）。对 $M\in\mathbb N$ 取并得 $\|B\|_{C^{1/2}([0,1])}=+\infty$ 几乎必然成立；同理对全体有理区间 $[q_1,q_2]$ 取交。

（3）沿用 Dvoretzky–Erdős–Kakutani 的三步论证，在 $[0,1]$ 上检验（借助 $B|_{[0,2]}$）。若 $B$ 在某点 $s\in[0,1]$ 处可微，则存在整数 $M,N\ge 1$，使得对一切 $n\ge\max(N,4)$ 与 $0\le t-s\le 4/n$ 均有 $|B_t-B_s|\le M|t-s|$。取 $k\coloneqq\lfloor ns\rfloor+1\in\{1,\dots,n+1\}$，对 $j=1,2,3$，端点 $(k+j-1)/n$ 与 $(k+j)/n$ 均落在 $[s,s+4/n]\subset[0,2]$ 内，于是三角不等式给出
\[
    \bigl|B_{(k+j)/n}-B_{(k+j-1)/n}\bigr|\;\le\;M\frac{j+1}{n}+M\frac{j}{n}\;\le\;\frac{7M}{n}\qquad(j=1,2,3).
\]
这三段增量为独立的 $\mathcal N(0,1/n)$，且对标准正态变量有 $\mathbb P(|Z|\le a)\le\frac{2a}{\sqrt{2\pi}}\lt a$。记 $A_{M,N}$ 为“对一切 $n\ge\max(N,4)$ 均存在满足上述三步界的 $k\in\{1,\dots,n+1\}$”这一事件，由并界得
\[
    \mathbb P(A_{M,N})\;\le\;(n+1)\Bigl(\frac{7M}{\sqrt{n}}\Bigr)^3=(7M)^3\frac{n+1}{n^{3/2}}\xrightarrow{\;n\to\infty\;}0.
\]
于是 $\mathbb P(\bigcup_{M,N}A_{M,N})=0$；将区间平移至 $[m,m+1]$（$m\ge 0$）并取并即证遍及 $[0,\infty)$。
{{< /proof >}}

固定一个格点 $t$，换一条路径，左右两幅图里哪些量会变？再切到「放大」，观察同一条 $4096$ 步随机游走在 $[0,1/c]$ 上的起伏。若把横纵两个方向都放大 $c$ 倍，光滑曲线会靠近切线，随机游走的终点标准差却增至 $\sqrt c$。把纵向的放大倍数改成 $\sqrt c$，就能看到 Brown 运动的自相似性在离散模型里的表现。

{{< brownian-figure "roughness" >}}

<details class="bm-aside" id="aside-modulus-partitions">
<summary>Lévy 连续模、重对数律与为何全分割上确界 $\sup_\Pi Q_\Pi(B)=+\infty$</summary>

{{< thmref "thm-regularity" >}} 说明 $1/2$ 是精确的 Hölder 临界指数，而跨越临界线的对数修正由两条经典定理精确刻画：在整体 $[0,1]$ 上，**Lévy 连续模**（{{< cite MP10 "Thm. 1.14" >}}）给出 $\lim_{h\downarrow 0}\sup_{0\le s\lt t\le 1,\,t-s\le h}|B_t-B_s|/\sqrt{2h\log(1/h)}=1$ 几乎必然成立；而在单个固定点 $t_0$ 处，**Khintchine 重对数律**（{{< cite KS91 "§2.9" >}}）给出稍缓的局部振幅 $\limsup_{h\downarrow 0}(B_{t_0+h}-B_{t_0})/\sqrt{2h\log\log(1/h)}=1$ 几乎必然成立。

至于分割方式对二次变差的影响：沿嵌套加密分割列，反向鞅收敛无需 $\sum|\Pi_m|\lt\infty$ 即可保证 $Q_{\Pi_m}\to t$ 几乎必然成立（{{< cite MP10 "Thm. 1.35" >}}）。若允许分割依赖样本路径，情形截然相反：固定 $t\in[0,1)$ 与 $M\in\mathbb N$，独立二进事件 $\{(B_{t+2^{-k}}-B_{t+2^{-k-1}})^2\gt 4M\cdot 2^{-k}\}$ 拥有正的常概率 $\mathbb P(Z^2\gt 8M)\gt 0$（由 $(a-b)^2\le 2a^2+2b^2$，此时 $h\in\{2^{-k},2^{-k-1}\}$ 至少其一满足 $(B_{t+h}-B_t)^2\gt Mh$）；由 Borel–Cantelli 引理、对 $M\in\mathbb N$ 取交与 Fubini 定理，几乎必然地对 Lebesgue 几乎处处的 $t\in[0,1)$ 都有 $\limsup_{h\downarrow 0}(B_{t+h}-B_t)^2/h=+\infty$。对区间族 $\{[t,t+h]\subset[0,1]:(B_{t+h}-B_t)^2\gt Mh\}$ 施用 Vitali 覆盖定理，可挑出有限个互不相交子区间使长度和大于 $1/2$，将其端点补全成 $[0,1]$ 的分割 $\Pi$ 立得 $Q_\Pi(B;[0,1])\gt M/2$。令 $M\to\infty$ 即证 $\sup_\Pi Q_\Pi(B;[0,1])=+\infty$ 几乎必然成立（{{< cite RY99 "Ch. I, §2" >}}）。这直接解释了为何随机分析里的二次变差不能像 Jordan 总变差那样定义为全分割上确界。

</details>

## Riemann–Stieltjes 积分的失效与 Itô 公式的离散雏形 {#rs-failure-and-ito-germ}

总变差发散意味着路径 $t\mapsto B_t$ 几乎必然不诱导任何有限带号 Borel 测度；按 Banach–Steinhaus 一致有界原理，逐路径的 Riemann–Stieltjes 积分 $\int_0^t f\,\mathrm dB$ 不可能对全体 $f\in C([0,t])$ 存在。更尖锐的反常甚至不需要泛函分析，直接算 $\int_0^t B_s\,\mathrm dB_s$ 就会当场露馅。

取 $[0,t]$ 上任意网径趋于零的确定性分割列 $\Pi_m$，再取插值参数 $\theta\in[0,1]$，在每小段 $[t_{i-1},t_i]$ 上用分点高度 $(1-\theta)B_{t_{i-1}}+\theta B_{t_i}$ 乘以增量 $\Delta B_i\coloneqq B_{t_i}-B_{t_{i-1}}$。恒等式 $\bigl((1-\theta)a+\theta b\bigr)(b-a)=\frac{1}{2}(b^2-a^2)+(\theta-\frac{1}{2})(b-a)^2$ 逐项求和并套用 {{< thmref "thm-qv" >}}（1），立刻给出
\[
    I^{(m)}_\theta(t)\;\coloneqq\;\sum_{i=1}^{N_m}\Bigl((1-\theta)B_{t_{i-1}}+\theta B_{t_i}\Bigr)\Delta B_i
    \;=\;\frac{1}{2}B_t^2+\Bigl(\theta-\frac{1}{2}\Bigr)Q_{\Pi_m}(B;[0,t])
    \;\xrightarrow{\;L^2\;}\;\frac{1}{2}B_t^2+\Bigl(\theta-\frac{1}{2}\Bigr)t.
\]
当 $\theta$ 从 $0$ 滑到 $1$ 时，极限连续地偏移了一整段 $(\theta-\frac{1}{2})[B]_t$，因此经典的 Riemann–Stieltjes 积分极限根本不存在。两个端点和中心点各代表一条迥异的微积分路线：取左端点 $\theta=0$（**{{< wiki "ito-integral" "Itô 积分" >}}**）得到 $\frac{1}{2}B_t^2-\frac{1}{2}t$，它偏离经典链式法则 $-\frac{1}{2}t$，却只看当前信息而不偷看未来增量 $\Delta B_i$，于是期望为零且保鞅性，并对任意平方可积的非预期阶梯过程 $H$ 给出正交的离散 **Itô 等距**：
\[
    \mathbb E\!\left[\biggl(\sum_{i=1}^{N_m} H_{t_{i-1}}\Delta B_i\biggr)^2\right]
    \;=\;\sum_{i=1}^{N_m}\mathbb E\!\left[H_{t_{i-1}}^2\right]\Delta t_i.
\]
相对地取中点 $\theta=1/2$（**Stratonovich 积分**）得到 $\frac{1}{2}B_t^2$，保住了经典链式法则，代价是提前偷看了 $B_{t_i}$、失去零均值与鞅结构（$\mathbb E[\frac{1}{2}B_t^2]=\frac{1}{2}t\neq 0$）；取右端点 $\theta=1$ 则比左端点整整多出一次二次变差 $+t$。

{{< brownian-figure "ito" >}}

平方项还解释了为什么取样时刻会改变期望。假如决定这一步的系数时，已经知道了这一步的涨跌，把系数提到条件期望外的那一步还成立吗？

{{< breakable-proof "predictable" >}}

最后把视线拉回开篇的重组二叉树，看 Itô 公式如何在有限步上就已经成型。对任意 $f\in C^3_b(\mathbb R)$（函数及至三阶导数连续有界）与 $t\in[0,1]$，记 $m\coloneqq\lfloor nt\rfloor$、$t_k\coloneqq k/n$。在 $W^{(n)}$ 上对每步作二阶 Taylor 展开，并代入确定性恒等式 $(\Delta W^{(n)}_k)^2\equiv 1/n$：
\[
    f\!\left(W^{(n)}_{m/n}\right)-f(0)
    \;=\;\sum_{k=1}^{m}f'\!\left(W^{(n)}_{t_{k-1}}\right)\Delta W^{(n)}_k
        +\frac{1}{2}\sum_{k=1}^{m}f''\!\left(W^{(n)}_{t_{k-1}}\right)\frac{1}{n}
        +\sum_{k=1}^{m}R^{(n)}_k,
\]
其中三阶余项满足 $\bigl|\sum_{k=1}^{m}R^{(n)}_k\bigr|\le\frac{1}{6}\|f'''\|_\infty\sum_{k=1}^m|\Delta W^{(n)}_k|^3\le\frac{t\|f'''\|_\infty}{6\sqrt{n}}\to 0$。因为在每个格段 $[(k-1)/n,k/n]$ 上 $|W^{(n)}_s-W^{(n)}_{t_{k-1}}|\le n^{-1/2}$，左端端点误差满足 $\bigl|f(W^{(n)}_{m/n})-f(W^{(n)}_t)\bigr|\le\|f'\|_\infty n^{-1/2}\to 0$，且二阶 Riemann 和与 $\frac{1}{2}\int_0^t f''(W^{(n)}_s)\,\mathrm ds$ 之差不超过 $\frac{t}{2}\|f'''\|_\infty n^{-1/2}+\frac{1}{2n}\|f''\|_\infty\to 0$。移项后对一致连续泛函 $w\mapsto f(w(t))-f(w(0))-\frac{1}{2}\int_0^t f''(w(s))\,\mathrm ds$ 结合 {{< thmref "thm-donsker" >}}、连续映射定理与 Slutsky 引理，纯靠二叉树就得到梯度被积函数的弱极限：
\[
    \sum_{k=1}^{\lfloor nt\rfloor}f'\!\left(W^{(n)}_{t_{k-1}}\right)\Delta W^{(n)}_k
    \;\Longrightarrow\;
    f(B_t)-f(0)-\frac{1}{2}\int_0^t f''(B_s)\,\mathrm ds.
\]
这里能直接用弱收敛，是因为 Taylor 恒等式把随机和改写成了路径的连续泛函。对一般的适应过程 $H$，我们不能指望积分关于路径的一致范数连续。构造 Itô 积分时，可以用上面的等距关系，把阶梯过程的积分按 $L^2$ 极限延拓到平方可积的可预测过程。连续时间的 **Itô 公式** $\mathrm df(B_t)=f'(B_t)\,\mathrm dB_t+\frac12 f''(B_t)\,\mathrm dt$ 见 {{< cite LG16 "Ch. 4–5" >}}。

<span id="proof-zero">如果允许系数提前读出当步的涨跌，</span>在 $n$ 步对称树上取 $H_i=\Delta W_i$，就有
\[
   \max_i |H_i|=\frac1{\sqrt n}\longrightarrow 0,
   \qquad
   \sum_{i=1}^n H_i\Delta W_i=\sum_{i=1}^n \frac1n=1.
\]
这正是面积图里那 $n$ 个角块。把随机和的平方展开，对角项合计只有 $1/n$，其余的 $1-1/n$ 全来自交叉项。可预测性原本保证这些交叉项的期望为零。

## 参考文献 {#references}

<ul class="refs">
  <li id="ref-Bil99">
    <span class="ref-label">[Bil99]</span>
    <strong>Patrick&nbsp;Billingsley</strong>.
    <em>Convergence of Probability Measures</em>, 2nd ed.
    Wiley Series in Probability and Statistics, John Wiley &amp; Sons, New York, 1999.
  </li>

  <li id="ref-Don51">
    <span class="ref-label">[Don51]</span>
    <strong>Monroe&nbsp;D.&nbsp;Donsker</strong>.
    <em>An invariance principle for certain probability limit theorems</em>.
    Memoirs of the American Mathematical Society, No. 6, 1951, 1–12.
  </li>

  <li id="ref-DEK61">
    <span class="ref-label">[DEK61]</span>
    <strong>Aryeh&nbsp;Dvoretzky</strong>,
    <strong>Paul&nbsp;Erdős</strong>,
    and <strong>Shizuo&nbsp;Kakutani</strong>.
    <em>Nonincrease everywhere of the Brownian motion process</em>.
    In <em>Proceedings of the Fourth Berkeley Symposium on Mathematical Statistics and Probability</em>, Vol. II, University of California Press, 1961, 103–116.
  </li>

  <li id="ref-KS91">
    <span class="ref-label">[KS91]</span>
    <strong>Ioannis&nbsp;Karatzas</strong>
    and <strong>Steven&nbsp;E.&nbsp;Shreve</strong>.
    <em>Brownian Motion and Stochastic Calculus</em>, 2nd ed.
    Graduate Texts in Mathematics 113, Springer, New York, 1991.
  </li>

  <li id="ref-LG16">
    <span class="ref-label">[LG16]</span>
    <strong>Jean-François&nbsp;Le&nbsp;Gall</strong>.
    <em>Brownian Motion, Martingales, and Stochastic Calculus</em>.
    Graduate Texts in Mathematics 274, Springer, Cham, 2016.
  </li>

  <li id="ref-Lev48">
    <span class="ref-label">[Lev48]</span>
    <strong>Paul&nbsp;Lévy</strong>.
    <em>Processus Stochastiques et Mouvement Brownien</em>.
    Gauthier-Villars, Paris, 1948.
  </li>

  <li id="ref-MP10">
    <span class="ref-label">[MP10]</span>
    <strong>Peter&nbsp;Mörters</strong>
    and <strong>Yuval&nbsp;Peres</strong>.
    <em>Brownian Motion</em>.
    Cambridge Series in Statistical and Probabilistic Mathematics 30, Cambridge University Press, 2010.
  </li>

  <li id="ref-RY99">
    <span class="ref-label">[RY99]</span>
    <strong>Daniel&nbsp;Revuz</strong>
    and <strong>Marc&nbsp;Yor</strong>.
    <em>Continuous Martingales and Brownian Motion</em>, 3rd ed.
    Grundlehren der mathematischen Wissenschaften 293, Springer, Berlin, 1999.
  </li>

  <li id="ref-Wie23">
    <span class="ref-label">[Wie23]</span>
    <strong>Norbert&nbsp;Wiener</strong>.
    <em>Differential-space</em>.
    Journal of Mathematics and Physics 2, 1923, 131–174.
  </li>
</ul>
