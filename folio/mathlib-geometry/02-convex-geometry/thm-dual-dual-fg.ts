import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:dual-dual-fg",
  "title": "Dually finitely generated cones are their own double duals",
  "uses": [
    "thm:dual-dual"
  ],
  "lean": {
    "ref": "mathlib:PointedCone.DualFG.dual_dual_flip",
    "validation": "external"
  },
  "proofs": [
    "prf:dual-dual-fg"
  ],
  "tags": [
    "key-result"
  ]
});
