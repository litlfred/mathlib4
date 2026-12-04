import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:inversion-distance",
  "title": "Distances under inversion",
  "uses": [
    "def:inversion"
  ],
  "lean": {
    "ref": "mathlib:EuclideanGeometry.dist_inversion_inversion",
    "validation": "external"
  },
  "proofs": [
    "prf:inversion-distance"
  ],
  "tags": [
    "key-result"
  ]
});
