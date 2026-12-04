import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:bipartite-odd-cycle",
  "title": "Bipartite graphs have no odd cycles",
  "uses": [
    "def:simple-graph"
  ],
  "lean": {
    "ref": "mathlib:SimpleGraph.isBipartite_iff_forall_walk_even_length",
    "validation": "external"
  },
  "proofs": [
    "prf:bipartite-odd-cycle"
  ],
  "tags": [
    "key-result"
  ]
});
