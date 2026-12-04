import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:lex-well-founded",
  "title": "The lexicographic order is well founded",
  "uses": [
    "def:finsupp"
  ],
  "lean": {
    "ref": "mathlib:Finsupp.Lex.wellFoundedLT",
    "validation": "external"
  },
  "proofs": [
    "prf:lex-well-founded"
  ],
  "tags": [
    "key-result"
  ]
});
