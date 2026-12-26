export interface CurrentVaneValue { bearing: number; speed: number; }
export class CurrentVane extends HTMLElement { value: CurrentVaneValue; readonly disabled: boolean; }
declare global { interface HTMLElementTagNameMap { "ea-current-vane": CurrentVane; } }
