+++
order = 33
catalog_order = 76
related = ["category", "functor", "orthogonality-and-lifting", "yoneda-lemma", "static-object", "presentable-category"]
glossary = ["I:full subcategory"]
keywords = ["全子范畴", "反射满子范畴", "reflective subcategory", "replete full subcategory"]
tags = ["GRJX", "GVXG"]

[[references]]
author = "Rune Haugseng"
title = "Yet another introduction to ∞-categories"
url = "https://runegha.folk.ntnu.no/naivecat_web.pdf"
lang = "en"
locators = [{page = 39, locator = "Definition 2.6.1"}, {page = 201, locator = "Definition 10.4.3"}]
+++

# 满子范畴

设 $k$ 是域。在所有 $k$-向量空间中，只取有限维空间，任意两个有限维空间之间的线性映射仍然全部保留。这样得到的 $\mathsf{Vect}_k^{\mathrm{fd}}$ 就是 $\mathsf{Vect}_k$ 的满子范畴。若对同一批对象只保留同构，连从 $k$ 到零空间的线性映射也会丢掉。

## 定义

设 $\iota\colon\mathcal D\hookrightarrow\mathcal C$ 是子范畴的包含函子。若 $\iota$ 全忠实，即对任意 $X,Y\in\mathcal D$，下列映射都是等价，就称 $\mathcal D$ 为 $\mathcal C$ 的**满子范畴**。
$$
\operatorname{Map}_{\mathcal D}(X,Y)
\xrightarrow{\ \iota_{X,Y}\ }\operatorname{Map}_{\mathcal C}(\iota X,\iota Y).
$$
因此，所选对象之间的态射、态射之间的同伦和更高阶的相容数据也都保留了下来。

## 例子

**经典范畴.** 经典范畴的映射生象是静止的。对包含函子而言，全忠实性便是说所选对象之间的态射集不变。
$$
\operatorname{Hom}_{\mathcal D}(X,Y)=\operatorname{Hom}_{\mathcal C}(X,Y).
$$

