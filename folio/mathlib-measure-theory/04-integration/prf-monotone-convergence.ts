import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:monotone-convergence",
  "uses": [
    "thm:monotone-convergence"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.lintegral_iSup",
    "validation": "external"
  },
  "of": "thm:monotone-convergence"
});
