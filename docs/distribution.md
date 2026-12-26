# Distribution and installation channels

Estuary maintains one original code source and multiple distinct delivery channels. Each channel has its own independent verification. A staged package is not a published package, and a live gallery is not a registry artifact.

## Verified distribution checkpoint — 26 December 2026

- Source and gallery: 14 independent modules, final [Pages run 51881062775](https://github.com/brajesh31-dev/estuary-archive-ui/actions/runs/51881062775) successfully deployed exact release commit `3e27eef982ae196863b0cd3910ad903fe3972e95`.
- GitHub Packages: [15 public package names](https://github.com/brajesh31-dev?tab=packages&repo_name=estuary-archive-ui), including `@brajesh31-dev/estuary-archive-ui@0.2.0` and 14 standalone component packages, all original code-only. The prior v0.1.0 umbrella remains available (three control baseline).
- GitHub releases: [umbrella v0.2.0](https://github.com/brajesh31-dev/estuary-archive-ui/releases/tag/v0.2.0) plus 14 distinct component tags, all with checksum and source/hash evidence; see [delivery matrix](delivery-matrix.md).
- npm.js: all 30 staged submissions hash-verified against source `daab2d53bc6e77d6bfe8777e98d846ad5107a60f`. 15 personal and 15 organization. Explicit owner approval is still required before public npm installs.
- CDN: 14 immutable GitHub-backed jsDelivr URLs byte-identical at baseline and stage source; npm-backed CDN awaits public npm approval.

## Channel A — GitHub Pages live demos

Open [the gallery](https://brajesh31-dev.github.io/estuary-archive-ui/), or any standalone component's demo. Pages is deployed through GitHub Actions only after actual source, types and browser behavior verification. It includes the original gallery photo and demonstration files. Those assets are not registry package files.

## Channel B — immutable GitHub-backed jsDelivr

Pattern (pin the source commit, not the branch):

~~~text
https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/<slug>/index.js
~~~

For example:

~~~html
<script type="module"
  src="https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/current-vane/index.js">
</script>
<ea-current-vane></ea-current-vane>
~~~

Slug must be an implemented registry entry; see [API index](API-INDEX.md). Verify new pinned URLs against actual source bytes if the commit changes. This route serves GitHub source files and is not an npm CDN path. Do not claim npm-backed jsDelivr versions until the package is public and the exact CDN bytes have been checked.

## Channel C — verified public GitHub Packages

For the current fourteen-control umbrella or one independent component:

~~~sh
npm install --registry=https://npm.pkg.github.com @brajesh31-dev/estuary-archive-ui@0.2.0
npm install --registry=https://npm.pkg.github.com @brajesh31-dev/estuary-archive-ui-depth-sampler@0.2.0
~~~

~~~js
import "@brajesh31-dev/estuary-archive-ui/depth-sampler";
~~~

GitHub Packages is a different registry from npmjs.com. Configure the scoped registry as documented by GitHub; a registry authentication context may be required for package access. Do not place credentials in code, terminal examples, committed .npmrc, source archive or documentation. Confirm package visibility and version from the GitHub package page.

## Channel D — staged npm.js variants

When an owner-authorized npm publication is complete and independent registry verification confirms the exact version and scope, these are the planned installation commands:

~~~sh
# Planned personal package after confirmed publication:
npm install @brajesh31/estuary-archive-ui@0.2.0

# Planned organization package after confirmed publication:
npm install @brajesh31-dev/estuary-archive-ui@0.2.0
~~~

The organization scope is expected to match the original GitHub ownership, but the registry identity and authorization are distinct. Use the intended registry explicitly when preparing/publishing. npm 2FA, owner scope permission and package availability cannot be assumed from a local dry run.

The same subpaths identify corresponding standalone modules in independently prepared candidate archives. For example, the staged personal scope uses import "@brajesh31/estuary-archive-ui/current-vane"; the existing GitHub v0.1.0 package does **not** contain Current Vane.

## Code-only packaging boundary

The developer manifest is private. A publication process may stage a separate, explicitly approved manifest for a particular registry/scope. That process must not accidentally publish from the source root or include excluded material. Runtime files consist of 14 self-contained JavaScript modules and declarations; permitted developer READMEs and architecture documentation, license and manifests are also included. The expected original fourteen-control baseline archive inventory was 46 files. After adding the handbook, npm dry-run of the private source developer manifest includes the new docs/README.md automatically (47 entries), while a separate expanded publication staging configuration may explicitly include additional approved API and handbook material. The final 78-entry umbrella and 6-entry individual archives were independently verified; all 30 actual staged artifact hashes matched the submitted archives.

Excluded material includes:

- Original fictional gallery hero and any separate artwork, gallery page and gallery CSS.
- Standalone component demo HTML and repository diagrams.
- Internal test tooling, workflow YAML, registry catalog and deployment artifacts.
- Credentials, local configuration, logs, environment files and unrelated records.

Package verification must inspect actual tarball inventory, not only a file glob. The package version in a published registry must match the intended scope, and archive content should be byte-checked against the source and documented exports. Runtime dependencies remain zero.

## Publication status and consumer migration

A maintainer should update this guide only after a channel's exact public listing/asset is verified. If npm submission waits for owner 2FA, retain the staged status and keep the direct source/CDN routes usable. If a scope fails authorization or a package/version already exists, stop that action and review the available approved path; do not switch accounts or providers to evade a denial.

Consumers can use the current source via a local file or immutable CDN independently from planned package publication. Once the intended package version is known public, install the exact version and verify the exported module path; do not upgrade automatically to an unverified version. See [releasing](releasing.md), [versioning](versioning.md) and [integration](integration.md).
