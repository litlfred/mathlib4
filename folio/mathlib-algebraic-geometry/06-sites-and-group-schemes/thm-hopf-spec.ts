import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:hopf-spec",
  "title": "Affine group schemes are Hopf algebras",
  "uses": [
    "thm:affine-equivalence",
    "thm:pullbacks"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.hopfSpec.fullyFaithful",
    "validation": "external"
  },
  "proofs": [
    "prf:hopf-spec"
  ],
  "tags": [
    "key-result"
  ]
});
