import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:cone-tensor",
  "title": "Minimal and maximal tensor products of cones",
  "uses": [
    "thm:dual-dual"
  ],
  "lean": {
    "ref": "mathlib:PointedCone.minTensorProduct_le_maxTensorProduct",
    "validation": "external"
  },
  "proofs": [
    "prf:cone-tensor"
  ],
  "tags": [
    "key-result"
  ]
});
