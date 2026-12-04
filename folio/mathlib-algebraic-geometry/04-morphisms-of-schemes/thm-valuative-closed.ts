import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:valuative-closed",
  "title": "The valuative criterion for universal closedness",
  "uses": [
    "def:scheme"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.UniversallyClosed.eq_valuativeCriterion",
    "validation": "external"
  },
  "proofs": [
    "prf:valuative-closed"
  ],
  "tags": [
    "key-result"
  ]
});
