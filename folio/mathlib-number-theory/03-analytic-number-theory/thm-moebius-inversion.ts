import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:moebius-inversion",
  "title": "Möbius inversion",
  "uses": [],
  "lean": {
    "ref": "mathlib:ArithmeticFunction.sum_eq_iff_sum_mul_moebius_eq",
    "validation": "external"
  },
  "proofs": [
    "prf:moebius-inversion"
  ],
  "tags": [
    "key-result"
  ]
});
