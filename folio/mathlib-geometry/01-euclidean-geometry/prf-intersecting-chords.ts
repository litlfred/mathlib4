import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:intersecting-chords",
  "uses": [
    "thm:intersecting-chords"
  ],
  "lean": {
    "ref": "mathlib:EuclideanGeometry.mul_dist_eq_mul_dist_of_cospherical",
    "validation": "external"
  },
  "of": "thm:intersecting-chords"
});
