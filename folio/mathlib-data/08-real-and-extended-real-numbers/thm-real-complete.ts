import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:real-complete",
  "title": "Completeness of the real numbers",
  "uses": [
    "def:real"
  ],
  "lean": {
    "ref": "mathlib:Real.exists_isLUB",
    "validation": "external"
  },
  "proofs": [
    "prf:real-complete"
  ],
  "tags": [
    "key-result"
  ]
});
