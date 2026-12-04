import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:presburger-semilinear",
  "uses": [
    "thm:presburger-semilinear"
  ],
  "lean": {
    "ref": "mathlib:FirstOrder.Language.presburger.definable_iff_isSemilinearSet",
    "validation": "external"
  },
  "of": "thm:presburger-semilinear"
});
