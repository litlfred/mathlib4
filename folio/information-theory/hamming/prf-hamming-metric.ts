import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:hamming-metric",
  "uses": [
    "prop:hamming-metric"
  ],
  "lean": {
    "ref": "mathlib:hammingDist_triangle",
    "validation": "external"
  },
  "of": "prop:hamming-metric"
});
