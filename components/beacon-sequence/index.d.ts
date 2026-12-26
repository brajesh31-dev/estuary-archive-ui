export interface BeaconSequenceValue { pattern: boolean[]; interval: number; }
export class BeaconSequence extends HTMLElement { value: BeaconSequenceValue; readonly disabled: boolean; }
declare global { interface HTMLElementTagNameMap { "ea-beacon-sequence": BeaconSequence; } }
