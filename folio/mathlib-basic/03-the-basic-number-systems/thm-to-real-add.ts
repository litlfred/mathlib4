import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:to-real-add",
  "title": "Finite sums in the extended reals",
  "uses": [
    "def:ennreal"
  ],
  "lean": {
    "ref": "mathlib:ENNReal.toReal_add",
    "validation": "external"
  },
  "proofs": [
    "prf:to-real-add"
  ],
  "tags": [
    "key-result"
  ]
});
