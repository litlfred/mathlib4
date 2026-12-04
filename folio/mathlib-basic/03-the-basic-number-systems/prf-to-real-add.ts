import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:to-real-add",
  "uses": [
    "thm:to-real-add"
  ],
  "lean": {
    "ref": "mathlib:ENNReal.toReal_add",
    "validation": "external"
  },
  "of": "thm:to-real-add"
});
