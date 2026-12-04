import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:tilde-adjunction",
  "title": "The tilde construction is left adjoint to global sections",
  "uses": [
    "def:tilde"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.tilde.adjunction",
    "validation": "external"
  },
  "proofs": [
    "prf:tilde-adjunction"
  ],
  "tags": [
    "key-result"
  ]
});
