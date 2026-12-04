import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:insertion-sort",
  "uses": [
    "thm:insertion-sort"
  ],
  "lean": {
    "ref": "mathlib:List.pairwise_insertionSort",
    "validation": "external"
  },
  "of": "thm:insertion-sort"
});
