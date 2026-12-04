import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:index-mul",
  "title": "The index is multiplicative",
  "uses": [
    "thm:lagrange"
  ],
  "lean": {
    "ref": "mathlib:Subgroup.relIndex_mul_index",
    "validation": "external"
  },
  "proofs": [
    "prf:index-mul"
  ],
  "tags": [
    "key-result"
  ]
});
