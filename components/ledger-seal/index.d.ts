export type LedgerSealValue = boolean;
export class LedgerSeal extends HTMLElement { value: LedgerSealValue; readonly disabled: boolean; }
declare global { interface HTMLElementTagNameMap { "ea-ledger-seal": LedgerSeal; } }
