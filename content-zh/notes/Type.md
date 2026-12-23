---
title: "综合范畴论与类型论"
slug: synthetic-category-theory-and-type-theory
date: 2025-12-24
lastmod: 2026-12-16
isCJKLanguage: true
math: true
draft: false
description: "对 BG 上的单点作严格拉回只剩一个点，同伦拉回却多出整个群 G；由此引出同构纤维化、依值类型与道路归纳，并在 tribe 中刻画弱分解系统的右类与正规同构纤维化。"
tags: [综合范畴论, 类型论, 高阶范畴论]
categories: [数学]
ShowToc: true
TocOpen: false
comments: true
---

[计算 $BG$ 上的拟凝聚模](/zh/notes/from-equations-to-quasi-coherent-modules/#bg)时，我们用过同伦纤维积
\[
    \ast\times_{BG}\ast\simeq G,
\]
其中 $BG$ 是只有一个对象 $\bullet$、自同构群为 $G$ 的群胚，$\ast$ 是终群胚。然而若直接把两份 $\ast\to BG$ 放进普通群胚范畴中作{{< wiki "pullback-category" "严格拉回" >}}，得到的只有一个点。群元素 $g\in G$ 丢失在了哪一步？

这一落差指向两个彼此呼应的问题：在普通群胚中，需要什么提升性质才能让严格拉回算出同伦拉回；将这套性质抽离为综合范畴论与依值类型论的公理后，又如何仅凭道路归纳构造出相应的弱分解系统？[^origin]

## 同构的提升 {#display-maps-and-isofibrations}

考察严格拉回的对象：需要在左右两边各选一个点，并要求它们在 $BG$ 中的像严格相等。这项条件自动满足，且两边都只有恒等箭头，因而严格拉回自然就是单点群胚 $\ast$。

若将像的严格相等放宽为**指定一个同构**来比较两个像，就得到同伦拉回（homotopy pullback）。对两份 $\ast\to BG$，一个对象只需在 $\bullet$ 上指定一个自同构 $g\colon\bullet\to\bullet$；在两个对象 $g,h$ 之间，左右两边都只有恒等箭头，比较方块交换迫使 $g=h$，因此算出的正是离散群胚 $G$——上篇笔记的纤维积取的就是这一意义。

为使普通拉回直接算出 $G$，可以把左端的 $\ast$ 换成一个与之等价、但将比较同构 $g\colon\bullet\to\bullet$ 一并收入对象中的群胚。

{{< example id="eg" title="一个点的替换" >}}
取群胚 $EG$，其对象为 $G$ 的元素（各自对应左端附带的一条比较同构 $\bullet\xrightarrow{g}\bullet$），任意两个对象之间恰有一条箭头。每个对象都同构于 $1$，而 $1$ 只有恒等自同构，故选取 $1$ 的函子 $i\colon\ast\to EG$ 是范畴等价。定义函子 $q\colon EG\to BG$ 将每个对象映至 $\bullet$；对箭头 $g\to h$，要求先走 $g$ 再走底下的自同构 $k$ 恰好得到 $h$，即令
\[
    kg=h,\qquad q(g\to h)=hg^{-1}.
\]
因为 $(\ell h^{-1})(hg^{-1})=\ell g^{-1}$，$q$ 保持复合。此时从任意对象 $g$ 出发，底下的每个自同构 $k$ 都可提升为 $g\to kg$。再将 $q$ 沿右边的 $\ast\to BG$ 作严格拉回，所有对象全部保留，而箭头仅余满足 $hg^{-1}=1$ 的恒等箭头，于是
\[
    EG\times_{BG}\ast\cong G.
\]
{{< /example >}}

取最小的非平凡群 $G=C_2=\{1,\sigma\}$，比较从单点和从 $EC_2$ 出发能提升哪些箭头。再取严格纤维，看看两个对象之间的箭头还在不在。

{{< type-figure "eg" >}}

两者的差别落在提升能力上：对 $\ast\to BG$，只要 $k\ne 1$，底下的同构 $k$ 就无法提升；换成 $q\colon EG\to BG$ 后，每条底同构都能从给定起点向上提升。

{{< definition id="isofibration" title="同构纤维化" >}}
设 $q\colon E\to B$ 是普通范畴之间的函子。若对任意对象 $e\in E$ 及任意同构 $\alpha\colon q(e)\xrightarrow{\sim} b$，总存在同构 $\widetilde\alpha\colon e\xrightarrow{\sim} e'$ 使得
\[
    q(e')=b,\qquad q(\widetilde\alpha)=\alpha,
\]
则称 $q$ 为**同构纤维化**（isofibration）。其中两个等式要求严格成立，提升 $\widetilde\alpha$ 不必唯一。
{{< /definition >}}

给定群胚（乃至普通范畴）之间的函子 $q\colon E\to B$ 与 $f\colon A\to B$，同伦拉回（对普通范畴指比较箭头为同构的 iso-pullback）中的对象是三元组 $(e,a,\alpha\colon q(e)\xrightarrow{\sim} f(a))$，态射是使比较方块交换的箭头对。若 $q$ 是同构纤维化，沿 $\alpha$ 取提升 $\widetilde\alpha\colon e\xrightarrow{\sim} e'$，就在同伦拉回中得到同构 $(\widetilde\alpha,\mathrm{id}_a)\colon(e,a,\alpha)\xrightarrow{\sim}(e',a,\mathrm{id}_{f(a)})$，把每个对象都送进严格拉回的像中，说明从严格拉回到同伦拉回的自然函子本质满射。而在两个严格拉回对象之间，方块交换恰好等价于左右箭头在 $B$ 中的像严格相等，故该函子又全忠实。因此只要一侧是同构纤维化，严格拉回便等价于同伦拉回。

{{< breakable-proof "pullback" >}}

## 依值类型与纤维化 {#type-theory}

在综合范畴论中，并不需要先将每个对象实现为普通范畴，再逐一检验哪些函子能够提升同构。

<span id="synthetic-category-theory"></span>在《Synthetic Category Theory》讲义的公理化框架下，环境范畴 $\mathcal E$ 从一开始就配备一类指定的态射 $\mathcal F$——在综合语境中称作同构纤维化，在一般的 clan 理论中简称为纤维化。公理要求 $\mathcal E$ 存在终对象，所有同构与所有指向终对象的态射均属于 $\mathcal F$，且 $\mathcal F$ 对复合封闭、沿任意态射的拉回存在并仍属于 $\mathcal F$。普通范畴配上 {{< thmref "isofibration" >}} 中的同构纤维化即构成一个 clan。[^clan]

把一个纤维化 $E\to\Gamma$ 读成语境 $\Gamma$ 上的依值类型（dependent type），便能从熟悉的代入运算中看出这些公理的几何来历。

### 语境、项与截面 {#context}

<span id="example"></span>考虑模 $n$ 的剩余类加法。加法在哪个集合里进行取决于 $n$ 的取值；在集合中，这一族类型记为
\[
    n:\mathbb N\vdash A(n)\ \mathrm{type},
    \quad A(n)=\mathbb Z/n\mathbb Z.
\]
<span id="intuitive-interpretation"></span>竖线左侧的 $n:\mathbb N$ 记录已给定的参数，称为**语境**（context）。取 $n=2$ 得到 $\mathbb Z/2\mathbb Z$，取 $n=0$ 除掉零理想则得到 $\mathbb Z$。

<span id="context-extension"></span>进一步引入剩余类变量 $a$。在列表 $(n:\mathbb N,a:A(n))$ 中，第二个变量的取值范围依赖于第一个变量；忘掉 $a$ 便给出不相交并上的投影
\[
    \pi\colon \sum_{n:\mathbb N}A(n)\longrightarrow\mathbb N,
    \qquad (n,a)\longmapsto n.
\]

<span id="terms"></span>单取 $[1]_2$ 只是在某一条纤维中选出一个点。要在语境 $n:\mathbb N$ 中给出一个**项**（term），须令 $n$ 自由变化，例如 $s(n)=[1]_n$（它在 $n=1$ 处为零，在 $n=0$ 处为整数 $1$）。连同底变量一并写下，映射 $n\mapsto(n,s(n))$ 恰好是投影 $\pi$ 的一个截面。

{{< definition id="definition" title="语境扩张" >}}
<span id="the-empty-context"></span>从空语境 $()$ 出发。<span id="context-induction"></span>每当在已有语境 $\Gamma$ 中可导出判断 $\Gamma\vdash A\ \mathrm{type}$，便可添入一个新变量，构成扩张语境
\[
    \Gamma.A=(\Gamma,a:A).
\]
经有限次扩张即得一般语境。忘掉末尾单个变量的投影 $\pi_A\colon\Gamma.A\to\Gamma$ 将一族纤维展现在 $\Gamma$ 之上，称为 **display map**。项 $\Gamma\vdash s:A$ 对应截面 $(\mathrm{id}_\Gamma,s)$，反过来由截面的末尾分量即可复原该项。
{{< /definition >}}

<span id="contexts-as--types"></span>若类型论具备单位类型与依值和（dependent sum），也可将整个语境打包为单个类型，例如把 $(x:X,y:Y(x))$ 写为 $\sum_{x:X}Y(x)$ 的项。但后文需要逐个忘掉变量并沿投影作归纳，保留语境记法更为顺手。

### 代入与拉回 {#base-change-and-substitution}

将 $2m$ 代入 $n$，类型变为 $\mathbb Z/2m\mathbb Z$，项 $s$ 随之变为 $[1]_{2m}$。或者把所有 $m$ 与 $(n,a)$ 配对并施加等式 $n=2m$，留下的正是满足 $a\in A(2m)$ 的有序对 $(m,a)$，即投影 $\pi$ 沿 $m\mapsto 2m$ 的拉回。

在**语境范畴**（category of contexts）中，空语境 $()$ 是终对象，态射 $f\colon\Delta\to\Gamma$ 是 $\Delta$ 中按序代入 $\Gamma$ 各变量的一列项，复合即接连代入。态射按**判断相同**（judgemental equality，记作 $\equiv$）识别——即仅靠语法计算规则直接归约成立的严格相等，有别于下一节作为类型内部的项而引入的命题相同。将 $f$ 代入类型 $A$ 得到 $A[f]$，并给出{{< wiki "cartesian-square" "拉回方块" >}}
\[
    \begin{CD}
        \Delta.A[f] @>{(f,\mathrm{id})}>> \Gamma.A \\
        @V{\pi_{A[f]}}VV @VV{\pi_A}V \\
        \Delta @>>{f}> \Gamma ,
    \end{CD}
\]
其中顶边将 $(\delta,a)$ 映至 $(f(\delta),a)$。因此一旦把依值类型解释为纤维化，代入运算便要求纤维化能沿任意态射作拉回。若再添入依赖于前面变量的类型 $C$，忘掉最后两个变量的投影 $\Gamma.A.C\to\Gamma$ 便是两个纤维化的复合——在讲义的 clan 语义中，这既对应纤维化对复合的封闭性，也恰好解释了依值和。

## 道路对象与恒等类型 {#path-objects}

代入解释了纤维化沿任意态射拉回的要求。但在类型论的语境里，“同构”对应什么对象？先在普通范畴 $B$ 中考察对角函子的分解
\[
    B\xrightarrow{r}\operatorname{Iso}(B)
        \xrightarrow{(d_0,d_1)}B\times B,
\]
其中 $\operatorname{Iso}(B)$ 的对象是同构 $p\colon x\xrightarrow{\sim}y$，态射是交换方块；$r$ 将 $x$ 映至 $\mathrm{id}_x$，$d_0,d_1$ 分别取起点与终点。从 $\mathrm{id}_x$ 到 $\mathrm{id}_y$ 的交换方块唯一地由一条箭头 $x\to y$ 决定，故 $r$ 全忠实；每个同构 $p\colon x\xrightarrow{\sim}y$ 又通过方块 $(\mathrm{id}_x,p)$ 同构于 $\mathrm{id}_x$，故 $r$ 本质满射，因此它是范畴等价。

若两个端点分别沿同构 $u\colon x\xrightarrow{\sim}x'$ 与 $v\colon y\xrightarrow{\sim}y'$ 移动，只需补出方块的第四条边：
\[
    \begin{CD}
        x @>{p}>> y\\
        @V{u}VV @VV{v}V\\
        x' @>>{vpu^{-1}}> y'.
    \end{CD}
\]
该交换方块本身就是 $\operatorname{Iso}(B)$ 中提升 $(u,v)$ 的同构，从而证明端点函子 $(d_0,d_1)$ 是同构纤维化。

### 自反项与搬运 {#type-theoretic-semantics}

在类型论中，连接 $x,y:B$ 的道路是**恒等类型**（identity type）$x=_B y$ 的项（由此表达**命题相同**，propositional equality）。将道路与两个端点一并记入语境，即得道路对象（path object）
\[
    P(B)=(x,y:B,\ p:x=_B y),
\]
其中 $r$ 将 $x$ 映至自反项 $(x,x,\mathrm{refl}_x)$，$(d_0,d_1)$ 忘掉 $p$，两者复合仍为对角映射。要在所有道路上定义一个映射或提升，依赖的是**道路归纳**（path induction，记作 $J$）：固定起点 $x:B$，对依赖于 $(y:B,\ p:x=_B y)$ 的一族目标类型，只需给出自反情形 $(x,\mathrm{refl}_x)$ 处的取值，$J$ 就将其延拓到全体 $(y,p)$，并在自反项处满足严格的判断计算规则。

例如取 $B$ 上的依值类型 $D$。给定 $z:D(x)$ 与道路 $p:x=_B y$，在自反情形 $p=\mathrm{refl}_x$ 下直接取 $z$ 即可；道路归纳将其延拓为沿 $p$ 的搬运
\[
    p_!z:D(y),\qquad (\mathrm{refl}_x)_!z\equiv z.
\]
再作一次道路归纳（自反处取 $\mathrm{refl}_{(x,z)}$），便在总空间中得到从 $(x,z)$ 到 $(y,p_!z)$ 的道路，其投影与 $p$ 命题相同。这就是依值类型中提升道路的机制；回到 {{< thmref "eg" >}} 的 $EG\to BG$，沿 $k$ 搬运 $g$ 得到的正是 $kg$。

借助同一原理，对综合范畴 $B$，将 $\mathrm{refl}_x$ 送到恒等同构 $\mathrm{id}_x$ 便延拓出 $B\times B$ 上方的比较映射 $P(B)\to\operatorname{Iso}(B)$。因为 $r\colon B\to P(B)$ 是等价，而讲义中的 Rezk 公理要求 $B\to\operatorname{Iso}(B)$ 为等价，由等价的三中取二性质立即推出 $P(B)\to\operatorname{Iso}(B)$ 是等价。两端到 $B\times B$ 的映射皆为纤维化，该等价随之成为纤维等价；固定端点后，连接 $x,y$ 的道路空间便等价于同构空间 $\operatorname{Iso}_B(x,y)$。[^rezk]

既然道路归纳只需验证自反情形，而 $BG$ 只有一个对象，为什么不能推出每个 $g\in G$ 都等于 $1$？道路归纳固定起点 $x$，让**终点 $y$ 与道路 $p$ 一同变化**。在圆周上取 $x=1$，沿 $p(t)=e^{2\pi it}$ 走一圈。把 $p(t)$ 换成 $p(rt)$，就把终点移到了原路的 $p(r)$ 处。

{{< math-experiment "paths" >}}

允许终点移动时，截短道路就把 $\sum_{y:B}(x=_B y)$ 缩到了 $(x,\mathrm{refl}_x)$。若两端都固定在 $x$，截短的中间步骤就不再合法。事实上，在圆周上，环路的绕数在这种同伦下不变，绕一圈的环路无法变成绕数为零的常值环路。

回到 $BG$，即使只有一个对象，终点仍能沿任意自同构 $k$ 移动，对应 $EG$ 中的箭头 $g\to kg$。允许这些箭头时，总空间 $EG$ 可缩。冻结两端点，只允许恒等箭头，严格纤维里就留下离散的 $G$。

## 映射道路空间与弱分解系统 {#mapping-path-spaces-and-weak-factorization}

现在将 $\ast\to BG$ 推广到任意映射 $f\colon A\to B$。要在 $b:B$ 上方找一个点，可以任选 $a:A$ 再配上一条道路 $p:f(a)=_B b$。固定 $b$ 得到**同伦纤维**（homotopy fibre）
\[
    \operatorname{hofib}_b(f)=\sum_{a:A}(f(a)=_B b).
\]
令 $b$ 一并变化，即得**映射道路空间**（mapping path space）$M_f$。把 $b$ 置于最前，投向 $B$ 便只是忘掉其余变量：
\[
    \begin{gathered}
        M_f=(b{:}B,a{:}A,p{:}f(a)=_B b),\\
        i_f(a)=(f(a),a,\mathrm{refl}_{f(a)}),\\
        q_f(b,a,p)=b.
    \end{gathered}
\]
由此得到分解
\[
    A\xrightarrow{i_f}M_f\xrightarrow{q_f} B,
    \qquad q_f i_f=f.
\]
投影 $(b,a,p)\mapsto a$ 是 $i_f$ 的严格左逆，同时也是同伦逆：固定 $a$ 后对 $(b,p)$ 作道路归纳，即可得到从 $(f(a),a,\mathrm{refl}_{f(a)})$ 到 $(b,a,p)$ 的道路。

在群胚中将道路 $p$ 读作同构，取 $f\colon\ast\to BG$ 时三元组仅余 $p=g$ 可选，而从 $g$ 到 $h$ 的箭头恰好对应满足 $kg=h$ 的自同构 $k$。映射道路空间 $M_f$ 正是 {{< thmref "eg" >}} 构造的 $EG$。

上述分解把任意 $f$ 拆成了等价 $i_f$ 接纤维化 $q_f$，但“全体等价”与“全体纤维化”并不能配成弱分解系统。取非平凡群 $G\ne 1$ 时的 $EG\to\ast$：它既是范畴等价又是同构纤维化。若它对所有同构纤维化都具备左提升性质，只需将其同时置于交换方块的左右两侧、上下取恒等，填入的对角线便须是它的严格逆——但从单点 $\ast$ 映回 $EG$ 只能选出一个对象，这不可能。因此一旦将右类定为纤维化，左类就必须缩成对纤维化具备左提升性质的态射；剩下的问题是检验 $i_f$ 本身确实落在这个左类中。

### 道路归纳给出的提升 {#path-induction}

记 $i\pitchfork q$ 表示每个以 $i$ 为左边、$q$ 为右边的交换方块都存在对角填充使上下两个三角形交换；这里仅要求存在性而不要求唯一性（这正是弱分解系统中“弱”字的含义）。对一类态射 $\mathcal F$，定义
\[
    \mathcal L=\mathord{}^{\pitchfork}\mathcal F,
    \qquad \mathcal R=\mathcal L^{\pitchfork}.
\]
换言之 $\mathcal L$ 由对 $\mathcal F$ 具左提升性质的态射组成，$\mathcal R$ 则由对 $\mathcal L$ 具右提升性质的态射组成。因为 $\mathcal F\subseteq\mathcal R$，立即有 $\mathord{}^{\pitchfork}\mathcal R\subseteq\mathord{}^{\pitchfork}\mathcal F=\mathcal L$，反向包含由 $\mathcal R$ 的定义直接成立。这样左右两类已经彼此互为提升补；要构成**弱分解系统**（weak factorisation system），只剩下检验每个态射 $f$ 都可分解为 $\mathcal L$ 中态射接 $\mathcal R$ 中态射。

{{< theorem id="identity-wfs" title="Gambino 与 Garner" >}}
在带内涵恒等类型（intensional identity types，不强制命题相同坍缩为判断相同）的依值类型论语境范畴中，取 $\mathcal F$ 为依值投影（dependent projections，即逐个忘掉末尾若干变量所得的映射）。上述 $(\mathcal L,\mathcal R)$ 构成一个弱分解系统。
{{< /theorem >}}

在分解 $f=q_f i_f$ 中，$q_f$ 已经是依值投影。由于多步投影可逐个补全变量，只需证明 $i_f$ 对忘掉单个变量的 display map $\pi_D\colon\Gamma.D\to\Gamma$ 具有左提升性质。[^gg] 考虑如下提升方块：

{{< type-figure "lift" >}}

方块交换说明 $u(a)$ 的底分量已由 $v$ 确定。记其末尾分量为 $d(a)$，便有
\[
    \begin{aligned}
        u(a)&=(v(i_f(a)),d(a)),\\
        d(a)&:D(v(i_f(a))).
    \end{aligned}
\]
构造对角线 $j\colon M_f\to\Gamma.D$ 时，只需对每个 $(b,a,p)$ 给出项 $\widetilde d(b,a,p):D(v(b,a,p))$。固定 $a$，当 $b=f(a)$ 且 $p=\mathrm{refl}_{f(a)}$ 时，$d(a)$ 的类型正好匹配；让 $b,p$ 一同变化，道路归纳给出所需的 $\widetilde d$，且 $J$ 的判断计算规则保证
\[
    \widetilde d(f(a),a,\mathrm{refl}_{f(a)})\equiv d(a).
\]
令 $j=(v,\widetilde d)$。投影 $\pi_D$ 忘掉末尾分量，故下三角直接交换；又因语境范畴中的态射按判断相同识别，上述等式确保上三角同样严格交换。这就证明了 $i_f\in\mathcal L$，从而完成 {{< thmref "identity-wfs" >}} 的证明。

上文将 $a:A$ 与 $b:B$ 写成单变量；在多变量情形下，$f(a)=_B b$ 须读作逐层依赖的恒等语境（identity context）。例如当 $B=(x:X,y:Y(x))$ 时，从 $(x,y)$ 到 $(x',y')$ 的道路依次由 $p:x=_X x'$ 与 $q:p_!y=_{Y(x')}y'$ 组成。将后续依值变量 $(y',q)$ 一并携入归纳目标，先对 $(x',p)$ 作道路归纳，在自反情形下由 $p_!y\equiv y$ 化简后再对 $(y',q)$ 作道路归纳；每步在自反项处均按判断计算规则归约，无须假定整个语境与单个依值和判断相同。

