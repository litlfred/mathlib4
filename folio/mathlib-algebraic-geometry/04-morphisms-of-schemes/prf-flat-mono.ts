import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:flat-mono",
  "uses": [
    "thm:flat-mono"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.IsOpenImmersion.of_flat_of_mono",
    "validation": "external"
  },
  "of": "thm:flat-mono"
});
