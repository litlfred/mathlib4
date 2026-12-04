import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:urysohn",
  "title": "Urysohn's lemma",
  "uses": [
    "def:hausdorff"
  ],
  "lean": {
    "ref": "mathlib:exists_continuous_zero_one_of_isClosed",
    "validation": "external"
  },
  "proofs": [
    "prf:urysohn"
  ],
  "tags": [
    "key-result"
  ]
});
