import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:gauss-sum-square",
  "uses": [
    "thm:gauss-sum-square"
  ],
  "lean": {
    "ref": "mathlib:gaussSum_sq",
    "validation": "external"
  },
  "of": "thm:gauss-sum-square"
});
