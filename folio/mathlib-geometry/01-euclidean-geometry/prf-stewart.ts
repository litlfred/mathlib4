import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:stewart",
  "uses": [
    "thm:stewart"
  ],
  "lean": {
    "ref": "mathlib:EuclideanGeometry.dist_sq_mul_dist_add_dist_sq_mul_dist",
    "validation": "external"
  },
  "of": "thm:stewart"
});
