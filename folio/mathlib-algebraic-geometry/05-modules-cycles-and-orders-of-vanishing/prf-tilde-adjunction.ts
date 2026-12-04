import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:tilde-adjunction",
  "uses": [
    "thm:tilde-adjunction"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.tilde.adjunction",
    "validation": "external"
  },
  "of": "thm:tilde-adjunction"
});
