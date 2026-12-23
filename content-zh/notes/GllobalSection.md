---
title: "作为层化的层上同调"
slug: sheaf-cohomology-as-sheafification
date: 2025-12-27
lastmod: 2026-12-20
isCJKLanguage: true
math: true
draft: false
description: "在经典导出范畴里，射影直线上的一个非零态射限制到两张标准仿射图上都成了零，黏合时究竟漏掉了什么？从导出层化看层上同调，并建立拟凝聚模的 Zariski 与忠实平坦下降。"
tags:
  - 下降
  - Barr–Beck–Lurie
  - 高阶范畴论
  - 高阶代数
  - 层上同调
categories:
  - 数学
ShowToc: true
TocOpen: false
comments: true
---

设 $\mathcal F$ 是概形 $X$ 上的 Abel 群层。将每个开集 $W$ 上的截面置于零次，便得到取值于导出 $\infty$-范畴 $\mathsf D(\mathbb Z)$ 的预层
\[
    P_{\mathcal F}(W)=\mathcal F(W)[0].
\]
既然 $\mathcal F$ 已经是普通意义下的层，题目里还有什么要{{< wiki "sheafification" "层化" >}}的？考察由两个开集构成的覆盖 $X=U\cup V$，并定义限制差映射
\[
    \delta\colon \mathcal F(U)\oplus\mathcal F(V)\longrightarrow\mathcal F(U\cap V),
    \qquad \delta(s_U,s_V)=s_U|_{U\cap V}-s_V|_{U\cap V}.
\]
在 Abel 群范畴中，沿交集对 $\mathcal F(U)$ 与 $\mathcal F(V)$ 作拉回得到 $\ker\delta$，普通层条件正说明它同构于 $\mathcal F(X)$。改在稳定 $\infty$-范畴 $\mathsf D(\mathbb Z)$ 中作同一拉回，所得对象则是 $\delta$ 的同伦纤维，可写为集中在上同调次数 $0$ 和 $1$ 的两项复形
\[
    \bigl[\,\mathcal F(U)\oplus\mathcal F(V)
       \xrightarrow{\delta}\mathcal F(U\cap V)\,\bigr].
\]
它在零次保留 $\ker\delta\simeq\mathcal F(X)$，一次则是 $\operatorname{coker}\delta$。普通层条件只保证交集上相等的局部截面能够唯一黏合，并不要求 $\delta$ 满射：交集上的每个截面都能写成两侧限制之差吗？[^course]

## 射影直线上的扭曲层 {#twisting-sheaf}

