import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:joyal-trick",
  "title": "The Joyal trick",
  "uses": [
    "def:model-category"
  ],
  "lean": {
    "ref": "mathlib:HomotopicalAlgebra.ModelCategory.hasLiftingProperty_of_joyalTrick",
    "validation": "external"
  },
  "proofs": [
    "prf:joyal-trick"
  ],
  "tags": [
    "key-result"
  ]
});
