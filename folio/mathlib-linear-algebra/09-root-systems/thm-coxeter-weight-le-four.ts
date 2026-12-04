import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:coxeter-weight-le-four",
  "title": "The Coxeter weight is at most four",
  "uses": [
    "def:quadratic-form"
  ],
  "lean": {
    "ref": "mathlib:RootPairing.coxeterWeightIn_le_four",
    "validation": "external"
  },
  "proofs": [
    "prf:coxeter-weight-le-four"
  ],
  "tags": [
    "key-result"
  ]
});
