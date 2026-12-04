import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:euler-line",
  "title": "The Euler line",
  "uses": [
    "thm:circumcentre"
  ],
  "lean": {
    "ref": "mathlib:Affine.Triangle.orthocenter_eq_smul_vsub_vadd_circumcenter",
    "validation": "external"
  },
  "proofs": [
    "prf:euler-line"
  ],
  "tags": [
    "key-result"
  ]
});
