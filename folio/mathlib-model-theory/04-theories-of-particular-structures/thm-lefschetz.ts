import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:lefschetz",
  "title": "The Lefschetz principle",
  "uses": [
    "thm:compactness",
    "thm:acf-categorical"
  ],
  "lean": {
    "ref": "mathlib:FirstOrder.Field.ACF_zero_realize_iff_infinite_ACF_prime_realize",
    "validation": "external"
  },
  "proofs": [
    "prf:lefschetz"
  ],
  "tags": [
    "key-result"
  ]
});
