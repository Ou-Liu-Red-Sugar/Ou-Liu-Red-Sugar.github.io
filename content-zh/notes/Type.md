---
title: "综合范畴论与类型论"
slug: synthetic-category-theory-and-type-theory
date: 2025-12-24
lastmod: 2026-12-15
isCJKLanguage: true
math: true
draft: false
description: "在 BG 上拉回两个点，为什么有时得到一个点，有时却得到整个群 G？从同构的提升谈到道路归纳和弱分解系统。"
tags: [综合范畴论, 类型论, 高阶范畴论]
categories: [数学]
ShowToc: true
TocOpen: false
comments: true
---

[计算 $BG$ 上的拟凝聚模](/zh/notes/from-equations-to-quasi-coherent-modules/#bg)时，我们用过
\[
    \ast\times_{BG}\ast\simeq G.
\]
这里 $BG$ 是只有一个对象 $\bullet$、自同构群为 $G$ 的群胚，$\ast$ 是终群胚。可是把两份 $\ast\to BG$ 写下来，在群胚范畴里直接作拉回，我只算出一个点。那些 $g\in G$ 跑到哪里去了？

第二次习题课上，我问了 Tashi 两个问题。综合范畴论里的 isofibration 该怎么理解？在这里我们还有弱分解系统（weak factorization system）吗？谢谢 Tashi 当时给我的解答。现在我想从上面这个计算谈起。

## 同构的提升 {#display-maps-and-isofibrations}

先看拉回里的一个对象。两边各选一个点，要求它们在 $BG$ 里的像相等。这个要求自动满足，而且两边都只有恒等箭头，严格拉回（strict pullback）当然就是 $\ast$。

如果再让我们**选一个同构**来比较这两个像呢？这就要给出一个 $g\colon\bullet\to\bullet$。从选择 $g$ 到选择 $h$ 的态射，是两边各一条箭头，使所得的方块交换。两条箭头都只能取恒等，方块交换就等于 $g=h$。这样算出的同伦拉回（homotopy pullback）是离散群胚 $G$。上篇的纤维积取的就是这个意义。

我们能不能把左边的 $\ast$ 换成一个等价的群胚，让普通拉回就算出这个 $G$？要做到这一点，可以把刚才选的同构也放到左边去。

{{< example id="eg" title="一个点的替换" >}}
取群胚 $EG$，对象是 $G$ 的元素，任意两个对象之间恰有一条箭头。所有对象都同构于 $1$，而 $1$ 只有恒等自同构，所以选出 $1$ 的函子 $i\colon\ast\to EG$ 是等价。定义 $q\colon EG\to BG$，把每个对象送到 $\bullet$。箭头 $g\to h$ 应当送到哪个自同构 $k$？既然要先走 $g$ 再走 $k$ 得到 $h$，就得有
\[
    kg=h,\qquad q(g\to h)=hg^{-1}.
\]
因为 $(\ell h^{-1})(hg^{-1})=\ell g^{-1}$，这个公式保持复合。现在从 $g$ 出发，底下的每个 $k$ 都可以提升为 $g\to kg$。再沿着右边的 $\ast\to BG$ 作严格拉回，所有对象都留下来，箭头却只能留下满足 $hg^{-1}=1$ 的那些。于是
\[
    EG\times_{BG}\ast\cong G.
\]
{{< /example >}}

{{< type-figure "eg" >}}

原来 $\ast\to BG$ 的毛病在哪里？只要 $k\ne 1$，同构 $k$ 在 $\ast$ 里就没有提升。换成 $q$，每条同构都有了提升。

{{< definition id="isofibration" title="同构纤维化" >}}
对普通范畴之间的函子 $q\colon E\to B$，若给定对象 $e\in E$ 和同构 $\alpha\colon q(e)\xrightarrow{\sim} b$，总能找到同构 $\widetilde\alpha\colon e\xrightarrow{\sim} e'$ 使得
\[
    q(e')=b,\qquad q(\widetilde\alpha)=\alpha,
\]
就称 $q$ 为**同构纤维化**（isofibration）。这里要求两个等式严格成立，提升可以有多种选法。
{{< /definition >}}

一般地，给定群胚间的函子 $q\colon E\to B$ 和 $f\colon A\to B$，同伦拉回里的一个对象写成 $(e,a,\alpha\colon q(e)\xrightarrow{\sim} f(a))$。如果 $q$ 能提升同构，就可以沿 $\widetilde\alpha$ 把它换成与它同构的 $(e',a,\mathrm{id}_{f(a)})$。后者恰好来自严格拉回。两个这样的对象之间，方块交换又恰好要求两条箭头在 $B$ 里的像相等。所以在群胚里，只要一边是同构纤维化，从严格拉回到同伦拉回的自然函子就是等价。

## 依值类型与纤维化 {#type-theory}

但在综合范畴论里，难道还要先把每个对象都写成普通范畴，才知道哪些映射是纤维化吗？

<span id="synthetic-category-theory"></span>在《Synthetic Category Theory》讲义的写法里，外部范畴 $\mathcal E$ 一开始就配备了一类映射 $\mathcal F$。讲义把这些映射叫作 isofibrations，讨论一般的 clan 时简称为纤维化。$\mathcal E$ 有终对象，所有同构和到终对象的映射都属于 $\mathcal F$。纤维化可以复合，也可以沿任意映射作拉回，拉回后仍是纤维化。普通范畴和刚才定义的同构纤维化给出一个例子。[^clan]

为什么偏偏要这些条件？试着把一个纤维化 $E\to\Gamma$ 读成语境 $\Gamma$ 里的一个依值类型（dependent type），我们就能从熟悉的代入运算里认出其中几条。

### 语境、项与截面 {#context}

<span id="example"></span>比如说，我们想谈模 $n$ 的整数。究竟在哪个集合里做加法，要看 $n$ 取什么值。在集合里，这一族可以写成
\[
    n:\mathbb N\vdash A(n)\ \mathrm{type},
    \quad A(n)=\mathbb Z/n\mathbb Z.
\]
<span id="intuitive-interpretation"></span>竖线左边的 $n:\mathbb N$ 是我们已经给定的资料，叫作**语境**（context）。取 $n=2$，右边是 $\mathbb Z/2\mathbb Z$。取 $n=0$，我们除掉的是零理想，得到的就是 $\mathbb Z$。

<span id="context-extension"></span>现在再取一个剩余类 $a$。写下 $(n:\mathbb N,a:A(n))$ 时，第二个变量能取哪些值，取决于第一个变量。忘掉 $a$ 就给出投影
\[
    \pi\colon \sum_{n:\mathbb N}A(n)\longrightarrow\mathbb N,
    \qquad (n,a)\longmapsto n.
\]

<span id="terms"></span>如果只取模 $2$ 的剩余类 $[1]_2$，我们在一条纤维上选了一个点。要在语境 $n:\mathbb N$ 里给出一个**项**（term），还得让 $n$ 变化。比如 $s(n)=[1]_n$，它在 $n=1$ 时是零，在 $n=0$ 时却是整数 $1$。把 $n$ 一起记下来，$n\mapsto(n,s(n))$ 就是 $\pi$ 的一个截面。

{{< definition id="definition" title="语境扩张" >}}
<span id="the-empty-context"></span>从空语境 $()$ 出发。<span id="context-induction"></span>每当在已有的语境 $\Gamma$ 中能作出判断 $\Gamma\vdash A\ \mathrm{type}$，就可以添一个变量，得到
\[
    \Gamma.A=(\Gamma,a:A).
\]
有限次这样扩张得到一个语境。忘掉最后一个变量的投影 $\pi_A\colon\Gamma.A\to\Gamma$ 称作 **display map**。项 $\Gamma\vdash s:A$ 给出它的截面 $(\mathrm{id}_\Gamma,s)$，反过来从截面的最后一个分量就能读出这个项。
{{< /definition >}}

<span id="contexts-as--types"></span>有了单位类型和依值和（dependent sum），可以把语境里的变量打包成一个类型的项。比如 $(x:X,y:Y(x))$ 给出一对 $(x,y):\sum_{x:X}Y(x)$。不过后面要逐个忘掉变量，保留语境的写法反倒更方便。

### 代入与拉回 {#base-change-and-substitution}

把 $2m$ 代入 $n$，我们得到的类型是 $\mathbb Z/2m\mathbb Z$，刚才的项也随之变成 $[1]_{2m}$。如果先把所有的 $(n,a)$ 与 $m$ 放在一起，再要求 $n=2m$，留下来的恰好是这些 $(m,a)$，其中 $a\in A(2m)$。这就是沿 $m\mapsto 2m$ 拉回 $\pi$。

在**语境范畴**（category of contexts）里，一个态射 $f\colon\Delta\to\Gamma$ 是一列在 $\Delta$ 中给出的项，按顺序代入 $\Gamma$ 的各个变量。态射按判断相同（judgmental equality）识别，复合就是接连代入。将 $f$ 代入类型 $A$ 得到 $A[f]$，相应的方块是拉回
\[
    \begin{CD}
        \Delta.A[f] @>{(f,\mathrm{id})}>> \Gamma.A \\
        @V{\pi_{A[f]}}VV @VV{\pi_A}V \\
        \Delta @>>{f}> \Gamma .
    \end{CD}
\]
这里上面的箭头把 $(\delta,a)$ 送到 $(f(\delta),a)$。所以要把依值类型解释成纤维化，代入就要求我们能沿任意 $f$ 拉回纤维化。再添一个依赖于前面变量的类型 $C$，忘掉最后两个变量的投影 $\Gamma.A.C\to\Gamma$ 是两个纤维化的复合。在讲义的语义里，这个复合正好解释依值和。

## 道路对象与恒等类型 {#path-objects}

代入说明了为什么要作拉回。可是第一个问题里的「同构」又是从哪里来的？我们来看普通范畴 $B$ 的对角函子。它可以分解为
\[
    B\xrightarrow{r}\operatorname{Iso}(B)
        \xrightarrow{(d_0,d_1)}B\times B.
\]
中间范畴的对象是同构 $p\colon x\xrightarrow{\sim}y$，态射是交换方块。$r$ 把 $x$ 送到 $\mathrm{id}_x$，而 $d_0,d_1$ 取两个端点。一个从 $\mathrm{id}_x$ 到 $\mathrm{id}_y$ 的方块由一条箭头 $x\to y$ 决定。每个 $p$ 又都同构于 $\mathrm{id}_x$，所以 $r$ 是等价。

两个端点分别沿同构 $u\colon x\to x'$ 和 $v\colon y\to y'$ 移动时，$p$ 应该怎样变？把方块的第四条边补出来就行了。
\[
    \begin{CD}
        x @>{p}>> y\\
        @V{u}VV @VV{v}V\\
        x' @>>{vpu^{-1}}> y'
    \end{CD}
\]
这个方块本身是 $\operatorname{Iso}(B)$ 里的一条同构，恰好提升了 $(u,v)$。所以端点函子是同构纤维化。

### 自反项与搬运 {#type-theoretic-semantics}

在类型论中，给定 $x,y:B$，连接它们的道路是**恒等类型**（identity type）$x=_B y$ 的项。把道路连同两个端点一起记下来，就得到道路对象（path object）
\[
    P(B)=(x,y:B,\ p:x=_B y).
\]
此时 $r$ 把 $x$ 送到 $(x,x,\mathrm{refl}_x)$，而 $(d_0,d_1)$ 忘掉 $p$，两者复合仍然是对角映射。
对综合范畴 $B$，为什么可以用同构来理解这里的道路？从一条道路得到一个同构很自然，自反项对应恒等同构。要说明这一步给出了等价，就用到讲义里的 Rezk 公理。它要求 $B\to\operatorname{Iso}(B)$ 是等价。由此得到 $P(B)$ 与 $\operatorname{Iso}(B)$ 在 $B\times B$ 上的纤维等价。固定端点以后，连接 $x,y$ 的道路就等价于从 $x$ 到 $y$ 的同构。[^rezk]

现在取 $B$ 上的依值类型 $D$。给定 $z:D(x)$ 和道路 $p:x=_B y$，我们想在 $D(y)$ 里找一个项。如果 $p$ 是自反项，就还取 $z$。**道路归纳**（path induction，记作 $J$）把这一取法延拓到所有的 $(y,p)$，给出沿 $p$ 的搬运
\[
    p_!z:D(y),\qquad (\mathrm{refl}_x)_!z\equiv z.
\]
还可以再作一次道路归纳，在总空间里得到一条从 $(x,z)$ 到 $(y,p_!z)$ 的道路，它投影下去的道路与 $p$ 在恒等类型里相等。这就是依值类型里提升道路的做法。回到 $EG\to BG$，沿 $k$ 搬运 $g$，得到的正是 $kg$。

可是 $BG$ 只有一个对象，如果只需考虑自反项，岂不每个 $g$ 都等于 $1$ 了？道路归纳固定的是起点 $x$，让**终点 $y$ 和道路 $p$ 一起变化**。把两端都固定在 $x$ 以后，我们就不能再这样归纳了。开头的 $EG$ 正好说明了这个差别。允许终点变化，得到的是一个可缩的群胚。取严格纤维，留下的却是离散的 $G$。

## 映射道路空间与弱分解系统 {#mapping-path-spaces-and-weak-factorization}

现在把 $\ast\to BG$ 换成任意 $f\colon A\to B$。给定一个 $b:B$，要找一个落在 $b$ 上方的点，我们可以选一个 $a:A$，再选一条从 $f(a)$ 到 $b$ 的道路。固定 $b$ 得到的是**同伦纤维**（homotopy fiber）
\[
    \operatorname{hofib}_b(f)=\sum_{a:A}(f(a)=_B b).
\]
让 $b$ 也变化，就得到**映射道路空间**（mapping path space）$M_f$。把 $b$ 写在最前面，投影到 $B$ 只需忘掉后面的变量。
\[
    \begin{gathered}
        M_f=(b{:}B,a{:}A,p{:}f(a)=_B b),\\
        i_f(a)=(f(a),a,\mathrm{refl}_{f(a)}),\\
        q_f(b,a,p)=b.
    \end{gathered}
\]
\[
    A\xrightarrow{i_f}M_f\xrightarrow{q_f} B,
    \qquad q_f i_f=f.
\]
把 $(b,a,p)$ 送回 $a$，就得到了 $i_f$ 的一个左逆。它也是同伦逆。固定 $a$，对 $(b,p)$ 作道路归纳，就能从 $(f(a),a,\mathrm{refl}_{f(a)})$ 走到 $(b,a,p)$。

在群胚里把 $p$ 读成同构。取 $f\colon\ast\to BG$，一个三元组只剩下 $p=g$ 要选。从 $g$ 到 $h$ 的箭头正好是一条使 $kg=h$ 的 $k$。所以 $M_f$ 就是我们开头写下的 $EG$。

这就回答了第二个问题吗？假如只知道左边是等价，右边是纤维化，试试 $G\ne 1$ 时的 $EG\to\ast$。这个函子既是等价，也是同构纤维化。要是它对所有同构纤维化都有左提升性质，把它同时放在方块的左右两边，上下两边取恒等，填入的对角线就得是它的严格逆。然而从 $\ast$ 回去只能选一个对象。

### 道路归纳给出的提升 {#path-induction}

写 $i\pitchfork q$ 表示每个以 $i$ 为左边、$q$ 为右边的交换方块都能填入一条对角线，使两个三角形交换。我们只要求存在性。对一类映射 $\mathcal F$，记
\[
    \mathcal L={}^{\pitchfork}\mathcal F,
    \qquad \mathcal R=\mathcal L^{\pitchfork}.
\]
也就是说，$\mathcal L$ 里的映射对每个 $\mathcal F$ 里的映射都有左提升性质，再用右提升性质从 $\mathcal L$ 得到 $\mathcal R$。这里 $\mathcal F\subseteq\mathcal R$，所以 $\mathord{}^{\pitchfork}\mathcal R\subseteq\mathcal L$，反向包含由 $\mathcal R$ 的定义立即得到。要让 $(\mathcal L,\mathcal R)$ 成为弱分解系统，只剩下检查每个 $f$ 都能分解成先走 $\mathcal L$ 再走 $\mathcal R$。

{{< theorem id="identity-wfs" title="Gambino 与 Garner" >}}
在具有内涵恒等类型（intensional identity types）的依值类型论的语境范畴里，取 $\mathcal F$ 为依值投影（dependent projections），即逐个忘掉末尾若干变量得到的映射。上面定义的 $(\mathcal L,\mathcal R)$ 是一个弱分解系统。
{{< /theorem >}}

在刚才的分解里，$q_f$ 已经是依值投影。我们只需证明 $i_f$ 对忘掉一个变量的投影 $\pi_D$ 有左提升性质，因为多出来的变量可以逐个补上。[^gg] 先把这个方块写出来。

{{< type-figure "lift" >}}

方块交换，所以 $u(a)$ 的第一个分量已经由 $v$ 决定。把最后一个分量记作 $d(a)$，我们手里就有
\[
    \begin{aligned}
        u(a)&=(v(i_f(a)),d(a)),\\
        d(a)&:D(v(i_f(a))).
    \end{aligned}
\]
要填对角线，还缺什么？对每个 $(b,a,p)$，我们要给出一个 $\widetilde d(b,a,p):D(v(b,a,p))$。固定 $a$，如果 $b=f(a)$ 且 $p=\mathrm{refl}_{f(a)}$，刚才的 $d(a)$ 正好可用。现在让 $b,p$ 一起变化，道路归纳给出所需的 $\widetilde d$。而 $J$ 的计算规则给出
\[
    \widetilde d(f(a),a,\mathrm{refl}_{f(a)})\equiv d(a).
\]
因而取 $j=(v,\widetilde d)$ 就行了。下面的三角形交换，因为投影忘掉了 $\widetilde d$。上面的三角形也严格交换，因为这里的 $\equiv$ 是判断相同。这就证明了 $i_f\in\mathcal L$。

{{< proof title="多个变量时的恒等语境" >}}
上面把 $a:A$ 和 $b:B$ 写得像单个变量。一般地，它们各代表语境中的一列变量，$f(a)=_B b$ 也要读成恒等语境（identity context）。比如 $B=(x:X,y:Y(x))$ 时，从 $(x,y)$ 到 $(x',y')$ 要依次给出
\[
    \begin{gathered}
        p:x=_X x',\\
        q:p_!y=_{Y(x')}y'.
    \end{gathered}
\]
对 $(x',p)$ 作道路归纳，保留后面的依值变量。自反情形下 $p_!y\equiv y$，于是可以再对 $(y',q)$ 作道路归纳。每一步在自反项处都按计算规则化简。这样逐个增加变量就得到上面用的规则，无须把整个语境与一个依值和视作判断相同。
{{< /proof >}}

### 综合范畴论中的右类 {#right-class}

回到习题课上的问题。讲义里的 $\mathcal E$ 还有一个 tribe 结构。取 $\mathcal F$ 为指定的纤维化，$\mathcal L$ 中的映射称为 anodyne。tribe 的一条公理正是每个映射都可以分解成一个 anodyne 映射和一个纤维化。另一条要求沿纤维化拉回 anodyne 映射后仍是 anodyne。单用前一条和刚才的提升性质，我们就得到了弱分解系统 $(\mathcal L,\mathcal R)$。[^tribe]

{{< proof title="用严格道路对象写出这个分解" >}}
在 tribe 里分解对角线，得到严格道路对象。记端点映射为 $d=(d_0,d_1)$，于是
\[
    \begin{gathered}
        B\xrightarrow{r}P(B)\xrightarrow{d}B\times B,\\
        r\in\mathcal L,\quad d\in\mathcal F.
    \end{gathered}
\]
对于一般的道路对象，只要求 $r$ 是同伦等价。Rezk 公理给出的 $\operatorname{Iso}(B)$ 满足这个要求。要用下面的办法得到左提升性质，我们选用严格道路对象。
\[
    \begin{aligned}
        M_f&=A\times_{B,d_0}P(B),\\
        i_f&=(\mathrm{id}_A,rf),\\
        q_f&=d_1\operatorname{pr}_2.
    \end{aligned}
\]
$M_f\to A\times B$ 是端点映射沿 $f\times\mathrm{id}_B$ 的拉回，再复合投影得到 $q_f\in\mathcal F$。至于 $i_f$，把 $r$ 看成 $B$ 上从 $\mathrm{id}_B$ 到 $d_0$ 的映射。这两者都是纤维化，所以可以用讲义的命题 3.2.8，沿任意 $f$ 作换基都保持这两个纤维化之间的 anodyne 映射。换基得到的恰好是 $i_f$。
{{< /proof >}}

还有一点。我们最初给定的是 $\mathcal F$，从提升性质算出来的却是 $\mathcal R$。它们相差多少？对任意 $f\colon E\to B$，选取上述分解 $E\xrightarrow{i_f}M_f\xrightarrow{q_f}B$。若 $f\in\mathcal R$，就能在下面的方块中填入 $j\colon M_f\to E$。
\[
    \begin{CD}
        E @>{\mathrm{id}}>> E\\
        @V{i_f}VV @VV{f}V\\
        M_f @>>{q_f}> B
    \end{CD}
\]
于是 $ji_f=\mathrm{id}_E$，$fj=q_f$。这正是说，在箭头范畴里，$f$ 是纤维化 $q_f$ 的收缩核（retract）。[^retract] 反过来，右提升性质对收缩核封闭，所以有
\[
    \mathcal R=\operatorname{Retr}(\mathcal F).
\]
因此，指定的纤维化恰好构成右类的条件，就是它们对收缩核封闭。普通范畴之间的同构纤维化就有这个性质。若 $f$ 是某个同构纤维化的收缩核，先把给定的对象和同构映过去，在那边提升，再把提升映回来就行了。

最后回到语境范畴。把上面那个方块里的 $j$ 用项写出来，会得到什么？给定 $e:E$ 和 $p:f(e)=_B b$，它选出一个 $j(b,e,p):E$，满足
\[
    \begin{aligned}
        f(j(b,e,p))&\equiv b,\\
        j(f(e),e,\mathrm{refl}_{f(e)})&\equiv e.
    \end{aligned}
\]
反过来，有了这样的 $j$，同一个收缩核论证就说明 $f$ 属于右类。这就是 Gambino 和 Garner 所说的 normal isofibration。开头的 $EG\to BG$ 正好给了我们一个这样的例子。沿 $k$ 提升时取终点 $kg$，沿单位元提升时就留在 $g$。

[^clan]: Denis-Charles Cisinski, Bastiaan Cnossen, Kim Nguyen 与 Tashi Walde，[Synthetic Category Theory](https://drive.google.com/file/d/1l-pBUH8v2xKMlPmo_veIc0nxAwpUZEPo/view?usp=sharing)，2025 年 11 月 4 日版，第二部分第 1 节及第 2.1–2.3 节，特别是例 2.1.8 和定义 2.2.1。

[^rezk]: 同一讲义第二部分第 4.5 节，Tribe Axiom C 和推论 4.5.8。严格道路对象和一般道路对象分别见定义 3.3.1 和 3.3.27。

[^gg]: Nicola Gambino 与 Richard Garner，[The identity type weak factorisation system](https://arxiv.org/pdf/0803.4349#page=13)，定理 10、引理 11 与引理 13(ii)。文中直接用了带参数的有基点道路归纳及其在自反项处的判断计算规则。原文从恒等语境的消去规则导出所需的提升。

[^tribe]: [Synthetic Category Theory](https://drive.google.com/file/d/1l-pBUH8v2xKMlPmo_veIc0nxAwpUZEPo/view?usp=sharing) 第二部分，定义 3.1.1 和 3.2.1、例 3.2.5、定理 3.1.7 和命题 3.2.8。

[^retract]: 收缩核论证和弱分解系统的等价刻画见我的[《范畴论与模型范畴》](/papers/notes/category-theory-and-model-categories.pdf#page=43)，引理 2.2.15 和定义 2.2.16。
