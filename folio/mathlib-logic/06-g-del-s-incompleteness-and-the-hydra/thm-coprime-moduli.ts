import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:coprime-moduli",
  "title": "The coprime moduli of the beta function",
  "uses": [],
  "lean": {
    "ref": "mathlib:Nat.coprime_mul_succ",
    "validation": "external"
  },
  "proofs": [
    "prf:coprime-moduli"
  ],
  "tags": [
    "key-result"
  ]
});
