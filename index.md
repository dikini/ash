# Ash — Explore the language

> A statically typed functional language where types, effects, and resources are declared in the program. Read a complete program, take the tour, and explore the current implementation.

Page: https://dikini.github.io/ash/  
Authority: website-guidance  
Source revision: 97d49ea7ce7e071873c09434a744638e6b77e422

The Ash programming language

[In active development](/ash/status/)











An evolving functional language that pairs expressiveness with assurance. The types are the contract; the code must keep it.



[Take the language tour](/ash/learn/tour/)[Install Ash](/ash/docs/install/)



The command-line tool is currently built from source.







## A continuation used once



effects.ash



```ash
linear type Base = Base(Int)

prepare : Base -> linear (Int -> Int)
prepare base = fn(extra) {
    match base {
        Base(value) => value + extra
    }
}

main : Unit -> Int
main () = {
    let next = prepare(Base(40))
    next(2)
}
```





```text
42 : Int
```





`prepare` returns a function holding `40`. The caller uses it once, supplying `2`.

[Walk through this program](/ash/learn/tour/#continuations)









Discover



## Declared, not discovered



Data, requests, and resources shape the program.

[Discover the language](/ash/discover/)



Data types

Nominal data types define the possible cases. Generics and interfaces carry the expressiveness; local inference saves effort, and the type checker keeps it honest.





Effects and continuations

Effect rows declare native requirements. Ordinary functions express how a calculation continues and whether it can run again.





Scoped resources

Resource checking constrains where access can be used, including access captured by a function.











Learn



## Tour, Study, Specs



Twenty minutes, a course of study, or the final word — choose your depth.





[### Take the short tour Three complete programs covering functions, data, and continuations. Assumes some programming experience. Read the tour](/ash/learn/tour/)[### Study Ash Work through connected lessons and worked cases, beginning with values and functions. Open the study guide](/ash/study/)[### Read the specification Look up syntax, type checking, and semantics in the language reference. Open the reference](/ash/spec/)









Project status



## Working implementation. Ongoing research.







Ash has an executable implementation and a language specification. Connecting programs with properties and evidence remains a research goal. Stability and production readiness are not promised.

[Read the capabilities and limitations](/ash/status/)









Diaries



## Developer diaries



[4 December 2026 ### ELF executables and modules in Ash Building a Linux x86-64 executable with LLVM and reusing checked Core and native modules.](/ash/diaries/elf-executables-and-modules/)

By [Vlado](https://github.com/dikini)





[29 October 2026 ### Working on FFI in Ash Why FFI became the next development target, what it should enable, and why the work reaches into resources, effects, and type checking.](/ash/diaries/working-on-ffi/)

By [Vlado](https://github.com/dikini)





[23 October 2026 ### Exploring verification in Ash An introduction to propositions, evidence, and compile-time proof construction in Ash's emerging verification design.](/ash/diaries/exploring-verification/)

By [Vlado](https://github.com/dikini)



[Read developer diaries](/ash/diaries/)





Updates



## Latest update

[18 October 2026 ### A public home for an evolving language The first website version brings discovery, language status, and study entry points together.](/ash/updates/first-version/)[All updates](/ash/updates/)
