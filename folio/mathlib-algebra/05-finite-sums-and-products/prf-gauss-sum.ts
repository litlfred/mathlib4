import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:gauss-sum",
  "uses": [
    "thm:gauss-sum"
  ],
  "lean": {
    "ref": "mathlib:Finset.sum_range_id_mul_two",
    "validation": "external"
  },
  "of": "thm:gauss-sum"
});
