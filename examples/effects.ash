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
