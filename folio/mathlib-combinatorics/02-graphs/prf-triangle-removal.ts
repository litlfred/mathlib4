import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:triangle-removal",
  "uses": [
    "thm:triangle-removal"
  ],
  "lean": {
    "ref": "mathlib:SimpleGraph.triangle_removal",
    "validation": "external"
  },
  "of": "thm:triangle-removal"
});
