import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:weight-zero",
  "uses": [
    "thm:weight-zero"
  ],
  "lean": {
    "ref": "mathlib:ModularForm.levelOne_weight_zero_rank_one",
    "validation": "external"
  },
  "of": "thm:weight-zero"
});
