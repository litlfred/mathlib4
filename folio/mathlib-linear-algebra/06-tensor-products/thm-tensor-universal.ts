import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:tensor-universal",
  "title": "The universal property of the tensor product",
  "uses": [
    "def:tensor-product"
  ],
  "lean": {
    "ref": "mathlib:TensorProduct.lift.tmul",
    "validation": "external"
  },
  "proofs": [
    "prf:tensor-universal"
  ],
  "tags": [
    "key-result"
  ]
});
