import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:j-surjective",
  "title": "Every $j$-invariant occurs",
  "uses": [
    "def:weierstrass-curve"
  ],
  "lean": {
    "ref": "mathlib:WeierstrassCurve.ofJ_j",
    "validation": "external"
  },
  "proofs": [
    "prf:j-surjective"
  ],
  "tags": [
    "key-result"
  ]
});
