import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:inversion-sphere",
  "title": "Inversion sends spheres through the centre to hyperplanes",
  "uses": [
    "thm:inversion-distance"
  ],
  "lean": {
    "ref": "mathlib:EuclideanGeometry.image_inversion_sphere_dist_center",
    "validation": "external"
  },
  "proofs": [
    "prf:inversion-sphere"
  ],
  "tags": [
    "key-result"
  ]
});
