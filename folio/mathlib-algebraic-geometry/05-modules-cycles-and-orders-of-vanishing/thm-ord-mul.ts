import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:ord-mul",
  "title": "The order of vanishing is a valuation",
  "uses": [
    "def:order-of-vanishing"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.Scheme.ord_mul",
    "validation": "external"
  },
  "proofs": [
    "prf:ord-mul"
  ],
  "tags": [
    "key-result"
  ]
});
