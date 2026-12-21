"""Short proofs and their dependency diagrams for Volume I.

Each number points to a paragraph of this particular proof. A fork takes
its two adjacent inputs. For independent implications use separate arrows.
No attempt is made to infer an argument from paragraph boundaries.
"""
from edition import fork
from briefs import inline

steps = {
    'GKZY': (
        r'令 $x=\eta_X(\operatorname{id}_X)$。给定 $f\colon T\to X$，由 $\operatorname{id}_X\circ f=f$ 及自然性，$\eta_T(f)\simeq P(f)(x)$。',
        r'反过来，给定 $x\in P(X)$，令 $\eta_T^x(f)=P(f)(x)$。沿 $a\colon T^\prime\to T$ 拉回得 $P(fa)(x)$，一切相容性都来自 $P$ 的函子性。',
        r'在 $\operatorname{id}_X$ 处取值又得 $x$，故两构造互逆。沿 $u\colon X^\prime\to X$ 预复合对应于 $P(u)$，沿 $\beta\colon P\to Q$ 后复合对应于 $\beta_X$。'),
    'GMYE': (
        r'由[[GBS2@relative_spec|观察 4.3.7]]，相对 $\operatorname{Spec}$ 的仿射拉回都仿射。反之，若各 $Y_x$ 仿射，令 $\mathcal A_f(x)=\mathcal O(Y_x)$。拉回的复合律给出相容的同构 $\mathcal A_f(x_S)\simeq\mathcal A_f(x)\otimes_R S$，故 $\mathcal A_f$ 拟凝聚。',
        r'$x$ 上方的 $R$-点即 $Y_x$ 的截面，等价于 $R$-代数同态 $\mathcal A_f(x)\to R$。由[[GP5W@represent|定义 4.3.2]] 得 $Y\simeq\operatorname{Spec}_X(\mathcal A_f)$。',
        r'由[[G9ZB@affine_maps|推论 2.2.11]]，相对谱间的态射逐点给出反向代数同态。它们与基变换相容，合成拟凝聚代数同态。反过来逐点预复合即还原原态射，故全忠实。'),
    'GHSV': (
        r'在两仿射坐标卡的交叠处取 $x\in D_{A^\prime}(g)\subset D_A(f)\subset U\cap U^\prime$。在 $A_f$ 中写 $g=c/f^n$，则 $D_{A^\prime}(g)=D_A(fc)$ 是公共主开。',
        r'对 (1)，在基底的一份仿射开覆盖上检验 $P$。任意两份覆盖都可用公共主开加细。每张坐标卡拟紧，可取有限子覆盖，故限制与覆盖检验给出同一判断。',
        r'对 (2)，再用仿射坐标卡覆盖各原像。换到相容的两张新坐标卡，对应于 $A\to B$。逐点先缩靶，再缩源，均取与旧坐标卡公共的主开，得满足 $P$ 的 $A_a\to B_b$。',
        r'因 $a$ 在 $B_b$ 中可逆，$A\to B_b$ 仍满足 $P$。在源上取有限子覆盖，即得 $A\to B$ 满足 $P$。两种推广都由局部检验唯一确定。',
        r'取相容仿射坐标卡后，基变换与复合分别归结为环的张量积与环同态的复合，故相应的稳定性保留。'),
    'GEGL': (
        r'由 (1) 推 (2)。把子模拉回有限自由模。对 $N\subset A^n$，末坐标的像是理想，核是 $A^{n-1}$ 的子模。提升像的有限组生成元，再添上归纳所得的核的生成元即可。反向取模 $A$。',
        r'(2) 与 (3) 等价。余核总有限生成，(2) 保证核也有限生成。反之，含入正合，故 $N\subset M$ 是有限生成模间的映射 $M\to M/N$ 在该子范畴中的核。这里 $M$ 有限生成。',
        r'由 (2) 推 (4)。有限自由模到 $M$ 的满射有有限生成的核。',
        r'由 (4) 推 (1)。给 $A/I$ 取有限表现，记其中的满射为 $h\colon A^r\to A/I$。提升 $h$ 为 $\ell\colon A^r\to A$，取 $h(v)=1$。对 $a\in I$，有 $av\in\ker h$，故 $a=\ell(av)+a(1-\ell(v))$。于是 $I=\ell(\ker h)+A(1-\ell(v))$ 有限生成。',
        r'由 (1) 推 (5)。据[[GNNM@hilbert|注 2.6.9]]，有限变量多项式环仍为 Noether 环，故定义理想有限生成。',
        r'由 (5) 推 (1)。写 $A/I\simeq A[T_1,\ldots,T_n]/(g_1,\ldots,g_m)$，选 $c_i\in A$ 提升 $T_i$ 的像。将 $a\in I$ 写成 $g_j$ 的多项式线性组合，代入 $T=c$，即知 $g_j(c)\in I$ 生成 $I$。'),
    'GD3V': (
        r'若 $X$ 是 Noether 概形，在有限仿射开覆盖的各片上取理想升链的稳定指标，再取最大值即可。',
        r'反之，对既约闭子概形应用降链条件，由[[GTU2@closed_set|推论 8.1.7]] 知 $|X|$ 为 Noether 空间。',
        r'给定仿射开浸入 $j\colon U\hookrightarrow X$ 与 $U$ 上的理想升链 $J_i$，令 $\mathcal F_i=\mathcal O_U/\widetilde J_i$。对每个仿射开集 $V$，交集 $U\cap V$ 拟紧，可用 $V$ 的有限个主开覆盖。局部化保持有限乘积和等化子，故计算截面的层条件与局部化相容，$j_*\mathcal F_i$ 拟凝聚。',
        r'于是 $\ker(\mathcal O_X\to j_*\mathcal F_i)$ 定义闭子概形降链，依假设稳定。限制回 $U$ 即得 $J_i$ 稳定。各仿射坐标卡均为 Noether 概形，且 $X$ 拟紧，结论成立。'),
}

