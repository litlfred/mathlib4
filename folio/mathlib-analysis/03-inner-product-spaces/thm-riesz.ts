import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:riesz",
  "title": "The Riesz representation theorem",
  "uses": [
    "def:inner-product-space"
  ],
  "lean": {
    "ref": "mathlib:InnerProductSpace.toDual",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
