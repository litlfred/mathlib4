import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:weierstrass",
  "uses": [
    "thm:weierstrass"
  ],
  "lean": {
    "ref": "mathlib:polynomialFunctions_closure_eq_top'",
    "validation": "external"
  },
  "of": "thm:weierstrass"
});
