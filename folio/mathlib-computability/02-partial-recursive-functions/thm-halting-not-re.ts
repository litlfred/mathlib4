import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:halting-not-re",
  "title": "Non-halting is not enumerable",
  "uses": [
    "thm:halting",
    "thm:post"
  ],
  "lean": {
    "ref": "mathlib:ComputablePred.halting_problem_not_re",
    "validation": "external"
  },
  "proofs": [
    "prf:halting-not-re"
  ],
  "tags": [
    "key-result"
  ]
});
