import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:jacobi",
  "title": "The Jacobi identity",
  "uses": [
    "def:lie-ring"
  ],
  "lean": {
    "ref": "mathlib:lie_jacobi",
    "validation": "external"
  },
  "proofs": [
    "prf:jacobi"
  ],
  "tags": [
    "key-result"
  ]
});
