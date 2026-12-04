import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:los-vaught",
  "uses": [
    "thm:los-vaught"
  ],
  "lean": {
    "ref": "mathlib:Cardinal.Categorical.isComplete",
    "validation": "external"
  },
  "of": "thm:los-vaught"
});
