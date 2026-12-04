import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:fpqc-subcanonical",
  "title": "The fpqc topology is subcanonical",
  "uses": [
    "thm:affine-equivalence"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.Scheme.fpqcTopology",
    "validation": "external"
  },
  "proofs": [
    "prf:fpqc-subcanonical"
  ],
  "tags": [
    "key-result"
  ]
});
