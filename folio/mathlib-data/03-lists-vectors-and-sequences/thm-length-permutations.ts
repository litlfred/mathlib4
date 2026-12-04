import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:length-permutations",
  "title": "The permutations of a list",
  "uses": [
    "def:list-perm"
  ],
  "lean": {
    "ref": "mathlib:List.length_permutations",
    "validation": "external"
  },
  "proofs": [
    "prf:length-permutations"
  ],
  "tags": [
    "key-result"
  ]
});
