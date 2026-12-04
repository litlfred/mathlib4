import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:mul-not-definable",
  "uses": [
    "thm:mul-not-definable"
  ],
  "lean": {
    "ref": "mathlib:FirstOrder.Language.presburger.mul_not_definable",
    "validation": "external"
  },
  "of": "thm:mul-not-definable"
});
