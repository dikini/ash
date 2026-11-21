# A short tour of Ash

> Three complete programs covering values, data, and continuations.

Page: https://dikini.github.io/ash/learn/tour/  
Authority: website-guidance  
Source revision: eb268c057262ababb7ef3df54cedee461a2e687d

This tour assumes you have written programs before. New to programming? Start with the [guided learning route](/ash/learn/#new-to-programming).



**Compiler checkpoint** These programs target Ash [ash-eff-base](https://github.com/dikini/ash-lang/tree/931aaebd2cf2ec874d705e8e6b61b6de6f67f814). The tool reports each program’s result and its type.



## Functions and values



An Ash module contains definitions. The entry module supplies `main`, and the tool evaluates `main ()`. Here, `double` takes an integer and returns an integer.



answer.ash



```ash
double : Int -> Int
double number = number + number

main : Unit -> Int
main () = double 21
```





```text
42 : Int
```





The signature sits above the definition. Function application supplies an argument without requiring parentheses: `double 21`. The entry function takes `Unit`, whose value is `()`.



## Data and patterns



A nominal data type names the possibilities. A reading is either missing or contains an integer. Equations follow those cases directly.



data.ash



```ash
type Reading =
    Missing
    | Measured(Int)

value_or : Int -> Reading -> Int
value_or fallback Missing = fallback
value_or fallback (Measured(value)) = value

main : Unit -> Int
main () = value_or 0 (Measured(42))
```





```text
42 : Int
```





`value_or` receives a fallback and a reading. `Missing` selects the fallback; `Measured` exposes its value. The compiler checks that the patterns cover the possible cases. Try changing `Measured(42)` to `Missing` and predict the new result.



## Continuations



A function can return the rest of a calculation as a continuation. Here, `prepare` takes a linear `Base` and returns a function that holds it until the caller supplies the extra value.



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





The returned function has type `linear (Int -> Int)`. Its caller must use it once on each normal path because it holds the base value. Here, the caller supplies `2`, and the continuation adds it to `40`.



## Try it yourself



[Build the pinned command-line tool](/ash/docs/install/), save one of these complete programs as `main.ash` in the cloned `ash-lang` directory, and run from that directory:



```
./target/debug/ash main.ash
```



In PowerShell, use `.\target\debug\ash.exe main.ash` instead.



Continue with [Study Ash](/ash/study/) for sustained lessons and exercises, or read the [language specification](https://github.com/dikini/ash-lang/blob/931aaebd2cf2ec874d705e8e6b61b6de6f67f814/spec/README.md) for precise rules. Check [current limitations](/ash/status/) before planning a larger project.
