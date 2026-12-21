import { expect, test } from "bun:test"
import { jlcFlexRules } from "../index"

test("jlcFlexRules matches JLCPCB's published FPC thicknesses", () => {
  expect(jlcFlexRules).toMatchInlineSnapshot(`
    {
      "default_flex_thickness": 0.11,
      "max_flex_thickness": 0.45,
      "min_flex_thickness": 0.07,
    }
  `)
})
