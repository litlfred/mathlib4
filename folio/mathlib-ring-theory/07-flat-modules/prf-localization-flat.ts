import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:localization-flat",
  "uses": [
    "thm:localization-flat"
  ],
  "lean": {
    "ref": "mathlib:Localization.flat",
    "validation": "external"
  },
  "of": "thm:localization-flat"
});
