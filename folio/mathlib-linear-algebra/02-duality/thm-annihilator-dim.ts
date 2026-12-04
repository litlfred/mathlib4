import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:annihilator-dim",
  "title": "The dimension of an annihilator",
  "uses": [
    "thm:double-dual",
    "thm:rank-nullity"
  ],
  "lean": {
    "ref": "mathlib:Subspace.finrank_add_finrank_dualAnnihilator_eq",
    "validation": "external"
  },
  "proofs": [
    "prf:annihilator-dim"
  ],
  "tags": [
    "key-result"
  ]
});
