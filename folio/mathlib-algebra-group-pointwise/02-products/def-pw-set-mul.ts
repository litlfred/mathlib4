import { definition } from "../../schema/builders";

export default definition({
  "label": "def:pw-set-mul",
  "title": "Pointwise product of subsets",
  "defines": [
    "pointwise-product"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:Set.mul",
    "validation": "external"
  }
});
