import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:small-list",
  "title": "Lists of small types are small",
  "uses": [
    "thm:small-injective"
  ],
  "lean": {
    "ref": "mathlib:smallList",
    "validation": "external"
  },
  "proofs": [
    "prf:small-list"
  ],
  "tags": [
    "key-result"
  ]
});
