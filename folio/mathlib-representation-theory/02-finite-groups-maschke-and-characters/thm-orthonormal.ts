import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:orthonormal",
  "title": "Orthonormality of irreducible characters",
  "uses": [
    "thm:char-inner",
    "thm:schur-closed"
  ],
  "lean": {
    "ref": "mathlib:Representation.char_orthonormal",
    "validation": "external"
  },
  "proofs": [
    "prf:orthonormal"
  ],
  "tags": [
    "key-result"
  ]
});
