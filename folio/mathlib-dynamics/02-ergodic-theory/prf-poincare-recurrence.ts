import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:poincare-recurrence",
  "uses": [
    "thm:poincare-recurrence"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.Conservative.ae_mem_imp_frequently_image_mem",
    "validation": "external"
  },
  "of": "thm:poincare-recurrence"
});
