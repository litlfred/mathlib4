import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:count-formulas",
  "uses": [
    "thm:count-formulas"
  ],
  "lean": {
    "ref": "mathlib:FirstOrder.Language.BoundedFormula.card_le",
    "validation": "external"
  },
  "of": "thm:count-formulas"
});
