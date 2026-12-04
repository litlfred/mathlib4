import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:radon-nikodym",
  "title": "The Radon–Nikodym theorem",
  "uses": [
    "def:measure"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.Measure.withDensity_rnDeriv_eq",
    "validation": "external"
  },
  "proofs": [
    "prf:radon-nikodym"
  ],
  "tags": [
    "key-result"
  ]
});
