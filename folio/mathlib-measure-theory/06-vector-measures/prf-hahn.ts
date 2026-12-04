import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:hahn",
  "uses": [
    "thm:hahn"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.SignedMeasure.exists_isCompl_positive_negative",
    "validation": "external"
  },
  "of": "thm:hahn"
});
