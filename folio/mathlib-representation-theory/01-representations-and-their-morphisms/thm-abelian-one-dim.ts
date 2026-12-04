import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:abelian-one-dim",
  "title": "Irreducible representations of commutative groups are one-dimensional",
  "uses": [
    "thm:schur-closed"
  ],
  "lean": {
    "ref": "mathlib:Representation.IsIrreducible.finrank_eq_one_of_isMulCommutative",
    "validation": "external"
  },
  "proofs": [
    "prf:abelian-one-dim"
  ],
  "tags": [
    "key-result"
  ]
});
