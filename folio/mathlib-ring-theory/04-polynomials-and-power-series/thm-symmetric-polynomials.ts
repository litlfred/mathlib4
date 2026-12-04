import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:symmetric-polynomials",
  "title": "The fundamental theorem of symmetric polynomials",
  "uses": [
    "thm:hilbert-basis"
  ],
  "lean": {
    "ref": "mathlib:MvPolynomial.esymmAlgEquiv",
    "validation": "external"
  },
  "proofs": [
    "prf:symmetric-polynomials"
  ],
  "tags": [
    "key-result"
  ]
});
