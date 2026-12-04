import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:norm-sq-mul",
  "uses": [
    "thm:norm-sq-mul"
  ],
  "lean": {
    "ref": "mathlib:Complex.normSq_mul",
    "validation": "external"
  },
  "of": "thm:norm-sq-mul"
});
