export interface SurveyBrushValue { start: number; end: number; }
export class SurveyBrush extends HTMLElement { value: SurveyBrushValue; readonly disabled: boolean; }
declare global { interface HTMLElementTagNameMap { "ea-survey-brush": SurveyBrush; } }
