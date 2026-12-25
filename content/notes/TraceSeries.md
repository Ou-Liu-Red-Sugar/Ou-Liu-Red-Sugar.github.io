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

Where does the circle in noncommutative $\mathrm{THH}(A)$ come from? Viewing categorical dimension as a natural transformation $\dim\colon F\Rightarrow G$ on small symmetric monoidal categories exposes a level gap that leads to Gestalten, where evaluation at the [universal dualisable object](/en/notes/the-circle-in-the-trace/#universal-point) gives $\operatorname{Aut}(\dim)\simeq S^1$. Specialising to $\mathrm{Mod}_A$ endows $\mathrm{THH}(A)$ with its circle action and identifies it equivariantly with $\int_{S^1}A$ via the [Morita category](/en/notes/the-circle-in-the-trace/#morita). Finally, the [Borel construction](/en/notes/the-circle-in-the-trace/#def-borel) on labelled closed bordisms and two-circle rotation compatibility single out the [universal trace](/en/notes/the-circle-in-the-trace/#universal-trace).

**[II. From Universal Dimension to Higher Traces](/en/notes/from-universal-dimension-to-higher-traces/)**

Once we have taken one trace, how can we take a second? Closing a [lax commutative square](/en/notes/from-universal-dimension-to-higher-traces/#square) twice in a symmetric monoidal $(\infty,2)$-category produces a double trace and a torus. When we iterate the universal trace in Gestalten, a [two-point counterexample](/en/notes/from-universal-dimension-to-higher-traces/#trace-domain) shows that taking a first trace need not preserve dualisability: either we [pull back stage by stage](/en/notes/from-universal-dimension-to-higher-traces/#successive-traces) for a fixed closing order, or we require full dualisability at the start to get order-independent $n$-fold traces via [trace stability](/en/notes/from-universal-dimension-to-higher-traces/#lem-trace-stability).

## Characters and local systems {#characters-and-local-systems}

**[III. Traces and Characters](/en/notes/characters-from-higher-traces/)**

Start by permuting three points. A loop $S^1\to BG$ picks out a conjugacy class in the [geometric trace](/en/notes/characters-from-higher-traces/#geometric-trace-to-character), and pushing it to vector spaces before taking the trace recovers the classical character; varying the base anima and target category gives [local systems](/en/notes/characters-from-higher-traces/#local-systems). Taking the [dimension of the category of local systems itself](/en/notes/characters-from-higher-traces/#character-circle-and-square) produces the free loop object $\mathbb 1[\mathcal L A]$ together with its loop rotation and character map, while base change yields the [free loop transfer](/en/notes/characters-from-higher-traces/#base-change-transfer-induction) and the induced character formula—using circle symmetry to separate two identical traces equal to $3$ for a sphere-spectrum local system on a three-sheeted cover.
