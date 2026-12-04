import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:inertia",
  "title": "Sylvester’s law of inertia",
  "uses": [
    "thm:sylvester"
  ],
  "lean": {
    "ref": "mathlib:QuadraticForm.sigPos_of_equiv_weightedSumSquares",
    "validation": "external"
  },
  "proofs": [
    "prf:inertia"
  ],
  "tags": [
    "key-result"
  ]
});
