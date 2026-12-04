import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:prime-reciprocals",
  "title": "The sum of prime reciprocals diverges",
  "uses": [],
  "lean": {
    "ref": "mathlib:not_summable_one_div_on_primes",
    "validation": "external"
  },
  "proofs": [
    "prf:prime-reciprocals"
  ],
  "tags": [
    "key-result"
  ]
});
