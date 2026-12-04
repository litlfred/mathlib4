import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:basic-open-mul",
  "uses": [
    "thm:basic-open-mul"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.RingedSpace.basicOpen_mul",
    "validation": "external"
  },
  "of": "thm:basic-open-mul"
});
