import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:gamma-spec",
  "title": "The global sections and spectrum adjunction",
  "uses": [
    "thm:stalk",
    "def:scheme"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.ΓSpec.adjunction",
    "validation": "external"
  },
  "proofs": [
    "prf:gamma-spec"
  ],
  "tags": [
    "key-result"
  ]
});
