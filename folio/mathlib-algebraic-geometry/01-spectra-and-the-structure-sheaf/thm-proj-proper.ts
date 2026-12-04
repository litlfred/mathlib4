import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:proj-proper",
  "title": "Projective spectra are proper",
  "uses": [
    "thm:gamma-spec"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.Proj.toSpecZero",
    "validation": "external"
  },
  "proofs": [
    "prf:proj-proper"
  ],
  "tags": [
    "key-result"
  ]
});
