import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:eulerian-degrees",
  "title": "Degrees along an Eulerian trail",
  "uses": [
    "def:simple-graph"
  ],
  "lean": {
    "ref": "mathlib:SimpleGraph.Walk.IsEulerian.even_degree_iff",
    "validation": "external"
  },
  "proofs": [
    "prf:eulerian-degrees"
  ],
  "tags": [
    "key-result"
  ]
});
