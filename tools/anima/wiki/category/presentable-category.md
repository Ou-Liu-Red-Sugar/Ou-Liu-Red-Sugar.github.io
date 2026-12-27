+++
order = 47
catalog_order = 130
related = ["accessible-category", "accessible-functor", "filtered-colimit", "colimit", "presheaf", "sheafification", "infinity-topos", "adjoint-functor-theorem"]
glossary = ["I:presentable category", "II:presentable category"]
keywords = ["Lurie 张量积", "Lurie tensor product", "可表现 n-范畴", "presentable n-category", "Pr^L"]
passages = [
  { url = "/notes/from-trace-to-thh/#cospans-and-commutative-thh", order = 73 },
]

[[references]]
author = "Jacob Lurie"
title = "Kerodon"
url = "https://kerodon.net/tag/06Q4"
lang = "en"
locators = [{locator = "Theorem 9.5.2.1 and Propositions 9.5.2.2–9.5.2.3"}]

[[references]]
author = "Jacob Lurie"
title = "Kerodon, Presentable ∞-Categories"
url = "https://kerodon.net/tag/06NE"
lang = "en"
locators = [{locator = "Theorem 9.5.1.1"}]

[[references]]
author = "Jacob Lurie"
title = "Kerodon, Stability Properties of Accessible ∞-Categories"
url = "https://kerodon.net/tag/06LD"
lang = "en"
locators = [{locator = "Proposition 9.4.9.1"}]

[[references]]
author = "Hoang Kim Nguyen, George Raptis and Christoph Schrade"
title = "Adjoint functor theorems for ∞-categories"
url = "https://arxiv.org/pdf/1803.01664"
lang = "en"
locators = [{locator = "Theorem 3.2.5, proof of Theorem 4.1.1 and Corollary 4.1.5"}]

[[references]]
author = "Animarium"
title = "Gestalten, Talk 1. Presentable categories"
url = "https://animarium.org/gestalten/chapter/presentable-categories/index.html"
lang = "en"
locators = [{locator = "Remarks 1.1–1.2, Proposition 1.18, Example 1.20, Propositions 1.21–1.22, Definition 1.23, Convention 1.26 and Definition 1.27"}]

[[references]]
author = "Bastiaan Cnossen"
title = "Lectures on Topos Theory"
url = "https://animarium.org/topos-theory/chapter/topoi-logoi/index.html"
lang = "en"
locators = [{locator = "§§4.1–4.2"}]

[[references]]
author = "Bastiaan Cnossen"
title = "Lectures on Topos Theory, Appendix A"
url = "https://animarium.org/topos-theory/chapter/factorization-systems-and-saturated-classes/index.html"
lang = "en"
locators = [{locator = "Definitions A.8 and A.12, Propositions A.14–A.15"}]
+++

# 可表现范畴

可表现范畴是模的范畴化。先看怎样用生成元和关系给出一个模。

设 $R$ 是环，$I$ 是集合。以 $I$ 为基的自由模记作 $R^{(I)}$。要给出从 $R^{(I)}$ 到一个 $R$-模 $N$ 的线性映射，只须指定每个基向量的像。

若再给这些生成元加上一族关系 $S\subseteq R^{(I)}$，就得到商模

$$
M=R^{(I)}/\langle S\rangle.
$$

刚才的线性映射经由 $M$ 分解，当且仅当它把 $S$ 中的每个元素都送到零。由线性性，这等价于整个关系子模 $\langle S\rangle$ 都落在它的核里。

现在把集合 $I$ 换成小范畴 $\mathcal C$。以 $\mathcal C$ 为基的“自由模”是生象值[[presheaf|预层]]范畴

$$
\mathcal P(\mathcal C)=\operatorname{Fun}(\mathcal C^{\mathrm{op}},\mathsf{An}).
$$

每个 $c\in\mathcal C$ 都给出一个生成元，即可表预层 $j(c)=\operatorname{Map}_{\mathcal C}(-,c)$。这次，基 $\mathcal C$ 中还有态射。要在范畴 $\mathcal D$ 中指定生成元的像，就得一并给出这些态射的像及其相容性，也就是给出函子 $F\colon\mathcal C\to\mathcal D$。

自由模中的元素由基向量作线性组合得到。在预层范畴中，起同样作用的是小余极限。每个预层都是可表预层的小余极限。若 $\mathcal D$ 有所有小余极限，沿 Yoneda 嵌入 $j$ 作左 Kan 延拓，就得到保小余极限的函子 $\bar F$。

