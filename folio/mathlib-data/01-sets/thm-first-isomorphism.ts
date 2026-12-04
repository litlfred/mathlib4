import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:first-isomorphism",
  "title": "The first isomorphism theorem for sets",
  "uses": [
    "def:set"
  ],
  "lean": {
    "ref": "mathlib:Setoid.quotientKerEquivRange",
    "validation": "external"
  },
  "proofs": [
    "prf:first-isomorphism"
  ],
  "tags": [
    "key-result"
  ]
});
