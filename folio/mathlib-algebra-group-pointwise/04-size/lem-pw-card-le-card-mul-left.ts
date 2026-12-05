import { lemma } from "../../schema/builders";

export default lemma({
  "label": "lem:pw-card-le-card-mul-left",
  "title": "A product is at least as large as a factor",
  "uses": [
    "def:pw-set-mul"
  ],
  "lean": {
    "ref": "mathlib:Finset.card_le_card_mul_left",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
