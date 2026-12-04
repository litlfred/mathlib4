import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:hopf-spec",
  "uses": [
    "thm:hopf-spec"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.hopfSpec.fullyFaithful",
    "validation": "external"
  },
  "of": "thm:hopf-spec"
});
