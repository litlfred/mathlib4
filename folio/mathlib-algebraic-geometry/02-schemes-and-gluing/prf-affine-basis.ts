import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:affine-basis",
  "uses": [
    "thm:affine-basis"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.Scheme.isBasis_affineOpens",
    "validation": "external"
  },
  "of": "thm:affine-basis"
});
