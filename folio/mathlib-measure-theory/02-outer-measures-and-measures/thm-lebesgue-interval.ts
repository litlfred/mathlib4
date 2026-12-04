import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:lebesgue-interval",
  "title": "Lebesgue measure of an interval",
  "uses": [
    "def:measure"
  ],
  "lean": {
    "ref": "mathlib:Real.volume_Icc",
    "validation": "external"
  }
});
