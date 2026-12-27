+++
order = 39
catalog_order = 102
related = ["functor", "natural-transformation", "colimit", "limit", "adjunction", "yoneda-lemma"]
glossary = ["I:Kan extension"]
tags = ["GG5C", "GJD4", "G95A", "G5CV"]
keywords = ["左 Kan 延拓", "右 Kan 延拓", "Kan 扩张", "left Kan extension", "right Kan extension"]
passages = [
  { url = "/notes/stable-doldkan-and-descent/#proof-of-lemma-kan-extension-equivalence", order = 63 },
]
+++

# Kan 延拓

设函子 $F$ 在离散范畴 $\{1,2\}$ 的两个对象上分别取值为集合 $A,B$。现在用 $u\colon\{1,2\}\to *$ 把两个对象送到同一点。要把 $F$ 沿 $u$ 延拓到这个点上，该给它配哪个集合？

无论选哪个集合 $T$，沿 $u$ 限制回来，两处都得到 $T$。当 $A,B$ 的基数不同时，我们没法同时恢复这两个集合。不过，仍然可以用映射把它们与 $T$ 联系起来。

给定 $A,B$ 分别到 $T$ 的映射，恰好就给定了从余积 $A\sqcup B$ 到 $T$ 的映射。若把方向反过来，给定 $T$ 分别到 $A,B$ 的映射，就相当于给定从 $T$ 到积 $A\times B$ 的映射。因此，沿 $u$ 作左 Kan 延拓时，我们给这个点配上余积，作右 Kan 延拓时则配上积。

若把离散范畴换成一般的范畴，用来比较两边取值的映射还要与范畴中的态射相容。这就需要用到[[natural-transformation|自然变换]]。

## 定义

给定函子 $u\colon\mathcal C\to\mathcal D$ 与 $F\colon\mathcal C\to\mathcal E$。对任意 $G\colon\mathcal D\to\mathcal E$，记 $u^*G=G\circ u$ 为 $G$ 沿 $u$ 的限制。以下的映射生象都取在相应的函子范畴中。

$F$ 沿 $u$ 的**左 Kan 延拓**是函子 $L=\operatorname{Lan}_u F\colon\mathcal D\to\mathcal E$ 连同自然变换 $\eta\colon F\to u^*L$，使下列映射对每个 $G$ 都是等价。
$$
\begin{aligned}
\operatorname{Map}(L,G)&\xrightarrow{\sim}\operatorname{Map}(F,u^*G),\\
\widetilde\alpha&\longmapsto(u^*\widetilde\alpha)\circ\eta.
\end{aligned}
$$

