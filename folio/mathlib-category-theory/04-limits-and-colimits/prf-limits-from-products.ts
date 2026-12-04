import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:limits-from-products",
  "uses": [
    "thm:limits-from-products"
  ],
  "lean": {
    "ref": "mathlib:CategoryTheory.Limits.has_limits_of_hasEqualizers_and_products",
    "validation": "external"
  },
  "of": "thm:limits-from-products"
});
