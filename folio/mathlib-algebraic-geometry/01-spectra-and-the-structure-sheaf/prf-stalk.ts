import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:stalk",
  "uses": [
    "thm:stalk"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.Spec.stalkIso",
    "validation": "external"
  },
  "of": "thm:stalk"
});
