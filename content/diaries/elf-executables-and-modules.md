---
title: "ELF executables and modules in Ash"
description: "Building a Linux x86-64 executable with LLVM and reusing checked Core and native modules."
author: "Vlado"
author_uri: "https://github.com/dikini"
draft: false
published: "2026-12-04"
updated: "2026-12-04"
topics:
  - compilation
  - modules
section: "Developer Diaries"
route: "diaries/elf-executables-and-modules"
---

<!-- Imported from https://github.com/dikini/ash-blog/blob/4befdfa6c7bea42a02738da0497dd733dd55ca99/entries/elf-executables-and-modules/index.md; section and route supplied by ash-site. -->

We can now compile an Ash program to an ELF executable. The standalone backend uses LLVM to generate machine code. For now, the target is GNU/Linux on x86-64. This is still a moving target.

## From Ash to an executable

Here is a program in two files. `answer.ash` exports a function that returns `42`.

```ash
pub answer : Unit -> Int
answer () = 42
```

`main.ash` imports the module and calls that function.

```ash
import answer as Answer

main : Unit -> Int
main () = Answer.answer ()
```

```sh
ash build --backend standalone --cache-dir ./cache --output ./program main.ash
./program  # 42 : Int
file ./program
```

Ash checks the source and lowers its typed Core to LLVM IR. LLVM turns that into object files, and the system linker produces the executable. `file` reports a 64-bit x86-64 ELF executable. [Standalone build documentation](https://github.com/dikini/ash-lang/blob/51df06d2ba4c7fef1e48e48cc5f0cd679c94caab/docs/tools/ash.md#standalone-llvm-builds)

## Reusing modules

In other news, we're working on how Ash checks and compiles modules separately. We now have checked Core modules and, for eligible modules in standalone builds, native object files.

**Core modules.** We can export the checked `answer` module as an `.ashm` file and use it to check and run `main.ash` with the original `answer.ash` moved aside.

```sh
ash export-core --module answer.ash --output answer.ashm main.ash
mv answer.ash answer.ash.saved
ash admit-core --prebuilt answer.ash answer.ashm main.ash  # 42 : Int
mv answer.ash.saved answer.ash
```

The export still carries the type `Unit -> Int`. Change the call to `Answer.answer true` and Ash rejects it, even when it reads the module from the `.ashm` file. [Core artifact documentation](https://github.com/dikini/ash-lang/blob/51df06d2ba4c7fef1e48e48cc5f0cd679c94caab/docs/tools/ash.md#explicit-core-artifacts)

**Native modules.** Run the same standalone build again with the same cache and both source files in place. The build reuses the two cached ELF objects and links them again. The build log reports `hits=2 codegen=0`. The compiler checks that the cached objects match the module contracts and target before linking. [Native module design](https://github.com/dikini/ash-lang/blob/51df06d2ba4c7fef1e48e48cc5f0cd679c94caab/docs/decisions/AD-0020-incremental-standalone-native-modules.md)
