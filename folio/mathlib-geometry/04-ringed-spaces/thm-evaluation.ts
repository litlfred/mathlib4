import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:evaluation",
  "title": "Evaluation at a point",
  "uses": [
    "def:locally-ringed-space",
    "thm:basic-open-unit"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.LocallyRingedSpace.evaluation_ne_zero_iff_mem_basicOpen",
    "validation": "external"
  },
  "proofs": [
    "prf:evaluation"
  ],
  "tags": [
    "key-result"
  ]
});
