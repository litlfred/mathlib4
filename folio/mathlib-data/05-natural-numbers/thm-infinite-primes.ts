import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:infinite-primes",
  "title": "There are infinitely many primes",
  "uses": [
    "def:nat-prime"
  ],
  "lean": {
    "ref": "mathlib:Nat.exists_infinite_primes",
    "validation": "external"
  },
  "proofs": [
    "prf:infinite-primes"
  ],
  "tags": [
    "key-result"
  ]
});
