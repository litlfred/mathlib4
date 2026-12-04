import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:weierstrass",
  "title": "The Weierstrass approximation theorem",
  "uses": [],
  "lean": {
    "ref": "mathlib:polynomialFunctions_closure_eq_top'",
    "validation": "external"
  },
  "proofs": [
    "prf:weierstrass"
  ],
  "tags": [
    "key-result"
  ]
});
