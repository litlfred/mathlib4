import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:regularity",
  "title": "The axiom of regularity",
  "uses": [],
  "lean": {
    "ref": "mathlib:ZFSet.regularity",
    "validation": "external"
  },
  "proofs": [
    "prf:regularity"
  ],
  "tags": [
    "key-result"
  ]
});
