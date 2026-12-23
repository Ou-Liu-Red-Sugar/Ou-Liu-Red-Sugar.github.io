---
title: "高阶代数的基本概念"
slug: basic-concepts-on-higher-algebra
date: 2025-09-22
lastmod: 2026-12-17
isCJKLanguage: true
math: true
draft: false
description: "从具体的矩阵乘法与向量作用出发，借代数模式与 Segal 条件统一刻画结合与交换运算，引入算畴（operad），再以推出纤维化与截面建立幺半范畴及其中的代数与模。"
tags: [代数模式, 算畴, 高阶代数, 幺半范畴]
categories: [数学]
weight: 20
ShowToc: true
TocOpen: false
comments: true
---

取三个 $2\times 2$ 矩阵与一个列向量：
\[
    a=\begin{pmatrix}1&1\\0&1\end{pmatrix},\quad
    b=\begin{pmatrix}1&0\\1&1\end{pmatrix},\quad
    c=\begin{pmatrix}1&0\\2&1\end{pmatrix},\quad
    m=\begin{pmatrix}1\\2\end{pmatrix}.
\]
计算 $abc$ 和 $abm$ 时，先算前两项或后两项，各自的结果都一样。
\[
    \begin{aligned}
        (ab)c&=a(bc)=\begin{pmatrix}4&1\\3&1\end{pmatrix},\\[4pt]
        (ab)m&=a(bm)=\begin{pmatrix}4\\3\end{pmatrix}.
    \end{aligned}
\]
把 $c$ 换成它的第一列 $m$，乘积也恰好只留下第一列。可第二行的 $ab$ 是两个矩阵相乘，$bm$ 却是矩阵作用在向量上。为什么这两种运算能合起来满足同一条结合律？

## 两种结合律 {#algebraic-pattern}

我们把前两个矩阵 $a,b$ 放在路径的前两条边上，最后一条边可以放矩阵 $c$，也可以放向量 $m$。在顶点中选一个分界点，把两边各自算出的结果再合起来。

{{< ha-figure "cuts" >}}

先选顶点 $0,2,3$（对应保序映射 $[2]\to[3]$），再从所得三个顶点中只取首尾 $[1]\to[2]$，最终落到 $0,3$；第一步改选 $0,1,3$，复合结果完全相同。于是结合律化作了两次顶点选取的复合。<span id="main-6"></span>一般地记 $[n]=\{0,\ldots,n\}$。保序映射 $\theta\colon[r]\to[n]$ 在 $n$ 条边上选出 $r+1$ 个分界点，相邻分界点圈出的每一段各自相乘，正好把 $n$ 个输入缩成 $r$ 个输出，运算方向由此自然与 $\theta$ 相反。因此在具有有限乘积的范畴 $\mathcal C$ 中，我们考虑单纯对象（simplicial object）
\[
    X\colon\mathbb{\Delta}^{\mathrm{op}}\longrightarrow\mathcal C,
    \qquad X_n=X([n]),
\]
<span id="ex-assoc"></span>其中 $\mathbb{\Delta}$ 是有限非空全序集与保序映射组成的单形范畴。记 $A=X_1$（在开篇例子中即方阵的集合）。为了把 $X_n$ 识别为一串 $n$ 个输入，我们要求沿 $n$ 条相邻的边分别限制诱导等价
\[
    X_n\xrightarrow{\;\sim\;} A^n.
\]
这就是结合模式 $\mathsf{Assoc}=\mathbb{\Delta}^{\mathrm{op}}$ 的 **{{< wiki "segal-condition" "Segal 条件" >}}**。取 $n=2$，从 $[1]$ 到 $[2]$ 有三条保序单射。选 $0,1$ 或 $1,2$，分别从一对输入 $(a,b)$ 中取出 $a$ 或 $b$。选首尾 $0,2$，就把两条边合为一条，得到乘法 $A^2\simeq X_2\to X_1$，把 $(a,b)$ 送到 $ab$。再看 $n=0$，空积给出 $X_0\simeq\ast$，退化映射 $X_0\to X_1$ 给出单位元，正如上图中选两次顶点 $0$ 会在空段处插入单位矩阵。

