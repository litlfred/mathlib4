import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:group-commutative",
  "uses": [
    "thm:group-commutative"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.isCommMonObj_of_isProper_of_geometricallyIntegral",
    "validation": "external"
  },
  "of": "thm:group-commutative"
});
