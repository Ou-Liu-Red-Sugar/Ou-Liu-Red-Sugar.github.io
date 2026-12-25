---
title: "从线性代数的迹出发"
slug: from-the-trace
date: 2026-12-25T00:00:00+08:00
lastmod: 2026-12-25T18:00:00+08:00
isCJKLanguage: true
math: true
traceSeries: true
draft: false
description: "同一个圆周，怎样从矩阵迹走进自由环路空间与 THH，又在高阶迹和局部系的特征标里出现？"
tags:
  - 范畴迹
  - 高阶代数
  - 表示论
categories:
  - 数学
ShowToc: true
TocOpen: false
comments: true
---

把一个线性算子的输出接回输入，便得到一个数。若首尾相接成圈以后，连这圈回路怎样转动也一并记下来，迹还能告诉我们什么？

## 开篇 {#opening}

**[从线性代数的迹到拓扑 Hochschild 同调与 TC](/zh/notes/from-trace-to-thh/)**

从矩阵迹走到范畴迹。[对角的自交](/zh/notes/from-trace-to-thh/#trace-in-spans)算出自由环路空间，[右模范畴的维数](/zh/notes/from-trace-to-thh/#noncommutative-thh)算出拓扑 Hochschild 同调。两次计算里都有一个圆。

## Gestalten 与迹 {#gestalten-and-traces}

这两篇沿用 [Bastiaan Cnossen 的 Gestalten 讲义](https://animarium.org/gestalten/)的记号。

**[一　迹里的圆周](/zh/notes/the-circle-in-the-trace/)**

非交换 $\mathrm{THH}(A)$ 里的圆周从何而来？把范畴维数 $\dim$ 写成小对称幺半范畴上的自然变换，两端的范畴层级差引出 Gestalten，进而在[泛可对偶对象](/zh/notes/the-circle-in-the-trace/#universal-point)处算出 $\operatorname{Aut}(\dim)\simeq S^1$。将这一自同构群作用到 $\mathrm{Mod}_A$ 的维数上，便赋予 $\mathrm{THH}(A)$ 圆周作用，并经 [Morita 范畴](/zh/notes/the-circle-in-the-trace/#morita)将 $\mathrm{THH}(A)$ 与 $\int_{S^1}A$ 等变地等同；最后借带标记闭配边的 [Borel 构造](/zh/notes/the-circle-in-the-trace/#def-borel)与双圆旋转相容性，唯一确定[泛迹](/zh/notes/the-circle-in-the-trace/#universal-trace)。

**[二　从泛维数到高阶迹](/zh/notes/from-universal-dimension-to-higher-traces/)**

取完一次迹以后，怎样再取第二次迹？对称幺半 $(\infty,2)$-范畴中的[松交换方块](/zh/notes/from-universal-dimension-to-higher-traces/#square)经两次闭合给出二重迹与环面。在 Gestalten 中迭代泛迹时，[两点集的反例](/zh/notes/from-universal-dimension-to-higher-traces/#trace-domain)表明第一次取迹就可能丢掉可对偶性：要么按选定次序[逐层拉回](/zh/notes/from-universal-dimension-to-higher-traces/#successive-traces)定义域，要么预先要求完全可对偶，由[迹稳定性](/zh/notes/from-universal-dimension-to-higher-traces/#lem-trace-stability)给出与坐标次序无关的 $n$ 重迹。

## 特征标与局部系 {#characters-and-local-systems}

**[三　迹与特征标](/zh/notes/characters-from-higher-traces/)**

从三个点的置换表示算起。一条环路 $S^1\to BG$ 在[几何迹](/zh/notes/characters-from-higher-traces/#geometric-trace-to-character)里挑出一个共轭类，推到向量空间再取迹便是经典特征标；放宽底生象与目标范畴得到[局部系](/zh/notes/characters-from-higher-traces/#local-systems)。直接计算[局部系范畴自身的维数](/zh/notes/characters-from-higher-traces/#character-circle-and-square)，自由环路对象 $\mathbb 1[\mathcal L A]$ 连同圆周旋转与特征标映射一并出现；沿底生象映射作[自由环路转移](/zh/notes/characters-from-higher-traces/#base-change-transfer-induction)导出诱导特征标公式，并在三叶覆盖的球谱局部系上凭圆周对称区分两个相同的迹值 $3$。
