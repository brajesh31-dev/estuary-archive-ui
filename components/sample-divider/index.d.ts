export interface SampleDividerValue { field: number; lab: number; archive: number; }
export class SampleDivider extends HTMLElement { value: SampleDividerValue; readonly disabled: boolean; }
declare global { interface HTMLElementTagNameMap { "ea-sample-divider": SampleDivider; } }
