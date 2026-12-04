import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:affine-independence",
  "title": "Affine independence is linear independence of differences",
  "uses": [
    "def:linear-independence"
  ],
  "lean": {
    "ref": "mathlib:affineIndependent_iff_linearIndependent_vsub",
    "validation": "external"
  },
  "proofs": [
    "prf:affine-independence"
  ],
  "tags": [
    "key-result"
  ]
});
