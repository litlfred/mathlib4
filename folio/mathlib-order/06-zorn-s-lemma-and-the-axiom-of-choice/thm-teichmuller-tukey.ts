import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:teichmuller-tukey",
  "title": "The Teichmüller–Tukey lemma",
  "uses": [
    "def:zorn"
  ],
  "lean": {
    "ref": "mathlib:Order.IsOfFiniteCharacter.exists_maximal",
    "validation": "external"
  },
  "proofs": [
    "prf:teichmuller-tukey"
  ],
  "tags": [
    "key-result"
  ]
});
