import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:radon-nikodym",
  "uses": [
    "thm:radon-nikodym"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.Measure.withDensity_rnDeriv_eq",
    "validation": "external"
  },
  "of": "thm:radon-nikodym"
});
