import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:valuative-separated",
  "title": "The valuative criterion for separatedness",
  "uses": [
    "thm:valuative-closed"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.IsSeparated.eq_valuativeCriterion",
    "validation": "external"
  },
  "proofs": [
    "prf:valuative-separated"
  ],
  "tags": [
    "key-result"
  ]
});
