import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:normal-basis",
  "uses": [
    "thm:normal-basis"
  ],
  "lean": {
    "ref": "mathlib:IsGalois.normalBasis",
    "validation": "external"
  },
  "of": "thm:normal-basis"
});
