import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:strong-law",
  "title": "The strong law of large numbers",
  "uses": [
    "def:independent"
  ],
  "lean": {
    "ref": "mathlib:ProbabilityTheory.strong_law_ae",
    "validation": "external"
  },
  "proofs": [
    "prf:strong-law"
  ],
  "tags": [
    "key-result"
  ]
});
