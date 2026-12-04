import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:borel-cantelli",
  "uses": [
    "thm:borel-cantelli"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.measure_limsup_atTop_eq_zero",
    "validation": "external"
  },
  "of": "thm:borel-cantelli"
});
