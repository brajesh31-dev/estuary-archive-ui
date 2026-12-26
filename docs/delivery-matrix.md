# 📦 Estuary Archive UI — distribution and deployment matrix

This collection is delivered through intentionally separate runtime channels. A GitHub repository, live Pages site, public package in a GitHub registry, GitHub Release asset, CDN URL and a staged package on npm are distinct artifacts. Do not interchange their publication status.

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

The existing publicly verified GitHub Packages release is available through the [package page](https://github.com/brajesh31-dev/estuary-archive-ui/pkgs/npm/estuary-archive-ui) and the [0.1.0 preview release](https://github.com/brajesh31-dev/estuary-archive-ui/releases/tag/v0.1.0). The new 0.2.0 archive targets the expanded fourteen-control inventory and is only usable from a registry after its actual publication.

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