### 综合范畴论中的右类 {#right-class}

回到综合范畴论的环境范畴 $\mathcal E$。讲义在 clan 之上添入两条公理，构成 tribe 结构：延续前文记号，称 $\mathcal L$ 中的态射为 **anodyne 映射**，则（T1）每个态射都可分解为一个 anodyne 映射接一个纤维化，（T2）anodyne 映射沿纤维化拉回后仍为 anodyne 映射。单凭（T1）与上一小节的 $\mathcal L=\mathord{}^{\pitchfork}\mathcal R$，tribe 本身便已给出弱分解系统 $(\mathcal L,\mathcal R)$。[^tribe]

公理（T1）只断言分解的存在性；若要像前面那样用映射道路空间显式写出这一分解，只需先将对角线分解为严格道路对象。

{{< proposition id="prop-tribe-mapping-path" title="tribe 中的映射道路空间分解" >}}
在 tribe 中取 $B$ 的严格道路对象 $B\xrightarrow{r}P(B)\xrightarrow{d}B\times B$（其中 $r\in\mathcal L$，$d=(d_0,d_1)\in\mathcal F$）。对任意态射 $f\colon A\to B$，令
\[
    M_f=A\times_{B,d_0}P(B),\qquad i_f=(\mathrm{id}_A,rf),\qquad q_f=d_1\operatorname{pr}_2.
\]
则 $f=q_f i_f$ 满足 $i_f\in\mathcal L$ 且 $q_f\in\mathcal F$。
{{< /proposition >}}

