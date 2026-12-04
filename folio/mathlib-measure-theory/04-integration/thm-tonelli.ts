import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:tonelli",
  "title": "Tonelli's theorem",
  "uses": [
    "thm:monotone-convergence"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.lintegral_prod",
    "validation": "external"
  }
});
