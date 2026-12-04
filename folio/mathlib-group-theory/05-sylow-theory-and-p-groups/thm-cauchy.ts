import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:cauchy",
  "title": "Cauchy’s theorem",
  "uses": [
    "thm:order-dvd-card"
  ],
  "lean": {
    "ref": "mathlib:exists_prime_orderOf_dvd_card",
    "validation": "external"
  },
  "proofs": [
    "prf:cauchy"
  ],
  "tags": [
    "key-result"
  ]
});
