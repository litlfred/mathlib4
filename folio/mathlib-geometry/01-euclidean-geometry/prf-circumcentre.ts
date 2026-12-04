import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:circumcentre",
  "uses": [
    "thm:circumcentre"
  ],
  "lean": {
    "ref": "mathlib:Affine.Simplex.eq_circumcenter_of_dist_eq",
    "validation": "external"
  },
  "of": "thm:circumcentre"
});
