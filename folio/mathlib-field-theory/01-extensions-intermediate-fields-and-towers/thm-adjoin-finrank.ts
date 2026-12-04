import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:adjoin-finrank",
  "title": "The degree of a simple extension",
  "uses": [
    "def:intermediate-field",
    "def:minimal-polynomial"
  ],
  "lean": {
    "ref": "mathlib:IntermediateField.adjoin.finrank",
    "validation": "external"
  },
  "proofs": [
    "prf:adjoin-finrank"
  ],
  "tags": [
    "key-result"
  ]
});
