import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:two-two",
  "title": "Two is its own conjugate exponent",
  "uses": [
    "def:holder-conjugate"
  ],
  "lean": {
    "ref": "mathlib:Real.HolderConjugate.two_two",
    "validation": "external"
  },
  "proofs": [
    "prf:two-two"
  ],
  "tags": [
    "key-result"
  ]
});
