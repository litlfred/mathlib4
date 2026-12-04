import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:affine-equivalence",
  "uses": [
    "thm:affine-equivalence"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.AffineScheme.equivCommRingCat",
    "validation": "external"
  },
  "of": "thm:affine-equivalence"
});
