import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:szpilrajn",
  "uses": [
    "thm:szpilrajn"
  ],
  "lean": {
    "ref": "mathlib:extend_partialOrder",
    "validation": "external"
  },
  "of": "thm:szpilrajn"
});