在集合范畴中，两种加括号方式对应同一条保序映射 $[1]\to[3]$，由函子性立得严格等式 $(ab)c=a(bc)$，由此收回幺半群。若将靶范畴换成**生象**（anima，见[《生象化：从乘积预层到生象交换环》](/zh/notes/animation-and-animated-rings/#animation-and-cocompletions)），两个复合由一条道路联系起来；四项相乘的五种加括号方式围成一个五边形，沿五边形从 $((ab)c)d$ 走到 $a(b(cd))$ 的两条路径之间，单纯对象还自动记录了更高维的同伦相容性。下文凡称范畴，除特别说明外均指 $\infty$-范畴。

### 末项上的作用 {#main-12}

刚才的交互图把向量 $m$ 暂放在 $[3]$ 的最后一条边上，便于和矩阵 $c$ 直接对照。写成单纯图式时，既然向量只能出现在乘积的最右端，便改将它标在 $[2]$ 的最后一个顶点上，让所有边仍只承载矩阵（后文多色算畴一节会把两种记法统一起来）：
\[
    0\xrightarrow{a}1\xrightarrow{b}\underset{m}{2}.
\]
<span id="main-18"></span>从 $(a,b,m)$ 出发，选顶点 $0,2$ 会把两条边合成一条并保留末项 $m$；改选顶点 $0,1$ 时，新终点落在 $1$，余下的边 $b$ 便作用在 $m$ 上。两种选法随后都只取顶点 $0$，各自给出
\[
    \begin{aligned}
        (ab,m)&\longmapsto(ab)m,\\
        (a,bm)&\longmapsto a(bm).
    \end{aligned}
\]
两次选取的复合相同，开篇第二行的等式便同样化归为函子性。把带有末项向量的 $n$ 边序列记作 $Y_n$，忘掉末项给出单纯对象之间的态射 $Y_\bullet\to X_\bullet$；记 $M=Y_0$（即向量的集合），分别取出整串矩阵与末顶点上的向量，就得到左模的 Segal 条件
\[
    Y_n\xrightarrow{\;\sim\;}X_n\times M
        \simeq A^n\times M.
\]
特别地 $Y_1$ 有两个顶点可选，选末端 $1$ 给出投影 $(a,m)\mapsto m$，选起点 $0$ 则给出左作用 $(a,m)\mapsto am$。

<details class="ha-aside" id="block-formula">
<summary>任意分段与空积</summary>

给定 $\theta\colon[r]\to[n]$，记 $t_j=\theta(j)$。对 $1\leq j\leq r$，第 $j$ 段用到的边和这一段的乘积为
\[
    \begin{aligned}
        I_j&=\{i\mid t_{j-1}\lt i\leq t_j\},\\
        b_j&=\prod_{i\in I_j}^{\longrightarrow} a_i.
    \end{aligned}
\]
这里按下标递增的次序相乘。$X(\theta^{\mathrm{op}})$ 的输出为 $(b_1,\ldots,b_r)$，$Y(\theta^{\mathrm{op}})$ 还要添上末项 $(a_{t_r+1}\cdots a_n)m$。前 $t_0$ 条边不用；若相邻两个分界点重合，空段的乘积就是 $1$；末尾没有剩下的边时，末项仍是 $m$。

反过来在集合中给定一个幺半群及其左作用，上述公式就定义了 $X_\bullet$ 与 $Y_\bullet$ 连同遗忘映射 $Y_\bullet\to X_\bullet$。先分成小段再合并与一次按大段相乘给出相同结果，正好验证了复合；重复顶点则对应插入单位元。因此集合中的这两种 Segal 对象分别刻画幺半群和带左作用的幺半群。

</details>

## 代数模式与 Segal 条件 {#segal-object}

回看这两次计算，所有映射都由两种基本动作复合而成：**惰性态射**（inert morphism）只负责筛选待保留的输入分量而不做运算，**活性态射**（active morphism）则不丢弃任何输入、把全部输入投入运算（允许在空段处添入单位）。具体到 $\mathbb{\Delta}^{\mathrm{op}}$，取出连续几条边是惰性态射，把整串边分段相乘是活性态射；给定 $\mathbb{\Delta}$ 中任意 $\theta\colon[r]\to[n]$，其对偶箭头 $\theta^{\mathrm{op}}\colon[n]\to[r]$ 先截出从 $\theta(0)$ 到 $\theta(r)$ 的整段，再在其中分段相乘，便唯一地分解为先惰性、后活性。

{{< definition id="main-1" title="代数模式与 Segal 对象" >}}
一个**代数模式**（algebraic pattern）是一个范畴 $\mathcal P$，配备惰性–活性分解系统 $(\mathcal P^{\mathrm{int}},\mathcal P^{\mathrm{act}})$，并在惰性态射子范畴 $\mathcal P^{\mathrm{int}}$ 中选定一个全子范畴 $\mathcal P^{\mathrm{el}}$，其对象称为**基本对象**。

<span id="main-13"></span>记 $I_P$ 为从 $P$ 到基本对象的惰性态射所组成的范畴。称函子 $X\colon\mathcal P\to\mathcal C$ 为 **Segal $\mathcal P$-对象**，是指对每个 $P\in\mathcal P$，由 $X(\rho)$ 给出的锥都是极限锥，即
\[
    X(P)\xrightarrow{\;\sim\;}
        \lim_{(\rho\colon P\to E)\in I_P}X(E).
\]
{{< /definition >}}

<details class="ha-aside" id="pattern-conventions">
<summary>分解的唯一性与基本对象</summary>

分解系统的两类态射都包含所有等价且各自对复合封闭（构成宽子范畴）。每个态射都可先经过惰性态射再经过活性态射，且所有这类分解组成的空间可缩。不同于仅要求提升存在性的[弱分解系统](/zh/notes/synthetic-category-theory-and-type-theory/#path-induction)，这里的分解与提升在可缩选择意义下均唯一。模式态射是保持这两类态射与基本对象的函子。

基本对象之间只保留惰性态射，因此
\[
    I_P=\mathcal P^{\mathrm{el}}_{P/}
      =\mathcal P^{\mathrm{int}}_{P/}
          \times_{\mathcal P^{\mathrm{int}}}\mathcal P^{\mathrm{el}}.
\]
若 $\mathcal C$ 存在所有以这些 $I_P$ 为指标的极限，就称它为 **$\mathcal P$-完备的**。<span id="main-2"></span>本质小的代数模式组成的范畴 $\mathsf{AlgPatt}$ 具有小极限与滤过余极限，遗忘函子 $\mathsf{AlgPatt}\to\mathsf{Cat}_\infty$ 保持它们。{{< cite CH21 "§2, Corollary 5.5" >}}

<span id="main-3"></span>终模式 $\mathsf{Triv}$ 只有一个对象和恒等箭头，唯一的对象是基本的。<span id="main-14"></span>它的 Segal 对象就是 $\mathcal C$ 的任意对象。<span id="main-4"></span>初模式是空模式 $\varnothing$，此时只有空图式。

</details>

对 $\mathsf{Assoc}$，基本对象只有 $[1]$。对左模模式 $\mathsf{LM}=\mathbb{\Delta}^{\mathrm{op}}\times[1]$，有两类串：不带末项的 $U_n=([n],1)$ 与带末项的 $V_n=([n],0)$，因子 $[1]$ 编码了忘掉末尾向量、仅保留整串矩阵的遗忘箭头 $V_n\to U_n$。这里有两个基本对象，$U_1$ 给出 $A$，$V_0$ 给出 $M$；从 $V_n$ 出发沿惰性态射选出 $n$ 条边与一个末项，极限正是 $A^n\times M$。将 $V_n$ 的末项视作额外一条边（即把 $V_n$ 送到 $[n+1]$、$U_n$ 送到 $[n]$），便得到保持惰性态射、活性态射与基本对象的模式态射 $\mathsf{LM}\to\mathsf{Assoc}$，后文将沿它拉回幺半结构以定义其中的左模。

<details class="ha-aside" id="lm-maps">
<summary>结合模式与左模模式中的态射</summary>

写 $\theta\colon[r]\to[n]$ 表示 $\mathbb{\Delta}$ 中的映射。在 $\mathsf{Assoc}$ 中，$\theta^{\mathrm{op}}$ 为惰性态射当且仅当 $\theta(j)=s+j$，为活性态射当且仅当 $\theta(0)=0$ 且 $\theta(r)=n$。$\mathsf{LM}$ 中 $U_n\to U_r$ 沿用同一规则，其余两类箭头如下。

- $V_n\to V_r$ 为惰性态射当且仅当它选出一个以 $n$ 结尾的连续区间；为活性态射的条件则是 $\theta(0)=0$，因为末尾余下的边可以作用在向量上。
- $V_n\to U_r$ 先忘掉向量再按 $\theta$ 选取，为惰性态射当且仅当 $\theta$ 是连续区间的包含；这样的箭头都不是活性态射。

也可以把 $V_n$ 的末项看成额外一条边，将 $\theta$ 延拓为 $[r+1]\to[n+1]$ 并把新增末顶点送到 $n+1$，忘掉末项则对应选出前 $n$ 条边。由此得到的函子 $\mathsf{LM}\to\mathsf{Assoc}$ 正是由 $\mathbb{\Delta}^{\mathrm{op}}$ 上从 $[n]\mapsto[n]\star[0]$ 到恒等函子的自然变换给出的。{{< cite HA "§4.2.2" >}}

</details>

### 输入的次序 {#commutative-pattern}

连续区间只能截取相邻的边，无法把 $a$ 与 $c$ 相乘而单独留下 $b$。若想允许任意配对，只需记下每个输入送往哪个输出，并另加一个基点 $0$ 承接未用到的输入；这就把 $\mathbb{\Delta}^{\mathrm{op}}$ 换成了有限带点集的范畴 $\mathsf{Fin}_*$。写 $\langle n\rangle=\{0,1,\ldots,n\}$：对保基点映射 $f$，若每个非基点输出恰有一个原像，就称 $f$ 为惰性态射；若没有输入被丢弃（即 $f^{-1}(0)=\{0\}$），就称 $f$ 为活性态射。取 $\langle1\rangle$ 为唯一的基本对象，便得到**交换模式** $\mathsf{Comm}$。

<span id="ex-comm"></span>此时 Segal 条件仍给出 $X(\langle n\rangle)\simeq A^n$（其中 $A=X(\langle1\rangle)$），多出来的是输入置换。记 $\tau$ 交换两个输入，$\nabla$ 把它们都送往 $1$；由 $\nabla\tau=\nabla$ 立即得到
\[
    \mu\circ X(\tau)\simeq\mu,
    \qquad \mu=X(\nabla),
\]
从而迫使乘法满足交换律——开篇的矩阵 $ab\ne ba$ 便做不到这一点。换作集合中的交换幺半群，沿任意 $f$ 作运算只须在每个非基点输出的纤维里把输入相乘即可。

<span id="main-23"></span>每次分段 $\theta\colon[r]\to[n]$ 都诱导出带点集映射 $\langle n\rangle\to\langle r\rangle$，将第 $i$ 条边送往它所在的那一段、未用到的边送往 $0$，从而给出模式态射
\[
    \operatorname{Cut}\colon\mathsf{Assoc}\longrightarrow\mathsf{Comm}.
\]
<span id="main-25"></span>它把选取第 $i$ 条边的映射送到只保留第 $i$ 个输入的投影 $\rho_i$。一般地若模式态射 $|-|\colon\mathcal P\to\mathsf{Comm}$ 对每个 $P$ 都诱导等价 $I_P\simeq I_{|P|}$，就称 $\mathcal P$ 配上 $|-|$ 为 **Cartesian 模式**。此时 $I_P$ 是离散的，Segal 条件中的极限就是有限乘积。{{< cite CH22 "§2" >}}

<details class="ha-aside" id="more-patterns">
<summary>截断、无单位与多重结合模式</summary>

<span id="main-7"></span>只保留 $[0],\ldots,[n]$ 就得到 $\mathbb A_n$ 模式（$n\geq1$）。分解 $\theta^{\mathrm{op}}$ 时，中间区间的长度为 $\theta(r)-\theta(0)$，不会超过原长，故分解仍留在该子范畴中；允许所有长度即回到 $\mathbb A_\infty=\mathsf{Assoc}$。

<span id="main-8"></span>若只保留 $[1],\ldots,[n]$ 且要求 $\theta$ 严格递增，便排除了空段，得到无单位模式 $\mathbb A_n^{\mathrm{nu}}$，基本对象仍是 $[1]$；约定 $\mathbb A_0^{\mathrm{nu}}=\varnothing$。

<span id="main-9"></span>还可以把一串输入换成一个 $k$ 维数组并逐方向分段，模式为 $(\mathbb{\Delta}^{\mathrm{op}})^k$，基本对象为 $([1],\ldots,[1])$。逐坐标施行 $\operatorname{Cut}$，再把任一坐标为基点的元组合并成一个基点（smash product），其余点恰好给各个格子编号。它的 Segal 对象是迭代 $k$ 次的结合幺半群；由 Dunn–Lurie 可加性，这给出了 $\mathbb E_k$-幺半群的一个模型。{{< cite CH22 "Example 3.3" >}}

</details>

<details class="ha-aside" id="module-patterns">
<summary>交换代数上的模与双模</summary>

<span id="main-10"></span>交换代数上的模使用模式 $\mathsf{CM}=(\mathsf{Fin}_*)_{\langle1\rangle/}$。对象是带标记 $i\in\langle n\rangle$ 的 $\langle n\rangle$，态射 $f$ 将标记送往标记，惰性态射与活性态射均由底层的带点集映射决定。两个基本对象 $(\langle1\rangle,0)$ 与 $(\langle1\rangle,1)$ 分别给出 $A$ 和 $M$：<span id="main-17"></span>标记为 $0$ 时纤维分解为 $A^n$，否则将第 $i$ 个因子换成 $M$。

若 $i\ne0$ 且 $f(i)=j\ne0$，第 $j$ 个输出为
\[
    \left(\prod_{t\in f^{-1}(j)\setminus\{i\}}a_t\right)m,
\]
其中从乘积里去掉 $i$ 是因为该位置放着 $m$。若 $f(i)=0$，就忘掉这个模元素；其余各组照常相乘。

<span id="main-11"></span>双模使用 $\mathsf{BM}=(\mathbb{\Delta}_{/[1]})^{\mathrm{op}}$，惰性态射与活性态射由 $\mathbb{\Delta}^{\mathrm{op}}$ 决定。对象是先写若干个 $0$ 再写若干个 $1$ 的串，相邻两项只有三种可能，即三个基本对象 $00,01,11$，分别在其上放 $A,M,B$。例如 $00011$ 的四条边给出
\[
    A\times A\times M\times B,
\]
跨过 $01$ 的分段从左右两边作用在 $M$ 上；取 $0011$ 时，两种分段正好给出 $(am)b=a(mb)$。{{< cite CH22 "Examples 10.6–10.7" >}}

</details>

## 从双线性映射到算畴 {#operad-over-an-algebraic-pattern}

现在取域 $k$ 上的方阵代数 $A=\operatorname{Mat}_d(k)$ 与列向量空间 $M=k^d$（$d\geq1$）。在集合中，矩阵作用可以写作直积上的映射 $(a,m)\mapsto am$；但进入 $k$-向量空间范畴后，直积是直和 $A\oplus M$，若试图将作用写成线性映射 $\lambda\colon A\times M\to M$，按线性性立即得出
\[
    am=\lambda(a,m)=\lambda(a,0)+\lambda(0,m)=a\cdot 0+0\cdot m=0.
\]
对单位矩阵与任意非零向量 $m\in k^d$，这便直接矛盾。矩阵作用对两个变元分别线性，直和上的线性映射只能将两个变元的贡献相加而无法交叉相乘；要写成一条线性映射，须改用张量积
\[
    A\otimes_k M\longrightarrow M.
\]
那么在尚未选定张量积之前，能否直接刻画“以 $A,M$ 为输入、以 $M$ 为输出”的多元运算及其复合？**{{< wiki "operad" "算畴" >}}**（operad）正是把多元运算与张量积的对象表示拆分开来的结构。{{< cite Cno26 "Chapter 12" >}}

### 颜色与多元运算 {#main-20}

为此，将所有颜色的元组及其间的多元运算装进一个总范畴，并投向模式 $\mathsf{Fin}_*$。在一个对称算畴 $p\colon\mathcal O^\otimes\to\mathsf{Fin}_*$ 中，$\langle1\rangle$ 上的纤维 $\mathcal O_1$ 的对象称为**颜色**（colour），态射是一元运算；只保留等价即得颜色空间 $\mathcal O_1^{\simeq}$。一般地 $\langle n\rangle$ 上的对象是一列颜色 $(x_1,\ldots,x_n)$。仍记 $\nabla\colon\langle n\rangle\to\langle1\rangle$ 为将全部非基点输入送往 $1$ 的活性态射，则以 $(x_1,\ldots,x_n)$ 为输入、$y$ 为输出的多元运算就是总范畴 $\mathcal O^\otimes$ 中落在 $\nabla$ 上方的箭头，它们构成的空间记为
\[
    \mathcal O(x_1,\ldots,x_n;y).
\]
例如以 $k$-向量空间为颜色、多重线性映射为运算时，矩阵对向量的作用便是 $\mathcal O(A,M;M)$ 中的一个元素。多元运算也可以同时产生多个输出：考察活性态射 $f\colon\langle3\rangle\to\langle2\rangle$，它将第 $1,3$ 个输入归入输出 $1$、将第 $2$ 个输入送往输出 $2$：

{{< ha-figure "outputs" >}}

回到图中最初的分组。在 $\mathcal O^\otimes$ 中，从 $(x_1,x_2,x_3)$ 到 $(y_1,y_2)$ 且落在 $f$ 上方的箭头空间分解为乘积
\[
    \mathcal O(x_1,x_3;y_1)
    \times\mathcal O(x_2;y_2).
\]
随后在 $\mathcal O^\otimes$ 中将这条箭头与落在 $\langle2\rangle\to\langle1\rangle$ 上方的箭头 $(y_1,y_2)\to z$ 复合，便得到 $\mathcal O(x_1,x_2,x_3;z)$ 中的三元运算。推广到一般代数模式 $\mathcal P$，一个 **$\mathcal P$-算畴**要求底范畴中的任意惰性态射都能从给定起点向上提升（用以取出输入分量），并且纤维与映射空间均沿基本投影满足 Segal 分解；完整公理见下方折叠栏。

<details class="ha-aside" id="main-19">
<summary>一般模式上的算畴</summary>

本文沿用**弱 Segal 纤维化**（weak Segal fibration）的定义。对代数模式 $\mathcal P$，一个 $\mathcal P$-算畴是满足下列三条公理的函子 $p\colon\mathcal O^\otimes\to\mathcal P$，其中 $\mathcal O_P$ 表示 $P$ 上的纤维。{{< cite CH21 "Definition 9.6, Remark 9.7" >}}

1. 对 $\mathcal P$ 中任意惰性态射 $\rho\colon P\to Q$ 与任意对象 $x\in\mathcal O_P$，都存在以 $x$ 为起点的 $p$-推出态射（$p$-cocartesian morphism，完整定义见下节）提升 $\rho$，记其终点为 $\rho_!x$。
2. 对每个 $P\in\mathcal P$，沿基本投影作上述 $p$-推出提升诱导范畴等价
\[
    \mathcal O_P\xrightarrow{\;\sim\;}
        \lim_{(\rho\colon P\to E)\in I_P}\mathcal O_E.
\]
3. 给定 $u\colon Q\to P$、$y\in\mathcal O_Q$ 与 $x\in\mathcal O_P$，与目标的基本投影复合诱导映射空间等价
\[
    \operatorname{Map}^{u}(y,x)
        \xrightarrow{\;\sim\;}
        \lim_{(\rho\colon P\to E)\in I_P}
           \operatorname{Map}^{\rho u}(y,\rho_!x),
\]
其中上标 $u$ 表示映射 $\operatorname{Map}_{\mathcal O^\otimes}(y,x)\to\operatorname{Map}_{\mathcal P}(Q,P)$ 在 $u$ 处的纤维。这相当于把映射空间的 Segal 极限条件按每条底态射 $u$ 拆开写出。

在总范畴 $\mathcal O^\otimes$ 中，惰性态射定义为底惰性态射的 $p$-推出提升，活性态射是落在底活性态射上方的全部箭头，基本对象是落在底基本对象上方的全部对象。$\mathcal P$-算畴之间的态射是 $\mathcal P$ 上方保持惰性态射的函子，所得范畴记为 $\mathsf{Op}(\mathcal P)$。

</details>

<details class="ha-aside" id="main-22">
<summary>平面算畴与对称化</summary>

$\mathsf{Assoc}$ 上的算畴称为平面算畴。沿 $\operatorname{Cut}$ 拉回把对称算畴变成平面算畴，从而忘掉对称群作用；该函子的左伴随称为对称化。例如从只有一种颜色、每个元数恰有一个运算的平面算畴出发，对称化后 $n$ 元运算有 $n!$ 种，分别对应输入的全部排列次序。{{< cite HA "§4.1.3" >}} {{< cite BHS24 "Example 4.1.20" >}}

对一般模式态射 $f\colon\mathcal P\to\mathcal Q$，沿 $f$ 拉回存在左伴随与拉回成为等价分别由两条结论控制。若 $f$ 使每个 $I_P\to I_{f(P)}$ 都是共首函子（coinitial），就称 $f$ 为强 Segal 态射；对 Barkan、Haugseng 与 Steinebrunner 引入的纤维模式（fibrous pattern），沿强 Segal 态射拉回存在左伴随。当底模式满足其 sound 条件时，纤维模式与上述弱 Segal 纤维化一致，$\mathsf{Assoc}$ 与 $\mathsf{Comm}$ 均满足该条件。{{< cite BHS24 "Example 3.3.18, Proposition 4.1.7, Corollary 4.2.3" >}}

要使拉回成为等价，其比较定理另要求 $\mathcal Q$ 是 soundly extendable，$f$ 在基本对象子范畴上诱导等价，且对每个 $P$，在以 $P$ 和 $f(P)$ 为靶的活性态射切片范畴之间，$f$ 诱导的函子在最大子群胚上也是等价。$\operatorname{Cut}\colon\mathsf{Assoc}\to\mathsf{Comm}$ 因靶侧多出对称群而不满足后一条件；换成终平面算畴对称化得到的结合对称算畴 $\mathsf{Ass}^\otimes$，则 $\mathsf{Assoc}\to\mathsf{Ass}^\otimes$ 满足全部假设，给出平面算畴与 $\mathsf{Ass}^\otimes$ 上对称算畴的等价。{{< cite BHS24 "Theorem 5.1.1, Example 5.1.8" >}}

</details>

<details class="ha-aside" id="main-21">
<summary>广义算畴与零次纤维</summary>

<span id="rmk-generalized-operad-pattern"></span>把 $\langle0\rangle$ 也列为基本对象，得到模式 $\mathsf{Fin}_*^\natural$。此时 $I_{\langle n\rangle}$ 中除了 $n$ 个基本投影外，还有到 $\langle0\rangle$ 的映射，且每个投影都有一条箭头指向它，因此两个输入的纤维变为纤维积
\[
    \mathcal O_2\simeq
        \mathcal O_1\times_{\mathcal O_0}\mathcal O_1.
\]
这给出广义算畴，同时也说明代数模式未必是 Cartesian 模式：此处 $I_{\langle1\rangle}$ 中已有一条非可逆箭头 $\langle1\rangle\to\langle0\rangle$，因而不再离散。{{< cite CH21 "9.8(i)" >}}

当 $\mathcal O_0\simeq\ast$ 时即回到通常的对称算畴。包含函子 $\mathsf{Op}\hookrightarrow\mathsf{Op}^{\mathrm{gen}}$ 是全忠实右伴随，其左伴随来自算畴模型结构的局部化；两边的可表现性则由组合单纯模型结构保证。{{< cite HA "Proposition 2.1.4.6, Remark 2.3.2.4, Proposition 2.3.2.5, Corollary 2.3.2.6" >}} {{< cite HTT "Proposition A.3.7.6" >}}

</details>

## 幺半范畴、代数与模 {#-monoidal-category-and--algebra}

前文借助 $A\otimes_k M$ 将矩阵作用改写为线性映射；更一般地对任意靶向量空间 $Z$，每条双线性映射 $A\times M\to Z$ 都唯一对应一条线性映射 $A\otimes_k M\to Z$。把这一泛性质搬到算畴 $p\colon\mathcal O^\otimes\to\mathsf{Fin}_*$ 中，对应的正是 **$p$-推出态射**（$p$-cocartesian morphism：沿底态射将对象往前推的泛提升，有别于推出方块）。对任意底态射 $u$，落在其上方的态射 $e\colon a\to t$ 称为 $p$-推出态射，是指每条落在复合 $v\circ u$ 上方的态射 $a\to z$ 都在可缩选择意义下唯一地先经过 $e$、再接一条落在 $v$ 上方的态射 $t\to z$。取 $u=\nabla$、$v=\mathrm{id}$，设 $(x,y)\to t$ 是落在 $\nabla$ 上方的 $p$-推出态射，便立即给出关于 $z$ 自然的等价
\[
    \operatorname{Map}_{\mathcal O_1}(t,z)
        \simeq \mathcal O(x,y;z).
\]
这在字面上就是张量积的泛性质，从而可取 $x\otimes y=t$。算畴只要求底范畴中的惰性态射存在 $p$-推出提升以取出各个输入；若底范畴的每条态射从任意起点出发都存在 $p$-推出提升，就称 $p$ 为**推出纤维化**（cocartesian fibration），此时沿活性态射也能把输入张量起来。

{{< definition id="main-26" title="幺半范畴" >}}
设 $\mathcal P$ 是 Cartesian 模式。一个 **$\mathcal P$-幺半范畴**是一个推出纤维化 $p\colon\mathcal V^\otimes\to\mathcal P$，其拉直（straightening，即经 Grothendieck 构造对应的函子 $\mathcal P\to\mathsf{Cat}_\infty$）满足 Segal 条件——即 $p$ 既是推出纤维化又是 $\mathcal P$-算畴。{{< cite CH22 "§4" >}}
{{< /definition >}}

<span id="main-28"></span>取 $\mathcal P=\mathsf{Assoc}$ 即得通常的幺半范畴：底层范畴 $\mathcal V$ 是 $[1]$ 上的纤维，在 $\mathsf{Assoc}=\mathbb{\Delta}^{\mathrm{op}}$ 中沿活性态射 $[2]\to[1]$ 作 $p$-推出提升给出张量积，沿 $[0]\to[1]$ 给出空串的张量积即单位对象 $\mathbf 1$。<span id="main-29"></span>换成 $\mathsf{Comm}$ 则允许置换输入，给出{{< wiki "symmetric-monoidal-category" "对称幺半范畴" >}}。

这里的“对称”比允许交换两个输入多了一条要求。交换两个因子的同构 $c_{X,Y}\colon X\otimes Y\to Y\otimes X$ 若与张量积相容，就给出编织。连续交换两次，因子的顺序回来了，向量也一定回到原值吗？

{{< breakable-proof "braid" >}}

### 乘法与作用 {#algebras-and-actions}

有了张量积 $A\otimes A$ 之后，要得到乘法还需在 $\mathcal V$ 中指定一条箭头 $A\otimes A\to A$，那么单位元和全部高阶结合律又从哪里来？

{{< definition id="def-o-alg" title="模式上的代数" >}}
设 $p\colon\mathcal V^\otimes\to\mathcal P$ 是 $\mathcal P$-幺半范畴（或更一般地是 $\mathcal P$-算畴）。一个 **$\mathcal P$-代数**是 $p$ 的一个截面 $s\colon\mathcal P\to\mathcal V^\otimes$，要求 $s$ 将 $\mathcal P$ 中的惰性态射映为 $p$-推出态射。
{{< /definition >}}

对 $\mathcal P=\mathsf{Assoc}$，选定 $A=s([1])$ 后，保持惰性态射就将每个 $s([n])$ 钉死为 $n$ 份 $A$；把 $s$ 在活性态射 $[2]\to[1]$ 与 $[0]\to[1]$ 上的像分别经由 $p$-推出态射 $(A,A)\to A\otimes A$ 与 $\ast\to\mathbf 1$ 唯一分解到纤维 $\mathcal V$ 中，便一次性取出
\[
    \mu\colon A\otimes A\to A,
    \qquad \eta\colon\mathbf 1\to A.
\]
由于截面 $s$ 本身是 $\infty$-函子，开篇选顶点的计算直接复用：分两步合并三个输入给出相干结合律，重复顶点再合并则给出单位律。

<details class="ha-aside" id="def-o-monoidal-functor">
<summary>松幺半函子与相对代数</summary>

设 $p\colon\mathcal V^\otimes\to\mathcal P$ 与 $q\colon\mathcal W^\otimes\to\mathcal P$ 是两个 $\mathcal P$-幺半范畴。$\mathcal P$ 上方的函子 $F\colon\mathcal V^\otimes\to\mathcal W^\otimes$（满足 $qF\simeq p$）若保持惰性态射，就称为**松 $\mathcal P$-幺半函子**（lax $\mathcal P$-monoidal functor）；若它将全部 $p$-推出态射映为 $q$-推出态射，就称为 **$\mathcal P$-幺半函子**（$\mathcal P$-monoidal functor）。例如松幺半函子带有比较映射
\[
    F(x)\otimes F(y)\to F(x\otimes y),
    \qquad \mathbf 1\to F(\mathbf 1),
\]
而对幺半函子这些比较映射都是等价。

更一般地给定 $\mathsf{Comm}$ 上方的模式态射 $f\colon\mathcal P\to\mathcal Q$ 与一个 $\mathcal Q$-算畴 $p\colon\mathcal V^\otimes\to\mathcal Q$。将截面条件放宽为 $\mathcal Q$ 上方的提升 $ps\simeq f$，仍要求 $s$ 把惰性态射映为 $p$-推出态射；这些提升在 $\mathsf{Fun}_{/\mathcal Q}(\mathcal P,\mathcal V^\otimes)$ 中张成的全子范畴记为 $\mathsf{Alg}_{\mathcal P/\mathcal Q}(\mathcal V^\otimes)$，取 $f=\mathrm{id}$ 即回到截面。{{< cite CH22 "§4, Remark 4.16" >}}

<span id="main-34"></span>当 $\mathcal Q=\mathsf{Comm}$ 时略去分母。取 $\mathcal P=\mathsf{Triv}$ 只是选出一个对象；<span id="main-35"></span>取 $\mathsf{Comm}$ 与 $\mathsf{Assoc}$ 分别得到交换代数 $\mathsf{CAlg}$ 与结合代数 $\mathsf{Alg}$，取 $\mathsf{CM},\mathsf{LM},\mathsf{BM}$ 则分别得到 $\mathsf{Mod},\mathsf{LMod},\mathsf{BMod}$，其中代数随模一同变化。

</details>

<span id="def-left-modules"></span>同样沿模式态射 $\mathsf{LM}\to\mathsf{Assoc}$ 拉回幺半结构，便将末项视作额外输入。因为两个独立的基本对象 $U_1,V_0$ 均映到 $[1]$ 而 $V_1$ 映到 $[2]$，拉回后保持惰性态射的截面可在 $U_1,V_0$ 上自由选出两个对象 $A$ 与 $M$；全体 $U_n$ 之间的活性态射赋予 $A$ 代数结构，盖在 $[2]\to[1]$ 上方的活性态射 $V_1\to V_0$ 则借同一张量积给出左作用 $A\otimes M\to M$。记这种代数随模一同变化的范畴为 $\mathsf{LMod}(\mathcal V)$，$\mathcal V$ 中的结合代数范畴为 $\mathsf{Alg}(\mathcal V)$；要固定代数 $A$，只需对忘掉 $M$ 的遗忘函子在 $A$ 处取纤维，便得到左 $A$-模范畴
\[
    \mathsf{LMod}_A(\mathcal V)
    \simeq\mathsf{LMod}(\mathcal V)
        \times_{\mathsf{Alg}(\mathcal V)}\{A\}.
\]

<span id="rmk-modules-over-algebra"></span>当张量积取为范畴有限乘积时，这些代数与模正好还原前文对应的 Segal 对象；换成向量空间的张量积，同一模式给出的就是 $k$-代数及其左模。{{< cite CH22 "Proposition 5.1" >}}

<details class="ha-aside" id="main-24">
<summary>代数与模分属不同范畴的情形</summary>

设 $p\colon\mathcal O^\otimes\to\mathsf{LM}$ 是一个 $\mathsf{LM}$-算畴。将 $p$ 限制到由全体 $U_n$ 构成的那份 $\mathsf{Assoc}$ 上，得到平面算畴（即 $\mathsf{Assoc}$ 上的算畴）$\mathcal C^\otimes$（它保留了各 $U_n$ 上的纤维及其间的多元运算，不仅限于底层范畴 $\mathcal O_{U_1}$）；令 $\mathcal M$ 为 $V_0$ 上的纤维。这组数据称为 $\mathcal M$ 在 $\mathcal C^\otimes$ 上的**弱充实**（weak enrichment）。

<span id="main-30"></span>若 $p$ 是推出纤维化，便得到幺半范畴 $\mathcal C$ 及其在 $\mathcal M$ 上的左作用 $\mathcal C\times\mathcal M\to\mathcal M$；此时称 $\mathcal M$ 是**左 $\mathcal C$-张量的**（left tensored over $\mathcal C$），亦称**左 $\mathcal C$-线性的**。

即使仅有弱充实，仍可取保持惰性态射的截面：将其限制到 $U_n$ 上给出 $\mathcal C^\otimes$ 中的代数，固定该代数 $A$ 后同样取纤维即得 $\mathsf{LMod}_A(\mathcal M)$。交换代数上的模与右模均可依此固定代数，双模则同时固定两侧的代数。{{< cite HA "§4.2.1–4.2.2" >}}

</details>

<details class="ha-aside" id="rmk-right-modules">
<summary>预复合给出的右作用与右模</summary>

<span id="ex-c-linear"></span>在自函子范畴 $\mathsf{End}(\mathcal C)$ 中约定 $S\otimes T=S\circ T$。它通过求值左作用在 $\mathcal C$ 上，因为 $(S\circ T)(x)=S(T(x))$。

<span id="ex-fun"></span>再取函子 $G\colon\mathcal C\to\mathcal D$。若将预复合写作 $G\cdot T=G\circ T$，便有
\[
    (G\cdot S)\cdot T
    =(G\circ S)\circ T
    =G\cdot(S\otimes T),
\]
因此预复合在 $\mathsf{Fun}(\mathcal C,\mathcal D)$ 上给出右作用。要将其改写为左作用，必须反转张量积的次序；这也正是用左模模式定义右模 $\mathsf{RMod}$ 时反转次序的缘由。

</details>

回到开篇的具体计算：向量 $m$ 恰好是矩阵 $c$ 的第一列，$bm$ 恰好是 $bc$ 的第一列，在
\[
    (ab)c=a(bc)=\begin{pmatrix}4&1\\3&1\end{pmatrix}
\]
两端同取第一列，读出的正是 $(ab)m=a(bm)$。对任意方阵，将 $c$ 的第 $j$ 列记为 $m$，两端同取第 $j$ 列便由矩阵结合律读出作用结合律；反之任意列向量都可填入各列，将各列等式并排拼回，也就复原了方阵乘法的结合律。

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
