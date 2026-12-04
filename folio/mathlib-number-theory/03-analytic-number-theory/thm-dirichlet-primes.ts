import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:dirichlet-primes",
  "title": "Dirichlet’s theorem on primes in arithmetic progressions",
  "uses": [],
  "lean": {
    "ref": "mathlib:Nat.forall_exists_prime_gt_and_eq_mod",
    "validation": "external"
  },
  "proofs": [
    "prf:dirichlet-primes"
  ],
  "tags": [
    "key-result"
  ]
});
