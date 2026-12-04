import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:zero-one",
  "title": "Kolmogorov's zero-one law",
  "uses": [
    "def:independent"
  ],
  "lean": {
    "ref": "mathlib:ProbabilityTheory.measure_zero_or_one_of_measurableSet_limsup_atTop",
    "validation": "external"
  },
  "proofs": [
    "prf:zero-one"
  ],
  "tags": [
    "key-result"
  ]
});
