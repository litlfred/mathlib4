import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:localization-universal",
  "uses": [
    "thm:localization-universal"
  ],
  "lean": {
    "ref": "mathlib:IsLocalization.lift",
    "validation": "external"
  },
  "of": "thm:localization-universal"
});
