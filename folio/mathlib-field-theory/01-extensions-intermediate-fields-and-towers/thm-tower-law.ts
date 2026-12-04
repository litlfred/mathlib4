import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:tower-law",
  "title": "The tower law",
  "uses": [
    "def:intermediate-field"
  ],
  "lean": {
    "ref": "mathlib:Module.finrank_mul_finrank",
    "validation": "external"
  },
  "proofs": [
    "prf:tower-law"
  ],
  "tags": [
    "key-result"
  ]
});
