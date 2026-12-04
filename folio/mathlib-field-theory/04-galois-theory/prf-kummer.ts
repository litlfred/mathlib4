import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:kummer",
  "uses": [
    "thm:kummer"
  ],
  "lean": {
    "ref": "mathlib:autEquivZmod",
    "validation": "external"
  },
  "of": "thm:kummer"
});
