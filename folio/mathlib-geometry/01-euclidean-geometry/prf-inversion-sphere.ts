import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:inversion-sphere",
  "uses": [
    "thm:inversion-sphere"
  ],
  "lean": {
    "ref": "mathlib:EuclideanGeometry.image_inversion_sphere_dist_center",
    "validation": "external"
  },
  "of": "thm:inversion-sphere"
});
