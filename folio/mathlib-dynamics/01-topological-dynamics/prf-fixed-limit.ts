import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:fixed-limit",
  "uses": [
    "thm:fixed-limit"
  ],
  "lean": {
    "ref": "mathlib:isFixedPt_of_tendsto_iterate",
    "validation": "external"
  },
  "of": "thm:fixed-limit"
});
