import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:ken-brown",
  "title": "Ken Brown’s lemma",
  "uses": [
    "def:model-category"
  ],
  "lean": {
    "ref": "mathlib:HomotopicalAlgebra.CofibrantBrownFactorization",
    "validation": "external"
  },
  "proofs": [
    "prf:ken-brown"
  ],
  "tags": [
    "key-result"
  ]
});
