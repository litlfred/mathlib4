import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:dirichlet-approximation",
  "title": "Dirichlet’s approximation theorem",
  "uses": [],
  "lean": {
    "ref": "mathlib:Real.exists_int_int_abs_mul_sub_le",
    "validation": "external"
  },
  "proofs": [
    "prf:dirichlet-approximation"
  ],
  "tags": [
    "key-result"
  ]
});
