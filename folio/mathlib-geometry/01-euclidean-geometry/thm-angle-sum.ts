import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:angle-sum",
  "title": "The angles of a triangle add up to π",
  "uses": [],
  "lean": {
    "ref": "mathlib:EuclideanGeometry.angle_add_angle_add_angle_eq_pi",
    "validation": "external"
  },
  "proofs": [
    "prf:angle-sum"
  ],
  "tags": [
    "key-result"
  ]
});
