import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:lp-complete",
  "title": "Completeness of $L^p$ (Riesz–Fischer)",
  "uses": [
    "thm:holder"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.Lp.instCompleteSpace",
    "validation": "external"
  },
  "proofs": [
    "prf:lp-complete"
  ],
  "tags": [
    "key-result"
  ]
});
