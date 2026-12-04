import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:jensen",
  "uses": [
    "thm:jensen"
  ],
  "lean": {
    "ref": "mathlib:ConvexOn.map_sum_le",
    "validation": "external"
  },
  "of": "thm:jensen"
});
