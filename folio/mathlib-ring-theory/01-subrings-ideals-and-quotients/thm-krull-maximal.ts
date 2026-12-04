import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:krull-maximal",
  "title": "Every proper ideal lies in a maximal ideal",
  "uses": [
    "def:maximal-ideal"
  ],
  "lean": {
    "ref": "mathlib:Ideal.exists_le_maximal",
    "validation": "external"
  },
  "proofs": [
    "prf:krull-maximal"
  ],
  "tags": [
    "key-result"
  ]
});
