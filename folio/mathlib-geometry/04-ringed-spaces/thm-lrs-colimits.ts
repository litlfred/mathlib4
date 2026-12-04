import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:lrs-colimits",
  "title": "Locally ringed spaces have colimits",
  "uses": [
    "def:locally-ringed-space",
    "thm:stalk-local-hom"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.LocallyRingedSpace.preservesColimits_forgetToSheafedSpace",
    "validation": "external"
  },
  "proofs": [
    "prf:lrs-colimits"
  ],
  "tags": [
    "key-result"
  ]
});
