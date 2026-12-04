import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:valuative-separated",
  "uses": [
    "thm:valuative-separated"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.IsSeparated.eq_valuativeCriterion",
    "validation": "external"
  },
  "of": "thm:valuative-separated"
});
