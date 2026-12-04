import { definition } from "../../schema/builders";

export default definition({
  "label": "def:order-of-vanishing",
  "title": "Order of vanishing",
  "defines": [
    "order-of-vanishing"
  ],
  "uses": [
    "def:function-field"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.Scheme.ord",
    "validation": "external"
  }
});
