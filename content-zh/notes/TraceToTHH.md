---
title: "从线性代数的迹到拓扑 Hochschild 同调与 TC"
slug: from-trace-to-thh
date: 2026-12-23
lastmod: 2026-12-23
isCJKLanguage: true
math: true
draft: false
description: "将方阵的迹改写为对称幺半范畴中余求值与求值的复合；在伸展范畴 Span(C) 中算出圆周幂 X^{S¹}，经谱代数几何 Aff_{E∞} = CAlg(Sp)ᵒᵖ 的余伸展导出交换环谱的 THH(A) ≃ S¹ ⊙ A，再借 Pr^L_st 的 Lurie 张量积推广至非交换环谱，最后从圆周的旋转与有限覆盖引出拓扑循环同调 TC。"
tags:
  - 范畴迹
  - 可对偶对象
  - 伸展范畴
  - 拓扑 Hochschild 同调
  - 拓扑循环同调
  - 高阶代数
categories:
  - 数学
ShowToc: true
TocOpen: false
comments: true
---

在域 $k$ 上的有限维向量空间 $V$ 中，计算线性算子 $f\in\operatorname{End}_k(V)$ 的迹，通常要先选定一组基底 $e_1,\dots,e_n$，把 $f(e_j)=\sum_{i=1}^n a_{ij}e_i$ 写成方阵 $A=(a_{ij})$，再取对角元素之和 $\operatorname{tr}(f)=\sum_{i=1}^n a_{ii}$，事后通过 $\operatorname{tr}(P^{-1}AP)=\operatorname{tr}(A)$ 验证结果与基底选取无关。既然 $\operatorname{tr}\colon\operatorname{End}_k(V)\to k$ 只取决于算子 $f$ 自身，我们自然希望直接用范畴论的态射复合把它表出，从定义之初就绕开坐标。

## 无基底的迹与可对偶对象 {#duality-and-categorical-trace}

记 $V^\vee=\Hom_k(V,k)$ 为对偶空间。考察无需选取基底的典范线性映射
\[
    \Phi_V\colon V^\vee\otimes_k V\longrightarrow\Hom_k(V,V)=\operatorname{End}_k(V),
    \qquad \varphi\otimes v\longmapsto\bigl(w\mapsto\varphi(w)\,v\bigr).
\]
这里能看清有限维假设究竟用在哪里：反方向的**求值映射**（evaluation）
\[
    \operatorname{ev}_V\colon V\otimes_k V^\vee\longrightarrow k,
    \qquad v\otimes\varphi\longmapsto\varphi(v)
\]
对任意维数的向量空间皆有定义，而 $\Phi_V$ 的像始终由有限秩算子组成。因此 $\Phi_V$ 成为同构——等价于恒等算子 $\id_V$ 落在 $\Phi_V$ 的像中——当且仅当 $V$ 有限维。

当 $\dim_k V\lt\infty$ 时，结合 $\Hom_k(k,W)\cong W$，伴随 $V\otimes_k(-)\dashv V^\vee\otimes_k(-)$ 在 $k$ 与 $V$ 处给出自然同构
\[
    \operatorname{End}_k(V)=\Hom_k(V,V)\xrightarrow{\;\sim\;}\Hom_k(k,V^\vee\otimes_k V).
\]
每个自同态 $f\in\operatorname{End}_k(V)$ 由此转译为一条线性映射 $\tilde f\colon k\to V^\vee\otimes_k V$。特别地，恒等映射 $\id_V$ 恰好对应于该伴随的单位映射，即**余求值**（coevaluation）
\[
    \operatorname{coev}_V\colon k\longrightarrow V^\vee\otimes_k V,
\]
一般算子 $f$ 则对应于 $\tilde f=(\id_{V^\vee}\otimes f)\circ\operatorname{coev}_V$。若任取一组对偶基 $\{e_j\}$ 与 $\{e^j\}$ 来核对元素去向，伴随三角恒等式
\[
    V\cong V\otimes_k k\xrightarrow{\;\id_V\otimes\operatorname{coev}_V\;}V\otimes_k V^\vee\otimes_k V\xrightarrow{\;\operatorname{ev}_V\otimes\id_V\;}k\otimes_k V\cong V
\]
之所以能把任意 $w\in V$ 原样送回 $\sum_{j=1}^n e^j(w)e_j=w$，正是因为 $\operatorname{coev}_V(1)=\sum_{j=1}^n e^j\otimes e_j$，从而 $\tilde f(1)=\sum_{i,j=1}^n a_{ij}\,e^j\otimes e_i$。

现在从 $k\to V^\vee\otimes_k V$ 出发，先借张量积的对称同构 $\sigma_{V^\vee,V}\colon V^\vee\otimes_k V\xrightarrow{\sim}V\otimes_k V^\vee$ 交换两个因子，再施用求值 $\operatorname{ev}_V\colon V\otimes_k V^\vee\to k$。在基底下，$1\in k$ 依次送到
\[
    1\longmapsto\sum_{i,j=1}^n a_{ij}\,e_i\otimes e^j\longmapsto\sum_{i,j=1}^n a_{ij}\,e^j(e_i)=\sum_{i=1}^n a_{ii}=\operatorname{tr}(f).
\]
求值配对把全部非对角项消为零，恰好沿着对角线求和并收回矩阵的迹；取 $f=\id_V$ 时即得 $\operatorname{tr}(\id_V)=(\dim_k V)\cdot 1_k$。

