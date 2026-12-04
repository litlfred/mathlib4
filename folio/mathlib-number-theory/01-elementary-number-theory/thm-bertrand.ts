import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:bertrand",
  "title": "Bertrand’s postulate",
  "uses": [],
  "lean": {
    "ref": "mathlib:Nat.exists_prime_lt_and_le_two_mul",
    "validation": "external"
  },
  "proofs": [
    "prf:bertrand"
  ],
  "tags": [
    "key-result"
  ]
});
