# Sources, build records, and checkpoint updates

`sources.json` is the committed source configuration. It declares repository
URLs and requested refs, reference directories and routes, the study route,
renderer pins, and the compiler checkpoint used by website examples and claims.
Each documentation import uses the ref configured for its repository. To adopt
an upstream tag, verify it with `git ls-remote --tags`, then set `ref` to its full
commit SHA and `tag` to its name. For annotated tags, use the peeled commit.
The build fetches the SHA and displays the tag only for that revision. The
website compiler checkpoint and the Ash target declared by ash-doc have their
own pins.

`reference.archivedSpec` records retired specification fragments that historical
design notes still cite. When a listed fragment is absent from the current
specification, the site links to it at the archived revision.

The renderer archives and `vendor/renderers.json` retain evidence of packaged
runtime files. Their revisions must match the configuration. The build checks
installed runtime files against that evidence and records archive hashes.
`package-lock.json` continues to pin npm dependencies.

## Refresh documents locally

No website Git remote is required:

```sh
npm run docs:refresh -- --event milestone --reason "Ash milestone name"
```

Use `manual`, `milestone`, `release`, or `commit` for `--event`. The reason is
recorded as supplied; it does not declare a language release. The command runs
type checks, fetches and renders the configured documentation, builds Astro and
search, checks local links, and runs unit/publication tests. Add `--browser` to
run browser checks after installing Chromium, or select an installed Chrome:

```sh
CHROME_BIN=/usr/bin/google-chrome npm run docs:refresh -- \
  --event release --reason "Documentation refresh for release name" --browser
```

The result is `dist/`, including:

- `build-manifest.json`: exact input identities;
- `refresh-report.json`: completed checks and the SHA-256 of that manifest.

Failed checks stop the command. A prior refresh report is removed at startup;
a new success report is written only after every requested check passes.
Plain `npm run build` also emits a build manifest, without claiming that the
separate test commands ran.

Fresh study renders prepare the diagram renderers required by the book's
diagram jobs from the book's own `rendering/specimen.json` pins. Their bundles
are checked against the book's hashes. The book's checksum-verified npm lockfile
installs Mermaid, Puppeteer, and its pinned Chrome into the ignored tool cache.
Linux builds also need Poppler (`pdftocairo`) and Chrome system libraries; the
GitHub workflow installs these before building. Study renderer pins remain
independent of the website's packaged renderer pins.

## Advance the compiler checkpoint

Choose the milestone tag, release tag, or significant commit explicitly. First
inspect the proposed change:

```sh
npm run sources:pin -- --target checkpoint --ref TAG-OR-FULL-SHA \
  --reason "Adopt milestone name" --dry-run
```

Then apply it without `--dry-run`. The command resolves the ref from the
configured ash-lang repository, stores its full commit SHA, reads the committed
`rust-toolchain.toml`, records the reason, and clears `checkpoint.reviewed`.
Repeating the same resolved commit makes no change. Update the import's pin
separately if the reference should follow the same tag.

To resolve an existing local tag or commit without fetching, add
`--checkout /path/to/ash-lang`. This reads committed blobs and leaves that
checkout and its uncommitted files untouched.

```sh
npm run docs:refresh -- --event milestone --reason "Check new checkpoint" --browser
```

A pending checkpoint review automatically enables executable-example
verification. The refresh prepares a site-owned compiler checkout in
`.cache/ash-compiler/source`, installs the selected Rust toolchain, and checks
the examples against it. `--compiler-source /path/to/ash-lang` uses an existing
checkout instead; its HEAD and compiler inputs must match the selected pin.
Use `--verify-examples` to request this check even after review.

Review the status page, tour, installation instructions, and affected claims.
Fix examples or expectations only when the new checkpoint warrants those
changes. Set `checkpoint.reviewed` to the actual review date (`YYYY-MM-DD`)
after that review, then run a final refresh with `--verify-examples --browser`.
Review the Git diff and commit the configuration and any editorial changes.
Running examples successfully does not review narrative language claims.

Source references in site Markdown use explicit placeholders such as
`{{checkpoint.revision}}`, `{{checkpoint.label}}`, `{{checkpoint.toolchain}}`,
`{{checkpoint.reviewed}}`, `{{source.ash-lang}}`, `{{repository.ash-lang}}`, and
`{{route.spec}}` (with corresponding keys for the other reference collections).
They expand before Astro's native Markdown renderer runs, including in links
and installation commands. The configuration hash participates in Astro's
Markdown cache identity. Pending review is shown explicitly. Imported upstream
Markdown is not processed as a website template.

## Advance a renderer pin

