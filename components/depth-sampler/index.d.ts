export interface DepthSamplerValue {
  /** Depth in metres from 0 to 100. */
  depth: number;
  /** Copy of up to five captured sample depths. */
  samples: number[];
}
export class DepthSampler extends HTMLElement {
  value: DepthSamplerValue;
  readonly disabled: boolean;
}
declare global { interface HTMLElementTagNameMap { "ea-depth-sampler": DepthSampler } }
