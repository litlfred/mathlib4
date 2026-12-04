import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:universe-not-set",
  "title": "The universe is not a set",
  "uses": [
    "thm:regularity"
  ],
  "lean": {
    "ref": "mathlib:Class.univ_notMem_univ",
    "validation": "external"
  },
  "proofs": [
    "prf:universe-not-set"
  ],
  "tags": [
    "key-result"
  ]
});
