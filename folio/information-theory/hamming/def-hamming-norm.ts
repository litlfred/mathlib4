import { definition } from "../../schema/builders";

export default definition({
  "label": "def:hamming-norm",
  "title": "Hamming weight",
  "uses": [
    "def:hamming-dist"
  ],
  "lean": {
    "ref": "mathlib:hammingNorm",
    "validation": "external"
  }
});
