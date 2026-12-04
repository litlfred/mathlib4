import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:free-of-division-ring",
  "title": "Every vector space has a basis",
  "uses": [
    "def:basis"
  ],
  "lean": {
    "ref": "mathlib:Module.Free.of_divisionRing",
    "validation": "external"
  },
  "proofs": [
    "prf:free-of-division-ring"
  ],
  "tags": [
    "key-result"
  ]
});
