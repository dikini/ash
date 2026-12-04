# A clear view of where Ash stands

> Implemented capabilities, bounded experiments, and the work still ahead.

Page: https://dikini.github.io/ash/status/  
Authority: website-guidance  
Source revision: 97d49ea7ce7e071873c09434a744638e6b77e422  
Updated: 2026-11-21

Ash is an evolving language with an executable implementation and a normative specification. This page records a reviewed snapshot.

The website examples use [ash-eff-base](https://github.com/dikini/ash-lang/tree/931aaebd2cf2ec874d705e8e6b61b6de6f67f814). The checkpoint review is recorded as 21 November 2026. The [specification at that revision](https://github.com/dikini/ash-lang/blob/931aaebd2cf2ec874d705e8e6b61b6de6f67f814/spec/README.md) governs the language claims below.

## Implemented and specified

- Functions, rank-1 polymorphism, nominal data, tuples, pattern matching, and checked coverage.
- Passive source modules with explicit imports, visibility, and re-exports.
- Interfaces, explicit implementation selection, higher-kinded parameters, and nominal wrappers.
- Linear and affine values and captures, explicit continuations, and checked lexical scope and state contracts.
- Managed storage for ordinary values and exact effect requirements for synchronous C calls on Linux x86-64 GNU.
- Hygienic expression macros, declaration macros, and derives for `type` and `newtype`.
- A command-line evaluator with human and JSON diagnostics, including English and Bulgarian presentation.

The [tour](/ash/learn/tour/) provides a small starting point. Consult the [specification](https://github.com/dikini/ash-lang/blob/931aaebd2cf2ec874d705e8e6b61b6de6f67f814/spec/README.md) and [tool guide](https://github.com/dikini/ash-lang/blob/931aaebd2cf2ec874d705e8e6b61b6de6f67f814/docs/tools/ash.md) for exact restrictions.

## Native calls

The native build supports a restricted C calling convention. Ash binding modules express resource checks and completion explicitly. The [tool guide](https://github.com/dikini/ash-lang/blob/931aaebd2cf2ec874d705e8e6b61b6de6f67f814/docs/tools/ash.md#building-an-executable) describes the supported inputs and target.

The [feature inventory](https://github.com/dikini/ash-lang/blob/931aaebd2cf2ec874d705e8e6b61b6de6f67f814/docs/project/implemented-features.md) records the implemented, deferred, and retired features with their evidence.

## Current boundaries

Polymorphism remains rank-1. This checkpoint retires implicit handlers, built-in cells, automatic cleanup, and the earlier worker runtime. Ordinary code expresses continuation and completion explicitly.

This website offers source-based setup and examples. It makes no stability, compatibility, performance, or production-readiness promise. Evaluate the specific facilities your program needs.

## Direction and research

Connecting programs with properties and evidence is a long-term goal. It should not be read as a claim that arbitrary Ash programs already carry machine-checked correctness proofs.

Follow [development updates](/ash/updates/) and the upstream [trajectory](https://github.com/dikini/ash-lang/blob/931aaebd2cf2ec874d705e8e6b61b6de6f67f814/docs/trajectory.md). Design notes explore possibilities; their existence does not mean the feature is accepted or implemented.

## Study material

[Study Ash](/ash/study/) shows the ash-doc revision and the compiler target declared by the lessons.