# When a conclusion needs both inputs, draw them as a fork. The last
# conclusion spans both columns and is also a link to its justification.
forks = {
    'GKZY': (
        (0, '恒等态射的像', r'$x=\eta_X(\operatorname{id}_X)$'),
        (0, '沿 $f$ 拉回', r'$f=\operatorname{id}_X\circ f$'),
        (0, '自然性决定取值', r'$\eta_T(f)\simeq P(f)(x)$'),
        (1, '从 $x$ 构造自然变换', r'$f\mapsto P(f)(x)$'),
        (2, '求值与构造互逆', r'$\operatorname{Map}(h_X,P)\simeq P(X)$')),
    'GMYE': (
        (0, '仿射拉回取函数环', r'$\mathcal A_f(x)=\mathcal O(Y_x)$'),
        (0, '基变换对应张量积', r'$R\to S$'),
        (0, '拟凝聚代数', r'$\mathcal A_f$'),
        (1, '截面给出代数同态', r'$\mathcal A_f(x)\to R$'),
        (1, '还原对象', r'$Y\simeq\operatorname{Spec}_X(\mathcal A_f)$'),
        (2, '逐点还原态射', '推论 2.2.11'),
        (2, '相对谱给出反等价', r'$\mathsf{CAlg}_X^{\operatorname{op}}\simeq\mathsf{Aff}_X$')),
}

