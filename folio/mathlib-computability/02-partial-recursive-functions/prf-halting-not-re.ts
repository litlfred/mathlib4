import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:halting-not-re",
  "uses": [
    "thm:halting-not-re"
  ],
  "lean": {
    "ref": "mathlib:ComputablePred.halting_problem_not_re",
    "validation": "external"
  },
  "of": "thm:halting-not-re"
});
