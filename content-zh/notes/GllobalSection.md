---
title: "作为层化的层上同调"
slug: sheaf-cohomology-as-sheafification
date: 2025-12-27
lastmod: 2026-12-15
isCJKLanguage: true
math: true
draft: false
description: "在经典导出范畴里，射影直线上的一个非零态射限制到两张标准仿射图上都成了零。黏合时漏掉了什么？"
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

设 $\mathcal F$ 是概形 $X$ 上的一个 Abel 群层。既然 $\mathcal F$ 已经是层了，题目里还有什么要层化的？

我们把每个开集 $W$ 上的截面都放在零次，得到一个取值于导出 $\infty$-范畴 $\mathsf D(\mathbb Z)$ 的预层
\[
    P_{\mathcal F}(W)=\mathcal F(W)[0].
\]
先看只有两个开集的覆盖 $X=U\cup V$。把两个截面限制到交上，再取差，得到
\[
    \delta(s_U,s_V)=s_U|_{U\cap V}-s_V|_{U\cap V}.
\]
把 $\mathcal F(U)$ 和 $\mathcal F(V)$ 沿两个限制映射作拉回，就得到 $\ker\delta$。普通层条件说这正是 $\mathcal F(X)$。在 $\mathsf D(\mathbb Z)$ 里作同一个拉回，得到的却是 $\delta$ 的同伦纤维。它可以写成集中在第 $0$ 次和第 $1$ 次的两项复形
\[
    \bigl[\,\mathcal F(U)\oplus\mathcal F(V)
       \xrightarrow{\delta}\mathcal F(U\cap V)\,\bigr].
\]
它的零次上同调仍然是 $\mathcal F(X)$，一次上同调是 $\operatorname{coker}\delta$。我们知道，两个截面只要在交上相等，就能黏起来。可交上的每个截面都能写成两个限制之差吗？

## 射影直线上的扭曲层 {#twisting-sheaf}

