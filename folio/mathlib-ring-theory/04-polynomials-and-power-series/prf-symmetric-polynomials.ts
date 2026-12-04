import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:symmetric-polynomials",
  "uses": [
    "thm:symmetric-polynomials"
  ],
  "lean": {
    "ref": "mathlib:MvPolynomial.esymmAlgEquiv",
    "validation": "external"
  },
  "of": "thm:symmetric-polynomials"
});
