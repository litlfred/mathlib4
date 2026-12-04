import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:real-lub",
  "uses": [
    "thm:real-lub"
  ],
  "lean": {
    "ref": "mathlib:Real.exists_isLUB",
    "validation": "external"
  },
  "of": "thm:real-lub"
});
