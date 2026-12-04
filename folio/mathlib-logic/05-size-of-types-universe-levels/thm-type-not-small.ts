import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:type-not-small",
  "title": "The universe is not small",
  "uses": [
    "thm:cantor"
  ],
  "lean": {
    "ref": "mathlib:not_small_type",
    "validation": "external"
  },
  "proofs": [
    "prf:type-not-small"
  ],
  "tags": [
    "key-result"
  ]
});
