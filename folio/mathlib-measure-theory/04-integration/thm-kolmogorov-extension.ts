import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:kolmogorov-extension",
  "title": "Kolmogorov's extension theorem",
  "uses": [
    "def:measure"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.isProjectiveLimit_projectiveLimit",
    "validation": "external"
  }
});
