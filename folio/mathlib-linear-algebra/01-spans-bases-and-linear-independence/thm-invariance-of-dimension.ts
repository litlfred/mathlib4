import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:invariance-of-dimension",
  "title": "Invariance of dimension",
  "uses": [
    "def:basis",
    "thm:independent-le-span"
  ],
  "lean": {
    "ref": "mathlib:mk_eq_mk_of_basis",
    "validation": "external"
  },
  "proofs": [
    "prf:invariance-of-dimension"
  ],
  "tags": [
    "key-result"
  ]
});
