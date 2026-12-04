import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:circumcentre",
  "title": "Uniqueness of the circumcentre",
  "uses": [],
  "lean": {
    "ref": "mathlib:Affine.Simplex.eq_circumcenter_of_dist_eq",
    "validation": "external"
  },
  "proofs": [
    "prf:circumcentre"
  ],
  "tags": [
    "key-result"
  ]
});
