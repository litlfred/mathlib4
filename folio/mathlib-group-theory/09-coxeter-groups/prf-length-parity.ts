import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:length-parity",
  "uses": [
    "thm:length-parity"
  ],
  "lean": {
    "ref": "mathlib:CoxeterSystem.length_mul_simple",
    "validation": "external"
  },
  "of": "thm:length-parity"
});
