import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:factorization",
  "uses": [
    "thm:factorization"
  ],
  "lean": {
    "ref": "mathlib:Nat.factorization_prod_pow_eq_self",
    "validation": "external"
  },
  "of": "thm:factorization"
});
