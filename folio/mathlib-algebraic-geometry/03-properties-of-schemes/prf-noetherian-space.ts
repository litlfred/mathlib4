import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:noetherian-space",
  "uses": [
    "thm:noetherian-space"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.IsNoetherian.noetherianSpace",
    "validation": "external"
  },
  "of": "thm:noetherian-space"
});
