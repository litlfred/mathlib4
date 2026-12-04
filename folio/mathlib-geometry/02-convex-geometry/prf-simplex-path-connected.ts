import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:simplex-path-connected",
  "uses": [
    "thm:simplex-path-connected"
  ],
  "lean": {
    "ref": "mathlib:Convexity.StdSimplex.pathConnectedSpace",
    "validation": "external"
  },
  "of": "thm:simplex-path-connected"
});
