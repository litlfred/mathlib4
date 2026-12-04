import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:open-immersion-pullback",
  "uses": [
    "thm:open-immersion-pullback"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.PresheafedSpace.IsOpenImmersion.hasPullback_of_left",
    "validation": "external"
  },
  "of": "thm:open-immersion-pullback"
});
