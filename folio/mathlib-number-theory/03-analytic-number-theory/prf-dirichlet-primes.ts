import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:dirichlet-primes",
  "uses": [
    "thm:dirichlet-primes"
  ],
  "lean": {
    "ref": "mathlib:Nat.forall_exists_prime_gt_and_eq_mod",
    "validation": "external"
  },
  "of": "thm:dirichlet-primes"
});
