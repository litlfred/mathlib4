import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:los",
  "title": "Łoś's theorem",
  "uses": [
    "def:structure"
  ],
  "lean": {
    "ref": "mathlib:FirstOrder.Language.Ultraproduct.sentence_realize",
    "validation": "external"
  },
  "proofs": [
    "prf:los"
  ],
  "tags": [
    "key-result"
  ]
});
