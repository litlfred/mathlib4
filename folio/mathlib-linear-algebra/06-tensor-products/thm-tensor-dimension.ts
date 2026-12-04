import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:tensor-dimension",
  "title": "The dimension of a tensor product",
  "uses": [
    "thm:tensor-universal"
  ],
  "lean": {
    "ref": "mathlib:Module.finrank_tensorProduct",
    "validation": "external"
  },
  "proofs": [
    "prf:tensor-dimension"
  ],
  "tags": [
    "key-result"
  ]
});
