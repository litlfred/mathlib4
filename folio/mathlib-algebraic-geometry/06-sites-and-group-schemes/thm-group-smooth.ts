import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:group-smooth",
  "title": "Reduced group schemes are smooth",
  "uses": [
    "thm:closed-points"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.smooth_of_grpObj",
    "validation": "external"
  },
  "proofs": [
    "prf:group-smooth"
  ],
  "tags": [
    "key-result"
  ]
});
