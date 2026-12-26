# Troubleshooting

Use a standalone demo to isolate a problem before loading the entire gallery. Report the exact component, source commit or installed package version, browser and steps. See [SUPPORT](../SUPPORT.md).

| Symptom | Likely explanation | Diagnostic action |
|---|---|---|
| Custom tag renders as an unstyled empty box | Module did not load/register, wrong slug or file:// origin behavior | Open browser console, inspect module URL/404, use HTTP(S), await customElements.whenDefined with exact tag |
| Different version appears than expected | Moving branch or registry candidate/archive confused with a released version | Pin full GitHub commit or actual verified package version; check installed package exports |
| Cannot import a new component from 0.1.0 | Existing GitHub package includes only first three controls | Use immutable CDN source or local module for implemented later controls until exact newer registry version is confirmed |
| npm install reports package missing | Candidate not yet published, wrong registry or scope | Check exact package page/version and scope registry; do not confuse staged tarball with registry availability |
| Registry rejects authentication | Incorrect auth context, missing scope access or owner 2FA required | Follow official registry authentication guidance; avoid exposing tokens; owner may need to complete approval |
| Property set before element upgrades does not take effect | Value assigned to unregistered or pre-connection host | Await registration, connect host, then assign value |
| Native FormData doesn't contain a component | Missing name, disabled host/fieldset or disabled form context | Inspect actual host name/disabled and FormData; enabled controls with same name may need getAll |
| Reset returns declared start state instead of last assigned value | Reset contract restores observed attributes/defaults | Use API-declared defaults intentionally; store application state separately if needed |
| Programmatic assignment doesn't dispatch change | Intentional silent property-setter behavior | Update the consumer state directly; listen to user events only for user changes |
| Dragging chart handle cannot cross the other endpoint | Survey Brush invariant requiring start≤end | Adjust other endpoint first; test actual control value |
| Locked specimen cannot be edited | Local seal/UI interlock active | Unseal when appropriate; programmatic controlled writes remain possible; disabled host is different |
| Timer loses active state after page reload or host disable | Local countdown is lifecycle-bound, not persistent timer service | Save and restore a paused validated snapshot; do not use for safety-critical timing |
| No motion under reduced motion | Decorative animation deliberately suppressed | Confirm value/readout/keyboard still works; expected functional state should remain |
| Map doesn't fetch real route or tide measurements | All observations are fictional local data | Treat component as UI primitive, not a geographic/sensor service |
| Browser CI failed on strict label locator | Test selected ambiguous element | Use actual role plus exact accessible name; preserve behavioral assertions, do not weaken test |
| Local browser executable unavailable | Environment lacks installed compatible Chromium | Use the pinned hosted test environment, don't report a local pass from syntax alone |

## Isolate an interaction problem

Load the individual demo under the same origin and check the browser's console for syntax/module issues. Confirm the host registered, has actual documented attributes, and is not disabled. Use the API's precise value object and inspect the current value after an actual keyboard or pointer action. Distinguish a visual animation preference from missing state. Inspect FormData if the issue concerns submission.

An appropriate minimal reproduction includes exact module import, tag markup, the initial state, interaction, expected normalized value and observed value. Avoid attaching secret credentials or personal records. Use fictional input examples.

## Package and deployment diagnosis

If a CDN path is stale, compare the full immutable GitHub commit in the URL and verify it against the file at that revision. A moving main URL may have changed. The GitHub-backed jsDelivr path and npm-backed CDN are not interchangeable.

If Pages and source differ, inspect the current workflow run. Check exact source and deployment status, not only a successful verify job. If a package version is staged or publication is blocked on 2FA, don't retry through a different unauthorized scope or registry. Consult the [distribution guide](distribution.md).

If a potential vulnerability is discovered, use [private reporting](../SECURITY.md), not a public troubleshooting issue.
