import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:pi-lambda",
  "uses": [
    "thm:pi-lambda"
  ],
  "lean": {
    "ref": "mathlib:MeasurableSpace.induction_on_inter",
    "validation": "external"
  },
  "of": "thm:pi-lambda"
});
