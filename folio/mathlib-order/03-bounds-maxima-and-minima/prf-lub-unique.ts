import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:lub-unique",
  "uses": [
    "thm:lub-unique"
  ],
  "lean": {
    "ref": "mathlib:IsLUB.unique",
    "validation": "external"
  },
  "of": "thm:lub-unique"
});
