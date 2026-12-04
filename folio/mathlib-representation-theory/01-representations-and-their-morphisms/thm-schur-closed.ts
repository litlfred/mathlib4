import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:schur-closed",
  "title": "Schur’s lemma over an algebraically closed field",
  "uses": [
    "thm:schur"
  ],
  "lean": {
    "ref": "mathlib:Representation.IsIrreducible.algebraMap_intertwiningMap_bijective_of_isAlgClosed",
    "validation": "external"
  },
  "proofs": [
    "prf:schur-closed"
  ],
  "tags": [
    "key-result"
  ]
});
