import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:quadratic-reciprocity",
  "uses": [
    "thm:quadratic-reciprocity"
  ],
  "lean": {
    "ref": "mathlib:legendreSym.quadratic_reciprocity",
    "validation": "external"
  },
  "of": "thm:quadratic-reciprocity"
});
