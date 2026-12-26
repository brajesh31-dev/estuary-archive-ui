# Native forms and event patterns

Each instrument is form-associated and uses ElementInternals. An application does not need to keep a duplicate hidden text input. The host's name attribute is the submission key, and the form value is a JSON-equivalent string.

## A paired-control form

~~~html
<script type="module" src="./components/tide-plot/index.js"></script>
<script type="module" src="./components/depth-sampler/index.js"></script>
<form id="field-record">
  <ea-tide-plot name="tide" hour="6" range="2.4"></ea-tide-plot>
  <ea-depth-sampler name="sampling" depth="25"></ea-depth-sampler>
  <button type="reset">Reset fields</button>
  <button type="submit">Read the observation</button>
</form>
~~~

~~~js
const form = document.querySelector("#field-record");
form.addEventListener("submit", e => {
  e.preventDefault();
  const data = new FormData(form);
  const tide = data.get("tide");
  const sampling = data.get("sampling");
  const record = {
    tide: tide === null ? null : JSON.parse(tide),
    sampling: sampling === null ? null : JSON.parse(sampling)
  };
  // Validate domain and application rules before storage.
  console.log(record);
});
~~~

A host without a name does not produce a named FormData entry. When multiple named controls share a name, use FormData.getAll and process those values rather than assuming uniqueness.

## Disabled means excluded

Use a disabled attribute or a disabled ancestor fieldset to suppress local user interactions:

~~~html
<fieldset disabled>
  <ea-depth-sampler name="excluded" depth="25"></ea-depth-sampler>
</fieldset>
~~~

A disabled field is excluded from normal form data. Property writes by a controlled application may still be possible, and should not be treated as permission bypass protection because the browser is not a security boundary. The ledger seal's local lock and specimen carousel's sealed state differ from disabled: they preserve their normal value while restricting local editing paths.

Set the disabled attribute with toggleAttribute or removeAttribute to clear the state; disabled="false" still counts as present. The read-only disabled getter reflects the effective local disabled state. Do not assume every browser or non-web rendering environment implements ElementInternals; check support before integration.

## Reset, restoration and initialization

A native form reset invokes each element's own reset implementation. Controls with initial observed attributes restore those defaults. Other controls reset to their documented fixed state. Transient editing state such as hold progress or preview playback is cleared where appropriate. The timer restores a paused snapshot from a programmatic setter, not an automatically running timer.

History restoration is parsed through each API's value normalizer. The form serialization is not a storage format with version negotiation; validate or migrate snapshots if an application stores them across releases.

Programmatic value assignment is silent. Wait for the module definition and first connection before writing an initial property to avoid pre-upgrade properties or attribute initialization precedence.

## User events

Both input and change are bubbling/composed standard events dispatched on the host. The payload convention is the current normalized value on the host; there is no custom detail payload. Timing differs by instrument:

- Continuous pointer/range controls generally emit input as actual state moves, and change on a committed interaction. Some original instrument base paths dispatch both on each user operation; consult the specific API rather than assuming an event count.
- Discrete key selection, allocation reset, specimen seal and route toggle commit values and can emit both events.
- Pure editing or display state is not application value. Changing the quadrat tool or previewing a beacon sequence does not fabricate a state event.
- The field timer additionally emits complete when a local countdown finishes. Per-second display ticks are input updates.
- Ledger review and early hold cancellation are transient and do not dispatch a committed confirmation event.

~~~js
const control = document.querySelector("ea-survey-brush");
control.addEventListener("input", () => {
  updatePreview(control.value);
});
control.addEventListener("change", () => {
  saveDraft(control.value);
});
~~~

If saving to a backend, debounce immediate state updates as appropriate, handle repeated events without duplicate side effects, and validate the latest value before submission. Do not rely on the number of events as a substitute for checking actual state. Never send the fictional example data to a real device controller or treat the local seal as an authorization proof.

See [API index](API-INDEX.md) for per-control timing and normalization details.
