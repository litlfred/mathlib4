import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:dominated-convergence",
  "title": "The dominated convergence theorem",
  "uses": [
    "thm:fatou",
    "def:bochner-integral"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.tendsto_integral_of_dominated_convergence",
    "validation": "external"
  },
  "proofs": [
    "prf:dominated-convergence"
  ],
  "tags": [
    "key-result"
  ]
});
