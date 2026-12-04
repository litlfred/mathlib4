import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:schur-zassenhaus",
  "title": "The Schur–Zassenhaus theorem",
  "uses": [
    "thm:sylow-exists"
  ],
  "lean": {
    "ref": "mathlib:Subgroup.exists_right_complement'_of_coprime",
    "validation": "external"
  },
  "proofs": [
    "prf:schur-zassenhaus"
  ],
  "tags": [
    "key-result"
  ]
});
