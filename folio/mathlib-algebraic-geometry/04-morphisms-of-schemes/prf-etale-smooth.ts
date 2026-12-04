import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:etale-smooth",
  "uses": [
    "thm:etale-smooth"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.Etale.iff_smoothOfRelativeDimension_zero",
    "validation": "external"
  },
  "of": "thm:etale-smooth"
});
