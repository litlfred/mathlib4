import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:i-squared",
  "uses": [
    "thm:i-squared"
  ],
  "lean": {
    "ref": "mathlib:Complex.I_sq",
    "validation": "external"
  },
  "of": "thm:i-squared"
});
