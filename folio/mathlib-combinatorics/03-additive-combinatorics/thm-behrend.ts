import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:behrend",
  "title": "Behrend’s construction",
  "uses": [
    "def:three-ap-free"
  ],
  "lean": {
    "ref": "mathlib:Behrend.roth_lower_bound",
    "validation": "external"
  },
  "proofs": [
    "prf:behrend"
  ],
  "tags": [
    "key-result"
  ]
});
