export interface StationComparatorValue { left: "mudflat" | "marsh" | "channel" | "shelf"; right: "mudflat" | "marsh" | "channel" | "shelf"; }
export class StationComparator extends HTMLElement { value: StationComparatorValue; readonly disabled: boolean; }
declare global { interface HTMLElementTagNameMap { "ea-station-comparator": StationComparator; } }
