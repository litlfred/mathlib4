import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:primes-one-mod-n",
  "title": "Infinitely many primes congruent to one",
  "uses": [],
  "lean": {
    "ref": "mathlib:Nat.exists_prime_gt_modEq_one",
    "validation": "external"
  },
  "proofs": [
    "prf:primes-one-mod-n"
  ],
  "tags": [
    "key-result"
  ]
});
