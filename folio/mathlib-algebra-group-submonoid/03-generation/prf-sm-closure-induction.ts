import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:sm-closure-induction",
  "uses": [
    "thm:sm-closure-induction"
  ],
  "lean": {
    "ref": "mathlib:Submonoid.closure_induction",
    "validation": "external"
  },
  "of": "thm:sm-closure-induction"
});
