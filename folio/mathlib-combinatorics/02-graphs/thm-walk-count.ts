import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:walk-count",
  "title": "Powers of the adjacency matrix count walks",
  "uses": [
    "def:simple-graph"
  ],
  "lean": {
    "ref": "mathlib:SimpleGraph.adjMatrix_pow_apply_eq_card_walk",
    "validation": "external"
  },
  "proofs": [
    "prf:walk-count"
  ],
  "tags": [
    "key-result"
  ]
});
