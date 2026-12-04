import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:primes-of-localization",
  "title": "Primes of a localisation",
  "uses": [
    "thm:localization-universal",
    "def:prime-ideal"
  ],
  "lean": {
    "ref": "mathlib:IsLocalization.orderIsoOfPrime",
    "validation": "external"
  },
  "proofs": [
    "prf:primes-of-localization"
  ],
  "tags": [
    "key-result"
  ]
});
