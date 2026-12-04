import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:gauss-ufd",
  "title": "Polynomials over a unique factorisation domain",
  "uses": [
    "thm:pid-ufd"
  ],
  "lean": {
    "ref": "mathlib:Polynomial.uniqueFactorizationMonoid",
    "validation": "external"
  },
  "proofs": [
    "prf:gauss-ufd"
  ],
  "tags": [
    "key-result"
  ]
});
