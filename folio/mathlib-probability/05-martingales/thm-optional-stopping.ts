import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:optional-stopping",
  "title": "The optional stopping theorem",
  "uses": [
    "def:martingale"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.Submartingale.expected_stoppedValue_mono",
    "validation": "external"
  },
  "proofs": [
    "prf:optional-stopping"
  ],
  "tags": [
    "key-result"
  ]
});
