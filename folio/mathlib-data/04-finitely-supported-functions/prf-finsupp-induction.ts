import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:finsupp-induction",
  "uses": [
    "thm:finsupp-induction"
  ],
  "lean": {
    "ref": "mathlib:Finsupp.induction",
    "validation": "external"
  },
  "of": "thm:finsupp-induction"
});
