import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:antisymmetrization",
  "title": "The antisymmetrization of a preorder",
  "uses": [
    "def:partial-order"
  ],
  "lean": {
    "ref": "mathlib:instPartialOrderAntisymmetrization",
    "validation": "external"
  },
  "proofs": [
    "prf:antisymmetrization"
  ],
  "tags": [
    "key-result"
  ]
});
