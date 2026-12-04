import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:diagonal-mul",
  "uses": [
    "thm:diagonal-mul"
  ],
  "lean": {
    "ref": "mathlib:Matrix.diagonal_mul_diagonal",
    "validation": "external"
  },
  "of": "thm:diagonal-mul"
});
