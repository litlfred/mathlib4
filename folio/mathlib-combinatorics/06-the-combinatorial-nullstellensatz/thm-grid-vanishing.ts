import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:grid-vanishing",
  "title": "Polynomials vanishing on a grid",
  "uses": [],
  "lean": {
    "ref": "mathlib:MvPolynomial.eq_zero_of_eval_zero_at_prod_finset",
    "validation": "external"
  },
  "proofs": [
    "prf:grid-vanishing"
  ],
  "tags": [
    "key-result"
  ]
});
