import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:regular-succ",
  "title": "Successor cardinals are regular",
  "uses": [
    "thm:mul-eq-self"
  ],
  "lean": {
    "ref": "mathlib:Cardinal.isRegular_succ",
    "validation": "external"
  },
  "proofs": [
    "prf:regular-succ"
  ],
  "tags": [
    "key-result"
  ]
});