{{< proof >}}
因为 $d_0=\pi_1\circ d$ 是两个纤维化的复合故属于 $\mathcal F$，拉回 $M_f=A\times_{B,d_0}P(B)$ 在 clan 中存在。由拉回粘贴引理，映射 $(\operatorname{pr}_1,q_f)\colon M_f\to A\times B$ 是纤维化 $d$ 沿 $f\times\mathrm{id}_B$ 的拉回，再复合投影 $A\times B\to B$ 即得 $q_f\in\mathcal F$。

对于 $i_f$，将 $r$ 视为 $B$ 上从 $\mathrm{id}_B$ 到 $d_0$ 的态射：两者皆为纤维化，且由严格道路对象的选取有 $r\in\mathcal L$（一般道路对象如 Rezk 公理中的 $\operatorname{Iso}(B)$ 仅要求 $r$ 为同伦等价，尚不足以保证 $r\in\mathcal L$）。由讲义命题 3.2.8，沿任意射向 $B$ 的态射作基变换都保持 $B$ 上两纤维化之间的 anodyne 映射；$r$ 沿 $f$ 的基变换恰好就是 $i_f$，故 $i_f\in\mathcal L$。
{{< /proof >}}

还剩一个共同问题：无论在语境范畴还是在 tribe 中，最初指定的是纤维化类 $\mathcal F$，通过提升性质收回来的却是右类 $\mathcal R=\mathcal L^{\pitchfork}$。二者之间相差多少？

