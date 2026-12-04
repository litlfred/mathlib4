import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:infinite-primes",
  "uses": [
    "thm:infinite-primes"
  ],
  "lean": {
    "ref": "mathlib:Nat.exists_infinite_primes",
    "validation": "external"
  },
  "of": "thm:infinite-primes"
});
