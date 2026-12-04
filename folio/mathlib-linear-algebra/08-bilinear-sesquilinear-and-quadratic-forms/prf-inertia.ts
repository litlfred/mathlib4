import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:inertia",
  "uses": [
    "thm:inertia"
  ],
  "lean": {
    "ref": "mathlib:QuadraticForm.sigPos_of_equiv_weightedSumSquares",
    "validation": "external"
  },
  "of": "thm:inertia"
});
