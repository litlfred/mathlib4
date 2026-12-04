import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:inversion-distance",
  "uses": [
    "thm:inversion-distance"
  ],
  "lean": {
    "ref": "mathlib:EuclideanGeometry.dist_inversion_inversion",
    "validation": "external"
  },
  "of": "thm:inversion-distance"
});
