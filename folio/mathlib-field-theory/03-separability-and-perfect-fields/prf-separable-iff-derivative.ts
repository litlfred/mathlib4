import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:separable-iff-derivative",
  "uses": [
    "thm:separable-iff-derivative"
  ],
  "lean": {
    "ref": "mathlib:Polynomial.separable_iff_derivative_ne_zero",
    "validation": "external"
  },
  "of": "thm:separable-iff-derivative"
});
