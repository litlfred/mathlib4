import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:sg-closure-induction",
  "uses": [
    "thm:sg-closure-induction"
  ],
  "lean": {
    "ref": "mathlib:Subgroup.closure_induction",
    "validation": "external"
  },
  "of": "thm:sg-closure-induction"
});
