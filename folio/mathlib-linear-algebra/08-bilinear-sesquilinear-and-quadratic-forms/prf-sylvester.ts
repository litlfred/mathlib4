import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:sylvester",
  "uses": [
    "thm:sylvester"
  ],
  "lean": {
    "ref": "mathlib:QuadraticForm.equivalent_signType_weighted_sum_squared",
    "validation": "external"
  },
  "of": "thm:sylvester"
});
