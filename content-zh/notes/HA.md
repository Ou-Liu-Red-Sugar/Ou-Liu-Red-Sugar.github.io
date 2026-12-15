---
title: "高阶代数的基本概念"
slug: basic-concepts-on-higher-algebra
date: 2025-09-22
lastmod: 2026-12-15
isCJKLanguage: true
math: true
draft: false
description: "从矩阵乘法和矩阵对向量的作用谈起，看看 Segal 条件、operad 和张量积各自描述了什么。"
tags: [代数模式, Operad, 高阶代数, 幺半范畴]
categories: [数学]
weight: 20
ShowToc: true
TocOpen: false
comments: true
---

把三个同阶方阵相乘，再把最后一个方阵换成列向量。两次计算各有一条结合律
\[
    \begin{aligned}
        (ab)c&=a(bc),\\
        (ab)m&=a(bm).
    \end{aligned}
\]
第二行里，$ab$ 是两个矩阵相乘，$bm$ 却是矩阵作用在向量上。用到了两种运算，为什么这条结合律和第一行那么像？

## 两种结合律 {#algebraic-pattern}

把 $a,b,c$ 依次写在三条边上。先乘哪两个矩阵，就看我们在什么地方把这串边分成两段。

{{< ha-figure "cuts" >}}

从图中选出 $0,2,3$，再从这三个顶点里只选首尾，结果是 $0,3$。第一步改选 $0,1,3$，结果也一样。我们能不能把结合律写成这两次选取的复合？

<span id="main-6"></span>记 $[n]=\{0,\ldots,n\}$。选三个顶点就是给出一个保序映射 $\theta\colon[2]\to[3]$，而三个输入变成两个输出，方向恰好反过来。于是我们在具有有限乘积的范畴 $\mathcal C$ 里考虑单纯对象（simplicial object）
\[
    X\colon\Delta^{\mathrm{op}}\longrightarrow\mathcal C,
    \qquad X_n=X([n]).
\]
<span id="ex-assoc"></span>这里 $\Delta$ 是有限非空全序集与保序映射组成的单纯范畴。记 $A=X_1$，在例子里就是方阵的集合。要把 $X_n$ 看成一串 $n$ 个输入，就要求沿 $n$ 条相邻的边分别限制，得到等价
\[
    X_n\xrightarrow{\sim} A^n .
\]
这就是结合模式 $\mathsf{Assoc}=\Delta^{\mathrm{op}}$ 的 **Segal 条件**。取 $n=2$，再沿首尾两个顶点限制，就有了乘法 $A^2\simeq X_2\to X_1$。取 $n=0$，空积给出 $X_0\simeq *$，退化映射 $X_0\to X_1$ 给出单位元。

在集合里，两种加括号的办法对应同一个 $[1]\to[3]$。由函子性，$(ab)c=a(bc)$。这样得到的正是幺半群。在空间（anima）里，这两个复合由一条道路联系起来。四项相乘有五种加括号的办法，排成一个五边形。沿五边形从 $((ab)c)d$ 走到 $a(b(cd))$ 有两条路，单纯对象还记录了这两条路之间的同伦。下文的范畴一般指 $\infty$-范畴。

### 末项上的作用 {#main-12}

现在把 $c$ 换成 $m$。向量只能出现在乘积的最右端。我们把它放在最后一个顶点上，让边仍然只放矩阵。
\[
    0\xrightarrow{a}1\xrightarrow{b}\underset{m}{2}.
\]
<span id="main-18"></span>从 $(a,b,m)$ 出发，选顶点 $0,2$，就把两条边合成一条，留下 $m$。选 $0,1$ 呢？新的终点是 $1$，余下的那条边 $b$ 就要作用在 $m$ 上。两种选法最后都只取顶点 $0$，于是有
\[
    \begin{aligned}
        (ab,m)&\longmapsto(ab)m,\\
        (a,bm)&\longmapsto a(bm).
    \end{aligned}
\]
两次选取的复合相同，这就给出开头第二行的等式。把带向量的串记作 $Y_n$，则忘掉向量给出单纯对象之间的映射 $Y_\bullet\to X_\bullet$。记 $M=Y_0$，在例子里就是向量的集合。分别取出整串矩阵和末顶点上的向量，便得到左模的 Segal 条件
\[
    Y_n\xrightarrow{\sim}X_n\times M
        \simeq A^n\times M.
\]
特别地，$Y_1$ 有两个顶点可选。选末端得到投影 $(a,m)\mapsto m$，选起点得到作用 $(a,m)\mapsto am$。