设 $k$ 是域。承接[《从方程的解到拟凝聚模》](/zh/notes/from-equations-to-quasi-coherent-modules/#twisting-sheaves)中的点函子观点，我们在 $X=\mathbb P^1_k$ 上考察线丛 $\mathcal F=\mathcal O_X(-2)$。为衔接开篇覆盖记号并避免与截面 $s_U,s_V$ 混淆，此处将两张标准仿射图记为 $U,V$，商线坐标改记为 $a_0,a_1$。对任意交换 $k$-代数 $A$，$X$ 的一个 $A$-点 $x=[a_0:a_1]$ 由一条商线（quotient line）
\[
    q\colon A^2\twoheadrightarrow L,\qquad a_i=q(e_i)
\]
的同构类给出，其中 $L$ 是可逆 $A$-模。按[《函子式代数几何》注 4.6.2 的约定](/papers/notes/AG-zh.pdf#page=165)，$\mathcal O_X(1)(x)=L$，由此令
\[
    \mathcal F(x)=\mathcal O_X(-2)(x)
    =\Hom_A(L^{\otimes 2},A).
\]
沿环同态 $A\to B$ 作基变换得到的点 $x_B$ 对应于商线 $B^2\twoheadrightarrow L\otimes_A B$；因 $L$ 可逆，有典范同构 $\mathcal F(x_B)\simeq\mathcal F(x)\otimes_A B$。在开集上给出 $\mathcal F$ 的截面，就是为落入其中的每个 $A$-点 $x$ 指定一个与基变换相容的泛函。

在 $a_0$ 生成 $L$ 的仿射开集 $U=\Spec k[t]$ 上有 $a_1=t a_0$，在 $a_1$ 生成 $L$ 的仿射开集 $V=\Spec k[u]$ 上有 $a_0=u a_1$。分别取满足 $\eta_i(a_i\otimes a_i)=1$ 的泛函 $\eta_0,\eta_1$ 作为 $\mathcal F$ 在两张图上的基（即对偶基的平方）。在交集 $U\cap V$ 上，$u=t^{-1}$ 且 $a_1\otimes a_1=t^2(a_0\otimes a_0)$，因此 $\eta_1=t^{-2}\eta_0$。

既然在交集 $U\cap V$ 上 $a_0$ 与 $a_1$ 同为基，令 $\omega(a_0\otimes a_1)=1$ 便定义了一个截面
\[
    \omega=t^{-1}\eta_0=u^{-1}\eta_1.
\]
为检验 $\omega$ 是否落在 $\delta$ 的像中，将限制差统一写成 $\eta_0$ 的倍数：
\[
    \delta\bigl(f(t)\eta_0,g(u)\eta_1\bigr)
    =\bigl(f(t)-t^{-2}g(t^{-1})\bigr)\eta_0.
\]
来自 $U$ 的项涵盖所有非负次幂，来自 $V$ 的项涵盖次数不超过 $-2$ 的幂，二者互不相交且恰好漏掉 $\omega$ 对应的 $t^{-1}$。因此 $\ker\delta=0$ 而 $\operatorname{coker}\delta=k\cdot[\omega]$：若 $P_{\mathcal F}$ 满足导出层条件，它在 $X$ 上就必须拥有这个非零一次上同调，可按定义 $P_{\mathcal F}(X)=\mathcal F(X)[0]=0$。

由此可见 $P_{\mathcal F}$ 确实还需经过一次导出层化。然而层化会整体改写预层，为何这里只需修正 $X$ 上的取值，而 $U,V$ 与 $U\cap V$ 上的取值却能保持不变？这三个开集都是仿射的；对拟凝聚模而言，仿射性足以保证高阶上同调消失，下文就来建立这一消失定理。

## 导出层化与整体截面 {#the-thesis-cohomology--sheafification--global-sections}

记 $L_X$ 为小 Zariski 景 $X_{\mathrm{Zar}}$ 上取值于 $\mathsf D(\mathbb Z)$ 的层化函子。

{{< proposition id="prop-cohomology-sheafification" title="导出层化给出导出截面" >}}
对概形 $X$ 上任意 Abel 群层 $\mathcal F$ 与任意开集 $W\subset X$，导出截面 $\Gamma(W,\mathcal F)$（沿用同伦编号，记 $H^i(W,\mathcal F)=\pi_{-i}\Gamma(W,\mathcal F)$）满足自然等价
\[
    \Gamma(W,\mathcal F)\simeq (L_XP_{\mathcal F})(W).
\]
{{< /proposition >}}

层化后 $L_XP_{\mathcal F}$ 的上同调**层**仍集中在零次并还原 $\mathcal F$，但对具体开集 $W$ 求值所得复形 $(L_XP_{\mathcal F})(W)$ 依然可以出现高阶上同调。

{{< proof title="与内射消解的比较" >}}
取 $\mathcal F$ 的一个内射消解（injective resolution）$\mathcal F\to I^\bullet$，我们来验证预层 $W\mapsto I^\bullet(W)$ 满足导出下降。记 $\mathbb Z[W]$ 为 $W$ 上常值层 $\mathbb Z$ 的零延拓，它满足 $\Hom(\mathbb Z[W],\mathcal G)=\mathcal G(W)$。对 $W$ 的任一开覆盖，将 Čech 脉（Čech nerve）各项换成对应零延拓的直和，便得到 $\mathbb Z[W]$ 的一个消解；正合性可在茎上检验，任选一个含该点的覆盖成员即可给出收缩。对该消解应用 $\Hom(-,I^q)$，便知每个内射层 $I^q$ 的增广 Čech 复形正合；因 $I^\bullet$ 有下界，逐行正合性蕴含整体化等价。

自然映射 $P_{\mathcal F}\to I^\bullet(-)$ 诱导各次上同调层的同构。层化保持上同调下界，而在有下界范围内等价可由上同调层检测，由此得到 $L_XP_{\mathcal F}\simeq I^\bullet(-)$。在开集 $W$ 上求值即还原通常的导出截面。
{{< /proof >}}

将 {{< thmref "prop-cohomology-sheafification" >}} 应用于开篇的两开集覆盖 $X=U\cup V$，导出层条件给出 **Mayer–Vietoris** 同伦拉回方块
{{< tikzcd width="270" alt="X 上的导出截面是 U 与 V 上的导出截面在交集上所作的同伦拉回" >}}
\Gamma(X, \mathcal{F}) \ar[r] \ar[d] \ar[dr, phantom, very near start, "\lrcorner"] & \Gamma(U, \mathcal{F}) \ar[d] \\
\Gamma(V, \mathcal{F}) \ar[r] & \Gamma(U \cap V, \mathcal{F}).
{{< /tikzcd >}}
取其长正合列的一段，得到
\[
    0\longrightarrow\operatorname{coker}\delta
    \xrightarrow{\partial} H^1(X,\mathcal F)
    \longrightarrow H^1(U,\mathcal F)\oplus H^1(V,\mathcal F).
\]

### 经典导出范畴中的态射下降 {#descent-for-morphisms}

回到射影直线 $X=\mathbb P^1_k$ 与 $\mathcal F=\mathcal O_X(-2)$：两张图上各给一个零态射，它们能黏成几个整体态射？记 $\mathcal D(W)$ 为 $\mathcal O_W$-模层的导出 $\infty$-范畴，$h\mathcal D(W)$ 为其同伦范畴（经典导出范畴）。经由自然同构
\[
    H^1(X,\mathcal F)\simeq
    \Hom_{h\mathcal D(X)}(\mathcal O_X,\mathcal F[1]),
\]
前文 Mayer–Vietoris 长正合列中的非零类 $\alpha=\partial[\omega]$ 对应一个非零态射 $\mathcal O_X\to\mathcal F[1]$，它限制到两张标准仿射图 $U$ 与 $V$ 上均化为零。于是 $0$ 与 $\alpha$ 构成了同一对局部零态射的两种不同黏合；即使固定源与靶，态射的黏合也不唯一，因此取值于普通范畴的预层 $W\mapsto h\mathcal D(W)$ 不满足 Zariski 下降（Zariski descent）。

要分辨这两种黏合，须考察未截断的映射空间
\[
    M(W)=\Map_{\mathcal D(W)}(\mathcal O_W,\mathcal F|_W[1])
        \simeq\Omega^\infty\bigl(\Gamma(W,\mathcal F)[1]\bigr),
\]
其中 $\Omega^\infty$ 取稳定对象的底层空间，保留其全部非负次同伦群（即 $\pi_k(\Omega^\infty E)\simeq\pi_k(E)$，$k\ge 0$），而 $[1]$ 为纬悬（$\pi_{k+1}(E[1])\simeq\pi_k(E)$）。移位 $[1]$ 是等价，$\Omega^\infty$ 是右伴随，两者都保拉回。因此 Mayer–Vietoris 方块把 $M(X)$ 写成 $M(U)$ 与 $M(V)$ 在 $M(U\cap V)$ 上的同伦拉回：在 $U$ 与 $V$ 上都取零态射后，还须在交集 $U\cap V$ 上指定一条从零到零的同伦，即以零为基点的环路。

由 $\pi_1(M(W),0)\simeq\pi_0\Gamma(W,\mathcal F)=\mathcal F(W)$ 可知，交集上的截面 $\omega$ 恰好给出一个环路类：沿常值环路黏合得到零态射，沿 $\omega$ 黏合则得到 $\alpha$。若一个整体态射在两张图上都零同伦，改动两边选取的零同伦会使交集上的环路类相差一个 $\delta(s_U,s_V)$，这正对应正合列中的 $\operatorname{coker}\delta$。一旦在每个开集上先取 $\pi_0 M(W)=H^1(W,\mathcal F)$，交集上的环路信息便随之抹去。

{{< math-experiment "gluing" >}}

### 导出 Čech 复形 {#derived-cech}

对一般开覆盖 $\mathfrak U=(U_i)_{i\in I}$，记 $U_{i_0\ldots i_p}=U_{i_0}\cap\cdots\cap U_{i_p}$，将各个多重交上的导出截面排成余单纯对象
\[
    C^p(\mathfrak U,\mathcal F)=
    \prod_{i_0,\ldots,i_p}\Gamma(U_{i_0\ldots i_p},\mathcal F).
\]
导出层条件写作 $\Gamma(X,\mathcal F)\simeq\mathrm{Tot}\,C^\bullet(\mathfrak U,\mathcal F)$，右端称为<strong>{{< wiki "cech-cohomology" "导出 Čech 复形" >}}</strong>，其中整体化（totalisation）$\mathrm{Tot}$ 是沿单形范畴 $\mathbb{\Delta}$ 取极限。

<span id="rmk-naive-cech"></span>若在整体化之前先将每个交集上的导出截面截断至 $H^0$，便得到经典意义下的**朴素 Čech 复形**。只要所有多重交上的高阶上同调消失，这一截断逐项无损；一般情形下则会丢失信息——例如只用开集 $X$ 自身构成平凡覆盖 $\{X\}$ 时，朴素 Čech 复形仅给出 $\mathcal F(X)[0]$，而导出 Čech 复形仍给出完整的 $\Gamma(X,\mathcal F)$。

同一观点也直接刻画了**导出直像**：给定概形态射 $f\colon Y\to X$ 与 $Y$ 上的层 $\mathcal G$，由于开覆盖的逆像仍是开覆盖，预层 $W\mapsto\Gamma(f^{-1}W,\mathcal G)$ 本身已满足导出下降，从而导出直像按逆像逐开集给出
\[
    \Gamma(W,f_\ast\mathcal G)\simeq\Gamma(f^{-1}W,\mathcal G).
\]
取 $W=X$ 即得{{< wiki "global-sections" "整体截面" >}}等价，经典高阶直像 $R^if_\ast\mathcal G$ 则是将预层 $W\mapsto H^i(f^{-1}W,\mathcal G)$ 层化所得的同伦层 $\pi_{-i}(f_\ast\mathcal G)$。

## 拟凝聚模的仿射下降 {#quasi-coherent-sheaves-are-sheaves}

<span id="conventions"></span>下文省去导出函子前的 $\mathrm R$，所有极限、余极限与张量积均取导出版本。对连合（connective，即 $\pi_{\lt 0}=0$）$\mathbb E_\infty$-环 $R$，记 $\mathrm{Mod}_R$ 为 $R$-模谱的稳定 $\infty$-范畴，$\Hom_R(M,N)$ 为其导出映射谱。若 $R$ 是普通交换环，可将 $\mathrm{Mod}_R$ 直接读作 $\mathsf D(R)$；在谱情形下，主开集与局部化 $A_f$ 仍由 $\pi_0 A$ 控制。

在 $\Spec R$ 上，给定 $R$-模 $M$，它在主开集 $D(f)$ 上取值为 $M\otimes_R R_f$。改用基变换的语言，对任意连合 $R$-代数 $A$（即底层 $\mathbb E_\infty$-环连合的交换 $R$-代数）均可定义
\[
    \mathcal F_M(A)=M\otimes_R A,
\]
即先沿 $R\to A$ 作纯量扩张（extension of scalars），再经纯量限制（restriction of scalars）视作 $R$-模。这给出大仿射 Zariski 景 $(\mathrm{Aff}/\Spec R)_{\mathrm{Zar}}$ 上的预层（此处允许仿射谱概形），其中 $\Spec A$ 的有限主开覆盖由 $\pi_0 A$ 中生成单位理想的一族元素 $f_1,\ldots,f_r$ 给出。

{{< theorem id="thm-qcoh-sheaf" title="拟凝聚模是 Zariski 层" >}}
对任意连合 $\mathbb E_\infty$-环 $R$ 与任意 $M\in\mathrm{Mod}_R$，预层 $\mathcal F_M$ 满足 Zariski 下降：对每个连合 $R$-代数 $A$ 及每个有限主开覆盖 $(D(f_i))_i$，都有自然等价
\[
    M\otimes_R A \xrightarrow{\;\sim\;}
    \lim_{[p]\in\mathbb{\Delta}}\prod_{i_0,\ldots,i_p}
    \bigl(M\otimes_R A_{f_{i_0}\cdots f_{i_p}}\bigr).
\]
{{< /theorem >}}

{{< corollary id="cor-affine-vanishing" title="仿射概形上的消失定理" >}}
设 $R$ 是普通交换环，$M$ 是普通 $R$-模。则
\[
    \Gamma(\Spec R,\widetilde M)\simeq M[0],
    \qquad H^i(\Spec R,\widetilde M)=0\quad(i\gt 0).
\]
{{< /corollary >}}

{{< proof >}}
将 {{< thmref "thm-qcoh-sheaf" >}} 中的层限制到小景的主开基上。因局部化平坦，$M[0]\otimes_R R_f\simeq M_f[0]$，忘掉 $R$-模结构即得 $P_{\widetilde M}$ 在主开基上的取值。遗忘函子保持极限，故 $P_{\widetilde M}$ 在该基上已满足导出下降；又因主开集构成 $\Spec R$ 的拓扑基且每个主开集拟紧，小景上的层化只依赖预层在基上的取值，从而保留这些取值。特别地取 $f=1$ 即得结论。
{{< /proof >}}

若先接受 {{< thmref "thm-qcoh-sheaf" >}}，可直接跳至[射影直线上的一阶上同调](#projective-line)完成开篇例子的计算。

为证明 {{< thmref "thm-qcoh-sheaf" >}}，我们将有限主开覆盖合为单个环映射 $A\to S=\prod_{i=1}^r A_{f_i}$：各局部化平坦且乘积有限，主开集覆盖 $\Spec A$，故该映射{{< wiki "faithfully-flat" "忠实平坦" >}}。记 $N=M\otimes_R A$，由局部化的张量积公式，$(p+1)$ 重交上的截面乘积恰好是
\[
    N\otimes_A S^{\otimes_A(p+1)}.
\]
证明于是归结为刻画何时能由这列模的整体化恢复 $N$。

## 忠实平坦下降 {#faithfully-flat-descent}

### 可下降代数 {#descendable-algebras}

当 $N$ 本身带有 $S$-模结构时，让第一个 $S$ 因子作用在 $N$ 上便给出额外的余退化映射（类似交换代数中将相邻因子相乘给出的收缩同伦），直接收缩整个增广余单纯对象。怎样才能把这个论证推广到任意 $A$-模上？

沿用 Mathew 的抽象框架，设 $\mathcal C$ 是稳定可表现对称幺半 $\infty$-范畴，其张量积对每个变量分别保持余极限（目标情形即 $\mathcal C=\mathrm{Mod}_A$）。

{{< definition id="def-descendable" title="厚张量理想与可下降代数" >}}
<span id="def-thick-tensor-ideal"></span>对 $\mathcal C$ 中的交换代数 $B\in\mathrm{CAlg}(\mathcal C)$，由 $B$ 生成的**厚张量理想**（thick tensor ideal）$\langle B\rangle$ 定义为包含 $B$ 且对有限极限、有限余极限、回缩及与任意对象作张量积封闭的最小全子范畴。若张量单位 $\mathbf 1$ 属于 $\langle B\rangle$，则称 $B$ **可下降**（descendable）{{< cite "mathew-galois" "Def. 3.18" >}}。
{{< /definition >}}

回到 $S=\prod_{i=1}^r A_{f_i}$。每个 $A_{f_i}$ 都是 $S$ 作为 $A$-模的回缩，因而属于 $\langle S\rangle$。令
\[
    \begin{gathered}
        K_i = \operatorname{fib}(A\to A_{f_i}), \\
        E_j = K_1\otimes_A\cdots\otimes_A K_j, \\
        E_0 = A.
    \end{gathered}
\]
在任一 $f_i$ 处局部化时，$K_i$ 消失从而整个张量积 $E_r$ 消失；因为 $f_1,\ldots,f_r$ 在 $\pi_0 A$ 中生成单位理想，每个同伦群 $\pi_q E_r$ 作为 $\pi_0 A$-模在各 $f_i$ 处局部化均为零，故必为零，从而 $E_r=0$。另一方面余纤维列
\[
    E_j\longrightarrow E_{j-1}\longrightarrow E_{j-1}\otimes_A A_{f_j}
\]
的右端始终落在 $\langle S\rangle$ 中。从 $E_r=0$ 倒推至 $E_0=A$，即证 $S$ 作为 $A$-代数可下降。

剩下的障碍在于，整体化 $\mathrm{Tot}$ 是无穷极限，与任意对象作张量积未必能与之交换。为此先考察余单纯对象 $Y^\bullet$ 的部分整体化
\[
    T_n(Y^\bullet)=\mathrm{Tot}_{\le n}Y^\bullet
        =\lim_{[p]\in\mathbb{\Delta}_{\le n}}Y^p,
\]
随 $n$ 增大构成逆向塔 $\cdots\to T_2\to T_1\to T_0$（由非空面偏序集 $\mathcal P_\ast([n])\to\mathbb{\Delta}_{\le n}$ 的共首性，每一步确实归结为有限极限，见[《稳定 Dold–Kan 对应与下降》](/zh/notes/stable-doldkan-and-descent/#coinitial)）。

{{< definition id="def-pro-constant" title="pro-常值" >}}
若部分整体化逆向塔 $\{T_n(Y^\bullet)\}_n$ 在逆向塔范畴 $\mathrm{Pro}(\mathcal C)$ 中等价于取值为 $Y$ 的常值塔，就称 $Y^\bullet$ 以 $Y$ 为值 **pro-常值**（pro-constant）。
{{< /definition >}}

在 $\mathrm{Pro}(\mathcal C)$ 中，从逆向塔 $\{X_m\}$ 到 $\{Y_n\}$ 的映射空间为 $\lim_n\operatorname*{colim}_m\Map_{\mathcal C}(X_m,Y_n)$：对每个目标阶 $n$ 只需从某个充分高的源阶 $m$ 给出相容映射。因此 pro-常值塔不必在任何有限阶稳定——例如每一项取同一非零对象、所有转移映射均为零的逆向塔，虽然没有任何转移映射是等价，但任一阶段上的恒等映射在预复合一步转移映射后即化为零，因而在 $\mathrm{Pro}(\mathcal C)$ 中等价于零。

{{< lemma id="lem-pro-constant" title="pro-常值性的两条基本性质" >}}
<span id="ex-split-pro-constant"></span><span id="ex-tensor-pro-constant"></span>在 $\mathcal C$ 中有如下性质：
1. 若增广余单纯对象 $Y^{-1}\to Y^\bullet$ 分裂（即带有与余单纯算子相容的额外余退化映射），则 $Y^\bullet$ 以 $Y^{-1}$ 为值 pro-常值 {{< cite "mathew-galois" "Ex. 3.11" >}}。
2. 若 $Y^\bullet$ 以 $Y$ 为值 pro-常值，则对任意 $Z\in\mathcal C$，$Y^\bullet\otimes Z$ 以 $Y\otimes Z$ 为值 pro-常值，且自然映射诱导等价
\[
    (\mathrm{Tot}\,Y^\bullet)\otimes Z
    \xrightarrow{\;\sim\;}\mathrm{Tot}(Y^\bullet\otimes Z),
\]
其中 $\mathrm{Tot}\,Y^\bullet\simeq Y$ {{< cite "mathew-galois" "Ex. 3.13" >}}。
{{< /lemma >}}

{{< proof >}}
对（1），额外余退化映射使 $Y^{-1}\to T_n(Y^\bullet)$ 经由 $T_n(Y^\bullet)\to Y^0\xrightarrow{s^{-1}}Y^{-1}$ 具有回缩，并令每步转移映射 $T_{n+1}(Y^\bullet)\to T_n(Y^\bullet)$ 经由该回缩与增广在 $Y^{-1}$ 处分解。单个阶段 $T_n(Y^\bullet)$ 未必等价于 $Y^{-1}$，但差异在前进一步转移后即被消去，由此给出 pro-等价 $\mathrm{const}(Y^{-1})\xrightarrow{\sim}\{T_n(Y^\bullet)\}_n$。对（2），$-\otimes Z$ 正合故保持定义各 $T_n$ 的有限极限，逐项作用于 pro-等价即知 $Y^\bullet\otimes Z$ 以 $Y\otimes Z$ 为值 pro-常值；再对 pro-等价取极限，即得 $\mathrm{Tot}\,Y^\bullet\simeq Y$ 与 $(\mathrm{Tot}\,Y^\bullet)\otimes Z\simeq Y\otimes Z\simeq\mathrm{Tot}(Y^\bullet\otimes Z)$。
{{< /proof >}}

记 $B$ 的 Amitsur 对象为 $B^\bullet$，其中 $B^p=B^{\otimes(p+1)}$，余面映射插入单位，余退化映射乘合相邻因子（对 $A\to S$ 而言，张量 $N$ 后即得前文的 $N\otimes_A S^{\otimes_A(p+1)}$）。

{{< theorem id="thm-mathew-procon" title="Mathew 的 pro-常值刻画" >}}
$B\in\mathrm{CAlg}(\mathcal C)$ 可下降，当且仅当增广 $\mathbf 1\to B^\bullet$ 诱导 pro-等价
\[
    \mathrm{const}(\mathbf 1)\xrightarrow{\;\sim\;}
    \{T_n(B^\bullet)\}_n.
\]
见 {{< cite "mathew-galois" "Prop. 3.20" >}}。
{{< /theorem >}}

{{< proof >}}
考察使 $\mathrm{const}(Z)\to\{T_n(Z\otimes B^\bullet)\}_n$ 成为 pro-等价的全部对象 $Z$。部分整体化正合，故这类对象对有限极限、有限余极限与回缩封闭，结合 {{< thmref "lem-pro-constant" >}}（2）可知它们构成厚张量理想。取 $Z=B$ 时，将最左两个 $B$ 因子相乘给出分裂，由 {{< thmref "lem-pro-constant" >}}（1）知该理想包含 $B$；若 $B$ 可下降，它必然也包含 $\mathbf 1$。

反过来从逆向塔到常值对象 $\mathbf 1$ 的逆映射由某个有限阶段的映射 $T_n(B^\bullet)\to\mathbf 1$ 表示。它与增广的复合是恒等映射，使 $\mathbf 1$ 成为 $T_n(B^\bullet)$ 的回缩；而 $T_n(B^\bullet)$ 由 $B$ 的张量幂取有限极限构成，属于 $\langle B\rangle$，故 $\mathbf 1\in\langle B\rangle$。
{{< /proof >}}

### 拟凝聚模 Zariski 下降的证明 {#proof-of-the-main-theorem}

现在可以直接完成 {{< thmref "thm-qcoh-sheaf" >}} 的证明。固定连合 $R$-代数 $A$ 与有限主开覆盖 $(D(f_i))_i$。前文已经证明 $S=\prod_i A_{f_i}$ 作为 $A$-代数可下降。将 {{< thmref "thm-mathew-procon" >}} 用于 $S$，再借由 {{< thmref "lem-pro-constant" >}}（2）与 $N=M\otimes_R A$ 作张量积，便得等价
\[
    N\xrightarrow{\;\sim\;}
    \lim_{[p]\in\mathbb{\Delta}}\bigl(N\otimes_A S^{\otimes_A(p+1)}\bigr).
\]
由于乘积有限，张量积逐项分配给出
\[
    S^{\otimes_A(p+1)}\simeq
    \prod_{i_0,\ldots,i_p} A_{f_{i_0}\cdots f_{i_p}}.
\]
在此等价下，余面映射插入单位恰好对应向多重交作限制，于是上式正是 $\mathcal F_M$ 在 $\Spec A$ 上所需的 Zariski 下降等价。

### 模范畴的下降 {#descent-for-module-categories}

前面是从已有的整体模 $N$ 出发，限制到覆盖片后再将其拼回；若只给出一族局部模与相容的{{< wiki "descent-datum" "下降数据" >}}，能否唯一重构出整体模 $N$？这需要整个模范畴的下降定理。

{{< theorem id="thm-mathew-bbl" title="Mathew 的模范畴下降" >}}
若 $B\in\mathrm{CAlg}(\mathcal C)$ 可下降，则基变换诱导范畴等价
\[
    \mathcal C\xrightarrow{\;\sim\;}
    \lim_{[p]\in\mathbb{\Delta}}\mathrm{Mod}_{B^{\otimes(p+1)}}(\mathcal C).
\]
见 {{< cite "mathew-galois" "Prop. 3.22" >}}。
{{< /theorem >}}

{{< proof >}}
对自由模函子 $F(Z)=B\otimes Z$ 及其右伴随遗忘函子应用 Barr–Beck–Lurie 余单子下降判别法——只需验证 $F$ 保守，且保持所有 $F$-分裂余单纯对象的整体化。若 $B\otimes Z=0$，则使 $W\otimes Z=0$ 的对象 $W$ 构成包含 $B$ 的厚张量理想；因 $B$ 可下降，取 $W=\mathbf 1$ 即得 $Z=0$，再由 $F$ 正合推知 $F$ 保守。

再设 $F(Y^\bullet)$ 可延拓为分裂增广余单纯对象。使 $W\otimes Y^\bullet$ 为 pro-常值的对象 $W$ 同样构成厚张量理想（常值 pro-对象对有限极限、有限余极限与回缩封闭，张量积封闭性由 {{< thmref "lem-pro-constant" >}}（2）给出）。由 {{< thmref "lem-pro-constant" >}}（1），该理想包含 $B$，从而包含 $\mathbf 1$。因此 $Y^\bullet$ 本身 pro-常值，再应用一次 {{< thmref "lem-pro-constant" >}}（2）即知 $F$ 保持其整体化。结合基变换满足 Beck–Chevalley 条件且遗忘函子创建极限并检测等价，由 Barr–Beck–Lurie 余单子下降判别法 {{< cite "lurie-ha" "Cor. 4.7.5.3" >}} 即得定理中的极限等价。
{{< /proof >}}

借助稳定 Dold–Kan 对应与 Adams 塔从部分整体化塔和幂零性角度审视可下降性，以及另一条不经 pro-对象证明余单子性的路径，见[《稳定 Dold–Kan 对应与下降》](/zh/notes/stable-doldkan-and-descent/#chap:application)。

### 忠实平坦映射的可下降性 {#faithfully-flat-maps-are-descendable}

对一般的忠实平坦映射 $R\to S$，不再有一族主开集可供逐个消去，但仍可沿用反复张量纤维的思路。记唯一纤维为 $K=\operatorname{fib}(R\to S)$；不同于前文迫使 $E_r=0$，要使 $R$ 成为某个余纤维的回缩，无需 $K^{\otimes m}$ 本身消失，只需映射 $K^{\otimes m}\to R$ 零同伦。

{{< definition id="def-flat-ff" title="平坦与忠实平坦" >}}
设 $R$ 是连合 $\mathbb E_\infty$-环。若 $-\otimes_R M$ 是 $t$-正合的（即保持各次同伦群的集中区间），则称连合 $R$-模 $M$ **平坦**——即 $\pi_0 M$ 是平坦 $\pi_0 R$-模，且对每个 $i$，典范映射
\[
    \pi_i R\otimes_{\pi_0 R}\pi_0 M\longrightarrow\pi_i M
\]
都是同构。若 $S$ 作为 $R$-模平坦，且 $\pi_0 R\to\pi_0 S$ 在经典意义下忠实平坦，则称连合 $\mathbb E_\infty$-环之间的映射 $R\to S$ **忠实平坦**。
{{< /definition >}}

下文记 $\operatorname{Ext}^i_R(M,N)=\pi_{-i}\Hom_R(M,N)$；对连合 $R$-模 $M,N$，有 $\pi_0(M\otimes_R N)\simeq\pi_0 M\otimes_{\pi_0 R}\pi_0 N$。为控制零同伦出现的阶数，须对**模**（而非代数）的表现基数施加限制。对非负整数 $n$，若一个普通模存在生成元与关系个数均严格小于 $\aleph_n$ 的表现，就称它是 **$\aleph_n$-可呈的**（$\aleph_n$-presentable）；例如 $n=0$ 对应有限表现，$n=1$ 对应至多可数表现。

{{< lemma id="lem-flat-ext" title="Lurie 的平坦模 Ext 消失引理" >}}
设 $M$ 是平坦 $R$-模，且 $\pi_0 M$ 作为 $\pi_0 R$-模是 $\aleph_n$-可呈的。则对任意连合 $R$-模 $N$，
\[
    \operatorname{Ext}^m_R(M,N)=0\qquad(m\gt n).
\]
见 {{< cite "lurie-sag" "Lemma D.3.3.7" >}}。
{{< /lemma >}}

借助这一消失引理，将 $K$ 写成余纤维 $C=\cofib(R\to S)$ 的平移 $C[-1]$，便可由基数界迫使某次张量幂 $K^{\otimes m}\to R$ 零同伦，进而将 $R$ 表现为回缩。

{{< theorem id="thm-ff-descent" title="带大小假设的忠实平坦下降" >}}
设 $R\to S$ 是连合 $\mathbb E_\infty$-环之间的忠实平坦映射。若存在有限的 $n$ 使 $\pi_0 S$ 作为 $\pi_0 R$-模是 $\aleph_n$-可呈的，则 $S$ 作为 $R$-代数可下降，因而
\[
    \mathrm{Mod}_R\xrightarrow{\;\sim\;}
    \lim_{[p]\in\mathbb{\Delta}}\mathrm{Mod}_{S^{\otimes_R(p+1)}}.
\]
参见 {{< cite "lurie-sag" "Prop. D.3.3.1" >}}。
{{< /theorem >}}

{{< proof >}}
记 $\rho\colon K\to R$ 为纤维映射，$C=\cofib(R\to S)$。先验证 $C$ 平坦：沿 $R\to S$ 作基变换后，$S\to S\otimes_R S$ 由乘法分裂，于是 $C\otimes_R S$ 是平坦 $S$-模 $S\otimes_R S$ 的回缩。由于
\[
    \pi_i(P\otimes_R S)\simeq
    \pi_i P\otimes_{\pi_0 R}\pi_0 S
\]
对任意 $R$-模 $P$ 成立，忠实平坦基变换检测各次同伦群的消失，因此可在基变换后检验 $-\otimes_R C$ 的 $t$-正合性（此处确实需要忠实性：例如平坦映射 $\mathbb Z\to\mathbb Q$ 的余纤维 $\mathbb Q/\mathbb Z$ 便不平坦）。

由 $K\simeq C[-1]$ 得 $K^{\otimes m}\simeq C^{\otimes m}[-m]$（张量积均在 $R$ 上取）；记 $\rho^{(m)}$ 为 $\rho$ 的 $m$ 次张量幂，其同伦类落在
\[
    [K^{\otimes m},R]\simeq
    \operatorname{Ext}^m_R(C^{\otimes m},R).
\]
模 $\pi_0 C$ 由 $\pi_0 S$ 添上一条关系 $1_S=0$ 得到；逐因子张量生成元并施加原有关系，便为 $\pi_0(C^{\otimes m})$ 构造出一个生成元与关系个数均小于 $\aleph_n$ 的表现。又因 $C^{\otimes m}$ 仍平坦，{{< thmref "lem-flat-ext" >}} 表明当 $m\gt n$ 时 $\rho^{(m)}$ 零同伦。

最后将 $\rho^{(m+1)}$ 分解为
\[
    K^{\otimes(m+1)}\xrightarrow{\rho\otimes\mathrm{id}}
    K^{\otimes m}\xrightarrow{\rho^{(m)}}R,
\]
得到余纤维列
\[
    K^{\otimes m}\otimes_R S\longrightarrow
    \cofib(\rho^{(m+1)})\longrightarrow
    \cofib(\rho^{(m)}).
\]
从 $\cofib(\rho)=S$ 出发归纳，所有 $\cofib(\rho^{(m)})$ 均落在 $\langle S\rangle$ 中。一旦 $m\gt n$，$\rho^{(m)}$ 零同伦给出
\[
    \cofib(\rho^{(m)})\simeq R\oplus K^{\otimes m}[1],
\]
取回缩即得 $R\in\langle S\rangle$。模范畴的下降等价随即由 {{< thmref "thm-mathew-bbl" >}} 推出。
{{< /proof >}}

回到有限主开覆盖的情形，{{< thmref "thm-ff-descent" >}} 也提供了 $A\to\prod_i A_{f_i}$ 可下降的另一条证明：每个局部化 $\pi_0(A_f)$ 作为 $\pi_0 A$-模均有可数表现（生成元 $e_j$ 代表 $f^{-j}$，关系为 $fe_{j+1}=e_j$，$j\ge 0$），有限乘积仍具可数表现，故取 $n=1$ 即可；相比之下，前文的直接证明绕过了 $\operatorname{Ext}$ 消失引理与基数限制。

## 朴素 Čech 复形与层上同调 {#naïve-čech-as-a-special-case}

回到普通概形上的 Abel 群层 $\mathcal F$。只要固定开覆盖 $\mathfrak U$ 的每个非空有限多重交 $W$ 上都有 $H^q(W,\mathcal F)=0$（$q\gt 0$），导出 Čech 复形中的各项 $\Gamma(W,\mathcal F)$ 便可替换为 $\mathcal F(W)[0]$，从而由朴素 Čech 复形直接算得层上同调。

{{< corollary id="cor-naive-cech-separated" title="分离概形上的仿射覆盖" >}}
设 $X$ 是分离概形，$\mathfrak U$ 是仿射开覆盖，$\mathcal F$ 是{{< wiki "quasi-coherent-sheaf" "拟凝聚层" >}}。则
\[
    \check H^i(\mathfrak U,\mathcal F)
    \xrightarrow{\;\sim\;} H^i(X,\mathcal F)\qquad(i\ge 0).
\]
{{< /corollary >}}

{{< proof >}}
两个仿射开集的交是它们乘积沿对角态射 $X\to X\times X$ 的拉回；由分离性，这是仿射概形的闭子概形，因而仍为仿射。归纳知每个有限多重交均仿射，由 {{< thmref "cor-affine-vanishing" >}} 高阶上同调全部消失。于是整体化退化为普通截面构成的余单纯 Abel 群所对应的上链复形。参见 [Stacks Project, Tag 01XD](https://stacks.math.columbia.edu/tag/01XD)。
{{< /proof >}}

这一无圈条件也可直接从 **Cartan–Leray 谱序列**读出：对普通层，导出 Čech 复形诱导第一象限谱序列
\[
    E_1^{p,q}=\prod_{i_0,\ldots,i_p}H^q(U_{i_0\ldots i_p},\mathcal F)
    \ \Longrightarrow\ H^{p+q}(X,\mathcal F),
\]
其中 $d_1$ 为限制映射的交错和，第 $q$ 行正是预层 $W\mapsto H^q(W,\mathcal F)$ 的 Čech 复形。若先将该预层层化，$q\gt 0$ 的各行会全部消失，尽管它们在具体交集上未必为零；而在仿射消失（或一般无圈假设）下，尚未层化时所有 $q\gt 0$ 的行就已经在各个交集上归零。

### 射影直线上的一阶上同调 {#projective-line}

回到 $X=\mathbb P^1_k$ 与 $\mathcal F=\mathcal O_X(-2)$。由 {{< thmref "cor-naive-cech-separated" >}}，两张标准仿射图 $U,V$ 给出的朴素 Čech 复形（其交错子复形即开篇的两项复形）已经精确计算了层上同调：
\[
    H^1(X,\mathcal O_X(-2))
    \simeq\frac{k[t,t^{-1}]\,\eta_0}{(k[t]+t^{-2}k[t^{-1}])\,\eta_0}
    =k\cdot[\omega].
\]
连接同态 $\partial$ 因而成为同构，两张图上零态射的全体黏合方式与 $k$ 一一对应，沿 $c\omega$ 黏合恰好得到 $c\alpha$。

更一般地，把扭曲换成 $\mathcal O_X(-2m)$（$m\ge 1$），一旦离开仿射概形，非零的一阶上同调会怎样挡住局部原像拼成整体截面？

{{< breakable-proof "cech" >}}

从微分形式的观点看，由 $du=-t^{-2}dt$ 可知两张图上的赋值 $\eta_0\mapsto dt$ 与 $\eta_1\mapsto -du$ 在交集上相容，给出同构 $\mathcal O_X(-2)\simeq\Omega^1_{X/k}$，而定义 $\omega(a_0\otimes a_1)=1$ 的泛函正好对应对数微分 $dt/t$。

再对照 Cartan–Leray 谱序列：在平凡覆盖 $\{X\}$ 下，$\alpha$ 位于 $E_2^{0,1}$ 项，先截断至 $H^0$ 会将其抹去；换用两张仿射图后，同一类移入 $E_2^{1,0}$ 项，次数 $1$ 完全由 Čech 方向承载，因而仅凭交集上的普通截面 $\omega$ 即可表示。

## 与局部环化空间的比较 {#connection-with-the-locally-ringed-space-picture}

从点函子观点出发，为每个仿射探针 $x\colon\Spec A\to X$ 指定相容的导出模 $M(x)\in\mathrm{Mod}_A$，便得到稳定 $\infty$-范畴
\[
    \mathsf D_{\mathrm{qc}}(X)\simeq
    \lim_{(\Spec A\to X)\in(\mathrm{Aff}/X)^{\mathrm{op}}}\mathrm{Mod}_A,
\]
其中环同态 $A\to B$ 诱导的转移函子为导出纯量扩张 $M\mapsto M\otimes_A B$。对普通概形 $X$，由模范畴的 Zariski 下降（{{< thmref "thm-mathew-bbl" >}}），该极限等价于仅沿 $X$ 的仿射开子概形所取的极限；将仿射开集上的标准 $t$-结构沿开覆盖黏合，便得到该 $t$-结构的心（由零次对象构成的全子范畴，本身是普通范畴）
\[
    \mathsf D_{\mathrm{qc}}(X)^\heartsuit
    \simeq\mathrm{QCoh}(|X|,\mathcal O_X).
\]
此处必须取在仿射开集上：沿一般仿射探针作导出拉回时，即便从普通拟凝聚层 $\mathcal F$ 出发也可能出现高阶 $\operatorname{Tor}$，而限制到仿射开集是平坦基变换。

于是对任意普通拟凝聚层 $\mathcal F$，点函子一侧由仿射开集上的极限给出；局部环化空间一侧按 {{< thmref "cor-affine-vanishing" >}}，导出层 $L_XP_{\mathcal F}$ 在每个仿射开集 $U$ 上取值为 $\mathcal F(U)[0]$，而仿射开集构成 $X$ 的拓扑基。两端汇合为
\[
    \Hom_{\mathsf D_{\mathrm{qc}}(X)}(\mathcal O_X,\mathcal F[0])
    \simeq\lim_{U\subset X\text{ 仿射}}\mathcal F(U)[0]
    \simeq (L_XP_{\mathcal F})(X)
    \simeq \Gamma(X,\mathcal F).
\]
开头把每个开集上的截面放在零次，得到了预层 $P_{\mathcal F}$；要把拟凝聚层 $\mathcal F$ 本身放入导出范畴的心 $\mathsf D_{\mathrm{qc}}(X)^\heartsuit$ 中，还差的正是这一次导出层化。

## 参考文献 {#references}

<ul class="refs">
<li id="ref-lurie-sag"><span class="ref-label">[lurie-sag]</span> <strong>J. Lurie</strong>. <em>Spectral Algebraic Geometry</em>. Book draft. <a href="https://www.math.ias.edu/~lurie/papers/SAG-rootfile.pdf">PDF</a>.</li>
<li id="ref-mathew-galois"><span class="ref-label">[mathew-galois]</span> <strong>A. Mathew</strong>. <em>The Galois group of a stable homotopy theory</em>. Adv. Math. <strong>291</strong> (2016), 403–541. <a href="https://arxiv.org/abs/1404.2156">arXiv:1404.2156</a>.</li>
<li id="ref-lurie-ha"><span class="ref-label">[lurie-ha]</span> <strong>J. Lurie</strong>. <em>Higher Algebra</em>. <a href="https://www.math.ias.edu/~lurie/papers/HA.pdf">PDF</a>.</li>
</ul>

[^course]: 这篇笔记是原课程的补充，旨在从导出观点理解层上同调；另见[《函子式代数几何》附录 A](/papers/notes/AG-zh.pdf#page=370)。下文下降部分沿用 Mathew 与 Lurie 的论证。
