import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:moebius-inversion",
  "uses": [
    "thm:moebius-inversion"
  ],
  "lean": {
    "ref": "mathlib:ArithmeticFunction.sum_eq_iff_sum_mul_moebius_eq",
    "validation": "external"
  },
  "of": "thm:moebius-inversion"
});
