import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:lub-unique",
  "title": "Least upper bounds are unique",
  "uses": [],
  "lean": {
    "ref": "mathlib:IsLUB.unique",
    "validation": "external"
  },
  "proofs": [
    "prf:lub-unique"
  ],
  "tags": [
    "key-result"
  ]
});
