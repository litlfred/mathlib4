import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:stalk-local-hom",
  "uses": [
    "thm:stalk-local-hom"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.LocallyRingedSpace.isLocalHomStalkMap",
    "validation": "external"
  },
  "of": "thm:stalk-local-hom"
});
