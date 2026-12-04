import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:factorization",
  "title": "A number as the product of its prime powers",
  "uses": [
    "thm:unique-factorisation",
    "def:finsupp"
  ],
  "lean": {
    "ref": "mathlib:Nat.factorization_prod_pow_eq_self",
    "validation": "external"
  },
  "proofs": [
    "prf:factorization"
  ],
  "tags": [
    "key-result"
  ]
});
