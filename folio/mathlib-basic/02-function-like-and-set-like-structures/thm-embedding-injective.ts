import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:embedding-injective",
  "title": "Embedding-like maps are injective",
  "uses": [
    "def:equiv-like"
  ],
  "lean": {
    "ref": "mathlib:EmbeddingLike.injective",
    "validation": "external"
  },
  "proofs": [
    "prf:embedding-injective"
  ],
  "tags": [
    "key-result"
  ]
});
