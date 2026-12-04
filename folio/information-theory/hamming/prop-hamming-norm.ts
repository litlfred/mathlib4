import { proposition } from "../../schema/builders";

export default proposition({
  "label": "prop:hamming-norm",
  "title": "The weight is a norm for the Hamming distance",
  "uses": [
    "def:hamming-norm",
    "prop:hamming-metric"
  ],
  "lean": {
    "ref": "mathlib:hammingDist_eq_hammingNorm",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