设 $k$ 是域。我们在 $X=\mathbf P^1_k$ 上用点函子（functor of points）定义线丛 $\mathcal F=\mathcal O_X(-2)$。对任意交换 $k$-代数 $A$，$X$ 的一个 $A$-点 $x=[a_0:a_1]$ 由一条商线（quotient line）
\[
    q\colon A^2\twoheadrightarrow L,\qquad a_i=q(e_i)
\]
给出，其中 $L$ 是可逆 $A$-模。同构的商线代表同一个点。按[《函子式代数几何》注 4.4.7 的约定](/papers/notes/AG-zh.pdf#page=138)，$\mathcal O_X(1)(x)=L$。于是我们令
\[
    \mathcal F(x)=\mathcal O_X(-2)(x)
    =\operatorname{Hom}_A(L^{\otimes 2},A).
\]
沿 $A\to B$ 作基变换得到的点 $x_B$ 对应于商线 $B^2\twoheadrightarrow L\otimes_A B$。由于 $L$ 可逆，$\mathcal F(x_B)\simeq\mathcal F(x)\otimes_A B$。在一个开集上给出 $\mathcal F$ 的截面，就是给每个落在其中的 $A$-点 $x$ 指定这样一个泛函，并要求这些泛函与基变换相容。

在 $a_0$ 生成 $L$ 的开集 $U$ 上，可以写 $a_1=t a_0$，于是 $U=\Spec k[t]$。同样，在 $a_1$ 生成 $L$ 的开集 $V=\Spec k[u]$ 上，$a_0=u a_1$。在这两张图上，分别取 $\eta_0$ 和 $\eta_1$ 为 $\mathcal F$ 的基，约定 $\eta_i(a_i\otimes a_i)=1$。在交上 $u=t^{-1}$，而 $a_1\otimes a_1=t^2(a_0\otimes a_0)$，所以 $\eta_1=t^{-2}\eta_0$。

既然在交上 $a_0$ 和 $a_1$ 都是基，何不把它们各取一次？令 $\omega(a_0\otimes a_1)=1$，就得到截面
\[
    \omega=t^{-1}\eta_0=u^{-1}\eta_1.
\]
它能写成两个限制之差吗？把两边都用 $\eta_0$ 写出来，
\[
    \delta\bigl(f(t)\eta_0,g(u)\eta_1\bigr)
    =\bigl(f(t)-t^{-2}g(t^{-1})\bigr)\eta_0.
\]
从 $U$ 来的项给出所有非负次幂，从 $V$ 来的项给出次数不超过 $-2$ 的幂。两边没有重叠，恰好漏掉了 $\omega$ 所对应的 $t^{-1}$。所以 $\ker\delta=0$，$\operatorname{coker}\delta=k\cdot[\omega]$。若 $P_{\mathcal F}$ 满足层条件，它在 $X$ 上就得有这个一次上同调。可是按定义，$P_{\mathcal F}(X)=0$。

这样看来，确实还要做一次层化。可既然要层化，凭什么只改 $X$ 上的取值，把 $U,V$ 和 $U\cap V$ 上的取值原封不动地留下来？这三个开集都是仿射的。对拟凝聚模来说，这就够了。下面大半篇幅都花在证明这一点上。

*这篇笔记是原课程的补充。写这篇时，我们想从导出观点理解层上同调。另见[《函子式代数几何》附录 A](/papers/notes/AG-zh.pdf#page=302)。下降部分沿用 Mathew 和 Lurie 的论证。*

## 导出层化与整体截面 {#the-thesis-cohomology--sheafification--global-sections}

记 $L_X$ 为小 Zariski 景 $X_{\mathrm{Zar}}$ 上取值于 $\mathsf D(\mathbb Z)$ 的层化。对普通层 $\mathcal F$，我们有
\[
    \boxed{\;\Gamma(W,\mathcal F)\simeq (L_XP_{\mathcal F})(W).\;}
\]
右边先层化，再在开集 $W$ 上取值。左边是导出截面，因而 $H^i(W,\mathcal F)=\pi_{-i}\Gamma(W,\mathcal F)$。$L_XP_{\mathcal F}$ 的上同调层集中在零次，零次上同调层就是原来的 $\mathcal F$。可在一个开集 $W$ 上取值以后，复形 $(L_XP_{\mathcal F})(W)$ 仍然可以有高阶上同调。

{{< proof title="与内射消解的比较" >}}
取 $\mathcal F$ 的一个内射消解（injective resolution）$\mathcal F\to I^\bullet$。预层 $W\mapsto I^\bullet(W)$ 满足导出下降。事实上，对 $W$ 的任一开覆盖和每个内射层 $I^q$，增广 Čech 复形是正合的。对覆盖的 Čech 脉（Čech nerve）逐项取自由 Abel 群层，就得到 $\mathbb Z[W]$ 的一个消解。正合性可以在茎上检验，任选一个含有该点的覆盖成员就给出了收缩。对这个消解应用 $\Hom(-,I^q)$，便得到上面的增广 Čech 复形。由于 $I^\bullet$ 有下界，逐行的正合性给出了整体化所需的等价。

自然映射 $P_{\mathcal F}\to I^\bullet(-)$ 在上同调预层层化以后诱导同构。这里的复形都有下界，因而得到 $L_XP_{\mathcal F}\simeq I^\bullet(-)$。在 $W$ 上取值就得到通常的导出截面。
{{< /proof >}}

于是，开头的覆盖给出 **Mayer–Vietoris** 拉回方块
{{< tikzcd width="270" alt="X 上的导出截面是 U 与 V 上的导出截面在交集上所作的同伦拉回" >}}
\Gamma(X, \mathcal{F}) \ar[r] \ar[d] \ar[dr, phantom, very near start, "\lrcorner"] & \Gamma(U, \mathcal{F}) \ar[d] \\
\Gamma(V, \mathcal{F}) \ar[r] & \Gamma(U \cap V, \mathcal{F}).
{{< /tikzcd >}}
取长正合列的一段，得到
\[
    0\longrightarrow\operatorname{coker}\delta
    \xrightarrow{\partial} H^1(X,\mathcal F)
    \longrightarrow H^1(U,\mathcal F)\oplus H^1(V,\mathcal F).
\]
### 经典导出范畴中的态射下降 {#descent-for-morphisms}

回到射影直线。两张图上各给一个零态射，它们能黏成几个整体态射？

记 $\mathcal D(W)$ 为 $\mathcal O_W$-模层的导出 $\infty$-范畴，$h\mathcal D(W)$ 为相应的经典导出范畴。由
\[
    H^1(X,\mathcal F)\simeq
    \operatorname{Hom}_{h\mathcal D(X)}(\mathcal O_X,\mathcal F[1]),
\]
我们可以把 $\alpha=\partial[\omega]$ 看成态射 $\mathcal O_X\to\mathcal F[1]$。由正合性，$\alpha$ 非零，限制到 $U$ 和 $V$ 上却都成了零。于是 $0$ 和 $\alpha$ 是同一对局部态射的两种黏合。即使固定了源和靶，态射的黏合也不唯一，所以取值于普通范畴的预层 $W\mapsto h\mathcal D(W)$ 不满足 Zariski 下降（Zariski descent）。

这两种黏合差在哪里？我们来看看映射空间
\[
    M(W)=\Map_{\mathcal D(W)}(\mathcal O_W,\mathcal F|_W[1]).
\]
因为 $M(W)\simeq\Omega^\infty(\Gamma(W,\mathcal F)[1])$，由上面的 Mayer–Vietoris 方块，$M(X)$ 是 $M(U)$ 和 $M(V)$ 在 $M(U\cap V)$ 上的同伦拉回。在 $U$ 和 $V$ 上都取零映射，还要在交上指定一个从零到零的同伦，也就是一条以零为基点的环路。

现在 $\pi_1(M(W),0)\simeq\mathcal F(W)$，所以交上的截面 $\omega$ 恰好给出一个环路类。用常值环路黏合，得到零态射。用 $\omega$ 黏合，得到的就是 $\alpha$。反过来，若一个整体态射在两张图上都零伦，改变两边选取的零伦，交上的环路类就相差一个 $\delta(s_U,s_V)$。这解释了为什么正合列里出现的是 $\operatorname{coker}\delta$。若在每个开集上先取 $\pi_0 M(W)=H^1(W,\mathcal F)$，交上的环路就看不见了。

### 导出 Čech 复形 {#derived-cech}

对一般开覆盖 $\mathfrak U=(U_i)_{i\in I}$，记 $U_{i_0\ldots i_p}=U_{i_0}\cap\cdots\cap U_{i_p}$。把各个交上的导出截面排成余单纯对象
\[
    C^p(\mathfrak U,\mathcal F)=
    \prod_{i_0,\ldots,i_p}\Gamma(U_{i_0\ldots i_p},\mathcal F).
\]
层条件给出 $\Gamma(X,\mathcal F)\simeq\mathrm{Tot}\,C^\bullet(\mathfrak U,\mathcal F)$。右边是**导出 Čech 复形**，其中整体化（totalisation）$\mathrm{Tot}$ 是沿 $\Delta$ 取极限。

{{< remark id="rmk-naive-cech" title="朴素 Čech 复形" >}}
若在作整体化以前只取每个交上的 $H^0$，得到的就是朴素 Čech 复形。只要各个交上的高阶上同调都消失，这一步就保留了每一项的全部信息。一般而言，先取 $H^0$ 可能丢掉信息。只用一个开集 $X$ 覆盖自己，朴素 Čech 复形就只给出 $\mathcal F(X)[0]$，而导出 Čech 复形给出 $\Gamma(X,\mathcal F)$。
{{< /remark >}}

**直像**也可以逐个开集来读。给定态射 $f\colon Y\to X$ 和 $Y$ 上的层 $\mathcal G$，有
\[
    \Gamma(W,f_*\mathcal G)\simeq\Gamma(f^{-1}W,\mathcal G).
\]
这里 $f_*$ 是导出直像。取 $W=X$ 得到整体截面的等价。若要取高阶直像 $R^if_*\mathcal G$，就要把预层 $W\mapsto H^i(f^{-1}W,\mathcal G)$ 层化，得到 $X$ 上的同伦层 $\pi_{-i}(f_*\mathcal G)$。

### 记号 {#conventions}

以下省去导出函子前的 $\mathrm R$，极限、余极限和张量积都取导出版本。对连合（connective）$\mathbb E_\infty$-环 $R$，记 $\mathrm{Mod}_R$ 为 $R$-模谱的稳定 $\infty$-范畴。若 $R$ 是普通环，这就是 $\mathsf D(R)$。我们记 $\operatorname{Ext}^i_R(M,N)=\pi_{-i}\Hom_R(M,N)$。当 $M,N$ 都连合时，
\[
    \pi_0(M\otimes_R N)\simeq
    \pi_0 M\otimes_{\pi_0 R}\pi_0 N.
\]

## 拟凝聚模的仿射下降 {#quasi-coherent-sheaves-are-sheaves}

在 $\Spec R$ 上，给定一个 $R$-模 $M$，它在主开集 $D(f)$ 上应当给出 $M\otimes_R R_f$。既然写成了基变换，不妨对任意连合交换 $R$-代数 $A$ 都作同样的构造，令
\[
    \mathcal F_M(A)=M\otimes_R A.
\]
这里先沿 $R\to A$ 作纯量扩张（extension of scalars），再作纯量限制（restriction of scalars），把得到的 $A$-模看作 $R$-模。这样得到大仿射 Zariski 景 $(\mathrm{Aff}/\Spec R)_{\mathrm{Zar}}$ 上的预层。这里允许仿射谱概形，有限主开覆盖由 $\pi_0 A$ 中生成单位理想的一族元素 $f_1,\ldots,f_r$ 给出。

{{< theorem id="thm-qcoh-sheaf" title="拟凝聚模是 Zariski 层" >}}
对任意连合交换环谱 $R$ 和任意 $M\in\mathrm{Mod}_R$，$\mathcal F_M$ 满足 Zariski 下降。也就是说，在每个连合 $R$-代数 $A$ 上，对每个有限主开覆盖 $(D(f_i))_i$，都有等价
\[
    M\otimes_R A \xrightarrow{\sim}
    \lim_{[p]\in\Delta}\prod_{i_0,\ldots,i_p}
    \bigl(M\otimes_R A_{f_{i_0}\cdots f_{i_p}}\bigr).
\]
{{< /theorem >}}

{{< corollary id="cor-affine-vanishing" title="仿射概形上的消失定理" >}}
设 $R$ 是普通交换环，$M$ 是普通 $R$-模。则
\[
    \Gamma(\Spec R,\widetilde M)\simeq M[0],
    \qquad H^i(\Spec R,\widetilde M)=0\quad(i>0).
\]
{{< /corollary >}}

{{< proof >}}
把 {{< thmref "thm-qcoh-sheaf" >}} 中的层限制到小景的主开基上。因为局部化平坦，$M[0]\otimes_R R_f$ 就是 $M_f[0]$。忘掉 $R$-模结构就得到 $P_{\widetilde M}$ 在主开基上的取值。遗忘函子保持极限，所以 $P_{\widetilde M}$ 在这个基上已经满足导出下降，层化便保留了这些取值。特别地，取 $f=1$ 就得到结论。
{{< /proof >}}

从这里可以直接回到[射影直线上的计算](#projective-line)。要证明 {{< thmref "thm-qcoh-sheaf" >}}，先把有限主开覆盖合成一个映射 $A\to S=\prod_i A_{f_i}$。每个局部化都平坦，乘积有限，而这些主开集又覆盖了 $\Spec A$，所以这个映射忠实平坦。记 $N=M\otimes_R A$。由局部化的张量积公式，多重交上的截面之积正好是
\[
    N\otimes_A S^{\otimes_A(p+1)}.
\]
于是要问，什么时候能从这些模的整体化得到 $N$？

## 忠实平坦下降 {#faithfully-flat-descent}

### 可下降代数 {#descendable-algebras}

若 $N$ 本身带有 $S$-模结构，事情就容易了。我们可以让第一个 $S$ 因子作用在 $N$ 上，得到一个额外的余退化映射，收缩整个增广余单纯对象。怎样才能把这个论证用在任意 $A$-模上？

沿用 Mathew 的记号，设 $\mathcal C$ 是稳定可表现对称幺半 $\infty$-范畴，张量积对每个变量都保持余极限。我们关心的例子是 $\mathcal C=\mathrm{Mod}_A$。

{{< definition id="def-thick-tensor-ideal" title="厚张量理想" >}}
由 $B\in\mathrm{CAlg}(\mathcal C)$ 生成的**厚张量理想**（thick tensor ideal）$\langle B\rangle$ 是包含 $B$ 的最小全子范畴，对有限极限、有限余极限、回缩以及与任意对象作张量积封闭。
{{< /definition >}}

{{< definition id="def-descendable" title="可下降代数" >}}
若张量单位 $\mathbf 1$ 属于 $\langle B\rangle$，就称 $B$ **可下降**（descendable）{{< cite "mathew-galois" "Def. 3.18" >}}。
{{< /definition >}}

回到 $S=\prod_{i=1}^r A_{f_i}$。每个 $A_{f_i}$ 都是 $S$ 作为 $A$-模的回缩，因而属于 $\langle S\rangle$。要从这些局部化构造出 $A$，令
\[
    K_i=\operatorname{fib}(A\to A_{f_i}),\qquad
    E_j=K_1\otimes_A\cdots\otimes_A K_j,\quad E_0=A.
\]
在任意一个 $f_i$ 处局部化，$E_r$ 都变成零，因为其中的因子 $K_i$ 变成了零。换句话说，对每个 $q$，模 $\pi_q E_r$ 在覆盖中的每个主开集上都为零，于是 $\pi_q E_r=0$，从而 $E_r=0$。另一方面，有余纤维列
\[
    E_j\longrightarrow E_{j-1}\longrightarrow E_{j-1}\otimes_A A_{f_j}.
\]
右端总在 $\langle S\rangle$ 里。从 $E_r=0$ 倒推到 $E_0=A$，就证明了 $S$ 可下降。

剩下的困难在于，整体化是一个无穷极限，和任意模作张量积一般不能保持它。先只考虑余单纯对象 $Y^\bullet$ 的部分整体化
\[
    T_n(Y^\bullet)=\mathrm{Tot}_{\le n}Y^\bullet
        =\lim_{[p]\in\Delta_{\le n}}Y^p.
\]
每一步只用有限极限。随着 $n$ 增大，得到逆向塔 $\cdots\to T_2\to T_1\to T_0$。

{{< definition id="def-pro-constant" title="pro-常值" >}}
若部分整体化塔在 $\mathrm{Pro}(\mathcal C)$ 中等价于取值为 $Y$ 的常值塔，就称 $Y^\bullet$ 以 $Y$ 为值 **pro-常值**（pro-constant）。
{{< /definition >}}

pro-常值的塔未必会在某个有限阶段稳定下来。例如，令塔的每一项都是同一个非零对象，转移映射都是零映射。这个塔在 pro-范畴里等价于零，尽管没有一个转移映射是等价。

{{< example id="ex-split-pro-constant" title="分裂余单纯对象" >}}
若增广余单纯对象 $Y^{-1}\to Y^\bullet$ 分裂，即带有与余单纯算子相容的额外余退化映射，则其部分整体化塔 pro-等价于 $Y^{-1}$ 上的常值塔 {{< cite "mathew-galois" "Ex. 3.11" >}}。本节开头带有 $S$-模结构的 $N$ 就给出了这样的分裂。
{{< /example >}}

{{< example id="ex-tensor-pro-constant" title="张量积与整体化" >}}
设 $Y^\bullet$ 以 $Y$ 为值 pro-常值。因为 $-\otimes Z$ 正合，它把每个 $T_n(Y^\bullet)$ 送到 $T_n(Y^\bullet\otimes Z)$。逐项作用在原来的 pro-等价上，新塔便 pro-等价于 $Y\otimes Z$ 上的常值塔。再取极限，就得到
\[
    (\mathrm{Tot}\,Y^\bullet)\otimes Z
    \simeq \mathrm{Tot}(Y^\bullet\otimes Z).
\]
这里用到的是有限极限的保持性和整座塔的 pro-常值性 {{< cite "mathew-galois" "Ex. 3.13" >}}。
{{< /example >}}

记 $B$ 的 Amitsur 对象为 $B^\bullet$，其中 $B^p=B^{\otimes(p+1)}$。余面映射插入单位，余退化映射把相邻的两个因子相乘。

{{< theorem id="thm-mathew-procon" title="Mathew" >}}
$B$ 可下降，当且仅当增广 $\mathbf 1\to B^\bullet$ 诱导 pro-等价
\[
    \mathrm{const}(\mathbf 1)\xrightarrow{\sim}
    \{T_n(B^\bullet)\}_n.
\]
见 {{< cite "mathew-galois" "Prop. 3.20" >}}。
{{< /theorem >}}

{{< proof >}}
考虑使 $\mathrm{const}(Z)\to\{T_n(Z\otimes B^\bullet)\}_n$ 成为等价的所有 $Z$。部分整体化正合，所以这些对象对有限极限、有限余极限和回缩封闭。由 {{< thmref "ex-tensor-pro-constant" >}}，它们构成厚张量理想。取 $Z=B$ 时，把最左边两个 $B$ 因子相乘就给出分裂，因而由 {{< thmref "ex-split-pro-constant" >}}，这个理想包含 $B$。若 $B$ 可下降，它也就包含 $\mathbf 1$。

反过来，从塔到常值对象 $\mathbf 1$ 的逆映射可以由某个有限阶段的映射 $T_n(B^\bullet)\to\mathbf 1$ 表示。与增广复合得到恒等映射，所以 $\mathbf 1$ 是 $T_n(B^\bullet)$ 的回缩。每个部分整体化都由 $B$ 的张量幂取有限极限得到，因而属于 $\langle B\rangle$。
{{< /proof >}}

### 主定理的证明 {#proof-of-the-main-theorem}

{{< proof title="定理 1 的证明" >}}
固定任意连合 $R$-代数 $A$。有限主开覆盖生成仿射 Zariski 拓扑。对这样的覆盖，前面已经证明了 $S=\prod_i A_{f_i}$ 作为 $A$-代数可下降。将 {{< thmref "thm-mathew-procon" >}} 用于 $S$，再由 {{< thmref "ex-tensor-pro-constant" >}} 与 $N=M\otimes_R A$ 作张量积，得到
\[
    N\xrightarrow{\sim}
    \lim_{[p]\in\Delta}\bigl(N\otimes_A S^{\otimes_A(p+1)}\bigr).
\]
因为乘积有限，张量积逐项展开给出
\[
    S^{\otimes_A(p+1)}\simeq
    \prod_{i_0,\ldots,i_p} A_{f_{i_0}\cdots f_{i_p}}.
\]
在这个等价下，插入单位就是向多重交作限制。因此上式给出的正是 $\mathcal F_M$ 在 $\Spec A$ 上所需的 Čech 下降。
{{< /proof >}}

### 模范畴的下降 {#descent-for-module-categories}

刚才从一个模 $N$ 出发，限制到各个主开集上，再把它拼回来。如果一开始只给出局部的模和相容的下降数据，它们能不能来自某个 $N$？这就要对整个模范畴做下降。

{{< theorem id="thm-mathew-bbl" title="Mathew" >}}
若 $B\in\mathrm{CAlg}(\mathcal C)$ 可下降，则基变换给出等价
\[
    \mathcal C\xrightarrow{\sim}
    \lim_{[p]\in\Delta}\mathrm{Mod}_{B^{\otimes(p+1)}}(\mathcal C).
\]
见 {{< cite "mathew-galois" "Prop. 3.22" >}}。
{{< /theorem >}}

{{< proof >}}
对自由模函子 $F(Z)=B\otimes Z$ 及其右伴随遗忘函子应用 Barr–Beck–Lurie 判别法。若 $B\otimes Z=0$，则使 $W\otimes Z=0$ 的 $W$ 构成包含 $B$ 的厚张量理想。取 $W=\mathbf 1$ 得 $Z=0$。由于 $F$ 正合，它是保守的。

再设 $F(Y^\bullet)$ 分裂。使 $W\otimes Y^\bullet$ 为 pro-常值的对象 $W$ 也构成厚张量理想。事实上，常值 pro-对象对有限极限、有限余极限和回缩封闭，张量积则用 {{< thmref "ex-tensor-pro-constant" >}}。由 {{< thmref "ex-split-pro-constant" >}}，这个理想包含 $B$，于是也包含 $\mathbf 1$。所以 $Y^\bullet$ 本身 pro-常值，再用一次 {{< thmref "ex-tensor-pro-constant" >}} 就知道 $F$ 保持它的整体化。这证明了伴随的余单子性，相应的下降范畴就是定理中的极限。
{{< /proof >}}

### 忠实平坦映射的可下降性 {#faithfully-flat-maps-are-descendable}

对一般的忠实平坦映射 $R\to S$，我们没有一族主开集可用。倒是可以沿用前面逐个张量纤维的办法。现在只有一个纤维 $K=\operatorname{fib}(R\to S)$，我们反复张量它。为使 $R$ 成为某个余纤维的回缩，只需让映射 $K^{\otimes m}\to R$ 零同伦，$K^{\otimes m}$ 本身可以不为零。

{{< definition id="def-flat-ff" title="平坦与忠实平坦" >}}
设 $R$ 是连合 $\mathbb E_\infty$-环。称连合 $R$-模 $M$ **平坦**，如果 $-\otimes_R M$ 是 $t$-正合的。等价地，$\pi_0 M$ 是平坦 $\pi_0 R$-模，且对每个 $i$，典范映射
\[
    \pi_i R\otimes_{\pi_0 R}\pi_0 M\longrightarrow\pi_i M
\]
都是同构。称连合环之间的映射 $R\to S$ **忠实平坦**，如果 $S$ 作为 $R$-模平坦，且 $\pi_0 R\to\pi_0 S$ 在经典意义下忠实平坦。
{{< /definition >}}

下面的大小条件加在**模**的表现上。对非负整数 $n$，称一个普通模为 $\aleph_n$-可呈的，如果它有一个表现，生成元和关系的个数都小于 $\aleph_n$。例如，$n=0$ 对应有限表现，$n=1$ 允许可列多个生成元和关系。

{{< lemma id="lem-flat-ext" title="Lurie 的平坦模 Ext 消失引理" >}}
设 $M$ 是平坦 $R$-模，$\pi_0 M$ 作为 $\pi_0 R$-模是 $\aleph_n$-可呈的。则对任意连合 $R$-模 $N$，
\[
    \operatorname{Ext}^m_R(M,N)=0\qquad(m>n).
\]
见 {{< cite "lurie-sag" "Lemma D.3.3.7" >}}。
{{< /lemma >}}

{{< theorem id="thm-ff-descent" title="带大小假设的忠实平坦下降" >}}
设 $R\to S$ 是连合 $\mathbb E_\infty$-环之间的忠实平坦映射。若存在有限的 $n$，使 $\pi_0 S$ 作为 $\pi_0 R$-模是 $\aleph_n$-可呈的，则 $S$ 作为 $R$-代数可下降，因而
\[
    \mathrm{Mod}_R\xrightarrow{\sim}
    \lim_{[p]\in\Delta}\mathrm{Mod}_{S^{\otimes_R(p+1)}}.
\]
参见 {{< cite "lurie-sag" "Prop. D.3.3.1" >}}。
{{< /theorem >}}

{{< proof >}}
记 $\rho\colon K\to R$ 为纤维映射，$C=\operatorname{cofib}(R\to S)$。先看 $C$ 为什么平坦。沿 $R\to S$ 作基变换，得到的映射 $S\to S\otimes_R S$ 由乘法分裂，于是 $C\otimes_R S$ 是平坦 $S$-模 $S\otimes_R S$ 的回缩。由于
\[
    \pi_i(P\otimes_R S)\simeq
    \pi_i P\otimes_{\pi_0 R}\pi_0 S
\]
对任意 $R$-模 $P$ 成立，忠实平坦基变换能检测各次同伦群的消失。因此可以在基变换后检验 $-\otimes_R C$ 的 $t$-正合性。这一步用到了忠实性。例如，对平坦映射 $\mathbb Z\to\mathbb Q$，余纤维 $\mathbb Q/\mathbb Z$ 就不平坦。

因为 $K\simeq C[-1]$，$\rho$ 的 $m$ 次张量幂 $\rho^{(m)}$ 的同伦类属于
\[
    [K^{\otimes m},R]\simeq
    \operatorname{Ext}^m_R(C^{\otimes m},R).
\]
这里张量积都在 $R$ 上取。模 $\pi_0 C$ 由 $\pi_0 S$ 再添上关系 $1_S=0$ 得到。把生成元逐项张量，再对每个因子施加原来的关系，就给出 $\pi_0(C^{\otimes m})$ 的一个表现，生成元和关系的个数仍小于 $\aleph_n$。又因为 $C^{\otimes m}$ 平坦，{{< thmref "lem-flat-ext" >}} 说明只要 $m>n$，$\rho^{(m)}$ 就零同伦。

最后，把 $\rho^{(m+1)}$ 分解为
\[
    K^{\otimes(m+1)}\xrightarrow{\rho\otimes\id}
    K^{\otimes m}\xrightarrow{\rho^{(m)}}R,
\]
得到余纤维列
\[
    K^{\otimes m}\otimes_R S\longrightarrow
    \operatorname{cofib}(\rho^{(m+1)})\longrightarrow
    \operatorname{cofib}(\rho^{(m)}).
\]
从 $\operatorname{cofib}(\rho)=S$ 出发归纳，所有这些余纤维都在 $\langle S\rangle$ 中。一旦 $m>n$，就有
\[
    \operatorname{cofib}(\rho^{(m)})\simeq R\oplus K^{\otimes m}[1].
\]
取回缩得到 $R\in\langle S\rangle$。模范畴的等价随即由 {{< thmref "thm-mathew-bbl" >}} 给出。
{{< /proof >}}

回头看有限主开覆盖，{{< thmref "thm-ff-descent" >}} 也能给出 $A\to\prod_i A_{f_i}$ 的可下降性。每个局部化 $\pi_0(A_f)$ 作为 $\pi_0 A$-模都有可列表现，取 $e_j$ 表示 $f^{-j}$，关系为 $fe_{j+1}=e_j$，其中 $j\ge 0$。有限乘积仍然可列表现，所以取 $n=1$ 就够了。前面的直接证明则只用到了这些主开集覆盖 $\Spec A$。

## 朴素 Čech 复形与层上同调 {#naïve-čech-as-a-special-case}

现在回到普通概形上的 Abel 群层 $\mathcal F$。对固定的开覆盖，若每个非空有限多重交 $W$ 都满足 $H^q(W,\mathcal F)=0$（$q>0$），便可以把导出 Čech 复形中的 $\Gamma(W,\mathcal F)$ 逐项换成 $\mathcal F(W)[0]$。这是朴素 Čech 复形算出层上同调的一个充分条件。

{{< corollary id="cor-naive-cech-separated" title="分离概形上的仿射覆盖" >}}
设 $X$ 是分离概形，$\mathfrak U$ 是仿射开覆盖，$\mathcal F$ 是拟凝聚层。则
\[
    \check H^i(\mathfrak U,\mathcal F)
    \xrightarrow{\sim} H^i(X,\mathcal F)\qquad(i\ge 0).
\]
{{< /corollary >}}

{{< proof >}}
两个仿射开集的交是它们的乘积沿对角态射 $X\to X\times X$ 的拉回。分离性说明这是仿射概形的闭子概形，因而仍然仿射。归纳可知每个有限多重交都是仿射的。由 {{< thmref "cor-affine-vanishing" >}}，这些交上的高阶上同调都消失。于是作整体化时，只需取普通截面组成的余单纯 Abel 群所对应的上链复形。参见 [Stacks Project, Tag 01XD](https://stacks.math.columbia.edu/tag/01XD)。
{{< /proof >}}

也可以从 **Cartan–Leray 谱序列**读出这个条件。对普通层，导出 Čech 复形给出第一象限谱序列
\[
    E_1^{p,q}=\prod_{i_0,\ldots,i_p}H^q(U_{i_0\ldots i_p},\mathcal F)
    \ \Longrightarrow\ H^{p+q}(X,\mathcal F),
\]
其中 $d_1$ 是限制映射的交错和。第 $q$ 行取的是预层 $W\mapsto H^q(W,\mathcal F)$ 的 Čech 复形。若先把这个预层层化，$q>0$ 的行就会全部消失，尽管某个交上的 $H^q$ 完全可能非零。仿射消失则保证，对分离概形的仿射覆盖和拟凝聚系数，这些行在取值时就已经为零了。

### 射影直线上的一阶上同调 {#projective-line}

回到 $X=\mathbf P^1_k$。由 {{< thmref "cor-naive-cech-separated" >}}，两张标准仿射图给出的朴素 Čech 复形已经足够。取严格递增的指标，便得到开头的两项复形。于是
\[
    H^1(X,\mathcal O_X(-2))
    \simeq\frac{k[t,t^{-1}]\,\eta_0}{(k[t]+t^{-2}k[t^{-1}])\,\eta_0}
    =k\cdot[\omega].
\]
于是前面的连接同态 $\partial$ 是同构。两张图上的零态射有多少种黏法？恰好与 $k$ 的元素一一对应，沿 $c\omega$ 黏合就得到 $c\alpha$。

也可以把 $\omega$ 写成熟悉的微分。由于 $du=-t^{-2}dt$，两张图上的 $\eta_0\mapsto dt$ 和 $\eta_1\mapsto -du$ 在交上相容，给出同构 $\mathcal O_X(-2)\simeq\Omega^1_{X/k}$。开头把 $a_0\otimes a_1$ 送到 $1$ 的那个泛函，正好对应于 $dt/t$。

若只用 $X$ 自己作覆盖，$\alpha$ 落在 $E_2^{0,1}$ 里，先取普通截面就看不见它了。换成两张仿射图，同一个类落在 $E_2^{1,0}$ 里。此时次数 $1$ 来自 Čech 复形，因而只用交上的一个普通截面 $\omega$ 就能表示它。

## 与局部环化空间的比较 {#connection-with-the-locally-ringed-space-picture}

从函子观点看，我们给每个仿射探针 $x\colon\Spec A\to X$ 指定一个模 $M(x)$，并要求它们与基变换相容。这样得到稳定 $\infty$-范畴
\[
    \mathsf D_{\mathrm{qc}}(X)\simeq
    \lim_{(\Spec A\to X)\in(\mathrm{Aff}/X)^{\mathrm{op}}}\mathrm{Mod}_A,
\]
其中环同态 $A\to B$ 诱导的转移函子是导出纯量扩张 $M\mapsto M\otimes_A^{\mathbf L}B$。对普通概形 $X$，在仿射开集上取标准 $t$-结构，再沿开覆盖黏合，得到
\[
    \mathsf D_{\mathrm{qc}}(X)^\heartsuit
    \simeq\mathrm{QCoh}(|X|,\mathcal O_X).
\]
这里取心时用的是仿射开集。若沿一般的仿射探针作导出拉回，即使从普通拟凝聚层 $\mathcal F$ 出发，也可能出现高阶 $\operatorname{Tor}$。限制到开集上则是平坦基变换。

在每个仿射开集 $U$ 上，从结构层到 $\mathcal F[0]$ 的导出映射对象由 {{< thmref "cor-affine-vanishing" >}} 给出，正是 $\mathcal F(U)[0]$。这些仿射开集组成一个基，沿这个基黏合，便得到
\[
    \Hom_{\mathcal O_X}(\mathcal O_X,\mathcal F[0])
    \simeq (L_XP_{\mathcal F})(X).
\]
开头把每个开集上的截面放在零次，得到了预层 $P_{\mathcal F}$。要把层 $\mathcal F$ 本身放进导出范畴的心里，还差的正是这一次层化。

## 参考文献 {#references}

<ul class="refs">
<li id="ref-lurie-sag"><strong>J. Lurie</strong>. <em>Spectral Algebraic Geometry</em>. Book draft. <a href="https://www.math.ias.edu/~lurie/papers/SAG-rootfile.pdf">PDF</a>.</li>
<li id="ref-mathew-galois"><strong>A. Mathew</strong>. <em>The Galois group of a stable homotopy theory</em>. Adv. Math. <strong>291</strong> (2016), 403–541. <a href="https://arxiv.org/abs/1404.2156">arXiv:1404.2156</a>.</li>
<li id="ref-lurie-htt"><strong>J. Lurie</strong>. <em>Higher Topos Theory</em>. Ann. Math. Stud. 170, Princeton Univ. Press, 2009.</li>
<li id="ref-lurie-ha"><strong>J. Lurie</strong>. <em>Higher Algebra</em>. <a href="https://www.math.ias.edu/~lurie/papers/HA.pdf">PDF</a>.</li>
</ul>
