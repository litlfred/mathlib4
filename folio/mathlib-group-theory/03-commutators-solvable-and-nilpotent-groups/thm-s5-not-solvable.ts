import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:s5-not-solvable",
  "title": "The symmetric group on five letters is not solvable",
  "uses": [
    "def:solvable-group"
  ],
  "lean": {
    "ref": "mathlib:Equiv.Perm.not_isSolvable_fin_5",
    "validation": "external"
  },
  "proofs": [
    "prf:s5-not-solvable"
  ],
  "tags": [
    "key-result"
  ]
});
