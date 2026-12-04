import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:fiber",
  "title": "The fibre of a morphism",
  "uses": [
    "thm:pullbacks"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.Scheme.Hom.fiberHomeo",
    "validation": "external"
  },
  "proofs": [
    "prf:fiber"
  ],
  "tags": [
    "key-result"
  ]
});
