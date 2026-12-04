import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:mean-ergodic",
  "uses": [
    "thm:mean-ergodic"
  ],
  "lean": {
    "ref": "mathlib:ContinuousLinearMap.tendsto_birkhoffAverage_orthogonalProjection",
    "validation": "external"
  },
  "of": "thm:mean-ergodic"
});
