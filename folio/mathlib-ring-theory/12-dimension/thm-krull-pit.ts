import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:krull-pit",
  "title": "Krull’s principal ideal theorem",
  "uses": [
    "def:noetherian-ring",
    "thm:hopkins-levitzki",
    "thm:primes-of-localization"
  ],
  "lean": {
    "ref": "mathlib:Ideal.height_le_one_of_isPrincipal_of_mem_minimalPrimes",
    "validation": "external"
  },
  "proofs": [
    "prf:krull-pit"
  ],
  "tags": [
    "key-result"
  ]
});