<details class="ha-aside" id="block-formula">
<summary>任意分段与空积</summary>

给定 $\theta\colon[r]\to[n]$，记 $t_j=\theta(j)$。对 $1\leq j\leq r$，第 $j$ 段用到的边和这一段的乘积为
\[
    \begin{aligned}
        I_j&=\{i\mid t_{j-1}\lt i\leq t_j\},\\
        b_j&=\prod_{i\in I_j}^{\longrightarrow} a_i.
    \end{aligned}
\]
这里按下标递增的次序相乘。$X(\theta^{\mathrm{op}})$ 的输出为 $(b_1,\ldots,b_r)$。$Y(\theta^{\mathrm{op}})$ 还要添上末项 $(a_{t_r+1}\cdots a_n)m$。前 $t_0$ 条边不用。若相邻两个分界点重合，空段的乘积就是 $1$。末尾没有剩下的边时，末项仍是 $m$。

反过来，在集合里给定一个幺半群及其左作用，这两个公式就定义了 $X_\bullet$ 和 $Y_\bullet$。先分成小段再合并，与一次按大段相乘给出相同结果，正好验证了复合。重复顶点就是插入单位元。因此集合里的这两种 Segal 对象分别给出幺半群和带左作用的幺半群。

</details>

## 代数模式与 Segal 条件 {#segal-object}

回看这两次计算，我们用了一些映射来取出输入，用另一些映射来做运算。比如在 $\Delta^{\mathrm{op}}$ 里，取出连续几条边称为**惰性**（inert），把整串边分段相乘称为**活跃**（active）。给定 $\theta\colon[r]\to[n]$，我们可以先取出从 $\theta(0)$ 到 $\theta(r)$ 的整段，再在其中分段相乘。

{{< definition id="main-1" title="代数模式与 Segal 对象" >}}
一个**代数模式**（algebraic pattern）是一个范畴 $\mathcal P$，配备惰性、活跃分解系统 $(\mathcal P^{\mathrm{int}},\mathcal P^{\mathrm{act}})$，并在惰性态射组成的范畴中选定一个全子范畴 $\mathcal P^{\mathrm{el}}$，其对象称为**基本对象**。

<span id="main-13"></span>记 $I_P$ 为从 $P$ 到基本对象的惰性态射所组成的范畴。称 $X\colon\mathcal P\to\mathcal C$ 为 **Segal $\mathcal P$-对象**，是指对每个 $P$，由 $X(\rho)$ 给出的锥都是极限锥，即
\[
    X(P)\xrightarrow{\sim}
        \lim_{(\rho:P\to E)\in I_P}X(E).
\]
{{< /definition >}}

<details class="ha-aside" id="pattern-conventions">
<summary>分解的唯一性与基本对象</summary>

