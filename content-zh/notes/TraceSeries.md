---
title: "从线性代数的迹出发"
slug: from-the-trace
date: 2026-12-25T00:00:00+08:00
lastmod: 2026-12-25T00:00:00+08:00
isCJKLanguage: true
math: true
traceSeries: true
draft: false
description: "同一个圆周，怎样从矩阵迹走进自由环路空间与 THH，又在高阶迹和群表示的特征标里出现？"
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

从两段区间出发，找出维数上的圆周作用。把[泛维数放到泛点上](/zh/notes/the-circle-in-the-trace/#universal-point)计算，能看出为什么旋转可以推广，倒走却不行。给圆加上标记，便得到[一次泛迹](/zh/notes/the-circle-in-the-trace/#universal-trace)。

**[二　从泛维数到高阶迹](/zh/notes/from-universal-dimension-to-higher-traces/)**

在一个圆上再标一条环，得到环面。把它剪成[一个方块](/zh/notes/from-universal-dimension-to-higher-traces/#square)，看看第一次取迹留下了哪支箭头。再用[两点集](/zh/notes/from-universal-dimension-to-higher-traces/#trace-domain)检验什么时候能继续取迹，最后算出[有序的 $n$ 重迹](/zh/notes/from-universal-dimension-to-higher-traces/#higher-trace)。

## 应用篇 {#application}

**[从高阶迹看特征标](/zh/notes/characters-from-higher-traces/)**

从三个点的置换算起。一条环给出一个值，[一个方块](/zh/notes/characters-from-higher-traces/#character-square)给出整支特征标。把它沿群同态[诱导](/zh/notes/characters-from-higher-traces/#induction)，得到[正交性与重数公式](/zh/notes/characters-from-higher-traces/#orthogonality)。回到 Gestalten，同一个标量函数环的[两组坐标](/zh/notes/characters-from-higher-traces/#character-coordinates)解释了特征标表能恢复什么。
