import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:basic-open-mul",
  "title": "Basic opens of products",
  "uses": [
    "thm:basic-open-unit"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.RingedSpace.basicOpen_mul",
    "validation": "external"
  },
  "proofs": [
    "prf:basic-open-mul"
  ],
  "tags": [
    "key-result"
  ]
});
