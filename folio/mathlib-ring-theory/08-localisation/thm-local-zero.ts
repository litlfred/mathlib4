import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:local-zero",
  "title": "Being zero is a local property",
  "uses": [
    "thm:primes-of-localization",
    "thm:krull-maximal"
  ],
  "lean": {
    "ref": "mathlib:eq_zero_of_localization",
    "validation": "external"
  },
  "proofs": [
    "prf:local-zero"
  ],
  "tags": [
    "key-result"
  ]
});
