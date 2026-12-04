import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:sequential",
  "uses": [
    "thm:sequential"
  ],
  "lean": {
    "ref": "mathlib:LightCondSet.fullyFaithfulSequentialToLightCondSet",
    "validation": "external"
  },
  "of": "thm:sequential"
});
