import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:lying-over",
  "title": "Lying over and going up",
  "uses": [
    "thm:integral-transitive",
    "thm:primes-of-localization"
  ],
  "lean": {
    "ref": "mathlib:Ideal.exists_ideal_over_prime_of_isIntegral",
    "validation": "external"
  },
  "proofs": [
    "prf:lying-over"
  ],
  "tags": [
    "key-result"
  ]
});
