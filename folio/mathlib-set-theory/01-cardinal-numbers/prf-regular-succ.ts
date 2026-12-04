import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:regular-succ",
  "uses": [
    "thm:regular-succ"
  ],
  "lean": {
    "ref": "mathlib:Cardinal.isRegular_succ",
    "validation": "external"
  },
  "of": "thm:regular-succ"
});
