import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:nerve-adjunction",
  "uses": [
    "thm:nerve-adjunction"
  ],
  "lean": {
    "ref": "mathlib:CategoryTheory.nerveAdjunction",
    "validation": "external"
  },
  "of": "thm:nerve-adjunction"
});
