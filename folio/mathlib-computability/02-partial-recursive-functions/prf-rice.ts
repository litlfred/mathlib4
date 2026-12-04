import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:rice",
  "uses": [
    "thm:rice"
  ],
  "lean": {
    "ref": "mathlib:ComputablePred.rice",
    "validation": "external"
  },
  "of": "thm:rice"
});
