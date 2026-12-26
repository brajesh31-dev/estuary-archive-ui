export interface FieldTimerValue { duration: number; remaining: number; running: boolean; complete: boolean; }
export class FieldTimer extends HTMLElement { value: FieldTimerValue; readonly disabled: boolean; }
declare global { interface HTMLElementTagNameMap { "ea-field-timer": FieldTimer; } }
