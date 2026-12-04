import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:stewart",
  "title": "Stewart’s theorem",
  "uses": [
    "thm:law-of-cosines"
  ],
  "lean": {
    "ref": "mathlib:EuclideanGeometry.dist_sq_mul_dist_add_dist_sq_mul_dist",
    "validation": "external"
  },
  "proofs": [
    "prf:stewart"
  ],
  "tags": [
    "key-result"
  ]
});
