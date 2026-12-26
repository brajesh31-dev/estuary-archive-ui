# Release and publication checklist

A GitHub commit, Pages deployment, staged archive, GitHub package publication, npm publication, CDN URL and GitHub release each provide a different result. Never collapse them into a single "published" status without evidence.

## 1. Freeze the source scope

- Check the intended repository, sole main branch and exact source commit.
- Count actual registered runtime modules using registry.json and the gallery; do not create filler controls.
- Review the exact diff, including package manifest exports, declarations and docs.
- Preserve the independently verified 14-control scope while completing this repository. Any further component expansion requires a fresh user direction.
- Verify that all sources intended for distribution are original code; gallery art remains separate.

## 2. Run the verification gates

Run source validation, documentation verification, strict TypeScript declarations and actual browser checks at desktop and mobile widths. Use pinned test-only tooling and no runtime dependency additions. Check native form serialization, reset, disabled and independent instance behavior. Review the actual run conclusion at the intended commit.

Review security alerts and the built-in CodeQL default setup for JavaScript/TypeScript and Actions. At the initial enhanced checkpoint, the default analyses succeeded and zero open code alerts, zero open Dependabot alerts and zero unresolved secret alerts were observed. Review the current result again after changes. A passing scan does not eliminate every possible vulnerability.

## 3. Verify Pages

The Pages workflow must produce and upload the intended gallery artifact, then finish the deployment job. Confirm actual live page, implemented count and representative interactions. A test-only success is not a deployed site.

The gallery artifact may include the separately licensed fictional gallery hero, standalone examples and original runtime source. It is not the registry tarball.

## 4. Prepare and inspect each code-only distribution

The developer root manifest is private. Stage the approved variant manifest for each registry/scope in a separate temporary directory or approved publication workflow; never change unrelated ownership or use an alternate registry to evade a denial.

Inspect the exact package inventory. The verified 14-control baseline package contained 46 entries before handbook additions: 14 module files, 14 declarations, 14 permitted component READMEs, root README, architecture documentation, MIT code license and manifest. Expanded staging may explicitly include API and other approved developer documentation. Verify the precise final archive allowlist independently of the private developer source manifest. Do not include showcase artwork, gallery CSS/page, demos, test scripts, private tokens or unrelated data. Validate every exported subpath exists. Runtime dependencies must remain zero.

Check the exact package name and intended version for the authorized channel, and ensure an existing published version is not overwritten. A tarball dry-run is only preparation and must be described that way.

## 5. Publication authorization

- Existing GitHub Packages v0.1.0 and preview release remain intact.
- The expanded v0.2.0 candidate needs independently verified registry targets.
- An npm.js publication uses the verified personal scope @brajesh31 or existing organization scope @brajesh31-dev, depending on the approved destination.
- If the owner must complete a 2FA prompt or publishing approval, stop and preserve the current archive. Do not ask for the owner token in a chat, write a credential into repository files, switch providers or attempt unauthorized alternate authorization.
- Complete the intended publication only after the required approval or verified authentication. Read back registry listing, exact scoped name, version, source provenance and package inventory.
- If GitHub Packages or release publication fails, distinguish that channel from confirmed Pages or other successful channels.

## 6. Immutable CDN and GitHub release

Verify the jsDelivr GitHub-source route at a full commit digest against actual GitHub file bytes. If an npm-backed CDN URL is desired, check the package exists publicly first and independently verify exact bytes. Never claim the npm CDN route based on the GitHub-backed CDN route.

Create a release tag only for the verified source. Release notes must clearly state the actual implemented count, whether it is a preview, the relevant behavior/docs changes and distribution limits. If attaching an archive, use only the approved code-only artifact. Do not pretend automatically generated source ZIP archives are identical to the filtered registry archive.

## 7. Document the outcome

After source, CI, deployment, registry or release is individually verified, update README/distribution status with the exact version and real URL. Keep historical source checkpoints in the change log. Record incomplete actions as pending and never conceal a failed publication by relabeling a different channel.

See [versioning](versioning.md), [distribution](distribution.md), [testing](testing.md) and [security model](security-model.md).
