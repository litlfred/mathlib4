import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:pullbacks",
  "uses": [
    "thm:pullbacks"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.pullbackSpecIso",
    "validation": "external"
  },
  "of": "thm:pullbacks"
});
