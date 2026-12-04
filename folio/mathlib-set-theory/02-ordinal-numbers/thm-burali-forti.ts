import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:burali-forti",
  "title": "The Burali-Forti paradox",
  "uses": [
    "def:ordinal"
  ],
  "lean": {
    "ref": "mathlib:not_small_ordinal",
    "validation": "external"
  },
  "proofs": [
    "prf:burali-forti"
  ],
  "tags": [
    "key-result"
  ]
});