分解系统的两类态射都包含所有等价。每个态射先经过惰性态射，再经过活跃态射，所有这样分解组成的空间可缩。与[弱分解系统](/zh/notes/synthetic-category-theory-and-type-theory/#path-induction)相比，提升还有这种意义下的唯一性。模式态射是保持这两类态射和基本对象的函子。

基本对象之间只保留惰性态射。因此
\[
    I_P=\mathcal P^{\mathrm{el}}_{P/}
      =\mathcal P^{\mathrm{int}}_{P/}
          \times_{\mathcal P^{\mathrm{int}}}\mathcal P^{\mathrm{el}}.
\]
若 $\mathcal C$ 有所有以这些 $I_P$ 为指标的极限，就称它是 $\mathcal P$-完备的。<span id="main-2"></span>本质小的代数模式组成的范畴 $\mathsf{AlgPatt}$ 有小极限与滤过余极限，忘却到 $\mathsf{Cat}_\infty$ 的函子保持它们。{{< cite CH21 "§2, Corollary 5.5" >}}

<span id="main-3"></span>终模式 $\mathsf{Triv}$ 只有一个对象和恒等箭头，唯一的对象是基本的。<span id="main-14"></span>它的 Segal 对象就是 $\mathcal C$ 的任意一个对象。<span id="main-4"></span>始模式是空模式 $\varnothing$，此时只有空图表。

</details>

对 $\mathsf{Assoc}$，基本对象只有 $[1]$。对左模模式 $\mathsf{LM}=\Delta^{\mathrm{op}}\times[1]$，有两种串，分别记作 $U_n=([n],1)$ 和 $V_n=([n],0)$。箭头 $V_n\to U_n$ 忘掉末尾的向量，留下整串矩阵。这就解释了因子 $[1]$ 的用处。这里有两个基本对象，$U_1$ 给出 $A$，$V_0$ 给出 $M$。从 $V_n$ 出发，能选出 $n$ 条边和一个末项，所以极限就是 $A^n\times M$。

<details class="ha-aside" id="lm-maps">
<summary>两个模式中的态射</summary>

写 $\theta\colon[r]\to[n]$ 表示 $\Delta$ 中的映射。在 $\mathsf{Assoc}$ 里，$\theta^{\mathrm{op}}$ 惰性当且仅当 $\theta(j)=s+j$，活跃当且仅当 $\theta(0)=0$ 且 $\theta(r)=n$。$\mathsf{LM}$ 中 $U_n\to U_r$ 用同一规则。其余两类箭头如下。

- $V_n\to V_r$ 惰性时选一个以 $n$ 结尾的连续区间。活跃的条件是 $\theta(0)=0$，因为末尾余下的边可以作用在向量上。
- $V_n\to U_r$ 先忘掉向量，再按 $\theta$ 选取。它惰性当且仅当 $\theta$ 是连续区间的包含。这样的箭头都不活跃。

也可以把 $V_n$ 的末项看成额外一条边，把 $\theta$ 延长为 $[r+1]\to[n+1]$，新增的末顶点送到 $n+1$。忘掉末项对应于选前 $n$ 条边。这样得到的函子 $\mathsf{LM}\to\mathsf{Assoc}$ 就是由 $[n]\mapsto[n]\star[0]$ 到恒等函子的自然变换给出的。{{< cite HA "§4.2.2" >}}

</details>

### 输入的次序 {#commutative-pattern}

如果想把 $a,c$ 乘起来，单独留下 $b$ 呢？一段连续的边办不到这一点。我们可以只记每个输入送到哪个输出，另加一个基点 $0$，收下不用的输入。这就把 $\Delta^{\mathrm{op}}$ 换成了有限带点集的范畴 $\mathsf{Fin}_*$。

写 $\langle n\rangle=\{0,1,\ldots,n\}$。对保基点映射 $f$，若每个非基点输出恰有一个原像，就称 $f$ 惰性。若没有输入被丢掉，即 $f^{-1}(0)=\{0\}$，就称 $f$ 活跃。取 $\langle1\rangle$ 为唯一的基本对象，得到**交换模式** $\mathsf{Comm}$。

<span id="ex-comm"></span>这回 Segal 条件仍给出 $X(\langle n\rangle)\simeq A^n$，其中 $A=X(\langle1\rangle)$。多出来的是置换。记 $\tau$ 交换两个输入，$\nabla$ 把它们都送到 $1$。因为 $\nabla\tau=\nabla$，所以
\[
    \mu\circ X(\tau)\simeq\mu,
    \qquad \mu=X(\nabla).
\]
这就要求乘法满足交换律，一般的矩阵乘法做不到。换成交换幺半群，沿 $f$ 作运算只须在每个非基点的原像里把输入乘起来。

<span id="main-23"></span>每次分段 $\theta\colon[r]\to[n]$ 都给出一个带点集映射 $\langle n\rangle\to\langle r\rangle$。把第 $i$ 条边送到它所在的那一段，没用到的送到 $0$。由此得到函子
\[
    \operatorname{Cut}\colon\mathsf{Assoc}\longrightarrow\mathsf{Comm}.
\]
<span id="main-25"></span>它把选第 $i$ 条边的映射送到只保留第 $i$ 个输入的投影 $\rho_i$。一般地，若模式态射 $|-|\colon\mathcal P\to\mathsf{Comm}$ 对每个 $P$ 都诱导等价 $I_P\simeq I_{|P|}$，就称 $\mathcal P$ 配上 $|-|$ 为 **Cartesian 模式**。此时 $I_P$ 是离散的，Segal 条件中的极限就是有限乘积。{{< cite CH22 "§2" >}}

<details class="ha-aside" id="more-patterns">
<summary>截断、无单位与多重结合模式</summary>

<span id="main-7"></span>只保留 $[0],\ldots,[n]$，就得到 $\mathbb A_n$ 模式（$n\geq1$）。分解 $\theta^{\mathrm{op}}$ 时，中间区间长 $\theta(r)-\theta(0)$，不会超过原来的长度，所以分解仍留在这个子范畴里。允许所有长度就回到 $\mathbb A_\infty=\mathsf{Assoc}$。

<span id="main-8"></span>若只保留 $[1],\ldots,[n]$，且要求 $\theta$ 严格递增，就没有空段了。这样得到无单位模式 $\mathbb A_n^{\mathrm{nu}}$，基本对象仍是 $[1]$。约定 $\mathbb A_0^{\mathrm{nu}}=\varnothing$。

<span id="main-9"></span>还可以把一串输入换成一个 $k$ 维数组，逐方向分段。模式是 $(\Delta^{\mathrm{op}})^k$，基本对象为 $([1],\ldots,[1])$。逐坐标作 $\operatorname{Cut}$，再把任一坐标为基点的元组合并成一个基点（smash product）。其余的点恰好给各个格子编号。它的 Segal 对象是迭代 $k$ 次的结合幺半群。由 Dunn–Lurie 可加性，这给出 $E_k$-幺半群的一个模型。{{< cite CH22 "Example 3.3" >}}

</details>

<details class="ha-aside" id="module-patterns">
<summary>交换代数上的模与双模</summary>

<span id="main-10"></span>交换代数上的模用模式 $\mathsf{CM}=(\mathsf{Fin}_*)_{\langle1\rangle/}$。一个对象就是带标记 $i$ 的 $\langle n\rangle$，态射 $f$ 把标记送到标记。惰性与活跃由底下的带点集映射决定。两个基本对象 $(\langle1\rangle,0)$ 和 $(\langle1\rangle,1)$ 分别给出 $A$ 和 $M$。<span id="main-17"></span>标记是 $0$ 时取 $A^n$，否则把第 $i$ 个因子换成 $M$。

若 $i\ne0$ 且 $f(i)=j\ne0$，第 $j$ 个输出为
\[
    \left(\prod_{t\in f^{-1}(j)\setminus\{i\}}a_t\right)m.
\]
乘积里要去掉 $i$，因为那个位置放的是 $m$。若 $f(i)=0$，就忘掉这个模元素。其余各组照常相乘。

<span id="main-11"></span>双模用 $\mathsf{BM}=(\Delta_{/[1]})^{\mathrm{op}}$，惰性与活跃由 $\Delta^{\mathrm{op}}$ 决定。一个对象是先写若干个 $0$ 再写若干个 $1$ 的串。相邻两个数只有三种可能，即三个基本对象 $00,01,11$。分别在它们上面放 $A,M,B$。例如 $00011$ 的四条边给出
\[
    A\times A\times M\times B .
\]
跨过 $01$ 的那段从左右两边作用在 $M$ 上。取 $0011$，两种分段给出 $(am)b=a(mb)$。{{< cite CH22 "Examples 10.6–10.7" >}}

</details>

## 从双线性映射到 operad {#operad-over-an-algebraic-pattern}

现在取 $A=\operatorname{Mat}_d(k)$，$M=k^d$，其中 $k$ 是域，$d\geq1$。刚才把它们看成集合，写 $(a,m)\mapsto am$ 一点问题也没有。若在向量空间的范畴里照样写，把它当作线性映射 $\lambda\colon A\times M\to M$，会发生什么？
\[
    \begin{aligned}
        \lambda(a,m)
        &=\lambda(a,0)+\lambda(0,m)\\
        &=0.
    \end{aligned}
\]
可是 $\lambda(1,m)=m$。矩阵作用对每个变量分别线性。要让它成为一条线性映射，我们会写
\[
    A\otimes_k M\longrightarrow M .
\]
如果还没选张量积，能不能先说有两个输入 $A,M$，一个输出 $M$，并且知道这样的运算怎样复合？这就引出了 **operad**。{{< cite Cno26 "Chapter 12" >}}

### 颜色与多元运算 {#main-20}

在对称 operad $p\colon\mathcal O^\otimes\to\mathsf{Fin}_*$ 里，$\langle1\rangle$ 上的纤维 $\mathcal O_1$ 的对象叫**颜色**（colors），态射是一元运算。只保留等价，得到颜色空间 $\mathcal O_1^{\simeq}$。$\langle n\rangle$ 上的对象则是一列颜色 $(x_1,\ldots,x_n)$。

仍用 $\nabla$ 表示把所有输入送到 $1$ 的活跃映射。从这一列颜色到 $y$ 的多元运算，就是 $\mathcal O^\otimes$ 里落在 $\nabla$ 上方的箭头。把这些箭头组成的空间记作
\[
    \mathcal O(x_1,\ldots,x_n;y).
\]
例如，取向量空间作颜色，多重线性映射作运算，矩阵作用就是 $\mathcal O(A,M;M)$ 的一个元素。若有两个输出呢？让 $f$ 把第一、第三个输入放在一起，单独留下第二个。

{{< ha-figure "outputs" >}}

因而从 $(x_1,x_2,x_3)$ 到 $(y_1,y_2)$ 落在 $f$ 上方的箭头组成的空间是
\[
    \mathcal O(x_1,x_3;y_1)
    \times\mathcal O(x_2;y_2).
\]
两个因子各管一个输出。接着选一个以 $y_1,y_2$ 为输入的运算，就能把它与这两个运算复合。

<details class="ha-aside" id="main-19">
<summary>一般模式上的 operad</summary>

本文沿用弱 Segal 纤维化（weak Segal fibration）的定义。对代数模式 $\mathcal P$，一个 $\mathcal P$-operad 是满足下列条件的函子 $p\colon\mathcal O^\otimes\to\mathcal P$。记 $\mathcal O_P$ 为 $P$ 上的纤维。{{< cite CH21 "Definition 9.6, Remark 9.7" >}}

1. 每条惰性态射 $\rho\colon P\to E$ 都可以从任意 $x\in\mathcal O_P$ 出发作 $p$-余 Cartesian 提升，记终点为 $\rho_!x$。
2. 对每个 $P$，沿基本投影作这些提升，给出范畴等价
\[
    \mathcal O_P\xrightarrow{\sim}
        \lim_{(\rho:P\to E)\in I_P}\mathcal O_E.
\]
3. 给定 $u\colon Q\to P$，$y\in\mathcal O_Q$ 和 $x\in\mathcal O_P$，沿目标的基本投影复合，给出等价
\[
    \operatorname{Map}^{u}(y,x)
        \xrightarrow{\sim}
        \lim_{\rho\in I_P}
           \operatorname{Map}^{\rho u}(y,\rho_!x).
\]
这里上标 $u$ 表示在 $\operatorname{Map}_{\mathcal O^\otimes}(y,x)\to\operatorname{Map}_{\mathcal P}(Q,P)$ 的 $u$ 处取纤维。这就把原来映射空间的拉回方块逐条底态射写了出来。

在总范畴里，惰性态射是底下惰性态射的余 Cartesian 提升，活跃态射是落在活跃态射上方的所有箭头，基本对象是基本对象上方的所有对象。$\mathcal P$-operad 之间的态射是 $\mathcal P$ 上保持惰性态射的函子。所得范畴记为 $\mathsf{Op}(\mathcal P)$。

</details>

<details class="ha-aside" id="main-22">
<summary>平面 operad 与对称化</summary>

$\mathsf{Assoc}$ 上的 operad 称为平面 operad。沿 $\operatorname{Cut}$ 拉回，把对称 operad 变成平面 operad，忘掉对称群作用。这个函子的左伴随叫作对称化。比如从只有一种颜色、每个元数只有一个运算的平面 operad 出发，对称化以后，$n$ 元运算有 $n!$ 种，分别对应输入的各个次序。{{< cite HA "§4.1.3" >}} {{< cite BHS24 "Examples 4.1.20, 5.1.8" >}}

这里要区分两条结论。若模式态射 $f\colon\mathcal P\to\mathcal Q$ 使每个 $I_P\to I_{f(P)}$ 都是共初函子（coinitial），就称它为强 Segal 态射。对 Barkan、Haugseng 和 Steinebrunner 的纤维模式（fibrous patterns），沿这样的 $f$ 拉回有左伴随。底模式满足他们的 sound 条件时，纤维模式与上面的弱 Segal 纤维化一致，$\mathsf{Assoc}$ 和 $\mathsf{Comm}$ 都满足这一条件。{{< cite BHS24 "Example 3.3.18, Proposition 4.1.7, Corollary 4.2.3" >}}

要由拉回得到等价，还可以用他们的比较定理。它另要求 $\mathcal Q$ 是 soundly extendable，$f$ 在基本对象的子范畴上给出等价，而且对每个 $P$，还在以 $P$ 和 $f(P)$ 为靶的活跃态射范畴的最大子群胚之间给出等价。{{< cite BHS24 "Theorem 5.1.1" >}}

</details>

<details class="ha-aside" id="main-21">
<summary>广义 operad 与零次纤维</summary>

<span id="rmk-generalized-operad-pattern"></span>把 $\langle0\rangle$ 也列为基本对象，得到 $\mathsf{Fin}_*^\natural$。这时 $I_{\langle n\rangle}$ 里，除了 $n$ 个投影，还有到 $\langle0\rangle$ 的映射，每个投影都有一条箭头到它。所以两个输入的纤维变成
\[
    \mathcal O_2\simeq
        \mathcal O_1\times_{\mathcal O_0}\mathcal O_1.
\]
这给出广义 operad。也可以从这里看出，代数模式未必是 Cartesian 模式。此处的 $I_{\langle1\rangle}$ 已有一条非可逆箭头。{{< cite CH21 "9.8(i)" >}}

当 $\mathcal O_0\simeq *$ 时就回到通常的对称 operad。$\mathsf{Op}\hookrightarrow\mathsf{Op}^{\mathrm{gen}}$ 是一个全忠实右伴随，其左伴随来自 operad 模型结构的局部化。两边的可表现性则来自组合单纯模型结构。{{< cite HA "Proposition 2.1.4.6, Remark 2.3.2.4, Proposition 2.3.2.5, Corollary 2.3.2.6" >}} {{< cite HTT "Proposition A.3.7.6" >}}

</details>

## 幺半范畴、代数与模 {#-monoidal-category-and--algebra}

刚才用 $A\otimes_k M$ 把矩阵作用写成了一条线性映射。如果把输出 $M$ 换成任意向量空间 $Z$，同一个张量积仍然管用。每条双线性映射 $A\times M\to Z$ 都唯一地对应一条线性映射 $A\otimes_k M\to Z$。

一般地，设 $(x,y)\to t$ 是 $\nabla$ 上方的一条余 Cartesian 箭头（cocartesian arrow）。沿它复合就给出关于 $z$ 自然的等价
\[
    \operatorname{Map}_{\mathcal O_1}(t,z)
        \simeq \mathcal O(x,y;z).
\]
这时便可以取 $x\otimes y=t$。operad 的定义只要求惰性箭头有余 Cartesian 提升，用来取出各个输入。若每条底态射都允许这样的余 Cartesian 提升，沿活跃箭头也能把输入张量起来了。

{{< definition id="main-26" title="幺半范畴" >}}
设 $\mathcal P$ 是 Cartesian 模式。一个 **$\mathcal P$-幺半范畴**是一个余 Cartesian 纤维化 $p\colon\mathcal V^\otimes\to\mathcal P$，与它对应的函子 $\mathcal P\to\mathsf{Cat}_\infty$ 满足 Segal 条件。这样的 $p$ 也是一个 $\mathcal P$-operad。{{< cite CH22 "§4" >}}
{{< /definition >}}

<span id="main-28"></span>取 $\mathcal P=\mathsf{Assoc}$，就得到通常的幺半范畴。$[1]$ 上的纤维是范畴 $\mathcal V$。沿活跃箭头 $[2]\to[1]$ 得到张量积，沿 $[0]\to[1]$ 得到单位对象 $\mathbf 1$，也就是空串的张量积。<span id="main-29"></span>换成 $\mathsf{Comm}$，还可以置换输入，就得到了对称幺半范畴。

### 乘法与作用 {#algebras-and-actions}

有了 $A\otimes A$，我们还得选一条箭头 $A\otimes A\to A$ 才有乘法。那么单位元呢？结合律呢？

<span id="def-o-alg"></span>我们可以给 $p$ 选一个**截面** $s\colon\mathcal P\to\mathcal V^\otimes$，要求它把惰性箭头送到余 Cartesian 箭头。这样的截面就是一个 **$\mathcal P$-代数**。对 $\mathsf{Assoc}$，一旦选定 $s([1])=A$，沿惰性投影就知道 $s([2])$ 对应于 $(A,A)$。而上面两条活跃箭头给出的运算分别是
\[
    \mu\colon A\otimes A\to A,
    \qquad \eta\colon\mathbf 1\to A.
\]
截面本身是函子，开头选顶点的计算又用得上了。两次合并三个输入给出结合律，重复顶点再合并给出单位律。

<details class="ha-aside" id="def-o-monoidal-functor">
<summary>松幺半函子与相对代数</summary>

两个 $\mathcal P$-幺半范畴之间的函子，若在底范畴 $\mathcal P$ 上诱导恒等且保持惰性箭头，就称为松 $\mathcal P$-幺半函子（lax monoidal functor）。若它保持全部余 Cartesian 箭头，就称为 $\mathcal P$-幺半函子。例如一般的松幺半函子有比较映射
\[
    F(x)\otimes F(y)\to F(x\otimes y),
    \qquad \mathbf 1\to F(\mathbf 1).
\]
对幺半函子，它们都是等价。

更一般地，给定 $\mathsf{Comm}$ 上的模式态射 $f\colon\mathcal P\to\mathcal Q$ 和一个 $\mathcal Q$-operad $p\colon\mathcal V^\otimes\to\mathcal Q$。把截面的条件改为 $ps=f$，仍要求 $s$ 把惰性箭头送到余 Cartesian 箭头。这些提升在 $\mathsf{Fun}_{/\mathcal Q}(\mathcal P,\mathcal V^\otimes)$ 中构成的全子范畴记为 $\mathsf{Alg}_{\mathcal P/\mathcal Q}(\mathcal V^\otimes)$。取 $f$ 为恒等就回到截面。{{< cite CH22 "§4, Remark 4.16" >}}

<span id="main-34"></span>当 $\mathcal Q=\mathsf{Comm}$ 时略去分母。取 $\mathcal P=\mathsf{Triv}$ 只选出一个对象。<span id="main-35"></span>取 $\mathsf{Comm}$ 和 $\mathsf{Assoc}$ 分别得到交换代数 $\mathsf{CAlg}$ 和结合代数 $\mathsf{Alg}$。取 $\mathsf{CM},\mathsf{LM},\mathsf{BM}$ 则分别得到 $\mathsf{Mod},\mathsf{LMod},\mathsf{BMod}$，其中代数也随模一起变化。

</details>

<span id="def-left-modules"></span>把末项也算作一个输入，就可以沿 $\mathsf{LM}\to\mathsf{Assoc}$ 拉回幺半结构。给这个拉回选上述截面，便选出了一个代数 $A$ 和一个左模 $M$。合并一条边和末项给出的运算正是 $A\otimes M\to M$。如果已经选好了代数 $A$，只要把忘掉 $M$ 的函子在 $A$ 处取纤维，就得到通常说的左 $A$-模范畴
\[
    \mathsf{LMod}_A(\mathcal V)
    \simeq\mathsf{LMod}(\mathcal V)
        \times_{\mathsf{Alg}(\mathcal V)}\{A\}.
\]

<span id="rmk-modules-over-algebra"></span>若张量积就是有限乘积，这些代数与模恰好是前面相应的 Segal 对象。换成向量空间的张量积，同一个模式给出的就是 $k$-代数和它的左模。{{< cite CH22 "Proposition 5.1" >}}

<details class="ha-aside" id="main-24">
<summary>代数和模分属两个范畴的情形</summary>

设 $p\colon\mathcal O^\otimes\to\mathsf{LM}$ 是一个 $\mathsf{LM}$-operad。把 $p$ 限制到只含 $U_n$ 的那份 $\mathsf{Assoc}$ 上，得到平面 operad $\mathcal C^\otimes$。令 $\mathcal M$ 为 $V_0$ 上的纤维。我们称这样的数据为 $\mathcal M$ 在 $\mathcal C^\otimes$ 上的弱充实（weak enrichment）。这里指定了 $p$ 在所有 $U_n$ 上的限制，包括它们之间的运算。

<span id="main-30"></span>若 $p$ 是余 Cartesian 纤维化，就有了幺半范畴 $\mathcal C$ 及其在 $\mathcal M$ 上的左作用 $\mathcal C\times\mathcal M\to\mathcal M$。这时也称 $\mathcal M$ 是左 $\mathcal C$-线性的（left tensored over $\mathcal C$）。

在弱充实时仍可以取保持惰性箭头的截面。将截面限制到 $U_n$ 上就得到 $\mathcal C^\otimes$ 中的代数。固定这个代数 $A$，照样取纤维就得到 $\mathsf{LMod}_A(\mathcal M)$。交换代数上的模与右模也可以这样固定代数，双模则把两边的代数都固定。{{< cite HA "§4.2.2" >}}

</details>

<details class="ha-aside" id="rmk-right-modules">
<summary>前复合是左作用还是右作用？</summary>

<span id="ex-c-linear"></span>在自函子范畴 $\mathsf{End}(\mathcal C)$ 里，约定 $S\otimes T=S\circ T$。它通过求值左作用在 $\mathcal C$ 上，因为 $(S\circ T)(x)=S(T(x))$。

<span id="ex-fun"></span>再取 $G\colon\mathcal C\to\mathcal D$。若把前复合写成 $G\cdot T=G\circ T$，就有
\[
    (G\cdot S)\cdot T
    =(G\circ S)\circ T
    =G\cdot(S\otimes T).
\]
所以前复合在 $\mathsf{Fun}(\mathcal C,\mathcal D)$ 上给出右作用。想把它写成左作用，就要把张量积的次序倒过来。这也解释了为什么用左模模式来定义右模 $\mathsf{RMod}$ 时要反转次序。

</details>

最后回来看那三个方阵。把 $c$ 的第 $j$ 列记为 $m$，那么 $bc$ 的第 $j$ 列就是 $bm$。在等式
\[
    (ab)c=a(bc)
\]
两边各取第 $j$ 列，读到的恰好是 $(ab)m=a(bm)$。任意向量都能放在这一列。反过来，把向量的等式逐列写在一起，就得到了矩阵的等式。

## 参考文献 {#references}

<ul class="refs">
  <li id="ref-CH21">
    <span class="ref-label">[CH21]</span>
    <strong>Hongyi&nbsp;Chu</strong>
    and <strong>Rune&nbsp;Haugseng</strong>.
    <em>Homotopy-coherent algebra via Segal conditions</em>.
    Advances in Mathematics 385, 2021.
    <a href="https://arxiv.org/abs/1907.03977v3">arXiv</a>.
    <a href="https://doi.org/10.1016/j.aim.2021.107733">DOI</a>.
  </li>

  <li id="ref-CH22">
    <span class="ref-label">[CH22]</span>
    <strong>Hongyi&nbsp;Chu</strong> and <strong>Rune&nbsp;Haugseng</strong>.
    <em>Free algebras through Day convolution</em>.
    Algebraic &amp; Geometric Topology 22, 2022.
    <a href="https://arxiv.org/abs/2006.08269v2">arXiv</a>.
    <a href="https://doi.org/10.2140/agt.2022.22.3401">DOI</a>.
  </li>

  <li id="ref-Cno26">
    <span class="ref-label" id="ref-Cno25">[Cno26]</span>
    <strong>Bastiaan&nbsp;Cnossen</strong>.
    <em>Stable Homotopy Theory and Higher Algebra. An ∞-categorical introduction</em>.
    10 December 2026.
    <a href="https://animarium.org/stable-homotopy-higher-algebra/chapter/operads-the-heuristics/index.html">Chapter 12</a>.
    <a href="https://animarium.org/stable-homotopy-higher-algebra.pdf">PDF</a>.
  </li>

  <li id="ref-HA">
    <span class="ref-label">[HA]</span>
    <strong>Jacob&nbsp;Lurie</strong>.
    <em>Higher Algebra</em>.
    2017.
    <a href="https://www.math.ias.edu/~lurie/papers/HA.pdf">PDF</a>.
  </li>

  <li id="ref-HTT">
    <span class="ref-label">[HTT]</span>
    <strong>Jacob&nbsp;Lurie</strong>.
    <em>Higher Topos Theory</em>.
    Princeton University Press, 2009.
    <a href="https://www.math.ias.edu/~lurie/papers/HTT.pdf">PDF</a>.
  </li>

  <li id="ref-BHS24">
    <span class="ref-label">[BHS24]</span>
    <strong>Shaul&nbsp;Barkan</strong>,
    <strong>Rune&nbsp;Haugseng</strong>,
    and <strong>Jan&nbsp;Steinebrunner</strong>.
    <em>Envelopes for Algebraic Patterns</em>.
    arXiv:2208.07183, 2024.
    <a href="https://arxiv.org/abs/2208.07183v2">arXiv</a>.
  </li>
</ul>
