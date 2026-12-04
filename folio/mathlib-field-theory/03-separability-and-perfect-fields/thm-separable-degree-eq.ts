import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:separable-degree-eq",
  "title": "A finite extension is separable iff its separable degree equals its degree",
  "uses": [
    "thm:separable-degree-tower"
  ],
  "lean": {
    "ref": "mathlib:Field.finSepDegree_eq_finrank_iff",
    "validation": "external"
  },
  "proofs": [
    "prf:separable-degree-eq"
  ],
  "tags": [
    "key-result"
  ]
});
