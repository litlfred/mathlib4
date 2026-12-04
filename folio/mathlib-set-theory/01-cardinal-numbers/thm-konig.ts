import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:konig",
  "title": "König's theorem",
  "uses": [
    "def:cardinal"
  ],
  "lean": {
    "ref": "mathlib:Cardinal.sum_lt_prod",
    "validation": "external"
  },
  "proofs": [
    "prf:konig"
  ],
  "tags": [
    "key-result"
  ]
});
