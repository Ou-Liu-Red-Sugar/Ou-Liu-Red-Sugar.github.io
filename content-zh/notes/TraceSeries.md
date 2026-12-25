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

把一个线性算子的输出接回输入，便得到一个数。若首尾相接以后，连这条闭弦怎样转动也一并记下来，迹还能告诉我们什么？

## 开篇 {#opening}

**[从线性代数的迹到拓扑 Hochschild 同调与 TC](/zh/notes/from-trace-to-thh/)**

从矩阵迹走到范畴迹。[对角的自交](/zh/notes/from-trace-to-thh/#trace-in-spans)算出自由环路空间，[右模范畴的维数](/zh/notes/from-trace-to-thh/#noncommutative-thh)算出拓扑 Hochschild 同调。两次计算里都有一个圆。

## Gestalten 与迹 {#gestalten-and-traces}

这两篇沿用 [Bastiaan Cnossen 的 Gestalten 讲义](https://animarium.org/gestalten/)的记号。

**[一　迹里的圆周](/zh/notes/the-circle-in-the-trace/)**

把取维数写成对称幺半范畴上的自然变换 $\dim\colon F\Rightarrow G$，两端的层级差引出 Gestalten，在[泛可对偶点](/zh/notes/the-circle-in-the-trace/#universal-point)上算出 $\operatorname{Aut}(\dim)\simeq S^1$。这套内蕴作用排除了自由环倒走，经 [Morita 范畴](/zh/notes/the-circle-in-the-trace/#morita)直接赋予非交换 $\mathrm{THH}(A)$ 圆周作用与等变 Morita 不变性；给配边圆添上标记并用 [Borel 构造](/zh/notes/the-circle-in-the-trace/#def-borel)取同伦纤维，便筛出[一次泛迹](/zh/notes/the-circle-in-the-trace/#universal-trace)。

**[二　从泛维数到高阶迹](/zh/notes/from-universal-dimension-to-higher-traces/)**

从对称幺半 $(\infty,2)$-范畴里的[松交换方块](/zh/notes/from-universal-dimension-to-higher-traces/#square)出发，两次封口给出二重迹与环面。回到 Gestalten 迭代一次泛迹时，相对移位下的[两点集反例](/zh/notes/from-universal-dimension-to-higher-traces/#trace-domain)暴露出可对偶性的丢失：按固定封口次序在出口逐层拉回得到 $\mathfrak U_n$，在入口要求完全可对偶则由[迹稳定性引理](/zh/notes/from-universal-dimension-to-higher-traces/#lem-trace-stability)给出与轴序无关的 $n$ 重迹。

## 特征标与局部系 {#characters-and-local-systems}

**[三　迹与特征标](/zh/notes/characters-from-higher-traces/)**

从三个点的置换算起。选定一条环 $S^1\to BG$ 在[几何迹](/zh/notes/characters-from-higher-traces/#geometric-trace-to-character)里挑出一个点，推到复向量空间再取迹便是经典特征标；放宽底生象与目标范畴得到[局部系](/zh/notes/characters-from-higher-traces/#local-systems)。不从外部塞入圆周，[局部系范畴自身的维数](/zh/notes/characters-from-higher-traces/#character-circle-and-square)直接算出自由环对象 $\mathbb 1[\mathcal L A]$ 与它的旋转，松交换方块与有向圆筒切出穿过同伦商的整支特征标；再沿底空间映射作[自由环转移](/zh/notes/characters-from-higher-traces/#base-change-transfer-induction)，便拼出诱导特征标公式，并在球谱的三叶覆盖上凭圆周对称分开两个相同的 $3$。
