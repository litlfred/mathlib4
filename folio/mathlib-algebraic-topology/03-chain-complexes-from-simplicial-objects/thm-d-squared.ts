import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:d-squared",
  "title": "The alternating face map complex",
  "uses": [
    "thm:simplicial-identity",
    "def:simplicial-object"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicTopology.AlternatingFaceMapComplex.d_squared",
    "validation": "external"
  },
  "proofs": [
    "prf:d-squared"
  ],
  "tags": [
    "key-result"
  ]
});
