import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:basic-open-unit",
  "title": "Sections are units on their basic open set",
  "uses": [],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.RingedSpace.isUnit_res_basicOpen",
    "validation": "external"
  },
  "proofs": [
    "prf:basic-open-unit"
  ],
  "tags": [
    "key-result"
  ]
});
