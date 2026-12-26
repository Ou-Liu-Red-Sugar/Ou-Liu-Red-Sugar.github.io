+++
order = 29
catalog_order = 93
related = ["i-nilpotent-module", "ring-localization", "principal-open", "quasi-coherent-module", "equalizer"]
glossary = ["I:I-local module"]
tags = ["GPWM", "GAJN", "G9S5"]
+++

# I-局部模

设 $M$ 是 $\mathbb Z$-模，乘 $2$ 在 $M$ 上可逆。那么每个同态 $u\colon\mathbb Z\to M$ 都能唯一地延拓到 $\mathbb Z[1/2]$。事实上，$a/2^n$ 的像只能是方程 $2^n m=u(a)$ 的解，而这个解恰好存在且唯一。

这里的包含映射在使 $2$ 可逆后就成了同构。若把它换成有同样性质的同态 $h\colon P\to Q$，$h$ 未必是单射。此时给定 $u\colon P\to M$，我们仍可问，是否恰有一个 $v\colon Q\to M$ 使 $u=vh$？定义 $I$-局部模时，考察的是在 $I$ 中每个元素处分别局部化后都成为同构的 $h$。

## 定义

设 $R$ 是交换环，$I\subseteq R$ 是任意子集，$M$ 是经典 $R$-模。考虑在每个 $f\in I$ 处作[[ring-localization|局部化]]后都成为同构的同态 $h\colon P\to Q$。
$$
h_f\colon P_f\xrightarrow{\sim}Q_f\qquad(f\in I).
$$
若对每个这样的 $h$，沿 $h$ 预复合都给出双射
$$
h^*\colon\operatorname{Hom}_R(Q,M)\xrightarrow{\sim}\operatorname{Hom}_R(P,M),
$$
则称 $M$ 为 **$I$-局部模**。

