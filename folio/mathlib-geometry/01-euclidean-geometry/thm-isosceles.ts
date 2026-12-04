import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:isosceles",
  "title": "Base angles of an isosceles triangle",
  "uses": [],
  "lean": {
    "ref": "mathlib:EuclideanGeometry.angle_eq_angle_of_dist_eq",
    "validation": "external"
  },
  "proofs": [
    "prf:isosceles"
  ],
  "tags": [
    "key-result"
  ]
});
