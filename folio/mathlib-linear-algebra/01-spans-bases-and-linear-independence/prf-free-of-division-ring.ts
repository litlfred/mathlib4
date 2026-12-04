import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:free-of-division-ring",
  "uses": [
    "thm:free-of-division-ring"
  ],
  "lean": {
    "ref": "mathlib:Module.Free.of_divisionRing",
    "validation": "external"
  },
  "of": "thm:free-of-division-ring"
});
