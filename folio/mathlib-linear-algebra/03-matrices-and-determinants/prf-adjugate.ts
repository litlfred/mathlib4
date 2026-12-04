import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:adjugate",
  "uses": [
    "thm:adjugate"
  ],
  "lean": {
    "ref": "mathlib:Matrix.mul_adjugate",
    "validation": "external"
  },
  "of": "thm:adjugate"
});
