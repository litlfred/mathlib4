import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:two-two",
  "uses": [
    "thm:two-two"
  ],
  "lean": {
    "ref": "mathlib:Real.HolderConjugate.two_two",
    "validation": "external"
  },
  "of": "thm:two-two"
});