![给定 C 到 D 的函子 F，沿 j 延拓为从预层范畴到 D 的保小余极限函子](#fig-free)
*虚线函子把可表预层的余极限送到相应的 $F(c)$ 的余极限。*

正如基向量的像确定了线性映射，$F$ 也确定了这个延拓。具体地，沿 $j$ 限制给出等价

$$
\operatorname{Fun}^{\mathrm L}(\mathcal P(\mathcal C),\mathcal D)
\xrightarrow{\sim}\operatorname{Fun}(\mathcal C,\mathcal D).
$$

上标 $\mathrm L$ 表示保持小余极限。

**生成元之间的关系.** 怎样给这些生成元加上关系？例如，设 $\mathcal C$ 由两条箭头 $a\xrightarrow{u} c\xleftarrow{v} b$ 自由生成。我们希望 $F(u)$ 和 $F(v)$ 把 $F(c)$ 表成 $F(a)$ 与 $F(b)$ 的余积。为此，先在预层范畴中取 $j(u)$ 和 $j(v)$ 诱导的态射 $w$。

![由 a 和 b 到 c 的箭头分别诱导可表预层的态射，配成从余积到 j(c) 的态射 w](#fig-sum)
*由于 $\bar F$ 保持余积，$\bar F(w)$ 就是由 $F(a)\to F(c)\leftarrow F(b)$ 诱导的态射。*

$$
\bar F(w)\colon F(a)\sqcup F(b)\longrightarrow F(c).
$$

所以 $F(c)$ 连同 $F(u)$ 和 $F(v)$ 给出这个余积，当且仅当 $\bar F(w)$ 是等价。

一般地，在 $\mathcal P(\mathcal C)$ 中指定一小族态射 $W$ 作为关系。相应的商由可达局部化函子 $L$ 给出。

![延拓经由局部化函子 L 分解，虚线标出定义在商上的函子 G](#fig-rel)
*图中的分解存在，当且仅当 $\bar F$ 把 $W$ 中的每条态射都送到等价。此时保小余极限的分解构成可缩生象。*

## 定义

若范畴 $\mathcal A$ 等价于某个小范畴 $\mathcal C$ 上的生象值预层范畴 $\mathcal P(\mathcal C)$ 的可达局部化，就称 $\mathcal A$ 为**可表现范畴**。也就是说，有伴随

$$
L\colon\mathcal P(\mathcal C)\rightleftarrows\mathcal A\colon i,\qquad L\dashv i,
$$

其中 $i$ 全忠实，且对某个小的无穷正则基数 $\kappa$，复合函子 $iL$ 保持小的 $\kappa$-[[filtered-colimit|滤过余极限]]。

## 等价刻画

**生成元和关系.** 给定一小族预层间的态射 $W$，哪些预层属于右伴随 $i$ 的本质像？设 $P$ 是预层。若对每个 $(A\to B)\in W$，预复合都诱导等价

$$
\operatorname{Map}(B,P)\xrightarrow{\sim}\operatorname{Map}(A,P),
$$

就称 $P$ 对 $W$ **局部**。这些局部预层组成的满子范畴就是 $\mathcal P(\mathcal C)$ 沿 $W$ 的可达局部化。反过来，对定义中的每个可达局部化，总能选出一小族 $W$，使 $i$ 的本质像恰好由这些局部预层组成。

**关系的大小.** 给定 $R$-线性满射 $q\colon R^{(I)}\to M$，可以把整个 $\ker(q)$ 取作关系集。只要 $R$ 和 $I$ 都是小集，$R^{(I)}$ 的底集就是小集，核当然也是。这里的“小”允许有无穷多条关系。

换成预层范畴，即使取 $\mathcal C=*$，$\mathcal P(*)$ 也已经包含了所有小生象。若把 $L$ 逆掉的态射全部列出来，光是这些生象的恒等态射就构成一个真类。

不过，给出商模只需要一组生成关系 $S$，由它们就能得到整个核 $\langle S\rangle$。预层范畴里的 $W$ 对应于 $S$，而 $L$ 逆掉的全部态射才对应于整个核。对于反射局部化 $L\dashv i$，能把 $W$ 取成小集的充要条件正是 $iL$ 可达。

**局部化与余极限.** 只把 $W$ 中的态射逆掉够不够？一般的[[category-localization|范畴局部化]]对所有逆掉 $W$ 的函子都有泛性质。可是从自由模到商模，我们利用了线性映射保持线性组合。在预层范畴里，相应的要求就是函子保持小余极限。

例如，在 $\mathsf{An}=\mathcal P(*)$ 中只指定一条态射 $w\colon S^1\to *$。设函子 $F$ 逆掉 $w$，又保持下面的推出。

![圆周沿两条到单点的映射作推出得到二维球面](#fig-sus)
*$a,b$ 分别选出球面的两极。使方块交换的同伦把赤道上每个点送到经过该点、从一极到另一极的经线。*

等价沿任意态射作推出仍是等价，所以 $F(a)$ 和 $F(b)$ 也都是等价。若只要求逆掉 $w$，就推不出这个结论。函子 $H_2(-;\mathbb Z)$ 把 $w$ 送到同构，却能区分 $S^2$ 和单点。

$$
H_2(S^1;\mathbb Z)=H_2(*;\mathbb Z)=0,\qquad H_2(S^2;\mathbb Z)\cong\mathbb Z.
$$

除了 $W$ 中的态射，定义中的 $L$ 还一定会逆掉哪些态射？记 $L$ 逆掉的全部态射组成的类为 $V$。

1. $V$ 包含所有等价，因为函子保持等价。

2. $V$ 在箭头范畴中对小余极限封闭。事实上，$L$ 是左伴随，因而保持小余极限，而等价的余极限仍是等价。

3. 设 $f,g$ 可复合。由于 $L(gf)\simeq L(g)\circ L(f)$，若 $f,g,gf$ 中有两条属于 $V$，则第三条也属于 $V$。这就是**3 选 2 性质**。

满足这三条的态射类称为**强饱和类**。记包含 $W$ 的最小强饱和类为 $\overline W$。上面的论证给出了 $\overline W\subseteq V$。

要证反向包含，先固定预层 $P$。由于 $\operatorname{Map}(-,P)$ 把余极限变为极限，它逆掉的态射也组成强饱和类。因此 $P$ 一旦对 $W$ 局部，就对 $\overline W$ 局部。两者有相同的局部对象，因而确定同一个反射局部化 $L$。由局部化定理，沿这个由小集生成的强饱和类作局部化，逆掉的恰好是其中的态射，也就是
$$
V=\overline W.
$$

于是，若考虑任意函子，$L$ 就是沿 $\overline W$ 的范畴局部化。若只考虑保小余极限的函子，只须检验它们是否逆掉 $W$，因为它们逆掉的态射同样构成强饱和类。

**从范畴本身找生成元.** 上面从生成元和关系构造了可表现范畴。反过来，怎样从一个范畴本身找出一组生成元？

局部小范畴 $\mathcal C$ 可表现，当且仅当它是[[accessible-category|可达范畴]]且有所有小余极限。这里的两个条件各有用处。

由可达性，可以选取小的无穷正则基数 $\kappa$，使 $\mathcal C$ 有所有小的 $\kappa$-滤过余极限，并由一小族 $\kappa$-紧对象经这样的余极限生成。记这些生成元组成的满子范畴为 $\mathcal C_0$。

对每个 $X\in\mathcal C$，把可表预层 $\operatorname{Map}_{\mathcal C}(-,X)$ 限制到 $\mathcal C_0$ 上。这样得到的函子

$$
y\colon\mathcal C\to\mathcal P(\mathcal C_0),\qquad
y(X)(K)=\operatorname{Map}_{\mathcal C}(K,X)
$$

保持小的 $\kappa$-滤过余极限，因为每个 $K\in\mathcal C_0$ 都是 $\kappa$-紧的。又因为每个 $X$ 都能写成这些生成元的 $\kappa$-滤过余极限，从 $X$ 出发的态射可由从各个生成元出发的相容态射恢复。这就给出了 $y$ 的全忠实性，具体计算见补充。

要给 $y$ 找左伴随，就用到了第二个条件。由于 $\mathcal C$ 有所有小余极限，可以把包含函子 $\iota\colon\mathcal C_0\hookrightarrow\mathcal C$ 自由延拓到 $\mathcal P=\mathcal P(\mathcal C_0)$ 上。

![从 C₀ 分别沿 Yoneda 嵌入 j 和包含函子 ι 进入预层范畴和 C，L 与 y 伴随](#fig-1)
*左 Kan 延拓 $L$ 把可表预层 $j(K)$ 送到 $K$。由 Yoneda 引理，$L$ 的右伴随正是 $y$。*

于是 $\mathcal C$ 是 $\mathcal P$ 的反射局部化。由于 $L$ 保持小余极限，$yL$ 也保持小的 $\kappa$-滤过余极限，所以这个局部化可达。

**小极限和小余极限.** 若 $\mathcal C$ 可达，它有所有小极限当且仅当它有所有小余极限。有了小余极限，上面的判据就给出 $\mathcal C$ 的预层表现。局部预层对小极限封闭，因此 $\mathcal C$ 也有所有小极限。

反过来，设 $\mathcal C$ 有所有小极限。对任意小范畴 $I$，考虑对角函子
$$
\Delta_I\colon\mathcal C\longrightarrow\operatorname{Fun}(I,\mathcal C).
$$
图表范畴也可达，极限和小的 $\kappa$-滤过余极限都逐点计算。因此 $\Delta_I$ 可达且保持小极限。要用[[adjoint-functor-theorem|一般伴随函子定理]]，还需为每个图表 $D\colon I\to\mathcal C$ 找到一小族余锥，使任意余锥都能经其中一个分解。

取足够大的正则基数 $\lambda$，使 $D$ 在图表范畴中是 $\lambda$-紧的，且 $\mathcal C$ 是 $\lambda$-可达的。固定一小族 $\lambda$-紧生成元。给定任意余锥 $\alpha\colon D\to\Delta_I X$，把 $X$ 写成这族生成元中对象的 $\lambda$-滤过余极限。由于 $\Delta_I$ 保持这种余极限，$D$ 的紧性就给出图中的分解。

![从图表 D 到常图表 ΔX 的余锥，经由取值于生成元 K 的常图表分解](#fig-solution)
*这里 $u\colon K\to X$ 是余极限的一个结构态射。让 $K$ 遍历选定的生成元，从 $D\to\Delta_I K$ 的每个同伦类中各取一个代表，就得到了所需的一小族余锥。*

由一般伴随函子定理，$\Delta_I$ 有左伴随 $Q$。对任意图表 $D\colon I\to\mathcal C$ 和 $X\in\mathcal C$，伴随性给出
$$
\operatorname{Map}_{\mathcal C}(Q(D),X)
\simeq\operatorname{Map}_{\operatorname{Fun}(I,\mathcal C)}(D,\Delta_I X).
$$
右边是以 $X$ 为顶点的余锥所成的生象，因此 $Q(D)\simeq\operatorname{colim}_I D$。

## 例子

**把一个生成元写成余积.** 沿用引言中的 $w\colon j(a)\sqcup j(b)\to j(c)$，取 $W=\{w\}$。设 $\mathcal D$ 有所有小余极限。要给出从商范畴到 $\mathcal D$ 的保小余极限函子，可以任取 $F(a),F(b)\in\mathcal D$。选定这两个对象后，把 $F(c)$ 取作它们的余积，以两条典范态射为结构映射。所有这样的选择构成可缩生象。

从局部预层来看，同一条关系有另一种写法。由 Yoneda 引理，沿 $w$ 预复合给出的映射可以逐项算出。

![从 j(c) 与余积映入 P 的映射生象，在 Yoneda 等价下对应 P(c) 及 P(a) 与 P(b) 的积](#fig-one)
*上边沿 $w$ 预复合。下边的两个分量是预层沿 $u$ 和 $v$ 的限制映射。*

所以 $P$ 局部当且仅当下边的映射是等价。任给 $P(a),P(b)$，取它们的积为 $P(c)$，以两个投影为限制映射，就得到了相应的局部预层。这个构造与对 $a,b$ 求值互逆，因而局部化所得的范畴等价于 $\mathsf{An}\times\mathsf{An}$。

**线性满射与商.** 若把保小余极限的函子看作线性映射，那么局部化函子 $L$ 就类似于线性满射。它是左伴随，所以保持小余极限。又因为 $i$ 全忠实，余单位 $Li(X)\to X$ 是等价，每个 $X\in\mathcal A$ 都能这样写成 $L$ 的像。

保小余极限且本质满的函子是否都是这样的商？考虑取余积的函子及其右伴随。

$$
\begin{gathered}
\sqcup\colon\mathsf{An}\times\mathsf{An}\rightleftarrows\mathsf{An}\colon\Delta,\\
(X,Y)\longmapsto X\sqcup Y,\qquad\Delta(Z)=(Z,Z).
\end{gathered}
$$

由于 $X\sqcup\varnothing\simeq X$，这个左伴随本质满。但在单点处，余单位是折叠映射 $*\sqcup *\to *$，它不是等价。因此 $\Delta$ 不全忠实，取余积的函子也就不是反射局部化。

对局部化函子 $L$，还能从给定的关系认出哪些函子经由它分解。具体地，对有所有小余极限的 $\mathcal D$，沿 $L$ 预复合给出全忠实函子
$$
L^*\colon\operatorname{Fun}^{\mathrm L}(\mathcal A,\mathcal D)
\hookrightarrow\operatorname{Fun}^{\mathrm L}(\mathcal P(\mathcal C),\mathcal D).
$$
它的本质像恰好由逆掉 $W$ 的保小余极限函子组成。

**集合与模.** 有时直接找出紧对象比写出关系方便。例如，集合范畴 $\mathsf{Set}$ 有所有小余极限，有限集是紧的。给定有限集 $K$ 和滤过图表 $(Y_i)$，从 $K$ 到 $\operatorname{colim}_iY_i$ 的映射只取有限多个值。为每个值选一个代表，滤过性让我们把它们都送到同一项。若两个映射在余极限中相等，逐点的等式也能在某一项同时成立。因此

$$
\operatorname{colim}_i\operatorname{Hom}(K,Y_i)
\xrightarrow{\sim}\operatorname{Hom}(K,\operatorname{colim}_iY_i).
$$

每个集合又是有限子集的滤过并，故 $\mathsf{Set}$ 可表现。对环 $R$，在 $R$-模范畴中起同样作用的是有限表现模，在导出范畴 $\mathsf D(R)$ 中则是完美复形。

**两个反例.** 限制集合间允许的映射，或把所有映射的方向反过来，恰好能把判据中的两个条件分开。集合和单射组成的范畴 $\mathsf{Inj}$ 可达，却没有两个单点集的余积。反范畴 $\mathsf{Set}^{\mathrm{op}}$ 有所有小余极限，却不可达。

## 性质

**Lurie 张量积.** 可表现范畴与保小余极限的函子组成范畴 $\mathsf{Pr}^{\mathrm L}$。若把这样的函子看作线性映射，那么双线性映射就对应于对每个变量分别保持小余极限的函子。

给定可表现范畴 $\mathcal A,\mathcal B$，有一个泛的双线性函子 $\mathcal A\times\mathcal B\to\mathcal A\otimes\mathcal B$。所得的可表现范畴 $\mathcal A\otimes\mathcal B$ 称为二者的 **Lurie 张量积**。具体地，对任意可表现范畴 $\mathcal E$，沿这个函子预复合给出等价

$$
\begin{aligned}
&\operatorname{Fun}^{\mathrm L}(\mathcal A\otimes\mathcal B,\mathcal E)\\
&\qquad\xrightarrow{\sim}\operatorname{Fun}^{\mathrm L,\mathrm L}(\mathcal A\times\mathcal B,\mathcal E).
\end{aligned}
$$

例如，给定小范畴 $\mathcal C,\mathcal D$，要从 $\mathcal P(\mathcal C)\times\mathcal P(\mathcal D)$ 出发给出一个双线性函子，只须给出它在每对生成元上的取值和相应的函子性。先后对两个变量作自由延拓，就得到

$$
\begin{aligned}
&\operatorname{Fun}^{\mathrm L,\mathrm L}
   (\mathcal P(\mathcal C)\times\mathcal P(\mathcal D),\mathcal E)\\
&\qquad\simeq\operatorname{Fun}(\mathcal C\times\mathcal D,\mathcal E)\\
&\qquad\simeq\operatorname{Fun}^{\mathrm L}(\mathcal P(\mathcal C\times\mathcal D),\mathcal E).
\end{aligned}
$$

因此，和自由模的情形一样，张量积仍是自由的，它的基由两边的基配对而成。

$$
\mathcal P(\mathcal C)\otimes\mathcal P(\mathcal D)
\simeq \mathcal P(\mathcal C\times\mathcal D).
$$

如果两边还各有关系，只须在这个预层范畴中再作一次局部化。对第一边的每条关系 $w$ 和第二边的每个生成元 $j(d)$，要求 $w\otimes\operatorname{id}_{j(d)}$ 可逆。对第二边的关系也作同样的要求。因为双线性函子分别保持余极限，检验另一边的生成元就够了。

取 $\mathcal C=*$。从 $\mathsf{An}\times\mathcal B$ 出发的双线性函子由它在 $\{*\}\times\mathcal B$ 上的限制确定，因为 $\mathsf{An}\simeq\mathcal P(*)$ 由单点自由生成。反过来，任何从 $\mathcal B$ 出发的保小余极限函子都能沿第一个变量作这样的延拓。因此
$$
\mathsf{An}\otimes\mathcal B\simeq\mathcal B.
$$

以 $\mathsf{An}$ 为单位，Lurie 张量积使 $\mathsf{Pr}^{\mathrm L}$ 成为闭对称幺半范畴，内部映射对象是 $\operatorname{Fun}^{\mathrm L}(\mathcal A,\mathcal B)$。

**从模到环.** 若把可表现范畴看作模，怎样给它一个乘法？例如，在[[infinity-topos|意象]] $\mathcal X$ 中，固定 $U$ 后，$U\times-$ 有右伴随 $(-)^U$。所以积对每个变量分别保持小余极限。由 Lurie 张量积的泛性质，取积就给出下图中的乘法。

![从意象的范畴积到自身的取积函子经由 Lurie 张量积分解](#fig-mult)
*上边是泛双线性函子。虚线乘法把 $U\otimes V$ 送到 $U\times V$。*

积的结合律、交换律和单位律及其高阶相容性使 $\mathcal X$ 成为 $\mathsf{Pr}^{\mathrm L}$ 中的交换代数对象。单位函子 $\mathsf{An}\to\mathcal X$ 把单点送到终对象。从这个角度看，意象就类似于交换环。

**模范畴.** 给定交换代数 $\mathcal R\in\operatorname{CAlg}(\mathsf{Pr}^{\mathrm L})$，就可以进一步考虑 $\mathcal R$ 上的模。这样的模是可表现范畴 $\mathcal M$ 连同作用

$$
\mathcal R\otimes\mathcal M\longrightarrow\mathcal M
$$

和相容的结合律与单位律。这些模与保小余极限的 $\mathcal R$-线性函子组成范畴 $\operatorname{Mod}_{\mathcal R}(\mathsf{Pr}^{\mathrm L})$。

例如，给定意象 $\mathcal X$ 的对象 $T$，俯范畴 $\mathcal X_{/T}$ 就是一个 $\mathcal X$-模。对 $U\in\mathcal X$ 和 $p\colon V\to T$，作用为

$$
U\cdot p=\bigl(U\times V\xrightarrow{\operatorname{pr}_2}V\xrightarrow{p}T\bigr).
$$

因为俯范畴中的余极限可在 $\mathcal X$ 中计算，取积又分别保持余极限，所以这个作用是双线性的。

**极限与余极限.** 局部预层的小极限可以逐点计算，因为映入极限的映射生象是各个映射生象的极限，局部性所要求的等价在取极限后仍成立。求小余极限时，先逐点求预层的余极限，再施行局部化函子 $L$。

**伴随函子定理.** 设 $\mathcal C,\mathcal D$ 可表现。函子 $F\colon\mathcal C\to\mathcal D$ 有右伴随，当且仅当它保持所有小余极限。它有左伴随，当且仅当它保持所有小极限且是[[accessible-functor|可达函子]]，即还对某个无穷正则基数 $\lambda$ 保持 $\lambda$-滤过余极限。

要由保持小余极限推出右伴随存在，只知道 $\mathcal C$ 有所有小余极限还不够。所有小序数按大小组成的偏序范畴有全部小余极限，取上确界即可。到终范畴的唯一函子保持这些余极限。若它有右伴随，终范畴的唯一对象就会映到最大的序数，但每个小序数都有更大的后继序数。

**其他构造.** 若 $\mathcal C$ 可表现、$\mathcal K$ 小、$X\in\mathcal C$，则函子范畴 $\operatorname{Fun}(\mathcal K,\mathcal C)$、俯范畴 $\mathcal C_{/X}$ 以及 $\mathcal C$ 沿一小族态射的反射局部化都可表现。

## 关联

**层化.** 若景 $\mathcal S$ 本质小，系数范畴 $\mathcal V$ 可表现，则预层范畴 $\operatorname{Fun}(\mathcal S^{\mathrm{op}},\mathcal V)$ 与层范畴 $\operatorname{Sh}(\mathcal S,\mathcal V)$ 都可表现。层化是包含函子的左伴随。因此计算层的余极限时，可以先逐点求预层的余极限，再层化。

**母题局部化.** 设 $S$ 是拟紧拟分离概形。从光滑有限表现 $S$-概形上的生象值预层出发，施加 Nisnevich 下降与 $\mathbb A^1$-不变性，再作母题稳定化，就得到可表现范畴 $\mathsf{SH}(S)$。在卷二的六函子理论中，对拟紧拟分离概形间的态射 $f$，拉回 $f^*$ 保持小余极限。若 $f$ 局部有限表现，反常前推 $f_!$ 也保持小余极限。由伴随函子定理，它们分别有右伴随 $f_*$ 和 $f^!$。

## 补充

### 可达性与关系的大小

**从关系到可达性.** 给定一小族预层间的态射 $W$，取局部预层的反射 $L$，记包含函子为 $i$。因为 $W$ 是小的，可以取同一个足够大的正则基数 $\lambda$，使每个 $(A\to B)\in W$ 中的 $A,B$ 都是 $\lambda$-紧对象。

若 $(P_t)$ 是局部预层组成的小 $\lambda$-滤过图表，在预层范畴中取余极限，便有

$$
\begin{aligned}
\operatorname{Map}(B,\operatorname{colim}_t P_t)
&\simeq\operatorname{colim}_t\operatorname{Map}(B,P_t)\\
&\simeq\operatorname{colim}_t\operatorname{Map}(A,P_t)\\
&\simeq\operatorname{Map}(A,\operatorname{colim}_t P_t).
\end{aligned}
$$

中间一步用到了每个 $P_t$ 的局部性。因此这个余极限仍然局部，$i$ 保持这样的余极限。又因 $L$ 保持小余极限，$iL$ 是可达函子。

**从可达性到关系.** 反过来，设 $iL$ 可达。可以选取小的无穷正则基数 $\lambda$，使 $iL$ 保持小 $\lambda$-滤过余极限，且预层范畴由一小族 $\lambda$-紧预层经这样的余极限生成。记这族预层为 $\mathcal G$，取它们的单位态射作为关系

$$
W=\{\eta_K\colon K\longrightarrow iL(K)\mid K\in\mathcal G\}.
$$

把任意预层 $Q$ 写成这些生成元的 $\lambda$-滤过余极限。由于 $iL$ 保持这样的余极限，$\eta_Q$ 就是相应的 $\eta_K$ 的余极限。函子 $\operatorname{Map}(-,P)$ 把余极限变成极限，因此若 $P$ 对 $W$ 局部，沿每个 $\eta_Q$ 预复合都给出等价

$$
\operatorname{Map}(iLQ,P)\xrightarrow{\sim}\operatorname{Map}(Q,P).
$$

要证 $P$ 来自局部化后的范畴，只须证单位 $\eta_P\colon P\to iLP$ 是等价。取 $Q=P$，上面的等价就为 $\eta_P$ 给出了左逆。

![沿单位预复合把从 iLP 到 P 的虚线态射送到 P 的恒等态射](#fig-unit)
*把 $\operatorname{id}_P$ 沿单位延拓，得到满足 $r\eta_P\simeq\operatorname{id}_P$ 的 $r$。*

还要检验 $r$ 也是右逆。由于 $iLP$ 在 $i$ 的像中，伴随性保证沿 $\eta_P$ 预复合给出等价
$$
\operatorname{Map}(iLP,iLP)\xrightarrow{\sim}\operatorname{Map}(P,iLP).
$$
$\eta_P r$ 和 $\operatorname{id}_{iLP}$ 在右边都对应于 $\eta_P$，所以 $\eta_P r\simeq\operatorname{id}_{iLP}$。于是 $P\simeq iLP$。反之，同样的伴随性保证 $i$ 的像中的每个预层都对所有单位态射局部。

### 可表现 $n$-范畴

这里的 $n$ 记录取模的层次。我们从可表现范畴出发，每升一层，就把前一层当作系数来取模。为使这一构造可以反复进行，以下采用《格式塔》（Gestalten）第一讲的约定，固定 $\kappa=\aleph_1$，令

$$
0\mathsf{Pr}=\mathsf{An},\qquad
1\mathsf{Pr}=\mathsf{Pr}^{\mathrm L}_{\kappa}.
$$

$1\mathsf{Pr}$ 的对象是对这个 $\kappa$ 满足上述可达性和余极限判据的范畴，态射是还保持 $\kappa$-紧对象的保小余极限函子。这样选取对象和态射，$1\mathsf{Pr}$ 自身也是 $\kappa$-可表现的，且 Lurie 张量积使它成为自身中的交换代数对象。因此可以取它的模，得到

$$
2\mathsf{Pr}=\operatorname{Mod}_{1\mathsf{Pr}}(1\mathsf{Pr}).
$$

这里的可表现 $2$-范畴就是 $2\mathsf{Pr}$ 的对象。要再取一次模，需要给 $2\mathsf{Pr}$ 指定乘法。两个 $1\mathsf{Pr}$-模的相对张量积正好给出这样的乘法。每次取模后都可以这样继续下去。

计算相对张量积时，要对双边杠构造取几何实现。选取不可数的 $\kappa$，就能保证 $\kappa$-紧对象对这里用到的可数余极限封闭。于是对 $n\ge 1$ 可以递归地令

$$
(n+1)\mathsf{Pr}=\operatorname{Mod}_{n\mathsf{Pr}}(1\mathsf{Pr}).
$$

这个约定与按映射生象的截断程度定义 $n$-范畴的约定不同。

### 可达性与小余极限的两个反例

**可达但缺少余积.** 在集合和单射组成的范畴 $\mathsf{Inj}$ 里，每个集合都是它的有限子集的滤过余极限。一般地，把单射组成的滤过图表在集合范畴中取余极限，各项到余极限的映射仍是单射。余极限中的任意两点都能在同一项中比较，所以从余极限到任一单射余锥顶点的诱导映射也是单射。

有限集在 $\mathsf{Inj}$ 中是紧的，因为从有限集出发的单射只涉及有限多个像点，在滤过并的某一项里就能找到这些点。因此 $\mathsf{Inj}$ 是可达范畴。

这个范畴里有没有两个单点集的余积？假设有，记为 $P$。两个结构映射在 $P$ 中各选出一个点。从 $P$ 出发的态射都是单射，因而这两点若相同，像就总相同，若不同，像就总不同。

![上排是两个单点集映向 P，下两排的两对单射分别选同一点和不同点](#fig-points)
*余积的泛性质要求下面两对单射都能经由 $P$ 分解。无论两个结构映射选出的点是否重合，总有一对单射不能经由 $P$ 分解。*

**集合的反范畴.** 可达性不保证小余极限都存在。那么，有了全部小余极限，范畴就一定可达吗？$\mathsf{Set}^{\mathrm{op}}$ 有全部小余极限，因为集合有全部小极限。要检验可达性，固定无穷正则基数 $\kappa$，对 $\alpha<\kappa$ 令 $Y_\alpha=[\alpha,\kappa)$。当 $\alpha\le\beta$ 时，包含 $Y_\beta\subseteq Y_\alpha$ 在反范畴中给出 $Y_\alpha\to Y_\beta$。

由正则性，少于 $\kappa$ 个指标总有共同上界。这个 $\kappa$-滤过图表的余极限是各尾段的交，也就是空集。若 $K$ 是 $\kappa$-紧对象，下列映射就应是双射。

$$
\operatorname{colim}_{\alpha<\kappa}\operatorname{Hom}_{\mathsf{Set}}(Y_\alpha,K)
\longrightarrow\operatorname{Hom}_{\mathsf{Set}}(\varnothing,K).
$$

若 $K$ 有两个不同的元素，取值为这两个元素的常值映射在每个尾段上都不同，在空集上却相同。若 $K$ 为空，左边为空，右边只有一个元素。因此只有单点集是 $\kappa$-紧的。它们的滤过余极限仍是单点集，无法生成整个反范畴。

### 右伴随的构造

设 $\mathcal C$ 可表现，$F\colon\mathcal C\to\mathcal D$ 保持小余极限。要构造 $F$ 的右伴随 $G$，只需 $\mathcal D$ 局部小。沿用等价刻画中的 $\mathcal P$、$j$、$L$ 和 $y$。

**限制 Yoneda 嵌入.** 写 $X\simeq\operatorname{colim}_{i\in I}c_i$，其中 $c_i\in\mathcal C_0$，$I$ 是小的 $\kappa$-滤过范畴。由于 $\mathcal C_0$ 中的对象都 $\kappa$-紧，逐点计算得 $y(X)\simeq\operatorname{colim}_i j(c_i)$。将 [[yoneda-lemma|Yoneda 引理]]应用于每个 $j(c_i)$，就有

$$
\begin{aligned}
\operatorname{Map}_{\mathcal P}(y(X),y(Z))
&\simeq\lim_{i\in I^{\mathrm{op}}}\operatorname{Map}_{\mathcal C}(c_i,Z)\\
&\simeq\operatorname{Map}_{\mathcal C}(X,Z).
\end{aligned}
$$

因此 $y$ 全忠实。任意预层都能写成可表预层的小余极限 $P\simeq\operatorname{colim}_{t\in J}j(c_t)$。左 Kan 延拓将它送到 $L(P)\simeq\operatorname{colim}_t c_t$。同样的计算给出 $L\dashv y$，而 $y$ 全忠实保证余单位 $Ly(X)\to X$ 是等价。

**先对复合函子求右伴随.** 若 $F$ 有右伴随 $G$，那么 $yG$ 就是 $FL$ 的右伴随。对 $Y\in\mathcal D$ 和 $c\in\mathcal C_0$，由伴随性有 $yG(Y)(c)\simeq\operatorname{Map}_{\mathcal D}(F(c),Y)$。这提示我们定义预层 $G_0(Y)$，令

$$
G_0(Y)(c)\coloneqq\operatorname{Map}_{\mathcal D}(F(c),Y).
$$

由于 $\mathcal D$ 局部小，这些映射生象都是小的。

![复合 FL 从预层范畴到 D，右伴随 G₀ 反向，待构造的 G 从 D 指向 C](#fig-2)
*先构造实线函子 $G_0$。若它取值于局部预层，就能沿 $y$ 分解，得到虚线函子 $G$。*

先检验 $FL\dashv G_0$。对上面写成可表预层余极限的任意 $P$，由 Yoneda 引理和 $FL$ 保持小余极限，得到

$$
\begin{aligned}
\operatorname{Map}_{\mathcal P}(P,G_0(Y))
&\simeq\lim_{t\in J^{\mathrm{op}}}\operatorname{Map}_{\mathcal D}(F(c_t),Y)\\
&\simeq\operatorname{Map}_{\mathcal D}(FL(P),Y).
\end{aligned}
$$

**局部性.** 若 $L$ 把 $P\to Q$ 变为等价，沿 $P\to Q$ 预复合就在上式两端都诱导等价。因此 $G_0(Y)$ 是局部预层，单位 $G_0(Y)\to yLG_0(Y)$ 是等价。令 $G=LG_0$，取 $P=y(X)$，就有

$$
\begin{aligned}
\operatorname{Map}_{\mathcal C}(X,G(Y))
&\simeq\operatorname{Map}_{\mathcal P}(y(X),G_0(Y))\\
&\simeq\operatorname{Map}_{\mathcal D}(FLy(X),Y)\\
&\simeq\operatorname{Map}_{\mathcal D}(F(X),Y).
\end{aligned}
$$

最后一步用到了余单位 $Ly(X)\simeq X$。这些等价对 $X,Y$ 都自然，故 $F\dashv G$。

# presentable category

A presentable category is a categorification of a module. Recall how to present a module by generators and relations.

Let $R$ be a ring and $I$ a set. To give a linear map from the free module $R^{(I)}$ on $I$ to an $R$-module $N$, we can choose the image of each basis vector arbitrarily.

Now impose a set of relations $S\subseteq R^{(I)}$ by taking the quotient

$$
M=R^{(I)}/\langle S\rangle.
$$

The linear map factors through $M$ if and only if it kills every element of $S$. By linearity it then kills every linear combination of those elements, hence the entire submodule of relations $\langle S\rangle$.

Replace the set $I$ by a small category $\mathcal C$. The free object on this basis is the category of anima-valued [[presheaf|presheaves]]

$$
\mathcal P(\mathcal C)=\operatorname{Fun}(\mathcal C^{\mathrm{op}},\mathsf{An}).
$$

Each $c\in\mathcal C$ gives a generator, the representable presheaf $j(c)=\operatorname{Map}_{\mathcal C}(-,c)$. This time the basis also has morphisms. To specify the images of the generators in a category $\mathcal D$, we must also give the images of those morphisms, with all their coherences. Together these data form a functor $F\colon\mathcal C\to\mathcal D$.

Small colimits play the role of linear combinations. Every presheaf is a small colimit of representables. If $\mathcal D$ admits all small colimits, the left Kan extension $\bar F$ of $F$ along the Yoneda embedding $j$ exists and preserves small colimits.

![The dashed extension from presheaves to D restricts along j to the given functor F](#fig-free)
*The dashed functor sends a colimit of representables to the corresponding colimit of the objects $F(c)$.*

Just as the images of the basis vectors determine a linear map, $F$ determines this extension. More precisely, restriction along $j$ gives an equivalence

$$
\operatorname{Fun}^{\mathrm L}(\mathcal P(\mathcal C),\mathcal D)
\xrightarrow{\sim}\operatorname{Fun}(\mathcal C,\mathcal D).
$$

The superscript $\mathrm L$ denotes preservation of small colimits.

**Relations among the generators.** How do we impose relations on these generators? For example, let $\mathcal C$ be freely generated by two arrows $a\xrightarrow{u} c\xleftarrow{v} b$. Suppose we want their images to exhibit $F(c)$ as the coproduct of $F(a)$ and $F(b)$. Consider the map $w$ these arrows induce in the presheaf category.

![The maps from j(a) and j(b) into j(c) induce a map w out of their coproduct](#fig-sum)
*Since $\bar F$ preserves coproducts, $\bar F(w)$ is the map induced by $F(a)\to F(c)\leftarrow F(b)$.*

$$
\bar F(w)\colon F(a)\sqcup F(b)\longrightarrow F(c).
$$

The images of the generators therefore satisfy the relation precisely when $\bar F$ inverts $w$.

In general we specify a small set $W$ of maps in $\mathcal P(\mathcal C)$ as relations. An accessible localization $L$ gives the corresponding quotient.

![The extension of F factors through the localization L via the dashed functor from A](#fig-rel)
*Such a factorization exists precisely when $\bar F$ inverts every map in $W$. In that case the anima of colimit-preserving factorizations is contractible.*

## Definition

A category $\mathcal A$ is **presentable** if it is equivalent to an accessible localization of the category $\mathcal P(\mathcal C)$ of anima-valued presheaves on some small category $\mathcal C$. This means there is an adjunction

$$
L\colon\mathcal P(\mathcal C)\rightleftarrows\mathcal A\colon i,\qquad L\dashv i,
$$

where $i$ is fully faithful and $iL$ preserves small $\kappa$-[[filtered-colimit|filtered colimits]] for some small infinite regular cardinal $\kappa$.

## Equivalent characterizations

**Generators and relations.** Given a small set $W$ of maps of presheaves, which presheaves lie in the essential image of the right adjoint $i$? A presheaf $P$ is **local** with respect to $W$ if precomposition with each $(A\to B)\in W$ induces an equivalence

$$
\operatorname{Map}(B,P)\xrightarrow{\sim}\operatorname{Map}(A,P).
$$

The full subcategory of local presheaves is the accessible localization of $\mathcal P(\mathcal C)$ at $W$. Conversely, for every accessible localization in the definition, we can choose a small set $W$ such that the local presheaves form precisely the essential image of $i$.

**The size of the relations.** For a surjective $R$-linear map $q\colon R^{(I)}\to M$, the simplest way to specify relations is to take all of $\ker(q)$. If $R$ and $I$ are small, the underlying set of $R^{(I)}$ is small, so even this choice gives a small set of relations. Small need not mean finite.

For presheaves the situation changes. Even $\mathcal P(*)$ is the category of all small animae. In this case, the maps inverted by $L$ include the identities of all small animae, which already form a proper class.

For modules, however, we only need a set $S$ generating $\ker(q)$ as a submodule. The counterpart of $S$ is $W$, and the counterpart of the entire submodule of relations is the class of all morphisms inverted by $L$. For a reflective localization $L\dashv i$, accessibility of $iL$ is precisely what allows us to take $W$ to be small.

**Localization and colimits.** Is it enough to invert the maps in $W$? A [[category-localization|categorical localization]] is universal for all functors inverting $W$. But in passing from a free module to a quotient we used the fact that linear maps preserve linear combinations. For presheaves the corresponding requirement is that functors preserve small colimits.

For instance, take the single map $w\colon S^1\to *$ in $\mathsf{An}=\mathcal P(*)$. Suppose $F$ inverts $w$ and preserves the pushout below.

![Pushing out the two maps from the circle to a point gives the two-sphere](#fig-sus)
*The maps $a$ and $b$ select the poles. The homotopy in the square assigns to each point of the equator the meridian through it from one pole to the other.*

A pushout of an equivalence is an equivalence, so both $F(a)$ and $F(b)$ are equivalences. Inverting $w$ alone has no such consequence. The functor $H_2(-;\mathbb Z)$ inverts $w$ but distinguishes $S^2$ from a point.

$$
H_2(S^1;\mathbb Z)=H_2(*;\mathbb Z)=0,\qquad H_2(S^2;\mathbb Z)\cong\mathbb Z.
$$

Which maps besides those in $W$ must $L$ invert? Let $V$ be the class of all maps inverted by $L$.

1. Every equivalence lies in $V$, since functors preserve equivalences.

2. The class $V$ is closed under small colimits in the arrow category. Indeed, $L$ preserves small colimits as a left adjoint, and a colimit of equivalences is an equivalence.

3. For composable maps $f,g$, if two of $f,g,gf$ lie in $V$, so does the third. This **two-out-of-three property** follows by applying $L$ and using two-out-of-three for equivalences.

A class with these three properties is **strongly saturated**. Write $\overline W$ for the smallest strongly saturated class containing $W$. The argument above gives $\overline W\subseteq V$.

For the reverse inclusion, fix a presheaf $P$. Since $\operatorname{Map}(-,P)$ takes colimits to limits, the maps it inverts also form a strongly saturated class. Thus every $W$-local object is $\overline W$-local. The two classes have the same local objects and determine the same reflector $L$. The localization theorem identifies the maps inverted by this reflector with the strongly saturated class generated by $W$, giving
$$
V=\overline W.
$$

Thus $L$ is a categorical localization at $\overline W$. For colimit-preserving functors it suffices to test whether they invert $W$, since the maps they invert also form a strongly saturated class.

**Finding generators.** We have constructed a presentable category from generators and relations. Conversely, how can we find generators inside a given category?

A locally small category $\mathcal C$ is presentable if and only if it is [[accessible-category|accessible]] and admits all small colimits. Each hypothesis has a separate role.

By accessibility we can choose a small infinite regular cardinal $\kappa$ such that $\mathcal C$ admits all small $\kappa$-filtered colimits and is generated under these colimits by a small family of $\kappa$-compact objects. Let $\mathcal C_0$ be the full subcategory on these generators.

Restricting each representable presheaf $\operatorname{Map}_{\mathcal C}(-,X)$ to $\mathcal C_0$ gives a functor

$$
y\colon\mathcal C\to\mathcal P(\mathcal C_0),\qquad
y(X)(K)=\operatorname{Map}_{\mathcal C}(K,X).
$$

Each $K\in\mathcal C_0$ is $\kappa$-compact, so $y$ preserves small $\kappa$-filtered colimits. Since every $X$ is such a colimit of generators, a map out of $X$ amounts to a compatible family of maps out of those generators. This gives full faithfulness of $y$, as the supplement spells out.

The second hypothesis supplies a left adjoint to $y$. Since $\mathcal C$ admits all small colimits, we can extend the inclusion $\iota\colon\mathcal C_0\hookrightarrow\mathcal C$ freely to $\mathcal P=\mathcal P(\mathcal C_0)$.

![The Yoneda embedding j and the inclusion ι land in the presheaf category and C, respectively, with L left adjoint to y](#fig-1)
*The left Kan extension $L$ takes the representable $j(K)$ to $K$. The Yoneda lemma identifies its right adjoint with $y$.*

This exhibits $\mathcal C$ as a reflective localization of $\mathcal P$. Since $L$ preserves small colimits, $yL$ preserves small $\kappa$-filtered colimits, so the localization is accessible.

**Small limits and small colimits.** An accessible category $\mathcal C$ has all small limits if and only if it has all small colimits. If it has all small colimits, the criterion above presents $\mathcal C$ as a localization of a presheaf category. Local presheaves are closed under small limits, so $\mathcal C$ has all small limits.

Conversely, suppose $\mathcal C$ has all small limits. For any small category $I$ consider the diagonal functor
$$
\Delta_I\colon\mathcal C\longrightarrow\operatorname{Fun}(I,\mathcal C).
$$
The diagram category is accessible, and limits and small $\kappa$-filtered colimits are computed pointwise. Thus $\Delta_I$ is accessible and preserves small limits. To apply the [[adjoint-functor-theorem|general adjoint functor theorem]] we still need a small family of cocones on each diagram $D\colon I\to\mathcal C$ through which every cocone factors.

Choose a regular cardinal $\lambda$ large enough that $D$ is $\lambda$-compact in the diagram category and $\mathcal C$ is $\lambda$-accessible. Fix a small family of $\lambda$-compact generators. Given any cocone $\alpha\colon D\to\Delta_I X$, write $X$ as a $\lambda$-filtered colimit of objects from this family. Since $\Delta_I$ preserves this colimit, compactness of $D$ gives the factorization below.

![A cocone on D with vertex X factors through a cocone with vertex a generator K](#fig-solution)
*Here $u\colon K\to X$ is a structure map of the colimit. For each generator $K$ in the fixed family, take one representative of each homotopy class of maps $D\to\Delta_I K$. These representatives form the required small family of cocones.*

By the general adjoint functor theorem, $\Delta_I$ has a left adjoint $Q$. For each diagram $D\colon I\to\mathcal C$ and each $X\in\mathcal C$, the adjunction gives
$$
\operatorname{Map}_{\mathcal C}(Q(D),X)
\simeq\operatorname{Map}_{\operatorname{Fun}(I,\mathcal C)}(D,\Delta_I X).
$$
The right-hand side is the anima of cocones with vertex $X$, so $Q(D)\simeq\operatorname{colim}_I D$.

## Examples

**Expressing a generator as a coproduct.** Take $W=\{w\}$ with $w\colon j(a)\sqcup j(b)\to j(c)$ as in the introduction. Let $\mathcal D$ admit all small colimits. To give a colimit-preserving functor from the quotient to $\mathcal D$, we may choose $F(a)$ and $F(b)$ freely in $\mathcal D$. Once they are fixed, the choices of $F(c)$ and two arrows exhibiting it as their coproduct form a contractible anima.

The same relation looks different from the viewpoint of local presheaves. By the Yoneda lemma we can compute precomposition with $w$ in terms of the values of the presheaf.

![Under the Yoneda equivalences, precomposition with w gives the map from P(c) to the product of P(a) and P(b)](#fig-one)
*The top map is precomposition with $w$. The two components of the bottom map are the restrictions along $a\to c$ and $b\to c$.*

Thus $P$ is local precisely when the bottom map is an equivalence. Given $P(a)$ and $P(b)$, take their product for $P(c)$ and its two projections for the restriction maps. This constructs an inverse to evaluation at $a,b$, so the localization is equivalent to $\mathsf{An}\times\mathsf{An}$.

**Surjections and quotients.** If colimit-preserving functors are the analogues of linear maps, then $L$ is the analogue of a surjective linear map. As a left adjoint, $L$ preserves small colimits. Since $i$ is fully faithful, the counit $Li(X)\to X$ is an equivalence, so every $X\in\mathcal A$ lies in the essential image of $L$.

Is every essentially surjective colimit-preserving functor a quotient of this kind? Consider the coproduct functor and its right adjoint.

$$
\begin{gathered}
\sqcup\colon\mathsf{An}\times\mathsf{An}\rightleftarrows\mathsf{An}\colon\Delta,\\
(X,Y)\longmapsto X\sqcup Y,\qquad\Delta(Z)=(Z,Z).
\end{gathered}
$$

The left adjoint is essentially surjective since $X\sqcup\varnothing\simeq X$. At the point, however, the counit is the fold map $*\sqcup *\to *$, which is not an equivalence. Thus $\Delta$ is not fully faithful and the coproduct functor is not a reflective localization.

A localization also specifies which functors descend to the quotient. If $\mathcal D$ has all small colimits, precomposition with $L$ gives a fully faithful functor
$$
L^*\colon\operatorname{Fun}^{\mathrm L}(\mathcal A,\mathcal D)
\hookrightarrow\operatorname{Fun}^{\mathrm L}(\mathcal P(\mathcal C),\mathcal D).
$$
Its essential image consists precisely of the colimit-preserving functors inverting $W$.

**Sets and modules.** It can be easier to find compact objects than to specify relations. For instance, $\mathsf{Set}$ admits all small colimits and finite sets are compact. A map from a finite set $K$ into a filtered colimit $\operatorname{colim}_iY_i$ takes only finitely many values. Choosing representatives for them, we can move them all to one stage by filteredness. Two maps representing the same map to the colimit also agree pointwise at some common stage. Hence

$$
\operatorname{colim}_i\operatorname{Hom}(K,Y_i)
\xrightarrow{\sim}\operatorname{Hom}(K,\operatorname{colim}_iY_i).
$$

Every set is a filtered union of finite subsets, so $\mathsf{Set}$ is presentable. For a ring $R$, finitely presented modules play the same role in the category of $R$-modules, as do perfect complexes in the derived category $\mathsf D(R)$.

**Two counterexamples.** Restricting the maps between sets and reversing their direction give two ways to separate the hypotheses. The category $\mathsf{Inj}$ of sets and injections is accessible but has no coproduct of two singletons. The opposite category $\mathsf{Set}^{\mathrm{op}}$ has all small colimits but is not accessible.

## Properties

**The Lurie tensor product.** Presentable categories and colimit-preserving functors form a category $\mathsf{Pr}^{\mathrm L}$. If these functors play the role of linear maps, the analogue of a bilinear map is a functor preserving small colimits separately in each variable.

For presentable categories $\mathcal A,\mathcal B$, there is a universal bilinear functor $\mathcal A\times\mathcal B\to\mathcal A\otimes\mathcal B$. The resulting presentable category $\mathcal A\otimes\mathcal B$ is their **Lurie tensor product**. For every presentable category $\mathcal E$, precomposition with this functor gives an equivalence

$$
\begin{aligned}
&\operatorname{Fun}^{\mathrm L}(\mathcal A\otimes\mathcal B,\mathcal E)\\
&\qquad\xrightarrow{\sim}\operatorname{Fun}^{\mathrm L,\mathrm L}(\mathcal A\times\mathcal B,\mathcal E).
\end{aligned}
$$

For example, let $\mathcal C$ and $\mathcal D$ be small. To give a bilinear functor out of $\mathcal P(\mathcal C)\times\mathcal P(\mathcal D)$, it suffices to give a functor on the pairs of generators. Extending freely in one variable and then the other gives

$$
\begin{aligned}
&\operatorname{Fun}^{\mathrm L,\mathrm L}
   (\mathcal P(\mathcal C)\times\mathcal P(\mathcal D),\mathcal E)\\
&\qquad\simeq\operatorname{Fun}(\mathcal C\times\mathcal D,\mathcal E)\\
&\qquad\simeq\operatorname{Fun}^{\mathrm L}(\mathcal P(\mathcal C\times\mathcal D),\mathcal E).
\end{aligned}
$$

Thus the tensor product of two free objects is again free, with pairs of generators as a basis.

$$
\mathcal P(\mathcal C)\otimes\mathcal P(\mathcal D)
\simeq \mathcal P(\mathcal C\times\mathcal D).
$$

If the two factors also have relations, localize this presheaf category once more. For each relation $w$ in the first factor and each generator $j(d)$ in the second, invert $w\otimes\operatorname{id}_{j(d)}$. Do the same with the two factors interchanged. It suffices to test on generators of the other factor because a bilinear functor preserves colimits in each variable.

Take $\mathcal C=*$. A bilinear functor out of $\mathsf{An}\times\mathcal B$ is determined by its restriction to $\{*\}\times\mathcal B$ because $\mathsf{An}\simeq\mathcal P(*)$ is freely generated by the point. Conversely, any colimit-preserving functor out of $\mathcal B$ extends in the first variable in this way. Hence
$$
\mathsf{An}\otimes\mathcal B\simeq\mathcal B.
$$

With $\mathsf{An}$ as unit, the Lurie tensor product makes $\mathsf{Pr}^{\mathrm L}$ closed symmetric monoidal, with internal hom $\operatorname{Fun}^{\mathrm L}(\mathcal A,\mathcal B)$.

**From modules to rings.** If a presentable category plays the role of a module, what would multiplication look like? In an [[infinity-topos|∞-topos]] $\mathcal X$, for instance, $U\times-$ has a right adjoint $(-)^U$ for each $U$. Thus products preserve small colimits separately in each variable. By the universal property of the Lurie tensor product, taking products induces the multiplication below.

![The product functor of a topos factors through a colimit-preserving multiplication on the Lurie tensor product](#fig-mult)
*The top arrow is the universal bilinear functor. The dashed multiplication takes $U\otimes V$ to $U\times V$.*

The coherent associativity, symmetry and unit constraints for products make $\mathcal X$ a commutative algebra object of $\mathsf{Pr}^{\mathrm L}$. The unit functor $\mathsf{An}\to\mathcal X$ sends the point to the terminal object. In this sense a topos plays the role of a commutative ring.

**Module categories.** Given a commutative algebra $\mathcal R\in\operatorname{CAlg}(\mathsf{Pr}^{\mathrm L})$, we can in turn take modules over $\mathcal R$. Such a module is a presentable category $\mathcal M$ with an action

$$
\mathcal R\otimes\mathcal M\longrightarrow\mathcal M
$$

and coherent associativity and unit constraints. These modules and colimit-preserving $\mathcal R$-linear functors form the category $\operatorname{Mod}_{\mathcal R}(\mathsf{Pr}^{\mathrm L})$.

For example, for any object $T$ of a topos $\mathcal X$, the slice $\mathcal X_{/T}$ is an $\mathcal X$-module. An object $U\in\mathcal X$ acts on $p\colon V\to T$ by

$$
U\cdot p=\bigl(U\times V\xrightarrow{\operatorname{pr}_2}V\xrightarrow{p}T\bigr).
$$

This action is bilinear because colimits in the slice are computed in $\mathcal X$ and products preserve colimits separately in each variable.

**Limits and colimits.** Small limits of local presheaves are computed pointwise. Mapping into a limit gives the limit of the mapping animae, so the equivalences expressing locality persist under limits. For a small colimit, first take the pointwise colimit of presheaves and then apply the localization functor $L$.

**Adjoint functor theorem.** Let $\mathcal C$ and $\mathcal D$ be presentable. A functor $F\colon\mathcal C\to\mathcal D$ has a right adjoint precisely when it preserves all small colimits. It has a left adjoint precisely when it preserves all small limits and is [[accessible-functor|accessible]], meaning that it also preserves $\lambda$-filtered colimits for some infinite regular cardinal $\lambda$.

To deduce that a colimit-preserving functor has a right adjoint, it does not suffice to assume that $\mathcal C$ admits all small colimits. The poset of all small ordinals admits all small colimits, given by suprema. Its unique functor to the terminal category preserves these colimits. A right adjoint would select a largest ordinal, but each small ordinal has a larger successor.

**Other constructions.** For presentable $\mathcal C$, small $\mathcal K$ and $X\in\mathcal C$, the functor category $\operatorname{Fun}(\mathcal K,\mathcal C)$, the slice $\mathcal C_{/X}$ and reflective localizations of $\mathcal C$ at small sets of maps are all presentable.

## Connections

**Sheafification.** For an essentially small site $\mathcal S$ and presentable coefficients $\mathcal V$, both $\operatorname{Fun}(\mathcal S^{\mathrm{op}},\mathcal V)$ and $\operatorname{Sh}(\mathcal S,\mathcal V)$ are presentable. Sheafification is left adjoint to inclusion, so one can take colimits of sheaves by forming the objectwise presheaf colimit and then sheafifying.

**Motivic localization.** Let $S$ be a quasi-compact, quasi-separated scheme. Starting with anima-valued presheaves on smooth finitely presented $S$-schemes, impose Nisnevich descent and $\mathbb A^1$-invariance and then stabilize motivically to obtain the presentable category $\mathsf{SH}(S)$. In the six-functor formalism of Volume II, pullback $f^*$ preserves small colimits for every map $f$ of quasi-compact, quasi-separated schemes. If $f$ is locally of finite presentation, exceptional pushforward $f_!$ also preserves small colimits. By the adjoint functor theorem their right adjoints $f_*$ and $f^!$ therefore exist.

## Supplements

### Accessibility and the size of the presentation

**From relations to accessibility.** Given a small set $W$ of maps of presheaves, let $L$ be the reflector onto the local presheaves and $i$ the inclusion. Since $W$ is small, we can choose one regular cardinal $\lambda$ large enough that both $A$ and $B$ are $\lambda$-compact for every $(A\to B)\in W$.

For a small $\lambda$-filtered diagram $(P_t)$ of local presheaves, compute its colimit in presheaves. We obtain

$$
\begin{aligned}
\operatorname{Map}(B,\operatorname{colim}_t P_t)
&\simeq\operatorname{colim}_t\operatorname{Map}(B,P_t)\\
&\simeq\operatorname{colim}_t\operatorname{Map}(A,P_t)\\
&\simeq\operatorname{Map}(A,\operatorname{colim}_t P_t).
\end{aligned}
$$

The middle step uses locality of each $P_t$. The colimit is therefore local, so $i$ preserves these colimits. Since $L$ preserves all small colimits, $iL$ is accessible.

**From accessibility to relations.** Conversely, suppose $iL$ is accessible for a reflective localization. Choose a regular cardinal $\lambda$ large enough that $iL$ preserves small $\lambda$-filtered colimits and that a small family of $\lambda$-compact presheaves generates all presheaves under these colimits. Write $\mathcal G$ for this family and take the units at its objects as relations

$$
W=\{\eta_K\colon K\longrightarrow iL(K)\mid K\in\mathcal G\}.
$$

Write any presheaf $Q$ as a $\lambda$-filtered colimit of the generators. Since $iL$ preserves these colimits, $\eta_Q$ is the corresponding colimit of the maps $\eta_K$. Mapping into $P$ turns this colimit into a limit. Thus for every $W$-local presheaf $P$, precomposition with each $\eta_Q$ gives an equivalence

$$
\operatorname{Map}(iLQ,P)\xrightarrow{\sim}\operatorname{Map}(Q,P).
$$

To show that $P$ comes from the localization it suffices to prove that the unit $\eta_P\colon P\to iLP$ is an equivalence. Taking $Q=P$ gives a left inverse.

![Precomposing the dashed arrow from iLP to P with the unit gives the identity on P](#fig-unit)
*Extending $\operatorname{id}_P$ along the unit gives $r$ with $r\eta_P\simeq\operatorname{id}_P$.*

It remains to check that $r$ is also a right inverse. Since $iLP$ lies in the image of $i$, adjunction gives an equivalence by precomposition with $\eta_P$
$$
\operatorname{Map}(iLP,iLP)\xrightarrow{\sim}\operatorname{Map}(P,iLP).
$$
Both $\eta_P r$ and $\operatorname{id}_{iLP}$ correspond to $\eta_P$, so $\eta_P r\simeq\operatorname{id}_{iLP}$. Thus $P\simeq iLP$. Conversely, by the same adjunction every presheaf in the image of $i$ is local for all unit maps.

### Presentable $n$-categories

Here we use “presentable $n$-category” in the sense of iterating the module construction for presentable categories. Each level supplies the coefficients for the next one. Following the convention in the first lecture of Gestalten, fix $\kappa=\aleph_1$ and put

$$
0\mathsf{Pr}=\mathsf{An},\qquad
1\mathsf{Pr}=\mathsf{Pr}^{\mathrm L}_{\kappa}.
$$

The objects of $1\mathsf{Pr}$ are the categories satisfying the accessibility and colimit criterion for this fixed $\kappa$. Its morphisms preserve both small colimits and $\kappa$-compact objects. With these conventions $1\mathsf{Pr}$ is itself $\kappa$-presentable and the Lurie tensor product makes it a commutative algebra object in itself. We can therefore form

$$
2\mathsf{Pr}=\operatorname{Mod}_{1\mathsf{Pr}}(1\mathsf{Pr}).
$$

A presentable $2$-category in this sense is an object of $2\mathsf{Pr}$. To take modules again, we need a multiplication on $2\mathsf{Pr}$. The relative tensor product of two $1\mathsf{Pr}$-modules gives precisely such a multiplication, and we can repeat this construction at each stage.

The relative tensor product is computed by realizing a two-sided bar construction. Taking $\kappa$ uncountable ensures that $\kappa$-compact objects are closed under the countable colimits involved. For $n\ge 1$ the recursion is

$$
(n+1)\mathsf{Pr}=\operatorname{Mod}_{n\mathsf{Pr}}(1\mathsf{Pr}).
$$

The index $n$ here counts levels of the module construction. It does not impose a truncation bound on mapping animae.

### Separating accessibility from the existence of small colimits

**Accessibility without binary coproducts.** In the category $\mathsf{Inj}$ of sets and injections, every set is a filtered colimit of its finite subsets. More generally, in a filtered colimit of injections computed in sets, each stage still maps injectively to the colimit. Any two points of the colimit can be compared at one stage, so the induced map to the vertex of any cocone of injections is also injective.

Finite sets are compact in $\mathsf{Inj}$. An injection from a finite set into a filtered union has only finitely many values, so they all lie in some stage. Thus $\mathsf{Inj}$ is accessible.

Do two singletons have a coproduct in this category? Suppose they do, and call it $P$. The two structure maps pick out two points of $P$, possibly the same point. Since every morphism out of $P$ is injective, their images always agree if the points coincide and always differ if they are distinct.

![The top pair of arrows selects points of P, while the two pairs below select equal and distinct points respectively](#fig-points)
*The coproduct property requires both pairs of injections below to factor through $P$. Whether the two structure maps pick out the same point or distinct points, one pair of injections cannot factor through $P$.*

**The opposite of sets.** Accessibility does not guarantee all small colimits. Does admitting all small colimits imply accessibility? The category $\mathsf{Set}^{\mathrm{op}}$ has all small colimits because sets have all small limits. To test accessibility, fix an infinite regular cardinal $\kappa$ and put $Y_\alpha=[\alpha,\kappa)$ for $\alpha<\kappa$. For $\alpha\le\beta$, the inclusion $Y_\beta\subseteq Y_\alpha$ gives a map $Y_\alpha\to Y_\beta$ in the opposite category.

Regularity gives a common upper bound for any collection of fewer than $\kappa$ indices. The colimit of this $\kappa$-filtered diagram is the intersection of the tails, which is empty. If $K$ is $\kappa$-compact, the following map must be bijective.

$$
\operatorname{colim}_{\alpha<\kappa}\operatorname{Hom}_{\mathsf{Set}}(Y_\alpha,K)
\longrightarrow\operatorname{Hom}_{\mathsf{Set}}(\varnothing,K).
$$

If $K$ has two distinct elements, the corresponding constant maps differ on every tail but agree on the empty set. If $K$ is empty, the left side is empty and the right side is a singleton. Thus only singletons are $\kappa$-compact. Their filtered colimits are still singletons, so they cannot generate all of $\mathsf{Set}^{\mathrm{op}}$.

### Constructing the right adjoint

Let $\mathcal C$ be presentable and suppose $F\colon\mathcal C\to\mathcal D$ preserves small colimits. To construct its right adjoint $G$ we need only assume that $\mathcal D$ is locally small. We use $\mathcal P$, $j$, $L$ and $y$ from the presheaf characterization.

**Restricted Yoneda embedding.** Write $X\simeq\operatorname{colim}_{i\in I}c_i$ with $c_i\in\mathcal C_0$ and $I$ small and $\kappa$-filtered. The $\kappa$-compactness of the objects in $\mathcal C_0$ gives $y(X)\simeq\operatorname{colim}_i j(c_i)$ pointwise. By the [[yoneda-lemma|Yoneda lemma]],

$$
\begin{aligned}
\operatorname{Map}_{\mathcal P}(y(X),y(Z))
&\simeq\lim_{i\in I^{\mathrm{op}}}\operatorname{Map}_{\mathcal C}(c_i,Z)\\
&\simeq\operatorname{Map}_{\mathcal C}(X,Z).
\end{aligned}
$$

Thus $y$ is fully faithful. Every presheaf is a small colimit of representables $P\simeq\operatorname{colim}_{t\in J}j(c_t)$. The left Kan extension sends it to $L(P)\simeq\operatorname{colim}_t c_t$. The same calculation gives $L\dashv y$, and full faithfulness of $y$ makes the counit $Ly(X)\to X$ an equivalence.

**First take the right adjoint of the composite.** If $F$ has a right adjoint $G$, then $yG$ is right adjoint to $FL$. For $Y\in\mathcal D$ and $c\in\mathcal C_0$, adjunction gives $yG(Y)(c)\simeq\operatorname{Map}_{\mathcal D}(F(c),Y)$. This suggests defining the presheaf $G_0(Y)$ by

$$
G_0(Y)(c)\coloneqq\operatorname{Map}_{\mathcal D}(F(c),Y).
$$

Local smallness of $\mathcal D$ ensures that these mapping animae are small.

![The composite FL and its right adjoint G₀ run in opposite directions, with a dashed arrow G from D to C](#fig-2)
*We first construct $G_0$. If it takes values in local presheaves, it factors through $y$ to give the dashed functor $G$.*

First verify that $FL\dashv G_0$. For an arbitrary presheaf $P$ written as a colimit of representables as above, the Yoneda lemma and preservation of small colimits by $FL$ give

$$
\begin{aligned}
\operatorname{Map}_{\mathcal P}(P,G_0(Y))
&\simeq\lim_{t\in J^{\mathrm{op}}}\operatorname{Map}_{\mathcal D}(F(c_t),Y)\\
&\simeq\operatorname{Map}_{\mathcal D}(FL(P),Y).
\end{aligned}
$$

**Locality.** If $L$ inverts $P\to Q$, precomposition induces equivalences on both sides. Hence $G_0(Y)$ is local and the unit $G_0(Y)\to yLG_0(Y)$ is an equivalence. Put $G=LG_0$ and take $P=y(X)$ to obtain

$$
\begin{aligned}
\operatorname{Map}_{\mathcal C}(X,G(Y))
&\simeq\operatorname{Map}_{\mathcal P}(y(X),G_0(Y))\\
&\simeq\operatorname{Map}_{\mathcal D}(FLy(X),Y)\\
&\simeq\operatorname{Map}_{\mathcal D}(F(X),Y).
\end{aligned}
$$

The last step uses the counit $Ly(X)\simeq X$. These equivalences are natural in both $X$ and $Y$, so $F\dashv G$.

# 图源 / Figure sources

```tikz fig-solution
\begin{tikzcd}[column sep=3em,row sep=2.2em]
D\arrow[r,dashed,"\beta"]\arrow[dr,"\alpha"'] & \Delta_I K\arrow[d,"\Delta_I u"]\\
& \Delta_I X
\end{tikzcd}
```

```tikz fig-sus
\begin{tikzcd}[column sep=2.8em,row sep=2em]
S^1 \arrow[r,"w"]\arrow[d,"w"'] & *\arrow[d,"a"]\\
* \arrow[r,"b"']& S^2\arrow[ul,phantom,very near start,"\ulcorner"]
\end{tikzcd}
```

```tikz fig-unit
\begin{tikzcd}[column sep=3.7em,row sep=2.2em]
P\arrow[r,"\eta_P"]\arrow[dr,"\operatorname{id}_P"'] & iLP\arrow[d,dashed,"r"]\\
& P
\end{tikzcd}
```

```tikz fig-free
\begin{tikzcd}[column sep=3em,row sep=2.1em]
\mathcal C \arrow[r,hook,"j"] \arrow[dr,"F"'] & \mathcal P(\mathcal C) \arrow[d,dashed,"\bar F"]\\
& \mathcal D
\end{tikzcd}
```

```tikz fig-rel
\begin{tikzcd}[column sep=3em,row sep=2.1em]
\mathcal P(\mathcal C) \arrow[r,"L"] \arrow[dr,"\bar F"'] & \mathcal A \arrow[d,dashed,"G"]\\
& \mathcal D
\end{tikzcd}
```

```tikz fig-sum
\begin{tikzcd}[column sep=1.8em,row sep=2.3em]
j(a)\arrow[r,"\iota_a"]\arrow[dr,"j(u)"'] & j(a)\sqcup j(b) \arrow[d,dashed,"w"] & j(b)\arrow[l,"\iota_b"']\arrow[dl,"j(v)"]\\
& j(c) &
\end{tikzcd}
```

```tikz fig-one
\begin{tikzcd}[column sep=2.4em,row sep=2em]
\operatorname{Map}(j(c),P)\arrow[r,"w^*"]\arrow[d,"\sim"'] & \operatorname{Map}(j(a)\sqcup j(b),P)\arrow[d,"\sim"]\\
P(c)\arrow[r,"{(P(u),P(v))}"']&P(a)\times P(b)
\end{tikzcd}
```

```tikz fig-mult
\begin{tikzcd}[column sep=3em,row sep=2.1em]
\mathcal X\times\mathcal X \arrow[r,"\otimes"] \arrow[dr,"\times"'] & \mathcal X\otimes\mathcal X \arrow[d,dashed,"\mu"]\\
& \mathcal X
\end{tikzcd}
```

```tikz fig-points
\begin{tikzcd}[column sep=2em,row sep=1.2em]
* \arrow[r,"i"] & P & *\arrow[l,"j"']\\
* \arrow[r,"0"] & \{0,1\} & *\arrow[l,"0"']\\
* \arrow[r,"0"] & \{0,1\} & *\arrow[l,"1"']
\end{tikzcd}
```

```tikz fig-1
\begin{tikzcd}[column sep=3.8em, row sep=2.5em]
& \mathcal C_0 \arrow[dl, hook', "j"'] \arrow[d, hook, "\iota"] \\
\mathcal P \arrow[r, shift left=0.85ex, "L"] & \mathcal C \arrow[l, hook', shift left=0.85ex, "y"]
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[column sep=3.8em, row sep=2.6em]
\mathcal P \arrow[r, shift left=0.85ex, "L"] & \mathcal C \arrow[l, hook', shift left=0.85ex, "y"] \arrow[d, shift right=0.85ex, "F"'] \\
& \mathcal D \arrow[ul, "G_0"] \arrow[u, dashed, shift right=0.85ex, "{G\coloneqq L\circ G_0}"']
\end{tikzcd}
```