![给定 h 和 u，存在唯一的 v 使三角形交换。](#fig-1)
*虚线表示 $u$ 在 $h^*$ 下唯一的原像。*

## 例子

**单个元素.** 取 $R=\mathbb Z$，$I=\{2\}$。令 $h$ 为 $\mathbb Z$ 上乘 $2$ 的映射。在 $\operatorname{Hom}_{\mathbb Z}(\mathbb Z,M)\cong M$ 下，$h^*$ 也是乘 $2$，所以 $M$ 若是 $\{2\}$-局部模，乘 $2$ 就必须可逆。

反过来，若乘 $2$ 可逆，$M$ 就是 $\mathbb Z[1/2]$-模。一般地，只要 $f\in I$ 且 $M$ 是 $R_f$-模，就有自然双射
$$
\operatorname{Hom}_R(P,M)\cong\operatorname{Hom}_{R_f}(P_f,M).
$$
右边沿同构 $h_f$ 预复合得到双射，所以 $M$ 是 $I$-局部模。

**去掉原点的仿射平面.** 取域 $k$，令 $R=k[x,y]$，$I=\{x,y\}$。$I$-局部模上是否必须能除以 $x$ 和 $y$？考虑由两个[[principal-open|主开集]]覆盖的开子概形 $U=D(x)\cup D(y)$。

![去掉原点的平面仍包含两条坐标轴上除原点外的点。](#fig-2)
*$D(x)\cup D(y)$ 只去掉原点。将 $x,y$ 同时求逆得到 $D(xy)$，此时两条坐标轴都被去掉了。*

在 $U$ 上粘合函数，只要求它们在交集 $D(xy)$ 上相等。在分式域 $k(x,y)$ 中，$R_x\cap R_y=R$，因为既能用 $x$ 的幂又能用 $y$ 的幂作分母的分式，约分后分母只能是常数。因而下图是拉回方块。

![两个局部化环中的元素在交叠处相等，当且仅当它们来自同一个多项式。](#fig-3)
*右下角是交集上的函数环，左上角是并集上的函数环。*

$R_x,R_y,R_{xy}$ 都是 $I$-局部模。给定 $u\colon P\to R$ 和定义中的 $h$，将 $u$ 分别与 $R\to R_x$、$R\to R_y$ 复合，所得同态都唯一地经由 $h$ 分解。这样得到的 $Q\to R_x$ 和 $Q\to R_y$ 限制到交集上就相等，因为 $u$ 在 $R_{xy}$ 中的分解也是唯一的。于是它们唯一地粘合成 $Q\to R$。这就证明了 $R$ 是 $I$-局部模，尽管 $x,y$ 都不可逆。

**不能延拓的恒等映射.** 仍取上例中的 $R,I$。理想 $J=(x,y)$ 嵌入 $R$，在 $x$ 和 $y$ 处分别局部化后都得到同构。若 $\operatorname{id}_J$ 能延拓为 $v\colon R\to J$，就有 $x=v(x)=xv(1)$，从而 $v(1)=1$，与 $1\notin J$ 矛盾。因此 $J$ 不是 $I$-局部模。

## 性质

**等价刻画.** 局部化是正合的，故每个 $h_f$ 都是同构，当且仅当 $\ker h$ 和 $\operatorname{coker}h$ 都是 [[i-nilpotent-module|$I$-幂零模]]，即在每个 $f\in I$ 处局部化后都为零。由此可得，$M$ 是 $I$-局部模当且仅当对所有 $I$-幂零模 $T$ 都有
$$
\operatorname{Hom}_R(T,M)=\operatorname{Ext}^1_R(T,M)=0.
$$
若 $M$ 是 $I$-局部模，取 $h\colon T\to0$ 即得第一项为零。对任意扩张
$$
0\longrightarrow M\xrightarrow{i} E\longrightarrow T\longrightarrow0,
$$
沿 $i$ 延拓 $\operatorname{id}_M$ 就得到 $i$ 的左逆，所以扩张分裂。这给出第二项为零。

反过来，$\operatorname{Hom}$ 的消失保证每个 $P\to M$ 在 $\ker h$ 上为零，因而给出 $\operatorname{im}h\to M$。由 $\operatorname{Ext}^1_R(\operatorname{coker}h,M)=0$，它能延拓到 $Q$。任意两个延拓之差都经由 $\operatorname{coker}h$ 分解，所以延拓唯一。

**有限覆盖.** 平面例子中用到的粘合对任意有限集 $I$ 都适用。令 $E_I(M)$ 为下列[[equalizer|等化子]]，两条箭头分别把第 $f$ 项和第 $g$ 项限制到 $D(fg)$。
$$
E_I(M)=\operatorname{Eq}\left(\prod_{f\in I}M_f\rightrightarrows\prod_{f,g\in I}M_{fg}\right).
$$
其中每个模 $M_f,M_{fg}$ 都是 $I$-局部模。由于 $\operatorname{Hom}_R(P,-)$ 和 $\operatorname{Hom}_R(Q,-)$ 都保持极限，沿 $h$ 预复合得到的逐项双射在取极限后仍为双射。因此 $E_I(M)$ 也是 $I$-局部模。

考察自然映射
$$
\eta_M\colon M\longrightarrow E_I(M),\qquad m\longmapsto(m/1)_{f\in I}.
$$
固定 $s\in I$。在 $s$ 处局部化与有限积、等化子交换。此时第 $s$ 项是 $M_s$，第 $f$ 项是 $M_{fs}$，相容条件要求后者的取值正好是前者的限制。故投影到第 $s$ 项就是 $(\eta_M)_s$ 的逆。

由定义，对每个 $I$-局部模 $N$，从 $M$ 到 $N$ 的同态都唯一地经由 $\eta_M$ 分解。这说明 $\eta_M$ 给出 $M$ 的 $I$-局部化，特别地，$M$ 是 $I$-局部模当且仅当 $\eta_M$ 是同构。

**无限覆盖.** 局部化未必与无限积交换。这时即便 $R$ 已是 $I$-局部模，上述等化子也可能更大。取
$$
R=\prod_{n\ge1}\mathbb Z/2^n\mathbb Z,\qquad I=\{2,e_1,e_2,\ldots\},
$$
其中 $e_n$ 为只在第 $n$ 个分量取值 $1$、其余分量为零的幂等元。每个 $R_{e_n}\cong\mathbb Z/2^n\mathbb Z$ 都是 $I$-局部模，所以它们的积 $R$ 也是。由于 $e_ne_m=0$（$m\ne n$）且 $2^ne_n=0$，这些主开集两两不交。因而
$$
E_I(R)=R[1/2]\times R,\qquad\eta_R(a)=(a/1,a).
$$
在第 $n+1$ 个分量中，$2^n$ 仍非零，所以 $R[1/2]\ne0$。于是 $(1,0)$ 不在 $\eta_R$ 的像中。

## 关联

**开集上的[[quasi-coherent-module|拟凝聚模]].** 设 $I$ 有限，$U=\bigcup_{f\in I}D(f)$。上述等化子计算 $\widetilde{M}|_U$ 的整体截面。限制与取整体截面给出互逆的等价
$$
\mathsf{Mod}_R^{I\text{-loc}}\simeq\operatorname{QCoh}(U).
$$

**余核的计算.** $I$-局部模范畴等价于模范畴对 $I$-幂零模所成子范畴的 Gabriel 商。因此，计算其中的余核时，要对模范畴中的余核再作 $I$-局部化。回到去掉原点的平面，考虑
$$
R^2\longrightarrow R,\qquad(a,b)\longmapsto ax+by.
$$
在经典 $R$-模范畴中，这条映射的像是 $J$，余核是 $R/J\cong k$。由于 $R/J$ 在 $x,y$ 处局部化后都为零，在 $I$-局部模范畴中，这条映射的余核为零，像是整个 $R$。

# I-local module

Let $M$ be a $\mathbb Z$-module on which multiplication by $2$ is invertible. Every homomorphism $u\colon\mathbb Z\to M$ then extends uniquely to $\mathbb Z[1/2]$. Indeed, the image of $a/2^n$ must be the unique solution of $2^n m=u(a)$.

The inclusion becomes an isomorphism upon inverting $2$. A map $h\colon P\to Q$ with the same property need not be injective. We can still ask whether each $u\colon P\to M$ factors uniquely as $vh$. For an $I$-local module we ask this question for all $h$ that become isomorphisms upon localizing separately at each element of $I$.

## Definition

Let $I$ be any subset of a commutative ring $R$. In the classical category of $R$-modules, consider maps $h\colon P\to Q$ such that
$$
h_f\colon P_f\xrightarrow{\sim}Q_f\qquad(f\in I),
$$
where the subscript denotes [[ring-localization|localization]]. An $R$-module $M$ is **$I$-local** if precomposition with each such $h$ gives a bijection
$$
h^*\colon\operatorname{Hom}_R(Q,M)\xrightarrow{\sim}\operatorname{Hom}_R(P,M),
$$
sending $v$ to $v\circ h$.

![Given h and u, there is a unique v making the triangle commute.](#fig-1)
*The dashed arrow is the unique preimage of $u$ under $h^*$.*

## Examples

**One element.** Take $R=\mathbb Z$ and $I=\{2\}$. If $h$ is multiplication by $2$ on $\mathbb Z$, then $h^*$ is multiplication by $2$ under $\operatorname{Hom}_{\mathbb Z}(\mathbb Z,M)\cong M$. It follows that $2$ must act invertibly on every $\{2\}$-local module.

Conversely, if $2$ acts invertibly, $M$ is a $\mathbb Z[1/2]$-module. More generally, for any $f\in I$ and any $R_f$-module $M$ we have a natural bijection
$$
\operatorname{Hom}_R(P,M)\cong\operatorname{Hom}_{R_f}(P_f,M).
$$
On the right, precomposition with the isomorphism $h_f$ is bijective. Hence $M$ is $I$-local.

**The punctured affine plane.** Let $k$ be a field, $R=k[x,y]$ and $I=\{x,y\}$. Must both $x$ and $y$ act invertibly on an $I$-local module? Consider the open subscheme $U$ covered by the two [[principal-open|principal opens]] $D(x)$ and $D(y)$.

![The punctured plane still contains both axes away from the origin.](#fig-2)
*The union $D(x)\cup D(y)$ omits only the origin. Inverting both $x$ and $y$ gives $D(xy)$, which omits both coordinate axes.*

To glue functions on $U$, we need only check agreement on $D(xy)$. Inside $k(x,y)$ we have $R_x\cap R_y=R$. A fraction admitting both a power of $x$ and a power of $y$ as denominator has constant denominator in lowest terms. Thus we have a pullback square.

![Two local fractions agree on the overlap exactly when they come from the same polynomial.](#fig-3)
*The lower right ring consists of functions on the intersection, the upper left of functions on the union.*

The modules $R_x,R_y,R_{xy}$ are all $I$-local. Given $u\colon P\to R$ and $h$ as in the definition, factor the two restrictions of $u$ through $Q$. The resulting maps from $Q$ agree in $R_{xy}$ because they give the same restriction of $u$ after precomposition with $h$. They therefore glue uniquely to a map $Q\to R$. Thus $R$ is $I$-local although neither $x$ nor $y$ is a unit.

**An identity that does not extend.** Keep $R$ and $I$ as above. The inclusion of the ideal $J=(x,y)$ in $R$ becomes an isomorphism after localizing at either $x$ or $y$. An extension $v\colon R\to J$ of $\operatorname{id}_J$ would satisfy $x=v(x)=xv(1)$, forcing $v(1)=1$ even though $1\notin J$. Hence $J$ is not $I$-local.

## Properties

**Equivalent characterization.** Localization is exact. Thus every $h_f$ is an isomorphism if and only if both $\ker h$ and $\operatorname{coker}h$ are [[i-nilpotent-module|$I$-nilpotent modules]], meaning that they vanish upon localization at each $f\in I$. It follows that $M$ is $I$-local if and only if every $I$-nilpotent module $T$ satisfies
$$
\operatorname{Hom}_R(T,M)=\operatorname{Ext}^1_R(T,M)=0.
$$
If $M$ is $I$-local, taking $h\colon T\to0$ gives the first vanishing. In any extension
$$
0\longrightarrow M\xrightarrow{i} E\longrightarrow T\longrightarrow0,
$$
extending $\operatorname{id}_M$ along $i$ gives a retraction of $i$, so the extension splits. This proves the second vanishing.

Conversely, the vanishing of $\operatorname{Hom}$ makes any map $P\to M$ zero on $\ker h$, so it induces a map $\operatorname{im}h\to M$. This extends to $Q$ since $\operatorname{Ext}^1_R(\operatorname{coker}h,M)=0$. Two extensions differ by a map factoring through $\operatorname{coker}h$, so the extension is unique.

**Finite covers.** The gluing argument for the punctured plane works for every finite set $I$. Form the [[equalizer|equalizer]]. The two arrows restrict the $f$-component and the $g$-component, respectively, to $D(fg)$.
$$
E_I(M)=\operatorname{Eq}\left(\prod_{f\in I}M_f\rightrightarrows\prod_{f,g\in I}M_{fg}\right).
$$
All the modules $M_f,M_{fg}$ are $I$-local. Both $\operatorname{Hom}_R(P,-)$ and $\operatorname{Hom}_R(Q,-)$ preserve limits, so the componentwise bijections induced by $h$ remain bijective after passage to the limit. Thus $E_I(M)$ is $I$-local.

Consider the natural map
$$
\eta_M\colon M\longrightarrow E_I(M),\qquad m\longmapsto(m/1)_{f\in I}.
$$
Fix $s\in I$. Localization at $s$ commutes with finite products and equalizers. The $s$-component is now in $M_s$, and compatibility forces the $f$-component in $M_{fs}$ to be its restriction. Projection onto the $s$-component therefore inverts $(\eta_M)_s$.

By definition, every map from $M$ to an $I$-local module $N$ factors uniquely through $\eta_M$. This makes $\eta_M$ the $I$-localization of $M$. In particular, $M$ is $I$-local exactly when $\eta_M$ is an isomorphism.

**An infinite cover.** Localization need not commute with infinite products. Even when $R$ is $I$-local, the equalizer can be larger. Take
$$
R=\prod_{n\ge1}\mathbb Z/2^n\mathbb Z,\qquad I=\{2,e_1,e_2,\ldots\},
$$
where $e_n$ has a $1$ in position $n$ and zeros elsewhere. Each $R_{e_n}\cong\mathbb Z/2^n\mathbb Z$ is $I$-local, hence so is their product $R$. Since $e_ne_m=0$ for $m\ne n$ and $2^ne_n=0$, the principal opens are pairwise disjoint. Thus
$$
E_I(R)=R[1/2]\times R,\qquad\eta_R(a)=(a/1,a).
$$
The $(n+1)$st component of $2^n$ is nonzero, so $R[1/2]\ne0$. Thus $(1,0)$ is missing from the image of $\eta_R$.

## Connections

**[[quasi-coherent-module|Quasi-coherent modules]] on an open set.** For finite $I$, put $U=\bigcup_{f\in I}D(f)$. The equalizer above computes the global sections of $\widetilde M|_U$. Restriction and global sections give inverse equivalences
$$
\mathsf{Mod}_R^{I\text{-loc}}\simeq\operatorname{QCoh}(U).
$$

**Computing cokernels.** The category of $I$-local modules is equivalent to the Gabriel quotient by the subcategory of $I$-nilpotent modules. To compute a cokernel in this quotient, apply $I$-localization to the module cokernel. Returning to the punctured plane, consider
$$
R^2\longrightarrow R,\qquad(a,b)\longmapsto ax+by.
$$
In the classical category of $R$-modules the image is $J$ and the cokernel is $R/J\cong k$. Since $R/J$ vanishes upon localization at either $x$ or $y$, the cokernel in the category of $I$-local modules is zero and the image is all of $R$.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[row sep=2em]
P\arrow[r,"h"]\arrow[dr,"u"']& Q\arrow[d,dashed,"{\exists!\,v}",teal!65!black]\\
&M
\end{tikzcd}
```
```tikz fig-2 zh
\begin{tikzpicture}[scale=1.0, >=Latex]
  % Open union U = D(x) \cup D(y)
  \fill[teal!8, rounded corners=5pt] (-3.15,-1.65) rectangle (3.15,1.65);
  \draw[teal!65!black, thick, rounded corners=5pt] (-3.15,-1.65) rectangle (3.15,1.65);
  \node[above, font=\small, text=teal!65!black] at (0,1.68) {$U = D(x) \cup D(y) = \mathbb{A}^2_k \setminus \{0\}$};
  % Axes inside U
  \draw[teal!65!black, thick] (-2.95,0) -- (-0.16,0);
  \draw[teal!65!black, thick] (0.16,0) -- (2.95,0);
  \node[above left, font=\scriptsize, text=teal!65!black] at (2.92,0.03) {$V(y)\setminus\{0\} \subset D(x)$};
  \draw[teal!65!black, thick] (0,-1.48) -- (0,-0.16);
  \draw[teal!65!black, thick] (0,0.16) -- (0,1.48);
  \node[right, font=\scriptsize, text=teal!65!black] at (0.06,1.22) {$V(x)\setminus\{0\} \subset D(y)$};
  % Top-left quadrant label for D(xy)
  \node[font=\small, text=teal!65!black!85] at (-1.60,0.92) {$D(xy) = D(x) \cap D(y)$};
  \node[font=\scriptsize, text=teal!65!black!85] at (-1.60,0.50) {$\text{（两条轴都去掉）}$};
  % Punctured origin V(x,y) = {(0,0)}
  \draw[red!62!black, very thick, fill=white] (0,0) circle (3.0pt);
  \draw[->, red!62!black, line width=0.75pt] (0.62,-0.56) -- (0.11,-0.10);
  \node[font=\small, text=red!62!black] at (1.52,-0.78) {$V(x,y) = \{(0,0)\}$};
  \node[font=\scriptsize, text=red!62!black] at (1.52,-1.18) {$\text{余维为 }2$};
\end{tikzpicture}
```

```tikz fig-2 en
\begin{tikzpicture}[scale=1.0, >=Latex]
  % Open union U = D(x) \cup D(y)
  \fill[teal!8, rounded corners=5pt] (-3.15,-1.65) rectangle (3.15,1.65);
  \draw[teal!65!black, thick, rounded corners=5pt] (-3.15,-1.65) rectangle (3.15,1.65);
  \node[above, font=\small, text=teal!65!black] at (0,1.68) {$U = D(x) \cup D(y) = \mathbb{A}^2_k \setminus \{0\}$};
  % Axes inside U
  \draw[teal!65!black, thick] (-2.95,0) -- (-0.16,0);
  \draw[teal!65!black, thick] (0.16,0) -- (2.95,0);
  \node[above left, font=\scriptsize, text=teal!65!black] at (2.92,0.03) {$V(y)\setminus\{0\} \subset D(x)$};
  \draw[teal!65!black, thick] (0,-1.48) -- (0,-0.16);
  \draw[teal!65!black, thick] (0,0.16) -- (0,1.48);
  \node[right, font=\scriptsize, text=teal!65!black] at (0.06,1.22) {$V(x)\setminus\{0\} \subset D(y)$};
  % Top-left quadrant label for D(xy)
  \node[font=\small, text=teal!65!black!85] at (-1.60,0.92) {$D(xy) = D(x) \cap D(y)$};
  \node[font=\scriptsize, text=teal!65!black!85] at (-1.60,0.50) {$\text{(both axes removed)}$};
  % Punctured origin V(x,y) = {(0,0)}
  \draw[red!62!black, very thick, fill=white] (0,0) circle (3.0pt);
  \draw[->, red!62!black, line width=0.75pt] (0.62,-0.56) -- (0.11,-0.10);
  \node[font=\small, text=red!62!black] at (1.52,-0.78) {$V(x,y) = \{(0,0)\}$};
  \node[font=\scriptsize, text=red!62!black] at (1.52,-1.18) {$\text{codimension }2$};
\end{tikzpicture}
```

```tikz fig-3
\begin{tikzcd}
R\arrow[r,"\iota_x"]\arrow[d,"\iota_y"']\arrow[dr,phantom,"\lrcorner",very near start]& R_x\arrow[d,"\iota_y"]\\
R_y\arrow[r,"\iota_x"']&R_{xy}
\end{tikzcd}
```
