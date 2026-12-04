import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:ord-mul",
  "uses": [
    "thm:ord-mul"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.Scheme.ord_mul",
    "validation": "external"
  },
  "of": "thm:ord-mul"
});
