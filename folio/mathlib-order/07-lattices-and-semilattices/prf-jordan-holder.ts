import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:jordan-holder",
  "uses": [
    "thm:jordan-holder"
  ],
  "lean": {
    "ref": "mathlib:CompositionSeries.jordan_holder",
    "validation": "external"
  },
  "of": "thm:jordan-holder"
});
