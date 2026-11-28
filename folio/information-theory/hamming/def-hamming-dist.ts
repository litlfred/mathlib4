import { definition } from "../../schema/builders";

export default definition({
  "label": "def:hamming-dist",
  "title": "Hamming distance",
  "uses": [
    "prose:hamming-purpose"
  ],
  "lean": {
    "ref": "mathlib:hammingDist",
    "validation": "external"
  }
});
