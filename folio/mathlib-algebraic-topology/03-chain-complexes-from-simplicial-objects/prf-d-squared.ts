import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:d-squared",
  "uses": [
    "thm:d-squared"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicTopology.AlternatingFaceMapComplex.d_squared",
    "validation": "external"
  },
  "of": "thm:d-squared"
});
