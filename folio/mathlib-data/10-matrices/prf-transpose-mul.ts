import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:transpose-mul",
  "uses": [
    "thm:transpose-mul"
  ],
  "lean": {
    "ref": "mathlib:Matrix.transpose_mul",
    "validation": "external"
  },
  "of": "thm:transpose-mul"
});
