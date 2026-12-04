import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:face-extreme",
  "uses": [
    "thm:face-extreme"
  ],
  "lean": {
    "ref": "mathlib:PointedCone.IsFaceOf.isExtreme",
    "validation": "external"
  },
  "of": "thm:face-extreme"
});
