import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:char-integral",
  "title": "Characters are algebraic integers",
  "uses": [
    "def:representation"
  ],
  "lean": {
    "ref": "mathlib:Representation.isIntegral_character",
    "validation": "external"
  },
  "proofs": [
    "prf:char-integral"
  ],
  "tags": [
    "key-result"
  ]
});
