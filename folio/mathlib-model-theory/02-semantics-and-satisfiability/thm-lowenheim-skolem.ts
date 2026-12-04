import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:lowenheim-skolem",
  "title": "The Löwenheim–Skolem theorem",
  "uses": [
    "thm:compactness",
    "thm:downward-ls"
  ],
  "lean": {
    "ref": "mathlib:FirstOrder.Language.exists_elementaryEmbedding_card_eq",
    "validation": "external"
  },
  "proofs": [
    "prf:lowenheim-skolem"
  ],
  "tags": [
    "key-result"
  ]
});
