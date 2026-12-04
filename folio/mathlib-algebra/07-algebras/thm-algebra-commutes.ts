import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:algebra-commutes",
  "title": "Scalars are central",
  "uses": [
    "def:algebra"
  ],
  "lean": {
    "ref": "mathlib:Algebra.commutes",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
