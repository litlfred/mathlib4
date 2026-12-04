import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:change-of-variables",
  "title": "The change of variables formula",
  "uses": [
    "def:bochner-integral"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.integral_image_eq_integral_abs_det_fderiv_smul",
    "validation": "external"
  }
});
