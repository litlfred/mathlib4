import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:disintegration",
  "title": "Disintegration of measures",
  "uses": [
    "def:kernel"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.Measure.disintegrate",
    "validation": "external"
  },
  "proofs": [
    "prf:disintegration"
  ],
  "tags": [
    "key-result"
  ]
});
