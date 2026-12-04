import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:evaluation",
  "uses": [
    "thm:evaluation"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.LocallyRingedSpace.evaluation_ne_zero_iff_mem_basicOpen",
    "validation": "external"
  },
  "of": "thm:evaluation"
});
