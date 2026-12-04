import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:rapl",
  "title": "Right adjoints preserve limits",
  "uses": [
    "def:adjunction",
    "def:limit"
  ],
  "lean": {
    "ref": "mathlib:CategoryTheory.Adjunction.rightAdjoint_preservesLimits",
    "validation": "external"
  },
  "proofs": [
    "prf:rapl"
  ],
  "tags": [
    "key-result"
  ]
});
