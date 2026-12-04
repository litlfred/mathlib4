import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:combinatorial-nullstellensatz",
  "title": "Alon’s Combinatorial Nullstellensatz",
  "uses": [
    "thm:grid-vanishing"
  ],
  "lean": {
    "ref": "mathlib:MvPolynomial.combinatorial_nullstellensatz_exists_eval_ne_zero",
    "validation": "external"
  },
  "proofs": [
    "prf:combinatorial-nullstellensatz"
  ],
  "tags": [
    "key-result"
  ]
});
