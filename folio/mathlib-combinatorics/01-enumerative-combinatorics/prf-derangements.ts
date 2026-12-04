import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:derangements",
  "uses": [
    "thm:derangements"
  ],
  "lean": {
    "ref": "mathlib:numDerangements_sum",
    "validation": "external"
  },
  "of": "thm:derangements"
});
