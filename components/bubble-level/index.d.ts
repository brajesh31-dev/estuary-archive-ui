export interface BubbleLevelValue { x: number; y: number; zeroX: number; zeroY: number; }
export class BubbleLevel extends HTMLElement { value: BubbleLevelValue; readonly disabled: boolean; }
declare global { interface HTMLElementTagNameMap { "ea-bubble-level": BubbleLevel; } }
