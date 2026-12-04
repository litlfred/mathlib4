import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:valuative-proper",
  "title": "The valuative criterion for properness",
  "uses": [
    "thm:valuative-separated"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.IsProper.eq_valuativeCriterion",
    "validation": "external"
  },
  "proofs": [
    "prf:valuative-proper"
  ],
  "tags": [
    "key-result"
  ]
});
