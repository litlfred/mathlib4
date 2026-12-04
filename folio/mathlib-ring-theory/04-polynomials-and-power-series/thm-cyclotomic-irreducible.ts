import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:cyclotomic-irreducible",
  "title": "Cyclotomic polynomials are irreducible",
  "uses": [
    "thm:gauss-ufd"
  ],
  "lean": {
    "ref": "mathlib:Polynomial.cyclotomic.irreducible",
    "validation": "external"
  },
  "proofs": [
    "prf:cyclotomic-irreducible"
  ],
  "tags": [
    "key-result"
  ]
});
