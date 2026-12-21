"""The brief proof of each result is also the text behind its graph nodes.
Keys after @ name the original local explanations in the annotated edition.
"""
import re
from html import escape

steps={
    'G7TH':(
        r'记 $W=\mathbb A^n\setminus\{0\}$，取基点 $(1,\ldots,1)$。因 $\mathbb A^n$ 可缩，由[[G4NW@shift|命题 1.4.8]] 得 $\mathbb A^n/W\simeq\Sigma W\simeq S^{2n,n}$。',
        r'令 $U=\mathbb P^n\setminus\{0\}$。对下列覆盖方块用[[G2RX@thom|引理 1.4.2]]，添不交基点，取水平余纤维，得 $\mathbb P^n/U\simeq\mathbb A^n/W$。[[cd:thom]]',
        r'径向投影把 $U$ 写成 $\mathcal O_{\mathbb P^{n-1}}(1)$ 的总空间。由[[G3FX@zero|推论 1.3.7]]，零截面 $\mathbb P^{n-1}\hookrightarrow U$ 是母题等价。',
        r'故 $\mathbb P^n/\mathbb P^{n-1}\simeq\mathbb P^n/U\simeq S^{2n,n}$。'),
    'G7QF':(
        r'用两张标准仿射坐标卡覆盖 $\mathbb P^1_S$，交叠为 $W=\mathbb G_m$。',
        r'取 $1\in W$ 为共同基点。由[[G2RX@line|引理 1.4.2]]，下列图表是带基点推出方块。[[cd:line]]',
        r'用 $1+u(z-1)$ 收缩两张坐标卡，得 $(\mathbb P^1,[1:1])\simeq *\sqcup_W *\simeq\Sigma W$。',
        r'沿 $u\mapsto[1:u]$ 换基点，故 $\mathbb T_S\simeq S^1\wedge(\mathbb G_m,1)=S^{2,1}$。'),
    'G4NW':(
        r'$n=1$ 时即 $\mathbb G_m=S^{1,1}$。设 $n\ge2$，记 $X=\mathbb A^{n-1}\setminus\{0\}$，$Y=\mathbb G_m$。',
        r'取共同基点 $(1,\ldots,1)$。由[[G2RX@puncture|引理 1.4.2]]，下列图表是带基点推出方块。[[cd:puncture]]',
        r'收缩仿射因子，得 $X\leftarrow X\times Y\to Y$ 的推出。把中项换成 $X\vee Y$，推出为一点。逐项取余纤维与作推出可交换，故原推出为 $\Sigma(X\wedge Y)$。',
        r'代入归纳假设 $X\simeq S^{2n-3,n-1}$，得 $\Sigma(X\wedge Y)\simeq S^{2n-1,n}$。'),
    'G2RX':(
        r'在预层中取 $P=U\sqcup_W V$。对每个 Nisnevich 层 $\mathcal F$，[[GB2H@descent|命题 1.1.8]] 给出 $\mathcal F(X)\simeq\mathcal F(U)\times_{\mathcal F(W)}\mathcal F(V)\simeq\operatorname{Map}(P,\mathcal F)$。',
        r'故 $P\to X$ 是局部等价。母题局部化保持推出，结论成立。',
        r'指标范畴 $\bullet\leftarrow\bullet\to\bullet$ 弱可缩，故有相容基点时可忘掉基点计算推出。'),
    'GP5X':(
        r'记 $L=L_{\mathbb A^1}$，$p\colon\mathcal F\times\mathbb A^1\to\mathcal F$。若 $\mathcal F$ 可表，$L(p)$ 按定义是等价。',
        r'一般地，把 $\mathcal F$ 写成可表预层的余极限。与 $\mathbb A^1$ 取积及 $L$ 都保持余极限，故 $L(p)$ 仍是等价。',
        r'由 $pi_0=pi_1=\mathrm{id}$ 得 $L(i_0)\simeq L(p)^{-1}\simeq L(i_1)$。',
        r'于是每个基本同伦 $H$ 都有 $L(Hi_0)\simeq L(Hi_1)$。沿同伦链逐次应用，$L$ 将同伦逆送到逆。')
}

def inline(text,math,volume=1):
    def build(m):
        if m[1]:return math(volume,m[1])
        key,role,label=m[2],m[3],m[4]
        return f'<a href="#{key}" data-reference="{role}">{escape(label)}</a>'
    return re.sub(r'\$([^$]+)\$|\[\[(G\w{3})@(\w+)\|([^\]]+)\]\]',build,text)
