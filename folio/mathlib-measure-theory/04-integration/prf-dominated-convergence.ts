import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:dominated-convergence",
  "uses": [
    "thm:dominated-convergence"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.tendsto_integral_of_dominated_convergence",
    "validation": "external"
  },
  "of": "thm:dominated-convergence"
});
