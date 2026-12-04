import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:real-complete",
  "uses": [
    "thm:real-complete"
  ],
  "lean": {
    "ref": "mathlib:Real.exists_isLUB",
    "validation": "external"
  },
  "of": "thm:real-complete"
});
