import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:halting",
  "uses": [
    "thm:halting"
  ],
  "lean": {
    "ref": "mathlib:ComputablePred.halting_problem",
    "validation": "external"
  },
  "of": "thm:halting"
});
