import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:haar-invariance",
  "title": "Haar measure is left invariant",
  "uses": [
    "def:haar-measure"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.measure_preimage_mul",
    "validation": "external"
  }
});
