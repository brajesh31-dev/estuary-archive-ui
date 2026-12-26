export interface SpecimenCarouselValue { selected: "silt" | "sand" | "shell" | "algae"; locked: boolean; }
export class SpecimenCarousel extends HTMLElement { value: SpecimenCarouselValue; readonly disabled: boolean; }
declare global { interface HTMLElementTagNameMap { "ea-specimen-carousel": SpecimenCarousel; } }
