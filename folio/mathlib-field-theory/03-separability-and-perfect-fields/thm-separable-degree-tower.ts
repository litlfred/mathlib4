import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:separable-degree-tower",
  "title": "The separable degree is multiplicative in towers",
  "uses": [
    "def:separable-polynomial"
  ],
  "lean": {
    "ref": "mathlib:Field.finSepDegree_mul_finSepDegree_of_isAlgebraic",
    "validation": "external"
  },
  "proofs": [
    "prf:separable-degree-tower"
  ],
  "tags": [
    "key-result"
  ]
});
