import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:average-projection",
  "title": "Averaging projects onto invariants",
  "uses": [
    "def:representation"
  ],
  "lean": {
    "ref": "mathlib:Representation.isProj_averageMap",
    "validation": "external"
  },
  "proofs": [
    "prf:average-projection"
  ],
  "tags": [
    "key-result"
  ]
});
