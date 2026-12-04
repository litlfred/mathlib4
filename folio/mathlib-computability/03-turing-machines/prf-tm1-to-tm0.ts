import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:tm1-to-tm0",
  "uses": [
    "thm:tm1-to-tm0"
  ],
  "lean": {
    "ref": "mathlib:Turing.TM1to0.tr_eval",
    "validation": "external"
  },
  "of": "thm:tm1-to-tm0"
});
