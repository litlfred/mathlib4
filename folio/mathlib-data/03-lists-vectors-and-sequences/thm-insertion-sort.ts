import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:insertion-sort",
  "title": "Insertion sort sorts",
  "uses": [
    "def:list-perm"
  ],
  "lean": {
    "ref": "mathlib:List.pairwise_insertionSort",
    "validation": "external"
  },
  "proofs": [
    "prf:insertion-sort"
  ],
  "tags": [
    "key-result"
  ]
});
