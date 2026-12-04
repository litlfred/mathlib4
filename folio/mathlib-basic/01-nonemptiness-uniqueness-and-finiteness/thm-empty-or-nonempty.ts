import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:empty-or-nonempty",
  "title": "Every type is empty or nonempty",
  "uses": [
    "def:is-empty"
  ],
  "lean": {
    "ref": "mathlib:isEmpty_or_nonempty",
    "validation": "external"
  },
  "proofs": [
    "prf:empty-or-nonempty"
  ],
  "tags": [
    "key-result"
  ]
});
