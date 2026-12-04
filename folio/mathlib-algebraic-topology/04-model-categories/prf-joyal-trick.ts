import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:joyal-trick",
  "uses": [
    "thm:joyal-trick"
  ],
  "lean": {
    "ref": "mathlib:HomotopicalAlgebra.ModelCategory.hasLiftingProperty_of_joyalTrick",
    "validation": "external"
  },
  "of": "thm:joyal-trick"
});
