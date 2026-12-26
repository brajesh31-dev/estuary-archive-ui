# Versions and compatibility

## Source snapshot is not publication

The current source and Pages gallery contain 14 independently verified controls. The original public GitHub release/package v0.1.0 contains the first three controls. The expanded v0.2.0 candidate is distinct. A private development manifest, local tarball or staged registry manifest is not a published registry version.

A source commit provides reproducibility. A Pages workflow proves the gallery was deployed at a tested commit. A package registry version proves a particular archive exists under a scoped package; a GitHub release tag identifies a source snapshot and optional assets. Treat these independently.

## Version conventions

Use an explicit version in candidate manifests and a clear preview label in release notes while the collection is immature. The historical target99 is not a semver version and is never advertised as complete. A minor version may introduce new independently registered components; a patch version should fix behavior or documentation without intentionally changing the public contract. A major compatibility change deserves a deliberate migration guide and version plan.

The public contract includes the registered tag, documented observed attributes, value shape and normalization, documented form behavior, host events, exported subpath, and declaration API. Presentation details such as internal class names, literal SVG path data, exact CSS timing, and undocumented shadow structure are not stable APIs. The original runtime remains one file per component.

## Compatibility checklist

Before updating a control, identify the current published scope. Compare the actual exported declarations and runtime value behavior, then test the documented edge cases. Do not silently remove a supported key or change the interpretation of an attribute. Add a migration note if a serialized snapshot changes.

Do not load conflicting versions of the same registered tag into one browser document. Native registration accepts one definition per tag; a registration guard avoids a duplicate error but is not a version negotiation mechanism. Use independent iframes or a carefully designed migration boundary if genuinely necessary.

## Registry scope and CDN pinning

Keep original-code-only packages under the authorized scopes. The initial public GitHub package uses the organization scope and its own GitHub registry. npm.js personal and organization scopes are staged separately; owner 2FA may be required. Do not send credentials in a message or commit them to a repository.

An immutable GitHub-backed jsDelivr URL includes the full verified source commit. This allows current 14-control runtime delivery independently of npm publication. A new immutable commit URL can be documented only after verifying its actual file. A moving main-branch URL is not equivalent to a pinned tested version.

## Upgrade example

If a project currently uses the verified v0.1.0 package for Tide Plot, the original import path is public for that version. To add Survey Brush before a broader package is confirmed, use the verified pinned source module rather than pretending v0.1.0 exports it. Once a broader registry version is independently confirmed, install the exact version in the intended scope and retest the consumer's controls. Preserve form names and migrated persisted values.

Verify the package, release, source and CDN identities independently using the [distribution guide](distribution.md) and [release checklist](releasing.md).
