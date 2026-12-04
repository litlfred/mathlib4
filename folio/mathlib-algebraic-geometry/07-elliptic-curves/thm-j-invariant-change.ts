import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:j-invariant-change",
  "title": "The $j$-invariant is invariant",
  "uses": [
    "def:weierstrass-curve"
  ],
  "lean": {
    "ref": "mathlib:WeierstrassCurve.variableChange_j",
    "validation": "external"
  },
  "proofs": [
    "prf:j-invariant-change"
  ],
  "tags": [
    "key-result"
  ]
});
