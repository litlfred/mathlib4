import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:solvable-extension",
  "uses": [
    "thm:solvable-extension"
  ],
  "lean": {
    "ref": "mathlib:isSolvable_of_ker_le_range",
    "validation": "external"
  },
  "of": "thm:solvable-extension"
});
