import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:laplacian-components",
  "title": "The Laplacian kernel counts components",
  "uses": [
    "def:simple-graph"
  ],
  "lean": {
    "ref": "mathlib:SimpleGraph.card_connectedComponent_eq_finrank_ker_toLin'_lapMatrix",
    "validation": "external"
  },
  "proofs": [
    "prf:laplacian-components"
  ],
  "tags": [
    "key-result"
  ]
});
