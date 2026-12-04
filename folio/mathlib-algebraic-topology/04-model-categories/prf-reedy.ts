import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:reedy",
  "uses": [
    "thm:reedy"
  ],
  "lean": {
    "ref": "mathlib:SimplexCategory.reedyStructure",
    "validation": "external"
  },
  "of": "thm:reedy"
});
