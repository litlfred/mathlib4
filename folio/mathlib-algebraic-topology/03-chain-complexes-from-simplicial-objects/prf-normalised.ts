import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:normalised",
  "uses": [
    "thm:normalised"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicTopology.DoldKan.homotopyEquivNormalizedMooreComplexAlternatingFaceMapComplex",
    "validation": "external"
  },
  "of": "thm:normalised"
});
