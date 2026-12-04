import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:fta",
  "title": "The fundamental theorem of algebra",
  "uses": [
    "thm:liouville"
  ],
  "lean": {
    "ref": "mathlib:Complex.exists_root",
    "validation": "external"
  },
  "proofs": [
    "prf:fta"
  ],
  "tags": [
    "key-result"
  ]
});
