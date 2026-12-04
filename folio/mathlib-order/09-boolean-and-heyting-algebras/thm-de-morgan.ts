import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:de-morgan",
  "title": "De Morgan’s law",
  "uses": [
    "def:boolean-algebra"
  ],
  "lean": {
    "ref": "mathlib:compl_sup",
    "validation": "external"
  },
  "proofs": [
    "prf:de-morgan"
  ],
  "tags": [
    "key-result"
  ]
});
