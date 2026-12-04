import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:dual-dual",
  "title": "The double dual contains the cone",
  "uses": [],
  "lean": {
    "ref": "mathlib:PointedCone.subset_dual_dual",
    "validation": "external"
  },
  "proofs": [
    "prf:dual-dual"
  ],
  "tags": [
    "key-result"
  ]
});