# In a two-way criterion or a cycle each line is itself a logical edge.
# Preserve the direction and let the whole edge be a single touch target.
edges = {
    'GHSV': (
        (0, '两张仿射坐标卡', '公共主开', '在交叠里缩两次'),
        (1, '基底的两份覆盖', '同一判断', '取有限加细'),
        (2, '源与靶的旧坐标卡', r'$A_a\to B_b$', '先缩靶再缩源'),
        (3, r'$A_a\to B_b$', r'$A\to B$', '固定靶，在源上检验'),
        (4, '环同态的稳定性', '态射的稳定性', '取相容仿射坐标卡')),
    'GEGL': (
        (0, '(1) Noether 环', '(2) 子模有限生成', '对秩归纳，反向取模 $A$', '⇄'),
        (1, '(2) 子模有限生成', '(3) 正合子范畴', '取商映射的核', '⇄'),
        (2, '(2) 子模有限生成', '(4) 模有限表现', '取满射的核'),
        (3, '(4) 模有限表现', '(1) Noether 环', '把生成元换回 $1$'),
        (4, '(1) Noether 环', '(5) 代数有限表现', 'Hilbert 基定理'),
        (5, '(5) 代数有限表现', '(1) Noether 环', '代入 $T_i=c_i$')),
    'GD3V': (
        (0, 'Noether 概形', '闭子概形降链稳定', '取各片指标的最大值'),
        (1, '闭子概形降链稳定', '底空间 Noether', '只看既约结构'),
        (2, '仿射开集的交拟紧', r'$j_*\mathcal F_i$ 拟凝聚', '有限主开覆盖'),
        (3, '全局的闭子概形链', '每张坐标卡的理想链稳定', '限制回仿射坐标卡')),
}
uses = {
    'relative_spec':r'取仿射点 $x\colon\operatorname{Spec}(R)\to X$。观察 4.3.7 把相对谱沿 $x$ 的拉回认作通常的 $\operatorname{Spec}(\mathcal A(x))$，所以每个拉回都仿射。',
    'represent':r'定义 4.3.2 描述的正是 $x$ 上方的点。把定义里的代数取成 $\mathcal O(Y_x)$，一个 $R$-代数同态到 $R$ 就给出 $Y_x$ 的一个截面。',
    'affine_maps':r'对每个 $x$，两边都已拉回成通常的仿射概形。推论 2.2.11 把它们之间的态射换成反向环同态。原态射在 $X$ 上，故这些同态还与基变换相容。',
    'hilbert':r'若有限型代数写成 $A[T_1,\ldots,T_n]/I$，有限表现还缺的是 $I$ 的有限组生成元。Hilbert 基定理保证多项式环仍是 Noether 环，因而每个理想都有限生成。',
    'closed_set':r'给底空间的一条闭集降链，逐项取既约闭子概形。推论 8.1.7 保证包含关系保留，因此可以应用题设，再忘掉概形结构。'
}

def sources():
    for block in steps.values():
        yield from block
    for graph in (forks, edges):
        for rows in graph.values():
            for row in rows:
                yield from row[1:]
    yield from uses.values()

def render(tag, math):
    def write(s):
        return inline(s, math, 0)
    def edge(i, left, right, why, arrow='→'):
        return (f'<button type="button" data-node="{i}"><span>{write(left)}</span>'
                f'<span class="b-edge"><span>{write(why)}</span><b>{arrow}</b></span>'
                f'<span>{write(right)}</span></button>')
    if tag in edges:
        rows=edges[tag]
        graph='<div class="b-edges">'+''.join(edge(*r) for r in rows)+'</div>'
        hint='点一条箭头，查看这一步的证明。'
    else:
        rows=forks[tag]
        items=[]
        for pos,(n,head,subtitle) in enumerate(rows):
            cls=''
            if pos>0 and pos%2==0:
                final=pos==len(rows)-1
                items.append(fork(final))
                cls=' class="a-goal"' if final else ' class="a-result"'
            items.append(f'<button type="button" data-node="{n}"{cls}>{write(head)}<span>{write(subtitle)}</span></button>')
        graph='<div class="a-graph">'+''.join(items)+'</div>'
        hint='点一个节点，查看这一步的证明。'
    assert {r[0] for r in rows} == set(range(len(steps[tag]))),tag
    parts=''.join(f'<section data-step="{i}"><p>{write(para)}</p></section>' for i,para in enumerate(steps[tag]))
    notes=''.join(f'<template data-applied="{key}"><p>{write(body)}</p></template>'
                  for key,body in uses.items() if '@'+key+'|' in ''.join(steps[tag]))
    return f'''<div class="a-proof" hidden data-variants="{tag}">
      <div class="a-switch"><strong>证明</strong><div class="a-options" role="group" aria-label="证明读法">
        <button type="button" data-mode="original" aria-pressed="true">原书</button>
        <button type="button" data-mode="brief" aria-pressed="false">简洁版</button>
        <button type="button" data-mode="graph" aria-pressed="false">有向图</button>
      </div></div>
      <div class="a-map" data-graph hidden>
        <div class="a-muted"><span data-graph-hint>{hint}</span><button type="button" data-collapse-step hidden>收起这一步</button></div>
        {graph}
      </div>
      <div class="a-reading">{parts}</div>{notes}
    </div>'''
