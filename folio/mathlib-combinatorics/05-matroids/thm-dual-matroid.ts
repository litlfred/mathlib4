import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:dual-matroid",
  "title": "The dual matroid",
  "uses": [
    "def:matroid"
  ],
  "lean": {
    "ref": "mathlib:Matroid.dual_isBase_iff'",
    "validation": "external"
  },
  "proofs": [
    "prf:dual-matroid"
  ],
  "tags": [
    "key-result"
  ]
});
