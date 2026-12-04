import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:proj-proper",
  "uses": [
    "thm:proj-proper"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.Proj.toSpecZero",
    "validation": "external"
  },
  "of": "thm:proj-proper"
});
