import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:lp-complete",
  "uses": [
    "thm:lp-complete"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.Lp.instCompleteSpace",
    "validation": "external"
  },
  "of": "thm:lp-complete"
});
