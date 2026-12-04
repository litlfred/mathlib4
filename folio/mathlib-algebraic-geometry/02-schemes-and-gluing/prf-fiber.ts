import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:fiber",
  "uses": [
    "thm:fiber"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.Scheme.Hom.fiberHomeo",
    "validation": "external"
  },
  "of": "thm:fiber"
});
