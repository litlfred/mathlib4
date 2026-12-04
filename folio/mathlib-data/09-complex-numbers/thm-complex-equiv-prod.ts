import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:complex-equiv-prod",
  "title": "The complex numbers as the real plane",
  "uses": [
    "def:complex"
  ],
  "lean": {
    "ref": "mathlib:Complex.equivRealProd",
    "validation": "external"
  },
  "proofs": [
    "prf:complex-equiv-prod"
  ],
  "tags": [
    "key-result"
  ]
});
