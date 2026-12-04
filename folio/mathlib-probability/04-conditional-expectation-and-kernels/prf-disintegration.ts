import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:disintegration",
  "uses": [
    "thm:disintegration"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.Measure.disintegrate",
    "validation": "external"
  },
  "of": "thm:disintegration"
});
