import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:spec-fully-faithful",
  "title": "The spectrum functor is fully faithful",
  "uses": [
    "thm:gamma-spec"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.Spec.fullyFaithful",
    "validation": "external"
  },
  "proofs": [
    "prf:spec-fully-faithful"
  ],
  "tags": [
    "key-result"
  ]
});
