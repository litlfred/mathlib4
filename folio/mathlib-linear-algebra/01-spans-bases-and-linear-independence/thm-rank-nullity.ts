import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:rank-nullity",
  "title": "The rank–nullity theorem",
  "uses": [
    "thm:invariance-of-dimension"
  ],
  "lean": {
    "ref": "mathlib:LinearMap.finrank_range_add_finrank_ker",
    "validation": "external"
  },
  "proofs": [
    "prf:rank-nullity"
  ],
  "tags": [
    "key-result"
  ]
});
