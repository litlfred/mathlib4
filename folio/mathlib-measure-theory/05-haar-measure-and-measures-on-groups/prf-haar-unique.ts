import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:haar-unique",
  "uses": [
    "thm:haar-unique"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.Measure.isMulLeftInvariant_eq_smul",
    "validation": "external"
  },
  "of": "thm:haar-unique"
});
