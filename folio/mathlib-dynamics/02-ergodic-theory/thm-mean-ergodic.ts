import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:mean-ergodic",
  "title": "Von Neumann's mean ergodic theorem",
  "uses": [],
  "lean": {
    "ref": "mathlib:ContinuousLinearMap.tendsto_birkhoffAverage_orthogonalProjection",
    "validation": "external"
  },
  "proofs": [
    "prf:mean-ergodic"
  ],
  "tags": [
    "key-result"
  ]
});
