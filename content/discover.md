---
title: "Meet Ash"
description: "A typed functional language connecting programs, behavior, and reasoning."
section: "Discover"
route: "discover"
updated: "2026-11-21"
---

Ash starts with functions and nominal data. It adds generics, interfaces, effect rows, and scoped resources. The language is under active development.

## Begin with a concrete program

The [short language tour](/learn/tour/) develops three complete programs. They show how to calculate a value, match the cases of a data type, and express the rest of a calculation as a continuation.

## Make relationships visible

An effect row records which native calls a computation requires. A continuation is an ordinary function whose type can require the caller to use it once. Scoped resource checking constrains where access can travel, including access captured in functions.

Interfaces describe required behavior. Explicit implementation selection determines the evidence supplied to constrained code. These are language mechanisms with precise rules, not promises that every program is correct.

Read the [specification overview]({{source.ash-lang}}/blob/{{checkpoint.revision}}/spec/README.md) for the exact model and the [status page](/status/) for its boundaries.

## Code and reasoning

Ash's longer-term goal is to connect executable programs with statements about their behavior, invariants, assumptions, and evidence. Ordinary computation, static guarantees, property checks, and proof-backed facts are part of that direction.

That ambition is broader than today's implemented language. Ash is not currently a general-purpose proof assistant. The project distinguishes accepted semantics, bounded experiments, and open research.

## Explore with the right expectations

Start with the [tour](/learn/tour/), [build the command-line tool](/docs/install/), or examine the [current capabilities and limitations](/status/). Researchers can follow the specification into the project's [design records]({{source.ash-lang}}/blob/{{checkpoint.revision}}/docs/design/README.md).
