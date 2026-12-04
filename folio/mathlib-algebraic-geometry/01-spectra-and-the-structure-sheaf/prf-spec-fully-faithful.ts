import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:spec-fully-faithful",
  "uses": [
    "thm:spec-fully-faithful"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.Spec.fullyFaithful",
    "validation": "external"
  },
  "of": "thm:spec-fully-faithful"
});
