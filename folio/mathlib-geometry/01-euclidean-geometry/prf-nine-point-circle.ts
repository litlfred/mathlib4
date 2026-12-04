import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:nine-point-circle",
  "uses": [
    "thm:nine-point-circle"
  ],
  "lean": {
    "ref": "mathlib:Affine.Triangle.altitudeFoot_mem_ninePointCircle",
    "validation": "external"
  },
  "of": "thm:nine-point-circle"
});
