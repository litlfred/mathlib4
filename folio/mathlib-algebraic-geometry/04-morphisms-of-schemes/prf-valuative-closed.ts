import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:valuative-closed",
  "uses": [
    "thm:valuative-closed"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.UniversallyClosed.eq_valuativeCriterion",
    "validation": "external"
  },
  "of": "thm:valuative-closed"
});
