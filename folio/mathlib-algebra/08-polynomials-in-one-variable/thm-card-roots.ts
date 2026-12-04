import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:card-roots",
  "title": "A polynomial has at most as many roots as its degree",
  "uses": [
    "thm:factor-theorem",
    "lem:degree-mul"
  ],
  "lean": {
    "ref": "mathlib:Polynomial.card_roots'",
    "validation": "external"
  },
  "proofs": [
    "prf:card-roots"
  ],
  "tags": [
    "key-result"
  ]
});
