import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:countable-additivity",
  "title": "Countable additivity",
  "uses": [
    "def:measure"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.measure_iUnion",
    "validation": "external"
  }
});
