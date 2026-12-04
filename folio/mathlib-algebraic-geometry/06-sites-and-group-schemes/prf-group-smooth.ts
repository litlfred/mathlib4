import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:group-smooth",
  "uses": [
    "thm:group-smooth"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.smooth_of_grpObj",
    "validation": "external"
  },
  "of": "thm:group-smooth"
});
