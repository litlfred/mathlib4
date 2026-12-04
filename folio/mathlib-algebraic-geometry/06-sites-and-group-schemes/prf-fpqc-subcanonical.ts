import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:fpqc-subcanonical",
  "uses": [
    "thm:fpqc-subcanonical"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.Scheme.fpqcTopology",
    "validation": "external"
  },
  "of": "thm:fpqc-subcanonical"
});
