export interface TidePlotValue {
  /** Synthetic observation time in hours, quantized to 0.25. */
  hour: number;
  /** Synthetic tidal range in metres, quantized to 0.1. */
  range: number;
}
export class TidePlot extends HTMLElement {
  value: TidePlotValue;
  readonly disabled: boolean;
}
declare global { interface HTMLElementTagNameMap { "ea-tide-plot": TidePlot } }