整段复合只用到了张量积、单位对象、对偶配对与交换因子的对称同构，因而可以原封不动地搬到任意{{< wiki "symmetric-monoidal-category" "对称幺半范畴" >}}中（幺半范畴的公理框架见[《高阶代数的基本概念》](/zh/notes/basic-concepts-on-higher-algebra/#-monoidal-category-and--algebra)）。自此往后，凡称“范畴”除特别说明外均指 $\infty$-范畴；以 $\mathsf{An}$ 记生象（anima）范畴，$\mathrm{Sp}$ 记谱范畴，$\mathbb S$ 记球谱，$\Map$ 记映射生象。

{{< definition id="def-categorical-trace" title="可对偶对象与范畴迹" >}}
设 $(\mathcal M,\otimes,\mathbb{1})$ 是对称幺半范畴，对称同构记为 $\sigma_{A,B}\colon A\otimes B\xrightarrow{\sim}B\otimes A$。称对象 $X\in\mathcal M$ 为<strong>{{< wiki "dualizable-object" "可对偶对象" >}}</strong>（dualisable object），是指存在对偶对象 $X^\vee\in\mathcal M$ 以及余求值与求值态射
\[
    \operatorname{coev}_X\colon\mathbb{1}\longrightarrow X^\vee\otimes X,
    \qquad
    \operatorname{ev}_X\colon X\otimes X^\vee\longrightarrow\mathbb{1},
\]
满足两条三角恒等式（伴随恒等式）：复合
\[
    X\simeq X\otimes\mathbb{1}\xrightarrow{\;\id_X\otimes\operatorname{coev}_X\;}X\otimes X^\vee\otimes X\xrightarrow{\;\operatorname{ev}_X\otimes\id_X\;}\mathbb{1}\otimes X\simeq X,
\]
\[
    X^\vee\simeq\mathbb{1}\otimes X^\vee\xrightarrow{\;\operatorname{coev}_X\otimes\id_{X^\vee}\;}X^\vee\otimes X\otimes X^\vee\xrightarrow{\;\id_{X^\vee}\otimes\operatorname{ev}_X\;}X^\vee\otimes\mathbb{1}\simeq X^\vee
\]
分别同伦于 $\id_X$ 与 $\id_{X^\vee}$ {{< cite HA "§4.6.1" >}}。此时对任意自同态 $f\colon X\to X$，定义其**范畴迹**（categorical trace）$\operatorname{tr}(f)\in\Map_{\mathcal M}(\mathbb{1},\mathbb{1})$ 为复合态射
\[
    \operatorname{tr}(f)\colon\mathbb{1}\xrightarrow{\;\operatorname{coev}_X\;}X^\vee\otimes X\xrightarrow{\;\id_{X^\vee}\otimes f\;}X^\vee\otimes X\xrightarrow{\;\sigma_{X^\vee,X}\;}X\otimes X^\vee\xrightarrow{\;\operatorname{ev}_X\;}\mathbb{1}.
\]
{{< /definition >}}

{{< tikz width="530" alt="左侧弦图将余求值与求值串成开放的 S 形折线并拉直为恒等映射，右侧弦图通过对称交换将两端闭合为带有自同态 f 的圆环" caption="左：三角恒等式把余求值与求值首尾相接，拉直为开区间上的 $\id_X$。右：对称交换 $\sigma_{X^\vee,X}$ 将 $\operatorname{coev}_X$ 的两条输出线交叉接入 $\operatorname{ev}_X$，闭合出一条承载 $f$ 的圆环。" >}}
\begin{scope}[line width=1.1pt, >=Stealth]
  % Left panel: Triangle identity (S-bend)
  \node[font=\footnotesize, text=oxblue] at (2.1, 2.35) {$(\operatorname{ev}_X\otimes\operatorname{id}_X)\circ(\operatorname{id}_X\otimes\operatorname{coev}_X)\simeq\operatorname{id}_X$};
  \draw[prussianblue, ->] (0.2, 1.45) -- (1.55, 1.45);
  \node[font=\footnotesize, text=prussianblue, above] at (0.75, 1.48) {$X$};
  \draw[prussianblue] (1.55, 1.45) -- (2.55, 1.45) arc[start angle=90, end angle=-90, radius=0.425];
  \node[font=\scriptsize, text=winered, right] at (3.02, 1.025) {$\operatorname{ev}_X$};
  \draw[burntorange, ->] (2.55, 0.6) -- (1.75, 0.6);
  \node[font=\footnotesize, text=burntorange, above] at (2.12, 0.62) {$X^\vee$};
  \draw[burntorange] (1.75, 0.6) -- (1.45, 0.6) arc[start angle=90, end angle=270, radius=0.425];
  \node[font=\scriptsize, text=agreen, left] at (0.98, 0.175) {$\operatorname{coev}_X$};
  \draw[prussianblue, ->] (1.45, -0.25) -- (3.85, -0.25);
  \node[font=\footnotesize, text=prussianblue, below] at (3.2, -0.28) {$X$};
  \fill[winered] (2.975, 1.025) circle (1.6pt);
  \fill[agreen] (1.025, 0.175) circle (1.6pt);
\end{scope}

\draw[gray!35, line width=0.6pt, dashed] (4.7, -0.6) -- (4.7, 2.55);

\begin{scope}[xshift=5.25cm, line width=1.1pt, >=Stealth]
  % Right panel: Categorical trace (closed loop with generous crossing clearance)
  \node[font=\footnotesize, text=oxblue] at (2.88, 2.35) {$\operatorname{tr}(f)=\operatorname{ev}_X\circ\sigma_{X^\vee,X}\circ(\operatorname{id}_{X^\vee}\otimes f)\circ\operatorname{coev}_X$};
  % Coev arc on the left: center (1.75, 0.60), radius 0.75
  \draw[burntorange] (1.00, 0.60) arc[start angle=180, end angle=90, radius=0.75];
  \draw[burntorange] (2.80, 1.35) -- (2.15, 1.35);
  \draw[burntorange, ->] (2.80, 1.35) -- (2.18, 1.35);
  \draw[burntorange] (2.18, 1.35) -- (1.75, 1.35);
  \node[font=\footnotesize, text=burntorange, above] at (2.28, 1.38) {$X^\vee$};
  \draw[prussianblue] (1.00, 0.60) arc[start angle=180, end angle=270, radius=0.75] -- (1.90, -0.15);
  \fill[agreen] (1.00, 0.60) circle (1.7pt);
  \node[font=\scriptsize, text=agreen, left] at (0.93, 0.60) {$\operatorname{coev}_X$};
  % Morphism bead f on bottom X strand: x in [1.90, 2.40], centered at y = -0.15
  \draw[prussianblue, fill=white, line width=0.95pt] (1.90, -0.40) rectangle (2.40, 0.10);
  \node[font=\footnotesize, text=oxblue] at (2.15, -0.15) {$f$};
  \draw[prussianblue, ->] (2.40, -0.15) -- (2.78, -0.15);
  \draw[prussianblue] (2.70, -0.15) -- (2.80, -0.15);
  \node[font=\footnotesize, text=prussianblue, below] at (2.68, -0.26) {$X$};
  % Symmetry crossing sigma on x in [2.80, 4.00], exact midpoint (3.40, 0.60)
  \draw[burntorange] (2.80, 1.35) to[out=0, in=180] (4.00, -0.15);
  \fill[white] (3.40, 0.60) circle (3.8pt);
  \draw[prussianblue] (2.80, -0.15) to[out=0, in=180] (4.00, 1.35);
  \node[font=\scriptsize, text=oxblue, above] at (3.40, 0.98) {$\sigma$};
  % Ev arc on the right: center (4.00, 0.60), radius 0.75, meeting at (4.75, 0.60)
  \draw[prussianblue] (4.00, 1.35) arc[start angle=90, end angle=0, radius=0.75];
  \draw[burntorange] (4.00, -0.15) arc[start angle=-90, end angle=0, radius=0.75];
  \fill[winered] (4.75, 0.60) circle (1.7pt);
  \node[font=\scriptsize, text=winered, right] at (4.82, 0.60) {$\operatorname{ev}_X$};
\end{scope}
{{< /tikz >}}

在普通向量空间 $\mathsf{Vect}_k$ 中，$\sigma_{V^\vee,V}(\varphi\otimes v)=v\otimes\varphi$ 不带任何符号，很容易让人忽略 $\operatorname{coev}_X$ 与 $\operatorname{ev}_X$ 两侧因子的顺序相反、闭合时要经过一次因子交换 $\sigma_{X^\vee,X}$。一旦进入分次向量空间、链复形范畴 $\mathrm{Ch}(k)$，或是 Abel 群范畴 $\mathsf{Ab}$ 在高阶代数中的化身——对称幺半{{< wiki "spectrum" "谱范畴" >}} $(\mathrm{Sp},\otimes,\mathbb S)$，对称同构 $\sigma$ 在次数 $d$ 上自带 Koszul 符号 $(-1)^d$。此时 $(\mathrm{Sp},\otimes,\mathbb S)$ 中的可对偶对象恰好是有限谱 $\mathrm{Sp}^\omega$；对任意有限生象 $K$ 的纬悬谱 $\Sigma^\infty_+ K$，那次交叉带来的交错号使 $\operatorname{tr}(\id_{\Sigma^\infty_+ K})\in\pi_0\Map_{\mathrm{Sp}}(\mathbb S,\mathbb S)=\pi_0(\mathbb S)\cong\mathbb Z$ 直接算出拓扑 Euler 示性数 $\chi(K)$ {{< cite DP80 >}}。

## 伸展范畴中的迹与圆周幂 {#trace-in-spans}

既然 $\mathsf{Ab}$ 升格为 $\mathrm{Sp}$ 后范畴迹给出 Euler 示性数，如果彻底离开加性与稳定世界，在{{< wiki "anima" "生象" >}}范畴 $\mathsf{An}$ 乃至更一般的非加性高阶范畴 $\mathcal C$ 中考察范畴迹，它会呈现出什么几何形态？

先尝试最直接的乘积对称幺半结构 $(\mathcal C,\times,\ast)$，其中 $\mathcal C$ 具有有限积，终对象 $\ast$ 充当幺半单位。若 $X\in\mathcal C$ 在 $(\mathcal C,\times,\ast)$ 中可对偶，由于 $\ast$ 是终对象，任何候选求值态射 $\operatorname{ev}_X\colon X\times X^\vee\to\ast$ 在可缩选择意义下都只能是唯一的终投影，于是第一条三角复合
\[
    X\simeq X\times\ast\xrightarrow{\;\id_X\times\operatorname{coev}_X\;}X\times X^\vee\times X\xrightarrow{\;\operatorname{ev}_X\times\id_X\;}\ast\times X\simeq X
\]
直接丢弃前两个因子而经由终对象 $\ast$ 分解：$X\to\ast\to X$。要求该复合等价于 $\id_X$，就迫使 $X$ 成为终对象 $\ast$ 的收缩核，从而 $X\simeq\ast$。换言之，在任何乘积幺半范畴 $(\mathcal C,\times,\ast)$ 中，除终对象外没有任何可对偶对象。

卡住的地方一目了然：在 $\mathcal C$ 内部其实早已有终投影 $p\colon X\to\ast$ 与对角态射 $\Delta\colon X\to X\times X$，只是构造 $\operatorname{coev}_X\colon\ast\to X\times X$ 需要把 $p$ 反向，构造 $\operatorname{ev}_X\colon X\times X\to\ast$ 又需要把 $\Delta$ 反向。为获得普遍的可对偶性，自然的选择就是转入<strong>{{< wiki "span" "伸展范畴" >}}</strong>（span category）$\mathsf{Span}(\mathcal C)$，把反向箭头正式纳入态射之中。

设 $\mathcal C$ 是具有有限极限（拉回与终对象 $\ast$）的范畴。在伸展范畴 $\mathsf{Span}(\mathcal C)$ 中，对象仍是 $\mathcal C$ 的对象，从 $X$ 到 $Y$ 的态射是屋顶形的伸展
\[
    X\xleftarrow{\;s\;}Z\xrightarrow{\;t\;}Y,
\]
两条伸展 $X\leftarrow Z\rightarrow Y$ 与 $Y\leftarrow W\rightarrow U$ 的复合由 $\mathcal C$ 中的{{< wiki "pullback-category" "拉回" >}} $Z\times_Y W$ 给出 {{< cite Bar17 "§3" >}} {{< cite Hau18 "§5" >}}。因为 $\mathcal C$ 中的乘积 $\times$ 保持拉回，它在 $\mathsf{Span}(\mathcal C)$ 上诱导出以 $\ast$ 为单位对象的对称幺半结构 $(\mathsf{Span}(\mathcal C),\times,\ast)$。注意在 $\mathsf{Span}(\mathcal C)$ 中 $\ast$ 已不再是终对象：从 $\ast$ 到 $\ast$ 的一条伸展 $\ast\leftarrow Z\rightarrow\ast$ 无非就是 $\mathcal C$ 中的一个对象 $Z$，自同态生象满足
\[
    \Map_{\mathsf{Span}(\mathcal C)}(\ast,\ast)\;\simeq\;\mathcal C^\simeq.
\]

现在每个对象 $X\in\mathcal C$ 在 $(\mathsf{Span}(\mathcal C),\times,\ast)$ 中都成为**自对偶对象**（$X^\vee=X$），其余求值与求值恰好由 $p$ 和 $\Delta$ 摆成一对镜像伸展：
\[
    \operatorname{coev}_X=\bigl(\ast\xleftarrow{\;p\;}X\xrightarrow{\;\Delta\;}X\times X\bigr),
    \qquad
    \operatorname{ev}_X=\bigl(X\times X\xleftarrow{\;\Delta\;}X\xrightarrow{\;p\;}\ast\bigr).
\]
先核对三角恒等式为何能缩回 $\id_X$，而迹却不会坍缩。在三角复合 $(\operatorname{ev}_X\times\id_X)\circ(\id_X\times\operatorname{coev}_X)$ 中，需要沿 $X^3$ 对 $\id_X\times\Delta\colon(x,y)\mapsto(x,y,y)$ 与 $\Delta\times\id_X\colon(u,z)\mapsto(u,u,z)$ 取拉回：四个分量被三条路径串成一条不闭合的折线 $x\simeq u\simeq y\simeq z$，顺次收缩自由端点后落回单一的 $X$，两侧外腿皆为 $\id_X$。转而计算 $\operatorname{tr}(\id_X)$ 时，对角态射在因子交换下不变（$\sigma_{X,X}\circ\Delta\simeq\Delta$），将 $\operatorname{coev}_X$ 与 $\operatorname{ev}_X$ 直接复合，所得顶点则是对角线沿自身的拉回 $X\times_{X\times X}X$：两个分量 $x,y$ 之间同时给出了**两条独立的同伦路径** $\alpha,\beta\colon x\simeq y$，首尾相接围成一圈。

{{< cdrow >}}
{{< tikzcd width="195" alt="生象范畴中将两个单点沿两点球面黏合成圆周 S^1 的推出方块" >}}
\ast \sqcup \ast \ar[r] \ar[d] & \ast \ar[d] \\
\ast \ar[r] & S^1 \ar[ul, phantom, very near start, "\ulcorner"]
{{< /tikzcd >}}
<span class="cdsep">\(\xrightarrow{\;X^{(-)}\;}\)</span>
{{< tikzcd width="225" alt="范畴 C 中将圆周的推出方块反转为对角线自交拉回方块的交换图" >}}
X^{S^1} \ar[r] \ar[d] \ar[dr, phantom, very near start, "\lrcorner"] & X \ar[d, "\Delta"] \\
X \ar[r, "\Delta"'] & X \times X
{{< /tikzcd >}}
{{< /cdrow >}}

把这一观察写成精确的泛性质，任意有限生象 $K$ 在具全有限极限的范畴 $\mathcal C$ 中都能对对象 $X$ 取**幂对象**（cotensor，即常值图式的极限）$X^K\coloneqq\lim_K X$，由自然等价
\[
    \Map_{\mathcal C}(T,X^K)\;\simeq\;\Map_{\mathsf{An}}\bigl(K,\Map_{\mathcal C}(T,X)\bigr)
\]
刻画。

{{< proposition id="prop-span-trace" title="伸展范畴中的迹与圆周幂" >}}
设 $\mathcal C$ 是具有有限极限的范畴。每个对象 $X\in\mathcal C$ 在对称幺半范畴 $(\mathsf{Span}(\mathcal C),\times,\ast)$ 中皆自对偶，且其恒等态射的范畴迹在 $\Map_{\mathsf{Span}(\mathcal C)}(\ast,\ast)\simeq\mathcal C^\simeq$ 中给出圆周幂对象：
\[
    \operatorname{tr}(\id_X)\;\simeq\;X\times_{X\times X}X\;\simeq\;X^{S^1}.
\]
{{< /proposition >}}

{{< proof >}}
圆周 $S^1$ 在 $\mathsf{An}$ 中表为两份单点沿零维球面 $S^0=\ast\sqcup\ast$ 黏合的推出 $S^1\simeq\ast\sqcup_{\ast\sqcup\ast}\ast$。反变函子 $K\mapsto X^K$ 把有限生象的余极限映为 $\mathcal C$ 中的极限，且满足 $X^\ast\simeq X$ 与 $X^{\ast\sqcup\ast}\simeq X\times X$；折叠映射 $\ast\sqcup\ast\to\ast$ 诱导的正是对角态射 $\Delta\colon X\to X\times X$。因此左方的推出方块经 $X^{(-)}$ 作用后直接化为右方的拉回方块，给出 $X^{S^1}\simeq X\times_{X\times X}X\simeq\operatorname{tr}(\id_X)$。
{{< /proof >}}

取 $\mathcal C=\mathsf{An}$，幂对象就是映射生象，立得
\[
    \operatorname{tr}(\id_X)\;\simeq\;\Map_{\mathsf{An}}(S^1,X)\;=\;\mathcal LX,
\]
即 $X$ 的**自由环空间**（free loop space）；若进一步把普通态射 $f\colon X\to X$ 嵌入为正向伸展 $X\xleftarrow{\id_X}X\xrightarrow{f}X$，同一公式算出的 $\operatorname{tr}(f)\simeq X\times_{(\id_X,f),\,X\times X,\,\Delta}X$ 则是记录点 $x$ 连同回路 $f(x)\simeq x$ 的同伦不动点生象 $\mathcal L_f X$。反观集合范畴 $\mathcal C=\mathsf{Set}$ 等普通 $1$-范畴，由于映射生象都是{{< wiki "static-anima" "静止" >}}的，从连通的 $S^1$ 映入离散集合的映射恒为常值，$X^{S^1}$ 当场退化回 $X$ 本身（对有限集而言，$\ast\leftarrow X\rightarrow\ast$ 的基数 $|X|$ 恰是维数）。圆周 $S^1$ 从一开始就藏在迹的定义里，只是 $1$-范畴抹去了对角线自交处的高阶同伦，才将整座自由环空间压扁成了单纯的点集计数。

## 谱几何、余伸展与交换环谱的 $\mathrm{THH}$ {#cospans-and-commutative-thh}

如果把 {{< thmref "prop-span-trace" >}} 中的几何背景换成代数几何乃至**谱代数几何**（spectral algebraic geometry），仿射几何对象的范畴本身定义为代数范畴的反范畴——正如经典仿射概形范畴是 $\mathsf{Aff}=\mathsf{CRing}^{\mathrm{op}}$（见[《从方程的解到拟凝聚模》](/zh/notes/from-equations-to-quasi-coherent-modules/)），仿射 $\mathbb E_\infty$-概形范畴正是交换环谱范畴的反范畴 $\mathsf{Aff}_{\mathbb E_\infty}\coloneqq\mathrm{CAlg}(\mathrm{Sp})^{\mathrm{op}}$。要在几何侧 $\mathcal G=\mathcal C^{\mathrm{op}}$ 上沿用 $\mathsf{Span}(\mathcal G)$ 计算迹，翻回代数侧 $\mathcal C$ 来写，伸展恰好反转成**余伸展**（cospan）：
\[
    \mathsf{Span}(\mathcal C^{\mathrm{op}})\;\simeq\;\mathsf{Cospan}(\mathcal C).
\]

一般地，设 $\mathcal C$ 是具有有限余极限（推出与始对象 $\varnothing$）的范畴。在**余伸展范畴** $\mathsf{Cospan}(\mathcal C)$ 中，从 $X$ 到 $Y$ 的态射是余伸展 $X\xrightarrow{i}Z\xleftarrow{j}Y$，复合由 $\mathcal C$ 中的推出 $Z\sqcup_Y W$ 给出。几何侧 $\mathcal C^{\mathrm{op}}$ 的有限积与终对象，翻到代数侧 $\mathcal C$ 就是有限余积 $\sqcup$ 与始对象 $\varnothing$，因而在 $\mathsf{Cospan}(\mathcal C)$ 上赋予对称幺半结构 $(\mathsf{Cospan}(\mathcal C),\sqcup,\varnothing)$，自同态生象满足 $\Map_{\mathsf{Cospan}(\mathcal C)}(\varnothing,\varnothing)\simeq\mathcal C^\simeq$。记唯一始态射为 $\eta_X\colon\varnothing\to X$，余对角折叠态射为 $\nabla\colon X\sqcup X\to X$，每个对象 $X\in\mathcal C$ 在 $(\mathsf{Cospan}(\mathcal C),\sqcup,\varnothing)$ 中都以 $X^\vee=X$ 自对偶：
\[
    \operatorname{coev}_X=\bigl(\varnothing\xrightarrow{\;\eta_X\;}X\xleftarrow{\;\nabla\;}X\sqcup X\bigr),
    \qquad
    \operatorname{ev}_X=\bigl(X\sqcup X\xrightarrow{\;\nabla\;}X\xleftarrow{\;\eta_X\;}\varnothing\bigr).
\]

当 $\mathcal C$ 是{{< wiki "presentable-category" "可表现范畴" >}}（presentable category）时，$\mathcal C$ 拥有全部小余极限，天然容许生象范畴 $\mathsf{An}$ 的**余幂张量作用**（tensoring over $\mathsf{An}$）：对任意生象 $K\in\mathsf{An}$ 与对象 $X\in\mathcal C$，常值图式沿 $K$ 的余极限定义出余幂对象
\[
    K\odot X\;\coloneqq\;\operatorname*{colim}_{K}X,
\]
由伴随等价 $\Map_{\mathcal C}(K\odot X,Y)\simeq\Map_{\mathsf{An}}\bigl(K,\Map_{\mathcal C}(X,Y)\bigr)$ 唯一刻画——放到对偶的几何侧 $\mathcal C^{\mathrm{op}}$ 中看，$K\odot X$ 正是幂对象 $(\Spec X)^K$ 的坐标代数。因为左伴随函子 $(-)\odot X\colon\mathsf{An}\to\mathcal C$ 保持一切余极限，将 $S^1\simeq\ast\sqcup_{\ast\sqcup\ast}\ast$ 代入便把折叠映射送到 $\nabla\colon X\sqcup X\to X$，与 {{< thmref "prop-span-trace" >}} 在 $\mathcal C^{\mathrm{op}}$ 上算出的迹逐项对应。

{{< corollary id="cor-cospan-trace" title="余伸展范畴中的迹与圆周余幂" >}}
设 $\mathcal C$ 是可表现范畴（或任意具有有限余极限的范畴）。每个对象 $X\in\mathcal C$ 在 $(\mathsf{Cospan}(\mathcal C),\sqcup,\varnothing)$ 中皆自对偶，且其恒等态射的范畴迹在 $\Map_{\mathsf{Cospan}(\mathcal C)}(\varnothing,\varnothing)\simeq\mathcal C^\simeq$ 中由圆周余幂给出：
\[
    \operatorname{tr}(\id_X)\;\simeq\;X\sqcup_{X\sqcup X}X\;\simeq\;S^1\odot X\;=\;\operatorname*{colim}_{S^1}X.
\]
{{< /corollary >}}

现在回到谱代数几何 $\mathsf{Aff}_{\mathbb E_\infty}=\mathrm{CAlg}(\mathrm{Sp})^{\mathrm{op}}$，在 {{< thmref "cor-cospan-trace" >}} 中取可表现范畴 $\mathcal C=\mathrm{CAlg}(\mathrm{Sp})$ {{< cite HA "§3.2.4" >}}。对照 $\mathrm{CAlg}(\mathrm{Sp})$ 中的有限余极限字典（对应几何侧 $\mathsf{Aff}_{\mathbb E_\infty}$ 中的终概形 $\Spec\mathbb S$、乘积与纤维积）：
- **始对象**是球谱 $\mathbb S$，对任意 $A\in\mathrm{CAlg}(\mathrm{Sp})$，唯一始态射即单位映射 $\eta_A\colon\mathbb S\to A$；
- **二元余积**是球谱上的导出张量积 $A\otimes_{\mathbb S}B$，余对角折叠态射 $\nabla\colon A\otimes_{\mathbb S}A\to A$ 恰好是环谱的乘法映射 $\mu_A$（对应几何对角线 $\Delta\colon\Spec A\to\Spec A\times_{\Spec\mathbb S}\Spec A$）；
- **推出** $B\sqcup_R C$ 由相对张量积 $B\otimes_R C$ 给出 {{< cite HA "Prop. 3.2.4.7" >}}。

将这三项字典代入 $(\mathsf{Cospan}(\mathrm{CAlg}(\mathrm{Sp})),\otimes_{\mathbb S},\mathbb S)$——等价于在谱几何侧 $\mathsf{Span}(\mathsf{Aff}_{\mathbb E_\infty})$ 中对仿射 $\mathbb E_\infty$-概形 $\Spec A$ 取迹——任意交换环谱 $A\in\mathrm{CAlg}(\mathrm{Sp})$ 上恒等态射的范畴迹便自动给出**拓扑 Hochschild 同调**（Topological Hochschild Homology，McClure–Staffeldt {{< cite MS93 >}}、Nikolaus–Scholze {{< cite NS18 "§IV.2" >}}）：
\[
    \mathrm{THH}(A)\;\coloneqq\;\operatorname{tr}(\id_A)\;\simeq\;S^1\odot A\;=\;\operatorname*{colim}_{S^1}{}^{\mathrm{CAlg}(\mathrm{Sp})}A\;\simeq\;A\otimes_{A\otimes_{\mathbb S}A}A,
\]
其中分母 $A\otimes_{\mathbb S}A$ 两侧均沿乘法 $\mu_A\colon A\otimes_{\mathbb S}A\to A$ 作用于 $A$。按余幂伴随，对任意 $B\in\mathrm{CAlg}(\mathrm{Sp})$ 有
\[
    \Map_{\mathsf{Aff}_{\mathbb E_\infty}}\bigl(\Spec B,\Spec\mathrm{THH}(A)\bigr)\;\simeq\;\Map_{\mathrm{CAlg}(\mathrm{Sp})}\bigl(S^1\odot A,B\bigr)\;\simeq\;\Map_{\mathsf{An}}\bigl(S^1,\Map_{\mathsf{Aff}_{\mathbb E_\infty}}(\Spec B,\Spec A)\bigr),
\]
即 $\Spec\mathrm{THH}(A)\simeq(\Spec A)^{S^1}$ 在字面上就是 $\Spec A$ 的谱自由环空间；同时余极限直接在 $\mathrm{CAlg}(\mathrm{Sp})$ 内取定，使 $\mathrm{THH}(A)$ 天然带有 $\mathbb E_\infty$-环谱结构，并由圆周旋转 $S^1\to\operatorname{Aut}_{\mathsf{An}}(S^1)$ 继承每一步皆为 $\mathbb E_\infty$-自同构的相容 $S^1$-作用。

{{< tikz width="360" alt="单纯圆周在三阶处沿圆环排列四个张量因子 a_0, a_1, a_2, a_3，相邻面映射合并相邻弧段，末一个面映射绕过基点将 a_3 与 a_0 相乘" caption="单纯圆周 $\Delta^1/\partial\Delta^1$ 在 $n=3$ 阶有 $4$ 个顶点，对应循环杠构造中的 $A^{\otimes 4}$：$d_0,d_1,d_2$ 依次合并顺时针相邻因子，末面映射 $d_3$ 绕回基点给出 $(a_3a_0)\otimes a_1\otimes a_2$。" >}}
\begin{scope}[line width=1.05pt, >=Stealth]
  \draw[prussianblue!35, line width=1.2pt] (0,0) circle (1.45cm);
  % Directed arcs indicating cyclic order
  \draw[prussianblue, ->] (82:1.45cm) arc[start angle=82, end angle=10, radius=1.45cm];
  \draw[prussianblue, ->] (-10:1.45cm) arc[start angle=-10, end angle=-82, radius=1.45cm];
  \draw[prussianblue, ->] (-98:1.45cm) arc[start angle=-98, end angle=-170, radius=1.45cm];
  \draw[winered, ->, line width=1.2pt] (170:1.45cm) arc[start angle=170, end angle=98, radius=1.45cm];
  % 4 vertices around the circle
  \fill[oxblue] (90:1.45cm) circle (2.2pt);
  \fill[prussianblue] (0:1.45cm) circle (2.0pt);
  \fill[prussianblue] (-90:1.45cm) circle (2.0pt);
  \fill[prussianblue] (180:1.45cm) circle (2.0pt);
  % Vertex labels
  \node[font=\footnotesize, text=oxblue, above] at (90:1.58cm) {$a_0$};
  \node[font=\footnotesize, text=prussianblue, right] at (0:1.58cm) {$a_1$};
  \node[font=\footnotesize, text=prussianblue, below] at (-90:1.58cm) {$a_2$};
  \node[font=\footnotesize, text=prussianblue, left] at (180:1.58cm) {$a_3$};
  % Face map labels anchored outward from the circle
  \node[font=\scriptsize, text=agreen, above right] at (45:1.54cm) {$d_0\colon a_0a_1$};
  \node[font=\scriptsize, text=agreen, below right] at (-45:1.54cm) {$d_1\colon a_1a_2$};
  \node[font=\scriptsize, text=agreen, below left] at (-135:1.54cm) {$d_2\colon a_2a_3$};
  \node[font=\scriptsize, text=winered, above left] at (135:1.54cm) {$d_3\colon a_3a_0$};
  % Center label
  \node[font=\footnotesize, text=oxblue] at (0,0) {$S^1\odot A$};
\end{scope}
{{< /tikz >}}

如果改将圆周表为{{< wiki "simplicial-circle" "单纯圆周" >}}的{{< wiki "geometric-realization-simplicial" "几何实现" >}} $S^1\simeq|\Delta^1/\partial\Delta^1|$（它在第 $n$ 阶恰好有 $n+1$ 个点），遗忘函子 $\mathrm{CAlg}(\mathrm{Sp})\to\mathrm{Sp}$ 保持一切{{< wiki "sifted-colimit" "筛余极限" >}}——特别是沿 $\mathbb{\Delta}^{\mathrm{op}}$ 的几何实现（见[《生象化：从乘积预层到生象交换环》](/zh/notes/animation-and-animated-rings/#sifted-colimits)）——便将 $\mathrm{THH}(A)$ 的底层谱展开为**循环杠构造**（cyclic bar construction）$\operatorname*{colim}_{[n]\in\mathbb{\Delta}^{\mathrm{op}}}A^{\otimes(n+1)}$。若把 $\mathrm{CAlg}(\mathrm{Sp})$ 换回普通交换环 $k$ 上的导出交换代数范畴 $\mathrm{CAlg}(\mathsf D(k))$，始对象从 $\mathbb S$ 退回 $k$，同一公式还原导出 Hochschild 同调 $\mathrm{HH}(A/k)\simeq A\otimes^{\mathbb L}_{A\otimes^{\mathbb L}_k A}A$。把底环下沉到 $\mathbb S$ 会实质改变同伦群：对 $A=\mathbb F_p$，相对 $\mathbb Z$ 只有除幂代数 $\pi_\ast\mathrm{HH}(\mathbb F_p/\mathbb Z)\cong\Gamma_{\mathbb F_p}(x)$（$|x|=2$，$x^p=0$），而在绝对底环 $\mathbb S$ 上，Bökstedt 定理消去全部幂零截断，给出多项式环 $\pi_\ast\mathrm{THH}(\mathbb F_p)\cong\mathbb F_p[u]$（$|u|=2$）{{< cite Bok85 >}} {{< cite NS18 "Thm. IV.4.11" >}}。

## 非交换情形：模范畴与 Lurie 张量积 {#noncommutative-thh}

当 $A\in\mathrm{Alg}(\mathrm{Sp})$ 只是结合环谱（$\mathbb E_1$-环谱）而不交换时，$A\otimes_{\mathbb S}B$ 不再是 $\mathrm{Alg}(\mathrm{Sp})$ 中的余积，无法再把 $A$ 放进 $\mathsf{Cospan}(\mathrm{Alg}(\mathrm{Sp}))$。要为非交换环谱定义同样的迹，只需将视角抬高一阶，回到第一节的线性代数原型，把向量空间换成**模范畴**。

记 $(\mathrm{Pr}^{\mathrm L}_{\mathrm{st}},\otimes,\mathrm{Sp})$ 为可表现{{< wiki "stable-category" "稳定范畴" >}}与保余极限函子构成的对称幺半范畴，配备 Lurie 张量积 $\otimes$，单位对象为谱范畴 $\mathrm{Sp}$（其可对偶范畴刻画见[《Efimov K-理论导引》](/zh/notes/introduction-to-efimov-k-theory/#compact-morphisms-and-dualisable-categories)）。考察赋模函子
\[
    \mathrm{Mod}_{(-)}\colon\mathrm{Alg}(\mathrm{Sp})\longrightarrow\mathrm{Pr}^{\mathrm L}_{\mathrm{st}},
    \qquad A\longmapsto\mathrm{Mod}_A,
\]
其中我们约定 $\mathrm{Mod}_A$ 表示右 $A$-模范畴（从而左 $A$-模范畴即 $\mathrm{Mod}_{A^{\mathrm{op}}}$），环谱同态 $A\to B$ 映为纯量扩张 $(-)\otimes_A B$ {{< cite HA "§4.8.5" >}}。每个 $\mathrm{Mod}_A$ 由紧生成元 $A$ 在余极限下生成，在 $(\mathrm{Pr}^{\mathrm L}_{\mathrm{st}},\otimes,\mathrm{Sp})$ 中是可对偶对象，其对偶恰好是反环谱上的模范畴 $(\mathrm{Mod}_A)^\vee\simeq\mathrm{Mod}_{A^{\mathrm{op}}}$。

正对第一节中的 $\Hom_k(V,W)\cong V^\vee\otimes_k W$，在 $\mathrm{Pr}^{\mathrm L}_{\mathrm{st}}$ 中用 Lurie 张量积计算两个模范畴之间的保余极限函子范畴，由 $\mathrm{Mod}_{A^{\mathrm{op}}}\otimes\mathrm{Mod}_B\simeq\mathrm{Mod}_{A^{\mathrm{op}}\otimes_{\mathbb S}B}$ 立得典范等价 {{< cite HA "Thm. 4.8.4.6" >}}
\[
    \Fun^{\mathrm L}(\mathrm{Mod}_A,\mathrm{Mod}_B)
    \;\simeq\;(\mathrm{Mod}_A)^\vee\otimes\mathrm{Mod}_B
    \;\simeq\;\mathrm{Mod}_{A^{\mathrm{op}}}\otimes\mathrm{Mod}_B
    \;\simeq\;{}_A\mathrm{Bimod}_B,
\]
其中 $(A,B)$-双模 $P\in{}_A\mathrm{Bimod}_B$（左 $A$-作用、右 $B$-作用）对应的保余极限函子正是张量核运算 $X\mapsto X\otimes_A P$。

取 $B=A$，又因为从单位对象 $\mathrm{Sp}$ 出发的保余极限函子 $\Fun^{\mathrm L}(\mathrm{Sp},\mathcal E)\simeq\mathcal E$ 完全由球谱 $\mathbb S$ 的像决定，第一节开篇的伴随转译在二阶层面上重现为
\[
    \operatorname{End}_{\mathrm{Pr}^{\mathrm L}_{\mathrm{st}}}(\mathrm{Mod}_A)
    =\Fun^{\mathrm L}(\mathrm{Mod}_A,\mathrm{Mod}_A)
    \;\simeq\;\Fun^{\mathrm L}\bigl(\mathrm{Sp},(\mathrm{Mod}_A)^\vee\otimes\mathrm{Mod}_A\bigr)
    \;\simeq\;{}_A\mathrm{Bimod}_A.
\]
对偶结构中的两条基本态射随之完全显式化：
- **余求值** $\operatorname{coev}_{\mathrm{Mod}_A}\colon\mathrm{Sp}\to(\mathrm{Mod}_A)^\vee\otimes\mathrm{Mod}_A\simeq{}_A\mathrm{Bimod}_A$ 对应恒等自函子 $\id_{\mathrm{Mod}_A}\simeq(-)\otimes_A A$，因而把 $\mathbb S$ 送到对角双模 ${}_A A_A$；
- **求值** $\operatorname{ev}_{\mathrm{Mod}_A}\colon\mathrm{Mod}_A\otimes\mathrm{Mod}_{A^{\mathrm{op}}}\to\mathrm{Sp}$ 把右模与左模沿 $A$ 作相对张量积 $X_A\boxtimes{}_A Y\mapsto X\otimes_A Y$。先经对称同构 $\sigma\colon\mathrm{Mod}_{A^{\mathrm{op}}}\otimes\mathrm{Mod}_A\xrightarrow{\sim}\mathrm{Mod}_A\otimes\mathrm{Mod}_{A^{\mathrm{op}}}$ 交换因子再取求值，在自由生成元 ${}_A A\otimes_{\mathbb S}A_A$ 上算出 $A_A\otimes_A{}_A A\simeq A$，由保余极限性延拓到全体双模 $M\in{}_A\mathrm{Bimod}_A$ 即为 $M\mapsto M\otimes_{A\otimes_{\mathbb S}A^{\mathrm{op}}}A$。

在 $(\mathrm{Pr}^{\mathrm L}_{\mathrm{st}},\otimes,\mathrm{Sp})$ 中对 $\mathrm{Mod}_A$ 直接施用 {{< thmref "def-categorical-trace" >}} 计算恒等态射的范畴迹，并在 $\mathbb S\in\mathrm{Sp}$ 处求值，便得到任意结合环谱 $A\in\mathrm{Alg}(\mathrm{Sp})$ 的**拓扑 Hochschild 同调** {{< cite HSS17 "§2, §4" >}}
\[
    \mathrm{THH}(A)\;\coloneqq\;\operatorname{tr}\bigl(\id_{\mathrm{Mod}_A}\bigr)(\mathbb S)\;\simeq\;A\otimes_{A\otimes_{\mathbb S}A^{\mathrm{op}}}A.
\]
当 $A$ 交换时，$A^{\mathrm{op}}=A$，上式与上一节由 $S^1\odot A$ 算出的结果完全一致；对一般非交换的 $A$，把对角双模 ${}_A A_A$ 展开为双侧杠消解 $B_n(A,A,A)=A\otimes_{\mathbb S}A^{\otimes n}\otimes_{\mathbb S}A$ 再施用 $(-)\otimes_{A\otimes_{\mathbb S}A^{\mathrm{op}}}A$，首尾两端的 $A$ 闭合相乘，同样还原出循环杠构造 $\operatorname*{colim}_{[n]\in\mathbb{\Delta}^{\mathrm{op}}}A^{\otimes(n+1)}$ 连同其圆周 $S^1$-作用。不仅如此，既然 $\mathrm{THH}(A)$ 只依赖于模范畴 $\mathrm{Mod}_A\simeq\operatorname{Ind}(\mathrm{Perf}(A))$，只要两个环谱满足 $\mathrm{Mod}_A\simeq\mathrm{Mod}_B$（例如 $B=M_r(A)$ 为矩阵环谱），便自动有 $\mathrm{THH}(A)\simeq\mathrm{THH}(B)$，即 **Morita 不变性**不证自明。

## 圆周的旋转、有限覆盖与拓扑循环同调 $\mathrm{TC}$ {#circle-covers-and-tc}

走到这里，无论是生象上的 $\mathcal LX=\Map(S^1,X)$ 还是环谱上的 $\mathrm{THH}(A)$，范畴迹算出的不变量都围绕着同一个几何核心——圆周 $S^1\simeq\mathbb R/\mathbb Z$。要从 $\mathrm{THH}$ 跨向**拓扑循环同调**（Topological Cyclic Homology，$\mathrm{TC}$），只需把圆周自身拥有的两类对称性全部用足：
1. **连续旋转**：圆周群 $S^1$ 通过平移对自身连续作用；
2. **有限覆盖**：对每个素数 $p$（以及正整数 $n$），$p$ 倍角映射给出 $S^1$ 到自身的 $p$ 重有限覆盖，把商圆周重新等同于自身：
\[
    \rho_p\colon S^1\twoheadrightarrow S^1/C_p\cong S^1,\qquad z\longmapsto z^p,
\]
其中核 $C_p\subset S^1$ 为 $p$ 阶循环子群，覆盖的每个纤维都是由 $p$ 个点组成的自由 $C_p$-轨道。

先在第二节的自由环空间 $\mathcal LX=\Map_{\mathsf{An}}(S^1,X)$ 上看这两套结构如何配合。旋转赋予 $\mathcal LX$ 天然的 $S^1$-作用；限制到子群 $C_p\subset S^1$ 取同伦不动点时，由于 $C_p$ 在源空间 $S^1$ 上自由作用，同伦商 $S^1_{hC_p}$ 等价于拓扑商 $S^1/C_p$，从而沿同构 $S^1/C_p\cong S^1$（即把一条环路绕行 $p$ 圈：$\gamma\mapsto\gamma\circ\rho_p$）直接给出 $S^1$-等变等价
\[
    \varphi_p^{\mathrm{un}}\colon\mathcal LX=\Map(S^1,X)\xrightarrow{\;\sim\;}\Map(S^1/C_p,X)\simeq(\mathcal LX)^{hC_p}.
\]

转到谱范畴中的 $\mathrm{THH}(A)$，如何把这套“沿 $p$ 重覆盖拉回”搬到代数侧？对任意带 $C_p$-作用的谱 $M$，同伦轨道 $M_{hC_p}$ 与同伦不动点 $M^{hC_p}$ 之间由范数映射 $\mathrm{Nm}_{C_p}$ 相连，其余纤维定义为 **Tate 构造**（Tate construction）
\[
    M_{hC_p}\xrightarrow{\;\mathrm{Nm}_{C_p}\;}M^{hC_p}\xrightarrow{\;\mathrm{can}\;}M^{tC_p}\coloneqq\cofib(\mathrm{Nm}_{C_p}).
\]
观察覆盖 $S^1\twoheadrightarrow S^1/C_p$ 的单个纤维：底圆周上的一点标着一份 $A$，上方纤维里的 $p$ 个点则标着 $A^{\otimes p}$，并由 $C_p$ 轮换这 $p$ 个因子。在谱或普通环中，朴素对角映射 $a\mapsto a\otimes\cdots\otimes a$ 并不保持加法——展开 $(a+b)^{\otimes p}$ 会多出混合交叉项——但所有混合项恰好都是真子群（自由 $C_p$-轨道）诱导的范数像，商去 $\mathrm{Nm}_{C_p}$ 进入 Tate 构造后便一并归零，从而对任意谱 $A$ 都存在典范的 **Tate 对角** $\Delta_p\colon A\to(A^{\otimes p})^{tC_p}$（当 $A\in\mathrm{CAlg}(\mathrm{Sp})$ 时它还是 $\mathbb E_\infty$-环同态）{{< cite NS18 "§III.1" >}}。

{{< tikz width="500" alt="左侧为底圆周 S^1/C_p，上方单点标有 A 并带剩余圆周旋转；右侧为 p 重覆盖圆周 S^1（以 p=3 示意），纤维中三个点各标有 A 并由 C_p 轮换，中间上箭头表示覆盖映射，下箭头表示由 Tate 对角诱导的分圆 Frobenius" caption="圆周的 $p$ 重覆盖 $\rho_p\colon S^1\twoheadrightarrow S^1/C_p\cong S^1$（图中取 $p=3$）：底圆周上单点处的 $A$ 在上方纤维中拉成受 $C_p$ 轮换的 $A^{\otimes p}$，逐纤维施用 Tate 对角 $\Delta_p$ 便拼出 $S^1$-等变的分圆 Frobenius $\varphi_p\colon\mathrm{THH}(A)\to\mathrm{THH}(A)^{tC_p}$。" >}}
\begin{scope}[line width=1.05pt, >=Stealth]
  % Left circle: Base S^1 / C_p \cong S^1
  \node[font=\footnotesize, text=oxblue] at (-3.15, 1.82) {$S^1/C_p\cong S^1$};
  \draw[prussianblue!75, line width=1.2pt] (-3.15, 0) circle (1.08cm);
  \fill[oxblue] (-3.15, 1.08) circle (2.2pt);
  \node[font=\footnotesize, text=oxblue, above] at (-3.15, 1.15) {$A$};
  \draw[agreen, ->, line width=0.95pt] (-3.15, 0) ++(215:0.52cm) arc[start angle=215, end angle=-75, radius=0.52cm];
  \node[font=\scriptsize, text=agreen] at (-3.15, 0) {$S^1$};

  % Middle arrows: p-fold cover vs Tate diagonal / cyclotomic Frobenius
  \draw[prussianblue, <-, line width=1.05pt] (-1.45, 0.38) -- (1.45, 0.38);
  \node[font=\scriptsize, text=prussianblue, above] at (0, 0.42) {$\rho_p\colon z\mapsto z^p$};
  \draw[winered, ->, line width=1.05pt] (-1.45, -0.32) -- (1.45, -0.32);
  \node[font=\scriptsize, text=winered, above] at (0, -0.28) {$\Delta_p\colon A\to(A^{\otimes p})^{tC_p}$};
  \node[font=\scriptsize, text=winered, below] at (0, -0.40) {$\varphi_p\colon\mathrm{THH}(A)\to\mathrm{THH}(A)^{tC_p}$};

  % Right circle: Covering S^1 with p=3 fiber points
  \node[font=\footnotesize, text=oxblue] at (3.15, 1.82) {$S^1$};
  \draw[prussianblue!75, line width=1.2pt] (3.15, 0) circle (1.08cm);
  \fill[prussianblue] (3.15, 1.08) circle (2.1pt);
  \fill[prussianblue] (3.15, 0) ++(210:1.08cm) circle (2.1pt);
  \fill[prussianblue] (3.15, 0) ++(330:1.08cm) circle (2.1pt);
  \node[font=\footnotesize, text=prussianblue, above] at (3.15, 1.15) {$A$};
  \node[font=\footnotesize, text=prussianblue, below left] at ($(3.15,0)+(210:1.12cm)$) {$A$};
  \node[font=\footnotesize, text=prussianblue, below right] at ($(3.15,0)+(330:1.12cm)$) {$A$};
  % Internal C_p cyclic permutation arrows
  \draw[burntorange, ->, dashed, line width=0.9pt] (3.15, 0) ++(102:0.62cm) arc[start angle=102, end angle=198, radius=0.62cm];
  \draw[burntorange, ->, dashed, line width=0.9pt] (3.15, 0) ++(222:0.62cm) arc[start angle=222, end angle=318, radius=0.62cm];
  \draw[burntorange, ->, dashed, line width=0.9pt] (3.15, 0) ++(342:0.62cm) arc[start angle=342, end angle=438, radius=0.62cm];
  \node[font=\scriptsize, text=burntorange] at (3.15, 0) {$C_p$};
\end{scope}
{{< /tikz >}}

把点上的 Tate 对角沿 $p$ 重覆盖 $S^1\twoheadrightarrow S^1/C_p\cong S^1$ 的纤维组装起来——在交换情形下直接对 $(S^1/C_p)\odot A$ 逐纤维作用，在一般结合环谱情形下对循环杠构造做 $p$ 重边细分使第 $n$ 阶变为 $(A^{\otimes(n+1)})^{\otimes p}$ 再逐阶施用 $\Delta_p$——便对每个素数 $p$ 给出 $S^1$-等变的**分圆 Frobenius**（cyclotomic Frobenius）{{< cite NS18 "§III.3, §IV.2" >}}
\[
    \varphi_p\colon\mathrm{THH}(A)\longrightarrow\mathrm{THH}(A)^{tC_p},
\]
其中右端通过商群同构 $S^1/C_p\cong S^1$ 承载剩余的圆周旋转作用。一个带有 $S^1$-作用与全族 $S^1$-等变映射 $\{\varphi_p\}_p$ 的谱，正是 Nikolaus–Scholze 意义下的**分圆谱**（cyclotomic spectrum）。

现在把圆周的两套结构合拢：先对整圈连续旋转取同伦不动点与 Tate 构造，分别记为负拓扑循环同调与周期拓扑循环同调
\[
    \mathrm{TC}^-(A)\coloneqq\mathrm{THH}(A)^{hS^1},
    \qquad
    \mathrm{TP}(A)\coloneqq\mathrm{THH}(A)^{tS^1}.
\]
从 $\mathrm{THH}(A)^{hS^1}$ 出发，前往 $\bigl(\mathrm{THH}(A)^{tC_p}\bigr)^{h(S^1/C_p)}$ 同时存在两条自然映射：一条是由旋转不动点直接投向 Tate 商的典范映射 $\mathrm{can}_p$（利用 $\mathrm{THH}(A)^{hS^1}\simeq(\mathrm{THH}(A)^{hC_p})^{h(S^1/C_p)}$），另一条是对分圆 Frobenius 取 $S^1$-同伦不动点所得的 $\varphi_p^{hS^1}$。要求两套对称性在所有素数 $p$ 上一致相合，取两者的等化子（即差映射的同伦纤维），便对连合结合环谱 $A$（此时 $\mathrm{THH}(A)$ 有同伦下界，Nikolaus–Scholze 定理证明无需再追踪高阶 $C_{p^n}$-覆盖塔 {{< cite NS18 "Def. II.1.8, Thm. II.3.8" >}}）定义出**拓扑循环同调**：
\[
    \mathrm{TC}(A)\;\coloneqq\;\operatorname{Eq}\!\left(
        \mathrm{THH}(A)^{hS^1}
        \;\underset{\varphi}{\overset{\mathrm{can}}{\rightrightarrows}}\;
        \prod_{p}\bigl(\mathrm{THH}(A)^{tC_p}\bigr)^{h(S^1/C_p)}
    \right).
\]
在单个素数 $p$ 处作 $p$-进完备化后，Tate 轨道引理进一步给出 $(\mathrm{THH}(A)^{tC_p})^{h(S^1/C_p)}\simeq\mathrm{TP}(A)^\wedge_p$，上式随之化简为单条纤维列 $\mathrm{TC}(A)^\wedge_p\simeq\operatorname{fib}\bigl(\mathrm{can}_p-\varphi_p\colon\mathrm{TC}^-(A)^\wedge_p\to\mathrm{TP}(A)^\wedge_p\bigr)$ {{< cite NS18 "Cor. II.4.9" >}}。回望整条线索，完美 $A$-模上的范畴迹在 $\mathrm{THH}(A)$ 中落下的类天然既对 $S^1$ 旋转不变、又被一切 $p$ 重覆盖的 $\varphi_p$ 所固定，因而从 Dennis 迹 $K(A)\to\mathrm{THH}(A)$ 一路提升为**分圆迹**（cyclotomic trace）$K(A)\to\mathrm{TC}(A)$，成为借助同伦论计算代数 $K$-理论（见[《代数 K-理论导引》](/zh/notes/introduction-to-algebraic-k-theory/)）的主干桥梁 {{< cite BHM93 >}} {{< cite DGM13 >}}。

## 参考文献 {#references}

<ul class="refs">
  <li id="ref-Bar17">
    <span class="ref-label">[Bar17]</span>
    <strong>Clark&nbsp;Barwick</strong>.
    <em>Spectral Mackey functors and equivariant algebraic K-theory (I)</em>.
    Advances in Mathematics 304, 2017, 646–727.
    <a href="https://arxiv.org/abs/1404.0108">arXiv:1404.0108</a>.
  </li>

  <li id="ref-BHM93">
    <span class="ref-label">[BHM93]</span>
    <strong>Marcel&nbsp;Bökstedt</strong>, <strong>Wu&nbsp;Chung&nbsp;Hsiang</strong>, and <strong>Ib&nbsp;Madsen</strong>.
    <em>The cyclotomic trace and algebraic K-theory of spaces</em>.
    Inventiones Mathematicae 111(3), 1993, 465–539.
  </li>

  <li id="ref-Bok85">
    <span class="ref-label">[Bok85]</span>
    <strong>Marcel&nbsp;Bökstedt</strong>.
    <em>Topological Hochschild homology of $\mathbb Z$ and $\mathbb Z/p$</em>.
    Preprint, Universität Bielefeld, 1985.
  </li>

  <li id="ref-DGM13">
    <span class="ref-label">[DGM13]</span>
    <strong>Bjørn&nbsp;Ian&nbsp;Dundas</strong>, <strong>Thomas&nbsp;G.&nbsp;Goodwillie</strong>, and <strong>Randy&nbsp;McCarthy</strong>.
    <em>The Local Structure of Algebraic K-Theory</em>.
    Algebra and Applications 18, Springer, 2013.
  </li>

  <li id="ref-DP80">
    <span class="ref-label">[DP80]</span>
    <strong>Albrecht&nbsp;Dold</strong> and <strong>Dieter&nbsp;Puppe</strong>.
    <em>Duality, trace, and transfer</em>.
    In <em>Proceedings of the International Conference on Geometric Topology (Warsaw, 1978)</em>, PWN, 1980, 81–102.
  </li>

  <li id="ref-HA">
    <span class="ref-label">[HA]</span>
    <strong>Jacob&nbsp;Lurie</strong>.
    <em>Higher Algebra</em>.
    2017.
    <a href="https://www.math.ias.edu/~lurie/papers/HA.pdf">PDF</a>.
  </li>

  <li id="ref-Hau18">
    <span class="ref-label">[Hau18]</span>
    <strong>Rune&nbsp;Haugseng</strong>.
    <em>Iterated spans and classical topological field theories</em>.
    Mathematische Zeitschrift 289(3–4), 2018, 1427–1488.
    <a href="https://arxiv.org/abs/1409.0837">arXiv:1409.0837</a>.
  </li>

  <li id="ref-HSS17">
    <span class="ref-label">[HSS17]</span>
    <strong>Marc&nbsp;Hoyois</strong>, <strong>Sarah&nbsp;Scherotzke</strong>, and <strong>Nicolò&nbsp;Sibilla</strong>.
    <em>Higher traces, noncommutative motives, and the categorified Chern character</em>.
    Advances in Mathematics 309, 2017, 97–154.
    <a href="https://arxiv.org/abs/1511.03589">arXiv:1511.03589</a>.
  </li>

  <li id="ref-MS93">
    <span class="ref-label">[MS93]</span>
    <strong>James&nbsp;E.&nbsp;McClure</strong> and <strong>Ross&nbsp;E.&nbsp;Staffeldt</strong>.
    <em>On the topological Hochschild homology of $bu$, I</em>.
    American Journal of Mathematics 115(1), 1993, 1–45.
  </li>

  <li id="ref-NS18">
    <span class="ref-label">[NS18]</span>
    <strong>Thomas&nbsp;Nikolaus</strong> and <strong>Peter&nbsp;Scholze</strong>.
    <em>On topological cyclic homology</em>.
    Acta Mathematica 221(2), 2018, 203–409.
    <a href="https://arxiv.org/abs/1707.01799">arXiv:1707.01799</a>.
  </li>
</ul>
