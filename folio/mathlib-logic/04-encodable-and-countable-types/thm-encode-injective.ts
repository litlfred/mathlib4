import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:encode-injective",
  "title": "Encodings are injective",
  "uses": [
    "def:countable",
    "def:injective"
  ],
  "lean": {
    "ref": "mathlib:Encodable.encode_injective",
    "validation": "external"
  },
  "proofs": [
    "prf:encode-injective"
  ],
  "tags": [
    "key-result"
  ]
});
