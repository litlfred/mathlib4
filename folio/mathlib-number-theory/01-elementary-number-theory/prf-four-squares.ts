import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:four-squares",
  "uses": [
    "thm:four-squares"
  ],
  "lean": {
    "ref": "mathlib:Nat.sum_four_squares",
    "validation": "external"
  },
  "of": "thm:four-squares"
});
