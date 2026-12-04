import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:normalised",
  "title": "The normalised complex is homotopy equivalent",
  "uses": [
    "thm:d-squared"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicTopology.DoldKan.homotopyEquivNormalizedMooreComplexAlternatingFaceMapComplex",
    "validation": "external"
  },
  "proofs": [
    "prf:normalised"
  ],
  "tags": [
    "key-result"
  ]
});
