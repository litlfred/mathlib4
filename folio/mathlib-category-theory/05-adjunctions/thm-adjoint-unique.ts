import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:adjoint-unique",
  "title": "Adjoints are unique",
  "uses": [
    "def:adjunction"
  ],
  "lean": {
    "ref": "mathlib:CategoryTheory.Adjunction.leftAdjointUniq",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
