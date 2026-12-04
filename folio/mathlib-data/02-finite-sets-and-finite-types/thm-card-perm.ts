import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:card-perm",
  "title": "The number of permutations",
  "uses": [
    "def:fintype"
  ],
  "lean": {
    "ref": "mathlib:Fintype.card_perm",
    "validation": "external"
  },
  "proofs": [
    "prf:card-perm"
  ],
  "tags": [
    "key-result"
  ]
});
