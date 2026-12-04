import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:count-formulas",
  "title": "Counting formulas",
  "uses": [
    "def:first-order-language"
  ],
  "lean": {
    "ref": "mathlib:FirstOrder.Language.BoundedFormula.card_le",
    "validation": "external"
  },
  "proofs": [
    "prf:count-formulas"
  ],
  "tags": [
    "key-result"
  ]
});
