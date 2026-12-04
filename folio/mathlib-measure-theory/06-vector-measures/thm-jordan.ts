import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:jordan",
  "title": "The Jordan decomposition",
  "uses": [
    "thm:hahn"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.SignedMeasure.toSignedMeasure_toJordanDecomposition",
    "validation": "external"
  }
});
