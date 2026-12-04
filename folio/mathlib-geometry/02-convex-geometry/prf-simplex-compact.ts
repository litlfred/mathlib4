import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:simplex-compact",
  "uses": [
    "thm:simplex-compact"
  ],
  "lean": {
    "ref": "mathlib:Convexity.StdSimplex.compactSpace",
    "validation": "external"
  },
  "of": "thm:simplex-compact"
});
