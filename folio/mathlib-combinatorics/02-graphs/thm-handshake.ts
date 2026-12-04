import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:handshake",
  "title": "The handshaking lemma",
  "uses": [
    "def:simple-graph"
  ],
  "lean": {
    "ref": "mathlib:SimpleGraph.sum_degrees_eq_twice_card_edges",
    "validation": "external"
  },
  "proofs": [
    "prf:handshake"
  ],
  "tags": [
    "key-result"
  ]
});
