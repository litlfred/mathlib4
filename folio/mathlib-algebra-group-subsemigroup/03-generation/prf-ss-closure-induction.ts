import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:ss-closure-induction",
  "uses": [
    "thm:ss-closure-induction"
  ],
  "lean": {
    "ref": "mathlib:Subsemigroup.closure_induction",
    "validation": "external"
  },
  "of": "thm:ss-closure-induction"
});
