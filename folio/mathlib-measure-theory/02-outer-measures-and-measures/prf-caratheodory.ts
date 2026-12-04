import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:caratheodory",
  "uses": [
    "thm:caratheodory"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.OuterMeasure.isCaratheodory_iff_le'",
    "validation": "external"
  },
  "of": "thm:caratheodory"
});
