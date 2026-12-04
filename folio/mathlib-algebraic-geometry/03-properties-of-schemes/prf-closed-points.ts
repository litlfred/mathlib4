import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:closed-points",
  "uses": [
    "thm:closed-points"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.pointEquivClosedPoint",
    "validation": "external"
  },
  "of": "thm:closed-points"
});
