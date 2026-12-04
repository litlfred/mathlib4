import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:mul-left-cancel",
  "uses": [
    "thm:mul-left-cancel"
  ],
  "lean": {
    "ref": "mathlib:mul_left_cancel",
    "validation": "external"
  },
  "of": "thm:mul-left-cancel"
});
