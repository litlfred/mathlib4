import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:primes-one-mod-n",
  "uses": [
    "thm:primes-one-mod-n"
  ],
  "lean": {
    "ref": "mathlib:Nat.exists_prime_gt_modEq_one",
    "validation": "external"
  },
  "of": "thm:primes-one-mod-n"
});
