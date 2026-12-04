import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:hahn",
  "title": "The Hahn decomposition theorem",
  "uses": [
    "def:measure"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.SignedMeasure.exists_isCompl_positive_negative",
    "validation": "external"
  },
  "proofs": [
    "prf:hahn"
  ],
  "tags": [
    "key-result"
  ]
});
