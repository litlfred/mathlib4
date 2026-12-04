import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:tutte",
  "title": "Tutte’s theorem on perfect matchings",
  "uses": [
    "def:simple-graph"
  ],
  "lean": {
    "ref": "mathlib:SimpleGraph.tutte",
    "validation": "external"
  },
  "proofs": [
    "prf:tutte"
  ],
  "tags": [
    "key-result"
  ]
});
