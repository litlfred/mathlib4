import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:real-lub",
  "title": "The least upper bound property",
  "uses": [
    "def:real"
  ],
  "lean": {
    "ref": "mathlib:Real.exists_isLUB",
    "validation": "external"
  },
  "proofs": [
    "prf:real-lub"
  ],
  "tags": [
    "key-result"
  ]
});
