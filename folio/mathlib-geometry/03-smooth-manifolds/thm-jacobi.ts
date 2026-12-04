import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:jacobi",
  "title": "The Jacobi identity for vector fields",
  "uses": [
    "def:smooth-manifold"
  ],
  "lean": {
    "ref": "mathlib:VectorField.leibniz_identity_mlieBracket",
    "validation": "external"
  },
  "proofs": [
    "prf:jacobi"
  ],
  "tags": [
    "key-result"
  ]
});
