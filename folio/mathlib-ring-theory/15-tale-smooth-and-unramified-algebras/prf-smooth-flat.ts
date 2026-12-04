import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:smooth-flat",
  "uses": [
    "thm:smooth-flat"
  ],
  "lean": {
    "ref": "mathlib:Algebra.Smooth.flat",
    "validation": "external"
  },
  "of": "thm:smooth-flat"
});
