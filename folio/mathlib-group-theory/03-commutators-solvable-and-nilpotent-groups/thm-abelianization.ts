import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:abelianization",
  "title": "The abelianisation",
  "uses": [
    "def:solvable-group"
  ],
  "lean": {
    "ref": "mathlib:Abelianization.ker_of",
    "validation": "external"
  },
  "proofs": [
    "prf:abelianization"
  ],
  "tags": [
    "key-result"
  ]
});
