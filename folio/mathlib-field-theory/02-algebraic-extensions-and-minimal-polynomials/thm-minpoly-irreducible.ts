import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:minpoly-irreducible",
  "title": "The minimal polynomial is irreducible",
  "uses": [
    "def:minimal-polynomial"
  ],
  "lean": {
    "ref": "mathlib:minpoly.irreducible",
    "validation": "external"
  },
  "proofs": [
    "prf:minpoly-irreducible"
  ],
  "tags": [
    "key-result"
  ]
});