![沿 u 限制从 L 到 G 的自然变换，再与 η 复合。](#fig-1)
*给定 $\alpha\colon F\to u^*G$，虚线表示待求的自然变换 $\widetilde\alpha$。这样的 $\widetilde\alpha$ 连同同伦 $(u^*\widetilde\alpha)\circ\eta\simeq\alpha$ 组成可缩生象。*

$F$ 沿 $u$ 的**右 Kan 延拓**是函子 $R=\operatorname{Ran}_u F\colon\mathcal D\to\mathcal E$ 连同自然变换 $\varepsilon\colon u^*R\to F$，使下列映射对每个 $G$ 都是等价。
$$
\begin{aligned}
\operatorname{Map}(G,R)&\xrightarrow{\sim}\operatorname{Map}(u^*G,F),\\
\beta&\longmapsto\varepsilon\circ(u^*\beta).
\end{aligned}
$$

## 例子

**余积与积.** 在经典范畴 $\mathsf{Set}$ 中，映射生象是静止的。回到开头的例子，设 $G(*)=T$。定义中的两个等价就化为集合之间的双射
$$
\begin{aligned}
\operatorname{Hom}(L(*),T)&\cong\operatorname{Hom}(A,T)\times\operatorname{Hom}(B,T),\\
\operatorname{Hom}(T,R(*))&\cong\operatorname{Hom}(T,A)\times\operatorname{Hom}(T,B).
\end{aligned}
$$
取 $L(*)=A\sqcup B$，两条典范映射就给出第一行的双射。取 $R(*)=A\times B$，两个投影就给出第二行的双射。两式对任意 $T$ 都成立，因而这两个选择分别给出了左、右 Kan 延拓。

**从一点延拓到一条箭头.** 取 $u\colon\{0\}\hookrightarrow[1]$，设 $F(0)=A$ 是二元集。任取映射 $A\to B$，都得到一个沿 $u$ 限制为 $F$ 的函子。其中哪些满足 Kan 延拓的泛性质？考虑
$$
L=(A\xrightarrow{\mathrm{id}}A),\qquad R=(A\longrightarrow *).
$$

任取函子 $G=(X\xrightarrow{g}Y)$。从 $L$ 到 $G$ 或从 $G$ 到 $R$ 的自然变换分别给出下面的交换方块。

![左图给定从 A 到 X 的映射，右图给定从 X 到 A 的映射。虚线表示待求映射。](#fig-alt)
*左图给定 $a$ 后，交换性要求虚线箭头等于 $g\circ a$。右图无论给定什么 $b$，从 $Y$ 到单点集都只有一个映射。*

所以两个方块都能唯一补全，这就证明了 $L$ 和 $R$ 分别是左、右 Kan 延拓。若 $B$ 有三个元素，箭头 $A\to B$ 与上面两条箭头都不同构，也就不满足其中任一种泛性质。

**延拓后再限制.** 反过来，沿 $u\colon[1]\to *$ 把一条箭头送到一点。设 $F$ 对应于二元集到单点集的映射 $f\colon A\to B$。给出从 $F$ 到常值函子 $T$ 的自然变换，只需给出映射 $b\colon B\to T$，因为它在 $0$ 处的分量只能是 $b\circ f$。因此 $L(*)\cong B$。取 $b=\mathrm{id}_B$ 就得到 $\eta$，其分量 $\eta_0=f$ 不是双射。可见沿 $u$ 作左 Kan 延拓再限制回来，未必能恢复 $F$。

**诱导与余诱导.** 设 $G$ 是群 $H$ 的子群，$u\colon BG\to BH$ 是相应的单对象群胚之间的函子。域 $k$ 上的 $G$-表示可看成函子 $V\colon BG\to\mathsf{Vect}_k$。沿 $u$ 限制，就是把 $H$-表示看成 $G$-表示。它的左、右伴随分别给出诱导表示与余诱导表示
$$
\begin{aligned}
\operatorname{Lan}_u V&\cong k[H]\otimes_{k[G]}V,\\
\operatorname{Ran}_u V&\cong\operatorname{Hom}_{k[G]}(k[H],V).
\end{aligned}
$$
在诱导表示中，$H$ 在 $k[H]$ 上作左乘。余诱导表示中，$H$ 的作用由右乘诱导，即 $(h\varphi)(x)=\varphi(xh)$。

取 $G=\{0\}$、$H=\mathbb Z$、$k=V=\mathbb F_2$。诱导表示由 $\mathbb Z$ 上取值于 $\mathbb F_2$ 的有限支撑函数组成，只有可数多个元素。余诱导表示则由所有函数 $\mathbb Z\to\mathbb F_2$ 组成，因而不可数。两者不同构。

## 性质

**伴随.** 若对每个 $F$ 两种延拓都存在，则分别得到预复合函子 $u^*$ 的左、右伴随。
$$
\operatorname{Lan}_u\dashv u^*\dashv\operatorname{Ran}_u.
$$
$\eta$ 和 $\varepsilon$ 分别是第一个伴随的单位和第二个伴随的余单位在 $F$ 处的分量。

**逐点计算.** 要算延拓在 $d\in\mathcal D$ 处的值，先看怎样把 $F(c)$ 与这个值联系起来。箭头 $\alpha\colon u(c)\to d$ 和 $\beta\colon d\to u(c)$ 分别给出
$$
\begin{aligned}
F(c)&\xrightarrow{\eta_c}L(u(c))\xrightarrow{L(\alpha)}L(d),\\
R(d)&\xrightarrow{R(\beta)}R(u(c))\xrightarrow{\varepsilon_c}F(c).
\end{aligned}
$$
让 $(c,\alpha)$ 变化，第一行就给出以 $L(d)$ 为顶点的余锥。它的指标范畴是以这些 $(c,\alpha)$ 为对象的逗号范畴 $(u\downarrow d)$。同样，第二行给出以 $R(d)$ 为顶点的锥，指标范畴 $(d\downarrow u)$ 的对象是 $(c,\beta)$。

![左图两条箭头都指向 d，右图两条箭头都从 d 出发。两图都给出与 u(a) 相容的三角形。](#fig-comma)
*逗号范畴中的态射包括 $a\colon c\to c'$ 及使相应三角形交换的同伦。*

当 $(u\downarrow d)$ 本质小且相应的余极限对每个 $d$ 都存在时，取这个余极限作余锥的顶点，就得到逐点左 Kan 延拓。对偶地，若 $(d\downarrow u)$ 本质小且相应的极限处处存在，便得到逐点右 Kan 延拓。
$$
\begin{aligned}
L(d)&\simeq\operatorname{colim}_{(c,\alpha)\in(u\downarrow d)}F(c),\\
R(d)&\simeq\lim_{(c,\beta)\in(d\downarrow u)}F(c).
\end{aligned}
$$

**沿全忠实函子延拓.** 若 $u$ 全忠实，$(c,\operatorname{id}_{u(c)})$ 是 $(u\downarrow u(c))$ 的终对象。事实上，从 $(c',\alpha)$ 到它的映射生象是下列等价在 $\alpha$ 处的纤维，因而可缩。
$$
\operatorname{Map}_{\mathcal C}(c',c)\xrightarrow{\sim}
\operatorname{Map}_{\mathcal D}(u(c'),u(c)).
$$
对偶地，$(c,\operatorname{id}_{u(c)})$ 是 $(u(c)\downarrow u)$ 的始对象。于是，取 $d=u(c)$ 时，逐点公式中的余极限和极限都由 $F(c)$ 给出。对逐点延拓，限制回来便有
$$
\eta\colon F\xrightarrow{\sim}u^*L,\qquad
\varepsilon\colon u^*R\xrightarrow{\sim}F.
$$

**存在与保持.** 当 $\mathcal C$ 小、$\mathcal D$ 局部小时，上述逗号范畴都是本质小的。如果 $\mathcal E$ 余完备，逐点左 Kan 延拓就存在，保小余极限的函子 $H\colon\mathcal E\to\mathcal E'$ 也保持这种延拓。对右 Kan 延拓，换用完备性与保小极限的函子。一般而言，仅凭函子范畴中的泛性质，不能断定逐点公式所需的极限或余极限存在。

## 关联

**几何实现与群胚核.** 沿唯一的函子 $\mathcal C\to *$ 作左、右 Kan 延拓，分别得到图表的[[colimit|余极限]]和[[limit|极限]]。特别地，设 $X_n=\operatorname{Fun}([n],\mathcal A)^\simeq$ 是范畴 $\mathcal A$ 的[[complete-segal-anima|完备 Segal 生象]]的第 $n$ 层。沿 $p\colon\mathbb{\Delta}^{\mathrm{op}}\to *$ 作两种延拓，就得到[[geometric-realization-simplicial|几何实现]]与[[core|群胚核]]
$$
\operatorname{Lan}_p X_\bullet\simeq|\mathcal A|,\qquad\operatorname{Ran}_p X_\bullet\simeq\mathcal A^\simeq.
$$
因为 $[0]$ 是 $\mathbb{\Delta}^{\mathrm{op}}$ 的始对象，右边的极限就是 $X_0=\mathcal A^\simeq$。

**预层.** 若 $\mathcal C$ 小且 $\mathcal E$ 局部小、余完备，沿 Yoneda 嵌入 $h\colon\mathcal C\hookrightarrow\operatorname{PSh}(\mathcal C)$ 作左 Kan 延拓，就把 $F$ 扩充为预层范畴上保持小余极限的函子。

**母题空间的拉回.** 设 $f\colon T\to S$ 是拟紧拟分离概形之间的态射，$\mathsf{Sm}_S$ 是有限表现光滑 $S$-概形的范畴。基变换给出函子
$$
b\colon\mathsf{Sm}_S\longrightarrow\mathsf{Sm}_T,\qquad X\longmapsto X\times_S T.
$$
把 $S$ 上的母题空间 $P$ 看成生象值预层，沿 $b^{\mathrm{op}}$ 作左 Kan 延拓，再作[[motivic-localization|母题局部化]]，就得到了 $T$ 上的母题空间 $f^*P$。

## 补充

### 给定函子沿 Yoneda 嵌入的左 Kan 延拓有怎样的右伴随？

设 $\mathcal C$ 是小范畴，$\mathcal E$ 局部小且余完备。固定 $F\colon\mathcal C\to\mathcal E$，记 $h$ 为 Yoneda 嵌入。记 $F$ 沿 $h$ 的左 Kan 延拓为
$$
L=\operatorname{Lan}_h F\colon\operatorname{PSh}(\mathcal C)\to\mathcal E.
$$
若 $L$ 有右伴随 $N_F$，则由 Yoneda 引理、伴随关系和 $L(h(c))\simeq F(c)$ 得
$$
\begin{aligned}
N_F(E)(c)&\simeq\operatorname{Map}(h(c),N_F(E))\\
&\simeq\operatorname{Map}_{\mathcal E}(F(c),E).
\end{aligned}
$$
用最后一项定义预层 $N_F(E)$，所得的函子 $N_F$ 称为**脉函子**。要验证伴随关系，还得把可表预层 $h(c)$ 换成任意预层 $P$。

**把预层写成可表预层的余极限.** 记 $\mathcal C_{/P}=(h\downarrow P)$。由 Yoneda 引理，它的对象 $h(c)\to P$ 对应于点 $x\in P(c)$。预层沿 $\mathcal C$ 的态射反向取值，所以 $(\mathcal C_{/P})^{\mathrm{op}}$ 正是 $P\colon\mathcal C^{\mathrm{op}}\to\mathsf{An}$ 的[[category-of-elements|元素范畴]] $\operatorname{El}(P)$。

给出映射 $P\to Q$，就要给每个 $(c,x)$ 选取 $Q(c)$ 中的一点，且这些选择与限制映射同伦相容。把 $\operatorname{El}(Q)$ 的投影沿投影 $\pi\colon\operatorname{El}(P)\to\mathcal C^{\mathrm{op}}$ 拉回，就能把这些选择写成一个截面。

![元素范畴 El(Q) 的投影沿 El(P) 到 C 的对偶范畴的投影拉回，得到 q。](#fig-sections)
*投影 $q$ 在 $(c,x)$ 处的纤维为 $Q(c)$。截面与上方的投影复合，给出 $\mathcal C^{\mathrm{op}}$ 上的函子 $\operatorname{El}(P)\to\operatorname{El}(Q)$。*

由直化，这样的函子对应于 $P\to Q$ 的自然变换。另一方面，$q$ 对应于 $Q\circ\pi$，它的截面生象就是这个图表的极限。因此
$$
\begin{aligned}
\operatorname{Map}(P,Q)
&\simeq\lim_{(c,x)\in(\mathcal C_{/P})^{\mathrm{op}}}Q(c)\\
&\simeq\operatorname{Map}\biggl(\operatorname{colim}_{(c,x)\in\mathcal C_{/P}}h(c),Q\biggr).
\end{aligned}
$$
第二个等价用到了 $\operatorname{Map}(h(c),Q)\simeq Q(c)$。因此 $P\simeq\operatorname{colim}_{(h(c)\to P)}h(c)$。

**伴随关系.** 由逐点公式，$L(P)$ 是以 $\mathcal C_{/P}$ 为指标的各个 $F(c)$ 的余极限。由余极限的泛性质和脉函子的定义，有
$$
\begin{aligned}
\operatorname{Map}_{\mathcal E}(L(P),E)
&\simeq\lim_{(c,x)\in(\mathcal C_{/P})^{\mathrm{op}}}N_F(E)(c)\\
&\simeq\operatorname{Map}_{\operatorname{PSh}(\mathcal C)}(P,N_F(E)).
\end{aligned}
$$
因而 $L\dashv N_F$，$L$ 保持所有小余极限。

![沿 Yoneda 嵌入 h 得到左 Kan 延拓 L 及其右伴随 N_F。](#fig-2)
*沿 $h$ 限制 $L$ 得到 $F$。上面的等价对任意预层 $P$ 和对象 $E$ 都成立，因而 $N_F$ 是 $L$ 的右伴随。*

**自由余完备化.** 若 $G\colon\operatorname{PSh}(\mathcal C)\to\mathcal E$ 保持小余极限，把 $G$ 作用于 $P$ 的余极限分解便得到
$$
G(P)\simeq\operatorname{colim}_{(h(c)\to P)}G(h(c)).
$$
右边正是 $\operatorname{Lan}_h(G\circ h)$ 在 $P$ 处的值。所以这样的 $G$ 由它沿 $h$ 的限制决定。

**单纯生象的几何实现.** 取 $\mathcal C=\mathbb{\Delta}$，$\mathcal E=\mathsf{An}$，令 $F([n])$ 为标准拓扑单形 $\Delta^n$ 的同伦型。各个 $\Delta^n$ 都可缩，因而 $F$ 自然等价于常值单点函子。于是 $N_F(K)$ 等价于常值单纯生象 $\operatorname{const}K$，左伴随 $L$ 就是[[geometric-realization-simplicial|几何实现]]。

**经典拓扑空间的例子.** 若改用集合值预层和经典拓扑空间，令 $F([n])=\Delta^n$，相应的脉函子取值于单纯集。对拓扑空间 $Y$，它给出的就是奇异单纯集
$$
\operatorname{Sing}(Y)_n=\operatorname{Hom}_{\mathsf{Top}}(\Delta^n,Y).
$$

# Kan extension

A functor $F$ assigns sets $A$ and $B$ to the two objects of the discrete category $\{1,2\}$. The functor $u\colon\{1,2\}\to *$ sends both objects to a single point. To extend $F$ along $u$, which set should we assign to that point?

Whatever set $T$ we choose, restricting along $u$ gives $T$ at both objects. If $A$ and $B$ have different cardinalities, we cannot recover both. We can still compare them with $T$ by means of maps.

Giving maps from $A$ and $B$ to $T$ amounts to giving a single map from the coproduct $A\sqcup B$ to $T$. In the opposite direction, maps from $T$ to $A$ and $B$ amount to a map from $T$ to the product $A\times B$. The left Kan extension along $u$ assigns the coproduct to the point, and the right Kan extension assigns the product.

When we replace the discrete category by an arbitrary category, the comparison maps must also respect its morphisms. In other words, they must form a [[natural-transformation|natural transformation]].

## Definition

Fix functors $u\colon\mathcal C\to\mathcal D$ and $F\colon\mathcal C\to\mathcal E$. For any $G\colon\mathcal D\to\mathcal E$, write $u^*G=G\circ u$ for the restriction of $G$ along $u$. Mapping animae below are taken in the corresponding functor categories.

A **left Kan extension** of $F$ along $u$ consists of a functor $L=\operatorname{Lan}_u F\colon\mathcal D\to\mathcal E$ and a natural transformation $\eta\colon F\to u^*L$ such that the following map is an equivalence for every $G$.
$$
\begin{aligned}
\operatorname{Map}(L,G)&\xrightarrow{\sim}\operatorname{Map}(F,u^*G),\\
\widetilde\alpha&\longmapsto(u^*\widetilde\alpha)\circ\eta.
\end{aligned}
$$

![Restrict a transformation from L to G along u and compose with η.](#fig-1)
*For fixed $\alpha\colon F\to u^*G$, lifts $\widetilde\alpha$ together with a homotopy $(u^*\widetilde\alpha)\circ\eta\simeq\alpha$ form a contractible anima.*

A **right Kan extension** of $F$ along $u$ consists of a functor $R=\operatorname{Ran}_u F\colon\mathcal D\to\mathcal E$ and a natural transformation $\varepsilon\colon u^*R\to F$ such that the following map is an equivalence for every $G$.
$$
\begin{aligned}
\operatorname{Map}(G,R)&\xrightarrow{\sim}\operatorname{Map}(u^*G,F),\\
\beta&\longmapsto\varepsilon\circ(u^*\beta).
\end{aligned}
$$

## Examples

**Coproducts and products.** In the ordinary category $\mathsf{Set}$, mapping animae are discrete. Write $G(*)=T$ in the opening example. The two equivalences in the definition reduce to bijections
$$
\begin{aligned}
\operatorname{Hom}(L(*),T)&\cong\operatorname{Hom}(A,T)\times\operatorname{Hom}(B,T),\\
\operatorname{Hom}(T,R(*))&\cong\operatorname{Hom}(T,A)\times\operatorname{Hom}(T,B).
\end{aligned}
$$
With $L(*)=A\sqcup B$, the coproduct inclusions induce the first bijection. With $R(*)=A\times B$, the product projections induce the second. Since these bijections hold for every $T$, the two choices give the left and right Kan extensions, respectively.

**Extending from a point to an arrow.** Take $u\colon\{0\}\hookrightarrow[1]$ and let $F(0)=A$ be a two-element set. Every map $A\to B$ defines a functor that restricts to $F$. Which of these functors are Kan extensions? Consider
$$
L=(A\xrightarrow{\mathrm{id}}A),\qquad R=(A\longrightarrow *).
$$

For any $G=(X\xrightarrow{g}Y)$, a natural transformation from $L$ to $G$ or from $G$ to $R$ is a commutative square of the corresponding form below.

![The left square starts with a map from A to X and the right with a map from X to A. Dashed arrows are to be determined.](#fig-alt)
*On the left, commutativity forces the dashed arrow to be $g\circ a$. On the right, whatever $b$ is, there is only one map from $Y$ to a singleton.*

Each square has a unique completion, so $L$ and $R$ are the left and right Kan extensions, respectively. If $B$ has three elements, no map $A\to B$ is isomorphic to either arrow. Such a map satisfies neither universal property.

**Restricting after extension.** Now take $u\colon[1]\to *$ and let $F$ be the map $f\colon A\to B$ from a two-element set to a singleton. A natural transformation from $F$ to the constant functor at $T$ amounts to a map $b\colon B\to T$, since its component at $0$ must be $b\circ f$. Hence $L(*)\cong B$. Taking $b=\mathrm{id}_B$ gives $\eta$, whose component $\eta_0=f$ is not a bijection. Restricting the left Kan extension need not recover $F$.

**Induction and coinduction.** Let $G$ be a subgroup of $H$ and let $u\colon BG\to BH$ be the induced functor between one-object groupoids. A representation of $G$ over a field $k$ is a functor $V\colon BG\to\mathsf{Vect}_k$. Restriction along $u$ takes an $H$-representation to a $G$-representation. Its left and right adjoints give induction and coinduction, respectively.
$$
\begin{aligned}
\operatorname{Lan}_u V&\cong k[H]\otimes_{k[G]}V,\\
\operatorname{Ran}_u V&\cong\operatorname{Hom}_{k[G]}(k[H],V).
\end{aligned}
$$
On the induced representation, $H$ acts by left multiplication on $k[H]$. On the coinduced representation, the action comes from right multiplication via $(h\varphi)(x)=\varphi(xh)$.

Take $G=\{0\}$, $H=\mathbb Z$ and $k=V=\mathbb F_2$. The induced representation consists of finitely supported functions $\mathbb Z\to\mathbb F_2$ and is countable. The coinduced representation consists of all such functions without the support condition and is uncountable. Thus the two representations are not isomorphic.

## Properties

**Adjunctions.** When both extensions exist for every $F$, they give the left and right adjoints of precomposition $u^*$.
$$
\operatorname{Lan}_u\dashv u^*\dashv\operatorname{Ran}_u.
$$
Here $\eta$ and $\varepsilon$ are the components at $F$ of the unit of the first adjunction and the counit of the second.

**Pointwise computation.** To compute the value at $d\in\mathcal D$, first compare it with $F(c)$. Arrows $\alpha\colon u(c)\to d$ and $\beta\colon d\to u(c)$ give the respective composites
$$
\begin{aligned}
F(c)&\xrightarrow{\eta_c}L(u(c))\xrightarrow{L(\alpha)}L(d),\\
R(d)&\xrightarrow{R(\beta)}R(u(c))\xrightarrow{\varepsilon_c}F(c).
\end{aligned}
$$
As $(c,\alpha)$ varies over the comma category $(u\downarrow d)$, the first row gives a cocone with vertex $L(d)$. The second row gives a cone with vertex $R(d)$ indexed by the pairs $(c,\beta)$ in $(d\downarrow u)$.

![The maps into d on the left and out of d on the right form triangles with u(a).](#fig-comma)
*A morphism in either comma category includes $a\colon c\to c'$ and a homotopy making the corresponding triangle commute.*

If each $(u\downarrow d)$ is essentially small and the corresponding colimit exists for every $d$, taking these colimits gives the pointwise left Kan extension. Dually, if each $(d\downarrow u)$ is essentially small and the corresponding limits exist, they give the pointwise right Kan extension.
$$
\begin{aligned}
L(d)&\simeq\operatorname{colim}_{(c,\alpha)\in(u\downarrow d)}F(c),\\
R(d)&\simeq\lim_{(c,\beta)\in(d\downarrow u)}F(c).
\end{aligned}
$$

**Fully faithful functors.** If $u$ is fully faithful, $(c,\operatorname{id}_{u(c)})$ is terminal in $(u\downarrow u(c))$. The mapping anima from $(c',\alpha)$ to this object is contractible, since it is the fiber at $\alpha$ of the equivalence
$$
\operatorname{Map}_{\mathcal C}(c',c)\xrightarrow{\sim}
\operatorname{Map}_{\mathcal D}(u(c'),u(c)).
$$
Dually, $(c,\operatorname{id}_{u(c)})$ is initial in $(u(c)\downarrow u)$. At $d=u(c)$, both the colimit and the limit in the pointwise formulas are therefore given by $F(c)$. For pointwise extensions we obtain equivalences
$$
\eta\colon F\xrightarrow{\sim}u^*L,\qquad
\varepsilon\colon u^*R\xrightarrow{\sim}F.
$$

**Existence and preservation.** When $\mathcal C$ is small and $\mathcal D$ locally small, the comma categories above are essentially small. If $\mathcal E$ is cocomplete, the pointwise left Kan extension exists and any functor $H\colon\mathcal E\to\mathcal E'$ preserving small colimits preserves it. Dually, use completeness and preservation of small limits for right Kan extension. The universal property in the functor category alone does not ensure that the limits or colimits in the pointwise formulas exist.

## Connections

**Geometric realization and the core.** Left and right Kan extension along $\mathcal C\to *$ give the [[colimit|colimit]] and the [[limit|limit]] of a diagram. In particular, let $X_\bullet$ be the [[complete-segal-anima|complete Segal anima]] of a category $\mathcal A$, with $X_n=\operatorname{Fun}([n],\mathcal A)^\simeq$. Along $p\colon\mathbb{\Delta}^{\mathrm{op}}\to *$ we get the [[geometric-realization-simplicial|geometric realization]] and the [[core|core]]
$$
\operatorname{Lan}_p X_\bullet\simeq|\mathcal A|,\qquad\operatorname{Ran}_p X_\bullet\simeq\mathcal A^\simeq.
$$
Since $[0]$ is initial in $\mathbb{\Delta}^{\mathrm{op}}$, the limit on the right is $X_0=\mathcal A^\simeq$.

**Presheaves.** If $\mathcal C$ is small and $\mathcal E$ is locally small and cocomplete, left Kan extension along the Yoneda embedding $h\colon\mathcal C\hookrightarrow\operatorname{PSh}(\mathcal C)$ extends $F$ to a functor on presheaves preserving small colimits.

**Motivic pullback.** Let $f\colon T\to S$ be a morphism of quasi-compact quasi-separated schemes. Write $\mathsf{Sm}_S$ for the category of smooth $S$-schemes of finite presentation. Base change gives a functor
$$
b\colon\mathsf{Sm}_S\longrightarrow\mathsf{Sm}_T,\qquad X\longmapsto X\times_S T.
$$
View a motivic space $P$ over $S$ as an anima-valued presheaf. Its left Kan extension along $b^{\mathrm{op}}$, followed by [[motivic-localization|motivic localization]], gives the motivic space $f^*P$ over $T$.

## Supplements

### For a fixed functor, what is the right adjoint of its left Kan extension along Yoneda?

Let $\mathcal C$ be small and $\mathcal E$ locally small and cocomplete. Fix $F\colon\mathcal C\to\mathcal E$ and write $h$ for the Yoneda embedding. We seek a right adjoint to
$$
L=\operatorname{Lan}_h F\colon\operatorname{PSh}(\mathcal C)\to\mathcal E.
$$
Since $L(h(c))\simeq F(c)$, any right adjoint $N_F$ must satisfy
$$
\begin{aligned}
N_F(E)(c)&\simeq\operatorname{Map}(h(c),N_F(E))\\
&\simeq\operatorname{Map}_{\mathcal E}(F(c),E)
\end{aligned}
$$
by the Yoneda lemma and adjunction. The last expression defines a presheaf $N_F(E)$ and hence a functor $N_F$, the **nerve functor**. To verify the adjunction, we need to pass from representables $h(c)$ to arbitrary presheaves $P$.

**A presheaf as a colimit of representables.** Write $\mathcal C_{/P}=(h\downarrow P)$. By Yoneda, its objects $h(c)\to P$ correspond to points $x\in P(c)$. Since restrictions in $P$ reverse the direction of arrows in $\mathcal C$, $(\mathcal C_{/P})^{\mathrm{op}}$ identifies with the [[category-of-elements|category of elements]] $\operatorname{El}(P)$ of $P\colon\mathcal C^{\mathrm{op}}\to\mathsf{An}$.

A map $P\to Q$ picks a point in $Q(c)$ for each $(c,x)$, coherently with restriction. To express such a choice as a section, pull back the projection from $\operatorname{El}(Q)$ along $\pi\colon\operatorname{El}(P)\to\mathcal C^{\mathrm{op}}$.

![Pulling back the projection from El(Q) along the projection from El(P) gives q.](#fig-sections)
*The fiber of $q$ over $(c,x)$ is $Q(c)$. Composing a section with the top projection gives a functor $\operatorname{El}(P)\to\operatorname{El}(Q)$ over $\mathcal C^{\mathrm{op}}$.*

By straightening, these functors correspond to natural transformations $P\to Q$. On the other hand, $q$ classifies $Q\circ\pi$, so the anima of sections is the limit of this diagram. Thus
$$
\begin{aligned}
\operatorname{Map}(P,Q)
&\simeq\lim_{(c,x)\in(\mathcal C_{/P})^{\mathrm{op}}}Q(c)\\
&\simeq\operatorname{Map}\biggl(\operatorname{colim}_{(c,x)\in\mathcal C_{/P}}h(c),Q\biggr).
\end{aligned}
$$
The second equivalence uses $\operatorname{Map}(h(c),Q)\simeq Q(c)$. Hence $P\simeq\operatorname{colim}_{(h(c)\to P)}h(c)$.

**The adjunction.** By the pointwise formula, $L(P)$ is the colimit of the $F(c)$ indexed by $\mathcal C_{/P}$. The universal property of the colimit and the definition of the nerve functor give
$$
\begin{aligned}
\operatorname{Map}_{\mathcal E}(L(P),E)
&\simeq\lim_{(c,x)\in(\mathcal C_{/P})^{\mathrm{op}}}N_F(E)(c)\\
&\simeq\operatorname{Map}_{\operatorname{PSh}(\mathcal C)}(P,N_F(E)).
\end{aligned}
$$
Thus $L\dashv N_F$ and $L$ preserves all small colimits.

![Yoneda embedding h, left Kan extension L and right adjoint N_F.](#fig-2)
*Restricting $L$ along $h$ recovers $F$. The equivalence of mapping animae above identifies $N_F$ as the right adjoint of $L$ on all presheaves.*

**Free cocompletion.** If $G\colon\operatorname{PSh}(\mathcal C)\to\mathcal E$ preserves small colimits, applying $G$ to the presentation of $P$ as a colimit gives
$$
G(P)\simeq\operatorname{colim}_{(h(c)\to P)}G(h(c)).
$$
The right side is the value of $\operatorname{Lan}_h(G\circ h)$ at $P$. Thus the restriction of $G$ along $h$ determines $G$.

**Geometric realization of simplicial animae.** Take $\mathcal C=\mathbb{\Delta}$ and $\mathcal E=\mathsf{An}$. Let $F([n])$ be the homotopy type of the standard topological simplex $\Delta^n$. Each $\Delta^n$ is contractible, so $F$ is naturally equivalent to the constant point functor. Thus $N_F(K)$ is equivalent to the constant simplicial anima $\operatorname{const}K$, and its left adjoint $L$ is [[geometric-realization-simplicial|geometric realization]].

**Ordinary topological spaces.** For set-valued presheaves and ordinary topological spaces, take $F([n])=\Delta^n$. The nerve functor takes a space $Y$ to its singular simplicial set
$$
\operatorname{Sing}(Y)_n=\operatorname{Hom}_{\mathsf{Top}}(\Delta^n,Y).
$$

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[x=1cm,y=1cm,line cap=round,line join=round,
  every node/.style={font=\small},
  arr/.style={-{Stealth[length=4.5pt]},line width=0.7pt},
  two/.style={double,double distance=1.3pt,-{Implies[length=4.5pt]},line width=0.45pt,line cap=butt}]
  \node (C) at (0,2.4) {$\mathcal C$};
  \node (D) at (0,0) {$\mathcal D$};
  \node (E) at (4.1,2.4) {$\mathcal E$};
  \draw[arr] (C) -- node[left] {$u$} (D);
  \draw[arr] (C) -- node[above] {$F$} (E);
  \draw[arr,teal!65!black,line width=0.8pt] (D) -- node[pos=0.54,above,sloped] {$\operatorname{Lan}_u F$} (E);
  \draw[arr] (D) .. controls (1.95,-0.38) and (3.30,0.45) .. node[pos=0.56,below right] {$G$} (E);
  \draw[two,teal!65!black] (0.78,2.14) -- node[left=2pt] {$\eta$} (0.78,0.72);
  \draw[two,dashed,dash pattern=on 2.4pt off 1.6pt,red!62!black] (2.62,1.26) -- node[right=2pt] {$\tilde{\alpha}$} (2.62,0.58);
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzcd}[column sep=4.4em, row sep=3.0em]
\mathcal C \arrow[d, hook, "h"'] \arrow[dr, out=0, in=90, "F"] & \\
\operatorname{PSh}(\mathcal C) \arrow[r, shift left=1.5ex, "{L = \operatorname{Lan}_h F}"] \arrow[r, phantom, "\scriptstyle\bot"] & \mathcal E \arrow[l, shift left=1.5ex, "N_F"]
\end{tikzcd}
```

```tikz fig-alt
\begin{tikzcd}[column sep=2.7em,row sep=2em]
 A \arrow[r,"\mathrm{id}"]\arrow[d,"a"'] & A \arrow[d,dashed,"g a"] & {} & X \arrow[r,"g"]\arrow[d,"b"'] & Y \arrow[d,dashed] \\
 X \arrow[r,"g"'] & Y & {} & A \arrow[r] & *
\end{tikzcd}
```

```tikz fig-comma
\begin{tikzcd}[column sep=1.35em, row sep=1.8em]
u(c) \arrow[rr,"u(a)"] \arrow[dr,"\alpha"'] && u(c') \arrow[dl,"\alpha'"] & {} & {} & d \arrow[dl,"\beta"']\arrow[dr,"\beta'"] \\
& d && {} & u(c) \arrow[rr,"u(a)"'] && u(c')
\end{tikzcd}
```

```tikz fig-sections
\begin{tikzcd}[column sep=2.3em,row sep=2em]
 \operatorname{El}(P)\times_{\mathcal C^{\mathrm{op}}}\operatorname{El}(Q)
  \arrow[r,"\mathrm{pr}_2"] \arrow[d,"q"'] & \operatorname{El}(Q)\arrow[d,"\pi_Q"]\\
 \operatorname{El}(P)\arrow[r,"\pi"'] & \mathcal C^{\mathrm{op}}
\end{tikzcd}
```
