import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:rapl",
  "uses": [
    "thm:rapl"
  ],
  "lean": {
    "ref": "mathlib:CategoryTheory.Adjunction.rightAdjoint_preservesLimits",
    "validation": "external"
  },
  "of": "thm:rapl"
});
