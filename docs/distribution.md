# Distribution and installation channels

Estuary maintains one original code source and multiple distinct delivery channels. Each channel has its own independent verification. A staged package is not a published package, and a live gallery is not a registry artifact.

## Verified current baseline

- Source and gallery: 14 independent runtime modules in the exact verified baseline `990a1b91747705ad82f2d56fb7aeac634887678f`, with [Pages run 51876793128](https://github.com/brajesh31-dev/estuary-archive-ui/actions/runs/51876793128) completed successfully.
- Existing public GitHub package: [@brajesh31-dev/estuary-archive-ui v0.1.0](https://github.com/brajesh31-dev/estuary-archive-ui/pkgs/npm/estuary-archive-ui), containing the initial Tide Plot, Depth Sampler and Transect Picker.
- Existing GitHub preview release: [v0.1.0](https://github.com/brajesh31-dev/estuary-archive-ui/releases/tag/v0.1.0).
- v0.2.0 candidate: expanded 14-control original-code-only distribution. The verified personal npm.js scope `@brajesh31` and existing organization scope `@brajesh31-dev` candidate archives passed 46-entry baseline staging dry runs before handbook additions. The expanded developer-docs archive was also locally inspected with 76 allowlisted original code/developer-documentation entries for the organization npm scope; the final exact staging inventory must be checked again after the repository enhancement. Publication remains contingent on the separately authorized owner 2FA. Do not report them as public until exact registry readback confirms version.
- CDN: all fourteen immutable GitHub-backed jsDelivr paths were verified to return byte-identical source at the baseline commit. No npm publication is needed for this route.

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

## Channel C — existing public GitHub Packages

For one of the initial three controls:

~~~sh
npm install --registry=https://npm.pkg.github.com @brajesh31-dev/estuary-archive-ui@0.1.0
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

The same subpaths identify corresponding standalone modules in independently prepared candidate archives. For example, the planned personal scope uses import "@brajesh31/estuary-archive-ui/current-vane"; the existing GitHub v0.1.0 package does **not** contain Current Vane.

## Code-only packaging boundary

The developer manifest is private. A publication process may stage a separate, explicitly approved manifest for a particular registry/scope. That process must not accidentally publish from the source root or include excluded material. Runtime files consist of 14 self-contained JavaScript modules and declarations; permitted developer READMEs and architecture documentation, license and manifests are also included. The expected original fourteen-control baseline archive inventory was 46 files. After adding the handbook, npm dry-run of the private source developer manifest includes the new docs/README.md automatically (47 entries), while a separate expanded publication staging configuration may explicitly include additional approved API and handbook material. The final staged artifact needs its own exact allowlist verification.

Excluded material includes:

- Original fictional gallery hero and any separate artwork, gallery page and gallery CSS.
- Standalone component demo HTML and repository diagrams.
- Internal test tooling, workflow YAML, registry catalog and deployment artifacts.
- Credentials, local configuration, logs, environment files and unrelated records.

Package verification must inspect actual tarball inventory, not only a file glob. The package version in a published registry must match the intended scope, and archive content should be byte-checked against the source and documented exports. Runtime dependencies remain zero.

## Publication status and consumer migration

A maintainer should update this guide only after a channel's exact public listing/asset is verified. If npm submission waits for owner 2FA, retain the staged status and keep the direct source/CDN routes usable. If a scope fails authorization or a package/version already exists, stop that action and review the available approved path; do not switch accounts or providers to evade a denial.

Consumers can use the current source via a local file or immutable CDN independently from planned package publication. Once the intended package version is known public, install the exact version and verify the exported module path; do not upgrade automatically to an unverified version. See [releasing](releasing.md), [versioning](versioning.md) and [integration](integration.md).
