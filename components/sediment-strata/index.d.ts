export interface SedimentStrataValue { order: ("silt" | "sand" | "shell" | "peat")[]; }
export class SedimentStrata extends HTMLElement { value: SedimentStrataValue; readonly disabled: boolean; }
declare global { interface HTMLElementTagNameMap { "ea-sediment-strata": SedimentStrata; } }
