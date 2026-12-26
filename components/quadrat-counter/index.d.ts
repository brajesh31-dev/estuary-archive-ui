export interface QuadratCounterValue { cells: ("empty" | "algae" | "shell" | "stone")[]; }
export class QuadratCounter extends HTMLElement { value: QuadratCounterValue; readonly disabled: boolean; }
declare global { interface HTMLElementTagNameMap { "ea-quadrat-counter": QuadratCounter; } }
