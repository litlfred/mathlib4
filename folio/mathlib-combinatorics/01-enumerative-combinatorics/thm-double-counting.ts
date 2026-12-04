import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:double-counting",
  "title": "Double counting",
  "uses": [],
  "lean": {
    "ref": "mathlib:Finset.sum_card_bipartiteAbove_eq_sum_card_bipartiteBelow",
    "validation": "external"
  },
  "proofs": [
    "prf:double-counting"
  ],
  "tags": [
    "key-result"
  ]
});
