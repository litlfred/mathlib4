import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:grid-vanishing",
  "uses": [
    "thm:grid-vanishing"
  ],
  "lean": {
    "ref": "mathlib:MvPolynomial.eq_zero_of_eval_zero_at_prod_finset",
    "validation": "external"
  },
  "of": "thm:grid-vanishing"
});
