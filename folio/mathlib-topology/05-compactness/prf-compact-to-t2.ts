import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:compact-to-t2",
  "uses": [
    "thm:compact-to-t2"
  ],
  "lean": {
    "ref": "mathlib:Continuous.homeoOfEquivCompactToT2",
    "validation": "external"
  },
  "of": "thm:compact-to-t2"
});
