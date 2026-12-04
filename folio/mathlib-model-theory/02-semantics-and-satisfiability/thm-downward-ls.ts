import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:downward-ls",
  "title": "The downward Löwenheim–Skolem theorem",
  "uses": [
    "def:structure",
    "thm:tarski-vaught"
  ],
  "lean": {
    "ref": "mathlib:FirstOrder.Language.exists_elementarySubstructure_card_eq",
    "validation": "external"
  },
  "proofs": [
    "prf:downward-ls"
  ],
  "tags": [
    "key-result"
  ]
});
