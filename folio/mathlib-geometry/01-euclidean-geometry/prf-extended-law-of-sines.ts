import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:extended-law-of-sines",
  "uses": [
    "thm:extended-law-of-sines"
  ],
  "lean": {
    "ref": "mathlib:Affine.Triangle.dist_div_sin_angle_eq_two_mul_circumradius",
    "validation": "external"
  },
  "of": "thm:extended-law-of-sines"
});
