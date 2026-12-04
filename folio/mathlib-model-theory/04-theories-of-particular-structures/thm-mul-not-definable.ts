import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:mul-not-definable",
  "title": "Multiplication is not definable from addition",
  "uses": [
    "thm:presburger-semilinear"
  ],
  "lean": {
    "ref": "mathlib:FirstOrder.Language.presburger.mul_not_definable",
    "validation": "external"
  },
  "proofs": [
    "prf:mul-not-definable"
  ],
  "tags": [
    "key-result"
  ]
});
