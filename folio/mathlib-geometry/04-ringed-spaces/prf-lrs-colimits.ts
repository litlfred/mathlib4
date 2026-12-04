import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:lrs-colimits",
  "uses": [
    "thm:lrs-colimits"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.LocallyRingedSpace.preservesColimits_forgetToSheafedSpace",
    "validation": "external"
  },
  "of": "thm:lrs-colimits"
});
