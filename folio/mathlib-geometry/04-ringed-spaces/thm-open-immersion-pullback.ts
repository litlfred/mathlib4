import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:open-immersion-pullback",
  "title": "Pullbacks along open immersions",
  "uses": [],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.PresheafedSpace.IsOpenImmersion.hasPullback_of_left",
    "validation": "external"
  },
  "proofs": [
    "prf:open-immersion-pullback"
  ],
  "tags": [
    "key-result"
  ]
});
