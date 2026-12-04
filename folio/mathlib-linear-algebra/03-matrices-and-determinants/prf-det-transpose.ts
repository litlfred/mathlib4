import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:det-transpose",
  "uses": [
    "thm:det-transpose"
  ],
  "lean": {
    "ref": "mathlib:Matrix.det_transpose",
    "validation": "external"
  },
  "of": "thm:det-transpose"
});
