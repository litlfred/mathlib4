import { lemma } from "../../schema/builders";

export default lemma({
  "label": "lem:pw-card-le-card-mul-left",
  "title": "Lower bound for a product",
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
