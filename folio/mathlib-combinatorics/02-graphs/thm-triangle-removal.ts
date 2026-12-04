import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:triangle-removal",
  "title": "The triangle removal lemma",
  "uses": [
    "thm:regularity"
  ],
  "lean": {
    "ref": "mathlib:SimpleGraph.triangle_removal",
    "validation": "external"
  },
  "proofs": [
    "prf:triangle-removal"
  ],
  "tags": [
    "key-result"
  ]
});
