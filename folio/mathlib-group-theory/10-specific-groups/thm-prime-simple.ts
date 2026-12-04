import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:prime-simple",
  "title": "A group of prime order is simple",
  "uses": [
    "thm:lagrange"
  ],
  "lean": {
    "ref": "mathlib:isSimpleGroup_of_prime_card",
    "validation": "external"
  },
  "proofs": [
    "prf:prime-simple"
  ],
  "tags": [
    "key-result"
  ]
});
