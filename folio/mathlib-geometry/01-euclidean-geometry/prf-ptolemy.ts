import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:ptolemy",
  "uses": [
    "thm:ptolemy"
  ],
  "lean": {
    "ref": "mathlib:EuclideanGeometry.mul_dist_add_mul_dist_eq_mul_dist_of_cospherical",
    "validation": "external"
  },
  "of": "thm:ptolemy"
});
