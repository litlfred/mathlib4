import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:top-mul",
  "title": "Multiplying by infinity",
  "uses": [
    "def:ennreal"
  ],
  "lean": {
    "ref": "mathlib:ENNReal.top_mul",
    "validation": "external"
  },
  "proofs": [
    "prf:top-mul"
  ],
  "tags": [
    "key-result"
  ]
});