{{< proposition id="prop-retract" title="右类的回缩刻画" >}}
设 $(\mathcal L,\mathcal R)$ 由 $\mathcal L=\mathord{}^{\pitchfork}\mathcal F$ 与 $\mathcal R=\mathcal L^{\pitchfork}$ 定义，且每个态射都可分解为 $\mathcal L$ 中态射接 $\mathcal F$ 中态射。则
\[
    \mathcal R=\operatorname{Retr}(\mathcal F),
\]
其中 $\operatorname{Retr}(\mathcal F)$ 表示 $\mathcal F$ 在箭头范畴中的所有回缩。特别地 $\mathcal F=\mathcal R$ 当且仅当 $\mathcal F$ 对回缩封闭。
{{< /proposition >}}

论证只需一个交换方块：对任意 $f\colon E\to B$，取分解 $E\xrightarrow{i_f}M_f\xrightarrow{q_f}B$（其中 $i_f\in\mathcal L$，$q_f\in\mathcal F$）。若 $f\in\mathcal R$，则如下方块存在对角填充 $j\colon M_f\to E$：
\[
    \begin{CD}
        E @>{\mathrm{id}}>> E\\
        @V{i_f}VV @VV{f}V\\
        M_f @>>{q_f}> B.
    \end{CD}
\]
上下两个三角形交换分别给出 $ji_f=\mathrm{id}_E$ 与 $fj=q_f$，在箭头范畴中恰好把 $f$ 表现为纤维化 $q_f$ 的回缩。反过来右提升性质对回缩封闭且 $\mathcal F\subseteq\mathcal R$，故 $\operatorname{Retr}(\mathcal F)\subseteq\mathcal R$。[^retract]

