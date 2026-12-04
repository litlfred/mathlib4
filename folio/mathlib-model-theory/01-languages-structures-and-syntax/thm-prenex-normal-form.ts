import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:prenex-normal-form",
  "title": "Prenex normal form",
  "uses": [
    "def:structure"
  ],
  "lean": {
    "ref": "mathlib:FirstOrder.Language.BoundedFormula.realize_toPrenex",
    "validation": "external"
  },
  "proofs": [
    "prf:prenex-normal-form"
  ],
  "tags": [
    "key-result"
  ]
});
