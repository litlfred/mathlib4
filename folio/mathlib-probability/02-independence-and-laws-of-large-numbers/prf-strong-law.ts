import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:strong-law",
  "uses": [
    "thm:strong-law"
  ],
  "lean": {
    "ref": "mathlib:ProbabilityTheory.strong_law_ae",
    "validation": "external"
  },
  "of": "thm:strong-law"
});
