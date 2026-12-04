import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:basic-open-unit",
  "uses": [
    "thm:basic-open-unit"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.RingedSpace.isUnit_res_basicOpen",
    "validation": "external"
  },
  "of": "thm:basic-open-unit"
});
