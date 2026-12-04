import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:siegel",
  "uses": [
    "thm:siegel"
  ],
  "lean": {
    "ref": "mathlib:Int.Matrix.exists_ne_zero_int_vec_norm_le",
    "validation": "external"
  },
  "of": "thm:siegel"
});
