import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:bases-equicardinal",
  "title": "All bases of a matroid have the same size",
  "uses": [
    "def:matroid"
  ],
  "lean": {
    "ref": "mathlib:Matroid.IsBase.encard_eq_encard_of_isBase",
    "validation": "external"
  },
  "proofs": [
    "prf:bases-equicardinal"
  ],
  "tags": [
    "key-result"
  ]
});
