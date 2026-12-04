import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:translation-number",
  "uses": [
    "thm:translation-number"
  ],
  "lean": {
    "ref": "mathlib:CircleDeg1Lift.tendsto_translationNumber",
    "validation": "external"
  },
  "of": "thm:translation-number"
});
