import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:top-mul",
  "uses": [
    "thm:top-mul"
  ],
  "lean": {
    "ref": "mathlib:ENNReal.top_mul",
    "validation": "external"
  },
  "of": "thm:top-mul"
});
