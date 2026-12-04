import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:tilde-fully-faithful",
  "uses": [
    "thm:tilde-fully-faithful"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.tilde.fullyFaithfulFunctor",
    "validation": "external"
  },
  "of": "thm:tilde-fully-faithful"
});
