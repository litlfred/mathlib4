import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:descent-exists",
  "uses": [
    "thm:descent-exists"
  ],
  "lean": {
    "ref": "mathlib:CoxeterSystem.exists_leftDescent_of_ne_one",
    "validation": "external"
  },
  "of": "thm:descent-exists"
});