这一刻画立即区分了两种情形。在普通范畴中，同构纤维化对回缩封闭：若 $f$ 是某个同构纤维化的回缩，只需把底下的对象与同构映到较大的纤维化中提升，再将提升映回即可。

回到依值类型论的语境范畴，由 {{< thmref "prop-retract" >}}，把上述方块中的填充 $j\colon M_f\to E$ 按变量展开，就是对任意 $e:E$、$b:B$ 与 $p:f(e)=_B b$ 选出终点 $j(b,e,p):E$，满足两条判断相同等式
\[
    \begin{aligned}
        f(j(b,e,p))&\equiv b,\\
        j(f(e),e,\mathrm{refl}_{f(e)})&\equiv e.
    \end{aligned}
\]
反过来只要存在这样的 $j$，同一个方块就把 $f$ 表现为 $q_f$ 的回缩，从而说明 $f\in\mathcal R$。这正是 Gambino 与 Garner 所定义的**正规同构纤维化**（normal isofibration）。无须额外指定“提升道路”：利用第二条正规化等式对 $(b,p)$ 再作一次道路归纳（自反处取 $\mathrm{refl}_e$），即可自动造出从 $e$ 到 $j(b,e,p)$ 的提升道路，其投影与 $p$ 命题相同。回到开篇 {{< thmref "eg" >}} 的 $EG\to BG$，沿 $k$ 从 $g$ 提升取终点 $kg$，沿单位元提升仍停留在 $g$，恰好给出了一个正规同构纤维化。

