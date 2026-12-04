import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:ptolemy",
  "title": "Ptolemy’s theorem",
  "uses": [
    "thm:intersecting-chords"
  ],
  "lean": {
    "ref": "mathlib:EuclideanGeometry.mul_dist_add_mul_dist_eq_mul_dist_of_cospherical",
    "validation": "external"
  },
  "proofs": [
    "prf:ptolemy"
  ],
  "tags": [
    "key-result"
  ]
});
