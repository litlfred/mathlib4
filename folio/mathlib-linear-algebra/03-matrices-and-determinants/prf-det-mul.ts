import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:det-mul",
  "uses": [
    "thm:det-mul"
  ],
  "lean": {
    "ref": "mathlib:Matrix.det_mul",
    "validation": "external"
  },
  "of": "thm:det-mul"
});
