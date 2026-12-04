import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:poincare-recurrence",
  "title": "The Poincaré recurrence theorem",
  "uses": [],
  "lean": {
    "ref": "mathlib:MeasureTheory.Conservative.ae_mem_imp_frequently_image_mem",
    "validation": "external"
  },
  "proofs": [
    "prf:poincare-recurrence"
  ],
  "tags": [
    "key-result"
  ]
});
