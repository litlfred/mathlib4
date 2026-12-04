import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:law-of-sines",
  "uses": [
    "thm:law-of-sines"
  ],
  "lean": {
    "ref": "mathlib:EuclideanGeometry.sin_angle_mul_dist_eq_sin_angle_mul_dist",
    "validation": "external"
  },
  "of": "thm:law-of-sines"
});
