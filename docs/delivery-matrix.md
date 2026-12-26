# 📦 Estuary Archive UI — distribution and deployment matrix

This collection is delivered through intentionally separate runtime channels. A GitHub repository, live Pages site, public package in a GitHub registry, GitHub Release asset, CDN URL and a staged package on npm are distinct artifacts. Do not interchange their publication status.

## Verified publication checkpoint — 26 December 2026

- All [15 GitHub Releases](https://github.com/brajesh31-dev/estuary-archive-ui/releases) for v0.2.0 were created at the same exact release commit `3e27eef982ae196863b0cd3910ad903fe3972e95` and have three assets: registry tarball, source/archive evidence and SHA-256 checksum. The two workflows completed successfully: [umbrella](https://github.com/brajesh31-dev/estuary-archive-ui/actions/runs/51881376206) and [independent components](https://github.com/brajesh31-dev/estuary-archive-ui/actions/runs/51881478082).
- [15 public GitHub Packages](https://github.com/brajesh31-dev?tab=packages&repo_name=estuary-archive-ui) verified from GitHub's public-visibility package filter: one umbrella and fourteen individual package names; code-only archives with original software and developer documentation.
- npm stage listings verified 30 submitted v0.2.0 previews, 15 per scope, by exact name/version and tarball hash at npm source `daab2d53bc6e77d6bfe8777e98d846ad5107a60f`. Registry validation and the separate owner approval determine public npm availability. No npm-backed CDN or final npm publication is claimed on this evidence.
- All 14 exact immutable GitHub CDN runtime modules were checked byte-for-byte at the baseline and npm-stage source checkpoints. The sole source branch remains main; [Discussions](https://github.com/brajesh31-dev/estuary-archive-ui/discussions) is enabled.

## Current verified source inventory

Fourteen original standalone native web controls are implemented at the source checkpoint used for the byte-verified CDN table below. The planned collection target of 99 is not a statement that all 99 controls are published. Each implemented control contains its own original vector rendering and scoped styles in one JavaScript runtime. Optional declaration and documentation files support integration but are not required at runtime.

| Channel | Meaning | Consumer |
| --- | --- | --- |
| GitHub source | Editable original code, design docs, tests and artwork provenance | Developers and maintainers |
| GitHub Pages | Verified interactive showcase and independent controls | Browser users |
| GitHub Packages | Original-code-only scoped npm package on the GitHub registry | Authenticated or public GitHub package consumers |
| GitHub Releases | Versioned immutable archive and verification evidence | Release reviewers and offline consumers |
| jsDelivr via GitHub | Immutable, individually loaded ES modules | CDN consumers |
| npm personal scope | Staged code-only package at @brajesh31 | npm consumers after maintainer approval |
| npm organization scope | Staged code-only package at @brajesh31-dev | npm consumers after maintainer approval |
| jsDelivr npm / unpkg | npm-based delivery of an actually published version | Consumers after npm approval |

## Stable copy-paste CDN imports

A GitHub commit is used instead of a floating branch to avoid changing a consumer's runtime unexpectedly. These fourteen exact module files were checked byte-for-byte against the verified source checkpoint:

```html
<script type="module" src="https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/tide-plot/index.js"></script>
<ea-tide-plot name="observation"></ea-tide-plot>
```

No other asset or runtime library is fetched by the control. Browsers require a suitable module-enabled environment. For deployments with restrictive content policies, host the same verified module on your own origin.

| Instrument | Immutable standalone delivery |
| --- | --- |
| Tide Plot | [Module](https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/tide-plot/index.js) |
| Depth Sampler | [Module](https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/depth-sampler/index.js) |
| Transect Picker | [Module](https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/transect-picker/index.js) |
| Survey Brush | [Module](https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/survey-brush/index.js) |
| Specimen Carousel | [Module](https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/specimen-carousel/index.js) |
| Current Vane | [Module](https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/current-vane/index.js) |
| Sample Divider | [Module](https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/sample-divider/index.js) |
| Sediment Strata | [Module](https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/sediment-strata/index.js) |
| Beacon Sequence | [Module](https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/beacon-sequence/index.js) |
| Ledger Seal | [Module](https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/ledger-seal/index.js) |
| Quadrat Counter | [Module](https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/quadrat-counter/index.js) |
| Station Comparator | [Module](https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/station-comparator/index.js) |
| Bubble Level | [Module](https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/bubble-level/index.js) |
| Field Timer | [Module](https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/field-timer/index.js) |

## Package and release lifecycle

```mermaid
flowchart TD
  A[Verified main commit] --> B[Pages browser + type tests]
  A --> C[Original-code-only archive check]
  C --> D[GitHub Packages preview]
  D --> E[GitHub Release archive and evidence]
  C --> F[npm personal stage]
  C --> G[npm organization stage]
  F --> H{Maintainer 2FA approval}
  G --> H
  H --> I[Public npm version]
  I --> J[npm-backed CDN and installation]
  A --> K[Immutable GitHub jsDelivr route]
```

Stage creation sends an exact version to npm for review. It may create a visible placeholder package, but the actual archive is not yet public. The account owner must explicitly approve the staged version through npm's normal verification process; staging is not a way to circumvent two-factor requirements.

## Install from the intended registry

The initial [0.1.0 preview release](https://github.com/brajesh31-dev/estuary-archive-ui/releases/tag/v0.1.0) is preserved. The [public GitHub Packages umbrella](https://github.com/brajesh31-dev/estuary-archive-ui/pkgs/npm/estuary-archive-ui) v0.2.0 and [corresponding release](https://github.com/brajesh31-dev/estuary-archive-ui/releases/tag/v0.2.0) now contain all 14 controls. The npm stages are independent and not yet public versions.

After the relevant npm staged version is approved, use the personal or organization package name:

```sh
npm install --registry https://registry.npmjs.org @brajesh31/estuary-archive-ui@0.2.0
npm install --registry https://registry.npmjs.org @brajesh31-dev/estuary-archive-ui@0.2.0
```

For GitHub Packages, the organization scope is the same spelling but the registry is different:

```sh
npm install --registry https://npm.pkg.github.com @brajesh31-dev/estuary-archive-ui@0.2.0
```

Authenticate only as required by the chosen registry. If your project sets an existing scoped registry, select the intended registry in that project, not through a global configuration override. Do not put tokens or personal credentials in a repository.

A module exposes a named package subpath rather than a required umbrella bundle. The package exports map links the optional declaration and exact runtime path.

```js
import "@brajesh31/estuary-archive-ui/tide-plot";
```

## Release verification checklist

1. Confirm actual main branch, current component count and no unresolved regressions.
2. Confirm the exact commit passed its own Pages browser/type tests and package integrity gate.
3. Confirm the package archive contains the approved original JavaScript, declaration and documentation paths only; no gallery photograph, unpublished modules, secrets, private configuration or lifecycle install scripts.
4. Compare CDN bytes against the source and retain archive hashes for the GitHub release.
5. Confirm registry namespace ownership, package version and staged ID separately. Mark npm status as staged until an authorized maintainer approves it.
6. Confirm GitHub package visibility and version, release tag and attached digest evidence.
7. Report failures as failures and do not overwrite a published version or manufacture an artificial success.

For the formal staging flow see [npm staged publishing](https://docs.npmjs.com/staged-publishing/) and for GitHub delivery syntax see [jsDelivr GitHub delivery](https://www.jsdelivr.com/?docs=gh).

## Independent component releases and registry packages

The umbrella bundle and individual component bundles are separate deliverables. Each individual package contains one exact dependency-free runtime, its matching declaration, component README, API contract, original-code license and package manifest (six entries). It has a root import rather than an umbrella subpath. All 14 independent GitHub package versions and release tags below were confirmed at 0.2.0 preview. Corresponding personal and organization npm versions were submitted to staging; do not mistake them for Public npm registry availability.

| Control | Personal npm name | Organization npm / GitHub package name | Independent release tag |
|---|---|---|---|
| Tide Plot | `@brajesh31/estuary-archive-ui-tide-plot` | `@brajesh31-dev/estuary-archive-ui-tide-plot` | `tide-plot-v0.2.0` |
| Depth Sampler | `@brajesh31/estuary-archive-ui-depth-sampler` | `@brajesh31-dev/estuary-archive-ui-depth-sampler` | `depth-sampler-v0.2.0` |
| Transect Picker | `@brajesh31/estuary-archive-ui-transect-picker` | `@brajesh31-dev/estuary-archive-ui-transect-picker` | `transect-picker-v0.2.0` |
| Survey Brush | `@brajesh31/estuary-archive-ui-survey-brush` | `@brajesh31-dev/estuary-archive-ui-survey-brush` | `survey-brush-v0.2.0` |
| Specimen Carousel | `@brajesh31/estuary-archive-ui-specimen-carousel` | `@brajesh31-dev/estuary-archive-ui-specimen-carousel` | `specimen-carousel-v0.2.0` |
| Current Vane | `@brajesh31/estuary-archive-ui-current-vane` | `@brajesh31-dev/estuary-archive-ui-current-vane` | `current-vane-v0.2.0` |
| Sample Divider | `@brajesh31/estuary-archive-ui-sample-divider` | `@brajesh31-dev/estuary-archive-ui-sample-divider` | `sample-divider-v0.2.0` |
| Sediment Strata | `@brajesh31/estuary-archive-ui-sediment-strata` | `@brajesh31-dev/estuary-archive-ui-sediment-strata` | `sediment-strata-v0.2.0` |
| Beacon Sequence | `@brajesh31/estuary-archive-ui-beacon-sequence` | `@brajesh31-dev/estuary-archive-ui-beacon-sequence` | `beacon-sequence-v0.2.0` |
| Ledger Seal | `@brajesh31/estuary-archive-ui-ledger-seal` | `@brajesh31-dev/estuary-archive-ui-ledger-seal` | `ledger-seal-v0.2.0` |
| Quadrat Counter | `@brajesh31/estuary-archive-ui-quadrat-counter` | `@brajesh31-dev/estuary-archive-ui-quadrat-counter` | `quadrat-counter-v0.2.0` |
| Station Comparator | `@brajesh31/estuary-archive-ui-station-comparator` | `@brajesh31-dev/estuary-archive-ui-station-comparator` | `station-comparator-v0.2.0` |
| Bubble Level | `@brajesh31/estuary-archive-ui-bubble-level` | `@brajesh31-dev/estuary-archive-ui-bubble-level` | `bubble-level-v0.2.0` |
| Field Timer | `@brajesh31/estuary-archive-ui-field-timer` | `@brajesh31-dev/estuary-archive-ui-field-timer` | `field-timer-v0.2.0` |

GitHub Packages versions are available now; once the exact npm staged package is separately approved, select the corresponding registry and install the one module, without needing the umbrella:

```sh
npm install --registry https://registry.npmjs.org @brajesh31/estuary-archive-ui-tide-plot@0.2.0
npm install --registry https://registry.npmjs.org @brajesh31-dev/estuary-archive-ui-tide-plot@0.2.0
npm install --registry https://npm.pkg.github.com @brajesh31-dev/estuary-archive-ui-tide-plot@0.2.0
```

```js
import "@brajesh31/estuary-archive-ui-tide-plot";
```

One-file GitHub-backed CDN delivery remains available regardless of these package versions. The per-control releases attach an independent tarball, its SHA-256 digest and source/artifact hash evidence. npm personal and organization versions remain subject to the separate staged-publication approval. The GitHub registry is independently verified, not interchangeable with npm.
