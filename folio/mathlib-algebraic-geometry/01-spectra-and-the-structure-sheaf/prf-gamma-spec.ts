import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:gamma-spec",
  "uses": [
    "thm:gamma-spec"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.ΓSpec.adjunction",
    "validation": "external"
  },
  "of": "thm:gamma-spec"
});
