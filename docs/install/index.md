# Build Ash. Run a program.

> Install the command-line tool from an exact source checkpoint, then evaluate your first program.

Page: https://dikini.github.io/ash/docs/install/  
Authority: website-guidance  
Source revision: eb268c057262ababb7ef3df54cedee461a2e687d  
Updated: 2026-11-21

You need Git and a Rust toolchain managed by rustup. The repository's `rust-toolchain.toml` selects Rust 1.97.1. Cargo may download the selected toolchain and dependencies during the build.

These instructions target the website's examples. For ash-doc lessons, use [that study material's setup](/ash/study/) instead.

## Get the source

Clone with the public HTTPS URL, then select the [ash-eff-base checkpoint](https://github.com/dikini/ash-lang/tree/931aaebd2cf2ec874d705e8e6b61b6de6f67f814).

```sh
git clone https://github.com/dikini/ash-lang.git
cd ash-lang
git switch --detach 931aaebd2cf2ec874d705e8e6b61b6de6f67f814
cargo build --locked --bin ash
```

The executable is `target/debug/ash` (`target/debug/ash.exe` on Windows). Detaching at the checkpoint keeps the tool aligned with the programs shown on this site.

## Run a first program

In the cloned repository, save the following complete source in `main.ash`:

```text
main : Unit -> Int
main () = 42
```

In a Unix-like shell, run:

```sh
./target/debug/ash main.ash
```

In PowerShell, use `.\target\debug\ash.exe main.ash` instead. The tool reports:

```text
42 : Int
```

The `42` is the returned value; `Int` is its type. This output comes from the command-line tool.

## Continue exploring

Run the complete programs from the [tour](/ash/learn/tour/). In each case, give the tool the entry file's path. Relative module imports are resolved from source files; additional named module roots use `--root` options before the entry path.

The [pinned tool guide](https://github.com/dikini/ash-lang/blob/931aaebd2cf2ec874d705e8e6b61b6de6f67f814/docs/tools/ash.md) describes all options and diagnostic formats. If an example fails, compare the exact source and checkpoint before changing it.