`sources:pin` also accepts `--target railroad` or `--target sequent-md` with
the same ref, reason, checkout, and dry-run options. After selecting the commit,
build that renderer from its committed source and repackage the HTML runtime
using the [renderer update procedure](../vendor/README.md). The packaging
script requires the checkout to match the configured pin. Update npm's archive
integrity as described there, then build and test. Changing a renderer pin alone
does not silently substitute a new runtime.

## Inspect and reproduce a build

`build-manifest.json` records the website commit and dirty flag, configuration
and npm-lock hashes, Node version, requested and resolved documentation refs,
publication mappings, study compiler target and Quarto identity, renderer
provenance and archive hashes, compiler checkpoint, design-token hash, and the
refresh event/reason. It uses each import's resolved identity without fetching
moving refs a second time. Preparation from a different configuration is
rejected. The ordinary per-page source links and study snapshot remain available.

For a committed website checkout with matching configuration, dependencies,
and renderer archives, select both documentation commits from the manifest:

```sh
ASH_SPEC_REF=FULL-ASH-LANG-SHA ASH_DOC_REF=FULL-ASH-DOC-SHA npm run build
```

Replace the illustrative values with the recorded full commits. The compiler
checkpoint and study compiler target can differ. A manifest with `site.dirty`
set to `true` also requires retaining the local changes; its website commit
alone does not reconstruct those inputs. Exact inputs do not imply byte-identical
timestamps or output on every operating system.

## Later GitHub automation

The local commands are the future workflow entry points: rebuild the configured
sources, optionally propose an explicit pin change, run verification, then open
a draft PR containing the reviewed diff and build artifacts. The refresh command does
not create a PR, configure a remote, merge, or deploy.

Publication is a separate explicit local action: `npm run publish:pages` runs
the refresh with browser checks, prepares the Pages artifact, and pushes the
verified static output to `gh-pages`. `--prepared` skips rebuilding only when
the current clean source commit, manifest, verification receipt, and all
artifact file hashes still match. GitHub's branch deployment serves those files
without fetching upstream content or running tests.

After a website remote is configured, an upstream milestone/release job can
invoke a workflow through GitHub's
[repository dispatch event](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#repository_dispatch).
That workflow and its credentials must be configured in the destination
repository. Keep docs-only regeneration separate from advancing a reviewed
compiler or renderer pin.

## Routine website updates

Use `npm run update` after editing local Markdown in `content/`. It produces a
complete `dist/` artifact while reusing unchanged work:

- Verified reference publication and integrated study output are reused without
  fetching upstream. Missing caches, changed preparation inputs, changed source
  overrides, or altered output trigger preparation again.
- Astro's experimental incremental static build cache reuses dynamic pages whose
  body, metadata, source configuration and render dependencies are unchanged.
  Reference keys include group navigation and source revision. Static landing
  pages and collection listings still render each time, including additions,
  removals and changes in ordering.
- Pagefind output is restored only when the complete HTML set and indexing tool
  inputs match. Changed searchable pages currently trigger a full search index.
- Every update runs complete local link/anchor validation. Changed inputs run
  Astro diagnostics; unchanged inputs reuse the previous diagnostics and tests
  only when the publication and build context also match.
  Changes confined to local Markdown run page, discovery, link and release tests.
  The first update, shared code/configuration changes, and unknown inputs run the
  complete unit/content suite. Browser checks remain a separate explicit command.

The last successfully validated input snapshot determines the test scope;
failed updates do not advance it. Updates remove any existing full-refresh
receipt and never issue one. Publication still uses the full verified refresh
and its existing artifact-integrity checks.

`npm run build` continues fetching upstream and preparing both publications.
`npm run docs:refresh` and publication retain their full validation semantics.
Routine updates reuse the last prepared upstream revisions; they do not check
whether a configured branch moved. Use a full build/refresh when new upstream material
is intended. Explicit upstream environment overrides invalidate preparation;
a local `ASH_SPEC_SOURCE` disables publication reuse.

Stage timings and reuse decisions are printed and saved in
`.cache/update-build/last-run.json`. Publication and search receipts are kept in
`.cache/update-build/`; Astro's page cache is under `node_modules/.astro/`.
Preserve these directories in CI to obtain warm-build savings. Deleting either
cache is safe: the missing work is rebuilt. A full build still benefits from
Astro's page cache; `npx astro build --force` bypasses that page cache when
investigating rendering problems (it does not run the other pipeline stages).

The first implementation deliberately keeps discovery generation and global
link checking. These cover reverse references and removed fragment targets,
including links on unchanged pages, without maintaining a second link graph.
