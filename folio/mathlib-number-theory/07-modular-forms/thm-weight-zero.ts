import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:weight-zero",
  "title": "Modular forms of weight zero are constant",
  "uses": [],
  "lean": {
    "ref": "mathlib:ModularForm.levelOne_weight_zero_rank_one",
    "validation": "external"
  },
  "proofs": [
    "prf:weight-zero"
  ],
  "tags": [
    "key-result"
  ]
});
