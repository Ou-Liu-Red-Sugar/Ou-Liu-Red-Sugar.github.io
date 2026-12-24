---
title: "Starting from the Trace in Linear Algebra"
slug: from-the-trace
date: 2026-12-25T00:00:00+08:00
lastmod: 2026-12-25T00:00:00+08:00
isCJKLanguage: false
math: true
traceSeries: true
draft: false
description: "How does one circle connect the trace of a matrix to free loops and THH, and reappear in higher traces and characters of group representations?"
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

Start with two intervals and find the circle action on dimension. [Evaluating the universal dimension at the universal point](/en/notes/the-circle-in-the-trace/#universal-point) explains why rotation generalises and reversal does not. A label on the circle singles out [the universal trace](/en/notes/the-circle-in-the-trace/#universal-trace).

**[II. From Universal Dimension to Higher Traces](/en/notes/from-universal-dimension-to-higher-traces/)**

A loop of loops gives a torus. Cut it into [a square](/en/notes/from-universal-dimension-to-higher-traces/#square) to see which arrow survives the first trace. [A two-point set](/en/notes/from-universal-dimension-to-higher-traces/#trace-domain) tests whether we can take another trace. We then construct [the ordered $n$-fold trace](/en/notes/from-universal-dimension-to-higher-traces/#higher-trace).

## Application {#application}

**[Characters from Higher Traces](/en/notes/characters-from-higher-traces/)**

Start by permuting three points. One loop gives a character value. [One square](/en/notes/characters-from-higher-traces/#character-square) gives the whole character. [Induction](/en/notes/characters-from-higher-traces/#induction) along a group homomorphism leads to [orthogonality and multiplicities](/en/notes/characters-from-higher-traces/#orthogonality). Back in Gestalten, [two coordinate systems](/en/notes/characters-from-higher-traces/#character-coordinates) on a single ring of scalar functions show how much we can recover from the character table.
