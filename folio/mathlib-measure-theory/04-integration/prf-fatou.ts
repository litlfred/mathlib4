import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:fatou",
  "uses": [
    "thm:fatou"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.lintegral_liminf_le",
    "validation": "external"
  },
  "of": "thm:fatou"
});
