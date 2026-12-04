import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:free-lift",
  "uses": [
    "thm:free-lift"
  ],
  "lean": {
    "ref": "mathlib:FreeGroup.lift_unique",
    "validation": "external"
  },
  "of": "thm:free-lift"
});
