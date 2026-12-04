import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:tree-edges",
  "title": "A tree on n vertices has n − 1 edges",
  "uses": [
    "def:simple-graph"
  ],
  "lean": {
    "ref": "mathlib:SimpleGraph.IsTree.card_edgeFinset",
    "validation": "external"
  },
  "proofs": [
    "prf:tree-edges"
  ],
  "tags": [
    "key-result"
  ]
});
