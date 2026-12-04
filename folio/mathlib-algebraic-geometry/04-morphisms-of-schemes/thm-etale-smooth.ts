import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:etale-smooth",
  "title": "Étale is smooth of relative dimension zero",
  "uses": [
    "def:scheme"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.Etale.iff_smoothOfRelativeDimension_zero",
    "validation": "external"
  },
  "proofs": [
    "prf:etale-smooth"
  ],
  "tags": [
    "key-result"
  ]
});
