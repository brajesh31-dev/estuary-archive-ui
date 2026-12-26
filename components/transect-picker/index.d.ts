export type TransectStation = "A" | "B" | "C" | "D";
export interface TransectValue {
  /** Unique, ordered station selection. */
  stations: TransectStation[];
}
export class TransectPicker extends HTMLElement {
  value: TransectValue;
  readonly disabled: boolean;
}
declare global { interface HTMLElementTagNameMap { "ea-transect-picker": TransectPicker } }
