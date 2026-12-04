import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:mul-conj",
  "title": "The product of a number with its conjugate",
  "uses": [
    "thm:i-squared"
  ],
  "lean": {
    "ref": "mathlib:Complex.mul_conj",
    "validation": "external"
  },
  "proofs": [
    "prf:mul-conj"
  ],
  "tags": [
    "key-result"
  ]
});
