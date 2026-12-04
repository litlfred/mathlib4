import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:mul-left-cancel",
  "title": "Cancellation",
  "uses": [
    "def:group"
  ],
  "lean": {
    "ref": "mathlib:mul_left_cancel",
    "validation": "external"
  },
  "proofs": [
    "prf:mul-left-cancel"
  ],
  "tags": [
    "key-result"
  ]
});
