import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:stalk-local-hom",
  "title": "Morphisms are local on stalks",
  "uses": [
    "def:locally-ringed-space"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.LocallyRingedSpace.isLocalHomStalkMap",
    "validation": "external"
  },
  "proofs": [
    "prf:stalk-local-hom"
  ],
  "tags": [
    "key-result"
  ]
});