[^origin]: 本文源于我在课程习题课上与 Tashi Walde 关于综合范畴论中同构纤维化与弱分解系统的讨论，谨致谢意。

[^clan]: Denis-Charles Cisinski, Bastiaan Cnossen, Kim Nguyen 与 Tashi Walde，[Synthetic Category Theory](https://drive.google.com/file/d/1l-pBUH8v2xKMlPmo_veIc0nxAwpUZEPo/view?usp=sharing)，2025 年 11 月 4 日版，第二部分第 1 节及第 2.1–2.3 节，特别是例 2.1.8 和定义 2.2.1。

[^rezk]: 同一讲义第二部分第 4.5 节，Tribe Axiom C 和推论 4.5.8。严格道路对象和一般道路对象分别见定义 3.3.1 和 3.3.27。

[^gg]: Nicola Gambino 与 Richard Garner，[The identity type weak factorisation system](https://arxiv.org/pdf/0803.4349#page=13)，定理 10、引理 11 与引理 13(ii)。正文直接采用带参数的有基点道路归纳及其在自反项处的判断计算规则；原论文则从恒等语境的消去规则导出所需的提升。

[^tribe]: [Synthetic Category Theory](https://drive.google.com/file/d/1l-pBUH8v2xKMlPmo_veIc0nxAwpUZEPo/view?usp=sharing) 第二部分，定义 3.1.1 和 3.2.1、例 3.2.5、定理 3.1.7 和命题 3.2.8。

[^retract]: 回缩论证和弱分解系统的等价刻画见我的[《范畴论与模型范畴》](/papers/notes/category-theory-and-model-categories.pdf#page=33)，引理 2.2.14 和定义 2.2.15。
