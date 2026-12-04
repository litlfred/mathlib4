import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:free-forget",
  "title": "Free condensed modules",
  "uses": [
    "def:condensed"
  ],
  "lean": {
    "ref": "mathlib:Condensed.freeForgetAdjunction",
    "validation": "external"
  },
  "proofs": [
    "prf:free-forget"
  ],
  "tags": [
    "key-result"
  ]
});
