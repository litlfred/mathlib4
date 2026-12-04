import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:isosceles",
  "uses": [
    "thm:isosceles"
  ],
  "lean": {
    "ref": "mathlib:EuclideanGeometry.angle_eq_angle_of_dist_eq",
    "validation": "external"
  },
  "of": "thm:isosceles"
});
