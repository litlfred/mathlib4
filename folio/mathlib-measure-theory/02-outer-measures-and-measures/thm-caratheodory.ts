import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:caratheodory",
  "title": "Carathéodory's criterion",
  "uses": [
    "def:measure"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.OuterMeasure.isCaratheodory_iff_le'",
    "validation": "external"
  },
  "proofs": [
    "prf:caratheodory"
  ]
});
