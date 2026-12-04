import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:halting",
  "title": "The halting problem is undecidable",
  "uses": [
    "thm:fixed-point"
  ],
  "lean": {
    "ref": "mathlib:ComputablePred.halting_problem",
    "validation": "external"
  },
  "proofs": [
    "prf:halting"
  ],
  "tags": [
    "key-result"
  ]
});
