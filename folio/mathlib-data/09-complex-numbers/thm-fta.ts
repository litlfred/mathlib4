import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:fta",
  "title": "The fundamental theorem of algebra",
  "uses": [
    "thm:norm-sq-mul"
  ],
  "lean": {
    "ref": "mathlib:Complex.isAlgClosed",
    "validation": "external"
  },
  "proofs": [
    "prf:fta"
  ],
  "tags": [
    "key-result"
  ]
});
