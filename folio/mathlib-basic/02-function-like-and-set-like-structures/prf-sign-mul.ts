import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:sign-mul",
  "uses": [
    "thm:sign-mul"
  ],
  "lean": {
    "ref": "mathlib:sign_mul",
    "validation": "external"
  },
  "of": "thm:sign-mul"
});
