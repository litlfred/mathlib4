import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:schur",
  "title": "Schur’s lemma",
  "uses": [
    "def:representation"
  ],
  "lean": {
    "ref": "mathlib:Representation.IsIrreducible.bijective_or_eq_zero",
    "validation": "external"
  },
  "proofs": [
    "prf:schur"
  ],
  "tags": [
    "key-result"
  ]
});
