---
title: "A clear view of where Ash stands"
description: "Implemented capabilities, bounded experiments, and the work still ahead."
section: "Status"
route: "status"
updated: "2026-11-21"
---

Ash is an evolving language with an executable implementation and a normative specification. This page records {{checkpoint.reviewState}}.

The website examples use [{{checkpoint.label}}]({{source.ash-lang}}/tree/{{checkpoint.revision}}). The checkpoint review is recorded as {{checkpoint.reviewed}}. The [specification at that revision]({{source.ash-lang}}/blob/{{checkpoint.revision}}/spec/README.md) governs the language claims below.

## Implemented and specified

- Functions, rank-1 polymorphism, nominal data, tuples, pattern matching, and checked coverage.
- Passive source modules with explicit imports, visibility, and re-exports.
- Interfaces, explicit implementation selection, higher-kinded parameters, and nominal wrappers.
- Linear and affine values and captures, explicit continuations, and checked lexical scope and state contracts.
- Managed storage for ordinary values and exact effect requirements for synchronous C calls on Linux x86-64 GNU.
- Hygienic expression macros, declaration macros, and derives for `type` and `newtype`.
- A command-line evaluator with human and JSON diagnostics, including English and Bulgarian presentation.

The [tour](/learn/tour/) provides a small starting point. Consult the [specification]({{source.ash-lang}}/blob/{{checkpoint.revision}}/spec/README.md) and [tool guide]({{source.ash-lang}}/blob/{{checkpoint.revision}}/docs/tools/ash.md) for exact restrictions.

## Native calls

The native build supports a restricted C calling convention. Ash binding modules express resource checks and completion explicitly. The [tool guide]({{source.ash-lang}}/blob/{{checkpoint.revision}}/docs/tools/ash.md#building-an-executable) describes the supported inputs and target.

The [feature inventory]({{source.ash-lang}}/blob/{{checkpoint.revision}}/docs/project/implemented-features.md) records the implemented, deferred, and retired features with their evidence.

## Current boundaries

Polymorphism remains rank-1. This checkpoint retires implicit handlers, built-in cells, automatic cleanup, and the earlier worker runtime. Ordinary code expresses continuation and completion explicitly.

This website offers source-based setup and examples. It makes no stability, compatibility, performance, or production-readiness promise. Evaluate the specific facilities your program needs.

## Direction and research

Connecting programs with properties and evidence is a long-term goal. It should not be read as a claim that arbitrary Ash programs already carry machine-checked correctness proofs.

Follow [development updates](/updates/) and the upstream [trajectory]({{source.ash-lang}}/blob/{{checkpoint.revision}}/docs/trajectory.md). Design notes explore possibilities; their existence does not mean the feature is accepted or implemented.

## Study material

[Study Ash](/study/) shows the ash-doc revision and the compiler target declared by the lessons.
