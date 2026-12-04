import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:subset-construction",
  "title": "The subset construction",
  "uses": [
    "def:dfa"
  ],
  "lean": {
    "ref": "mathlib:NFA.toDFA_correct",
    "validation": "external"
  },
  "proofs": [
    "prf:subset-construction"
  ],
  "tags": [
    "key-result"
  ]
});
