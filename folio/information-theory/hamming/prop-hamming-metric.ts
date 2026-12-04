import { proposition } from "../../schema/builders";

export default proposition({
  "label": "prop:hamming-metric",
  "title": "The Hamming distance is a metric",
  "uses": [
    "def:hamming-dist"
  ],
  "lean": {
    "ref": "mathlib:hammingDist_triangle",
    "validation": "external"
  },
  "proofs": [
    "prf:hamming-metric"
  ],
  "tags": [
    "key-result"
  ]
});
