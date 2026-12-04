import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:limit-unique",
  "title": "Limits are unique up to unique isomorphism",
  "uses": [
    "def:limit"
  ],
  "lean": {
    "ref": "mathlib:CategoryTheory.Limits.IsLimit.conePointUniqueUpToIso",
    "validation": "external"
  },
  "proofs": [
    "prf:limit-unique"
  ],
  "tags": [
    "key-result"
  ]
});