**只保留同构.** 取有限维 $k$-向量空间范畴的群胚核 $\mathcal{D}' \subset \mathsf{Vect}_k^{\mathrm{fd}}$。对象没有变，但从 $k$ 到零空间 $0$ 的线性映射不可逆，所以
$$
\operatorname{Hom}_{\mathcal{D}'}(k, 0) = \varnothing \;\subsetneq\; \{0\} = \operatorname{Hom}_{\mathsf{Vect}_k^{\mathrm{fd}}}(k, 0),
$$
因而包含函子不全忠实，零空间在 $\mathcal{D}'$ 中也不再是终对象。

**仿射概形的点函子.** 把每个交换环 $A \in \mathsf{CRing}$ 送往其点函子 $\operatorname{Spec} A \coloneqq \operatorname{Hom}_{\mathsf{CRing}}(A, -)$，即将 $\mathsf{CRing}^{\mathrm{op}}$ 嵌入环函子范畴 $\operatorname{Fun}(\mathsf{CRing}, \mathsf{Set})$。[[yoneda-lemma|Yoneda 引理]]保证点函子之间的所有自然变换都唯一来自反向环同态。
$$
\operatorname{Nat}(\operatorname{Spec} B, \operatorname{Spec} A) \xrightarrow{\;\cong\;} (\operatorname{Spec} A)(B) = \operatorname{Hom}_{\mathsf{CRing}}(A, B),
$$
故仿射概形组成 $\operatorname{Fun}(\mathsf{CRing}, \mathsf{Set})$ 的满子范畴 $\mathsf{AffSch}$。

## 性质

**极限和余极限.** 设 $D\colon I\to\mathcal D$。在 $\mathcal C$ 中算出的极限若仍属于 $\mathcal D$，就可以在 $\mathcal D$ 中沿用。事实上，若 $\lim_I\iota D\simeq\iota M$，则对每个 $T\in\mathcal D$，由全忠实性，
$$
\begin{aligned}
\operatorname{Map}_{\mathcal D}(T,M)
&\simeq\operatorname{Map}_{\mathcal C}(\iota T,\iota M)\\
&\simeq\lim_{i\in I}\operatorname{Map}_{\mathcal C}(\iota T,\iota D(i))\\
&\simeq\lim_{i\in I}\operatorname{Map}_{\mathcal D}(T,D(i)).
\end{aligned}
$$
余极限也有同样的性质。但在大范畴中存在的余极限，在满子范畴中未必存在。

**有限维空间中的余积.** 在 $\mathsf{Vect}_k$ 中，可数无穷多个 $k$ 的直和 $\bigoplus_{n \in \mathbb{N}} k$ 是无穷维的。假设这些空间在 $\mathsf{Vect}_k^{\mathrm{fd}}$ 中有余积 $V$，记各个典范映射为 $u_n\colon k\to V$。由泛性质，对每个 $m$ 都有线性映射 $p_m\colon V\to k$ 满足 $p_mu_n=\delta_{mn}\operatorname{id}_k$。所以 $u_n(1)$ 线性无关，与 $V$ 有限维矛盾。由此也知包含函子没有左伴随。

**反射满子范畴.** 若 $\iota$ 有[[adjunction|左伴随]] $L$，就称 $\mathcal D$ 为反射满子范畴。此时余单位 $L\iota\to\operatorname{id}_{\mathcal D}$ 是等价。设 $M=\operatorname{colim}^{\mathcal C}_I\iota D$ 存在。由于 $L$ 保持余极限，有
$$
LM\simeq\operatorname*{colim}^{\mathcal D}_I L\iota D
\simeq\operatorname*{colim}^{\mathcal D}_I D.
$$

![从 M 到包含后对象的映射 g 沿单位经由反射对象分解，虚线表示所求的态射。](#fig-1)
*给定 $g$，分解包括 $\bar g$ 和同伦 $\iota\bar g\circ\eta_M\simeq g$。伴随性保证所有分解组成的生象可缩。*

若图表 $\iota D$ 在 $\mathcal C$ 中有极限，这个极限自动落在 $\mathcal D$ 的本质像中。事实上，$Z\in\mathcal C$ 属于这个像，恰好当对每个 $X$，沿单位预复合的映射
$$
\operatorname{Map}(\iota LX,Z)\longrightarrow\operatorname{Map}(X,Z)
$$
是等价。若 $Z\simeq\iota T$，这正是伴随性。反过来，取 $X=Z$，则 $\operatorname{id}_Z$ 给出 $r\colon\iota LZ\to Z$，使 $r\eta_Z\simeq\operatorname{id}_Z$。又因 $\iota LZ$ 也满足此条件，$\eta_Zr$ 与恒等态射沿 $\eta_Z$ 预复合后同伦，故二者同伦。这样 $Z\simeq\iota LZ$。

两个映射生象函子都保持极限，所以满足此条件的对象对极限封闭。

**对等价封闭的满子范畴.** 选取[[core|群胚核]] $\mathcal{C}^\simeq$ 的若干连通分支，保留这些对象之间的全部态射和高阶同伦，就得到一个对等价封闭的满子范畴 $\mathcal{D} \subseteq \mathcal{C}$。反过来，每个这样的满子范畴都由所选的分支决定。

**本质像.** 全忠实函子 $F\colon\mathcal D\to\mathcal C$ 反映等价，因为逆态射和两条逆律的同伦都可以沿映射生象的等价取回。任意全忠实函子 $F$ 在群胚核之间诱导的映射 $F^\simeq\colon\mathcal D^\simeq\to\mathcal C^\simeq$ 都是 $(-1)$-截断的，即每个纤维或为空，或可缩。

$F$ 给出 $\mathcal D$ 与其本质像的等价，其中本质像由所有等价于某个 $F(X)$ 的对象张成。若 $F$ 还本质满，它就是范畴等价。

## 关联

**层化.** 概形的点函子都是平展层。下图中每一层都保留了所选函子之间的全部自然变换。

![仿射概形、概形、平展层依次包含于交换环上的集合值函子范畴中，红色箭头指向平展层。](#fig-2)
*层化 $L$ 是平展层包含函子的左伴随。先取预层的余极限，再作层化，就得到层的余极限。*

**静止生象.** 在满子范畴中算出的余极限，回到大范畴中仍是余极限吗？考虑静止生象的包含 $\mathsf{Set}\hookrightarrow\mathsf{An}$。它有左伴随 $\pi_0$。取两点集 $S^0$，比较它到一点的两个映射在这两个范畴中的[[pushout|推出]]。

![两个方块的左上角为两点集，右上角和左下角都是一点。右下角分别是圆周和一点。](#fig-compare)
*左图在生象中作推出，右图在集合中作推出。对左图取 $\pi_0$ 就得到右图。*

一般地，任意[[presentable-category|可表现范畴]]都是某个生象预层范畴的可达反射满子范畴，至多相差范畴等价。

# full subcategory

Fix a field $k$. Restricting to finite-dimensional $k$-vector spaces leaves every linear map between such spaces available. This makes $\mathsf{Vect}_k^{\mathrm{fd}}$ a full subcategory of $\mathsf{Vect}_k$. Keeping just the isomorphisms between those same objects would lose even the linear map from $k$ to the zero space.

## Definition

A subcategory $\mathcal D$ of $\mathcal C$ is a **full subcategory** if its inclusion $\iota$ is fully faithful. This means that for every $X,Y\in\mathcal D$ the following map is an equivalence.
$$
\operatorname{Map}_{\mathcal D}(X,Y)
\xrightarrow{\ \iota_{X,Y}\ }\operatorname{Map}_{\mathcal C}(\iota X,\iota Y).
$$
This retains the homotopies between maps and all their higher coherences.

## Examples

**Ordinary categories.** Mapping animae in an ordinary category are discrete. An inclusion is therefore fully faithful precisely when the hom sets between the chosen objects are unchanged.
$$
\operatorname{Hom}_{\mathcal D}(X,Y)=\operatorname{Hom}_{\mathcal C}(X,Y).
$$

**Keeping only isomorphisms.** Let $\mathcal{D}' \subset \mathsf{Vect}_k^{\mathrm{fd}}$ be the core of the category of finite-dimensional $k$-vector spaces. It has the same objects, but the unique linear map from $k$ to $0$ is not invertible. Thus
$$
\operatorname{Hom}_{\mathcal{D}'}(k, 0) = \varnothing \;\subsetneq\; \{0\} = \operatorname{Hom}_{\mathsf{Vect}_k^{\mathrm{fd}}}(k, 0),
$$
so the inclusion is not full and $0$ is no longer terminal in $\mathcal{D}'$.

**Affine schemes as functors of points.** Sending each commutative ring $A \in \mathsf{CRing}$ to its point functor $\operatorname{Spec} A \coloneqq \operatorname{Hom}_{\mathsf{CRing}}(A, -)$ embeds $\mathsf{CRing}^{\mathrm{op}}$ into $\operatorname{Fun}(\mathsf{CRing}, \mathsf{Set})$. By the [[yoneda-lemma|Yoneda lemma]], every natural transformation between point functors arises uniquely from a ring homomorphism in the opposite direction.
$$
\operatorname{Nat}(\operatorname{Spec} B, \operatorname{Spec} A) \xrightarrow{\;\cong\;} (\operatorname{Spec} A)(B) = \operatorname{Hom}_{\mathsf{CRing}}(A, B),
$$
making affine schemes $\mathsf{AffSch}$ a full subcategory of set-valued functors on rings.

## Properties

**Limits and colimits.** Let $D\colon I\to\mathcal D$. A limit computed in $\mathcal C$ also works in $\mathcal D$ if it belongs to $\mathcal D$ up to equivalence. Indeed, if $\lim_I\iota D\simeq\iota M$, full faithfulness gives, for every $T\in\mathcal D$,
$$
\begin{aligned}
\operatorname{Map}_{\mathcal D}(T,M)
&\simeq\operatorname{Map}_{\mathcal C}(\iota T,\iota M)\\
&\simeq\lim_{i\in I}\operatorname{Map}_{\mathcal C}(\iota T,\iota D(i))\\
&\simeq\lim_{i\in I}\operatorname{Map}_{\mathcal D}(T,D(i)).
\end{aligned}
$$
The dual statement holds for colimits. A colimit that exists in the ambient category, however, may fail to exist in the full subcategory.

**Coproducts of finite-dimensional spaces.** The direct sum $\bigoplus_{n \in \mathbb{N}} k$ is infinite dimensional. To see that these copies of $k$ have no coproduct even internally in $\mathsf{Vect}_k^{\mathrm{fd}}$, suppose $V$ were one, with structure maps $u_n\colon k\to V$. For every $m$ the universal property would give a linear map $p_m\colon V\to k$ satisfying $p_mu_n=\delta_{mn}\operatorname{id}_k$. The vectors $u_n(1)$ would then be linearly independent, contradicting finite dimensionality. It follows that the inclusion has no left adjoint.

**Reflective subcategories.** A full subcategory is reflective if its inclusion $\iota$ admits a [[adjunction|left adjoint]] $L$. The counit $L\iota\to\operatorname{id}_{\mathcal D}$ is then an equivalence. Suppose $M=\operatorname{colim}^{\mathcal C}_I\iota D$ exists. Since $L$ preserves colimits,
$$
LM\simeq\operatorname*{colim}^{\mathcal D}_I L\iota D
\simeq\operatorname*{colim}^{\mathcal D}_I D.
$$

![The dashed arrow gives the factorization of g through the unit from M to the image of its reflection.](#fig-1)
*A factorization of $g$ consists of $\bar g$ and a homotopy $\iota\bar g\circ\eta_M\simeq g$. By adjunction the anima of factorizations is contractible.*

Limits of such diagrams in $\mathcal C$ automatically lie in the essential image of $\mathcal D$. Indeed, an object $Z\in\mathcal C$ lies in this image precisely when precomposition with the unit gives an equivalence for every $X$.
$$
\operatorname{Map}(\iota LX,Z)\longrightarrow\operatorname{Map}(X,Z).
$$
If $Z\simeq\iota T$, this follows from adjunction. Conversely, setting $X=Z$ lifts $\operatorname{id}_Z$ to a map $r\colon\iota LZ\to Z$ with $r\eta_Z\simeq\operatorname{id}_Z$. The condition holds for $\iota LZ$ too, so $\eta_Zr$ is homotopic to the identity since they agree after precomposition with $\eta_Z$. Thus $Z\simeq\iota LZ$.

Both mapping functors preserve limits, so objects satisfying the condition are closed under limits.

**Replete full subcategories.** Choose a union of connected components of the [[core|core]] $\mathcal{C}^\simeq$ and keep all morphisms and higher homotopies between the selected objects. This gives a replete full subcategory $\mathcal{D} \subseteq \mathcal{C}$, closed under equivalences. Every such subcategory is determined by the chosen components.

**Essential image.** A fully faithful functor $F\colon\mathcal D\to\mathcal C$ reflects equivalences, as one can lift an inverse and the homotopies witnessing both inverse laws along the equivalences of mapping animae. For any fully faithful $F$, the induced map $F^\simeq\colon\mathcal D^\simeq\to\mathcal C^\simeq$ on cores is $(-1)$-truncated, meaning that each fiber is empty or contractible.

$F$ identifies $\mathcal D$ with its essential image, the full subcategory spanned by the objects equivalent to some $F(X)$. If $F$ is also essentially surjective, it is an equivalence.

## Connections

**Sheafification.** The functor of points of a scheme is an étale sheaf. Each inclusion in the diagram retains all natural transformations between the selected functors.

![Affine schemes, schemes and étale sheaves are nested inside set-valued functors on rings. The red arrow points into the étale sheaves.](#fig-2)
*Sheafification $L$ is left adjoint to the inclusion of étale sheaves. Sheafifying a presheaf colimit gives the colimit of sheaves.*

**Discrete animae.** Does a colimit computed in a full subcategory remain a colimit in the ambient category? The inclusion $\mathsf{Set}\hookrightarrow\mathsf{An}$ of discrete animae has left adjoint $\pi_0$. Compare the [[pushout|pushouts]] of the two maps from the two-point set $S^0$ to a point.

![Both squares start from two maps from a two-point set to a point. Their pushouts are a circle and a point.](#fig-compare)
*The pushout on the left is taken in animae. Applying $\pi_0$ gives the pushout in sets on the right.*

More generally, every [[presentable-category|presentable category]] is equivalent to an accessible reflective full subcategory of a category of presheaves of animae.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[row sep=2.6em, column sep=3.4em]
\iota D(i) \arrow[r, "{\mathrm{in}_i}"] \arrow[dr, "{\widetilde{\mathrm{in}}_i}"'] & {\operatorname{colim}^{\mathcal{C}}_{i \in I} \iota D(i)} \arrow[d, "\eta_M"'] \arrow[dr, "{\forall\, g}"] & \\
& {\iota L(\operatorname{colim}^{\mathcal{C}}_{i \in I} \iota D(i))} \arrow[r, dashed, "{\iota \bar{g}}"'] & \iota T
\end{tikzcd}
```

```tikz fig-2 zh
\begin{tikzpicture}[>=stealth, scale=0.92]
  \draw[rounded corners=8pt, black!60, thick] (-0.45,-1.35) rectangle (7.9,1.6);
  \node[font=\footnotesize, text=black!80] at (6.38,1.22) {$\operatorname{Fun}(\mathsf{CRing}, \mathsf{Set})$};
  \draw[rounded corners=7pt, teal!65!black, thick, fill=teal!8] (-0.18,-1.08) rectangle (4.75,1.05);
  \node[font=\footnotesize, text=teal!65!black] at (4.1,0.72) {$\mathsf{Sh}_{\mathrm{et}}$};
  \draw[rounded corners=6pt, teal!65!black, thick, fill=white] (0.08,-0.8) rectangle (3.4,0.68);
  \node[font=\footnotesize, text=teal!65!black] at (2.82,0.38) {$\mathsf{Sch}$};
  \draw[rounded corners=5pt, teal!65!black, very thick, fill=teal!8] (0.34,-0.5) rectangle (2.1,0.35);
  \node[font=\footnotesize, text=teal!65!black] at (1.22,-0.075) {$\mathsf{AffSch}$};
  \draw[->, very thick, red!62!black] (6.9,-0.15) to[bend left=20] (4.4,-0.15);
  \node[font=\scriptsize, text=red!62!black] at (6.25,-0.78) {$\text{层化}\; L$};
  \fill[black!70] (7.02,-0.15) circle (1.8pt);
\end{tikzpicture}
```

```tikz fig-2 en
\begin{tikzpicture}[>=stealth, scale=0.92]
  \draw[rounded corners=8pt, black!60, thick] (-0.45,-1.35) rectangle (7.9,1.6);
  \node[font=\footnotesize, text=black!80] at (6.38,1.22) {$\operatorname{Fun}(\mathsf{CRing}, \mathsf{Set})$};
  \draw[rounded corners=7pt, teal!65!black, thick, fill=teal!8] (-0.18,-1.08) rectangle (4.75,1.05);
  \node[font=\footnotesize, text=teal!65!black] at (4.1,0.72) {$\mathsf{Sh}_{\mathrm{et}}$};
  \draw[rounded corners=6pt, teal!65!black, thick, fill=white] (0.08,-0.8) rectangle (3.4,0.68);
  \node[font=\footnotesize, text=teal!65!black] at (2.82,0.38) {$\mathsf{Sch}$};
  \draw[rounded corners=5pt, teal!65!black, very thick, fill=teal!8] (0.34,-0.5) rectangle (2.1,0.35);
  \node[font=\footnotesize, text=teal!65!black] at (1.22,-0.075) {$\mathsf{AffSch}$};
  \draw[->, very thick, red!62!black] (6.9,-0.15) to[bend left=20] (4.4,-0.15);
  \node[font=\scriptsize, text=red!62!black] at (6.25,-0.78) {$\text{sheafification}\; L$};
  \fill[black!70] (7.02,-0.15) circle (1.8pt);
\end{tikzpicture}
```

```tikz fig-compare
\begin{tikzcd}[column sep=1.6em,row sep=2em]
S^0 \arrow[r] \arrow[d] & * \arrow[d] & \phantom{x} & S^0 \arrow[r] \arrow[d] & * \arrow[d] \\
* \arrow[r] & S^1 \arrow[ul,phantom,"\ulcorner",very near start] & & * \arrow[r] & * \arrow[ul,phantom,"\ulcorner",very near start]
\end{tikzcd}
```
