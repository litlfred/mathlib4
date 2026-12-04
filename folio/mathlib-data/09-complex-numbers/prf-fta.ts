import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:fta",
  "uses": [
    "thm:fta"
  ],
  "lean": {
    "ref": "mathlib:Complex.isAlgClosed",
    "validation": "external"
  },
  "of": "thm:fta"
});
