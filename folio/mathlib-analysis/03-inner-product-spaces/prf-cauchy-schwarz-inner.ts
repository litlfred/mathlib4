import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:cauchy-schwarz-inner",
  "uses": [
    "thm:cauchy-schwarz-inner"
  ],
  "lean": {
    "ref": "mathlib:norm_inner_le_norm",
    "validation": "external"
  },
  "of": "thm:cauchy-schwarz-inner"
});
