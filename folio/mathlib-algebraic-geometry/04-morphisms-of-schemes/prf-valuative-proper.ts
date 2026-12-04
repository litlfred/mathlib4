import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:valuative-proper",
  "uses": [
    "thm:valuative-proper"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.IsProper.eq_valuativeCriterion",
    "validation": "external"
  },
  "of": "thm:valuative-proper"
});
