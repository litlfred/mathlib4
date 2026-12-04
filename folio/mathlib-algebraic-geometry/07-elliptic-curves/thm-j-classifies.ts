import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:j-classifies",
  "title": "The $j$-invariant classifies elliptic curves",
  "uses": [
    "thm:j-invariant-change"
  ],
  "lean": {
    "ref": "mathlib:WeierstrassCurve.exists_variableChange_of_j_eq",
    "validation": "external"
  },
  "proofs": [
    "prf:j-classifies"
  ],
  "tags": [
    "key-result"
  ]
});
