---
title: "Starting from the Trace in Linear Algebra"
slug: from-the-trace
date: 2026-12-25T00:00:00+08:00
lastmod: 2026-12-25T18:00:00+08:00
isCJKLanguage: false
math: true
traceSeries: true
draft: false
description: "How does one circle connect the trace of a matrix to free loop spaces and THH, and reappear in higher traces and characters of local systems?"
tags:
  - Categorical Trace
  - Higher Algebra
  - Representation Theory
categories:
  - Mathematics
ShowToc: true
TocOpen: false
comments: true
---

Connect the output of a linear map to its input and you get a number. Once the two ends meet, we can also keep track of how the resulting loop turns. What more can the trace tell us?

## Opening note {#opening}

**[From the Linear-Algebraic Trace to THH and TC](/en/notes/from-trace-to-thh/)**

Start with the trace of a matrix and pass to the categorical trace. [Intersecting the diagonal with itself](/en/notes/from-trace-to-thh/#trace-in-spans) gives the free loop space. [Taking the dimension of a category of right modules](/en/notes/from-trace-to-thh/#noncommutative-thh) gives topological Hochschild homology. A circle turns up in both calculations.

## Gestalten and traces {#gestalten-and-traces}

These two notes use the notation of [Bastiaan Cnossen’s notes on Gestalten](https://animarium.org/gestalten/).

**[I. The Circle in the Trace](/en/notes/the-circle-in-the-trace/)**

Write categorical dimension as a natural transformation $\dim\colon F\Rightarrow G$ across symmetric monoidal categories; the categorical level gap between $F$ and $G$ leads to Gestalten, where evaluation at the [universal dualisable point](/en/notes/the-circle-in-the-trace/#universal-point) yields $\operatorname{Aut}(\dim)\simeq S^1$. This intrinsic symmetry rules out loop reversal, endows noncommutative $\mathrm{THH}(A)$ directly with its circle action and equivariant Morita invariance via the [Morita category](/en/notes/the-circle-in-the-trace/#morita), and—once we label bordism circles and take the homotopy fibre of the [Borel construction](/en/notes/the-circle-in-the-trace/#def-borel)—singles out the [universal trace](/en/notes/the-circle-in-the-trace/#universal-trace).

**[II. From Universal Dimension to Higher Traces](/en/notes/from-universal-dimension-to-higher-traces/)**

Start from a [lax commutative square](/en/notes/from-universal-dimension-to-higher-traces/#square) in a symmetric monoidal $(\infty,2)$-category, where closing both pairs of opposite sides produces double traces and a torus. Iterating the universal trace in Gestalten hits a [two-point counterexample](/en/notes/from-universal-dimension-to-higher-traces/#trace-domain) under relative shifts where dualisability is lost: pulling back stage by stage at the exit carves out $\mathfrak U_n$ for a fixed closing order, whereas full dualisability at the entrance gives order-independent $n$-fold traces via [trace stability](/en/notes/from-universal-dimension-to-higher-traces/#lem-trace-stability).

## Characters and local systems {#characters-and-local-systems}

**[III. Traces and Characters](/en/notes/characters-from-higher-traces/)**

Start by permuting three points. A map $S^1\to BG$ picks a point in the [geometric trace](/en/notes/characters-from-higher-traces/#geometric-trace-to-character), and pushing it to complex vector spaces before taking the trace recovers the classical character; generalising the base anima and target category yields [local systems](/en/notes/characters-from-higher-traces/#local-systems). Without inserting a circle by hand, the [dimension of the local-system category itself](/en/notes/characters-from-higher-traces/#character-circle-and-square) produces the free-loop object $\mathbb 1[\mathcal L A]$ together with its loop rotation, while a lax square and an oriented cylinder cut out the global character descending through homotopy orbits. Base change along a map then yields the [free-loop transfer](/en/notes/characters-from-higher-traces/#base-change-transfer-induction) and the induced character formula, separating two identical $3$s on a three-sheeted cover over the sphere spectrum by circle symmetry.
