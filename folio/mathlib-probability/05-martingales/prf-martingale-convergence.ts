import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:martingale-convergence",
  "uses": [
    "thm:martingale-convergence"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.Submartingale.ae_tendsto_limitProcess",
    "validation": "external"
  },
  "of": "thm:martingale-convergence"
});
