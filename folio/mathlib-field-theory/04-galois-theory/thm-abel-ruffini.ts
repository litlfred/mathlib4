import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:abel-ruffini",
  "title": "Polynomials solvable by radicals have solvable Galois groups",
  "uses": [
    "thm:kummer",
    "thm:fundamental-theorem"
  ],
  "lean": {
    "ref": "mathlib:isSolvable_gal_of_irreducible",
    "validation": "external"
  },
  "proofs": [
    "prf:abel-ruffini"
  ],
  "tags": [
    "key-result"
  ]
});
