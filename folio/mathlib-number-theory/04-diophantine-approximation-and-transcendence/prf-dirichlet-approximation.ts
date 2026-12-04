import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:dirichlet-approximation",
  "uses": [
    "thm:dirichlet-approximation"
  ],
  "lean": {
    "ref": "mathlib:Real.exists_int_int_abs_mul_sub_le",
    "validation": "external"
  },
  "of": "thm:dirichlet-approximation"
});
