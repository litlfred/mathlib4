import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:angle-sum",
  "uses": [
    "thm:angle-sum"
  ],
  "lean": {
    "ref": "mathlib:EuclideanGeometry.angle_add_angle_add_angle_eq_pi",
    "validation": "external"
  },
  "of": "thm:angle-sum"
});
