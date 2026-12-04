import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:haar-unique",
  "title": "Uniqueness of Haar measure",
  "uses": [
    "def:haar-measure"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.Measure.isMulLeftInvariant_eq_smul",
    "validation": "external"
  },
  "proofs": [
    "prf:haar-unique"
  ],
  "tags": [
    "key-result"
  ]
});
