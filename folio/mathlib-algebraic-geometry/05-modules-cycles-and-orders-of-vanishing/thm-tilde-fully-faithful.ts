import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:tilde-fully-faithful",
  "title": "The tilde construction is fully faithful",
  "uses": [
    "thm:tilde-adjunction"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.tilde.fullyFaithfulFunctor",
    "validation": "external"
  },
  "proofs": [
    "prf:tilde-fully-faithful"
  ],
  "tags": [
    "key-result"
  ]
});
