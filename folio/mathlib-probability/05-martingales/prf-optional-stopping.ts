import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:optional-stopping",
  "uses": [
    "thm:optional-stopping"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.Submartingale.expected_stoppedValue_mono",
    "validation": "external"
  },
  "of": "thm:optional-stopping"
});
