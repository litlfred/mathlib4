import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:cast-injective",
  "title": "Embedding the rationals into fields of characteristic zero",
  "uses": [
    "def:rat"
  ],
  "lean": {
    "ref": "mathlib:Rat.cast_injective",
    "validation": "external"
  },
  "proofs": [
    "prf:cast-injective"
  ],
  "tags": [
    "key-result"
  ]
});
