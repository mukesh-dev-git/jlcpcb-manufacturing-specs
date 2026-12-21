/**
 * JLCPCB flexible PCB (FPC) finished thicknesses in mm, from
 * https://jlcpcb.com/capabilities/flex-pcb-capabilities ("FPC Finished
 * Thickness"). Thicknesses exclude stiffeners.
 */
export interface JlcFlexRules {
  /**
   * JLCPCB's standard 2-layer flex board, from
   * https://jlcpcb.com/resources/flexible-pcb ("Standard 0.11mm 2-layer
   * Flexible PCB").
   */
  default_flex_thickness: number
  /** Thinnest flex board: 1 layer with 25 µm polyimide dielectric. */
  min_flex_thickness: number
  /** Thickest flex board: 4 layers. */
  max_flex_thickness: number
}

export const jlcFlexRules: JlcFlexRules = {
  default_flex_thickness: 0.11,
  min_flex_thickness: 0.07,
  max_flex_thickness: 0.45,
}
