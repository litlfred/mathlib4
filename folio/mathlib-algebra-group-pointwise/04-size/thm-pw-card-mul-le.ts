import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:pw-card-mul-le",
  "title": "Size of a product of finite sets",
  "uses": [
    "def:pw-set-mul"
  ],
  "lean": {
    "ref": "mathlib:Finset.card_mul_le",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
