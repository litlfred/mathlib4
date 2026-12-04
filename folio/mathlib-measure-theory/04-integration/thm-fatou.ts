import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:fatou",
  "title": "Fatou's lemma",
  "uses": [
    "thm:monotone-convergence"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.lintegral_liminf_le",
    "validation": "external"
  },
  "proofs": [
    "prf:fatou"
  ]
});
