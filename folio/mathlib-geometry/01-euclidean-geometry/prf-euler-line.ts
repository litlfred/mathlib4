import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:euler-line",
  "uses": [
    "thm:euler-line"
  ],
  "lean": {
    "ref": "mathlib:Affine.Triangle.orthocenter_eq_smul_vsub_vadd_circumcenter",
    "validation": "external"
  },
  "of": "thm:euler-line"
});
